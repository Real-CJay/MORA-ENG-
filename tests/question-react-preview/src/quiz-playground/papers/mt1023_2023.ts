import type { PlaygroundQuestion } from '../types';

const SHARED_SELECTION_CONTEXT =
  'Use the statement given below to answer questions 1 to 5:\n“The four main steps involved in selecting the best material/s for a given application are translation, screening, ranking, and exploring pedigrees (supporting information). Translation is identifying the function, objectives, constraints, and free variables relevant to that application”.';

const SHARED_FIG1_CONTEXT =
  'Figure 1 shows a tensile stress-strain diagram of a metal sample. Use Figure 1 to answer the questions 8 to 15.';

const SHARED_FIG2_CONTEXT =
  'Figure 2 shows a unit cell of a cubic structure. P, Q, R and S are mid-points of edges EF, DG, CB and HA respectively. Use Figure 2 to answer the questions 26 to 35. Wherever required take H as the origin, HA as x-axis, HC as y-axis and HE as the z-axis.';

const SHARED_ELEC_CONTEXT =
  'Use the following equations as necessary to answer questions 36–45. All symbols carry their usual meanings.';

const SHARED_ELEC_GIVEN_DATA = [
  '(i) $\\sigma = nq\\frac{v}{E} = nq\\mu$',
  '(ii) $C = \\frac{Q}{V}$',
  '(iii) $C = \\varepsilon\\frac{A}{l}$',
  '(iv) $\\varepsilon_r = \\frac{\\varepsilon}{\\varepsilon_0}$'
];

const PLANE_OPT_DIAGRAMS = [
  'mt22-plane-opt1',
  'mt22-plane-opt2',
  'mt22-plane-opt3',
  'mt22-plane-opt4',
  'mt22-plane-opt5'
];

