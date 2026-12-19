import type { DataTableSpec, PlaygroundQuestion } from '../types';

const TABLE_Q1_QUANTUM_NUMBERS: DataTableSpec = {
  caption: 'Table · Candidate Combinations of Quantum Numbers',
  headers: ['#', 'Principal quantum number', 'Secondary quantum number', 'Magnetic quantum number', 'Spin quantum number'],
  rows: [
    ['i', '2', '0', '0', '−½'],
    ['ii', '2', '2', '1', '−½'],
    ['iii', '3', '2', '1', '+½'],
    ['iv', '3', '1', '0', '+½'],
    ['v', '3', '0', '0', '+½']
  ]
};

const SHARED_FIG2_CONTEXT =
  'Figure 2 shows a unit cell of a cubic lattice. Use Figure 2 to answer questions 38 to 41.';

const SHARED_FIG3_CONTEXT =
  'Figure 3 shows a cubic unit cell. All five points shown in the figure are located on the edges of the cube at a distance of a/4 from the nearest corner of the cube, where ‘a’ is the lattice constant. Use Figure 3 to answer questions 43 to 46.';

const SHARED_FIG4_CONTEXT =
  'Figure 4 shows a cubic unit cell. X, Y and Z axes are defined using O as the origin. Use Figure 4 to answer questions 47 to 51.';

