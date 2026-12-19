import type { PlaygroundQuestion } from '../types';

const SHARED_Q1_5_CONTEXT =
  'Use the statement given below to answer questions 1 to 5: “The four main steps involved in selecting the best material/s for a given application are translation, screening, ranking, and exploring pedigrees (supporting information). Translation is identifying the function, objectives, constraints, and free variables relevant to that application”.';

const SHARED_FIG1_CONTEXT =
  'Figure 1 shows a tensile stress-strain diagram of a metal sample. Use Figure 1 to answer the questions 7 to 15.';

const SHARED_FIG3_CONTEXT =
  'Figure 3 shows a unit cell of a cubic structure. P, Q, R and S are mid-points of edges EF, DG, CB and HA respectively. Use Figure 3 to answer the questions 26 to 35. Wherever required take H as the origin, HA as x-axis, HC as y-axis and HE as the z-axis.';

const SHARED_FIG4_CONTEXT =
  'In figure 4, the arrows A, B, C and D represent chiral vectors of four different carbon nanotubes. Use Figure 4 to answer questions 51-55.';

export const MT1023_2024_QUESTIONS: PlaygroundQuestion[] = [
  // ============================================================================
  // QUESTIONS 1–6 · SELECTION OF MATERIALS & MATERIALS CLASSIFICATION
  // ============================================================================
  {
    id: 'MT23-Q1',
    numberLabel: 'Q1',
    year: '23 Batch · November 2024',
    unit: 'Selection of Materials',
    section: 'Multiple Choice · Q1–Q5 (Ashby Selection)',
    layoutTag: 'Ashby Steps (1/5) · Screening',
    sharedGroupId: 'mt23_q1_5',
    sharedTitle: 'Questions 1–5 · Ashby Material Selection Framework',
    sharedContext: SHARED_Q1_5_CONTEXT,
    text: 'Screening is done based on the',
    opts: ['function', 'objectives', 'constraints', 'free variables', 'ranking'],
    ans: 2,
    hints: [
      'Recall the purpose of screening in Ashby’s four-step material selection process.',
      'Screening is a pass/fail filter that eliminates any material unable to satisfy non-negotiable design limits.',
      'Those non-negotiable attribute limits (e.g., minimum toughness, operating temperature, electrical insulation) are the constraints.'
    ],
    exp: 'In Ashby’s systematic selection methodology, <strong>screening</strong> eliminates candidate materials that fail to meet the non-negotiable attribute limits — i.e., screening is done based on the <strong>constraints</strong>.'
  },
  {
    id: 'MT23-Q2',
    numberLabel: 'Q2',
    year: '23 Batch · November 2024',
    unit: 'Selection of Materials',
    section: 'Multiple Choice · Q1–Q5 (Ashby Selection)',
    layoutTag: 'Ashby Steps (2/5) · Ranking',
    sharedGroupId: 'mt23_q1_5',
    sharedTitle: 'Questions 1–5 · Ashby Material Selection Framework',
    sharedContext: SHARED_Q1_5_CONTEXT,
    text: 'Ranking is done using the',
    opts: ['function', 'objectives', 'constraints', 'free variables', 'screening'],
    ans: 1,
    hints: [
      'After screening removes materials that violate the constraints, many acceptable candidates still remain.',
      'Ranking orders those surviving candidates from best to worst performance.',
      'Performance optimization (what you want to maximize or minimize, expressed via material indices) is defined by the objectives.'
    ],
    exp: 'Once screening filters out materials that fail the constraints, <strong>ranking</strong> orders the surviving candidates by how effectively they maximize or minimize the performance metric — i.e., ranking is done using the <strong>objectives</strong> (via derived material indices).'
  },
  {
    id: 'MT23-Q3',
    numberLabel: 'Q3',
    year: '23 Batch · November 2024',
    unit: 'Selection of Materials',
    section: 'Multiple Choice · Q1–Q5 (Ashby Selection)',
    layoutTag: 'Ashby Steps (3/5) · Kitchen Knife Ranking',
    sharedGroupId: 'mt23_q1_5',
    sharedTitle: 'Questions 1–5 · Ashby Material Selection Framework',
    sharedContext: SHARED_Q1_5_CONTEXT,
    text: 'In selecting materials for a kitchen knife, ranking is done based on',
    opts: ['Strength', 'Corrosion resistance', 'Stiffness', 'Hardness', 'Ductility'],
    ans: 3,
    hints: [
      'Separate screening constraints from the primary cutting-performance objective for a kitchen knife.',
      'Corrosion resistance against moisture/food acids and adequate fracture toughness act as pass/fail screening constraints.',
      'What mechanical property governs edge sharpness, wear resistance, and how long a blade stays sharp?'
    ],
    exp: 'For a kitchen knife, corrosion resistance (against water and food acids) and adequate toughness act as screening constraints. Among materials that pass those constraints, candidates are ranked by <strong>Hardness</strong>, which directly controls wear resistance, edge sharpness, and edge retention.'
  },
  {
    id: 'MT23-Q4',
    numberLabel: 'Q4',
    year: '23 Batch · November 2024',
    unit: 'Selection of Materials',
    section: 'Multiple Choice · Q1–Q5 (Ashby Selection)',
    layoutTag: 'Ashby Steps (4/5) · Power Electronics Heat Sink',
    sharedGroupId: 'mt23_q1_5',
    sharedTitle: 'Questions 1–5 · Ashby Material Selection Framework',
    sharedContext: SHARED_Q1_5_CONTEXT,
    text: 'Heat sinks used in power electronics should be electrically insulative and thermally conductive. In selecting materials for this application',
    opts: [
      'thermal conductivity is used for screening',
      'electrical resistivity is used for ranking',
      'electrical conductivity is neglected',
      'thermal conductivity is used for ranking',
      'both (i) and (iii) are correct'
    ],
    ans: 3,
    hints: [
      'Distinguish the pass/fail constraint from the property to be maximized in Ashby’s heat-sink case study.',
      'Being electrically insulative (resistivity above a required threshold) is a non-negotiable constraint used for screening out metals.',
      'Among electrical insulators that survive screening, we maximize heat dissipation — so thermal conductivity is used for ranking.'
    ],
    exp: 'In Ashby’s classic heat-sink selection problem for microelectronics:<br>• <strong>Constraint (Screening):</strong> Must be electrically insulative (high electrical resistivity, screening out electrically conductive metals).<br>• <strong>Objective (Ranking):</strong> Maximize heat dissipation $\\implies$ <strong>thermal conductivity is used for ranking</strong> (e.g., selecting $\\text{AlN}$ or $\\text{BeO}$ ceramics).'
  },
  {
    id: 'MT23-Q5',
    numberLabel: 'Q5',
    year: '23 Batch · November 2024',
    unit: 'Selection of Materials',
    section: 'Multiple Choice · Q1–Q5 (Ashby Selection)',
    layoutTag: 'Ashby Steps (5/5) · Surgical Knife Objective',
    sharedGroupId: 'mt23_q1_5',
    sharedTitle: 'Questions 1–5 · Ashby Material Selection Framework',
    sharedContext: SHARED_Q1_5_CONTEXT,
    text: 'What should be the ‘objective’ in selecting a suitable material for the surgical knife?',
    opts: [
      'Maximizing ductility',
      'Maximizing strength',
      'Minimizing cost',
      'Maximizing corrosion resistance',
      'Minimizing stiffness'
    ],
    ans: 3,
    hints: [
      'Immediately rule out maximizing ductility and minimizing stiffness — a surgical blade must stay rigid and hold a fine cutting edge.',
      'Unlike commodity consumer products, medical/surgical instruments do not prioritize cost minimization over patient safety and sterility.',
      'Think about the harsh environment a surgical knife faces: blood, chloride-rich body fluids, and repeated autoclaving/chemical sterilization.'
    ],
    exp: 'A surgical knife cuts soft biological tissue under small mechanical loads, so extreme ductility (blade edge rolls) and low stiffness (blade flexes) are undesirable, and minimizing cost is secondary to clinical safety. Because surgical blades contact blood/saline body fluids and undergo aggressive sterilization without risking rust or tissue contamination, the key objective among the listed options is <strong>Maximizing corrosion resistance</strong>.'
  },
  {
    id: 'MT23-Q6',
    numberLabel: 'Q6',
    year: '23 Batch · November 2024',
    unit: 'Selection of Materials',
    section: 'Multiple Choice · Q6',
    layoutTag: 'Material Classes · Ceramics & Glasses',
    text: 'Which of the following can be considered as a ceramic?',
    opts: [
      'Soda glass',
      'Fiber glass',
      'Metallic glass',
      'All the above',
      'Only (i) and (iii) above'
    ],
    ans: 0,
    hints: [
      'Classify each material into the four primary engineering classes: metals, ceramics, polymers, and composites.',
      'Metallic glass is an amorphous metal alloy (metallic bonding), and fiberglass (GFRP) is a polymer-matrix composite reinforced with glass fibers.',
      'Inorganic, non-metallic silicate glasses belong to the ceramics family.'
    ],
    exp: '• <strong>Soda glass</strong> (soda-lime silicate glass, $\\text{SiO}_2\\text{–Na}_2\\text{O–CaO}$) is an inorganic, non-metallic solid and is classified as a <strong>ceramic</strong>.<br>• <strong>Fiber glass</strong> (fiberglass / GFRP) is a <em>composite</em> (glass fibers embedded in a polymer resin matrix).<br>• <strong>Metallic glass</strong> is an amorphous <em>metal</em> alloy.<br><br>Therefore, only <strong>Soda glass</strong> is a ceramic.'
  },

  // ============================================================================
  // QUESTIONS 7–15 · TENSILE STRESS–STRAIN DIAGRAM (FIGURE 1)
  // ============================================================================
  {
    id: 'MT23-Q7',
    numberLabel: 'Q7',
    year: '23 Batch · November 2024',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q7–Q15 (Fig. 1)',
    layoutTag: 'Fig. 1 (1/9) · Elastic Modulus',
    sharedGroupId: 'mt23_fig1',
    sharedTitle: 'Questions 7–15 · Figure 1 Tensile Stress–Strain Diagram',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt23-fig1',
    diagramLabel: 'Figure 1 · Tensile Stress–Strain Diagram of a Metal Sample',
    diagramAlt:
      'Tensile stress-strain diagram plotting Stress (0 to 700 MPa) against Strain (0 to 0.20), with linear elastic slope from (0, 0) to (0.005, 420 MPa), peak UTS 610 MPa at strain 0.13, and fracture at 460 MPa near strain 0.19.',
    text: 'Estimate the elastic modulus (in GPa) of the metal.',
    opts: ['74', '80', '84', '88', '90'],
    ans: 2,
    hints: [
      'Young’s (elastic) modulus E is the slope σ / ε of the initial straight-line (elastic) portion of Figure 1.',
      'Read the coordinates at the top of the linear region (yield knee): stress σ_y ≈ 420 MPa and strain ε_y ≈ 0.005 (halfway to the 0.01 tick).',
      'Compute E = 420 MPa / 0.005 = 84,000 MPa = 84 GPa.'
    ],
    exp: 'From Figure 1, the linear elastic segment runs from $(0, 0)$ to the proportional/yield knee at $\\sigma_y \\approx 420\\text{ MPa}$ and $\\varepsilon_y \\approx 0.005$:<br>$$E = \\frac{\\Delta\\sigma}{\\Delta\\varepsilon} = \\frac{420\\text{ MPa}}{0.005} = 84{,}000\\text{ MPa} = 84\\text{ GPa}$$Thus the elastic modulus is <strong>$84\\text{ GPa}$</strong>.'
  },
  {
    id: 'MT23-Q8',
    numberLabel: 'Q8',
    year: '23 Batch · November 2024',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q7–Q15 (Fig. 1)',
    layoutTag: 'Fig. 1 (2/9) · Yield Strength',
    sharedGroupId: 'mt23_fig1',
    sharedTitle: 'Questions 7–15 · Figure 1 Tensile Stress–Strain Diagram',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt23-fig1',
    diagramLabel: 'Figure 1 · Tensile Stress–Strain Diagram of a Metal Sample',
    diagramAlt: 'Tensile stress-strain diagram showing the onset of plastic yielding at 420 MPa.',
    text: 'Yield strength of the metal in MPa',
    opts: ['400', '420', '440', '600', 'none above'],
    ans: 1,
    hints: [
      'Locate the sharp knee on Figure 1 where the straight elastic line first bends into plastic deformation.',
      'Each small minor tick on the vertical Stress axis represents 10 MPa.',
      'The yield knee sits 2 minor ticks above 400 MPa, i.e., at 420 MPa.'
    ],
    exp: 'On Figure 1, each minor division along the stress axis is $10\\text{ MPa}$. The linear elastic region terminates sharply at $2$ minor divisions above $400\\text{ MPa}$, giving a yield strength of <strong>$420\\text{ MPa}$</strong>.'
  },
  {
    id: 'MT23-Q9',
    numberLabel: 'Q9',
    year: '23 Batch · November 2024',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q7–Q15 (Fig. 1)',
    layoutTag: 'Fig. 1 (3/9) · 0.5% Proof Stress',
    sharedGroupId: 'mt23_fig1',
    sharedTitle: 'Questions 7–15 · Figure 1 Tensile Stress–Strain Diagram',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt23-fig1',
    diagramLabel: 'Figure 1 · Tensile Stress–Strain Diagram of a Metal Sample',
    diagramAlt: 'Tensile stress-strain diagram for determining the 0.5% offset proof stress.',
    text: '0.5% proof stress in MPa',
    opts: ['420', '440', '460', '560', '600'],
    ans: 2,
    hints: [
      'Convert 0.5% strain to decimal strain: 0.5% = 0.005 (halfway between 0 and the 0.01 tick).',
      'Draw a construction line starting at ε = 0.005 parallel to the initial elastic slope (E = 84 GPa): ε(σ) = 0.005 + σ / 84,000.',
      'At σ = 460 MPa, the offset line is at ε = 0.005 + 460/84,000 ≈ 0.0105, where it intersects the curve.'
    ],
    exp: 'A $0.5\\%$ offset corresponds to plastic strain $\\varepsilon_{\\text{offset}} = 0.005$. Drawing a line parallel to the elastic line ($E = 84\\text{ GPa}$) from $\\varepsilon = 0.005$:<br>$$\\varepsilon(\\sigma) = 0.005 + \\frac{\\sigma}{84{,}000}$$At $\\sigma = 460\\text{ MPa}$, $\\varepsilon = 0.005 + 0.0055 = 0.0105$, which intersects the stress–strain curve right above the $0.01$ strain tick. Hence the $0.5\\%$ proof stress is <strong>$460\\text{ MPa}$</strong>.'
  },
  {
    id: 'MT23-Q10',
    numberLabel: 'Q10',
    year: '23 Batch · November 2024',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q7–Q15 (Fig. 1)',
    layoutTag: 'Fig. 1 (4/9) · Ultimate Tensile Strength',
    sharedGroupId: 'mt23_fig1',
    sharedTitle: 'Questions 7–15 · Figure 1 Tensile Stress–Strain Diagram',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt23-fig1',
    diagramLabel: 'Figure 1 · Tensile Stress–Strain Diagram of a Metal Sample',
    diagramAlt: 'Tensile stress-strain diagram peaking slightly above 600 MPa at strain 0.13.',
    text: 'UTS in MPa',
    opts: ['580', '590', '600', '610', '620'],
    ans: 3,
    hints: [
      'Ultimate Tensile Strength (UTS) is the maximum engineering stress reached at the peak of the curve.',
      'Trace horizontally from the peak near strain 0.13 back to the vertical Stress axis.',
      'The peak rises one minor division (10 MPa) above the 600 MPa mark, giving 610 MPa.'
    ],
    exp: 'The <strong>Ultimate Tensile Strength (UTS)</strong> is the maximum stress at the crest of the engineering stress–strain curve (occurring at $\\varepsilon \\approx 0.13$). Tracing across to the stress axis, the peak lies $1$ minor division ($10\\text{ MPa}$) above $600\\text{ MPa}$, giving $\\text{UTS} = $ <strong>$610\\text{ MPa}$</strong>.'
  },
  {
    id: 'MT23-Q11',
    numberLabel: 'Q11',
    year: '23 Batch · November 2024',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q7–Q15 (Fig. 1)',
    layoutTag: 'Fig. 1 (5/9) · Fracture Stress',
    sharedGroupId: 'mt23_fig1',
    sharedTitle: 'Questions 7–15 · Figure 1 Tensile Stress–Strain Diagram',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt23-fig1',
    diagramLabel: 'Figure 1 · Tensile Stress–Strain Diagram of a Metal Sample',
    diagramAlt: 'Tensile stress-strain diagram terminating at fracture near strain 0.19 and stress 460 MPa.',
    text: 'Fracture stress in MPa',
    opts: ['420', '440', '460', '560', '600'],
    ans: 2,
    hints: [
      'Fracture stress is the engineering stress at the very end (rightmost point) of the stress–strain curve.',
      'Locate where the curve terminates near strain 0.19 and project horizontally back to the Stress axis.',
      'It lands 6 minor divisions above 400 MPa (4 divisions below 500 MPa), at 460 MPa.'
    ],
    exp: 'The curve terminates (specimen fractures) near $\\varepsilon \\approx 0.19$ after necking. Projecting the endpoint horizontally to the stress axis lands $6$ minor divisions above $400\\text{ MPa}$, giving a fracture stress of <strong>$460\\text{ MPa}$</strong>.'
  },
  {
    id: 'MT23-Q12',
    numberLabel: 'Q12',
    year: '23 Batch · November 2024',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q7–Q15 (Fig. 1)',
    layoutTag: 'Fig. 1 (6/9) · Uniform Plastic Deformation',
    sharedGroupId: 'mt23_fig1',
    sharedTitle: 'Questions 7–15 · Figure 1 Tensile Stress–Strain Diagram',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt23-fig1',
    diagramLabel: 'Figure 1 · Tensile Stress–Strain Diagram of a Metal Sample',
    diagramAlt: 'Tensile stress-strain diagram showing elastic region up to 0.005, uniform plastic deformation from 0.005 to 0.13, and necking from 0.13 to 0.19.',
    text: 'Uniform plastic deformation is observed at a strain',
    opts: [
      'between 0.00 to $\\approx 0.005$',
      'between 0.00 to 0.13',
      'between 0.00 to 0.19',
      'between 0.13 to 0.19',
      'between $\\approx 0.005$ to 0.13'
    ],
    ans: 4,
    hints: [
      'Divide Figure 1 into its three deformation regimes: elastic, uniform plastic (strain hardening), and non-uniform plastic (necking).',
      'Deformation from 0.00 to ≈0.005 is elastic, and deformation beyond UTS (0.13 to 0.19) is localized necking.',
      'Uniform plastic deformation occurs between the yield strain (≈0.005) and the UTS strain (0.13).'
    ],
    exp: 'On Figure 1, the three deformation regimes are:<br>• $0.00$ to $\\approx 0.005$: elastic deformation.<br>• $\\approx 0.005$ to $0.13$ (yield to UTS): <strong>uniform plastic deformation</strong> (strain hardening across the entire gauge length).<br>• $0.13$ to $0.19$ (UTS to fracture): non-uniform plastic deformation (localized necking).<br><br>Hence uniform plastic deformation occurs <strong>between $\\approx 0.005$ to $0.13$</strong>.'
  },
  {
    id: 'MT23-Q13',
    numberLabel: 'Q13',
    year: '23 Batch · November 2024',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q7–Q15 (Fig. 1)',
    layoutTag: 'Fig. 1 (7/9) · Elastic Unloading',
    sharedGroupId: 'mt23_fig1',
    sharedTitle: 'Questions 7–15 · Figure 1 Tensile Stress–Strain Diagram',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt23-fig1',
    diagramLabel: 'Figure 1 · Tensile Stress–Strain Diagram of a Metal Sample',
    diagramAlt: 'Tensile stress-strain diagram for finding permanent plastic strain after unloading from 500 MPa.',
    text: 'If the specimen used in obtaining the diagram in Figure 1 was unloaded at a stress 500 MPa and immediately reloaded, the new stress-strain diagram would have been started at which point on the x-axis?',
    opts: ['0.00', '0.01', '0.02', '0.04', '0.05'],
    ans: 2,
    hints: [
      'First read the total strain on Figure 1 where the curve crosses σ = 500 MPa (around ε ≈ 0.026).',
      'Unloading follows a straight line parallel to the initial elastic slope E = 84 GPa, recovering elastic strain ε_el = 500 / 84,000 ≈ 0.006.',
      'Subtract recovered elastic strain from total strain: ε_plastic ≈ 0.026 − 0.006 = 0.02.'
    ],
    exp: 'On Figure 1, $\\sigma = 500\\text{ MPa}$ occurs at a total strain $\\varepsilon_{\\text{total}} \\approx 0.026$. Upon unloading, elastic recovery proceeds parallel to the initial elastic modulus ($E = 84\\text{ GPa}$):<br>$$\\varepsilon_{\\text{elastic}} = \\frac{\\sigma}{E} = \\frac{500\\text{ MPa}}{84{,}000\\text{ MPa}} \\approx 0.006$$The permanent plastic strain remaining at $\\sigma = 0$ is:<br>$$\\varepsilon_{\\text{plastic}} = \\varepsilon_{\\text{total}} - \\varepsilon_{\\text{elastic}} \\approx 0.026 - 0.006 = 0.02$$Hence reloading starts at <strong>$0.02$</strong> on the $x$-axis.'
  },
  {
    id: 'MT23-Q14',
    numberLabel: 'Q14',
    year: '23 Batch · November 2024',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q7–Q15 (Fig. 1)',
    layoutTag: 'Fig. 1 (8/9) · Strain-Hardened Yield',
    sharedGroupId: 'mt23_fig1',
    sharedTitle: 'Questions 7–15 · Figure 1 Tensile Stress–Strain Diagram',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt23-fig1',
    diagramLabel: 'Figure 1 · Tensile Stress–Strain Diagram of a Metal Sample',
    diagramAlt: 'Tensile stress-strain diagram illustrating strain hardening after unloading from 500 MPa.',
    text: 'The yield strength (in MPa) of the specimen referred in question 13 would be',
    opts: ['420', '500', '600', '460', 'none above'],
    ans: 1,
    hints: [
      'When a metal is unloaded from the plastic region and immediately reloaded, it retraces the linear elastic unloading path.',
      'Further plastic deformation only resumes once the stress reaches the previous maximum stress applied prior to unloading.',
      'Because the specimen was strain-hardened to 500 MPa before unloading, its new yield strength equals 500 MPa.'
    ],
    exp: 'Upon immediate reloading from the permanent plastic strain $\\varepsilon = 0.02$, the metal behaves linearly elastically along the unloading line until it rejoins the original stress–strain curve at the unloading point ($500\\text{ MPa}$). Due to <strong>strain hardening</strong>, the new yield strength is <strong>$500\\text{ MPa}$</strong>.'
  },
  {
    id: 'MT23-Q15',
    numberLabel: 'Q15',
    year: '23 Batch · November 2024',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q7–Q15 (Fig. 1)',
    layoutTag: 'Fig. 1 (9/9) · Percentage Elongation',
    sharedGroupId: 'mt23_fig1',
    sharedTitle: 'Questions 7–15 · Figure 1 Tensile Stress–Strain Diagram',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt23-fig1',
    diagramLabel: 'Figure 1 · Tensile Stress–Strain Diagram of a Metal Sample',
    diagramAlt: 'Tensile stress-strain diagram illustrating elastic recovery at fracture when measuring percentage elongation after the test.',
    text: 'What would be the percentage elongation shown by the percentage elongation gauge after the test (with reference to Figure 1)?',
    opts: ['0%', '5%', '$\\approx 13\\%$', '$\\approx 18\\%$', '$\\approx 19\\%$'],
    ans: 3,
    hints: [
      'After fracture, the load drops to zero before you fit the two halves together on a percentage elongation gauge.',
      'Remember elastic springback! Total strain at fracture is ~0.189 (≈19%), but elastic strain σ_f / E recovers once stress drops from 460 MPa to zero.',
      'Compute permanent plastic elongation: 0.189 − (460 / 84,000) ≈ 0.189 − 0.0055 = 0.1835 ≈ 18%.'
    ],
    exp: 'At fracture, the total strain is $\\varepsilon_f \\approx 0.189$ ($\\approx 19\\%$) at $\\sigma_f = 460\\text{ MPa}$. However, <strong>after the test</strong> the load is zero, so the elastic strain recovers instantaneously along a line parallel to $E = 84\\text{ GPa}$:<br>$$\\varepsilon_{\\text{elastic}} = \\frac{\\sigma_f}{E} = \\frac{460\\text{ MPa}}{84{,}000\\text{ MPa}} \\approx 0.0055\\;(0.55\\%)$$Subtracting this elastic springback gives the permanent plastic elongation measured on the gauge:<br>$$\\text{\\%EL} = (0.189 - 0.0055) \\times 100\\% \\approx 18.35\\% \\approx \\mathbf{18\\%}$$'
  },

  // ============================================================================
  // QUESTIONS 16–18 · HARDNESS, BENDING (MOR) & IMPACT FRACTURE
  // ============================================================================
  {
    id: 'MT23-Q16',
    numberLabel: 'Q16',
    year: '23 Batch · November 2024',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q16–Q18',
    layoutTag: 'Rockwell Hardness · HRD vs. HRB',
    text: 'Rockwell D (HRD) and Rockwell B (HRB) hardness units both use the same load of 100 kg. However, in HRD diamond cone indenter is used whereas in HRB WC-ball indenter is used. Therefore, for a given metal sample',
    opts: [
      'HRD value = HRB value',
      'HRD value $\\approx$ HRB value',
      'HRD value > HRB value',
      'HRD value < HRB value',
      'Not possible to predict any relationship with the information provided.'
    ],
    ans: 3,
    hints: [
      'Compare how deeply a sharp 120° diamond cone indenter vs. a blunt 1/16-inch WC ball indenter penetrates under the same 100 kg load.',
      'Recall the Rockwell hardness formula: HR = N − h / (0.002 mm), where deeper penetration h yields a LOWER hardness number.',
      'Not only does the sharp diamond cone penetrate deeper (h_D > h_B), diamond-cone scales also use a lower constant N = 100 vs. N = 130 for ball scales!'
    ],
    exp: 'Rockwell hardness is inversely related to permanent indentation depth $h$: $\\text{HR} = N - \\frac{h}{0.002\\text{ mm}}$, where $N = 100$ for diamond-cone scales (HRD) and $N = 130$ for ball scales (HRB).<br><br>Under the same $100\\text{ kg}$ load on the same metal sample, the sharp diamond cone indenter penetrates deeper ($h_D > h_B$) than the blunt WC ball, and starts from a lower scale constant ($100 < 130$). Both effects guarantee <strong>HRD value &lt; HRB value</strong> (e.g., $\\sim 46\\text{ HRD} \\approx 99\\text{ HRB}$ in ASTM E140).'
  },
  {
    id: 'MT23-Q17',
    numberLabel: 'Q17',
    year: '23 Batch · November 2024',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q16–Q18',
    layoutTag: 'Flexural Test · 3-Point Bending MOR',
    text: 'In the 3-point bending test used to determine the modulus of rupture (MOR), increasing the span will',
    opts: [
      'Increase the load at fracture',
      'Decrease the load at fracture',
      'Makes no change in the load at fracture',
      'Increase the MOR',
      'Decrease the MOR'
    ],
    ans: 1,
    hints: [
      'Write the 3-point bending formula for modulus of rupture (flexural strength) of a rectangular beam: MOR = 3 F_f L / (2 b d²).',
      'MOR is a material property (intrinsic fracture stress in bending), so changing the support span L does not change the material’s MOR.',
      'Rearrange for the fracture load: F_f = (2 b d² · MOR) / (3 L). How does F_f change when span L increases?'
    ],
    exp: 'In a 3-point bending test of a rectangular beam (width $b$, thickness $d$, support span $L$), the modulus of rupture is:<br>$$\\text{MOR} = \\frac{3 F_f L}{2 b d^2} \\implies F_f = \\frac{2 b d^2 \\cdot \\text{MOR}}{3 L}$$Because $\\text{MOR}$ is a material property, increasing the span $L$ increases the bending moment ($M = FL/4$) per unit load and therefore will <strong>Decrease the load at fracture</strong>.'
  },
  {
    id: 'MT23-Q18',
    numberLabel: 'Q18',
    year: '23 Batch · November 2024',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q16–Q18',
    layoutTag: 'Figure 2 · Impact Fracture Morphology',
    diagram: 'mt23-fig2',
    diagramLabel: 'Figure 2 · Impact-Tested Specimens A and B',
    diagramAlt:
      'Two Charpy impact-tested bar specimens A and B: Specimen A exhibits large plastic bending, rounded shear lips, lateral expansion, and a rough fibrous fracture surface; Specimen B shows sharp undeformed rectangular edges and a flat granular cleavage fracture face.',
    text: 'Figure 2 shows two specimens after impact testing. What can you deduce about these specimens?',
    opts: [
      'Specimen A has low impact energy',
      'Specimen B has high impact energy',
      'Specimen A is brittle',
      'Specimen B is ductile',
      'None of the above is correct'
    ],
    ans: 4,
    hints: [
      'Inspect the fracture surfaces and bar edges of Specimen A and Specimen B carefully.',
      'Specimen A shows pronounced shear lips, lateral plastic distortion, and a rough fibrous surface (ductile → high impact energy).',
      'Specimen B shows a flat, granular cleavage surface with sharp undeformed 90° edges (brittle → low impact energy). Now check options (i)–(iv)!'
    ],
    exp: 'Comparing the two fractured Charpy impact specimens in Figure 2:<br>• <strong>Specimen A:</strong> Displays substantial plastic distortion, curved shear lips, lateral expansion, and a dull, rough fibrous fracture surface $\\implies$ <strong>ductile</strong> with <strong>high impact energy</strong>.<br>• <strong>Specimen B:</strong> Displays sharp, undeformed rectangular corners and a flat, faceted granular cleavage face $\\implies$ <strong>brittle</strong> with <strong>low impact energy</strong>.<br><br>Statements (i)–(iv) all state the exact opposite, so <strong>None of the above is correct</strong>.'
  },

  // ============================================================================
  // QUESTIONS 19–25 · POLYMER DEGRADATION & METALLIC CORROSION
  // ============================================================================
  {
    id: 'MT23-Q19',
    numberLabel: 'Q19',
    year: '23 Batch · November 2024',
    unit: 'Degradation',
    section: 'Multiple Choice · Q19–Q25',
    layoutTag: 'Polymer Degradation · UV Radiation',
    text: 'Degradation of a polymer due to UV rays is named as ........ degradation.',
    opts: ['thermal', 'mechanical', 'radio', 'photo', 'chemical'],
    ans: 3,
    hints: [
      'Ultraviolet (UV) rays are a form of electromagnetic light radiation (photons).',
      'What Greek prefix means “light”?',
      'Light- or UV-induced polymer breakdown is called photodegradation.'
    ],
    exp: 'Ultraviolet (UV) photons carry sufficient energy to break covalent bonds in polymer chains and initiate free-radical oxidation; degradation caused by light/UV radiation is termed <strong>photo</strong>degradation.'
  },
  {
    id: 'MT23-Q20',
    numberLabel: 'Q20',
    year: '23 Batch · November 2024',
    unit: 'Degradation',
    section: 'Multiple Choice · Q19–Q25',
    layoutTag: 'Polymer Degradation · Chain Scission',
    text: 'Scission is a mechanism of polymer degradation that results in',
    opts: [
      'reduction in molecular weight',
      'swelling of polymers',
      'dissolution of polymers',
      'molecular cross-linking',
      'polymerization'
    ],
    ans: 0,
    hints: [
      '“Scission” literally means cutting or severing (like scissors).',
      'In polymer degradation, chain scission breaks covalent bonds along the main polymer backbone.',
      'Cutting long polymer chains into shorter chain fragments directly lowers the average molecular weight.'
    ],
    exp: '<strong>Chain scission</strong> is the cleavage of primary covalent bonds along a polymer backbone, splitting long macromolecules into shorter fragments and directly causing a <strong>reduction in molecular weight</strong> (which lowers strength and toughness).'
  },
  {
    id: 'MT23-Q21',
    numberLabel: 'Q21',
    year: '23 Batch · November 2024',
    unit: 'Degradation',
    section: 'Multiple Choice · Q19–Q25',
    layoutTag: 'Polymer Structure · Hydrocarbon Chains',
    text: 'The susceptibility of a polymer to degradation depends on its structure. Hydrocarbon based polymers are usually susceptible to',
    opts: [
      'Ultraviolet degradation',
      'Photodegradation',
      'Thermal degradation',
      'Chemical degradation',
      'Mechanical degradation'
    ],
    ans: 2,
    hints: [
      'Notice that options (i) “Ultraviolet degradation” and (ii) “Photodegradation” refer to the same UV-light process.',
      'Nonpolar hydrocarbon polymers (C–C and C–H chains like PE and PP) resist aqueous acids/bases well, making chemical hydrolysis less severe than in polyesters or polyamides.',
      'Compare C–C/C–H bond energies against C–F (PTFE) or Si–O (silicones): hydrocarbon backbones have relatively low thermal stability and readily undergo chain scission at elevated temperatures.'
    ],
    exp: 'Hydrocarbon-based polymers (e.g., polyethylene, polypropylene, polystyrene) possess nonpolar $\\text{C–C}$ and $\\text{C–H}$ covalent backbones that resist aqueous chemical attack well, while options (i) and (ii) denote the same UV/photo process. Because $\\text{C–C}$ and $\\text{C–H}$ bonds have lower dissociation energies than fluorocarbon ($\\text{C–F}$) or silicone ($\\text{Si–O}$) chains, hydrocarbon polymers have low service temperatures and are particularly susceptible to <strong>Thermal degradation</strong> (random thermal chain scission and depolymerization).'
  },
  {
    id: 'MT23-Q22',
    numberLabel: 'Q22',
    year: '23 Batch · November 2024',
    unit: 'Degradation',
    section: 'Multiple Choice · Q19–Q25',
    layoutTag: 'Electrochemical Corrosion · Galvanic Potential',
    text: 'Which of the following is correct with regard to corrosion of metals?',
    opts: [
      'It occurs by electrochemical action',
      'Metal with most negative electrode potential become the cathode and being protected',
      'Metal with least negative electrode potential become the anode and corrodes',
      'All of the above',
      'Only (i) & (iii)'
    ],
    ans: 0,
    hints: [
      'Recall how standard reduction potentials determine anode vs. cathode in a galvanic corrosion cell.',
      'The metal with the MORE negative electrode potential (more active, e.g., Zn or Mg) oxidizes first — it becomes the ANODE and corrodes!',
      'Both statements (ii) and (iii) have anode and cathode reversed, leaving only statement (i).'
    ],
    exp: '• <strong>(i) Correct:</strong> Metallic corrosion occurs by <strong>electrochemical action</strong> (coupled anodic oxidation and cathodic reduction).<br>• <strong>(ii) Incorrect:</strong> The metal with the most negative electrode potential is more electrochemically active and becomes the <em>anode</em> (corroding), not the cathode.<br>• <strong>(iii) Incorrect:</strong> The metal with the least negative (more noble) potential becomes the <em>cathode</em> and is protected.<br><br>Therefore, only <strong>It occurs by electrochemical action</strong> is correct.'
  },
  {
    id: 'MT23-Q23',
    numberLabel: 'Q23',
    year: '23 Batch · November 2024',
    unit: 'Degradation',
    section: 'Multiple Choice · Q19–Q25',
    layoutTag: 'Corrosion Prevention · Sacrificial Protection',
    text: '“Calcium is used in automobile engines to prevent corrosion”. The protection method used here is categorized as',
    opts: [
      'Anodic protection',
      'Impressed current cathodic protection',
      'Sacrificial protection',
      'Barrier method',
      'Both (iii) and (iv) are correct'
    ],
    ans: 2,
    hints: [
      'Eliminate methods requiring an external power source: both anodic protection (potentiostat) and impressed current cathodic protection (DC rectifier) do not apply here.',
      'Calcium is not applied as an inert surface paint or physical coating (ruling out barrier method).',
      'Calcium has a strongly negative electrode potential (−2.87 V) and reacts preferentially to spare the engine metal — which protection category is this?'
    ],
    exp: 'Neither anodic protection nor impressed current cathodic protection applies (no external power source is used), and calcium does not form a passive physical barrier coating. Because calcium is far more electrochemically active ($E^\\circ = -2.87\\text{ V}$) than steel/aluminum engine alloys and reacts preferentially to spare the engine metal (and in motor oils, alkaline calcium additives preferentially neutralize corrosive combustion acids), this is categorized as <strong>Sacrificial protection</strong>.'
  },
  {
    id: 'MT23-Q24',
    numberLabel: 'Q24',
    year: '23 Batch · November 2024',
    unit: 'Degradation',
    section: 'Multiple Choice · Q19–Q25',
    layoutTag: 'Corrosion Prevention · Inhibitors',
    text: '“Metallic corrosion can be prevented by adding corrosion inhibitors”. Which of the following is/are false about inhibitors?',
    opts: [
      'Inhibitors are added in small amounts to the environment',
      'Inhibitors make changes to the environment',
      'Inhibitors form barriers between the metal and the environment',
      'Inhibitors show synergistic effect',
      'Both (iii) & (iv) are false'
    ],
    ans: 1,
    hints: [
      'Check the standard ISO 8044 / corrosion engineering definition of a corrosion inhibitor.',
      'Inhibitors are added in small concentrations (ppm), adsorb on metal surfaces to form thin barrier films, and often display synergism when combined.',
      'By definition, inhibitors reduce corrosion WITHOUT significantly altering the bulk corrosive environment (unlike bulk neutralization or deaeration).'
    ],
    exp: 'By standard definition (ISO 8044), a corrosion inhibitor is added in <strong>small amounts</strong> (i — true), adsorbs/passivates at the metal–electrolyte interface to <strong>form protective barrier films</strong> (iii — true), and combinations of inhibitors can exhibit a <strong>synergistic effect</strong> (iv — true) — all <em>without significantly altering the bulk environment</em>. Thus <strong>Inhibitors make changes to the environment</strong> is the false statement.'
  },
  {
    id: 'MT23-Q25',
    numberLabel: 'Q25',
    year: '23 Batch · November 2024',
    unit: 'Degradation',
    section: 'Multiple Choice · Q19–Q25',
    layoutTag: 'Stainless Steel · Corrosion Resistance',
    text: 'Stainless steel is usually protected against',
    opts: [
      'Crevice corrosion',
      'Uniform corrosion',
      'Pitting corrosion',
      'Erosion corrosion',
      'All the above'
    ],
    ans: 1,
    hints: [
      'Stainless steel relies on an ultrathin, self-healing passive Cr₂O₃ film for its corrosion resistance.',
      'While this passive layer protects the whole exposed surface evenly, it can break down locally in stagnant oxygen-starved crevices, chloride environments, or high-velocity flow.',
      'Which form of general surface attack does stainless steel resist best, whereas it remains susceptible to the three localized forms?'
    ],
    exp: 'Stainless steel’s adherent passive $\\text{Cr}_2\\text{O}_3$ surface film gives it excellent protection against <strong>Uniform corrosion</strong> (general attack across exposed surfaces). Conversely, localized breakdown of that passive film makes stainless steel notoriously <em>susceptible</em> to crevice corrosion (oxygen depletion), pitting corrosion (chloride attack), and erosion corrosion (mechanical stripping of the film).'
  },

  // ============================================================================
  // QUESTIONS 26–35 · CRYSTAL STRUCTURE (FIGURE 3 CUBIC UNIT CELL)
  // ============================================================================
  {
    id: 'MT23-Q26',
    numberLabel: 'Q26',
    year: '23 Batch · November 2024',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 3)',
    layoutTag: 'Fig. 3 (1/10) · Visual Options · FCC Plane PQRS',
    sharedGroupId: 'mt23_fig3',
    sharedTitle: 'Questions 26–35 · Figure 3 Cubic Unit Cell',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt23-fig3',
    diagramLabel: 'Figure 3 · Cubic Unit Cell ABCDEFGH',
    diagramAlt:
      'Cubic unit cell ABCDEFGH with origin at H, x-axis along HA, y-axis along HC, z-axis along HE, and midpoints P on EF, Q on DG, R on CB, and S on HA.',
    givenData: ['Origin $H(0,0,0)$', '$P(\\frac{1}{2},0,1),\\; Q(\\frac{1}{2},1,1),\\; R(\\frac{1}{2},1,0),\\; S(\\frac{1}{2},0,0)$'],
    text: 'Appearance of plane PQRS of face centered cubic structure will be',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    optDiagrams: [
      'mt23-q26-opt1',
      'mt23-q26-opt2',
      'mt23-q26-opt3',
      'mt23-q26-opt4',
      'mt23-q26-opt5'
    ],
    ans: 1,
    hints: [
      'Plane PQRS is the vertical mid-plane x = 1/2 slicing through the middle of the cubic unit cell.',
      'In FCC, atomic radius is R = a√2 / 4 ≈ 0.354a < a/2, so corner atoms (x = 0, 1) and front/back face centers do not reach x = 1/2.',
      'The four remaining face-centered atoms at (1/2, 1/2, 1), (1/2, 1/2, 0), (1/2, 0, 1/2), and (1/2, 1, 1/2) sit at the four edge midpoints of square PQRS and touch each other!'
    ],
    exp: 'Plane $PQRS$ is the mid-plane $x = \\tfrac{1}{2}$. In an <strong>FCC</strong> unit cell, $R = \\frac{a\\sqrt{2}}{4} \\approx 0.354a < \\frac{a}{2}$, so corner atoms ($x = 0, 1$) and front/back face centers do not intersect $PQRS$.<br><br>The four side/top/bottom face-centered atoms at $(\\tfrac{1}{2},\\tfrac{1}{2},1)$, $(\\tfrac{1}{2},\\tfrac{1}{2},0)$, $(\\tfrac{1}{2},0,\\tfrac{1}{2})$, and $(\\tfrac{1}{2},1,\\tfrac{1}{2})$ lie directly on the four edge midpoints of square $PQRS$. Adjacent centers are separated by $\\sqrt{(a/2)^2 + (a/2)^2} = \\frac{a\\sqrt{2}}{2} = 2R$, producing four mutually tangent semicircles — <strong>option (ii)</strong>.<br><br><em>(Note: the printed paper had two typographical slips in the shared stem: “respe4ctively” and “Use Figure 2” for Figure 3.)</em>'
  },
  {
    id: 'MT23-Q27',
    numberLabel: 'Q27',
    year: '23 Batch · November 2024',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 3)',
    layoutTag: 'Fig. 3 (2/10) · Miller Indices PQRS',
    sharedGroupId: 'mt23_fig3',
    sharedTitle: 'Questions 26–35 · Figure 3 Cubic Unit Cell',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt23-fig3',
    diagramLabel: 'Figure 3 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH showing mid-plane PQRS at x = 1/2.',
    givenData: ['$x\\text{-intercept} = \\frac{1}{2}$', '$y\\text{-intercept} = \\infty$', '$z\\text{-intercept} = \\infty$'],
    text: 'The miller indices of plane PQRS',
    opts: [
      '$(\\tfrac{1}{2}\\;\\tfrac{1}{2}\\;\\tfrac{1}{2})$',
      '$(222)$',
      '$(\\tfrac{1}{2}\\;0\\;0)$',
      '$(200)$',
      '$(100)$'
    ],
    ans: 3,
    hints: [
      'Find the intercepts of plane PQRS on the x-, y-, and z-axes from origin H(0, 0, 0).',
      'PQRS intersects the x-axis at S(1/2, 0, 0) and is strictly parallel to both the y- and z-axes: intercepts = (1/2, ∞, ∞).',
      'Take reciprocals to get (2, 0, 0) — and remember: for crystallographic planes, do NOT reduce (200) to (100), because (200) specifies half the interplanar spacing!'
    ],
    exp: 'Plane $PQRS$ intercepts the $x$-axis at $S(\\tfrac{1}{2}, 0, 0)$ and is parallel to the $y$- and $z$-axes ($y = \\infty$, $z = \\infty$). Taking reciprocals:<br>$$\\left(\\frac{1}{1/2},\\; \\frac{1}{\\infty},\\; \\frac{1}{\\infty}\\right) = (200)$$Hence the Miller indices are <strong>$(200)$</strong>. In crystallography, $(200)$ is <em>not</em> reduced to $(100)$ because it represents the parallel plane family at half the spacing ($d_{200} = a/2$, passing through $x = \\tfrac{1}{2}$).'
  },
  {
    id: 'MT23-Q28',
    numberLabel: 'Q28',
    year: '23 Batch · November 2024',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 3)',
    layoutTag: 'Fig. 3 (3/10) · BCC Planar Density PQRS',
    sharedGroupId: 'mt23_fig3',
    sharedTitle: 'Questions 26–35 · Figure 3 Cubic Unit Cell',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt23-fig3',
    diagramLabel: 'Figure 3 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH showing BCC mid-plane PQRS containing the body-centered atom.',
    text: 'Planar density of plane PQRS, if this unit cell belongs to BCC structure and if “a” is the lattice constant',
    opts: ['$0$', '$a^2$', '$2a^{-2}$', '$a^{-2}$', '$1$'],
    ans: 3,
    hints: [
      'Planar density is defined as (number of atom centers lying on the plane) / (area of the plane).',
      'Plane PQRS is a square of side a (area = a²) located at x = 1/2.',
      'In BCC, corner atoms sit at x = 0 and x = 1 (off the plane), while the single body-centered atom at (1/2, 1/2, 1/2) lies completely inside PQRS.'
    ],
    exp: 'Square plane $PQRS$ ($x = \\tfrac{1}{2}$) has area $A = a^2$. In a <strong>BCC</strong> unit cell, none of the $8$ corner atom centers lie on $x = \\tfrac{1}{2}$, whereas the single body-centered atom at $(\\tfrac{1}{2}, \\tfrac{1}{2}, \\tfrac{1}{2})$ lies wholly inside $PQRS$ ($N = 1$):<br>$$\\text{PD}_{PQRS} = \\frac{N}{A} = \\frac{1}{a^2} = a^{-2}$$Thus the planar density is <strong>$a^{-2}$</strong>.'
  },
  {
    id: 'MT23-Q29',
    numberLabel: 'Q29',
    year: '23 Batch · November 2024',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 3)',
    layoutTag: 'Fig. 3 (4/10) · Direction FR',
    sharedGroupId: 'mt23_fig3',
    sharedTitle: 'Questions 26–35 · Figure 3 Cubic Unit Cell',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt23-fig3',
    diagramLabel: 'Figure 3 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH showing crystallographic direction vector from F(1,0,1) to R(1/2,1,0).',
    givenData: ['$F = (1, 0, 1)$', '$R = (\\frac{1}{2}, 1, 0)$'],
    text: 'The miller indices of direction FR',
    opts: [
      '$[122]$',
      '$[02\\bar{1}]$',
      '$[\\bar{1}2\\bar{2}]$',
      '$[\\bar{2}1\\bar{2}]$',
      '$[212]$'
    ],
    ans: 2,
    hints: [
      'Read the coordinates of tail F and head R using origin H(0,0,0): F = (1, 0, 1) and R = (1/2, 1, 0).',
      'Subtract tail from head: R − F = (1/2 − 1, 1 − 0, 0 − 1) = (−1/2, 1, −1).',
      'Multiply by 2 to clear the fraction: (−1, 2, −2) → [1̄22̄].'
    ],
    exp: 'With origin $H(0,0,0)$, $F = (1, 0, 1)$ and midpoint $R = (\\tfrac{1}{2}, 1, 0)$. Subtracting tail from head:<br>$$\\overrightarrow{FR} = R - F = \\left(\\frac{1}{2} - 1,\\; 1 - 0,\\; 0 - 1\\right) = \\left(-\\frac{1}{2},\\; 1,\\; -1\\right)$$Multiplying by $2$ to clear fractions gives the direction indices <strong>$[\\bar{1}2\\bar{2}]$</strong>.'
  },
  {
    id: 'MT23-Q30',
    numberLabel: 'Q30',
    year: '23 Batch · November 2024',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 3)',
    layoutTag: 'Fig. 3 (5/10) · Plane FGRS',
    sharedGroupId: 'mt23_fig3',
    sharedTitle: 'Questions 26–35 · Figure 3 Cubic Unit Cell',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt23-fig3',
    diagramLabel: 'Figure 3 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH showing inclined plane FGRS.',
    givenData: ['$F(1,0,1),\\; G(1,1,1)$', '$R(\\frac{1}{2},1,0),\\; S(\\frac{1}{2},0,0)$'],
    text: 'The miller indices of plane FGRS',
    opts: [
      '$(102)$',
      '$(201)$',
      '$(\\bar{2}01)$',
      '$(012)$',
      '$(20\\bar{1})$'
    ],
    ans: 4,
    hints: [
      'Edges FG and SR run parallel to the y-axis, so the y-intercept is ∞ (k = 0).',
      'Point S(1/2, 0, 0) lies directly on the x-axis, giving x-intercept = 1/2.',
      'Extend line FS from F(1, 0, 1) through S(1/2, 0, 0) to x = 0: z drops to −1 (z-intercept = −1). Take reciprocals of (1/2, ∞, −1).'
    ],
    exp: 'The vertices are $F(1,0,1)$, $G(1,1,1)$, $R(\\tfrac{1}{2},1,0)$, and $S(\\tfrac{1}{2},0,0)$:<br>• Parallel to $y$-axis $\\implies y$-intercept $= \\infty$.<br>• Passes through $S(\\tfrac{1}{2},0,0) \\implies x$-intercept $= \\tfrac{1}{2}$.<br>• In the $xz$-plane, line $FS$ satisfies $2x - z = 1$; at $x = 0$, $z = -1$.<br><br>Taking reciprocals of $(\\tfrac{1}{2},\\; \\infty,\\; -1)$ gives Miller indices <strong>$(20\\bar{1})$</strong>.'
  },
  {
    id: 'MT23-Q31',
    numberLabel: 'Q31',
    year: '23 Batch · November 2024',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 3)',
    layoutTag: 'Fig. 3 (6/10) · Close-Packed Direction FC',
    sharedGroupId: 'mt23_fig3',
    sharedTitle: 'Questions 26–35 · Figure 3 Cubic Unit Cell',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt23-fig3',
    diagramLabel: 'Figure 3 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH showing body diagonal direction FC.',
    givenData: ['$F = (1, 0, 1)$', '$C = (0, 1, 0)$'],
    text: 'If direction FC is a close packed direction, to which lattice the unit cell shown in figure 3 belongs to?',
    opts: [
      'BCC',
      'FCC',
      'Simple cubic',
      'Both (i) and (ii)',
      'Direction FC cannot be a close packed direction for any of the cubic structures'
    ],
    ans: 0,
    hints: [
      'Compute the direction vector FC from F(1, 0, 1) to C(0, 1, 0).',
      'FC = (−1, 1, −1) = [1̄11̄], which is a cube body diagonal belonging to the <111> family.',
      'In which cubic crystal structure do atoms touch continuously along the body diagonal <111> (4R = a√3)?'
    ],
    exp: 'From $F(1,0,1)$ to $C(0,1,0)$, $\\overrightarrow{FC} = C - F = [\\bar{1}1\\bar{1}] \\in \\langle 111 \\rangle$, which is a <strong>body diagonal</strong> of the cube. Atoms touch along $\\langle 111 \\rangle$ ($4R = a\\sqrt{3}$) in the <strong>BCC</strong> lattice (whereas FCC is close-packed along $\\langle 110 \\rangle$ face diagonals and SC along $\\langle 100 \\rangle$ edges).'
  },
  {
    id: 'MT23-Q32',
    numberLabel: 'Q32',
    year: '23 Batch · November 2024',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 3)',
    layoutTag: 'Fig. 3 (7/10) · Close-Packed Plane HDB',
    sharedGroupId: 'mt23_fig3',
    sharedTitle: 'Questions 26–35 · Figure 3 Cubic Unit Cell',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt23-fig3',
    diagramLabel: 'Figure 3 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH showing equilateral diagonal plane HDB belonging to the {111} family.',
    givenData: ['$H = (0, 0, 0)$', '$D = (0, 1, 1)$', '$B = (1, 1, 0)$'],
    text: 'If plane HDB is a close packed plane, to which lattice does the unit cell shown in Figure 3 belong?',
    opts: [
      'BCC',
      'FCC',
      'Simple cubic',
      'Both (ii) and (ii)',
      'Plane HDB cannot be a close packed plane for any cubic structure'
    ],
    ans: 1,
    hints: [
      'Look at the three edges of triangle HDB: HD, HB, and DB are all face diagonals of length a√2!',
      'Find the normal vector HD × HB = (0, 1, 1) × (1, 1, 0) = (−1, 1, −1), so plane HDB belongs to the {111} family.',
      'Which cubic crystal structure has close-packed {111} planes (planar packing factor = π / (2√3) ≈ 90.7%)?'
    ],
    exp: 'Using $H(0,0,0)$, $D(0,1,1)$, and $B(1,1,0)$, the plane normal is:<br>$$\\overrightarrow{HD} \\times \\overrightarrow{HB} = (0,1,1) \\times (1,1,0) = (-1, 1, -1)$$Thus plane $HDB$ belongs to the <strong>$\\{111\\}$</strong> family (an equilateral triangle of face diagonals of length $a\\sqrt{2}$). Only <strong>FCC</strong> has close-packed $\\{111\\}$ planes (planar packing fraction $\\frac{\\pi}{2\\sqrt{3}} \\approx 90.7\\%$). <em>(Note: option iv is printed verbatim as “Both (ii) and (ii)” on the exam paper.)</em>'
  },
  {
    id: 'MT23-Q33',
    numberLabel: 'Q33',
    year: '23 Batch · November 2024',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 3)',
    layoutTag: 'Fig. 3 (8/10) · BCC Close-Packed Plane',
    sharedGroupId: 'mt23_fig3',
    sharedTitle: 'Questions 26–35 · Figure 3 Cubic Unit Cell',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt23-fig3',
    diagramLabel: 'Figure 3 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH used to inspect planes PQRS, ABCH, FGCH, and FDB.',
    text: 'Which of the following is a close packed plane in a BCC lattice?',
    opts: ['PQRS', 'ABCH', 'FGCH', 'FDB', 'None above'],
    ans: 4,
    hints: [
      'Identify each plane family: PQRS and ABCH are {100}, FGCH is {110}, and FDB is {111}.',
      'Be careful not to confuse “most densely packed plane” with a true “close-packed plane” (hexagonal arrangement, 90.7% packing)!',
      'In BCC, {110} (FGCH) has the highest planar packing (83.3%), which is still below 90.7% — BCC possesses NO close-packed planes.'
    ],
    exp: 'A true <strong>close-packed plane</strong> arranges spheres in a hexagonal sheet touching $6$ in-plane neighbors (planar packing fraction $\\frac{\\pi}{2\\sqrt{3}} \\approx 90.7\\%$). In <strong>BCC</strong>, plane $FGCH \\in \\{110\\}$ is the <em>most densely packed</em> plane, yet its planar packing fraction is only $\\frac{3\\pi}{8\\sqrt{2}} \\approx 83.3\\% < 90.7\\%$. Because BCC has <strong>no close-packed planes</strong>, the answer is <strong>None above</strong>.'
  },
  {
    id: 'MT23-Q34',
    numberLabel: 'Q34',
    year: '23 Batch · November 2024',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 3)',
    layoutTag: 'Fig. 3 (9/10) · FCC Octahedral Interstice',
    sharedGroupId: 'mt23_fig3',
    sharedTitle: 'Questions 26–35 · Figure 3 Cubic Unit Cell',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt23-fig3',
    diagramLabel: 'Figure 3 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH highlighting edge midpoint P as an FCC octahedral interstitial site.',
    text: 'Octahedral interstice/s in FCC is/are located at point/s',
    opts: ['E', 'B', 'P', 'H', 'nowhere'],
    ans: 2,
    hints: [
      'Where are octahedral interstitial sites (surrounded by 6 equidistant host atoms forming an octahedron) located in an FCC unit cell?',
      'Points E, B, and H are cube corners occupied by host FCC atoms, NOT interstitial voids.',
      'FCC octahedral interstices sit at the unit-cell body center (1/2, 1/2, 1/2) and at all 12 cube-edge midpoints — check which listed point is an edge midpoint!'
    ],
    exp: 'In an <strong>FCC</strong> unit cell, the $4$ octahedral interstitial sites lie at the body center $(\\tfrac{1}{2}, \\tfrac{1}{2}, \\tfrac{1}{2})$ and at all $12$ <strong>edge midpoints</strong> ($12 \\times \\tfrac{1}{4} = 3$). Points $E$, $B$, and $H$ are cube corners occupied by host atoms, whereas <strong>P</strong> $= (\\tfrac{1}{2}, 0, 1)$ is the midpoint of edge $EF$ (equidistant by $a/2$ from $6$ nearest-neighbor FCC atoms), making <strong>P</strong> an octahedral interstice.'
  },
  {
    id: 'MT23-Q35',
    numberLabel: 'Q35',
    year: '23 Batch · November 2024',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 3)',
    layoutTag: 'Fig. 3 (10/10) · Simple Cubic Atomic Radius',
    sharedGroupId: 'mt23_fig3',
    sharedTitle: 'Questions 26–35 · Figure 3 Cubic Unit Cell',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt23-fig3',
    diagramLabel: 'Figure 3 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH for simple cubic lattice parameter calculation.',
    text: 'If the structure in figure 3 is a simple cubic and if the lattice parameter is $2\\text{ Å}$, find atomic radius in $\\text{Å}$?',
    opts: ['2', '0.7', '1', '0.9', '0.5'],
    ans: 2,
    hints: [
      'In a simple cubic (SC) unit cell, corner atoms touch directly along every cube edge.',
      'Therefore, the cube edge length (lattice parameter a) equals two atomic radii: a = 2R.',
      'Substitute a = 2 Å to get R = 2 / 2 = 1 Å.'
    ],
    exp: 'In a <strong>simple cubic</strong> crystal, corner atoms touch along the cube edges, so $a = 2R$. Given $a = 2\\text{ Å}$:<br>$$R = \\frac{a}{2} = \\frac{2\\text{ Å}}{2} = \\mathbf{1}\\text{ Å}$$'
  },

  // ============================================================================
  // QUESTIONS 36–45 · ELECTRICAL PROPERTIES & CONDUCTIVE POLYMERS
  // ============================================================================
  {
    id: 'MT23-Q36',
    numberLabel: 'Q36',
    year: '23 Batch · November 2024',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q36–Q45',
    layoutTag: 'Conductivity Classification',
    text: 'Which of the following materials typically exhibit high electrical conductivity?',
    opts: ['Insulators', 'Semiconductor', 'Conductors', 'Dielectrics', 'Superconductors'],
    ans: 2,
    hints: [
      'Pay close attention to the word “typically” — ordinary room-temperature material classification.',
      'Insulators and dielectrics have very low conductivity, semiconductors are intermediate, and superconductors lose resistance only below a cryogenic critical temperature Tc.',
      'Metals and other materials defined by typically high electrical conductivity (~10⁷ (Ω·m)⁻¹) are called conductors.'
    ],
    exp: 'Engineering materials are classified by electrical conductivity into insulators/dielectrics (very low $\\sigma$), semiconductors (intermediate $\\sigma$), and <strong>Conductors</strong> (typically high $\\sigma \\sim 10^7\\text{ (}\\Omega\\cdot\\text{m)}^{-1}$ under normal conditions). By contrast, superconductors exhibit zero resistance only below their critical temperature $T_c$ and critical field $H_c$.'
  },
  {
    id: 'MT23-Q37',
    numberLabel: 'Q37',
    year: '23 Batch · November 2024',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q36–Q45',
    layoutTag: 'Electron Drift Velocity',
    text: 'Drift velocity of electrons in a conductor is influenced by',
    opts: [
      'the Fermi level of the material',
      'the concentration of holes in the material',
      'the material’s dimensions',
      'the bandgap of the material',
      'the electric field applied to the material'
    ],
    ans: 4,
    hints: [
      'Recall the fundamental equation relating electron drift velocity v_d and carrier mobility μ_e.',
      'v_d = μ_e · E, where E is the applied electric field.',
      'Increasing the applied electric field accelerates free electrons more strongly between scattering collisions, increasing drift velocity.'
    ],
    exp: 'In an electrical conductor, the average electron drift velocity $v_d$ is directly proportional to the applied electric field $\\mathcal{E}$:<br>$$v_d = \\mu_e \\mathcal{E}$$Hence drift velocity is directly influenced by <strong>the electric field applied to the material</strong> (and electron mobility $\\mu_e$).'
  },
  {
    id: 'MT23-Q38',
    numberLabel: 'Q38',
    year: '23 Batch · November 2024',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q36–Q45',
    layoutTag: 'Carrier Mobility Definition',
    text: 'Carrier mobility is a measure of',
    opts: [
      'the number of electrons present in the material',
      'the speed of an electron in an electric field',
      'the ease with which carriers can move through a material',
      'the energy of the carriers in the material',
      'the strength of an applied electric field'
    ],
    ans: 2,
    hints: [
      'Do not confuse mobility μ with drift velocity v_d (option ii is drift speed, not mobility).',
      'Mobility μ = v_d / E = qτ / m* quantifies drift velocity per unit applied electric field, inversely related to lattice/impurity scattering.',
      'Physically, higher mobility means carriers experience fewer scattering hindrances — greater ease of movement through the crystal.'
    ],
    exp: '<strong>Carrier mobility</strong> ($\\mu = v_d / \\mathcal{E}$) is the drift velocity achieved per unit electric field and reflects the frequency of scattering events. Physically, it is a measure of <strong>the ease with which carriers can move through a material</strong> (whereas option ii describes drift velocity, not mobility).'
  },
  {
    id: 'MT23-Q39',
    numberLabel: 'Q39',
    year: '23 Batch · November 2024',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q36–Q45',
    layoutTag: 'Extrinsic Semiconductors · Acceptor Level',
    text: 'In a semiconductor with a bandgap of $1.1\\text{ eV}$, the valence band edge is at $0.5\\text{ eV}$, and the conduction band edge is at $1.6\\text{ eV}$. Which of the following is the most likely energy level for an acceptor state?',
    opts: ['0.55 eV', '0.9 eV', '1.05 eV', '1.2 eV', '0.05 eV'],
    ans: 0,
    hints: [
      'Acceptor dopants (p-type) create shallow localized empty states inside the bandgap just ABOVE the valence band edge Ev.',
      'Typical shallow acceptor ionization energy is ~0.01–0.08 eV above Ev.',
      'Be careful! Here Ev = 0.5 eV (not 0 eV), so Ev + 0.05 eV = 0.55 eV (0.05 eV lies deep inside the valence band!).'
    ],
    exp: 'An <strong>acceptor state</strong> ($p$-type impurity, such as B in Si) introduces a shallow energy level inside the bandgap just <em>above</em> the valence band edge $E_v$ (typically $0.01\\text{–}0.08\\text{ eV}$ above $E_v$) so valence electrons can easily excite into it, leaving mobile holes.<br><br>Given $E_v = 0.5\\text{ eV}$ and $E_c = 1.6\\text{ eV}$ (mid-gap $= 1.05\\text{ eV}$):<br>$$E_a \\approx E_v + 0.05\\text{ eV} = 0.5 + 0.05 = \\mathbf{0.55\\text{ eV}}$$<em>($0.05\\text{ eV}$ is a trap — it lies below $E_v$, inside the valence band.)</em>'
  },
  {
    id: 'MT23-Q40',
    numberLabel: 'Q40',
    year: '23 Batch · November 2024',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q36–Q45',
    layoutTag: 'Band Theory · Fermi Energy',
    text: 'The Fermi energy of a material is best defined as',
    opts: [
      'The energy required to remove an electron from the material',
      'The maximum energy of the electrons at absolute zero temperature',
      'The average energy of electrons in a solid',
      'The energy gap between the valence and conduction bands',
      'The energy at the middle of the gap between valence and conduction bands'
    ],
    ans: 1,
    hints: [
      'Rule out option (i) — that is the work function — and option (iv) — that is the bandgap.',
      'Option (v) only describes an intrinsic semiconductor, not metals or doped materials in general.',
      'At T = 0 K, electrons fill all available quantum states from the lowest energy up to a sharp cutoff level: the Fermi energy E_F.'
    ],
    exp: 'At $T = 0\\text{ K}$, electrons fill all lowest available energy states up to the highest occupied state, defined as the <strong>Fermi energy ($E_F$)</strong> — i.e., <strong>The maximum energy of the electrons at absolute zero temperature</strong>.<br><br><em>(Option i is the work function, iv is the bandgap, and v applies only to intrinsic semiconductors.)</em>'
  },
  {
    id: 'MT23-Q41',
    numberLabel: 'Q41',
    year: '23 Batch · November 2024',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q36–Q45',
    layoutTag: 'Statistical Mechanics · Fermi-Dirac',
    text: 'The Fermi-Dirac distribution describes',
    opts: [
      'The probability of finding electrons within the bandgap',
      'The distribution of electrons within energy levels',
      'The fraction of free electrons in a material',
      'The probability of electrons occupying energy states at different temperatures',
      'The probability of finding an electron within conduction band'
    ],
    ans: 3,
    hints: [
      'Write the Fermi–Dirac formula: f(E) = 1 / [1 + exp((E − E_F) / (k_B T))].',
      'Notice the output f(E) ∈ [0, 1] is an occupation probability for an available quantum state at energy E.',
      'Crucially, f(E) explicitly depends on temperature T, broadening around E_F as temperature increases.'
    ],
    exp: 'The <strong>Fermi–Dirac distribution</strong> function,<br>$$f(E) = \\frac{1}{1 + \\exp\\!\\left(\\frac{E - E_F}{k_B T}\\right)}$$gives <strong>The probability of electrons occupying energy states at different temperatures</strong> (forming a sharp step at $T = 0\\text{ K}$ that thermally smears across $\\sim k_B T$ around $E_F$ at $T > 0$).'
  },
  {
    id: 'MT23-Q42',
    numberLabel: 'Q42',
    year: '23 Batch · November 2024',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q36–Q45',
    layoutTag: 'Intrinsic Semiconductors · Carrier Balance',
    text: 'In intrinsic semiconductors, if the number of electrons in the conduction band is $n$ and the number of holes in the valence band is $p$, which of the following is correct?',
    opts: ['$n = p = 0$', '$n = p$', '$n > p$', '$n >>> p$', '$n \\cdot p = 1$'],
    ans: 1,
    hints: [
      'An intrinsic semiconductor is chemically pure (no donor or acceptor dopants).',
      'At any temperature T > 0 K, every electron thermally promoted from the valence band into the conduction band leaves behind exactly one hole.',
      'Therefore, the electron concentration n and hole concentration p must always be equal (n = p = n_i).'
    ],
    exp: 'In a pure (<strong>intrinsic</strong>) semiconductor at $T > 0\\text{ K}$, charge carriers are generated solely in electron–hole pairs across the bandgap. Every conduction-band electron leaves exactly one valence-band hole, so <strong>$n = p$</strong> ($= n_i$). <em>(Note: on the printed paper, the 5th choice is mislabeled “iv.” instead of “v.”.)</em>'
  },
  {
    id: 'MT23-Q43',
    numberLabel: 'Q43',
    year: '23 Batch · November 2024',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q36–Q45',
    layoutTag: 'Semiconductors · Concept of a Hole',
    text: 'In the context of semiconductors, a hole represents',
    opts: [
      'a vacancy in the conduction band',
      'a free electron in the valence band',
      'a positive charge carrier in the conduction band',
      'an additional energy state within the bandgap',
      'a missing electron in the valence band'
    ],
    ans: 4,
    hints: [
      'Where do holes reside — in the conduction band or the valence band?',
      'When a covalent bond breaks and an electron jumps into the conduction band, it leaves an empty electronic state behind in the valence band.',
      'That unoccupied valence-band state behaves as an effective positive charge carrier: a missing electron in the valence band.'
    ],
    exp: 'When an electron is excited from the filled valence band into the conduction band, the empty state it leaves behind acts as a mobile positive charge carrier. Thus a hole represents <strong>a missing electron in the valence band</strong>.'
  },
  {
    id: 'MT23-Q44',
    numberLabel: 'Q44',
    year: '23 Batch · November 2024',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q36–Q45',
    layoutTag: 'Piezoelectricity · Converse Effect under AC',
    text: 'When a piezoelectric crystal is subjected to an alternating current (AC),',
    opts: [
      'the crystal undergoes a permanent deformation',
      'the crystal moves continuously in one direction',
      'the crystal expands and contracts periodically',
      'the crystal rotates about its axis',
      'the crystal induces a magnetic field'
    ],
    ans: 2,
    hints: [
      'Recall the converse piezoelectric effect: an applied electric field induces elastic mechanical strain proportional to field polarity.',
      'In an AC signal, the electric polarity reverses every half-cycle.',
      'Reversing the electric field causes the crystal to alternate between elastic expansion and contraction at the AC frequency.'
    ],
    exp: 'By the <strong>converse piezoelectric effect</strong>, an applied electric field produces proportional elastic strain whose sign reverses with field polarity. Under an alternating voltage/current (AC), the polarity oscillates every half-cycle, so <strong>the crystal expands and contracts periodically</strong> (used in quartz oscillators and ultrasonic transducers).'
  },
  {
    id: 'MT23-Q45',
    numberLabel: 'Q45',
    year: '23 Batch · November 2024',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q36–Q45',
    layoutTag: 'Conductive Polymers · Conjugated Backbone',
    text: 'Conductive polymers are unique because they',
    opts: [
      'exhibit conductivity values that are similar to metals',
      'are insulators that can be made conductive by doping',
      'can conduct electricity due to their conjugated structure',
      'can replace metals in electronic components',
      'can show superconductivity under the influence of strong electric field'
    ],
    ans: 2,
    hints: [
      'Conventional saturated polymers (like polyethylene or PVC) have only localized σ-bonds and cannot conduct electricity even if exposed to dopants.',
      'What special molecular backbone architecture enables intrinsically conducting polymers (polyacetylene, polyaniline, PEDOT) to delocalize electrons along the chain?',
      'Alternating single and double carbon–carbon bonds form a conjugated π-electron structure.'
    ],
    exp: 'Unlike ordinary saturated polymers with tightly bound $\\sigma$-electrons, intrinsically <strong>conductive polymers</strong> (e.g., polyacetylene, polypyrrole, polyaniline) possess alternating single and double bonds ($\\text{–C=C–C=C–}$). This <strong>conjugated structure</strong> creates delocalized $\\pi$-orbitals along the polymer chain (further enhanced by doping to introduce polarons/bipolarons), uniquely enabling them to <strong>conduct electricity due to their conjugated structure</strong>.'
  },

  // ============================================================================
  // QUESTIONS 46–55 · NANOTECHNOLOGY, GRAPHENE & CARBON NANOTUBES (FIGURE 4)
  // ============================================================================
  {
    id: 'MT23-Q46',
    numberLabel: 'Q46',
    year: '23 Batch · November 2024',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q46–Q50',
    layoutTag: 'Nanomaterial Definition · ISO Standard',
    text: 'Which of the following best defines a "nanomaterial"?',
    opts: [
      'A material with at least one dimension close to 1 nm',
      'A material with at least one dimension between 1 nm-1000 nm',
      'A material having surface or internal structure at nanoscale',
      'A material made exclusively of nanoparticles',
      'A bulk material with high surface area'
    ],
    ans: 2,
    hints: [
      'Watch out for the range trap in option (ii): the nanoscale is 1–100 nm, NOT 1–1000 nm!',
      'Option (i) (“close to 1 nm”) and option (iv) (“exclusively nanoparticles”) are far too restrictive — they exclude nanotubes, nanofilms, and nanocomposites.',
      'Recall ISO/TS 80004-1: a nanomaterial has any external dimension in the nanoscale (1–100 nm) OR has internal or surface structure at the nanoscale.'
    ],
    exp: 'Under the international <strong>ISO/TS 80004-1</strong> definition, a nanomaterial is a material with any external dimension in the nanoscale ($1\\text{–}100\\text{ nm}$) or <strong>having surface or internal structure at nanoscale</strong>.<br><br><em>(Option ii is a classic trap using $1\\text{–}1000\\text{ nm}$ instead of $1\\text{–}100\\text{ nm}$; options i and iv are overly narrow.)</em>'
  },
  {
    id: 'MT23-Q47',
    numberLabel: 'Q47',
    year: '23 Batch · November 2024',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q46–Q50',
    layoutTag: 'Nanoelectronics · Scaling & Performance',
    text: 'In electronics, nanotechnology is primarily used to',
    opts: [
      'reduce device dimensions and enhance performance',
      'make devices less expensive',
      'improve display quality',
      'create structures on small surfaces',
      'eliminate the use of semiconductors'
    ],
    ans: 0,
    hints: [
      'Think of modern nanoscale MOSFET / FinFET / GAA integrated circuits following Moore’s Law.',
      'Shrinking transistor gate lengths into the single-digit nanometer regime packs billions of transistors onto a chip.',
      'This miniaturization reduces device footprint, speeds up switching, and lowers power per operation.'
    ],
    exp: 'In nanoelectronics, shrinking transistors and interconnects to the nanoscale packs far higher circuit density per chip, reduces signal propagation delay and switching power, and raises processing speed — primarily serving to <strong>reduce device dimensions and enhance performance</strong>.'
  },
  {
    id: 'MT23-Q48',
    numberLabel: 'Q48',
    year: '23 Batch · November 2024',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q46–Q50',
    layoutTag: 'Nanomagnetics · Data Storage Density',
    text: 'How has nanotechnology impacted magnetic data storage?',
    opts: [
      'Enabled storage on a larger surface area',
      'Allowed for higher data densities',
      'Increased the durability of storage devices',
      'Made some storage technologies obsolete',
      'Reduced the need for frequent data transfer'
    ],
    ans: 1,
    hints: [
      'Consider hard-disk drives (HDDs) using nanoscale magnetic grains and Giant/Tunneling Magnetoresistance (GMR/TMR) read heads.',
      'Reducing the physical size of each magnetic bit domain allows vastly more bits per square inch.',
      'This directly yields dramatically higher areal data storage densities.'
    ],
    exp: 'Nanoscale magnetic thin films, perpendicular magnetic recording grains, and nanoscale GMR/TMR spin-valve read heads shrink the physical size required per stored bit, directly enabling <strong>higher data densities</strong> (terabits per square inch).'
  },
  {
    id: 'MT23-Q49',
    numberLabel: 'Q49',
    year: '23 Batch · November 2024',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q46–Q50',
    layoutTag: 'Graphene · Electronic Band Structure',
    text: 'High electrical conductivity of graphene is resulting from',
    opts: [
      'strong covalent bonding between carbon atoms',
      'the presence of a zero-bandgap structure',
      'two-dimensional crystalline structure',
      'high surface area',
      'single atomic layer structure'
    ],
    ans: 1,
    hints: [
      'Notice that diamond also has strong C–C covalent bonds (i) and hexagonal BN also has a 2D single-atomic-layer crystal structure (iii, v), yet both are electrical insulators!',
      'In graphene, unhybridized p_z orbitals form delocalized π (valence) and π* (conduction) bands that touch at the Dirac points.',
      'Because the valence and conduction bands meet with no energy gap, electrons move effortlessly as massless Dirac fermions.'
    ],
    exp: 'In graphene, delocalized $p_z$ electrons form $\\pi$ and $\\pi^*$ bands that meet linearly at the Dirac points, giving graphene <strong>the presence of a zero-bandgap structure</strong> (semimetal with ultrahigh carrier mobility).<br><br><em>(By comparison, strong C–C bonds alone give diamond mechanical strength but leave it an insulator, and single-layer 2D h-BN is also an insulator.)</em>'
  },
  {
    id: 'MT23-Q50',
    numberLabel: 'Q50',
    year: '23 Batch · November 2024',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q46–Q50',
    layoutTag: 'Graphene · Intrinsic Mechanical Strength',
    text: 'Which of the following is a key factor contributing to graphene\'s high strength?',
    opts: [
      'The presence of van der Waals forces between graphene layers',
      'The presence of oxygen functional groups on the surface',
      'The strong interaction between graphene and metal substrates',
      'The hexagonal arrangement of carbon atoms in a single layer',
      'The ability of graphene to form multiple atomic layers'
    ],
    ans: 3,
    hints: [
      'Eliminate interlayer van der Waals forces (weak, present in bulk graphite) and oxygen functional groups (defects in graphene oxide that weaken the lattice).',
      'Graphene’s record tensile strength (~130 GPa) and stiffness (~1 TPa) are intrinsic properties of a freestanding monolayer.',
      'They arise from the short, rigid, defect-free sp²-hybridized C–C σ-bonds arranged in a 2D honeycomb hexagonal ring network.'
    ],
    exp: 'Graphene’s extraordinary tensile strength ($\\sim 130\\text{ GPa}$) and Young’s modulus ($\\sim 1\\text{ TPa}$) originate from <strong>The hexagonal arrangement of carbon atoms in a single layer</strong>, where every carbon atom forms three short, ultra-strong in-plane $sp^2$ covalent $\\sigma$-bonds. Interlayer van der Waals forces are weak, and surface oxygen groups introduce strength-degrading defects.'
  },
  {
    id: 'MT23-Q51',
    numberLabel: 'Q51',
    year: '23 Batch · November 2024',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q51–Q55 (Fig. 4)',
    layoutTag: 'Fig. 4 (1/5) · Chiral Indices (n, m)',
    sharedGroupId: 'mt23_fig4',
    sharedTitle: 'Questions 51–55 · Figure 4 Carbon Nanotube Chiral Vectors',
    sharedContext: SHARED_FIG4_CONTEXT,
    diagram: 'mt23-fig4',
    diagramLabel: 'Figure 4 · Graphene Lattice with Chiral Vectors A, B, C & D',
    diagramAlt:
      'Graphene honeycomb lattice displaying four chiral vector arrows: A horizontal armchair (4,4), B zigzag (4,0) at 30 degrees, C chiral (4,3), and D vertical zigzag (5,0).',
    text: 'Which pair of nanotubes have the same $(n,m)$ index?',
    opts: ['A and B', 'B and C', 'B and D', 'A and C', 'None'],
    ans: 4,
    hints: [
      'Count the graphene lattice steps for each arrow using unit vectors a₁ (at +30°) and a₂ (at −30°), both of length a = one hexagon height.',
      'A runs horizontally across 4 armchair periods → (4, 4); B runs 4 steps along a₁ → (4, 0); C steps 4 along a₁ and 3 along a₂ → (4, 3).',
      'D runs straight vertically across 5 hexagon heights (a zigzag direction) → (5, 0). Notice B is (4, 0) while D is (5, 0) — are any two identical?'
    ],
    exp: 'Using graphene lattice vectors $\\vec{a}_1$ ($+30^\\circ$) and $\\vec{a}_2$ ($-30^\\circ$) of length $a$ (one hexagon height), the canonical chiral indices $(n, m)$ ($n \\ge m \\ge 0$) of the four arrows in Figure 4 are:<br>• <strong>A:</strong> $(4, 4)$ — armchair ($4$ horizontal periods)<br>• <strong>B:</strong> $(4, 0)$ — zigzag ($4$ steps along $+30^\\circ$)<br>• <strong>C:</strong> $(4, 3)$ — chiral ($4\\vec{a}_1 + 3\\vec{a}_2$)<br>• <strong>D:</strong> $(5, 0)$ — zigzag ($5$ hexagon heights vertically)<br><br>All four chiral indices are distinct, so <strong>None</strong> of the pairs share the same $(n, m)$ index.'
  },
  {
    id: 'MT23-Q52',
    numberLabel: 'Q52',
    year: '23 Batch · November 2024',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q51–Q55 (Fig. 4)',
    layoutTag: 'Fig. 4 (2/5) · Chiral Nanotube',
    sharedGroupId: 'mt23_fig4',
    sharedTitle: 'Questions 51–55 · Figure 4 Carbon Nanotube Chiral Vectors',
    sharedContext: SHARED_FIG4_CONTEXT,
    diagram: 'mt23-fig4',
    diagramLabel: 'Figure 4 · Graphene Lattice with Chiral Vectors A, B, C & D',
    diagramAlt: 'Graphene honeycomb lattice showing chiral vectors A, B, C, and D.',
    text: 'Which nanotube/s is/are classified as chiral nanotube/s?',
    opts: ['A only', 'B only', 'C only', 'A and D', 'A, B and D'],
    ans: 2,
    hints: [
      'A nanotube (n, m) is achiral if it is zigzag (m = 0, θ = 0°) or armchair (n = m, θ = 30°); it is chiral when 0 < m < n (0° < θ < 30°).',
      'Check each arrow: A = (4, 4) is armchair, B = (4, 0) is zigzag, and D = (5, 0) is zigzag.',
      'Only C = (4, 3) lies at an intermediate angle (θ ≈ 25.3°), making it a chiral nanotube.'
    ],
    exp: 'Classifying all four nanotubes from their $(n, m)$ indices:<br>• <strong>A $(4,4)$:</strong> $n = m \\implies$ armchair (achiral, $\\theta = 30^\\circ$).<br>• <strong>B $(4,0)$:</strong> $m = 0 \\implies$ zigzag (achiral, $\\theta = 0^\\circ$).<br>• <strong>C $(4,3)$:</strong> $0 < m < n \\implies$ <strong>chiral</strong> ($\\theta \\approx 25.3^\\circ$).<br>• <strong>D $(5,0)$:</strong> $m = 0 \\implies$ zigzag (achiral, $\\theta = 0^\\circ$).<br><br>Hence <strong>C only</strong> is classified as a chiral nanotube.'
  },
  {
    id: 'MT23-Q53',
    numberLabel: 'Q53',
    year: '23 Batch · November 2024',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q51–Q55 (Fig. 4)',
    layoutTag: 'Fig. 4 (3/5) · Same Chiral Angle',
    sharedGroupId: 'mt23_fig4',
    sharedTitle: 'Questions 51–55 · Figure 4 Carbon Nanotube Chiral Vectors',
    sharedContext: SHARED_FIG4_CONTEXT,
    diagram: 'mt23-fig4',
    diagramLabel: 'Figure 4 · Graphene Lattice with Chiral Vectors A, B, C & D',
    diagramAlt: 'Graphene honeycomb lattice showing zigzag vectors B and D separated by 60 degrees.',
    text: 'Which pair of nanotubes has the same chiral angle?',
    opts: ['A and B', 'A and D', 'B and D', 'B and C', 'None'],
    ans: 2,
    hints: [
      'Because graphene has 6-fold rotational symmetry (60°), chiral angles θ are measured within the irreducible range 0° ≤ θ ≤ 30° from the nearest zigzag axis.',
      'Notice B points at +30° and D points at +90° (exactly 60° apart!) — both lie along crystallographically equivalent zigzag directions.',
      'Both B = (4, 0) and D = (5, 0) are zigzag nanotubes with identical chiral angle θ = 0°.'
    ],
    exp: 'Computing the chiral angle $\\theta = \\arctan\\!\\left(\\frac{\\sqrt{3}\\,m}{2n + m}\\right) \\in [0^\\circ, 30^\\circ]$ for each nanotube:<br>• <strong>A $(4,4)$:</strong> $\\theta = 30^\\circ$ (armchair)<br>• <strong>B $(4,0)$:</strong> $\\theta = 0^\\circ$ (zigzag)<br>• <strong>C $(4,3)$:</strong> $\\theta = \\arctan\\!\\left(\\frac{3\\sqrt{3}}{11}\\right) \\approx 25.3^\\circ$ (chiral)<br>• <strong>D $(5,0)$:</strong> $\\theta = 0^\\circ$ (zigzag, rotated by $60^\\circ$ symmetry)<br><br>Therefore, <strong>B and D</strong> have the same chiral angle ($\\theta = 0^\\circ$).'
  },
  {
    id: 'MT23-Q54',
    numberLabel: 'Q54',
    year: '23 Batch · November 2024',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q51–Q55 (Fig. 4)',
    layoutTag: 'Fig. 4 (4/5) · Metallic CNT Rule',
    sharedGroupId: 'mt23_fig4',
    sharedTitle: 'Questions 51–55 · Figure 4 Carbon Nanotube Chiral Vectors',
    sharedContext: SHARED_FIG4_CONTEXT,
    diagram: 'mt23-fig4',
    diagramLabel: 'Figure 4 · Graphene Lattice with Chiral Vectors A, B, C & D',
    diagramAlt: 'Graphene honeycomb lattice for checking metallic vs. semiconducting nanotubes.',
    text: 'Which of the nanotube/s is/are likely to be metallic?',
    opts: ['A', 'B', 'C', 'A and D', 'B and D'],
    ans: 0,
    hints: [
      'Recall the metallic condition for a single-walled carbon nanotube (n, m): it is metallic if (n − m) is divisible by 3 (i.e., n − m = 3k).',
      'In particular, ALL armchair nanotubes (n = m, so n − m = 0) are metallic!',
      'Test all four: A(4,4) → 0 (divisible by 3 ✓), B(4,0) → 4 (✗), C(4,3) → 1 (✗), D(5,0) → 5 (✗).'
    ],
    exp: 'A single-walled carbon nanotube $(n, m)$ is <strong>metallic</strong> when $(n - m)$ is an integer multiple of $3$:<br>• <strong>A $(4,4)$:</strong> $n - m = 0 = 3(0) \\implies$ <strong>Metallic</strong> (all armchair CNTs are metallic)<br>• <strong>B $(4,0)$:</strong> $n - m = 4 \\not\\equiv 0 \\pmod 3 \\implies$ Semiconducting<br>• <strong>C $(4,3)$:</strong> $n - m = 1 \\not\\equiv 0 \\pmod 3 \\implies$ Semiconducting<br>• <strong>D $(5,0)$:</strong> $n - m = 5 \\not\\equiv 0 \\pmod 3 \\implies$ Semiconducting<br><br>Only <strong>A</strong> is metallic.'
  },
  {
    id: 'MT23-Q55',
    numberLabel: 'Q55',
    year: '23 Batch · November 2024',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q51–Q55 (Fig. 4)',
    layoutTag: 'Fig. 4 (5/5) · Nanotube D Diameter',
    sharedGroupId: 'mt23_fig4',
    sharedTitle: 'Questions 51–55 · Figure 4 Carbon Nanotube Chiral Vectors',
    sharedContext: SHARED_FIG4_CONTEXT,
    diagram: 'mt23-fig4',
    diagramLabel: 'Figure 4 · Graphene Lattice with Chiral Vectors A, B, C & D',
    diagramAlt: 'Graphene honeycomb lattice highlighting vertical zigzag vector D spanning 5 hexagon heights.',
    text: 'If the lattice constant of graphene is $a$, the diameter ($d$) of nanotube D is\n$$d = \\frac{a}{\\pi}\\sqrt{n^2 + nm + m^2}$$',
    opts: [
      '$\\frac{5a}{\\pi}$',
      '$\\frac{25a}{\\pi}$',
      '$\\frac{\\sqrt{75}a}{\\pi}$',
      '$\\frac{\\sqrt{5}a}{\\pi}$',
      '$\\frac{30a}{\\pi}$'
    ],
    ans: 0,
    hints: [
      'Count how many full hexagon heights arrow D spans vertically along the right edge of Figure 4.',
      'Each vertical hexagon height equals one graphene lattice constant a (a zigzag basis step), and arrow D spans 5 hexagons → (n, m) = (5, 0).',
      'Substitute n = 5, m = 0 into the given formula: d = (a/π)√(5² + 0 + 0) = 5a/π.'
    ],
    exp: 'Arrow <strong>D</strong> runs straight vertically along a zigzag lattice direction spanning $5$ full hexagon heights, so $(n, m) = (5, 0)$. Substituting into the diameter formula:<br>$$d = \\frac{a}{\\pi}\\sqrt{5^2 + 5(0) + 0^2} = \\frac{a}{\\pi}\\sqrt{25} = \\frac{5a}{\\pi}$$Hence the diameter of nanotube D is <strong>$\\frac{5a}{\\pi}$</strong>. <em>(Note: $\\frac{\\sqrt{75}a}{\\pi}$ is the trap for mistaking D as armchair $(5, 5)$.)</em>'
  },

  // ============================================================================
  // QUESTIONS 56–60 · FUNCTIONAL PROPERTIES & ENERGY / SENSING APPLICATIONS
  // ============================================================================
  {
    id: 'MT23-Q56',
    numberLabel: 'Q56',
    year: '23 Batch · November 2024',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q56–Q60',
    layoutTag: 'Functional Materials · Core Role',
    text: 'Which of the following best describes the major role of functional materials in modern devices?',
    opts: [
      'They improve the aesthetic appearance of devices',
      'They reduce the weight of devices',
      'They help add multiple features to devices',
      'They enable devices to interact with external stimuli',
      'They enhance the durability of devices in various environments'
    ],
    ans: 3,
    hints: [
      'Contrast structural materials (selected primarily for load-bearing strength, stiffness, weight, or durability) with functional materials.',
      'Examples of functional materials include piezoelectrics, thermoelectrics, photocatalysts, sensors, and shape-memory alloys.',
      'What defines their active role in devices? Sensing, responding to, or converting external physical/chemical stimuli.'
    ],
    exp: 'Unlike structural materials (which primarily carry mechanical loads or improve durability/weight), <strong>functional materials</strong> — such as piezoelectrics, semiconductors, sensors, thermoelectrics, and photocatalysts — perform specific electrical, optical, magnetic, or chemical functions that <strong>enable devices to interact with external stimuli</strong>.'
  },
  {
    id: 'MT23-Q57',
    numberLabel: 'Q57',
    year: '23 Batch · November 2024',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q56–Q60',
    layoutTag: 'Energy Harvesting · Direct Piezoelectric Effect',
    text: 'What is the main function of piezoelectric materials in energy harvesting?',
    opts: [
      'Storing electrical energy in capacitors',
      'Converting electrical energy into thermal energy',
      'Converting thermal energy to electrical energy',
      'Converting solar energy to electrical energy',
      'Converting mechanical energy into electrical energy'
    ],
    ans: 4,
    hints: [
      'Recall the Greek root “piezein” meaning to squeeze or press.',
      'Distinguish piezoelectricity from thermoelectricity (heat → electricity) and photovoltaics (solar → electricity).',
      'In energy harvesters (vibration pads, footsteps, acoustic sensors), mechanical stress generates an electric voltage.'
    ],
    exp: 'Through the <strong>direct piezoelectric effect</strong>, mechanical stress or vibration deforms a non-centrosymmetric crystal and produces an electrical charge/voltage, thereby <strong>Converting mechanical energy into electrical energy</strong>. <em>(Thermal → electrical is thermoelectric; solar → electrical is photovoltaic.)</em>'
  },
  {
    id: 'MT23-Q58',
    numberLabel: 'Q58',
    year: '23 Batch · November 2024',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q56–Q60',
    layoutTag: 'Self-Cleaning Surfaces · TiO₂ Photocatalysis',
    text: 'What is the primary function of $\\text{TiO}_2$ in self-cleaning surfaces?',
    opts: [
      'To make the surface smooth and easy to clean',
      'To generate heat that helps loosen dirt from the surface',
      'To break down dirt particles via photocatalysis',
      'To repel the water molecules from the surface',
      'To agglomerate dirt particles, making them easier to remove'
    ],
    ans: 2,
    hints: [
      'Titanium dioxide (anatase TiO₂) is a wide-bandgap semiconductor (~3.2 eV) activated by UV sunlight.',
      'Be careful with option (iv): UV-irradiated TiO₂ actually becomes superhydrophilic (water spreads into a sheet), NOT water-repellent!',
      'Photo-generated electron–hole pairs produce reactive oxygen radicals that chemically decompose organic dirt.'
    ],
    exp: 'Under UV light, $\\text{TiO}_2$ generates electron–hole pairs that form reactive oxygen species ($\\cdot\\text{OH}$, $\\text{O}_2^{\\cdot-}$), acting <strong>To break down dirt particles via photocatalysis</strong> into harmless $\\text{CO}_2$ and $\\text{H}_2\\text{O}$. In addition, UV-activated $\\text{TiO}_2$ becomes <em>superhydrophilic</em> (not water-repellent), allowing rainwater to sheet away the loosened residue.'
  },
  {
    id: 'MT23-Q59',
    numberLabel: 'Q59',
    year: '23 Batch · November 2024',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q56–Q60',
    layoutTag: 'Gas Sensors · Graphene Mobility',
    text: 'What is the main advantage of using graphene as the functional material in gas sensors?',
    opts: [
      'Graphene generates visible light during gas detection',
      'Graphene improves response time due to high electron mobility',
      'Graphene reacts chemically with all types of gases',
      'Graphene can adsorb several types of gases simultaneously',
      'Graphene eliminates the need for a power source in the sensor'
    ],
    ans: 1,
    hints: [
      'Rule out (i) (chemiresistive/FET sensors measure electrical resistance, not light), (iii) (chemically reacting with all gases ruins reversibility/selectivity), and (iv) (adsorbing everything simultaneously hurts selectivity).',
      'Graphene gas sensors still require a bias voltage for electrical readout (ruling out v).',
      'Graphene’s ultra-high carrier mobility and low electronic noise translate trace gas adsorption into an immediate electrical signal.'
    ],
    exp: 'In chemiresistive / FET gas sensors, graphene’s atomically thin all-surface structure and ultra-high carrier mobility mean that even minute charge transfer from adsorbed gas molecules produces a rapid, measurable shift in conductivity — so <strong>Graphene improves response time due to high electron mobility</strong>.'
  },
  {
    id: 'MT23-Q60',
    numberLabel: 'Q60',
    year: '23 Batch · November 2024',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q56–Q60',
    layoutTag: 'Energy Storage · Li-Ion Battery Electrodes',
    text: 'In a Li-ion battery, which characteristic of the electrode material primarily influences its energy storage capacity?',
    opts: [
      'High mechanical strength and flexibility',
      'High surface area to interact with Li ions',
      'Low density to reduce battery weight',
      'High electrical conductivity to improve efficiency',
      'High electrical insulation to prevent leakage'
    ],
    ans: 1,
    hints: [
      'Eliminate electrical insulation (that is the separator’s role, not the electrode’s) and notice option (iv) itself explains conductivity improves efficiency/rate capability.',
      'Energy storage capacity depends on how many Li⁺ ions can electrochemically interact with and intercalate into the active electrode material.',
      'Increasing electrode surface area (via porous/nanostructured materials) maximizes the electrode–electrolyte interface and accessible Li⁺ storage sites.'
    ],
    exp: 'A <strong>High surface area to interact with Li ions</strong> (e.g., via porous or nanostructured electrodes) maximizes the electrode–electrolyte contact area and accessible active sites for $\\text{Li}^+$ intercalation/storage, directly governing the battery’s <strong>energy storage capacity</strong> (whereas high electrical conductivity primarily reduces internal resistance to improve rate efficiency).'
  }
];