export const MT1023_2023_QUESTIONS: PlaygroundQuestion[] = [
  // ============================================================================
  // QUESTIONS 1–5 · SELECTION OF MATERIALS (ASHBY METHODOLOGY)
  // ============================================================================
  {
    id: 'MT22-Q1',
    numberLabel: 'Q1',
    year: '22 Batch · September 2023',
    unit: 'Selection of Materials',
    section: 'Multiple Choice · Q1–Q5 (Materials Selection)',
    layoutTag: 'Ashby Steps (1/5) · Screening',
    sharedGroupId: 'mt22_selection_stmt',
    sharedTitle: 'Questions 1–5 · Materials Selection Steps',
    sharedContext: SHARED_SELECTION_CONTEXT,
    text: 'Constraints are applied in ............ the candidate materials',
    opts: ['ranking', 'screening', 'sorting', 'listing', 'scrutinizing'],
    ans: 1,
    hints: [
      'Recall the four steps of Ashby’s material selection strategy listed in the shared statement: translation, screening, ranking, and exploring pedigrees.',
      'Constraints are non-negotiable pass/fail limits (such as minimum strength or electrical insulation) used to eliminate unsuitable candidates.',
      'Eliminating materials that fail to meet the constraints is called screening.'
    ],
    exp: 'In Ashby’s four-step materials selection strategy, <strong>constraints</strong> are hard pass/fail limits applied during <strong>screening</strong> to eliminate candidate materials that cannot perform the required function. Surviving candidates are then ordered during <em>ranking</em> using the objectives.'
  },
  {
    id: 'MT22-Q2',
    numberLabel: 'Q2',
    year: '22 Batch · September 2023',
    unit: 'Selection of Materials',
    section: 'Multiple Choice · Q1–Q5 (Materials Selection)',
    layoutTag: 'Ashby Steps (2/5) · Ranking',
    sharedGroupId: 'mt22_selection_stmt',
    sharedTitle: 'Questions 1–5 · Materials Selection Steps',
    sharedContext: SHARED_SELECTION_CONTEXT,
    text: 'Ranking is done using the',
    opts: ['function', 'pedigrees', 'constraints', 'free variables', 'objectives'],
    ans: 4,
    hints: [
      'After screening removes materials that violate the constraints, how do we order the remaining viable candidates from best to worst?',
      'Match each translation element to its role: constraints filter candidates in screening, whereas optimization goals determine the best performers.',
      'Objectives (expressed via material performance indices to maximize or minimize) are used for ranking.'
    ],
    exp: 'After screening removes candidates that fail the constraints, <strong>ranking</strong> orders the remaining candidate materials by how well they optimize the design <strong>objectives</strong> (typically quantified through material performance indices such as maximizing $\\sigma_y/\\rho$ or minimizing cost).'
  },
  {
    id: 'MT22-Q3',
    numberLabel: 'Q3',
    year: '22 Batch · September 2023',
    unit: 'Selection of Materials',
    section: 'Multiple Choice · Q1–Q5 (Materials Selection)',
    layoutTag: 'Ashby Steps (3/5) · Woodworking Nails',
    sharedGroupId: 'mt22_selection_stmt',
    sharedTitle: 'Questions 1–5 · Materials Selection Steps',
    sharedContext: SHARED_SELECTION_CONTEXT,
    text: 'In selecting materials for wood working nails ranking is done based on',
    opts: ['Strength', 'Corrosion resistance', 'Stiffness', 'Hardness', 'Ductility'],
    ans: 0,
    hints: [
      'Think about the primary mechanical failure mode of a nail hammered into wood and carrying joint loads: permanent bending (yielding) or shear failure.',
      'Ductility/toughness and adequate hardness act as screening constraints (so the nail penetrates wood without shattering), while ordinary steel nails are not ranked by corrosion resistance.',
      'Cold-drawn steel wire is used specifically to raise yield and shear strength without changing Young’s modulus, making strength the key ranking property.'
    ],
    exp: 'A woodworking nail is a <strong>strength-limited</strong> fastener: it must withstand hammering impacts without permanently bending (yielding) and carry lateral shear/pull-out loads in service. Adequate ductility (to avoid brittle shattering) and sufficient hardness to penetrate wood serve as screening constraints, while surviving candidates are ranked primarily on <strong>Strength</strong>.'
  },
  {
    id: 'MT22-Q4',
    numberLabel: 'Q4',
    year: '22 Batch · September 2023',
    unit: 'Selection of Materials',
    section: 'Multiple Choice · Q1–Q5 (Materials Selection)',
    layoutTag: 'Ashby Steps (4/5) · Power Electronics Heat Sink',
    sharedGroupId: 'mt22_selection_stmt',
    sharedTitle: 'Questions 1–5 · Materials Selection Steps',
    sharedContext: SHARED_SELECTION_CONTEXT,
    text: 'Heat sinks used in power electronics should be electrically insulative and thermally conductive. In selecting materials for this application',
    opts: [
      'thermal conductivity is used for screening',
      'electrical resistivity is used for ranking',
      'electrical conductivity is neglected',
      'thermal conductivity is used for ranking',
      'both i and iii are correct'
    ],
    ans: 3,
    hints: [
      'Separate the mandatory pass/fail requirement (constraint) from the performance metric to maximize (objective).',
      'Being electrically insulative is a hard constraint (electrical resistivity screens out metals to prevent short circuits).',
      'Among the electrically insulating candidates that pass screening, maximizing heat transfer means thermal conductivity is the objective used for ranking.'
    ],
    exp: 'In Ashby’s heat-sink selection for power electronics:<br>• <strong>Constraint (screening):</strong> Must be an electrical insulator (high electrical resistivity $\\rho_e$ eliminates metals during screening).<br>• <strong>Objective (ranking):</strong> Maximize heat dissipation — therefore <strong>thermal conductivity is used for ranking</strong> (identifying ceramics such as $\\text{AlN}$, $\\text{BeO}$, and $\\text{Al}_2\\text{O}_3$).'
  },
  {
    id: 'MT22-Q5',
    numberLabel: 'Q5',
    year: '22 Batch · September 2023',
    unit: 'Selection of Materials',
    section: 'Multiple Choice · Q1–Q5 (Materials Selection)',
    layoutTag: 'Ashby Steps (5/5) · Ordinary Car Body',
    sharedGroupId: 'mt22_selection_stmt',
    sharedTitle: 'Questions 1–5 · Materials Selection Steps',
    sharedContext: SHARED_SELECTION_CONTEXT,
    text: 'What should be the ‘objective’ in selecting a suitable material for the body of an ordinary car?',
    opts: [
      'Maximizing ductility',
      'Maximizing strength',
      'Minimizing cost',
      'Maximizing corrosion resistance',
      'Minimizing stiffness'
    ],
    ans: 2,
    hints: [
      'Contrast an ordinary mass-market family car with a Formula 1 racing car or an aircraft.',
      'Adequate strength, stiffness, formability (ductility), and corrosion resistance are constraints that the car body must satisfy.',
      'Once those structural and formability constraints are met, the primary economic objective for an ordinary car is minimizing cost.'
    ],
    exp: 'For an <strong>ordinary</strong> mass-market car body, adequate strength, stiffness, formability (ductility), and corrosion resistance are design <em>constraints</em>. Unlike a racing car or aircraft (where the objective is minimizing mass), the primary optimization objective for an ordinary car body is <strong>Minimizing cost</strong> (which is why low-carbon sheet steel dominates).'
  },

  // ============================================================================
  // QUESTIONS 6–7 · MATERIALS CLASSIFICATION & ATOMIC BONDING
  // ============================================================================
  {
    id: 'MT22-Q6',
    numberLabel: 'Q6',
    year: '22 Batch · September 2023',
    unit: 'Selection of Materials',
    section: 'Multiple Choice · Q6–Q7',
    layoutTag: 'Classification · Composite Materials',
    text: 'Which of the following can be categorized as a composite material/s?',
    opts: [
      'Fiber glass',
      'Concrete',
      'Granite',
      'All the above',
      'Only (i) and (ii) above'
    ],
    ans: 4,
    hints: [
      'A composite material combines two or more chemically distinct constituent phases (a continuous matrix and a dispersed reinforcement) separated by a distinct interface.',
      'Fiberglass (glass fibers in a polymer resin matrix) and concrete (sand/gravel aggregate in a cement matrix) are textbook synthetic composites.',
      'Granite is a naturally occurring igneous rock (polycrystalline silicate mineral classified under ceramics/rocks), not a matrix–reinforcement composite.'
    ],
    exp: '• <strong>(i) Fiber glass:</strong> A fiber-reinforced polymer composite (glass fibers embedded in a polymer matrix).<br>• <strong>(ii) Concrete:</strong> A particulate-reinforced ceramic-matrix composite (gravel and sand aggregates bound in a Portland cement matrix).<br>• <strong>(iii) Granite:</strong> A natural igneous rock (interlocking silicate mineral crystals classified under natural ceramics/rocks rather than a matrix–reinforcement composite).<br><br>Hence <strong>Only (i) and (ii) above</strong>.'
  },
  {
    id: 'MT22-Q7',
    numberLabel: 'Q7',
    year: '22 Batch · September 2023',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q6–Q7',
    layoutTag: 'Periodic Table · p-Block Elements',
    text: 'Which of the following is true about the p-block elements?',
    opts: [
      'Their ionization energy is very low',
      'They are mostly metals',
      'They are mostly non-metals',
      'They form cations very easily',
      'Both (i) and (iii) are true'
    ],
    ans: 2,
    hints: [
      'Locate the p-block on the right-hand side of the periodic table (Groups 13–18: C, N, O, F, halogens, noble gases, plus metalloids and post-transition metals).',
      'Compare ionization energy and cation formation against s-block alkali/alkaline-earth metals on the far left.',
      'p-block elements generally have relatively high ionization energies, tend to gain or share electrons rather than form cations easily, and are mostly non-metals.'
    ],
    exp: 'The <strong>p-block</strong> occupies the right side of the periodic table (Groups 13–18) and consists predominantly of <strong>non-metals</strong> (along with metalloids and a few post-transition metals). Unlike s-block metals, p-block elements have relatively <em>high</em> ionization energies and do not readily lose electrons to form cations. Therefore <strong>They are mostly non-metals</strong>.'
  },

  // ============================================================================
  // QUESTIONS 8–15 · MECHANICAL PROPERTIES (FIGURE 1 STRESS–STRAIN DIAGRAM)
  // ============================================================================
  {
    id: 'MT22-Q8',
    numberLabel: 'Q8',
    year: '22 Batch · September 2023',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q8–Q15 (Fig. 1)',
    layoutTag: 'Fig. 1 (1/8) · Elastic Modulus',
    sharedGroupId: 'mt22_fig1',
    sharedTitle: 'Questions 8–15 · Figure 1 Tensile Stress–Strain Diagram',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt22-fig1',
    diagramLabel: 'Figure 1 · Tensile Stress–Strain Diagram of a Metal Sample',
    diagramAlt:
      'Engineering stress versus engineering strain curve for a ductile metal showing linear elastic line OA, 0.2% offset line PB parallel to OA, UTS peak C, fracture point D, unloading line DF parallel to OA, and projections G and E on the strain axis.',
    text: 'In Figure 1, the gradient of line OA indicates the',
    opts: [
      'Elastic modulus',
      'Secant modulus',
      'Tangent modulus',
      'Modulus of rupture',
      'Both (i) and (iii)'
    ],
    ans: 0,
    hints: [
      'Segment OA is the straight, initial linear elastic portion of the engineering stress–strain curve where Hooke’s law applies.',
      'By Hooke’s law, σ = E·ε, so the constant slope Δσ / Δε of OA equals Young’s modulus.',
      'Secant and tangent moduli are used for nonlinear curves or inelastic regions; the slope of linear segment OA defines the Elastic modulus.'
    ],
    exp: 'Along the initial straight linear-elastic segment $OA$, Hooke’s law $\\sigma = E\\varepsilon$ holds, so the gradient $\\frac{\\Delta\\sigma}{\\Delta\\varepsilon}$ directly gives Young’s modulus, i.e., the <strong>Elastic modulus</strong>. (Secant and tangent moduli are defined for nonlinear curves, and modulus of rupture is flexural strength in bending.)'
  },
  {
    id: 'MT22-Q9',
    numberLabel: 'Q9',
    year: '22 Batch · September 2023',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q8–Q15 (Fig. 1)',
    layoutTag: 'Fig. 1 (2/8) · Offset Yield Strength',
    sharedGroupId: 'mt22_fig1',
    sharedTitle: 'Questions 8–15 · Figure 1 Tensile Stress–Strain Diagram',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt22-fig1',
    diagramLabel: 'Figure 1 · Tensile Stress–Strain Diagram of a Metal Sample',
    diagramAlt: 'Figure 1 stress-strain curve highlighting offset line PB drawn parallel to OA from strain P.',
    text: 'In Figure 1, the line PB is normally used to determine the',
    opts: [
      'Elastic modulus',
      'Tangent modulus',
      'Off-set yield strength',
      'Ultimate tensile strength (UTS)',
      'Both (i) and (iii)'
    ],
    ans: 2,
    hints: [
      'Notice the parallel-line arrow on PB: line PB is constructed parallel to the elastic line OA starting from a small offset strain OP (conventionally 0.2% = 0.002).',
      'You must already know the elastic modulus from OA to draw PB, so PB is not used to find the elastic modulus.',
      'The stress at intersection point B defines the 0.2% off-set yield strength.'
    ],
    exp: 'When a metal displays a smooth transition from elastic to plastic deformation (no sharp yield drop), a construction line $PB$ is drawn parallel to the linear elastic slope $OA$ starting from a prescribed strain offset $OP$ (typically $0.002$ or $0.2\\%$). Its intersection $B$ with the curve gives the <strong>Off-set yield strength</strong>.'
  },
  {
    id: 'MT22-Q10',
    numberLabel: 'Q10',
    year: '22 Batch · September 2023',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q8–Q15 (Fig. 1)',
    layoutTag: 'Fig. 1 (3/8) · Ductility at Fracture',
    sharedGroupId: 'mt22_fig1',
    sharedTitle: 'Questions 8–15 · Figure 1 Tensile Stress–Strain Diagram',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt22-fig1',
    diagramLabel: 'Figure 1 · Tensile Stress–Strain Diagram of a Metal Sample',
    diagramAlt: 'Figure 1 stress-strain curve highlighting fracture point D, unloading line DF parallel to OA, and permanent plastic strain OF.',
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
      'Ductility measures the permanent plastic deformation sustained at fracture (e.g., percent elongation measured after fitting the broken halves back together).',
      'At fracture point D, total strain is OE, but when the specimen breaks the load drops to zero and elastic strain recovers along line DF parallel to OA.',
      'The remaining permanent plastic strain at fracture is OF — the strain at F.'
    ],
    exp: '<strong>Ductility</strong> is defined as the degree of <em>permanent plastic deformation</em> sustained at fracture. When the specimen fractures at $D$, stress drops to zero and elastic strain $FE$ recovers along the unloading line $DF \\parallel OA$, leaving permanent plastic strain $OF$. Therefore ductility is indicated by <strong>the strain at F</strong>.'
  },
  {
    id: 'MT22-Q11',
    numberLabel: 'Q11',
    year: '22 Batch · September 2023',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q8–Q15 (Fig. 1)',
    layoutTag: 'Fig. 1 (4/8) · Elastic Strain Recovery',
    sharedGroupId: 'mt22_fig1',
    sharedTitle: 'Questions 8–15 · Figure 1 Tensile Stress–Strain Diagram',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt22-fig1',
    diagramLabel: 'Figure 1 · Tensile Stress–Strain Diagram of a Metal Sample',
    diagramAlt: 'Figure 1 stress-strain curve showing total strain OE split into plastic strain OF and recovered elastic strain FE.',
    text: 'In Figure 1, total elastic strain at fracture is given by',
    opts: ['OP', 'OG', 'OF', 'PF', 'FE'],
    ans: 4,
    hints: [
      'At fracture point D, total strain equals the horizontal projection OE, composed of plastic strain plus elastic strain.',
      'When fracture releases the stress along line DF (parallel to OA), the specimen springs back horizontally from E to F.',
      'Thus total elastic strain at fracture is OE − OF = FE (= σ_f / E).'
    ],
    exp: 'At fracture point $D$, the total engineering strain is $OE$. Upon fracture, stress drops to zero along the elastic unloading line $DF \\parallel OA$, recovering the elastic component $\\varepsilon_e = \\sigma_f / E$. Since permanent plastic strain is $OF$, the total elastic strain at fracture is $OE - OF = $ <strong>FE</strong>.'
  },
  {
    id: 'MT22-Q12',
    numberLabel: 'Q12',
    year: '22 Batch · September 2023',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q8–Q15 (Fig. 1)',
    layoutTag: 'Fig. 1 (5/8) · Uniform Plastic Deformation',
    sharedGroupId: 'mt22_fig1',
    sharedTitle: 'Questions 8–15 · Figure 1 Tensile Stress–Strain Diagram',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt22-fig1',
    diagramLabel: 'Figure 1 · Tensile Stress–Strain Diagram of a Metal Sample',
    diagramAlt: 'Figure 1 stress-strain curve showing elastic segment OA, uniform plastic regions AB and BC up to UTS C, and necking region CD.',
    text: 'In Figure 1, uniform plastic deformation is observed in the region/s',
    opts: ['OA', 'AB', 'BC', 'CD', 'Both (ii) and (iii)'],
    ans: 4,
    hints: [
      'Identify where plastic deformation actually starts: point A is the elastic/proportional limit, whereas point B is the arbitrary 0.2% offset yield point.',
      'Between A and B, small-scale uniform plastic deformation is already occurring (reaching 0.2% plastic strain at B), and uniform strain hardening continues across BC up to UTS C.',
      'Beyond UTS C (region CD), localized necking causes non-uniform plastic deformation.'
    ],
    exp: '• <strong>$OA$:</strong> Purely linear elastic deformation.<br>• <strong>$AB$:</strong> Onset of yielding beyond the proportional/elastic limit $A$ (already undergoing uniform plastic strain up to $0.2\\%$ at $B$).<br>• <strong>$BC$:</strong> Continued strain hardening with uniform plastic deformation along the gauge length up to UTS ($C$).<br>• <strong>$CD$:</strong> Localized necking (non-uniform plastic deformation).<br><br>Hence uniform plastic deformation occurs across <strong>Both (ii) and (iii)</strong> ($AB$ and $BC$).'
  },
  {
    id: 'MT22-Q13',
    numberLabel: 'Q13',
    year: '22 Batch · September 2023',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q8–Q15 (Fig. 1)',
    layoutTag: 'Fig. 1 (6/8) · Toughness / Strain Energy',
    sharedGroupId: 'mt22_fig1',
    sharedTitle: 'Questions 8–15 · Figure 1 Tensile Stress–Strain Diagram',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt22-fig1',
    diagramLabel: 'Figure 1 · Tensile Stress–Strain Diagram of a Metal Sample',
    diagramAlt: 'Figure 1 stress-strain curve illustrating the total area OACDE under the curve up to fracture strain E.',
    text: 'In Figure 1, strain energy absorbed by the material at fracture is given by the area of',
    opts: ['OABP', 'PBCDF', 'PBCDE', 'OACDE', 'OACDF'],
    ans: 3,
    hints: [
      'Strain energy absorbed per unit volume up to fracture (modulus of toughness) equals the integral ∫ σ dε from zero strain to fracture strain.',
      'Integrate under the entire curve O–A–B–C–D down to the strain axis at vertical projection E.',
      'That complete area under the stress–strain curve up to fracture is OACDE (notice a brittle material with OF = 0 still absorbs elastic energy up to E!).'
    ],
    exp: 'The total strain energy per unit volume absorbed by a material up to fracture (<strong>modulus of toughness</strong>) is the entire area under the engineering stress–strain curve from $\\varepsilon = 0$ ($O$) to fracture strain $\\varepsilon_E$ ($E$):<br>$$U_T = \\int_0^{\\varepsilon_E} \\sigma\\,d\\varepsilon = \\text{Area } OACDE$$This includes both the plastic work ($OACDF$) and the stored elastic energy ($DFE$) present at the instant of fracture. Hence <strong>OACDE</strong>.'
  },
  {
    id: 'MT22-Q14',
    numberLabel: 'Q14',
    year: '22 Batch · September 2023',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q8–Q15 (Fig. 1)',
    layoutTag: 'Fig. 1 (7/8) · Work Hardening Effect',
    sharedGroupId: 'mt22_fig1',
    sharedTitle: 'Questions 8–15 · Figure 1 Tensile Stress–Strain Diagram',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt22-fig1',
    diagramLabel: 'Figure 1 · Tensile Stress–Strain Diagram of a Metal Sample',
    diagramAlt: 'Figure 1 stress-strain curve for analyzing how work hardening shifts yield point A closer to UTS point C.',
    text: 'If a work hardened sample of the same metal (used in obtaining the stress-strain diagram in Figure 1) is subjected to a tensile test, what differences you may observe in the new stress-strain diagram, compared to Figure 1?',
    opts: [
      'Gradient of line OA will decrease',
      'Point A will get closer to point C along the curve',
      'Stress at point C will increase',
      'Point D will move above point C along the y-axis',
      'The stress-strain diagram will remain as it is'
    ],
    ans: 1,
    hints: [
      'Work hardening (cold working) introduces dislocations that raise the yield strength sharply while leaving Young’s modulus (slope of OA) virtually unchanged.',
      'In the unload–reload tensile model of work hardening on Figure 1, reloading climbs elastically parallel to OA to a higher elastic limit A′ lying further along the curve toward C.',
      'Uniform elongation shrinks sharply so the yield/elastic limit A moves much closer to the UTS peak C along the curve.'
    ],
    exp: 'Work hardening increases dislocation density, which leaves Young’s modulus (gradient of $OA$) unchanged while sharply raising the elastic limit/yield point ($A$) and reducing uniform ductility. In the classic unload–reload interpretation directly on Figure 1, reloading rises parallel to $OA$ to a new elastic limit $A\'$ further up the curve and rejoins the same path to $C$ and $D$ — so <strong>Point A will get closer to point C along the curve</strong>.<br><br><em>(Note: If a freshly dimensioned cold-worked bar is tested using its reduced initial cross-section $A_0\' < A_0$, engineering UTS at $C$ also rises, though yield strength still rises much faster so $A$ converges tightly toward $C$; under the Figure 1 unload–reload model, only (ii) holds.)</em>'
  },
  {
    id: 'MT22-Q15',
    numberLabel: 'Q15',
    year: '22 Batch · September 2023',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q8–Q15 (Fig. 1)',
    layoutTag: 'Fig. 1 (8/8) · Carbon Steel Yielding',
    sharedGroupId: 'mt22_fig1',
    sharedTitle: 'Questions 8–15 · Figure 1 Tensile Stress–Strain Diagram',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt22-fig1',
    diagramLabel: 'Figure 1 · Tensile Stress–Strain Diagram of a Metal Sample',
    diagramAlt: 'Figure 1 stress-strain curve showing a smooth continuous transition from elastic to plastic deformation without a sharp upper/lower yield drop.',
    text: 'Can we obtain a stress-strain diagram like Figure 1 for a steel sample?',
    opts: [
      'Yes, always',
      'No',
      'Yes, when carbon percentage is low',
      'Yes, when the carbon percentage is high',
      'Yes, only when the carbon percentage is exactly 0.8% by weight'
    ],
    ans: 3,
    hints: [
      'Look carefully at the elastic-to-plastic transition around A–B in Figure 1: is there an upper/lower yield point drop, or is it completely smooth?',
      'Annealed low-carbon (mild) steel exhibits the discontinuous yield-point phenomenon (sharp upper and lower yield point with a Lüders plateau), unlike Figure 1.',
      'Higher-carbon steels lack the sharp upper/lower yield drop and show a smooth transition requiring the 0.2% offset method (line PB), just like Figure 1.'
    ],
    exp: 'Figure 1 shows a <strong>smooth, continuous elastic-to-plastic transition</strong> requiring the $0.2\\%$ offset line $PB$ (no upper/lower yield drop). Standard annealed <strong>low-carbon (mild) steel</strong> exhibits the discontinuous <em>yield-point phenomenon</em> (sharp upper and lower yield points due to Cottrell-atmosphere dislocation pinning), so it does not match Figure 1. When the <strong>carbon percentage is high</strong>, dense pearlite/cementite eliminates the sharp yield drop, giving a smooth curve like Figure 1 — hence <strong>Yes, when the carbon percentage is high</strong>.'
  },

  // ============================================================================
  // QUESTIONS 16–17 · MECHANICAL PROPERTIES (HARDNESS TESTING)
  // ============================================================================
  {
    id: 'MT22-Q16',
    numberLabel: 'Q16',
    year: '22 Batch · September 2023',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q16–Q17',
    layoutTag: 'Hardness · Rockwell A vs. C',
    text: 'Though both Rockwell A (HRA) and Rockwell C (HRC) hardness units use the same cone intender, Rockwell C uses a higher load than Rockwell A. Therefore, for a given metal sample',
    opts: [
      'HRA value = HRC value',
      'HRA value > HRC value',
      'HRA value < HRC value',
      'HRA value ≈ HRC value',
      'HRA value to HRC value relationship depends on the type of material tested'
    ],
    ans: 1,
    hints: [
      'Recall how diamond-cone Rockwell scales (HRA and HRC) are computed from permanent indentation depth h: HR = 100 − h / (0.002 mm).',
      'Both HRA (60 kgf total load) and HRC (150 kgf total load) use the exact same 120° diamond cone indenter and the same formula base (100).',
      'A higher load (HRC) drives the indenter deeper (h_C > h_A), which subtracts a larger number from 100 — making HRC smaller than HRA.'
    ],
    exp: 'Both HRA ($60\\text{ kgf}$ major load) and HRC ($150\\text{ kgf}$ major load) use the same $120^\\circ$ diamond cone indenter <em>(printed as “intender”)</em> and the same depth formula:<br>$$\\text{HR} = 100 - \\frac{h}{0.002\\text{ mm}}$$On the same metal sample, the heavier HRC load penetrates deeper ($h_C > h_A$), giving a <em>smaller</em> Rockwell number (e.g., $\\text{HRC } 40 \\leftrightarrow \\text{HRA } 70.4$). Therefore <strong>HRA value &gt; HRC value</strong>.'
  },
  {
    id: 'MT22-Q17',
    numberLabel: 'Q17',
    year: '22 Batch · September 2023',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q16–Q17',
    layoutTag: 'Hardness · Indenter Geometry',
    text: 'Which of the following hardness measurements use/s ball shaped intenders?',
    opts: ['Brinell', 'Vickers', 'Rockwell C', 'Rockwell A', 'Both ii and iii'],
    ans: 0,
    hints: [
      'Match each hardness test to its indenter shape: sphere (ball), diamond pyramid, or diamond cone.',
      'Vickers uses a 136° square-based diamond pyramid; Rockwell A and Rockwell C both use a 120° diamond cone (Brale indenter).',
      'Brinell hardness testing presses a hardened steel or tungsten-carbide sphere (ball, typically 10 mm diameter) into the specimen.'
    ],
    exp: '• <strong>Brinell:</strong> Uses a hardened steel or tungsten-carbide <strong>ball (spherical) indenter</strong> <em>(printed as “intenders”)</em>.<br>• <strong>Vickers:</strong> Uses a $136^\\circ$ square-based diamond pyramid.<br>• <strong>Rockwell A &amp; C:</strong> Both use a $120^\\circ$ spheroconical diamond cone (unlike Rockwell B, which uses a steel ball).<br><br>Therefore <strong>Brinell</strong>.'
  },

  // ============================================================================
  // QUESTIONS 18–25 · DEGRADATION (POLYMERS & METALLIC CORROSION)
  // ============================================================================
  {
    id: 'MT22-Q18',
    numberLabel: 'Q18',
    year: '22 Batch · September 2023',
    unit: 'Degradation',
    section: 'Multiple Choice · Q18–Q25',
    layoutTag: 'Polymer Degradation · Nature',
    text: 'Degradation reactions in plastics are ………… in nature.',
    opts: [
      'electrochemical',
      'electrophysical',
      'physiochemical',
      'thermochemical',
      'thermophysical'
    ],
    ans: 2,
    hints: [
      'Contrast metallic corrosion (driven by anodic/cathodic electron transfer) with polymer degradation.',
      'Polymers are generally non-conducting, so their environmental deterioration involves both physical (swelling, dissolution) and chemical (bond rupture, oxidation) processes.',
      'In Callister’s textbook terminology, polymeric degradation is described as physiochemical in nature.'
    ],
    exp: 'Whereas metallic corrosion is primarily <em>electrochemical</em>, environmental deterioration of plastics/polymers involves both physical phenomena (such as swelling and dissolution) and chemical bond-rupture reactions, so it is classified as <strong>physiochemical</strong> in nature.'
  },
  {
    id: 'MT22-Q19',
    numberLabel: 'Q19',
    year: '22 Batch · September 2023',
    unit: 'Degradation',
    section: 'Multiple Choice · Q18–Q25',
    layoutTag: 'Polymer Degradation · Chain Scission',
    text: 'Scission is a mechanism of polymer degradation that results in',
    opts: [
      'Dissolution of polymers',
      'Reduction in molecular weight',
      'Increase in molecular weight',
      'Molecular cross-linking',
      'Condensation'
    ],
    ans: 1,
    hints: [
      'The word “scission” literally means cutting or severing (like scissors).',
      'In polymer degradation (caused by radiation, heat, or chemical attack), chain scission breaks covalent bonds along the polymer backbone.',
      'Breaking long macromolecular chains into shorter fragments causes a reduction in average molecular weight.'
    ],
    exp: '<strong>Chain scission</strong> is the severance (rupture) of covalent bonds along the main polymer chain backbone caused by radiation, heat, or chemical reactions. Splitting long macromolecules into shorter chain segments directly produces a <strong>Reduction in molecular weight</strong> (along with loss of strength and toughness).'
  },
  {
    id: 'MT22-Q20',
    numberLabel: 'Q20',
    year: '22 Batch · September 2023',
    unit: 'Degradation',
    section: 'Multiple Choice · Q18–Q25',
    layoutTag: 'Polymer Degradation · Aromatic Chains',
    text: 'The susceptibility of a polymer to degradation depends on its structure. Chains containing aromatic functionality are usually susceptible to',
    opts: [
      'Ultraviolet degradation',
      'Photodegradation',
      'Thermal degradation',
      'Chemical degradation',
      'Mechanical degradation'
    ],
    ans: 0,
    hints: [
      'Aromatic (benzene) rings impart high thermal stability because of resonance stabilization, ruling out thermal degradation as their main vulnerability.',
      'However, conjugated aromatic rings act as strong chromophores that specifically absorb high-energy UV radiation (~260–300 nm) via π → π* electronic transitions.',
      'Choose the most specific degradation mechanism triggered by UV absorption in aromatic-containing chains.'
    ],
    exp: 'Although aromatic rings increase thermal stability through resonance delocalization, they act as strong chromophores that readily absorb ultraviolet radiation ($\\pi \\to \\pi^*$ transitions), generating free radicals that cause yellowing, embrittlement, and chain scission. Thus chains containing aromatic functionality are specifically susceptible to <strong>Ultraviolet degradation</strong> (a specialized form of photodegradation).'
  },
  {
    id: 'MT22-Q21',
    numberLabel: 'Q21',
    year: '22 Batch · September 2023',
    unit: 'Degradation',
    section: 'Multiple Choice · Q18–Q25',
    layoutTag: 'Electrochemistry · Zn–Cu Galvanic Cell',
    givenData: ['$E^\\circ(\\text{Zn}^{2+}/\\text{Zn}) = -0.76\\text{ V}$', '$E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0.34\\text{ V}$'],
    text: 'Which of the following is correct about Zn-Cu cell, if standard electrode potentials of Zn and Cu are -0.76V and +0.34V respectively?',
    opts: [
      'Zn will be cathodic to Cu and the cell potential will be 1.1V',
      'Zn will be anodic to Cu and the cell potential will be 1.1V',
      'Zn will be cathodic to Cu and the cell potential will be -1.1V',
      'Zn will be anodic to Cu and the cell potential will be -1.1V',
      'Zn will be anodic to Cu and the cell potential will be -0.42V'
    ],
    ans: 1,
    hints: [
      'In a spontaneous galvanic cell, the metal with the more negative standard reduction potential is more active and oxidizes (acts as the anode).',
      'Since −0.76 V < +0.34 V, Zn is oxidized (anodic) and Cu²⁺ is reduced (Cu is cathodic).',
      'Calculate E°_cell = E°_cathode − E°_anode = (+0.34) − (−0.76) V.'
    ],
    exp: 'Comparing standard reduction potentials, $\\text{Zn}$ ($-0.76\\text{ V}$) is more negative (more active) than $\\text{Cu}$ ($+0.34\\text{ V}$), so <strong>Zn acts as the anode</strong> (oxidizes: $\\text{Zn} \\to \\text{Zn}^{2+} + 2e^-$) and $\\text{Cu}$ is the cathode.<br><br>The standard cell potential is:<br>$$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = (+0.34) - (-0.76) = +1.10\\text{ V}$$Hence <strong>Zn will be anodic to Cu and the cell potential will be 1.1V</strong>.'
  },
  {
    id: 'MT22-Q22',
    numberLabel: 'Q22',
    year: '22 Batch · September 2023',
    unit: 'Degradation',
    section: 'Multiple Choice · Q18–Q25',
    layoutTag: 'Corrosion Prevention · Sacrificial Anode',
    text: '“Magnesium anodes are used in domestic water tanks to prevent corrosion”. The protection method used here is categorized as',
    opts: [
      'Anodic protection',
      'Impressed current cathodic protection',
      'Sacrificial protection',
      'Barrier method',
      'Both iii and iv are correct'
    ],
    ans: 2,
    hints: [
      'Magnesium sits near the very active (anodic) end of the galvanic series — much more active than steel.',
      'No external DC power supply is used (ruling out impressed current cathodic protection), and Mg is not coated over the steel as a physical barrier.',
      'The Mg rod corrodes preferentially (“sacrifices” itself) to supply electrons and make the steel tank cathodic.'
    ],
    exp: 'Because magnesium is far more electrochemically active than steel ($E^\\circ_{\\text{Mg}} = -2.37\\text{ V}$ vs. $E^\\circ_{\\text{Fe}} = -0.44\\text{ V}$), a magnesium rod coupled to a steel water tank corrodes preferentially and forces the steel tank to act as the cathode without an external power supply. This is <strong>Sacrificial protection</strong> (sacrificial-anode cathodic protection).'
  },
  {
    id: 'MT22-Q23',
    numberLabel: 'Q23',
    year: '22 Batch · September 2023',
    unit: 'Degradation',
    section: 'Multiple Choice · Q18–Q25',
    layoutTag: 'Corrosion Prevention · Inhibitors',
    text: '“Metallic corrosion can be prevented by adding corrosion inhibitors”. In preventing corrosion, corrosion inhibitors',
    opts: [
      'make the metal anodic',
      'make the metal cathodic',
      'make changes to the environment',
      'form barriers between the metal and the environment',
      'Both ii and iii are correct'
    ],
    ans: 2,
    hints: [
      'Recall the main categories of corrosion prevention: anodic protection, cathodic protection, barrier coatings, and environmental modification.',
      'Where are corrosion inhibitors added? In small concentrations directly into the corrosive medium (electrolyte/fluid).',
      'Inhibitors reduce the aggressiveness of the medium (e.g., scavenging dissolved oxygen or altering solution chemistry), which is making changes to the environment.'
    ],
    exp: 'Corrosion prevention methods fall into anodic protection (making the metal anodic/passive), cathodic protection (making the metal cathodic), physical barriers (paints/coatings), and <strong>environmental modification</strong>. <strong>Corrosion inhibitors</strong> are chemicals added in small concentrations to the corrosive medium to lower its corrosiveness (e.g., scavenging dissolved $\\text{O}_2$ or stifling electrochemical reactions in solution) — thus they <strong>make changes to the environment</strong>.'
  },
  {
    id: 'MT22-Q24',
    numberLabel: 'Q24',
    year: '22 Batch · September 2023',
    unit: 'Degradation',
    section: 'Multiple Choice · Q18–Q25',
    layoutTag: 'Galvanic Corrosion · Sn-Coated Steel',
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
      'Compare standard electrode potentials of tin (Sn, −0.14 V) and iron/steel (Fe, −0.44 V).',
      'Unlike zinc (galvanizing), tin is MORE noble (cathodic) than steel — so Sn only protects steel as an intact barrier, NOT sacrificially.',
      'Once scratched, the tiny exposed steel region becomes the anode coupled to the huge 2 m × 1 m Sn cathode, causing rapid corrosion of the base metal right at the scratch.'
    ],
    exp: 'Tin ($E^\\circ = -0.14\\text{ V}$) is <strong>more noble (cathodic)</strong> than iron/steel ($E^\\circ = -0.44\\text{ V}$), so a Sn coating offers only barrier protection — not sacrificial protection. Once scratched, the tiny exposed steel area acts as the <em>anode</em> coupled to the large $2\\text{ m} \\times 1\\text{ m}$ Sn <em>cathode</em>, accelerating galvanic attack so that <strong>Corrosion of the base metal will start from the scratched region</strong>.'
  },
  {
    id: 'MT22-Q25',
    numberLabel: 'Q25',
    year: '22 Batch · September 2023',
    unit: 'Degradation',
    section: 'Multiple Choice · Q18–Q25',
    layoutTag: 'Corrosion Types · Crevice Corrosion',
    text: 'In water supply lines, to prevent leakage of water, rubber or plastic washers are used at the joints. After prolong use, severe corrosion may be observed underneath these washers. Most probable type of corrosion here would be',
    opts: [
      'Crevice corrosion',
      'Uniform corrosion',
      'Pitting corrosion',
      'Galvanic corrosion',
      'Erosion corrosion'
    ],
    ans: 0,
    hints: [
      'Rubber and plastic are electrical insulators, immediately ruling out galvanic corrosion between the washer and pipe.',
      'Beneath a tight washer or gasket, trapped stagnant water becomes depleted in dissolved oxygen compared to the flowing water outside.',
      'Localized corrosion in narrow shielded gaps under washers, gaskets, or bolt heads due to differential aeration is classic crevice corrosion.'
    ],
    exp: 'In the tight, shielded gap beneath a non-metallic rubber or plastic washer <em>(printed as “After prolong use”)</em>, stagnant water becomes depleted in dissolved $\\text{O}_2$ relative to the aerated bulk water outside. This differential-aeration concentration cell makes the shielded metal anodic and drives localized <strong>Crevice corrosion</strong>.'
  },

  // ============================================================================
  // QUESTIONS 26–35 · CRYSTAL STRUCTURE (FIGURE 2 CUBIC UNIT CELL)
  // ============================================================================
  {
    id: 'MT22-Q26',
    numberLabel: 'Q26',
    year: '22 Batch · September 2023',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 2)',
    layoutTag: 'Fig. 2 (1/10) · Visual Options · SC Plane PQRS',
    sharedGroupId: 'mt22_fig2',
    sharedTitle: 'Questions 26–35 · Figure 2 Cubic Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt22-fig2',
    diagramLabel: 'Figure 2 · Cubic Unit Cell ABCDEFGH',
    diagramAlt:
      'Cubic unit cell ABCDEFGH with origin at H, x-axis along HA, y-axis along HC, z-axis along HE, and midpoints P on EF, Q on DG, R on CB, and S on HA.',
    givenData: ['Origin $H(0,0,0)$', '$P(\\frac{1}{2},0,1),\\; Q(\\frac{1}{2},1,1),\\; R(\\frac{1}{2},1,0),\\; S(\\frac{1}{2},0,0)$'],
    text: 'Appearance of plane PQRS of simple cubic structure will be',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    optDiagrams: PLANE_OPT_DIAGRAMS,
    ans: 3,
    hints: [
      'Find the equation of plane PQRS: all four midpoints P, Q, R, S sit at x = 1/2, midway between the back face (x = 0) and front face (x = 1).',
      'In a Simple Cubic (SC) cell, atoms occupy ONLY the 8 cube corners (at x = 0 and x = 1) and have radius R = a/2.',
      'Each corner atom is at perpendicular distance d = a/2 = R from plane x = 1/2, so its cross-section radius √(R² − d²) = 0 — the plane is completely empty!'
    ],
    exp: 'Plane $PQRS$ is the mid-plane $x = \\tfrac{1}{2}$. In a <strong>simple cubic (SC)</strong> unit cell, atoms sit only at the 8 corners ($x = 0$ and $x = 1$) with radius $R = a/2$.<br><br>Every corner atom lies at perpendicular distance $d = a/2 = R$ from plane $PQRS$, so the cross-sectional circle radius on $PQRS$ is:<br>$$r_{\\text{slice}} = \\sqrt{R^2 - d^2} = \\sqrt{(a/2)^2 - (a/2)^2} = 0$$The corner spheres merely touch $PQRS$ at four single tangent points, leaving the plane completely blank — <strong>option (iv)</strong>.'
  },
  {
    id: 'MT22-Q27',
    numberLabel: 'Q27',
    year: '22 Batch · September 2023',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 2)',
    layoutTag: 'Fig. 2 (2/10) · Visual Options · BCC Plane PQRS',
    sharedGroupId: 'mt22_fig2',
    sharedTitle: 'Questions 26–35 · Figure 2 Cubic Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt22-fig2',
    diagramLabel: 'Figure 2 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH showing mid-plane PQRS at x = 1/2 passing through the body center.',
    givenData: ['Plane $PQRS$: $x = \\frac{1}{2}$', 'BCC radius: $R = \\frac{\\sqrt{3}}{4}a \\approx 0.433a$'],
    text: 'Appearance of plane PQRS of BCC structure will be',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    optDiagrams: PLANE_OPT_DIAGRAMS,
    ans: 0,
    hints: [
      'In BCC, atoms sit at the 8 corners (x = 0, 1) plus 1 body center at (1/2, 1/2, 1/2), with atomic radius R = (√3 / 4)a ≈ 0.433a.',
      'Check if the corner atoms reach plane x = 1/2: their distance is 0.5a > 0.433a, so corner atoms do NOT intersect plane PQRS at all!',
      'Only the single body-centered atom at (1/2, 1/2, 1/2) lies on plane PQRS, producing one large centered circle of radius 0.433a.'
    ],
    exp: 'In a <strong>BCC</strong> unit cell, $R = \\frac{\\sqrt{3}}{4}a \\approx 0.433a$.<br>• The 8 corner atoms are at distance $d = 0.5a > R$ from plane $PQRS$ ($x = \\tfrac{1}{2}$), so they <strong>do not intersect</strong> the plane.<br>• The body-centered atom at $(\\tfrac{1}{2}, \\tfrac{1}{2}, \\tfrac{1}{2})$ lies directly on plane $PQRS$, giving a single centered circular cross-section of radius $0.433a$ (not touching the square edges) — <strong>option (i)</strong>.'
  },
  {
    id: 'MT22-Q28',
    numberLabel: 'Q28',
    year: '22 Batch · September 2023',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 2)',
    layoutTag: 'Fig. 2 (3/10) · Visual Options · FCC Plane PQRS',
    sharedGroupId: 'mt22_fig2',
    sharedTitle: 'Questions 26–35 · Figure 2 Cubic Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt22-fig2',
    diagramLabel: 'Figure 2 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH showing mid-plane PQRS at x = 1/2 passing through four face centers.',
    givenData: ['Plane $PQRS$: $x = \\frac{1}{2}$', 'FCC radius: $R = \\frac{\\sqrt{2}}{4}a \\approx 0.354a$'],
    text: 'Appearance of plane PQRS of FCC structure will be',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    optDiagrams: PLANE_OPT_DIAGRAMS,
    ans: 1,
    hints: [
      'In FCC, atomic radius is R = (√2 / 4)a ≈ 0.354a < 0.5a, so atoms at x = 0 and x = 1 (all 8 corners and the front/back face centers) do NOT reach plane x = 1/2.',
      'Locate the remaining 4 face centers on the top, bottom, left, and right faces: (1/2, 1/2, 1), (1/2, 1/2, 0), (1/2, 0, 1/2), and (1/2, 1, 1/2).',
      'All four lie at the midpoints of the 4 edges of square PQRS, separated by (√2/2)a = 2R — giving four tangent semicircles.'
    ],
    exp: 'In an <strong>FCC</strong> unit cell, $R = \\frac{\\sqrt{2}}{4}a \\approx 0.354a < 0.5a$, so neither the 8 corners nor the front/back face centers ($x = 0, 1$) intersect plane $PQRS$ ($x = \\tfrac{1}{2}$).<br><br>Instead, the four top, bottom, left, and right face centers — $(\\tfrac{1}{2},\\tfrac{1}{2},1)$, $(\\tfrac{1}{2},\\tfrac{1}{2},0)$, $(\\tfrac{1}{2},0,\\tfrac{1}{2})$, and $(\\tfrac{1}{2},1,\\tfrac{1}{2})$ — lie exactly at the four <strong>edge midpoints</strong> of $PQRS$. Adjacent centers are separated by $\\frac{\\sqrt{2}}{2}a = 2R$, so they form four pairwise-tangent semicircles — <strong>option (ii)</strong>.'
  },
  {
    id: 'MT22-Q29',
    numberLabel: 'Q29',
    year: '22 Batch · September 2023',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 2)',
    layoutTag: 'Fig. 2 (4/10) · Direction PC',
    sharedGroupId: 'mt22_fig2',
    sharedTitle: 'Questions 26–35 · Figure 2 Cubic Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt22-fig2',
    diagramLabel: 'Figure 2 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH with midpoint P(1/2,0,1) on EF and corner C(0,1,0).',
    givenData: ['$P = (\\frac{1}{2}, 0, 1)$', '$C = (0, 1, 0)$'],
    text: 'The miller indices of direction PC are',
    opts: [
      '$[112]$',
      '$[\\bar{1}\\bar{1}\\bar{2}]$',
      '$[\\bar{1}1\\bar{2}]$',
      '$[\\bar{2}\\bar{1}\\bar{2}]$',
      '$[212]$'
    ],
    ans: 2,
    hints: [
      'Write coordinates from origin H(0,0,0): tail P (midpoint of EF) = (1/2, 0, 1) and head C = (0, 1, 0).',
      'Subtract tail from head: C − P = (0 − 1/2, 1 − 0, 0 − 1) = (−1/2, +1, −1), so the signs along (x, y, z) must be (−, +, −).',
      'Clearing the 1/2 fraction strictly gives [1̄22̄], which is misprinted in the exam choices as [1̄12̄] — the only option with the right (−, +, −) signs.'
    ],
    exp: 'From tail $P(\\tfrac{1}{2}, 0, 1)$ to head $C(0, 1, 0)$, the direction vector is:<br>$$\\overrightarrow{PC} = C - P = \\left(0 - \\frac{1}{2},\\; 1 - 0,\\; 0 - 1\\right) = \\left(-\\frac{1}{2},\\; +1,\\; -1\\right)$$Multiplying all three components by $2$ to clear fractions gives the exact Miller direction <strong>$[\\bar{1}2\\bar{2}]$</strong>.<br><br><em>Printed-paper note:</em> None of the five printed choices lists $[\\bar{1}2\\bar{2}]$ — every option prints $1$ instead of $2$ in the middle index. Because <strong>$[\\bar{1}1\\bar{2}]$</strong> (option iii) is the only choice matching the required $(-, +, -)$ signs of $\\overrightarrow{PC}$, it is the intended answer key on the original paper.'
  },
  {
    id: 'MT22-Q30',
    numberLabel: 'Q30',
    year: '22 Batch · September 2023',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 2)',
    layoutTag: 'Fig. 2 (5/10) · Plane APQB',
    sharedGroupId: 'mt22_fig2',
    sharedTitle: 'Questions 26–35 · Figure 2 Cubic Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt22-fig2',
    diagramLabel: 'Figure 2 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH showing inclined plane APQB through A(1,0,0), P(1/2,0,1), Q(1/2,1,1), and B(1,1,0).',
    givenData: ['$A(1,0,0),\\; B(1,1,0)$', '$P(\\frac{1}{2},0,1),\\; Q(\\frac{1}{2},1,1)$'],
    text: 'The miller indices of plane APQB are',
    opts: [
      '$(102)$',
      '$(201)$',
      '$(012)$',
      '$(\\bar{1}02)$',
      '$(\\bar{2}01)$'
    ],
    ans: 1,
    hints: [
      'Both edges AB and PQ run strictly parallel to the y-axis, so the y-intercept is ∞ (k = 0).',
      'Point A(1, 0, 0) lies directly on the positive x-axis, giving x-intercept = 1.',
      'Extend line AP in the xz-plane from A(1, 0) through P(1/2, 1) to x = 0: z reaches 2. Take reciprocals of (1, ∞, 2) and clear fractions.'
    ],
    exp: 'The vertices of plane $APQB$ are $A(1,0,0)$, $P(\\tfrac{1}{2},0,1)$, $Q(\\tfrac{1}{2},1,1)$, and $B(1,1,0)$:<br>• Edges $AB$ and $PQ$ are parallel to the $y$-axis $\\implies$ $y$-intercept $= \\infty$.<br>• Point $A(1,0,0)$ gives $x$-intercept $= 1$.<br>• In the $xz$-plane ($y = 0$), line $AP$ satisfies $2x + z = 2$; setting $x = 0$ gives $z$-intercept $= 2$.<br><br>Taking reciprocals of $(1,\\; \\infty,\\; 2)$ and multiplying by $2$ yields:<br>$$\\left(\\frac{1}{1},\\; \\frac{1}{\\infty},\\; \\frac{1}{2}\\right) = \\left(1,\\; 0,\\; \\frac{1}{2}\\right) \\xrightarrow{\\times 2} (201)$$Hence the Miller indices of plane $APQB$ are <strong>$(201)$</strong>.'
  },
  {
    id: 'MT22-Q31',
    numberLabel: 'Q31',
    year: '22 Batch · September 2023',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 2)',
    layoutTag: 'Fig. 2 (6/10) · Close-Packed Direction AD',
    sharedGroupId: 'mt22_fig2',
    sharedTitle: 'Questions 26–35 · Figure 2 Cubic Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt22-fig2',
    diagramLabel: 'Figure 2 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH showing space diagonal AD from A(1,0,0) to D(0,1,1).',
    givenData: ['$A = (1, 0, 0)$', '$D = (0, 1, 1)$'],
    text: 'If direction AD is a close packed direction, to which lattice the unit cell shown in figure 2 belongs to?',
    opts: [
      'BCC',
      'FCC',
      'Simple cubic',
      'Both (i) and (ii)',
      'Direction FC cannot be a close packed direction for any of the cubic structures'
    ],
    ans: 0,
    hints: [
      'Compute vector AD = D − A from coordinates A(1, 0, 0) and D(0, 1, 1).',
      'AD = [−1, 1, 1], which is a cube body diagonal belonging to the <111> family.',
      'Which cubic crystal structure has atoms touching continuously along the body diagonal <111> (4R = a√3)?'
    ],
    exp: 'From $A(1,0,0)$ to $D(0,1,1)$, the direction vector is:<br>$$\\overrightarrow{AD} = (0-1,\\; 1-0,\\; 1-0) = [\\bar{1}11] \\in \\langle 111 \\rangle$$This is a <strong>body diagonal</strong> of the cube. Atoms touch along $\\langle 111 \\rangle$ ($4R = a\\sqrt{3}$) exclusively in the <strong>BCC</strong> structure (whereas FCC is close-packed along face diagonals $\\langle 110 \\rangle$ and simple cubic along cube edges $\\langle 100 \\rangle$). <em>(Note: Option v prints “Direction FC” by mistake instead of “Direction AD”.)</em>'
  },
  {
    id: 'MT22-Q32',
    numberLabel: 'Q32',
    year: '22 Batch · September 2023',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 2)',
    layoutTag: 'Fig. 2 (7/10) · Close-Packed Plane ABGF',
    sharedGroupId: 'mt22_fig2',
    sharedTitle: 'Questions 26–35 · Figure 2 Cubic Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt22-fig2',
    diagramLabel: 'Figure 2 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH showing front cube face ABGF lying on plane x = 1, i.e., (100).',
    givenData: ['Plane $ABGF$: $x = 1$, i.e., $(100)$'],
    text: 'If plane ABGF is a close packed plane, to which lattice the unit cell shown in Figure 2 belongs to?',
    opts: [
      'BCC',
      'FCC',
      'Simple cubic',
      'Both (i) and (ii)',
      'Plane ABGF cannot be a close packed plane for any cubic structure'
    ],
    ans: 4,
    hints: [
      'Identify the Miller indices of the front cube face ABGF (x = 1): it is a {100} plane.',
      'A true close-packed plane has hexagonal 2D packing (each atom touching 6 neighbors, planar packing density = π / (2√3) ≈ 90.7%).',
      'Check {100} in SC (78.5% square), BCC (58.9%), and FCC (78.5%; only {111} is close-packed in FCC) — none of them is close-packed!'
    ],
    exp: 'Front face $ABGF$ is the $(100)$ plane. A <strong>close-packed plane</strong> requires hexagonal 2D packing (planar packing density $\\frac{\\pi}{2\\sqrt{3}} \\approx 90.7\\%$, achieved only on $\\{111\\}$ in FCC and $\\{0001\\}$ in HCP). On $\\{100\\}$:<br>• <strong>SC:</strong> square array, $\\text{PPF} = \\pi/4 \\approx 78.5\\%$<br>• <strong>BCC:</strong> atoms do not touch on $\\{100\\}$, $\\text{PPF} = 3\\pi/16 \\approx 58.9\\%$<br>• <strong>FCC:</strong> $\\text{PPF} = \\pi/4 \\approx 78.5\\%$<br><br>Therefore <strong>Plane ABGF cannot be a close packed plane for any cubic structure</strong>.'
  },
  {
    id: 'MT22-Q33',
    numberLabel: 'Q33',
    year: '22 Batch · September 2023',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 2)',
    layoutTag: 'Fig. 2 (8/10) · Plane AEC Area → a',
    sharedGroupId: 'mt22_fig2',
    sharedTitle: 'Questions 26–35 · Figure 2 Cubic Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt22-fig2',
    diagramLabel: 'Figure 2 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH showing equilateral triangle plane AEC connecting A(1,0,0), E(0,0,1), and C(0,1,0).',
    givenData: ['Structure: BCC', '$\\text{Area}(AEC) = 0.14\\text{ nm}^2$', '$1\\text{ nm} = 10\\text{ Å}$'],
    text: 'If this unit cell belongs to BCC, find the lattice parameter, if the area of plane AEC is $0.14\\text{ nm}^2$.',
    opts: ['2 Å', '4 Å', '6 Å', '8 Å', '16 Å'],
    ans: 1,
    hints: [
      'Locate A(1,0,0), E(0,0,1), and C(0,1,0): each side AE, EC, CA is a cube face diagonal of length s = a√2.',
      'Triangle AEC is equilateral, so Area = (√3 / 4) s² = (√3 / 4)(2a²) = (√3 / 2) a².',
      'Solve (√3 / 2) a² = 0.14 nm² for a in nm, then convert to Angstroms (1 nm = 10 Å).'
    ],
    exp: 'Points $A(1,0,0)$, $E(0,0,1)$, and $C(0,1,0)$ form an equilateral triangle whose three sides are face diagonals of length $s = a\\sqrt{2}$:<br>$$\\text{Area}(AEC) = \\frac{\\sqrt{3}}{4}s^2 = \\frac{\\sqrt{3}}{4}(2a^2) = \\frac{\\sqrt{3}}{2}a^2 = 0.14\\text{ nm}^2$$$$a = \\sqrt{\\frac{2 \\times 0.14}{\\sqrt{3}}} \\approx \\sqrt{0.1617} \\approx 0.402\\text{ nm} \\approx 4.02\\text{ Å} \\approx \\mathbf{4\\text{ Å}}$$Therefore the lattice parameter is <strong>4 Å</strong>.'
  },
  {
    id: 'MT22-Q34',
    numberLabel: 'Q34',
    year: '22 Batch · September 2023',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 2)',
    layoutTag: 'Fig. 2 (9/10) · BCC Atomic Radius',
    sharedGroupId: 'mt22_fig2',
    sharedTitle: 'Questions 26–35 · Figure 2 Cubic Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt22-fig2',
    diagramLabel: 'Figure 2 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH used with BCC lattice parameter a = 4 Å from Q33.',
    givenData: ['Structure: BCC', '$a = 4\\text{ Å}$ (from Q33)'],
    text: 'Find the atomic radius for the structure given in Q33.',
    opts: ['$1\\text{ Å}$', '$\\sqrt{2}\\text{ Å}$', '$\\sqrt{3}\\text{ Å}$', '$2\\text{ Å}$', '$\\sqrt{5}\\text{ Å}$'],
    ans: 2,
    hints: [
      'From Q33, the crystal structure is BCC with lattice parameter a = 4 Å.',
      'In BCC, atoms touch along the cube body diagonal of length a√3, giving 4R = a√3.',
      'Substitute a = 4 Å into R = (√3 / 4)a.'
    ],
    exp: 'In a <strong>BCC</strong> lattice, atoms touch along the body diagonal ($4R = a\\sqrt{3}$). Using $a = 4\\text{ Å}$ from Q33:<br>$$R = \\frac{\\sqrt{3}}{4}a = \\frac{\\sqrt{3}}{4}(4\\text{ Å}) = \\sqrt{3}\\text{ Å}$$Hence the atomic radius is <strong>$\\sqrt{3}\\text{ Å}$</strong>.'
  },
  {
    id: 'MT22-Q35',
    numberLabel: 'Q35',
    year: '22 Batch · September 2023',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q26–Q35 (Fig. 2)',
    layoutTag: 'Fig. 2 (10/10) · Space Lattice Definition',
    sharedGroupId: 'mt22_fig2',
    sharedTitle: 'Questions 26–35 · Figure 2 Cubic Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt22-fig2',
    diagramLabel: 'Figure 2 · Cubic Unit Cell ABCDEFGH',
    diagramAlt: 'Cubic unit cell ABCDEFGH illustrating a unit cell within a 3D space lattice.',
    text: 'Space lattice means',
    opts: [
      'an infinite set of points in a space',
      'a finite set of equally spaced points in a space',
      'an infinite set of equally spaced points in a space interconnected with lines',
      'an infinite set of equally spaced points in a space',
      'an infinite set of metallic atoms'
    ],
    ans: 3,
    hints: [
      'A space lattice is an abstract mathematical array of geometric points (not physical atoms) extending infinitely in three dimensions.',
      'Every lattice point must have identical surroundings, which requires the points to be equally spaced along any lattice line.',
      'Connecting lines drawn in diagrams are merely visual aids to outline unit cells — they are not part of the space lattice itself.'
    ],
    exp: 'A <strong>space lattice</strong> (Bravais lattice) is defined mathematically as <strong>an infinite set of equally spaced points in a space</strong> in which every point has identical surroundings. It consists strictly of abstract points (not physical atoms, and the lines drawn in textbook figures are merely visual aids to outline unit cells).'
  },

  // ============================================================================
  // QUESTIONS 36–45 · ELECTRICAL PROPERTIES (SHARED EQUATIONS)
  // ============================================================================
  {
    id: 'MT22-Q36',
    numberLabel: 'Q36',
    year: '22 Batch · September 2023',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q36–Q45 (Electrical Properties)',
    layoutTag: 'Electrical (1/10) · Highest Conductivity',
    sharedGroupId: 'mt22_elec_eqs',
    sharedTitle: 'Questions 36–45 · Reference Equations',
    sharedContext: SHARED_ELEC_CONTEXT,
    givenData: SHARED_ELEC_GIVEN_DATA,
    text: 'In which of the following materials would you expect to find the highest electrical conductivity?',
    opts: [
      'A semiconductor at room temperature',
      'A conductor at room temperature',
      'A dielectric at high temperatures',
      'A conductive polymer at room temperature',
      'A semiconductor at absolute zero temperature'
    ],
    ans: 1,
    hints: [
      'Compare the typical electrical conductivity ranges of metals (conductors), semiconductors, conductive polymers, and dielectrics (insulators).',
      'A semiconductor at 0 K has a full valence band and empty conduction band, so it behaves as a perfect insulator (σ = 0).',
      'Metallic conductors at room temperature have very large free-electron densities (~10²⁸ m⁻³) and σ ≈ 10⁶–10⁸ S/m, far above all other choices.'
    ],
    exp: 'Metallic conductors have overlapping or partially filled bands with enormous free-electron concentrations ($n \\sim 10^{28}\\text{ m}^{-3}$), giving room-temperature conductivities $\\sigma \\sim 10^6\\text{–}10^8\\text{ S/m}$ — orders of magnitude above semiconductors, conductive polymers, dielectrics, or a $0\\text{ K}$ semiconductor (insulator). Thus <strong>A conductor at room temperature</strong> has the highest electrical conductivity.'
  },
  {
    id: 'MT22-Q37',
    numberLabel: 'Q37',
    year: '22 Batch · September 2023',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q36–Q45 (Electrical Properties)',
    layoutTag: 'Electrical (2/10) · Band Gap Definition',
    sharedGroupId: 'mt22_elec_eqs',
    sharedTitle: 'Questions 36–45 · Reference Equations',
    sharedContext: SHARED_ELEC_CONTEXT,
    givenData: SHARED_ELEC_GIVEN_DATA,
    text: 'What is meant by the "band gap" of a semiconductor material?',
    opts: [
      'The space between two conductive bands',
      'The energy difference between the valence and conduction bands',
      'The energy difference between fermi level and conduction band',
      'The energy range of the valence band',
      'The distance between doped and undoped semiconductor layers'
    ],
    ans: 1,
    hints: [
      'In energy-band theory, electrons occupy a filled valence band at low energy and an empty conduction band at higher energy.',
      'Between these two bands lies a forbidden range of energies containing no allowed electron states.',
      'The width of that forbidden zone is E_g = E_C − E_V.'
    ],
    exp: 'The <strong>band gap</strong> ($E_g = E_C - E_V$) of a semiconductor is the forbidden energy interval containing no allowed electronic states — specifically <strong>The energy difference between the valence and conduction bands</strong> (from the top of the valence band to the bottom of the conduction band).'
  },
  {
    id: 'MT22-Q38',
    numberLabel: 'Q38',
    year: '22 Batch · September 2023',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q36–Q45 (Electrical Properties)',
    layoutTag: 'Electrical (3/10) · Fermi–Dirac Thermal Broadening',
    sharedGroupId: 'mt22_elec_eqs',
    sharedTitle: 'Questions 36–45 · Reference Equations',
    sharedContext: SHARED_ELEC_CONTEXT,
    givenData: SHARED_ELEC_GIVEN_DATA,
    text: 'As temperature increases, what happens to the width of the energy range associated with the Fermi-Dirac distribution?',
    opts: [
      'It remains constant',
      'It narrows down',
      'It broadens',
      'It disappears',
      'It moves closer to the Fermi level'
    ],
    ans: 2,
    hints: [
      'Recall the Fermi–Dirac occupation probability f(E) = 1 / [1 + exp((E − E_F)/(k_B T))].',
      'At T = 0 K, f(E) drops abruptly as a step function from 1 to 0 at E_F (zero transition width).',
      'As T rises, thermal energy k_B T smears the transition region (~E_F ± several k_B T) over a wider energy interval.'
    ],
    exp: 'In the Fermi–Dirac distribution $f(E) = \\left[1 + \\exp\\!\\left(\\frac{E - E_F}{k_B T}\\right)\\right]^{-1}$, the transition from $f(E) \\approx 1$ to $f(E) \\approx 0$ is infinitely sharp at $T = 0\\text{ K}$ and spans an energy window proportional to $k_B T$ around $E_F$. As temperature $T$ increases, this transition range <strong>It broadens</strong>.'
  },
  {
    id: 'MT22-Q39',
    numberLabel: 'Q39',
    year: '22 Batch · September 2023',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q36–Q45 (Electrical Properties)',
    layoutTag: 'Electrical (4/10) · Fermi Level Definition',
    sharedGroupId: 'mt22_elec_eqs',
    sharedTitle: 'Questions 36–45 · Reference Equations',
    sharedContext: SHARED_ELEC_CONTEXT,
    givenData: SHARED_ELEC_GIVEN_DATA,
    text: 'Which of the following is true about the fermi level of a material?',
    opts: [
      'It is the energy level that has a probability of 0.5 of finding an electron.',
      'It is the energy level where the probability of finding an electron is zero.',
      'It is the energy level that separates filled and empty electron states at absolute zero temperature.',
      'It is a constant energy level regardless of temperature.',
      'It is the temperature level where materials gain zero resistivity.'
    ],
    ans: 2,
    hints: [
      'Check the exact solid-state physics definition at T = 0 K: every state below E_F is filled (f = 1) and every state above E_F is empty (f = 0).',
      'Watch carefully for a subtle caveat in (i): in a semiconductor, E_F lies inside the forbidden band gap (no states exist there to actually find an electron), and f(E_F) = 0.5 strictly applies for T > 0 K.',
      'Statement (iii) holds rigorously and unconditionally across metals, semiconductors, and insulators.'
    ],
    exp: 'At $T = 0\\text{ K}$, all allowed electronic states with $E < E_F$ are completely occupied ($f = 1$) and all states with $E > E_F$ are empty ($f = 0$). Thus <strong>It is the energy level that separates filled and empty electron states at absolute zero temperature.</strong><br><br><em>(Exam ambiguity note: Option (i) reflects the common finite-temperature Fermi–Dirac property $f(E_F) = 0.5$ for $T > 0\\text{ K}$; strictly, however, $f(E_F) = 0.5$ gives the occupancy probability of a hypothetical allowed state at $T > 0\\text{ K}$ — inside a semiconductor band gap no electron can actually be found at $E_F$ — whereas option (iii) is strictly valid without qualification.)</em>'
  },
  {
    id: 'MT22-Q40',
    numberLabel: 'Q40',
    year: '22 Batch · September 2023',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q36–Q45 (Electrical Properties)',
    layoutTag: 'Electrical (5/10) · Purpose of Doping',
    sharedGroupId: 'mt22_elec_eqs',
    sharedTitle: 'Questions 36–45 · Reference Equations',
    sharedContext: SHARED_ELEC_CONTEXT,
    givenData: SHARED_ELEC_GIVEN_DATA,
    text: 'What is the primary purpose of using a dopant in semiconductor manufacturing?',
    opts: [
      'To make its properties equal to a conductor.',
      "To increase or decrease the material's density.",
      'To alter the physical properties of the material.',
      'To make it optically transparent.',
      'To introduce impurities that alter its electrical properties.'
    ],
    ans: 4,
    hints: [
      'Doping adds trace amounts (often parts per million or billion) of donor (Group 15) or acceptor (Group 13) atoms to pure Si or Ge.',
      'Such tiny impurity levels leave bulk density and optical transparency essentially unchanged, and do not turn the semiconductor into a metallic conductor.',
      'Their purpose is to control majority carrier type (n-type or p-type) and electrical conductivity.'
    ],
    exp: 'Doping intentionally introduces controlled trace concentrations of donor or acceptor impurity atoms into an intrinsic semiconductor to tailor its charge-carrier concentration, conductivity, and $n$-/$p$-type behavior — i.e., <strong>To introduce impurities that alter its electrical properties.</strong>'
  },
  {
    id: 'MT22-Q41',
    numberLabel: 'Q41',
    year: '22 Batch · September 2023',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q36–Q45 (Electrical Properties)',
    layoutTag: 'Electrical (6/10) · Semiconductor Conductivity',
    sharedGroupId: 'mt22_elec_eqs',
    sharedTitle: 'Questions 36–45 · Reference Equations',
    sharedContext: SHARED_ELEC_CONTEXT,
    givenData: SHARED_ELEC_GIVEN_DATA,
    text: 'In a semiconductor, which of the following changes would typically lead to an increase in conductivity?',
    opts: [
      'Decreasing the temperature',
      'Increasing the doping concentration',
      'Increasing the band gap energy',
      'Increasing cross sectional area',
      'Decreasing the applied electrical field strength'
    ],
    ans: 1,
    hints: [
      'Use reference equation (i): σ = n q μ (intrinsic conductivity is a material property, independent of sample cross-sectional area A).',
      'Decreasing temperature or widening the band gap reduces thermally excited carriers and lowers conductivity.',
      'Increasing the doping concentration adds more free electrons (or holes), directly raising n and therefore σ.'
    ],
    exp: 'From $\\sigma = nq\\mu$ (reference equation i), electrical conductivity $\\sigma$ is an intrinsic material property (independent of cross-sectional area $A$ and low-field $E$). Decreasing $T$ or increasing $E_g$ lowers carrier concentration $n$, whereas <strong>Increasing the doping concentration</strong> directly increases the majority carrier density $n$ (or $p$), raising conductivity.'
  },
  {
    id: 'MT22-Q42',
    numberLabel: 'Q42',
    year: '22 Batch · September 2023',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q36–Q45 (Electrical Properties)',
    layoutTag: 'Electrical (7/10) · Drift Velocity Calculation',
    sharedGroupId: 'mt22_elec_eqs',
    sharedTitle: 'Questions 36–45 · Reference Equations',
    sharedContext: SHARED_ELEC_CONTEXT,
    givenData: [
      ...SHARED_ELEC_GIVEN_DATA,
      '$\\mu_e = 4500\\text{ cm}^2/(\\text{V}\\cdot\\text{s})$',
      '$E = 0.1\\text{ V/m}$'
    ],
    text: 'The electron mobility of a particular solid at room temperature is estimated as $4500\\text{ cm}^2/\\text{V}\\cdot\\text{s}$. What is the drift velocity acquired by electrons when an electric field of strength $0.1\\text{ V/m}$ is applied?',
    opts: ['0.045 m/s', '0.45 m/s', '4.5 m/s', '45 m/s', '450 m/s'],
    ans: 0,
    hints: [
      'From reference equation (i), mobility is μ = v / E, so drift velocity is v = μ E.',
      'Watch the units carefully! Convert μ from cm²/(V·s) to m²/(V·s) using 1 cm² = 10⁻⁴ m².',
      'μ = 4500 × 10⁻⁴ = 0.45 m²/(V·s), so v = 0.45 × 0.1 m/s.'
    ],
    exp: 'Convert electron mobility to SI units ($1\\text{ cm}^2 = 10^{-4}\\text{ m}^2$):<br>$$\\mu_e = 4500 \\times 10^{-4}\\text{ m}^2/(\\text{V}\\cdot\\text{s}) = 0.45\\text{ m}^2/(\\text{V}\\cdot\\text{s})$$From reference equation (i), $\\mu = \\frac{v}{E}$, so the drift velocity is:<br>$$v = \\mu_e E = 0.45\\text{ m}^2/(\\text{V}\\cdot\\text{s}) \\times 0.1\\text{ V/m} = 0.045\\text{ m/s}$$Hence <strong>0.045 m/s</strong>.'
  },
  {
    id: 'MT22-Q43',
    numberLabel: 'Q43',
    year: '22 Batch · September 2023',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q36–Q45 (Electrical Properties)',
    layoutTag: 'Electrical (8/10) · Dielectric Polarization',
    sharedGroupId: 'mt22_elec_eqs',
    sharedTitle: 'Questions 36–45 · Reference Equations',
    sharedContext: SHARED_ELEC_CONTEXT,
    givenData: SHARED_ELEC_GIVEN_DATA,
    text: 'When a dielectric material is placed in an electric field, what happens to its atoms or molecules?',
    opts: [
      'They become more conductive',
      'They arrange themselves in a specific pattern',
      'They become neutral',
      'They align themselves with the field',
      'They start to move in the direction of the electric field'
    ],
    ans: 3,
    hints: [
      'Dielectrics are electrical insulators, so their bound charges cannot migrate freely across the solid (ruling out i and v).',
      'An external electric field shifts bound charges slightly (induced dipoles) and exerts a torque on permanent molecular dipoles.',
      'This polarization causes the atomic/molecular electric dipoles to align with the applied electric field.'
    ],
    exp: 'Under an applied electric field, a dielectric undergoes <strong>polarization</strong>: bound electron clouds and nuclei shift slightly to form induced dipoles, and any permanent molecular dipoles experience a torque that rotates them so that <strong>They align themselves with the field</strong>.'
  },
  {
    id: 'MT22-Q44',
    numberLabel: 'Q44',
    year: '22 Batch · September 2023',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q36–Q45 (Electrical Properties)',
    layoutTag: 'Electrical (9/10) · Dielectric Capacitor Charge',
    sharedGroupId: 'mt22_elec_eqs',
    sharedTitle: 'Questions 36–45 · Reference Equations',
    sharedContext: SHARED_ELEC_CONTEXT,
    givenData: [
      ...SHARED_ELEC_GIVEN_DATA,
      '$A = 0.02\\text{ m}^2$',
      '$d = 0.005\\text{ m}$',
      '$V = 100\\text{ V}$',
      '$\\varepsilon_r = 3.0$'
    ],
    text: 'A parallel plate capacitor with plate area $A = 0.02\\text{ m}^2$ and plate separation $d = 0.005\\text{ m}$ is initially charged to a potential difference of $V = 100\\text{ V}$. A dielectric material is inserted between the plates with a dielectric constant of $\\varepsilon_r = 3.0$. What will be the new charge stored in the capacitor compared to its initial charge?',
    opts: [
      'The charge will remain the same.',
      'The charge will decrease by a factor of 3.',
      'The charge will increase by a factor of 3.',
      'The charge will increase by a factor of 9.',
      'Given data is insufficient to estimate.'
    ],
    ans: 2,
    hints: [
      'Combine reference equations (ii), (iii), and (iv): C_0 = ε_0 A / d and C = ε A / d = ε_r C_0.',
      'Inserting a dielectric with ε_r = 3.0 triples the capacitance: C = 3.0 C_0.',
      'At fixed applied voltage V = 100 V (Callister’s standard dielectric-capacitance relation Q = C V), the stored charge scales directly with ε_r.'
    ],
    exp: 'Using reference equations (ii), (iii), and (iv) with $\\varepsilon = \\varepsilon_r \\varepsilon_0$:<br>$$C_0 = \\varepsilon_0\\frac{A}{d}, \\qquad C = \\varepsilon_r\\varepsilon_0\\frac{A}{d} = \\varepsilon_r C_0 = 3.0\\,C_0$$At fixed potential difference $V = 100\\text{ V}$ (standard Callister dielectric-capacitor relation):<br>$$\\frac{Q_{\\text{new}}}{Q_0} = \\frac{C V}{C_0 V} = \\varepsilon_r = 3.0$$Hence <strong>The charge will increase by a factor of 3.</strong><br><br><em>(Physics note: The printed wording does not explicitly state whether the voltage source remains connected; using reference equations ii–iv assumes constant $V = 100\\text{ V}$. If the capacitor were electrically isolated after charging, total free charge $Q$ would remain unchanged and $V$ would drop by a factor of $3$.)</em>'
  },
  {
    id: 'MT22-Q45',
    numberLabel: 'Q45',
    year: '22 Batch · September 2023',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q36–Q45 (Electrical Properties)',
    layoutTag: 'Electrical (10/10) · Conductive Polymer',
    sharedGroupId: 'mt22_elec_eqs',
    sharedTitle: 'Questions 36–45 · Reference Equations',
    sharedContext: SHARED_ELEC_CONTEXT,
    givenData: SHARED_ELEC_GIVEN_DATA,
    text: 'Which of the following is an example of a conductive polymer?',
    opts: ['Epoxy', 'Natural Rubber', 'Silicone', 'Polystyrene', 'Polyaniline'],
    ans: 4,
    hints: [
      'Intrinsically conductive polymers possess conjugated alternating single-and-double carbon/nitrogen bonds allowing π-electron delocalization.',
      'Epoxy, natural rubber, silicone, and polystyrene are all classic electrical insulating polymers.',
      'Polyaniline (PANI), along with polyacetylene, polypyrrole, and polythiophene, is a well-known conducting polymer.'
    ],
    exp: '<strong>Polyaniline</strong> (PANI) has a conjugated $\\pi$-electron backbone that supports charge delocalization (especially when doped), making it one of the classic intrinsically <strong>conductive polymers</strong>. Epoxy, natural rubber, silicone, and polystyrene are all electrical insulators.'
  },

  // ============================================================================
  // QUESTIONS 46–55 · NANOTECHNOLOGY
  // ============================================================================
  {
    id: 'MT22-Q46',
    numberLabel: 'Q46',
    year: '22 Batch · September 2023',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q46–Q55',
    layoutTag: 'Nanomaterials · Classification',
    text: 'Which of the following materials is a nanomaterial?',
    opts: ['Silicon chip', 'Spider silk', 'Human hair', 'Fullerene', 'None of the above'],
    ans: 3,
    hints: [
      'A nanomaterial has at least one characteristic dimension in the 1–100 nm range.',
      'Check typical scales: human hair (~50–100 µm), spider silk (~3–5 µm), and a silicon chip (mm–cm) are all micrometer- to macroscopic-scale.',
      'Fullerene (e.g., C₆₀ buckyball, diameter ≈ 0.7–1 nm) is a classic zero-dimensional (0D) carbon nanomaterial.'
    ],
    exp: 'A <strong>nanomaterial</strong> has at least one dimension on the $1\\text{–}100\\text{ nm}$ scale. <strong>Fullerene</strong> (such as $\\text{C}_{60}$, diameter $\\approx 0.7\\text{–}1\\text{ nm}$) is a classic $0\\text{D}$ carbon nanomaterial, whereas human hair ($\\sim 50\\text{–}100\\;\\mu\\text{m}$), spider silk ($\\sim 3\\text{–}5\\;\\mu\\text{m}$), and a silicon chip ($\\text{mm–cm}$) are much larger.'
  },
  {
    id: 'MT22-Q47',
    numberLabel: 'Q47',
    year: '22 Batch · September 2023',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q46–Q55',
    layoutTag: 'Nanotechnology · Data Storage',
    text: 'How do nanomaterials contribute to advancements in data storage technology?',
    opts: [
      'By enabling higher data storage densities and more efficient data retrieval',
      'By increasing the physical size of storage devices',
      'By eliminating the need to use magnetic data storage media',
      'By eliminating the need for data backups',
      'By improving the durability of paper-based data storage'
    ],
    ans: 0,
    hints: [
      'Think of giant magnetoresistance (GMR) read heads, nanoscale magnetic bits, and nanoscale flash memory cells.',
      'Nanomaterials shrink the physical area needed per bit (smaller devices, not larger) while improving read/write sensitivity.',
      'Eliminating magnetic media or backups is false — nanomaterials enable higher areal storage density and more efficient retrieval.'
    ],
    exp: 'Nanoscale magnetic grains, spintronic (GMR/TMR) thin-film read heads, and nanoscale solid-state memory cells dramatically reduce the footprint of each stored bit while improving read/write speed and sensitivity — directly contributing <strong>By enabling higher data storage densities and more efficient data retrieval</strong>.'
  },
  {
    id: 'MT22-Q48',
    numberLabel: 'Q48',
    year: '22 Batch · September 2023',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q46–Q55',
    layoutTag: 'Nanomaterials · Top-Down vs. Bottom-Up',
    text: 'In nanomaterials synthesis, which of the following best describes the top-down approach and the bottom-up approach?',
    opts: [
      'Top-down involves building nanomaterials from individual atoms, while bottom-up involves reducing bulk materials to the nanoscale',
      'Top-down involves creating nanomaterials using lithographic techniques, while bottom-up involves assembling nanoscale components into larger structures',
      'Top-down involves vapor deposition methods, while bottom-up involves etching techniques to create nanoscale patterns',
      'Top-down involves reducing bulk materials to the nanoscale, while bottom-up involves assembling nanomaterials from atomic or molecular building blocks',
      'Top-down and bottom-up approaches are identical in their principles and applications'
    ],
    ans: 3,
    hints: [
      'Start from the literal direction of size change: “top-down” starts big (bulk) and breaks/carves down; “bottom-up” starts small (atoms/molecules) and builds up.',
      'Watch out for option (i), which swaps the two definitions, and option (iii), which swaps CVD (bottom-up) and etching (top-down).',
      'Select the option that accurately defines both top-down size reduction and bottom-up atomic/molecular assembly.'
    ],
    exp: '• <strong>Top-down synthesis</strong> starts with a bulk solid and breaks, carves, or exfoliates it down to nanoscale dimensions (e.g., ball milling, lithography, etching, mechanical exfoliation).<br>• <strong>Bottom-up synthesis</strong> builds nanostructures from atomic or molecular precursors (e.g., CVD, sol-gel, self-assembly).<br><br>Hence <strong>Top-down involves reducing bulk materials to the nanoscale, while bottom-up involves assembling nanomaterials from atomic or molecular building blocks</strong>.'
  },
  {
    id: 'MT22-Q49',
    numberLabel: 'Q49',
    year: '22 Batch · September 2023',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q46–Q55',
    layoutTag: 'Graphene · Mechanical Exfoliation',
    text: 'What is the primary limitation of the mechanical exfoliation method (Eg. Scotch tape method) for producing graphene?',
    opts: [
      'It produces low-quality graphene',
      'It requires expensive equipment',
      'It gives a low yield of graphene',
      'It involves hazardous chemicals',
      'It produces defective graphene'
    ],
    ans: 2,
    hints: [
      'Mechanical exfoliation (peeling graphite flakes with adhesive tape) was used to isolate the first monolayer graphene in 2004.',
      'It is inexpensive, requires no hazardous chemicals, and actually produces the highest-quality, nearly defect-free graphene flakes.',
      'Its major drawback for industrial adoption is extremely low throughput and tiny flake quantity (low yield).'
    ],
    exp: 'Mechanical exfoliation (the Scotch-tape method) uses simple adhesive tape with no hazardous chemicals and yields <strong>ultra-high-quality, nearly defect-free</strong> monolayer graphene for lab research. However, it cannot be scaled for industrial production because <strong>It gives a low yield of graphene</strong>.'
  },
  {
    id: 'MT22-Q50',
    numberLabel: 'Q50',
    year: '22 Batch · September 2023',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q46–Q55',
    layoutTag: 'Graphene · Direct Substrate Growth',
    text: 'Which graphene synthesis method/s allow/s for the direct growth of graphene on a Substrate?',
    opts: [
      'Chemical vapor deposition',
      'Chemical exfoliation',
      'Mechanical exfoliation',
      'Photolithography',
      'Both i and iv'
    ],
    ans: 0,
    hints: [
      'Distinguish exfoliation (peeling layers off bulk graphite) and lithography (patterning a film) from bottom-up film growth.',
      'Photolithography defines patterns using light and photoresist; it does not synthesize or grow graphene.',
      'Decomposing hydrocarbon gas (e.g., CH₄) on a heated metal foil (Cu or Ni) directly grows continuous graphene sheets on the substrate.'
    ],
    exp: '<strong>Chemical vapor deposition</strong> (CVD) decomposes hydrocarbon precursor gases (such as $\\text{CH}_4$) at elevated temperature directly onto a catalytic substrate (e.g., $\\text{Cu}$ or $\\text{Ni}$ foil), growing large-area graphene films directly on the substrate. Exfoliation separates flakes from bulk graphite, while photolithography is a patterning process, not a growth method.'
  },
  {
    id: 'MT22-Q51',
    numberLabel: 'Q51',
    year: '22 Batch · September 2023',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q46–Q55',
    layoutTag: 'Carbon Nanotubes · Thermal Conductivity',
    text: 'What is the key characteristic of carbon nanotubes (CNTs) that contributes to their exceptional thermal conductivity in axial direction?',
    opts: [
      'Existence of free electrons',
      'Irregular atomic arrangement',
      'Lack of carbon-carbon bonds',
      'Strong covalent bonds between carbon atoms',
      'Presence of impurities in the CNT structure'
    ],
    ans: 3,
    hints: [
      'In carbon allotropes (diamond, graphene, CNTs), thermal conduction is dominated by lattice vibrations (phonons) rather than free electrons.',
      'Impurities and irregular atomic arrangements scatter phonons and REDUCE thermal conductivity.',
      'Light carbon atoms linked by ultra-stiff sp² covalent C–C bonds give extremely high phonon velocities and long mean free paths along the tube axis.'
    ],
    exp: 'Axial heat transport in carbon nanotubes ($\\kappa \\sim 3{,}000\\text{–}6{,}000\\text{ W/(m}\\cdot\\text{K)}$) is dominated by <strong>phonons</strong>. Because carbon atoms have low atomic mass and are joined by <strong>Strong covalent bonds between carbon atoms</strong> ($sp^2$ C–C bonds in an ordered hexagonal lattice), acoustic phonons propagate along the tube axis at very high velocity with minimal scattering.'
  },
  {
    id: 'MT22-Q52',
    numberLabel: 'Q52',
    year: '22 Batch · September 2023',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q46–Q55',
    layoutTag: 'Carbon Nanotubes · Chirality & Conductivity',
    text: 'How do the electrical properties of carbon nanotubes (CNTs) with different chiral indices typically differ?',
    opts: [
      'CNTs with zigzag chirality are metallic, while CNTs with armchair chirality are semiconducting',
      'CNTs with zigzag chirality are semiconducting, while CNTs with armchair chirality are metallic',
      'All CNTs exhibit identical electrical properties regardless of their chiral indices',
      'Chiral indices do not affect the electrical properties of CNTs; they are determined solely by their diameter',
      'CNTs with zigzag chirality are superconducting, while CNTs with armchair chirality are insulators'
    ],
    ans: 1,
    hints: [
      'Recall the SWCNT chirality rule for chiral vector (n, m): a nanotube is metallic whenever n − m is a multiple of 3.',
      'Armchair CNTs have (n, n), so n − m = 0 (always divisible by 3) — meaning ALL armchair CNTs are metallic.',
      'Zigzag CNTs have (n, 0), so two-thirds of them (whenever n is not a multiple of 3) are semiconducting.'
    ],
    exp: 'For a single-walled CNT with chiral indices $(n, m)$, the tube is metallic when $n - m = 3k$ ($k \\in \\mathbb{Z}$) and semiconducting otherwise:<br>• <strong>Armchair CNTs $(n, n)$:</strong> $n - n = 0 = 3(0)$, so they are <em>always metallic</em>.<br>• <strong>Zigzag CNTs $(n, 0)$:</strong> two-thirds (all $n$ not divisible by $3$) are <em>semiconducting</em>.<br><br>Therefore <strong>CNTs with zigzag chirality are semiconducting, while CNTs with armchair chirality are metallic</strong>.'
  },
  {
    id: 'MT22-Q53',
    numberLabel: 'Q53',
    year: '22 Batch · September 2023',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q46–Q55',
    layoutTag: 'Carbon Nanotubes · Diameter vs. Bandgap',
    text: 'How does the diameter of a semiconducting single-walled carbon nanotube (SWCNT) affect its bandgap energy?',
    opts: [
      'Larger diameter SWCNTs have smaller bandgaps',
      'Larger diameter SWCNTs have larger bandgaps',
      'The bandgap of SWCNTs remains constant regardless of their diameter',
      'Bandgap energy increases linearly with diameter',
      'Smaller diameter SWCNTs have narrower bandgaps'
    ],
    ans: 0,
    hints: [
      'Think of the limiting case: as the diameter d of a carbon nanotube approaches infinity, it unrolls into a flat sheet of graphene.',
      'Graphene is a zero-bandgap semimetal (E_g = 0 eV), whereas narrow nanotubes experience stronger quantum confinement around their circumference.',
      'Because E_g ∝ 1/d, increasing diameter reduces the bandgap energy.'
    ],
    exp: 'Due to circumferential quantum confinement, the bandgap of a semiconducting SWCNT is inversely proportional to its diameter $d$:<br>$$E_g \\approx \\frac{2 a_{\\text{C–C}} \\gamma_0}{d} \\propto \\frac{1}{d}$$As $d \\to \\infty$, the tube approaches flat graphene ($E_g = 0$). Hence <strong>Larger diameter SWCNTs have smaller bandgaps</strong>.'
  },
  {
    id: 'MT22-Q54',
    numberLabel: 'Q54',
    year: '22 Batch · September 2023',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q46–Q55',
    layoutTag: 'Carbon Nanotubes · Mechanical Strength',
    text: 'What could be the reason for the exceptional mechanical strength of CNTs?',
    opts: [
      'The presence of defects and impurities in the CNT structure',
      'The inherent brittleness of CNTs',
      'The absence of any mechanical forces acting on CNTs',
      'The existence of diamond crystal structure in CNTs',
      'The strong covalent bonds between carbon atoms in CNTs'
    ],
    ans: 4,
    hints: [
      'Defects and impurities weaken materials rather than strengthen them, and CNTs have a rolled graphitic sp² lattice rather than diamond’s sp³ crystal structure.',
      'What atomic-level bond gives graphene and CNTs tensile strengths of ~50–100 GPa and Young’s modulus ~1 TPa?',
      'The seamless cylindrical network of strong sp² covalent C–C bonds.'
    ],
    exp: 'Carbon nanotubes possess extraordinary tensile strength ($\\sim 50\\text{–}100\\text{ GPa}$) and stiffness ($E \\sim 1\\text{ TPa}$) because their seamless cylindrical walls consist of a hexagonal lattice of <strong>The strong covalent bonds between carbon atoms in CNTs</strong> ($sp^2$ hybridization, not diamond’s $sp^3$ lattice).'
  },
  {
    id: 'MT22-Q55',
    numberLabel: 'Q55',
    year: '22 Batch · September 2023',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q46–Q55',
    layoutTag: 'Nanotechnology · Cross-Domain Impact',
    text: 'Which of the following answers best describes the influence of nanotechnology across different domains?',
    opts: [
      'Limited influence on healthcare and electronics',
      'Increased efficinecy energy harvesting and energy storage',
      'Increased efficiency in large-scale manufacturing processes',
      'Decreased material strength and higher manufacturing costs',
      'Decreased material cost for large-scale construction projects'
    ],
    ans: 1,
    hints: [
      'Eliminate clearly false statements: nanotechnology has huge impact on healthcare and electronics, and nanomaterials increase (not decrease) strength.',
      'Scaling synthesis to massive industrial/construction volumes remains a major cost/yield challenge rather than a primary advantage.',
      'High-surface-area nanostructures and quantum effects markedly boost solar cells, nanogenerators, batteries, and supercapacitors.'
    ],
    exp: 'Nanomaterials dramatically improve solar photovoltaics, piezoelectric/triboelectric nanogenerators, Li-ion battery electrodes, and supercapacitors through high surface-to-volume ratios and tunable optoelectronic properties — yielding <strong>Increased efficinecy energy harvesting and energy storage</strong> <em>(printed as “efficinecy” with “in” omitted)</em>.'
  },

  // ============================================================================
  // QUESTIONS 56–60 · FUNCTIONAL PROPERTIES
  // ============================================================================
  {
    id: 'MT22-Q56',
    numberLabel: 'Q56',
    year: '22 Batch · September 2023',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q56–Q60',
    layoutTag: 'Functional · Piezoelectric Applications',
    text: 'Which of the following is true about piezoelectric materials?',
    opts: [
      'Piezoelectric materials can be used for energy harvesting',
      'Most of the piezoelectric materials are composite materials',
      'Piezoelectric materials are only used in optical devices',
      'Piezoelectric materials exhibit superconductivity',
      'Piezoelectric materials can detect temperature changes'
    ],
    ans: 0,
    hints: [
      'Piezoelectric materials are insulating (non-superconducting) non-centrosymmetric crystals or ceramics (e.g., quartz, PZT, BaTiO₃).',
      'Detecting temperature changes is pyroelectricity/thermoelectricity rather than piezoelectricity.',
      'Converting ambient mechanical vibrations or pressure into electrical voltage enables piezoelectric energy harvesting.'
    ],
    exp: 'Because piezoelectric materials (mostly non-centrosymmetric ceramics like PZT/$\\text{BaTiO}_3$ or single-crystal quartz, which are dielectric insulators) convert mechanical stress/vibrations directly into electrical charge, <strong>Piezoelectric materials can be used for energy harvesting</strong> (e.g., vibration-powered sensors and nanogenerators).'
  },
  {
    id: 'MT22-Q57',
    numberLabel: 'Q57',
    year: '22 Batch · September 2023',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q56–Q60',
    layoutTag: 'Functional · Optical Properties',
    text: 'Which of the following applications primarily uses an optical property of a material for its main function?',
    opts: [
      'Electrical wiring for power transmission',
      'Solar cells for converting sunlight into electricity',
      'Magnetic nanoparticles for data storage',
      'Composites in aircraft manufacturing',
      'Graphene in field effect transistors'
    ],
    ans: 1,
    hints: [
      'Match each application to its governing property: wiring and FETs rely on electrical properties, nanoparticles for storage on magnetic properties, aircraft composites on mechanical properties.',
      'Which application directly interacts with and absorbs light (photons) as its core operating mechanism?',
      'Photovoltaic solar cells absorb incoming sunlight photons across a semiconductor bandgap to generate electricity.'
    ],
    exp: '<strong>Solar cells for converting sunlight into electricity</strong> rely fundamentally on optical photon absorption (and the photovoltaic effect) in a semiconductor to excite electron–hole pairs. The other choices rely primarily on electrical conductivity/mobility (wiring, graphene FETs), magnetism (data storage), or mechanical strength-to-weight (aircraft composites).'
  },
  {
    id: 'MT22-Q58',
    numberLabel: 'Q58',
    year: '22 Batch · September 2023',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q56–Q60',
    layoutTag: 'Functional · Direct Piezoelectric Effect',
    text: 'What is the main characteristic of piezoelectric materials?',
    opts: [
      'They generate an electric charge when exposed to heat',
      'They generate heat when subjected to mechanical stress',
      'They generate an electric charge when subjected to mechanical stress',
      'They are superconductors with zero electrical resistance',
      'They are transparent to all wavelengths of light'
    ],
    ans: 2,
    hints: [
      'The Greek prefix “piezo-” means “to squeeze or press”.',
      'Do not confuse piezoelectricity (stress → charge) with pyroelectricity (heat/temperature change → charge).',
      'The defining direct piezoelectric effect is generating an electric charge/voltage when subjected to mechanical stress.'
    ],
    exp: 'The defining characteristic of piezoelectric materials (the direct piezoelectric effect) is that <strong>They generate an electric charge when subjected to mechanical stress</strong> due to stress-induced displacement of ions in a non-centrosymmetric crystal lattice. (Generating charge from temperature change is <em>pyroelectricity</em>.)'
  },
  {
    id: 'MT22-Q59',
    numberLabel: 'Q59',
    year: '22 Batch · September 2023',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q56–Q60',
    layoutTag: 'Functional · TiO₂ Self-Cleaning Coatings',
    text: 'Self-cleaning windows and surfaces coated with $\\text{TiO}_2$ are commonly used in architectural applications, such as windows, glass facades, and exterior building surfaces. What property of $\\text{TiO}_2$ allows it to facilitate chemical reactions with pollutants when exposed to light?',
    opts: [
      'Refractive Index',
      'Photocatalytic Activity',
      'Superhydrophilicity',
      'Low bandgap energy',
      'None of the above'
    ],
    ans: 1,
    hints: [
      'TiO₂ self-cleaning glass combines two photo-induced effects: one chemically breaks down organic dirt, and the other makes rainwater sheet cleanly across the glass.',
      'Superhydrophilicity controls water wetting/spreading, whereas the question specifically asks what facilitates chemical reactions with pollutants under light.',
      'UV photons excite electron–hole pairs in TiO₂ (wide bandgap ~3.0–3.2 eV) that generate reactive radicals to oxidize pollutants — photocatalytic activity.'
    ],
    exp: 'When exposed to UV light, wide-bandgap $\\text{TiO}_2$ ($E_g \\approx 3.0\\text{–}3.2\\text{ eV}$) generates electron–hole pairs that form reactive oxygen species ($\\cdot\\text{OH}$, $\\text{O}_2^{\\cdot-}$) capable of chemically oxidizing and breaking down organic pollutants — its <strong>Photocatalytic Activity</strong>. (Photo-induced <em>superhydrophilicity</em> then helps rainwater sheet off and rinse away the degraded residue.)'
  },
  {
    id: 'MT22-Q60',
    numberLabel: 'Q60',
    year: '22 Batch · September 2023',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q56–Q60',
    layoutTag: 'Functional · Graphene FET Gas Sensor',
    text: 'How does a graphene-based field-effect transistor typically function as a gas sensor?',
    opts: [
      "It utilizes changes in graphene's electrical conductivity due to gas adsorption",
      'It emits gases to detect changes in electrical resistance',
      'It detects the mechanical vibrations induced by moving gas molecules',
      'It emits light to detect gas molecules',
      'It measures changes in gas pressure within a closed chamber'
    ],
    ans: 0,
    hints: [
      'A graphene FET (GFET) exposes an atomically thin 2D graphene conducting channel directly to the surrounding gas.',
      'When gas molecules adsorb onto the graphene surface, they act as electron donors or acceptors, shifting the local carrier density.',
      'This charge transfer produces a sensitive, measurable change in graphene’s electrical conductivity (drain–source current).'
    ],
    exp: 'In a graphene field-effect transistor (GFET) gas sensor, every carbon atom lies on the exposed $2\\text{D}$ surface. When target gas molecules adsorb onto the graphene channel, charge transfer (electron donation or withdrawal) alters the carrier concentration and shifts the Dirac point — so the sensor functions because <strong>It utilizes changes in graphene\'s electrical conductivity due to gas adsorption</strong>.'
  }
];