export const MT1023_2018_QUESTIONS: PlaygroundQuestion[] = [
  // ============================================================================
  // QUESTIONS 1–5 · ATOMIC STRUCTURE & BONDING
  // ============================================================================
  {
    id: 'MT17-Q1',
    numberLabel: 'Q1',
    year: '17 Batch · July 2018',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q5 (Atomic Structure & Bonding)',
    layoutTag: 'Quantum Numbers · Table',
    dataTable: TABLE_Q1_QUANTUM_NUMBERS,
    text: 'Which of the following combinations of quantum numbers is not available for an electron?',
    opts: [
      'i: n = 2, l = 0, mₗ = 0, mₛ = −½',
      'ii: n = 2, l = 2, mₗ = 1, mₛ = −½',
      'iii: n = 3, l = 2, mₗ = 1, mₛ = +½',
      'iv: n = 3, l = 1, mₗ = 0, mₛ = +½',
      'v: n = 3, l = 0, mₗ = 0, mₛ = +½'
    ],
    ans: 1,
    hints: [
      'Recall the allowed values of the secondary (azimuthal) quantum number l for a given principal quantum number n.',
      'For any shell n, l can only take integer values from 0 up to n − 1.',
      'Check row (ii): n = 2 only allows l = 0 or 1, so l = 2 is impossible.'
    ],
    exp: 'For a principal quantum number $n$, the secondary quantum number $l$ must satisfy $0 \\le l \\le n - 1$. In row <strong>(ii)</strong>, $n = 2$ and $l = 2$, which violates $l \\le n - 1$. Therefore, combination <strong>ii</strong> is not available for an electron.'
  },
  {
    id: 'MT17-Q2',
    numberLabel: 'Q2',
    year: '17 Batch · July 2018',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q5 (Atomic Structure & Bonding)',
    layoutTag: 'Energy Bands · Degeneracy',
    text: 'Number of energy levels that can never be found within a completely filled energy band (where ‘$N$’ is the number of atoms present):',
    opts: ['$N$', '$3N$', '$5N$', '$6N$', '$7N$'],
    ans: 3,
    hints: [
      'An atomic subshell with angular momentum quantum number l has (2l + 1) orbitals per atom.',
      'When N atoms form a solid, an s, p, d, or f subshell splits into N, 3N, 5N, or 7N energy levels respectively.',
      'Check which option is NOT of the form (2l + 1)N for l = 0, 1, 2, 3.'
    ],
    exp: 'Each atomic subshell has $2l + 1$ orbitals ($s: 1$, $p: 3$, $d: 5$, $f: 7$), so in a crystal of $N$ atoms a band derived from a single subshell contains $(2l + 1)N$ energy levels: $N$, $3N$, $5N$, or $7N$ (each level holding 2 electrons of opposite spin). Thus <strong>$6N$</strong> can never be the number of energy levels in a single subshell energy band.'
  },
  {
    id: 'MT17-Q3',
    numberLabel: 'Q3',
    year: '17 Batch · July 2018',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q5 (Atomic Structure & Bonding)',
    layoutTag: 'Ionic Bonding · Properties',
    text: 'Which of the following is/are false about ionic bond?',
    opts: [
      'It is non-directional',
      'It forms between metals and non-metals',
      'Materials with ionic bonds are usually ductile',
      'Materials with ionic bonds are electrically insulative',
      'Both (i) and (iii) are false'
    ],
    ans: 2,
    hints: [
      'Check each property of ionic solids such as NaCl or MgO.',
      'Ionic bonds are electrostatic and non-directional, form between metals and non-metals, and are electrically insulating in the solid state.',
      'When slip tries to occur in an ionic crystal, like-charged ions are forced adjacent and repel, causing brittle fracture rather than ductility.'
    ],
    exp: 'Ionic bonds are non-directional, form between metals and non-metals, and produce electrically insulative solids. However, ionic solids are typically hard and <strong>brittle</strong>, not ductile, because slip brings like-charged ions into contact. Thus statement <strong>(iii) Materials with ionic bonds are usually ductile</strong> is false.'
  },
  {
    id: 'MT17-Q4',
    numberLabel: 'Q4',
    year: '17 Batch · July 2018',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q5 (Atomic Structure & Bonding)',
    layoutTag: 'Electronic Configuration · Conduction Band',
    text: 'The conduction band of Ni ($Z = 28$) is,',
    opts: ['$3s$', '$3p$', '$3d$', '$4s$', '$4p$'],
    ans: 4,
    hints: [
      'Write the ground-state electron configuration of Ni (Z = 28).',
      'Ni has configuration 1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁸ 4s².',
      'The lowest unoccupied subshell above the filled 4s level is the 4p band.'
    ],
    exp: 'Nickel ($Z = 28$) has the ground-state electron configuration $1s^2 2s^2 2p^6 3s^2 3p^6 3d^8 4s^2$. The next empty energy band above the occupied $4s$ band is the <strong>$4p$</strong> band, which serves as the conduction band.'
  },
  {
    id: 'MT17-Q5',
    numberLabel: 'Q5',
    year: '17 Batch · July 2018',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q5 (Atomic Structure & Bonding)',
    layoutTag: 'Atomic Nuclei · Isotopes',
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
      'What atomic quantity uniquely defines a chemical element?',
      'All atoms of a given element share the same atomic number Z (number of protons).',
      'Isotopes of the same element have the same number of protons but different numbers of neutrons.'
    ],
    exp: 'An element is defined by its atomic number $Z$ (the number of protons). Different isotopes of the same element have the <strong>same number of protons</strong> but may have <strong>different numbers of neutrons</strong>. Therefore, option <strong>(iii)</strong> is correct.'
  },

  // ============================================================================
  // QUESTIONS 6–9 · ELECTRICAL PROPERTIES (FERMI-DIRAC & SEMICONDUCTORS)
  // ============================================================================
  {
    id: 'MT17-Q6',
    numberLabel: 'Q6',
    year: '17 Batch · July 2018',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q6–Q9 (Electrical Properties)',
    layoutTag: 'Fermi-Dirac Distribution · 0 K',
    text: 'The probability that an electron occupies an energy level less than the fermi level at $0\\text{ K}$ is',
    opts: ['0', '0.25', '0.5', '0.75', '1'],
    ans: 4,
    hints: [
      'Recall the Fermi–Dirac distribution function f(E) = 1 / [1 + exp((E − E_F) / kT)].',
      'At T = 0 K, the exponent (E − E_F) / kT approaches −∞ whenever E < E_F.',
      'Since exp(−∞) = 0, every state below E_F is completely occupied: f(E) = 1.'
    ],
    exp: 'From the Fermi–Dirac distribution $f(E) = \\frac{1}{1 + \\exp\\!\\left(\\frac{E - E_F}{kT}\\right)}$, for $E < E_F$ as $T \\to 0\\text{ K}$, $\\exp\\!\\left(\\frac{E - E_F}{kT}\\right) \\to 0$, giving $f(E) = \\mathbf{1}$.'
  },
  {
    id: 'MT17-Q7',
    numberLabel: 'Q7',
    year: '17 Batch · July 2018',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q6–Q9 (Electrical Properties)',
    layoutTag: 'Fermi-Dirac Distribution · 0 K',
    text: 'The probability that an electron occupies an energy level greater than the fermi level at $0\\text{ K}$ is',
    opts: ['0', '0.25', '0.5', '0.75', '1'],
    ans: 0,
    hints: [
      'Use the Fermi–Dirac distribution f(E) = 1 / [1 + exp((E − E_F) / kT)].',
      'At T = 0 K, when E > E_F, the exponent (E − E_F) / kT approaches +∞.',
      'Since exp(+∞) → ∞, f(E) = 0: no states above E_F are occupied at absolute zero.'
    ],
    exp: 'At $T = 0\\text{ K}$, for any energy level $E > E_F$, $\\exp\\!\\left(\\frac{E - E_F}{kT}\\right) \\to \\infty$, so the occupation probability is $f(E) = \\mathbf{0}$.'
  },
  {
    id: 'MT17-Q8',
    numberLabel: 'Q8',
    year: '17 Batch · July 2018',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q6–Q9 (Electrical Properties)',
    layoutTag: 'Intrinsic Semiconductor · Fermi Level',
    text: 'Fermi level in an intrinsic semi-conductor is placed',
    opts: [
      'at the middle of the energy gap between valence band and conduction band',
      'within the energy gap between valence band and conduction band and closer to the valence band',
      'within the energy gap between valence band and conduction band and closer to the conduction band',
      'at the top of the valence band',
      'at the middle of the conduction band'
    ],
    ans: 0,
    hints: [
      'In an intrinsic (undoped) semiconductor, the electron concentration in the conduction band equals the hole concentration in the valence band.',
      'By symmetry of electron and hole excitation across the band gap, where must E_F lie?',
      'It sits midway between the valence band maximum E_v and conduction band minimum E_c.'
    ],
    exp: 'In an intrinsic semiconductor, $n = p$, so the Fermi level $E_F$ lies <strong>at the middle of the energy gap between the valence band and conduction band</strong> ($E_F \\approx \\frac{E_c + E_v}{2}$).'
  },
  {
    id: 'MT17-Q9',
    numberLabel: 'Q9',
    year: '17 Batch · July 2018',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q6–Q9 (Electrical Properties)',
    layoutTag: 'Extrinsic Semiconductor · n-Type',
    text: 'Fermi level in an n-type extrinsic semi-conductor is placed',
    opts: [
      'at the middle of the energy gap between valence band and conduction band',
      'within the energy gap between valence band and conduction band and closer to the valence band',
      'within the energy gap between valence band and conduction band and closer to the conduction band',
      'at the top of the valence band',
      'at the middle of the conduction band'
    ],
    ans: 2,
    hints: [
      'n-type semiconductors are doped with Group V donor impurities (e.g., P, As, Sb).',
      'Donor levels sit just below the conduction band edge, increasing the electron concentration in the conduction band.',
      'This shifts the Fermi level upward toward the conduction band.'
    ],
    exp: 'In an n-type semiconductor, donor impurities introduce energy levels just below the conduction band, raising the electron concentration and shifting the Fermi level <strong>within the energy gap between the valence band and conduction band and closer to the conduction band</strong>.'
  },

  // ============================================================================
  // QUESTIONS 10–19 · MECHANICAL PROPERTIES
  // ============================================================================
  {
    id: 'MT17-Q10',
    numberLabel: 'Q10',
    year: '17 Batch · July 2018',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q10–Q19 (Mechanical Properties)',
    layoutTag: 'Hardness · Vickers Scaling',
    text: 'Two metals A and B were tested for Vickers hardness under similar conditions. The depth of indentation in B was found to be double that in A. What can be deduced about the Vickers hardness values of these two metals?',
    opts: [
      'Vickers hardness value of A is double that of B',
      'Vickers hardness value of B is double that of A',
      'Vickers hardness value of A is four-times that of B',
      'Vickers hardness value of B is four-times that of A',
      'Both metals have equal hardness values'
    ],
    ans: 2,
    hints: [
      'Vickers hardness HV is load divided by indentation surface area: HV ∝ F / d², where d is the indentation diagonal.',
      'Because the Vickers indenter is a geometrically similar pyramid, indentation diagonal d is directly proportional to indentation depth h.',
      'If h_B = 2 h_A, then d_B = 2 d_A, so HV_A / HV_B = (d_B / d_A)² = 4.'
    ],
    exp: 'For a pyramidal Vickers indenter under the same load $F$, the diagonal $d$ is proportional to the indentation depth $h$, and $\\text{HV} \\propto \\frac{F}{d^2} \\propto \\frac{1}{h^2}$. Since $h_B = 2h_A$, $$\\frac{\\text{HV}_A}{\\text{HV}_B} = \\left(\\frac{h_B}{h_A}\\right)^2 = 2^2 = 4$$ Thus, <strong>Vickers hardness value of A is four-times that of B</strong>.'
  },
  {
    id: 'MT17-Q11',
    numberLabel: 'Q11',
    year: '17 Batch · July 2018',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q10–Q19 (Mechanical Properties)',
    layoutTag: 'Hooke’s Law · Elastic Stress',
    text: 'Cylindrical rods of two metals A and B were subjected to tensile stresses along their principal axes. Elastic modulus of metal A is greater than that of metal B. The longitudinal strains in both the rods were found to be equal after the application of the stresses. What can be deduced about the stresses on these two rods, if the deformations are entirely elastic?',
    opts: [
      'Stress on rod A is greater than that on B',
      'Stress on rod B is greater than that on A',
      'Stresses will be the same on both rods',
      'Cannot be found without knowing the diameters of the rods',
      'Cannot be found without knowing the lengths of the rods'
    ],
    ans: 0,
    hints: [
      'In the elastic region, stress and strain are related by Hooke’s law: σ = E ε.',
      'You are given E_A > E_B and ε_A = ε_B.',
      'Compare σ_A = E_A ε and σ_B = E_B ε directly — geometry (length and diameter) is already absorbed into σ and ε.'
    ],
    exp: 'For entirely elastic deformation, Hooke’s law gives $\\sigma = E\\varepsilon$. Since $E_A > E_B$ and $\\varepsilon_A = \\varepsilon_B$, we have $\\sigma_A = E_A\\varepsilon > E_B\\varepsilon = \\sigma_B$. Therefore, <strong>stress on rod A is greater than that on B</strong>.'
  },
  {
    id: 'MT17-Q12',
    numberLabel: 'Q12',
    year: '17 Batch · July 2018',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q10–Q19 (Mechanical Properties)',
    layoutTag: 'Tensile Test · Ductility',
    text: 'Percentage elongation in a tensile test, measures the …………………. of a metal.',
    opts: ['strength', 'elasticity', 'toughness', 'ductility', 'both (iii) and (iv)'],
    ans: 3,
    hints: [
      'Percentage elongation is %EL = [(l_f − l_0) / l_0] × 100%.',
      'It quantifies the total plastic deformation sustained before fracture.',
      'The mechanical property defined by %EL (or % reduction in area) is ductility.'
    ],
    exp: 'Percentage elongation $\\%\\text{EL} = \\frac{l_f - l_0}{l_0} \\times 100\\%$ measures the degree of plastic deformation sustained at fracture, which is the definition of <strong>ductility</strong>.'
  },
  {
    id: 'MT17-Q13',
    numberLabel: 'Q13',
    year: '17 Batch · July 2018',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q10–Q19 (Mechanical Properties)',
    layoutTag: 'Elastic Constants · Poisson’s Ratio',
    text: 'What is the maximum possible value of Poisson’s ratio?',
    opts: ['0.1', '0.33', '0.5', '1', 'infinity'],
    ans: 2,
    hints: [
      'For an isotropic linear elastic material, the bulk modulus K = E / [3(1 − 2ν)] must remain positive.',
      'Incompressible deformation (zero volume change under tension) corresponds to 1 − 2ν = 0.',
      'Solving 1 − 2ν = 0 gives the theoretical upper bound ν = 0.5.'
    ],
    exp: 'For an isotropic elastic solid, thermodynamic stability requires bulk modulus $K = \\frac{E}{3(1 - 2\\nu)} > 0$, which restricts Poisson’s ratio to $\\nu \\le \\mathbf{0.5}$ (the incompressible limit).'
  },
  {
    id: 'MT17-Q14',
    numberLabel: 'Q14',
    year: '17 Batch · July 2018',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q10–Q19 (Mechanical Properties)',
    layoutTag: 'Elastomers · Poisson’s Ratio',
    text: 'Poisson’s ratio of rubber is approximately',
    opts: ['0.1', '0.33', '0.5', '1', 'infinity'],
    ans: 2,
    hints: [
      'Elastomers like rubber deform almost at constant volume (nearly incompressible).',
      'What value of Poisson’s ratio corresponds to constant-volume deformation?',
      'Rubber has ν ≈ 0.49–0.50.'
    ],
    exp: 'Rubber is nearly incompressible ($\\Delta V \\approx 0$ during stretching), so its Poisson’s ratio is approximately <strong>$0.5$</strong>.'
  },
  {
    id: 'MT17-Q15',
    numberLabel: 'Q15',
    year: '17 Batch · July 2018',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q10–Q19 (Mechanical Properties)',
    layoutTag: 'True vs. Engineering Stress-Strain',
    text: 'At the necking point',
    opts: [
      'True stress is greater than the engineering stress; true strain is smaller than the engineering strain',
      'True stress is greater than the engineering stress; true strain is equal to the engineering strain',
      'True stress is greater than the engineering stress; true strain is also greater than the engineering strain',
      'True stress is smaller than the engineering stress; true strain is also smaller than the engineering strain',
      'True stress is smaller than the engineering stress; true strain is greater than the engineering strain'
    ],
    ans: 0,
    hints: [
      'Compare true stress σ_T = σ(1 + ε) with engineering stress σ when tensile strain ε > 0.',
      'Compare true strain ε_T = ln(1 + ε) with engineering strain ε for any ε > 0.',
      'For ε > 0, (1 + ε) > 1 so σ_T > σ, while ln(1 + ε) < ε so ε_T < ε.'
    ],
    exp: 'Up to the necking point (for any tensile strain $\\varepsilon > 0$), true stress $\\sigma_T = \\sigma(1 + \\varepsilon) > \\sigma$ because the instantaneous cross-sectional area shrinks, while true strain $\\varepsilon_T = \\ln(1 + \\varepsilon) < \\varepsilon$. Hence <strong>true stress is greater than the engineering stress; true strain is smaller than the engineering strain</strong>.'
  },
  {
    id: 'MT17-Q16',
    numberLabel: 'Q16',
    year: '17 Batch · July 2018',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q10–Q19 (Mechanical Properties)',
    layoutTag: 'Toughness · Stress-Strain Area',
    text: 'A material with greater toughness will always have',
    opts: [
      'High strength and high ductility',
      'High strength and low ductility',
      'Low strength and high ductility',
      'Low strength and low ductility',
      'It cannot be generalized as any of the above'
    ],
    ans: 4,
    hints: [
      'Toughness is the total area under the stress–strain curve up to fracture.',
      'Can a moderately strong, very ductile material have greater toughness than a very strong, brittle material — or vice versa?',
      'Because toughness depends on the product/integral of stress and strain, no single “always” combination of high/low strength and ductility holds universally.'
    ],
    exp: 'Toughness is the total energy absorbed per unit volume before fracture (area under the $\\sigma$–$\\varepsilon$ curve). While combining high strength and high ductility maximizes toughness, a material with greater toughness than another does not <em>always</em> have both high strength and high ductility. Thus <strong>it cannot be generalized as any of the above</strong>.'
  },
  {
    id: 'MT17-Q17',
    numberLabel: 'Q17',
    year: '17 Batch · July 2018',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q10–Q19 (Mechanical Properties)',
    layoutTag: 'Nonlinear Elasticity · Secant vs. Tangent Modulus',
    text: 'For rubber',
    opts: [
      'Tangent modulus is equal to Secant modulus at a given stress',
      'Tangent modulus is greater than Secant modulus at a given stress',
      'Tangent modulus is less than Secant modulus at a given stress',
      'Tangent modulus can be less or greater than Secant modulus at a given stress',
      'Tangent modulus or Secant modulus are not applicable'
    ],
    ans: 2,
    hints: [
      'Sketch the typical concave-down initial stress–strain curve of rubber (nonlinear elastic).',
      'The secant modulus is the slope of the line from the origin to a point (ε, σ), while the tangent modulus is the local slope dσ/dε.',
      'On a concave-down curve (decreasing slope with strain), the local tangent is flatter than the secant from the origin.'
    ],
    exp: 'On the standard concave-down stress–strain curve used in introductory materials courses for rubber, the slope decreases with increasing strain, so the local tangent slope ($d\\sigma/d\\varepsilon$) is smaller than the secant slope ($\\sigma/\\varepsilon$) from the origin. Hence <strong>tangent modulus is less than Secant modulus at a given stress</strong>.'
  },
  {
    id: 'MT17-Q18',
    numberLabel: 'Q18',
    year: '17 Batch · July 2018',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q10–Q19 (Mechanical Properties)',
    layoutTag: 'Flexural Strength · Three-Point Bending',
    text: 'A ceramic tile sample of thickness $x$, width $5x$ and length $10x$ is subjected to simple bending using a span of $80\\%$ of the length. If the force at fracture is $F$, find its flexural strength. $\\text{MOR} = \\frac{3PL}{2bd^2}$',
    opts: ['$3Fx^{-2}$', '$3Fx^2$', '$2.4Fx^2$', '$2.4Fx^{-2}$', '$Fx$'],
    ans: 3,
    hints: [
      'Identify each variable in MOR = 3PL / (2bd²): load P = F, width b = 5x, thickness d = x.',
      'The support span L is 80% of the length 10x, so L = 0.8 × 10x = 8x.',
      'Substitute into MOR = 3(F)(8x) / [2(5x)(x²)] and simplify the powers of x.'
    ],
    exp: 'Given $P = F$, $b = 5x$, $d = x$, and span $L = 0.80 \\times 10x = 8x$: $$\\text{MOR} = \\frac{3PL}{2bd^2} = \\frac{3 \\cdot F \\cdot 8x}{2 \\cdot 5x \\cdot x^2} = \\frac{24Fx}{10x^3} = \\mathbf{2.4Fx^{-2}}$$'
  },
  {
    id: 'MT17-Q19',
    numberLabel: 'Q19',
    year: '17 Batch · July 2018',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q10–Q19 (Mechanical Properties)',
    layoutTag: 'Plastic Deformation · Work Hardening',
    text: 'During tensile test of metals, after yielding, the gradient of the stress-strain curve continues to decrease up to the necking point. It is an indication that',
    opts: [
      'the material is becoming tougher',
      'the material is becoming weaker',
      'the material is being work hardened',
      'the elastic modulus of the materials is decreasing',
      'both (iii) and (iv) are correct'
    ],
    ans: 2,
    hints: [
      'Between yielding and the ultimate tensile strength (necking), stress still increases with plastic strain (positive slope), even though the slope decreases.',
      'An increasing stress required to continue plastic deformation means the metal is getting stronger.',
      'This phenomenon is strain hardening (work hardening).'
    ],
    exp: 'Between the yield point and the onset of necking (UTS), the stress continues to rise with plastic strain (positive but decreasing tangent slope). Because a higher stress is required to produce further plastic deformation, <strong>the material is being work hardened</strong>.'
  },

  // ============================================================================
  // QUESTIONS 20–29 · FUNCTIONAL PROPERTIES (NUCLEAR & RADIATION)
  // ============================================================================
  {
    id: 'MT17-Q20',
    numberLabel: 'Q20',
    year: '17 Batch · July 2018',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q20–Q29 (Nuclear & Radiation)',
    layoutTag: 'Radiation Shielding · Attenuation',
    text: 'The linear absorption coefficient of concrete is $0.0275\\text{/cm}$. What thickness of concrete will bring down the intensity of a radiation by $75\\%$ of the incidence level?',
    opts: ['10cm', '25cm', '27.5cm', '50cm', '275cm'],
    ans: 3,
    hints: [
      'Bringing the intensity down BY 75% leaves 25% of the incident intensity: I / I_0 = 0.25.',
      'Apply the exponential attenuation law I = I_0 exp(−μx) with μ = 0.0275 cm⁻¹.',
      'Solve x = ln(4) / 0.0275 ≈ 1.3863 / 0.0275.'
    ],
    exp: 'Reducing intensity by $75\\%$ leaves $I/I_0 = 0.25$. Using $I = I_0 e^{-\\mu x}$: $$0.25 = e^{-0.0275x} \\implies x = \\frac{\\ln 4}{0.0275} = \\frac{1.3863}{0.0275} \\approx 50.4\\text{ cm} \\approx \\mathbf{50\\text{ cm}}$$'
  },
  {
    id: 'MT17-Q21',
    numberLabel: 'Q21',
    year: '17 Batch · July 2018',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q20–Q29 (Nuclear & Radiation)',
    layoutTag: 'Radioactive Decay · Decay Constant',
    text: 'What is the decay constant of a radioisotope of half-life 2 years?',
    opts: ['0.15/year', '0.35/year', '0.30/year', '0.7/year', '2/year'],
    ans: 1,
    hints: [
      'Recall the relation between half-life t_{1/2} and decay constant λ.',
      'λ = ln(2) / t_{1/2} ≈ 0.693 / t_{1/2}.',
      'Divide 0.693 by 2 years.'
    ],
    exp: 'The decay constant is related to the half-life by: $$\\lambda = \\frac{\\ln 2}{t_{1/2}} = \\frac{0.6931}{2\\text{ year}} \\approx 0.3466\\text{/year} \\approx \\mathbf{0.35\\text{/year}}$$'
  },
  {
    id: 'MT17-Q22',
    numberLabel: 'Q22',
    year: '17 Batch · July 2018',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q20–Q29 (Nuclear & Radiation)',
    layoutTag: 'Radiation Types · Electromagnetic',
    text: 'Which of the following is/are electromagnetic radiation/s?',
    opts: ['$\\alpha$ radiation', '$\\beta$ radiation', '$\\gamma$ radiation', 'ultrasound', 'both (iii) and (iv)'],
    ans: 2,
    hints: [
      'Distinguish between particulate radiation, mechanical waves, and electromagnetic waves.',
      'Alpha and beta rays are charged particles; ultrasound is a mechanical sound wave.',
      'Gamma rays are high-energy photons (electromagnetic radiation).'
    ],
    exp: '$\\alpha$ (helium nuclei) and $\\beta$ (electrons/positrons) are particulate radiations, and ultrasound is a mechanical acoustic wave. Only <strong>$\\gamma$ radiation</strong> is electromagnetic radiation.'
  },
  {
    id: 'MT17-Q23',
    numberLabel: 'Q23',
    year: '17 Batch · July 2018',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q20–Q29 (Nuclear & Radiation)',
    layoutTag: 'Nuclear Decay · Beta-Minus',
    text: '$^{42}_{20}\\text{Ca}$ nuclide (isotope) is formed by $\\beta^-$ decay. Which unstable nuclide would have undergone this decay?',
    opts: ['$^{41}_{19}\\text{K}$', '$^{41}_{21}\\text{Sc}$', '$^{42}_{19}\\text{K}$', '$^{42}_{21}\\text{Sc}$', '$^{42}_{20}\\text{Ca}$'],
    ans: 2,
    hints: [
      'In β⁻ decay, a neutron converts into a proton and emits an electron (⁰₋₁e).',
      'Therefore, the mass number A stays unchanged while the atomic number Z increases by 1.',
      'To form ⁴²₂₀Ca, the parent nuclide must have A = 42 and Z = 20 − 1 = 19 (potassium, K).'
    ],
    exp: 'Balancing mass number and atomic number in $\\beta^-$ decay: $$^{42}_{19}\\text{K} \\longrightarrow {}^{42}_{20}\\text{Ca} + {}^{0}_{-1}\\beta^-$$ The parent nuclide is <strong>$^{42}_{19}\\text{K}$</strong>.'
  },
  {
    id: 'MT17-Q24',
    numberLabel: 'Q24',
    year: '17 Batch · July 2018',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q20–Q29 (Nuclear & Radiation)',
    layoutTag: 'Radioactivity · Becquerel Unit',
    text: 'Activity of a radioactive isotope is $1\\text{ MBq}$. This implies that the isotope undergoes',
    opts: [
      '1 disintegration/s',
      '1,000 disintegrations/s',
      '100,000 disintegrations/s',
      '1,000,000 disintegrations/s',
      '10,000,000 disintegrations/s'
    ],
    ans: 3,
    hints: [
      '1 Becquerel (Bq) is defined as 1 nuclear disintegration per second.',
      'The SI prefix Mega (M) means 10⁶.',
      'Multiply 10⁶ by 1 disintegration/s.'
    ],
    exp: 'Since $1\\text{ Bq} = 1\\text{ disintegration/s}$ and $1\\text{ MBq} = 10^6\\text{ Bq}$, an activity of $1\\text{ MBq}$ corresponds to <strong>$1{,}000{,}000$ disintegrations/s</strong>.'
  },
  {
    id: 'MT17-Q25',
    numberLabel: 'Q25',
    year: '17 Batch · July 2018',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q20–Q29 (Nuclear & Radiation)',
    layoutTag: 'Nuclear Reaction · Conservation',
    text: 'Bombardment of beryllium-9 with deuterium produces boron-10 with the emission of a single type of radiation. What could be this radiation? Atomic numbers of Be and B are 4 and 5 respectively.',
    opts: ['$\\alpha$ radiation', '$\\beta^-$ radiation', '$\\gamma$ radiation', 'protons', 'neutrons'],
    ans: 4,
    hints: [
      'Write the reaction: ⁹₄Be + ²₁H → ¹⁰₅B + X.',
      'Conserve mass number A: 9 + 2 = 10 + A_X ⇒ A_X = 1.',
      'Conserve atomic number Z: 4 + 1 = 5 + Z_X ⇒ Z_X = 0, which is a neutron (¹₀n).'
    ],
    exp: 'Balancing mass and charge in the nuclear reaction: $$^{9}_{4}\\text{Be} + {}^{2}_{1}\\text{H} \\longrightarrow {}^{10}_{5}\\text{B} + {}^{1}_{0}\\text{n}$$ Since $A = 1$ and $Z = 0$, the emitted particles are <strong>neutrons</strong>.'
  },
  {
    id: 'MT17-Q26',
    numberLabel: 'Q26',
    year: '17 Batch · July 2018',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q20–Q29 (Nuclear & Radiation)',
    layoutTag: 'Nuclear Fission · Mass-Energy',
    text: 'When a U-235 (atomic mass $235.1\\text{ u}$) nucleus is bombarded with a single neutron (atomic mass $1.009\\text{ u}$) is split into La-148 (atomic mass $148.0\\text{ u}$) and Br-85 (atomic mass $84.9\\text{ u}$) with the production of three fresh neutrons. Calculate the energy released during this reaction. Speed of light in vacuum is $3 \\times 10^8\\text{ m/s}$ and Avogadro’s number is $6.023 \\times 10^{23}$.',
    opts: [
      '$2.7 \\times 10^{-8}\\text{ J}$',
      '$2.7 \\times 10^{-11}\\text{ J}$',
      '$2.7 \\times 10^8\\text{ J}$',
      '$2.7 \\times 10^{11}\\text{ J}$',
      '$2.7 \\times 10^{-23}\\text{ J}$'
    ],
    ans: 1,
    hints: [
      'Find the mass defect Δm = (235.1 + 1.009) − (148.0 + 84.9 + 3 × 1.009) u.',
      'Convert Δm = 0.182 u to kilograms using 1 u = 10⁻³ / (6.023 × 10²³) kg.',
      'Compute E = Δm c² with c = 3 × 10⁸ m/s.'
    ],
    exp: 'The mass defect is $\\Delta m = (235.1 + 1.009) - (148.0 + 84.9 + 3 \\times 1.009) = 0.182\\text{ u}$. Converting to kg and applying $E = \\Delta m c^2$: $$E = \\frac{0.182 \\times 10^{-3}}{6.023 \\times 10^{23}} \\times (3 \\times 10^8)^2 = 2.72 \\times 10^{-11}\\text{ J} \\approx \\mathbf{2.7 \\times 10^{-11}\\text{ J}}$$ (Note: The typed summary in <em>Answers.pdf</em> p. 1 misprints option 1, whereas its own worked solution on p. 11 confirms $2.72 \\times 10^{-11}\\text{ J}$, option <strong>ii</strong>.)'
  },
  {
    id: 'MT17-Q27',
    numberLabel: 'Q27',
    year: '17 Batch · July 2018',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q20–Q29 (Nuclear & Radiation)',
    layoutTag: 'Nuclear Reactor · Moderators',
    text: 'The material/s that is/are not suitable to be used as the moderator in a nuclear reactor:',
    opts: ['water', 'hydrogen', 'heavy water', 'concrete', 'both (iii) and (iv)'],
    ans: 3,
    hints: [
      'A nuclear moderator slows down fast neutrons via elastic collisions with light nuclei (low atomic mass) without absorbing them strongly.',
      'Light water (H₂O), hydrogen, and heavy water (D₂O) are all classic moderator materials.',
      'Concrete is used for biological radiation shielding, not as a reactor moderator.'
    ],
    exp: 'Moderators require light nuclei (such as hydrogen in water or deuterium in heavy water) to slow fast neutrons efficiently with low neutron absorption. <strong>Concrete</strong> is used for radiation shielding rather than moderation.'
  },
  {
    id: 'MT17-Q28',
    numberLabel: 'Q28',
    year: '17 Batch · July 2018',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q20–Q29 (Nuclear & Radiation)',
    layoutTag: 'Radioactive Decay · Alpha Emission',
    text: 'Po-210 has a half-life of 140 days. It emits an alpha particle to become Pb-206. How many alpha particles could have been emitted by $1\\text{ g}$ of Po-210 in 70 days?',
    opts: [
      '$7.25 \\times 10^{20}$',
      '$1.45 \\times 10^{20}$',
      '$1.45 \\times 10^{21}$',
      '$2.90 \\times 10^{21}$',
      '$6.023 \\times 10^{23}$'
    ],
    ans: 0,
    hints: [
      'Find the initial number of Po-210 atoms in 1 g: N_0 = (1 / 210) × 6.023 × 10²³ ≈ 2.87 × 10²¹.',
      'After t = 70 days = 0.5 t_{1/2}, the decayed fraction is 1 − (1/2)^(1/2) = 1 − 0.7071 = 0.2929.',
      'Exact exponential decay gives 8.40 × 10²⁰ (not printed); the closest printed option is 7.25 × 10²⁰ (from the linear ¼ N_0 approximation).'
    ],
    exp: 'The initial number of $^{210}\\text{Po}$ atoms is $N_0 = \\frac{1}{210} \\times 6.023 \\times 10^{23} = 2.868 \\times 10^{21}$. Over $t = 70\\text{ days} = \\frac{1}{2} t_{1/2}$, exact exponential decay gives: $$N_{\\alpha} = N_0\\left(1 - 2^{-1/2}\\right) = 2.868 \\times 10^{21} \\times 0.2929 = 8.40 \\times 10^{20}$$ Because the exact value is missing from the printed choices (the exam setter used the linear approximation $\\frac{1}{4} \\times 2.90 \\times 10^{21} = \\mathbf{7.25 \\times 10^{20}}$), <em>Answers.pdf</em> marks Q28 with <code>*</code>. Option <strong>i ($7.25 \\times 10^{20}$)</strong> is the closest printed choice.'
  },
  {
    id: 'MT17-Q29',
    numberLabel: 'Q29',
    year: '17 Batch · July 2018',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q20–Q29 (Nuclear & Radiation)',
    layoutTag: 'Nuclear Fusion · Applications',
    text: 'Which of the following employ/s nuclear fusion reactions?',
    opts: ['Solar energy', 'Nuclear reactor', 'Hydrogen bomb', 'All the above', 'Only (i) and (iii)'],
    ans: 4,
    hints: [
      'Identify whether each system relies on nuclear fission (splitting heavy nuclei) or nuclear fusion (combining light nuclei).',
      'Commercial nuclear power reactors use controlled fission of U-235 or Pu-239.',
      'The Sun (solar energy) and thermonuclear (hydrogen) bombs both employ nuclear fusion.'
    ],
    exp: 'Solar energy is powered by hydrogen fusion in the Sun, and a hydrogen bomb uses thermonuclear fusion, whereas conventional nuclear reactors use nuclear fission. Therefore, <strong>Only (i) and (iii)</strong> employ nuclear fusion reactions.'
  },

  // ============================================================================
  // QUESTIONS 30–36 · DEGRADATION (CORROSION & PROTECTION)
  // ============================================================================
  {
    id: 'MT17-Q30',
    numberLabel: 'Q30',
    year: '17 Batch · July 2018',
    unit: 'Degradation',
    section: 'Multiple Choice · Q30–Q36 (Corrosion & Protection)',
    layoutTag: 'Galvanic Corrosion · Standard Potential',
    text: 'Standard electrode potentials (SEP) of two metals A and B are $-0.60\\text{ V}$ and $+0.60\\text{ V}$ respectively. Which metal/s is/are likely to corrode if they are electrically connected in domestic water environment?',
    opts: ['A', 'B', 'Both A & B', 'Neither A nor B', 'either A or B'],
    ans: 0,
    hints: [
      'When two dissimilar metals are electrically coupled in an electrolyte, they form a galvanic cell.',
      'The metal with the more negative (lower) standard electrode potential acts as the anode.',
      'Oxidation (corrosion) occurs at the anode: compare −0.60 V (A) vs. +0.60 V (B).'
    ],
    exp: 'In a galvanic couple, the metal with the more negative standard electrode potential becomes the anode and undergoes oxidation (corrosion). Since $E^\\circ_A = -0.60\\text{ V} < E^\\circ_B = +0.60\\text{ V}$, metal <strong>A</strong> is likely to corrode.'
  },
  {
    id: 'MT17-Q31',
    numberLabel: 'Q31',
    year: '17 Batch · July 2018',
    unit: 'Degradation',
    section: 'Multiple Choice · Q30–Q36 (Corrosion & Protection)',
    layoutTag: 'Galvanic Cell · Cell Potential',
    text: 'What will be cell potential of the corrosion cell in Question 30?',
    opts: ['0', '$0.30\\text{ V}$', '$-0.30\\text{ V}$', '$-1.20\\text{ V}$', '$1.20\\text{ V}$'],
    ans: 4,
    hints: [
      'Use the standard cell potential formula E_cell = E_cathode − E_anode.',
      'From Question 30, B (+0.60 V) is the cathode and A (−0.60 V) is the anode.',
      'Compute (+0.60 V) − (−0.60 V).'
    ],
    exp: 'For a spontaneous corrosion cell, $E_{\\text{cell}} = E_{\\text{cathode}} - E_{\\text{anode}} = (+0.60\\text{ V}) - (-0.60\\text{ V}) = \\mathbf{1.20\\text{ V}}$.'
  },
  {
    id: 'MT17-Q32',
    numberLabel: 'Q32',
    year: '17 Batch · July 2018',
    unit: 'Degradation',
    section: 'Multiple Choice · Q30–Q36 (Corrosion & Protection)',
    layoutTag: 'Cathodic Protection · Sacrificial Anode',
    text: 'Insertion of magnesium sheets into the domestic water boilers to prevent the formation of rust. Corrosion prevention method used here is',
    opts: [
      'Impressed current cathodic protection',
      'Consumable anode cathodic protection',
      'Non-consumable anode cathodic protection',
      'Anodic protection',
      'Surface coating'
    ],
    ans: 1,
    hints: [
      'Magnesium has a much more negative electrode potential than steel/iron.',
      'Because no external DC power supply is used, Mg corrodes preferentially to protect the steel boiler.',
      'This sacrificial-anode method is also called consumable anode cathodic protection.'
    ],
    exp: 'Magnesium is more anodic than steel, so it oxidizes sacrificially and forces the steel boiler to act as the cathode without an external power source. This is <strong>consumable anode cathodic protection</strong> (sacrificial anode protection).'
  },
  {
    id: 'MT17-Q33',
    numberLabel: 'Q33',
    year: '17 Batch · July 2018',
    unit: 'Degradation',
    section: 'Multiple Choice · Q30–Q36 (Corrosion & Protection)',
    layoutTag: 'ICCP · Inert Anode',
    diagram: 'mt17-fig1',
    diagramLabel: 'Figure 1 · ICCP Rectifier Circuit',
    diagramAlt:
      'Impressed current cathodic protection (ICCP) circuit showing an ICCP rectifier connected to a protected structure (cathode) and an anode immersed in water or soil.',
    text: 'In Figure 1, most suitable material/s for the anode is',
    opts: ['Magnesium', 'Plutonium', 'Graphite', 'Perspex', 'Both ii and iii'],
    ans: 2,
    hints: [
      'Figure 1 shows an Impressed Current Cathodic Protection (ICCP) system driven by an external DC rectifier.',
      'ICCP anodes should be electrically conductive and chemically inert (non-consumable), such as graphite, platinum, or mixed metal oxides.',
      'Perspex is an insulator, magnesium is a sacrificial anode, and plutonium is a radioactive actinide.'
    ],
    exp: 'In an ICCP system, the anode must be electrically conductive and corrosion-resistant (inert/non-consumable). <strong>Graphite</strong> is a standard ICCP anode material (note: platinum, not plutonium, is also used; Perspex is an insulator).'
  },
  {
    id: 'MT17-Q34',
    numberLabel: 'Q34',
    year: '17 Batch · July 2018',
    unit: 'Degradation',
    section: 'Multiple Choice · Q30–Q36 (Corrosion & Protection)',
    layoutTag: 'Crevice Corrosion · Mechanism',
    text: 'Presence of $\\text{Cl}^-$ ions drastically increases the rate of crevice corrosion. The mechanism by which this occurs is known as',
    opts: ['automatic', 'automotive', 'autocratic', 'autocatalytic', 'autoprotective'],
    ans: 3,
    hints: [
      'Inside a crevice, metal dissolution produces M⁺ ions, drawing Cl⁻ ions in to maintain electroneutrality.',
      'Hydrolysis of metal chlorides generates H⁺ ions (lowering pH), which further accelerates metal dissolution.',
      'A self-accelerating corrosion process is called autocatalytic.'
    ],
    exp: 'Migration of $\\text{Cl}^-$ ions into an oxygen-depleted crevice and subsequent hydrolysis of metal chlorides lower the local pH, which accelerates further dissolution in a self-sustaining cycle known as an <strong>autocatalytic</strong> mechanism.'
  },
  {
    id: 'MT17-Q35',
    numberLabel: 'Q35',
    year: '17 Batch · July 2018',
    unit: 'Degradation',
    section: 'Multiple Choice · Q30–Q36 (Corrosion & Protection)',
    layoutTag: 'Metallic Coatings · Tin-Coated Steel',
    text: 'The base metal of a Sn-coated steel sheet of $2\\text{ m}$ long and $1\\text{ m}$ wide got exposed to the environment due to a scratch formed on the surface. What will be the consequence of this?',
    opts: [
      'Corrosion of the base metal will start from the scratched region',
      'Corrosion of the coating metal will expose the whole base metal in few hours’ time',
      'Both the base metal and the coating metal will undergo uniform corrosion',
      'Base metal will still be protected from corrosion by the coating metal',
      'The consequence depends on the thickness of the sheet'
    ],
    ans: 0,
    hints: [
      'Compare the standard electrode potentials of tin (Sn, −0.14 V) and iron/steel (Fe, −0.44 V).',
      'Tin is more noble (cathodic) than steel, unlike zinc in galvanized steel.',
      'Once the tin coating is scratched, the exposed steel becomes a small anode coupled to a large tin cathode and corrodes rapidly.'
    ],
    exp: 'Tin ($E^\\circ = -0.14\\text{ V}$) is more noble than iron ($E^\\circ = -0.44\\text{ V}$). When the Sn coating is scratched, the exposed steel acts as a small anode connected to a large cathodic tin surface, so <strong>corrosion of the base metal will start from the scratched region</strong>.'
  },
  {
    id: 'MT17-Q36',
    numberLabel: 'Q36',
    year: '17 Batch · July 2018',
    unit: 'Degradation',
    section: 'Multiple Choice · Q30–Q36 (Corrosion & Protection)',
    layoutTag: 'Passivation · Iron Oxides',
    text: 'Aluminum is naturally protected against atmospheric corrosion by its passive $\\text{Al}_2\\text{O}_3$ layer. Similarly, which oxide in nature gives corrosion protection to steel?',
    opts: ['$\\text{FeO}$', '$\\text{Fe}_2\\text{O}_3$', '$\\text{Fe}_3\\text{O}_4$', 'All the above give protection', 'None of the above'],
    ans: 4,
    hints: [
      'For an oxide film to passivate a metal, it must be dense, continuous, adherent, and non-porous (Pilling–Bedworth ratio close to 1–2).',
      'Ordinary rust (iron oxides formed on plain carbon steel in atmosphere) is porous and flaky, allowing oxygen and moisture to keep reaching the steel.',
      'Does plain steel form a naturally protective atmospheric oxide layer like Al₂O₃ or Cr₂O₃?'
    ],
    exp: 'Unlike $\\text{Al}_2\\text{O}_3$ on aluminum or $\\text{Cr}_2\\text{O}_3$ on stainless steel, iron oxides formed naturally on plain steel are porous and non-adherent, offering no effective atmospheric passivation. Therefore, <strong>None of the above</strong>.'
  },

  // ============================================================================
  // QUESTIONS 37–52 · CRYSTAL STRUCTURE
  // ============================================================================
  {
    id: 'MT17-Q37',
    numberLabel: 'Q37',
    year: '17 Batch · July 2018',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q37–Q52 (Crystal Structure)',
    layoutTag: 'Cubic Lattices · FCC vs. BCC',
    text: 'An FCC lattice and a BCC lattice have the same lattice constant. Which of the following quantity will also be the same for these two lattices?',
    opts: [
      'Atomic radius',
      'Atomic packing factor',
      'Number of atoms per unit cell',
      'Volume of a single unit cell',
      'None of the above'
    ],
    ans: 3,
    hints: [
      'Compare FCC and BCC when both have the same cube edge length a.',
      'FCC has 4 atoms/cell, APF = 0.74, R = a√2/4; BCC has 2 atoms/cell, APF = 0.68, R = a√3/4.',
      'What is the volume of any cubic unit cell with lattice constant a?'
    ],
    exp: 'For any cubic unit cell with lattice constant $a$, the unit cell volume is $V = a^3$. Since both the FCC and BCC lattices have the same $a$, the <strong>volume of a single unit cell</strong> is identical (whereas atomic radius, APF, and atoms per cell differ).'
  },
  {
    id: 'MT17-Q38',
    numberLabel: 'Q38',
    year: '17 Batch · July 2018',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q37–Q52 (Crystal Structure)',
    layoutTag: 'BCC Unit Cell (1/4) · Coordination Number',
    sharedGroupId: 'mt17_fig2',
    sharedTitle: 'Questions 38–41 · Figure 2 BCC Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt17-fig2',
    diagramLabel: 'Figure 2 · Body-Centered Cubic (BCC) Unit Cell',
    diagramAlt: 'Body-centered cubic unit cell showing eight corner atoms and one atom in the middle.',
    text: 'Figure 2 shows a unit cell of a cubic lattice. The atom in the middle has 8 nearest neighbours (the atoms at the corner). How many nearest neighbours does a corner atom has?',
    opts: ['one', 'six', 'eight', 'ten', 'twelve'],
    ans: 2,
    hints: [
      'In a Bravais lattice (such as BCC), every lattice site is crystallographically equivalent.',
      'Each corner atom is shared by 8 adjacent unit cells.',
      'Each of those 8 surrounding unit cells has a body-centered atom at distance a√3/2 from the corner atom.'
    ],
    exp: 'In the BCC Bravais lattice, all atomic sites are equivalent. Each corner atom is shared by 8 adjacent unit cells and is surrounded by their 8 body-centered atoms at distance $\\frac{\\sqrt{3}}{2}a$, so its coordination number is <strong>eight</strong>.'
  },
  {
    id: 'MT17-Q39',
    numberLabel: 'Q39',
    year: '17 Batch · July 2018',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q37–Q52 (Crystal Structure)',
    layoutTag: 'BCC Unit Cell (2/4) · Atoms per Cell',
    sharedGroupId: 'mt17_fig2',
    sharedTitle: 'Questions 38–41 · Figure 2 BCC Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt17-fig2',
    diagramLabel: 'Figure 2 · Body-Centered Cubic (BCC) Unit Cell',
    diagramAlt: 'Body-centered cubic unit cell with eight corner atoms and one central atom.',
    text: 'The number of atoms per unit cell for the structure shown in Figure 2 is',
    opts: ['nine', 'eight', 'six', 'five', 'two'],
    ans: 4,
    hints: [
      'Count the fractional contribution of each corner atom (shared by 8 cells).',
      'Count the contribution of the body-centered atom (wholly inside 1 cell).',
      'Total = 8 × (1/8) + 1 = 2.'
    ],
    exp: 'A BCC unit cell contains 8 corner atoms (each contributing $\\frac{1}{8}$) plus 1 central atom (contributing $1$): $N = 8 \\times \\frac{1}{8} + 1 = \\mathbf{2}$ (<strong>two</strong>).'
  },
  {
    id: 'MT17-Q40',
    numberLabel: 'Q40',
    year: '17 Batch · July 2018',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q37–Q52 (Crystal Structure)',
    layoutTag: 'BCC Unit Cell (3/4) · APF',
    sharedGroupId: 'mt17_fig2',
    sharedTitle: 'Questions 38–41 · Figure 2 BCC Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt17-fig2',
    diagramLabel: 'Figure 2 · Body-Centered Cubic (BCC) Unit Cell',
    diagramAlt: 'Body-centered cubic unit cell.',
    text: 'What is the fraction of the volume occupied by the atoms in the structure shown in Figure 2?',
    opts: ['0.52', '0.26', '0.32', '0.68', '0.74'],
    ans: 3,
    hints: [
      'The fraction of volume occupied by atoms is the Atomic Packing Factor (APF).',
      'In BCC, atoms touch along the body diagonal: 4R = a√3, and there are 2 atoms per unit cell.',
      'APF = [2 × (4/3)πR³] / (4R/√3)³ = π√3 / 8 ≈ 0.68.'
    ],
    exp: 'For BCC, $a = \\frac{4R}{\\sqrt{3}}$ and $N = 2$, so: $$\\text{APF} = \\frac{2 \\times \\frac{4}{3}\\pi R^3}{\\left(\\frac{4R}{\\sqrt{3}}\\right)^3} = \\frac{\\pi\\sqrt{3}}{8} \\approx \\mathbf{0.68}$$'
  },
  {
    id: 'MT17-Q41',
    numberLabel: 'Q41',
    year: '17 Batch · July 2018',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q37–Q52 (Crystal Structure)',
    layoutTag: 'BCC Unit Cell (4/4) · Planar Density',
    sharedGroupId: 'mt17_fig2',
    sharedTitle: 'Questions 38–41 · Figure 2 BCC Unit Cell',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt17-fig2',
    diagramLabel: 'Figure 2 · Body-Centered Cubic (BCC) Unit Cell',
    diagramAlt: 'Body-centered cubic unit cell.',
    text: 'Find the number of atoms per square meter area of $(110)$ plane of the structure shown in Figure 2. Length of one side of the unit cell is $2\\text{ nm}$.',
    opts: [
      '$2.5 \\times 10^{26}$',
      '$5 \\times 10^{26}$',
      '$3.5 \\times 10^{26}$',
      '$1.8 \\times 10^{26}$',
      '$2 \\times 10^{26}$'
    ],
    ans: 2,
    hints: [
      'In a BCC unit cell, the (110) plane is a rectangle of width a√2 (face diagonal) and height a.',
      'The (110) rectangle contains 4 corner atoms (each ¼ inside) plus 1 body-centered atom = 2 atoms total.',
      'Compute PD = 2 / (√2 a²) with a = 2 × 10⁻⁹ m (note: the printed options contain a power-of-10 typo, 10²⁶ instead of 10¹⁷).'
    ],
    exp: 'In BCC, the $(110)$ plane has area $A = \\sqrt{2}\\,a^2$ and contains $4(\\tfrac{1}{4}) + 1 = 2$ atoms: $$\\text{PD}_{(110)} = \\frac{2}{\\sqrt{2}\\,(2 \\times 10^{-9}\\text{ m})^2} = 3.536 \\times 10^{17}\\text{ m}^{-2}$$ (Note: All printed options have a power-of-ten typo of $10^{26}$ instead of $10^{17}$; <em>Answers.pdf</em> records $3.5 \\times 10^{17}$. Option <strong>iii ($3.5 \\times 10^{26}$)</strong> carries the matching mantissa $3.5$.)'
  },
  {
    id: 'MT17-Q42',
    numberLabel: 'Q42',
    year: '17 Batch · July 2018',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q37–Q52 (Crystal Structure)',
    layoutTag: 'Close-Packed Cubic · Interatomic Distance',
    text: 'What is the shortest distance between two atoms of a <u>close packed cubic lattice</u> of lattice parameter ‘$a$’?',
    opts: ['$a$', '$a\\sqrt{2}$', '$a\\sqrt{3}$', '$a\\sqrt{2}/2$', '$a\\sqrt{3}/2$'],
    ans: 3,
    hints: [
      'The close-packed cubic lattice is Face-Centered Cubic (FCC).',
      'In FCC, nearest-neighbour atoms touch along the face diagonal of length a√2.',
      'The distance from a corner atom to the face-centered atom is half the face diagonal.'
    ],
    exp: 'A close-packed cubic lattice is FCC, where nearest-neighbour atoms lie along the face diagonal (length $a\\sqrt{2}$). The center-to-center distance between adjacent atoms is half the face diagonal: <strong>$a\\sqrt{2}/2$</strong>.'
  },
  {
    id: 'MT17-Q43',
    numberLabel: 'Q43',
    year: '17 Batch · July 2018',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q37–Q52 (Crystal Structure)',
    layoutTag: 'Crystallographic Directions (1/4)',
    sharedGroupId: 'mt17_fig3',
    sharedTitle: 'Questions 43–46 · Figure 3 Edge Points on a Cubic Unit Cell',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt17-fig3',
    diagramLabel: 'Figure 3 · Cubic Unit Cell with Five Edge Points (i)–(v)',
    diagramAlt: 'Cubic unit cell with X, Y, Z axes and five edge points (i) through (v) each located a/4 from the nearest corner.',
    text: 'In Figure 3, which point, when connected to the origin, will show the direction $[304]$?',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    ans: 1,
    hints: [
      'Divide [304] by 4 to find coordinates inside the unit cell: (3/4, 0, 1).',
      'A point at (3/4, 0, 1) lies on the top-left edge (y = 0, z = 1), at distance a/4 from the front-top-left corner (1, 0, 1).',
      'Read the label at (3/4, 0, 1) in Figure 3.'
    ],
    exp: 'Scaling $[304]$ to fit inside the unit cell gives the endpoint coordinates $\\left(\\frac{3}{4},\\, 0,\\, 1\\right)$, which is on the top edge along $X$ at distance $a/4$ from $(1,0,1)$ — point <strong>(ii)</strong>.'
  },
  {
    id: 'MT17-Q44',
    numberLabel: 'Q44',
    year: '17 Batch · July 2018',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q37–Q52 (Crystal Structure)',
    layoutTag: 'Crystallographic Directions (2/4)',
    sharedGroupId: 'mt17_fig3',
    sharedTitle: 'Questions 43–46 · Figure 3 Edge Points on a Cubic Unit Cell',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt17-fig3',
    diagramLabel: 'Figure 3 · Cubic Unit Cell with Five Edge Points (i)–(v)',
    diagramAlt: 'Cubic unit cell with five edge points (i) through (v) at distance a/4 from the nearest corner.',
    text: 'In Figure 3, which point, when connected to the origin, will show the direction $[443]$?',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    ans: 4,
    hints: [
      'Divide [443] by 4 to get unit-cell coordinates (1, 1, 3/4).',
      'The point (1, 1, 3/4) lies on the front-right vertical edge (x = 1, y = 1), at distance a/4 below the top corner (1, 1, 1).',
      'Identify that point on Figure 3.'
    ],
    exp: 'Dividing $[443]$ by $4$ gives $\\left(1,\\, 1,\\, \\frac{3}{4}\\right)$, located on the front-right vertical edge at distance $a/4$ below $(1,1,1)$ — point <strong>(v)</strong>.'
  },
  {
    id: 'MT17-Q45',
    numberLabel: 'Q45',
    year: '17 Batch · July 2018',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q37–Q52 (Crystal Structure)',
    layoutTag: 'Crystallographic Directions (3/4)',
    sharedGroupId: 'mt17_fig3',
    sharedTitle: 'Questions 43–46 · Figure 3 Edge Points on a Cubic Unit Cell',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt17-fig3',
    diagramLabel: 'Figure 3 · Cubic Unit Cell with Five Edge Points (i)–(v)',
    diagramAlt: 'Cubic unit cell with five edge points (i) through (v) at distance a/4 from the nearest corner.',
    text: 'In Figure 3, which point, when connected to point (ii), will show the direction $[010]$?',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    ans: 3,
    hints: [
      'Point (ii) has coordinates (3/4, 0, 1).',
      'Moving along [010] increases y while keeping x = 3/4 and z = 1 constant.',
      'The point at (3/4, 1, 1) on the top-right edge is point (iv).'
    ],
    exp: 'Starting at point (ii) $= \\left(\\frac{3}{4}, 0, 1\\right)$ and moving in the $[010]$ ($+y$) direction reaches $\\left(\\frac{3}{4}, 1, 1\\right)$, which is point <strong>(iv)</strong>.'
  },
  {
    id: 'MT17-Q46',
    numberLabel: 'Q46',
    year: '17 Batch · July 2018',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q37–Q52 (Crystal Structure)',
    layoutTag: 'Crystallographic Directions (4/4)',
    sharedGroupId: 'mt17_fig3',
    sharedTitle: 'Questions 43–46 · Figure 3 Edge Points on a Cubic Unit Cell',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt17-fig3',
    diagramLabel: 'Figure 3 · Cubic Unit Cell with Five Edge Points (i)–(v)',
    diagramAlt: 'Cubic unit cell with five edge points (i) through (v) at distance a/4 from the nearest corner.',
    text: 'In Figure 3, which point, when connected to (ii), will show the direction $[\\bar{1}\\,1\\,0]$?',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    ans: 2,
    hints: [
      'Point (ii) is at (3/4, 0, 1).',
      'A vector in the [1̄ 1 0] direction has Δx = −c, Δy = +c, Δz = 0 (equal negative x-change and positive y-change at z = 1).',
      'Taking c = 3/4 gives (0, 3/4, 1), which is point (iii).'
    ],
    exp: 'From point (ii) $= \\left(\\frac{3}{4}, 0, 1\\right)$ to point (iii) $= \\left(0, \\frac{3}{4}, 1\\right)$, the displacement vector is $\\left(-\\frac{3}{4}, \\frac{3}{4}, 0\\right)$, which reduces to $[\\bar{1}\\,1\\,0]$. Thus the point is <strong>(iii)</strong>.'
  },
  {
    id: 'MT17-Q47',
    numberLabel: 'Q47',
    year: '17 Batch · July 2018',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q37–Q52 (Crystal Structure)',
    layoutTag: 'Miller Indices (1/5) · Plane AEC',
    sharedGroupId: 'mt17_fig4',
    sharedTitle: 'Questions 47–51 · Figure 4 Labeled Cubic Unit Cell',
    sharedContext: SHARED_FIG4_CONTEXT,
    diagram: 'mt17-fig4',
    diagramLabel: 'Figure 4 · Cubic Unit Cell O–A–B–C–D–E–F–G',
    diagramAlt: 'Cubic unit cell with origin O and vertices A, B, C, D, E, F, G along X, Y, Z axes.',
    text: 'In Figure 4, what are the miller indices of plane AEC?',
    opts: [
      '$(1\\,1\\,1)$',
      '$(1\\,1\\,\\bar{1})$',
      '$(1\\,\\bar{1}\\,1)$',
      '$(\\bar{1}\\,1\\,1)$',
      '$(\\bar{1}\\,\\bar{1}\\,\\bar{1})$'
    ],
    ans: 0,
    hints: [
      'Identify the intercepts of plane AEC on the X, Y, and Z axes from origin O.',
      'A is at (1, 0, 0), C is at (0, 1, 0), and E is at (0, 0, 1).',
      'Take the reciprocals of (1, 1, 1).'
    ],
    exp: 'Plane $AEC$ intercepts the $X$, $Y$, and $Z$ axes at $1$, $1$, and $1$ respectively. Taking reciprocals gives Miller indices <strong>$(1\\,1\\,1)$</strong>.'
  },
  {
    id: 'MT17-Q48',
    numberLabel: 'Q48',
    year: '17 Batch · July 2018',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q37–Q52 (Crystal Structure)',
    layoutTag: 'Miller Indices (2/5) · Plane AGC',
    sharedGroupId: 'mt17_fig4',
    sharedTitle: 'Questions 47–51 · Figure 4 Labeled Cubic Unit Cell',
    sharedContext: SHARED_FIG4_CONTEXT,
    diagram: 'mt17-fig4',
    diagramLabel: 'Figure 4 · Cubic Unit Cell O–A–B–C–D–E–F–G',
    diagramAlt: 'Cubic unit cell with origin O and vertices A, B, C, D, E, F, G.',
    text: 'In Figure 4, what are the miller indices of plane AGC?',
    opts: [
      '$(1\\,1\\,1)$',
      '$(1\\,1\\,\\bar{1})$',
      '$(1\\,\\bar{1}\\,1)$',
      '$(\\bar{1}\\,1\\,1)$',
      '$(\\bar{1}\\,\\bar{1}\\,\\bar{1})$'
    ],
    ans: 1,
    hints: [
      'Write the coordinates of A = (1, 0, 0), C = (0, 1, 0), and G = (1, 1, 1).',
      'Check which plane equation hx + ky + lz = 1 is satisfied by all three points.',
      'With h = 1, k = 1, l = −1: A gives 1, C gives 1, and G gives 1 + 1 − 1 = 1.'
    ],
    exp: 'The vertices $A(1,0,0)$, $C(0,1,0)$, and $G(1,1,1)$ all satisfy $x + y - z = 1$, which intercepts the axes at $(1, 1, -1)$. Taking reciprocals gives <strong>$(1\\,1\\,\\bar{1})$</strong>.'
  },
  {
    id: 'MT17-Q49',
    numberLabel: 'Q49',
    year: '17 Batch · July 2018',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q37–Q52 (Crystal Structure)',
    layoutTag: 'Miller Indices (3/5) · Plane ABDE',
    sharedGroupId: 'mt17_fig4',
    sharedTitle: 'Questions 47–51 · Figure 4 Labeled Cubic Unit Cell',
    sharedContext: SHARED_FIG4_CONTEXT,
    diagram: 'mt17-fig4',
    diagramLabel: 'Figure 4 · Cubic Unit Cell O–A–B–C–D–E–F–G',
    diagramAlt: 'Cubic unit cell with origin O and vertices A, B, C, D, E, F, G.',
    text: 'In Figure 4, what are the miller indices of plane ABDE?',
    opts: [
      '$(1\\,0\\,1)$',
      '$(1\\,1\\,0)$',
      '$(1\\,\\bar{1}\\,0)$',
      '$(\\bar{1}\\,1\\,0)$',
      '$(\\bar{1}\\,0\\,1)$'
    ],
    ans: 0,
    hints: [
      'Locate A = (1, 0, 0), B = (1, 1, 0), D = (0, 1, 1), and E = (0, 0, 1).',
      'Notice the plane is parallel to the Y-axis (edge AB and edge ED both run along Y), so the Y-intercept is ∞.',
      'Its X-intercept is 1 (at A) and its Z-intercept is 1 (at E).'
    ],
    exp: 'Plane $ABDE$ intercepts the $X$-axis at $1$, is parallel to the $Y$-axis ($\\infty$), and intercepts the $Z$-axis at $1$. Taking reciprocals $(1/1, 1/\\infty, 1/1)$ gives <strong>$(1\\,0\\,1)$</strong>.'
  },
  {
    id: 'MT17-Q50',
    numberLabel: 'Q50',
    year: '17 Batch · July 2018',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q37–Q52 (Crystal Structure)',
    layoutTag: 'Close-Packed Direction (4/5) · BCC',
    sharedGroupId: 'mt17_fig4',
    sharedTitle: 'Questions 47–51 · Figure 4 Labeled Cubic Unit Cell',
    sharedContext: SHARED_FIG4_CONTEXT,
    diagram: 'mt17-fig4',
    diagramLabel: 'Figure 4 · Cubic Unit Cell O–A–B–C–D–E–F–G',
    diagramAlt: 'Cubic unit cell with origin O and vertices A, B, C, D, E, F, G.',
    text: 'If the structure shown in figure 4 is BCC, which of the following directions will be close packed?',
    opts: ['OA', 'BG', 'AC', 'BE', 'OD'],
    ans: 3,
    hints: [
      'In a BCC crystal, atoms touch along the body diagonals — the <111> family of directions.',
      'Check each segment: OA and BG are cube edges (<100>), AC and OD are face diagonals (<110>).',
      'B = (1, 1, 0) to E = (0, 0, 1) is a body diagonal [1̄ 1̄ 1].'
    ],
    exp: 'The close-packed directions in a BCC lattice are the body diagonals $\\langle 111\\rangle$. Among the choices, $B(1,1,0) \\to E(0,0,1)$ has direction $[\\bar{1}\\,\\bar{1}\\,1]$, so <strong>BE</strong> is close-packed.'
  },
  {
    id: 'MT17-Q51',
    numberLabel: 'Q51',
    year: '17 Batch · July 2018',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q37–Q52 (Crystal Structure)',
    layoutTag: 'Close-Packed Plane (5/5) · FCC',
    sharedGroupId: 'mt17_fig4',
    sharedTitle: 'Questions 47–51 · Figure 4 Labeled Cubic Unit Cell',
    sharedContext: SHARED_FIG4_CONTEXT,
    diagram: 'mt17-fig4',
    diagramLabel: 'Figure 4 · Cubic Unit Cell O–A–B–C–D–E–F–G',
    diagramAlt: 'Cubic unit cell with origin O and vertices A, B, C, D, E, F, G.',
    text: 'If the structure shown in figure 4 is FCC, which of the following planes will be close packed?',
    opts: ['AFE', 'EOB', 'EDB', 'OBD', 'None of the above'],
    ans: 3,
    hints: [
      'In an FCC crystal, the close-packed planes belong to the {111} family (equilateral triangles formed by three face diagonals).',
      'Check the triangles: AFE is a cube face (010), EOB and EDB are {110} diagonal planes.',
      'O(0,0,0), B(1,1,0), and D(0,1,1) are connected by three face diagonals OB, BD, and OD — a {111} plane!'
    ],
    exp: 'In FCC, close-packed planes are the $\\{111\\}$ family. Vertices $O(0,0,0)$, $B(1,1,0)$, and $D(0,1,1)$ satisfy $x - y + z = 0$, which is a $(1\\,\\bar{1}\\,1)$ plane. Therefore, <strong>OBD</strong> is a close-packed plane.'
  },
  {
    id: 'MT17-Q52',
    numberLabel: 'Q52',
    year: '17 Batch · July 2018',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q37–Q52 (Crystal Structure)',
    layoutTag: 'Interstitial Sites · FCC Octahedral',
    text: 'How many octahedral interstices are there in an FCC unit cell?',
    opts: ['3', '4', '6', '12', '13'],
    ans: 1,
    hints: [
      'In an FCC unit cell, octahedral voids are located at the body center and at the midpoint of every cube edge.',
      'There is 1 body-centered site (wholly inside) and 12 edge-centered sites (each shared by 4 unit cells).',
      'Total octahedral sites = 1 + 12 × (1/4).'
    ],
    exp: 'An FCC unit cell has 1 octahedral interstice at the body center and 12 at the midpoints of the cube edges (each shared by 4 adjacent cells): $$N_{\\text{oct}} = 1 + 12 \\times \\frac{1}{4} = \\mathbf{4}$$'
  },

  // ============================================================================
  // QUESTIONS 53–60 · NANOTECHNOLOGY
  // ============================================================================
  {
    id: 'MT17-Q53',
    numberLabel: 'Q53',
    year: '17 Batch · July 2018',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q53–Q60 (Nanotechnology)',
    layoutTag: 'Fullerenes · Buckyball Size',
    text: 'The diameter of a Bucky ball ($\\text{C}_{60}$) is approximately',
    opts: ['$0.001\\text{ mm}$', '$100\\text{ nm}$', '$1.0\\text{ m}$', '$10^{-9}\\text{ m}$', '$10^{-8}\\text{ cm}$'],
    ans: 3,
    hints: [
      'A C₆₀ buckminsterfullerene molecule has a cage diameter of ~0.7 nm (van der Waals diameter ~1.0 nm).',
      'Convert 1 nm into meters.',
      '1 nm = 10⁻⁹ m.'
    ],
    exp: 'The diameter of a $\\text{C}_{60}$ buckyball is approximately $0.7\\text{–}1.0\\text{ nm}$, which is on the order of <strong>$10^{-9}\\text{ m}$</strong>.'
  },
  {
    id: 'MT17-Q54',
    numberLabel: 'Q54',
    year: '17 Batch · July 2018',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q53–Q60 (Nanotechnology)',
    layoutTag: 'Carbon Nanotubes · Solar Panels',
    text: 'Carbon nanotubes have the potential to increase the efficiency of solar panels due to their:',
    opts: [
      'high tensile strength',
      'lightness and flexibility',
      'efficient heat and electrical conductivity',
      'hardness',
      'None of the above is true'
    ],
    ans: 2,
    hints: [
      'Solar panel efficiency depends on how effectively photogenerated charge carriers are collected and transported (and excess heat dissipated).',
      'Mechanical properties like hardness or tensile strength do not directly increase photovoltaic conversion efficiency.',
      'CNTs provide rapid charge transport and thermal management.'
    ],
    exp: 'Carbon nanotubes improve charge separation/transport and thermal dissipation in photovoltaic cells due to their <strong>efficient heat and electrical conductivity</strong>.'
  },
  {
    id: 'MT17-Q55',
    numberLabel: 'Q55',
    year: '17 Batch · July 2018',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q53–Q60 (Nanotechnology)',
    layoutTag: 'Nanotechnology · Core Concepts',
    text: 'Which of the following does/do not apply to nanotechnology?\nA – Top-down approach is not used in this technology.\nB – Newtonian mechanics can describe it.\nC – It involves rearrangement of atoms.',
    opts: ['A and B', 'A and C', 'B and C', 'A only', 'B only'],
    ans: 0,
    hints: [
      'Check A: Both top-down (e.g., lithography, ball milling) and bottom-up approaches ARE used in nanotechnology, so A is false.',
      'Check B: At the nanoscale, quantum mechanics (not classical Newtonian mechanics) governs behavior, so B is false.',
      'Check C: Nanotechnology does involve atomic/molecular rearrangement, so C applies.'
    ],
    exp: 'Statement <strong>A</strong> is false because both top-down and bottom-up fabrication are used in nanotechnology; statement <strong>B</strong> is false because quantum mechanics (not Newtonian mechanics) is required at the nanoscale; statement C is true. Therefore, <strong>A and B</strong> do not apply.'
  },
  {
    id: 'MT17-Q56',
    numberLabel: 'Q56',
    year: '17 Batch · July 2018',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q53–Q60 (Nanotechnology)',
    layoutTag: 'Carbon Nanotubes · Chiral Diameter',
    text: 'If the diameter of a single wall carbon nanotube is $5r/(\\pi\\sqrt{21})$ (where $r$ is the C-C bond distance) the nanotube could be',
    opts: ['(10,5)', '(5,5)', '(10,10)', '(15,10)', '(15,5)'],
    ans: 0,
    hints: [
      'The SWCNT diameter formula is d = (√3 / π) r √(n² + m² + nm).',
      'Evaluate √(3(n² + m² + nm)) for (10, 5): 10² + 5² + 50 = 175 = 25 × 7, giving 5√21.',
      'The printed question has a typo placing √21 in the denominator instead of the numerator (5r√21 / π), which corresponds to (10, 5).'
    ],
    exp: 'For an $(n,m)$ SWCNT with C–C bond length $r$, the diameter is $d = \\frac{r\\sqrt{3}}{\\pi}\\sqrt{n^2 + m^2 + nm}$. For <strong>$(10,5)$</strong>: $$d = \\frac{r\\sqrt{3}}{\\pi}\\sqrt{10^2 + 5^2 + 50} = \\frac{r\\sqrt{3}}{\\pi}\\sqrt{175} = \\frac{5r\\sqrt{21}}{\\pi}$$ (Note: The printed paper misplaces $\\sqrt{21}$ in the denominator as $5r/(\\pi\\sqrt{21})$; <em>Answers.pdf</em> marks Q56 with <code>*</code> and identifies the intended corrected answer as <strong>(10,5)</strong>.)'
  },
  {
    id: 'MT17-Q57',
    numberLabel: 'Q57',
    year: '17 Batch · July 2018',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q53–Q60 (Nanotechnology)',
    layoutTag: 'Carbon Nanotubes · Armchair Diameter',
    text: 'Diameter ($d$) of an armchair type single wall carbon nanotube is given by ($r_{\\text{C-C}}$ is the carbon-carbon bond length and $n$ is a positive integer)',
    opts: [
      '$d = r_{\\text{C-C}} \\frac{\\sqrt{3}}{\\pi} n$',
      '$d = r_{\\text{C-C}} \\frac{\\sqrt{3}}{\\pi} 2n$',
      '$d = \\frac{\\sqrt{3}}{\\pi r_{\\text{C-C}}} n$',
      '$d = n\\,r_{\\text{C-C}}$',
      'none of the above'
    ],
    ans: 4,
    hints: [
      'An armchair carbon nanotube has chiral indices (n, n).',
      'Substitute m = n into d = (r_{C-C} √3 / π) √(n² + m² + nm).',
      'You get d = (r_{C-C} √3 / π)(n√3) = 3 r_{C-C} n / π, which is not among options (i)–(iv).'
    ],
    exp: 'For an armchair $(n,n)$ SWCNT: $$d = \\frac{r_{\\text{C-C}}\\sqrt{3}}{\\pi}\\sqrt{n^2 + n^2 + n^2} = \\frac{r_{\\text{C-C}}\\sqrt{3}}{\\pi}(n\\sqrt{3}) = \\frac{3\\,r_{\\text{C-C}}\\,n}{\\pi}$$ Since this formula is not listed in (i)–(iv), the correct choice is <strong>none of the above</strong>.'
  },
  {
    id: 'MT17-Q58',
    numberLabel: 'Q58',
    year: '17 Batch · July 2018',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q53–Q60 (Nanotechnology)',
    layoutTag: 'Nanoparticles · Surface Atom Fraction',
    text: 'The ratio of the number of surface atoms ($n_{\\text{sur}}$) to the number of total atoms ($n_{\\text{tot}}$) in a spherical nanoparticle of radius $r$ is given by (where $\\delta$ is the inter-planar spacing)',
    opts: [
      '$\\frac{n_{\\text{sur}}}{n_{\\text{tot}}} = \\frac{r^3}{(r - \\delta)^3}$',
      '$\\frac{n_{\\text{sur}}}{n_{\\text{tot}}} = \\frac{r^3}{r^3 - (r - \\delta)^3}$',
      '$\\frac{n_{\\text{sur}}}{n_{\\text{tot}}} = \\frac{r^3}{r^3 + (r - \\delta)^3}$',
      '$\\frac{n_{\\text{sur}}}{n_{\\text{tot}}} = \\frac{r^3 + (r - \\delta)^3}{r^3}$',
      'None of the above'
    ],
    ans: 4,
    hints: [
      'The surface atoms occupy a spherical shell of outer radius r and inner radius (r − δ).',
      'The shell volume is (4/3)π[r³ − (r − δ)³] and the total nanoparticle volume is (4/3)πr³.',
      'Therefore n_sur / n_tot = [r³ − (r − δ)³] / r³. Check whether any of (i)–(iv) matches this.'
    ],
    exp: 'Assuming uniform atomic density, the surface shell of thickness $\\delta$ has volume $\\frac{4}{3}\\pi[r^3 - (r - \\delta)^3]$, so: $$\\frac{n_{\\text{sur}}}{n_{\\text{tot}}} = \\frac{r^3 - (r - \\delta)^3}{r^3}$$ Option (ii) is inverted ($r^3 / [r^3 - (r - \\delta)^3]$) and none of (i)–(iv) equals the true ratio, so the exact answer is <strong>None of the above</strong> (<em>Answers.pdf</em> marks Q58 with <code>*</code>).'
  },
  {
    id: 'MT17-Q59',
    numberLabel: 'Q59',
    year: '17 Batch · July 2018',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q53–Q60 (Nanotechnology)',
    layoutTag: 'Carbon Nanotubes · Helicity Angle',
    text: 'The angle of helicity ($\\theta$) of a $(12,12)$ type of carbon nanotube is given by',
    opts: [
      '$\\tan\\theta = \\frac{5}{\\sqrt{3}}$',
      '$\\tan\\theta = 5\\sqrt{3}$',
      '$\\tan\\theta = \\frac{\\sqrt{3}}{5}$',
      '$\\frac{1}{\\tan\\theta} = 5\\sqrt{3}$',
      'none of the above'
    ],
    ans: 4,
    hints: [
      'A (12, 12) nanotube has n = m, meaning it is an armchair nanotube.',
      'For any armchair nanotube, the chiral (helicity) angle is θ = 30°.',
      'Compute tan(30°) = 1/√3 = √3/3 and compare with options (i)–(iv).'
    ],
    exp: 'Using $\\tan\\theta = \\frac{\\sqrt{3}\\,m}{2n + m}$ for $(n,m) = (12,12)$: $$\\tan\\theta = \\frac{12\\sqrt{3}}{24 + 12} = \\frac{12\\sqrt{3}}{36} = \\frac{1}{\\sqrt{3}} \\quad (\\theta = 30^\\circ)$$ None of options (i)–(iv) matches $\\frac{1}{\\sqrt{3}}$, so the answer is <strong>none of the above</strong>.'
  },
  {
    id: 'MT17-Q60',
    numberLabel: 'Q60',
    year: '17 Batch · July 2018',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q53–Q60 (Nanotechnology)',
    layoutTag: 'Nanoscale Density · Atoms per nm³',
    text: 'Maximum number of atoms per cubic nanometer is in the order of',
    opts: ['$10^{10}$', '$10^5$', '$10^{23}$', '$10^{12}$', 'None of the above'],
    ans: 4,
    hints: [
      'The smallest atom (hydrogen) has an atomic radius of roughly 0.05 nm (diameter ~0.1 nm).',
      'A 1 nm × 1 nm × 1 nm cube can fit at most ~10 atoms along each edge: 10 × 10 × 10 = 10³ atoms.',
      'Check if 10³ is listed among options (i)–(iv).'
    ],
    exp: 'Even for the smallest atom (hydrogen, $r \\approx 0.05\\text{ nm}$, $V_{\\text{atom}} = \\frac{4}{3}\\pi r^3 \\approx 5.24 \\times 10^{-4}\\text{ nm}^3$), a $1\\text{ nm}^3$ volume can contain at most $\\sim 1{,}900$ atoms (order of $10^3$; in real solids typically $\\sim 50\\text{–}180\\text{ atoms/nm}^3$, order of $10^2$). Since $10^2\\text{–}10^3$ is not listed, the answer is <strong>None of the above</strong>.'
  }
];
