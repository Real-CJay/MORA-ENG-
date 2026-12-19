import type { PlaygroundQuestion } from '../types';

const SHARED_FIG1_CONTEXT =
  'Figure 1 shows a cubic unit cell. All the five points shown in the figure are located on the edges of the cube at a distance of $a/3$ from the nearest corner of the cube, where $a$ is the lattice constant. Use Figure 1 to answer questions 13 to 15.';

const SHARED_FIG2_CONTEXT =
  'Figure 2 shows a cube made of an isotropic material subjected to a tensile stress $\\sigma_z$ along the $z$-axis. Use Figure 2 to answer questions 48 and 49.';

const SHARED_FIG3_CONTEXT =
  'Figure 3 shows stress–strain diagrams of 5 different materials. Use this figure to answer questions 54 to 59.';

export const MT1023_2016_QUESTIONS: PlaygroundQuestion[] = [
  // ============================================================================
  // QUESTIONS 1–8 · NUCLEAR REACTIONS & RADIOACTIVITY
  // ============================================================================
  {
    id: 'MT15-Q1',
    numberLabel: 'Q1',
    year: '15 Batch · 2016',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Nuclear Physics · Conservation Laws',
    text: 'Which of the following is/are conserved in a nuclear reaction?',
    opts: [
      'mass',
      'Nucleon number (mass number)',
      'mass-energy',
      'energy',
      'Both (ii) and (iii)'
    ],
    ans: 4,
    hints: [
      'In a nuclear reaction, rest mass alone can convert into energy via E = Δmc², so mass and energy are not conserved separately.',
      'Total mass-energy is conserved, and the total number of nucleons (protons + neutrons, A) is also conserved.',
      'Therefore both (ii) Nucleon number (mass number) and (iii) mass-energy are conserved.'
    ],
    exp: 'In any nuclear reaction, rest mass can be converted into energy ($E = \\Delta m c^2$), so neither mass nor energy is conserved individually. Instead, total <strong>mass-energy</strong> (iii) and total <strong>nucleon number (mass number $A$)</strong> (ii) are conserved. Hence <strong>Both (ii) and (iii)</strong>.'
  },
  {
    id: 'MT15-Q2',
    numberLabel: 'Q2',
    year: '15 Batch · 2016',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Radioactivity · Activity Conversion',
    text: 'A radioactive isotope undergoes $36{,}000{,}000$ disintegrations in an hour. What is its activity?',
    opts: [
      '$36{,}000{,}000\\text{ Bq}$',
      '$0.973\\text{ mCi}$',
      '$0.1\\text{ MBq}$',
      '$0.00027\\text{ mCi}$',
      'Both (iii) and (iv) are correct'
    ],
    ans: 3,
    hints: [
      '1 Becquerel (Bq) = 1 disintegration per second. Convert 1 hour to 3,600 seconds.',
      'A = 36,000,000 / 3,600 = 10,000 Bq = 0.01 MBq (not 0.1 MBq).',
      'Convert to millicuries using 1 Ci = 3.7 × 10¹⁰ Bq (so 1 mCi = 3.7 × 10⁷ Bq): 10⁴ / (3.7 × 10⁷) ≈ 0.00027 mCi.'
    ],
    exp: 'Activity is disintegrations per second:<br>$$A = \\frac{36{,}000{,}000}{3600\\text{ s}} = 10{,}000\\text{ Bq} = 0.01\\text{ MBq}$$Note that option (iii) is $0.1\\text{ MBq}$ (off by a factor of 10). Converting to millicuries ($1\\text{ mCi} = 3.7 \\times 10^7\\text{ Bq}$):<br>$$A = \\frac{10^4}{3.7 \\times 10^7}\\text{ mCi} \\approx 2.70 \\times 10^{-4}\\text{ mCi} = 0.00027\\text{ mCi}$$Thus <strong>$0.00027\\text{ mCi}$</strong> (option iv) is correct.'
  },
  {
    id: 'MT15-Q3',
    numberLabel: 'Q3',
    year: '15 Batch · 2016',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Radioactivity · Exponential Decay',
    text: 'One radioactive sample declines in activity from $150\\text{ mCi}$ to $20\\text{ mCi}$ in $3.3\\text{ days}$ and another from $0.5\\text{ mCi}$ to $0.06\\text{ mCi}$ in $4.5\\text{ days}$. When will the activity of the first one be double of that of the second one?',
    opts: [
      '$36\\text{ days}$',
      '$41\\text{ days}$',
      '$46\\text{ days}$',
      'activity of the first one will never become double of that of the second one',
      'half-life values of the isotopes should be given'
    ],
    ans: 0,
    hints: [
      'Find each decay constant λ from A(t) = A₀ e^(−λt): λ = ln(A₀/A) / t.',
      'λ₁ = ln(150/20)/3.3 ≈ 0.6106 day⁻¹ and λ₂ = ln(0.5/0.06)/4.5 ≈ 0.4712 day⁻¹.',
      'Set 150 e^(−λ₁t) = 2(0.5) e^(−λ₂t) ⇒ e^((λ₁−λ₂)t) = 150 ⇒ t = ln(150)/(λ₁−λ₂) ≈ 35.9 days.'
    ],
    exp: 'Using $A(t) = A_0 e^{-\\lambda t}$, the decay constants are:<br>$$\\lambda_1 = \\frac{\\ln(150/20)}{3.3} \\approx 0.6106\\text{ day}^{-1}, \\qquad \\lambda_2 = \\frac{\\ln(0.5/0.06)}{4.5} \\approx 0.4712\\text{ day}^{-1}$$Setting $A_1(t) = 2 A_2(t)$:<br>$$150 e^{-\\lambda_1 t} = 2(0.5) e^{-\\lambda_2 t} \\implies e^{(\\lambda_1 - \\lambda_2)t} = 150$$<br>$$t = \\frac{\\ln(150)}{0.6106 - 0.4712} = \\frac{5.0106}{0.1394} \\approx 35.94\\text{ days} \\approx 36\\text{ days}$$Hence <strong>$36\\text{ days}$</strong>.'
  },
  {
    id: 'MT15-Q4',
    numberLabel: 'Q4',
    year: '15 Batch · 2016',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Nuclear Physics · Beta-Minus Decay',
    text: '$^{42}_{20}\\text{Ca}$ nuclide (isotope) is formed by $\\beta^-$ decay. Which unstable nuclide would have undergone this decay?',
    opts: [
      '$^{41}_{19}\\text{K}$',
      '$^{41}_{21}\\text{Sc}$',
      '$^{42}_{19}\\text{K}$',
      '$^{42}_{21}\\text{Sc}$',
      '$^{42}_{20}\\text{Ca}$'
    ],
    ans: 2,
    hints: [
      'In β⁻ decay, a neutron converts into a proton plus an electron (⁰₋₁e) and an antineutrino.',
      'Mass number A stays unchanged (A = 42), while atomic number Z increases by 1.',
      'Since the daughter has Z = 20, the parent must have Z = 19 and A = 42, which is ⁴²₁₉K.'
    ],
    exp: 'In $\\beta^-$ decay, a neutron turns into a proton and emits an electron ($^0_{-1}e$):<br>$$^A_Z X \\longrightarrow ^{42}_{20}\\text{Ca} + ^0_{-1}e + \\bar{\\nu}_e$$Balancing mass number ($A = 42$) and atomic number ($Z = 20 - 1 = 19$) gives <strong>$^{42}_{19}\\text{K}$</strong>.'
  },
  {
    id: 'MT15-Q5',
    numberLabel: 'Q5',
    year: '15 Batch · 2016',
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
      'What defines the identity of a chemical element?',
      'All atoms of a given element have the exact same atomic number Z (number of protons).',
      'Isotopes of the same element have the same number of protons but different numbers of neutrons.'
    ],
    exp: 'An element is uniquely defined by its atomic number $Z$ (number of protons). Isotopes of the same element have the same number of protons but different numbers of neutrons. Therefore <strong>Every nucleus of an element contains the same number of protons as all others of that element, but the number of neutrons may differ</strong> (option iii).'
  },
  {
    id: 'MT15-Q6',
    numberLabel: 'Q6',
    year: '15 Batch · 2016',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Nuclear Reactor · Coolant Properties',
    text: 'Desirable property/properties of a coolant of a nuclear reactor:',
    opts: [
      'High thermal capacity',
      'High thermal conductivity',
      'Moderate neutron absorption',
      'All of the above',
      'Both (i) and (ii)'
    ],
    ans: 4,
    hints: [
      'A reactor coolant must transfer heat efficiently out of the core.',
      'High thermal capacity (specific heat) and high thermal conductivity are both essential for heat removal.',
      'A coolant should have LOW (not moderate) neutron absorption so it does not quench the chain reaction.'
    ],
    exp: 'An effective nuclear reactor coolant needs <strong>high thermal capacity</strong> (i) to carry away large amounts of heat and <strong>high thermal conductivity</strong> (ii) for rapid heat transfer, while having <em>low</em> neutron absorption cross-section (so (iii) is undesirable). Hence <strong>Both (i) and (ii)</strong>.'
  },
  {
    id: 'MT15-Q7',
    numberLabel: 'Q7',
    year: '15 Batch · 2016',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Nuclear Physics · Decay Series',
    text: 'An isotope $^{222}_{86}\\text{Rn}$ decays in a series of emissions to form $^{206}_{82}\\text{Pb}$. At each stage, it emits either an $\\alpha$-particle or a $\\beta^-$-particle. Find the number of stages involved in this decay process.',
    opts: ['$2$', '$4$', '$6$', '$8$', '$12$'],
    ans: 3,
    hints: [
      'Only α-decay changes the mass number A (by −4 per α-particle); β⁻-decay leaves A unchanged.',
      'Number of α-decays = (222 − 206) / 4 = 4, which reduces Z from 86 to 86 − 2(4) = 78.',
      'Each β⁻-decay increases Z by +1, so 82 − 78 = 4 β⁻-decays are needed. Total stages = 4 + 4 = 8.'
    ],
    exp: 'Each $\\alpha$-emission ($^4_2\\text{He}$) reduces $A$ by 4 and $Z$ by 2; each $\\beta^-$-emission leaves $A$ unchanged and increases $Z$ by 1:<br>$$n_\\alpha = \\frac{222 - 206}{4} = 4$$After $4\\alpha$ decays, $Z$ becomes $86 - 2(4) = 78$. To reach $Z = 82$:<br>$$n_{\\beta^-} = 82 - 78 = 4$$Total number of stages $= n_\\alpha + n_{\\beta^-} = 4 + 4 =$ <strong>$8$</strong>.'
  },
  {
    id: 'MT15-Q8',
    numberLabel: 'Q8',
    year: '15 Batch · 2016',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Radiation Shielding · Attenuation',
    text: 'The linear absorption coefficient of concrete is $0.0275\\text{ /cm}$. What thickness of concrete will bring down the intensity of a radiation to $75\\%$ of the incidence level?',
    opts: ['$10\\text{ cm}$', '$25\\text{ cm}$', '$50\\text{ cm}$', '$275\\text{ cm}$', '$27.5\\text{ cm}$'],
    ans: 0,
    hints: [
      'Use the Beer–Lambert exponential attenuation law: I = I₀ e^(−μx).',
      'Set I / I₀ = 0.75 and solve for x = −ln(0.75) / μ.',
      '−ln(0.75) ≈ 0.2877; dividing by 0.0275 cm⁻¹ gives x ≈ 10.46 cm ≈ 10 cm.'
    ],
    exp: 'By exponential radiation attenuation $I = I_0 e^{-\\mu x}$ with $I/I_0 = 0.75$ and $\\mu = 0.0275\\text{ cm}^{-1}$:<br>$$x = -\\frac{\\ln(0.75)}{0.0275} = \\frac{0.2877}{0.0275} \\approx 10.46\\text{ cm} \\approx 10\\text{ cm}$$Thus <strong>$10\\text{ cm}$</strong>.'
  },

  // ============================================================================
  // QUESTIONS 9–20 · CRYSTAL STRUCTURE & DEFECTS
  // ============================================================================
  {
    id: 'MT15-Q9',
    numberLabel: 'Q9',
    year: '15 Batch · 2016',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Microstructure · Grains',
    text: 'A group of crystals having a particular crystallographic orientation that is different from the neighbour ones is known as:',
    opts: [
      'an edge dislocation',
      'a screw dislocation',
      'a grain',
      'a grain boundary',
      'a polycrystalline'
    ],
    ans: 2,
    hints: [
      'Polycrystalline materials consist of many small crystalline regions of different orientations.',
      'The interface separating two differently oriented regions is a grain boundary; what is the region itself called?',
      'Each individual crystalline region with a uniform orientation is called a grain.'
    ],
    exp: 'In a polycrystalline solid, each individual crystalline region sharing a single crystallographic orientation (distinct from neighbouring regions) is called <strong>a grain</strong>. The interface between two grains is a grain boundary.'
  },
  {
    id: 'MT15-Q10',
    numberLabel: 'Q10',
    year: '15 Batch · 2016',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Crystallography · Miller Indices',
    text: 'What are the miller indices of a plane that intersects the three axes $x$, $y$ and $z$ of a cubic unit cell at $0.25a$, $0.25a$ and $0.75a$ respectively where $a$ is the lattice parameter?',
    opts: [
      '$(1/4\\ 1/4\\ 3/4)$',
      '$(4\\ 4\\ 4/3)$',
      '$(1\\ 1\\ 1/3)$',
      '$[12\\ 12\\ 4]$',
      '$(3\\ 3\\ 1)$'
    ],
    ans: 4,
    hints: [
      'Write the fractional intercepts: (1/4, 1/4, 3/4).',
      'Take the reciprocals: (4, 4, 4/3).',
      'Clear fractions and reduce to smallest integers: multiply by 3/4 to get (3 3 1), enclosed in parentheses for a plane.'
    ],
    exp: 'Fractional intercepts along $(x, y, z)$ are $\\left(\\frac{1}{4}, \\frac{1}{4}, \\frac{3}{4}\\right)$. Taking reciprocals gives $\\left(4, 4, \\frac{4}{3}\\right)$. Multiplying by $3$ gives $(12, 12, 4)$, and reducing to lowest integers yields <strong>$(3\\ 3\\ 1)$</strong>.'
  },
  {
    id: 'MT15-Q11',
    numberLabel: 'Q11',
    year: '15 Batch · 2016',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Crystallography · Close-Packed Cubic',
    text: 'What is the shortest distance between two atoms of a close packed cubic lattice of lattice parameter $a$?',
    opts: [
      '$a$',
      '$a\\sqrt{2}$',
      '$a\\sqrt{3}$',
      '$a/\\sqrt{2}$',
      '$a\\sqrt{3}/2$'
    ],
    ans: 3,
    hints: [
      'A close-packed cubic lattice is Face-Centered Cubic (FCC).',
      'In FCC, atoms touch along the face diagonal, which has length a√2.',
      'The center-to-center distance between two touching atoms (2R) is half the face diagonal: (a√2)/2 = a/√2.'
    ],
    exp: 'The close-packed cubic structure is <strong>FCC</strong>, where nearest-neighbour atoms touch along the face diagonal ($\\text{length} = a\\sqrt{2}$). Since $4R = a\\sqrt{2}$, the shortest interatomic distance is $2R = \\frac{a\\sqrt{2}}{2} =$ <strong>$a/\\sqrt{2}$</strong>.'
  },
  {
    id: 'MT15-Q12',
    numberLabel: 'Q12',
    year: '15 Batch · 2016',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Crystallography · Planar Density',
    text: 'What is the planar density of $(110)$ plane of BCC, if the atomic radius is $R$?',
    opts: [
      '$1/3.8R^2$',
      '$1/4R^2$',
      '$1/5.7R^2$',
      '$1/7.5R^2$',
      '$1/11.3R^2$'
    ],
    ans: 0,
    hints: [
      'The (110) plane of BCC is a rectangle of sides a and a√2 containing 4×(1/4) + 1 = 2 atoms.',
      'In BCC, atoms touch along the body diagonal: a√3 = 4R ⇒ a = 4R/√3.',
      'PD = 2 / (a²√2) = 2 / ((16R²/3)√2) = 3 / (8√2 R²) ≈ 1 / (3.77 R²) ≈ 1 / (3.8 R²).'
    ],
    exp: 'In BCC, the $(110)$ plane has area $A = a \\cdot (a\\sqrt{2}) = \\sqrt{2}\\,a^2$ and contains $4 \\times \\frac{1}{4} + 1 = 2$ atoms. Substituting $a = \\frac{4R}{\\sqrt{3}}$:<br>$$\\text{PD}_{(110)} = \\frac{2}{\\sqrt{2}\\,(16R^2/3)} = \\frac{3}{8\\sqrt{2}\\,R^2} \\approx \\frac{1}{3.77R^2} \\approx \\frac{1}{3.8R^2}$$Hence <strong>$1/3.8R^2$</strong>.'
  },
  {
    id: 'MT15-Q13',
    numberLabel: 'Q13',
    year: '15 Batch · 2016',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q13–Q15 (Fig. 1)',
    layoutTag: 'Cubic Unit Cell (1/3) · Direction [302]',
    sharedGroupId: 'mt15_fig1',
    sharedTitle: 'Questions 13–15 · Figure 1 Cubic Unit Cell Directions',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt15-fig1',
    diagramLabel: 'Figure 1 · Cubic Unit Cell with Points (i)–(v)',
    diagramAlt: 'Cubic unit cell with x, y, z axes and five points (i) to (v) placed on edges at distance a/3 from the nearest corner.',
    text: 'Which of these points, when connected to the origin, will show direction $(302)$?',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    ans: 0,
    hints: [
      'A direction [302] has coordinates proportional to (3, 0, 2) — dividing by 3 gives (1, 0, 2/3).',
      'Point (1, 0, 2/3) lies on the front-left vertical edge (x = 1, y = 0), a distance a/3 below the top corner (1, 0, 1).',
      'On Figure 1, that point is labeled (i).'
    ],
    exp: 'Dividing the direction indices $[302]$ by $3$ gives fractional coordinates $(1, 0, \\frac{2}{3})$. In Figure 1, point <strong>(i)</strong> lies on the vertical edge at $x = 1, y = 0$, a distance $a/3$ below the top corner $(1, 0, 1)$, so $z = 1 - \\frac{1}{3} = \\frac{2}{3}$. (Note: the printed paper uses parentheses $(302)$ where standard crystallographic notation uses square brackets $[302]$.)'
  },
  {
    id: 'MT15-Q14',
    numberLabel: 'Q14',
    year: '15 Batch · 2016',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q13–Q15 (Fig. 1)',
    layoutTag: 'Cubic Unit Cell (2/3) · Direction [233]',
    sharedGroupId: 'mt15_fig1',
    sharedTitle: 'Questions 13–15 · Figure 1 Cubic Unit Cell Directions',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt15-fig1',
    diagramLabel: 'Figure 1 · Cubic Unit Cell with Points (i)–(v)',
    diagramAlt: 'Cubic unit cell with x, y, z axes and five points (i) to (v) placed on edges at distance a/3 from the nearest corner.',
    text: 'In Figure 1, which point, when connected to the origin, will show the direction $(233)$?',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    ans: 3,
    hints: [
      'Divide [233] by 3 to get fractional coordinates (2/3, 1, 1).',
      'This lies on the top-right edge (y = 1, z = 1), a distance a/3 back from the front corner (1, 1, 1).',
      'On Figure 1, that point is labeled (iv).'
    ],
    exp: 'Dividing $[233]$ by $3$ gives fractional coordinates $(\\frac{2}{3}, 1, 1)$. In Figure 1, point <strong>(iv)</strong> lies on the top-right edge ($y = 1, z = 1$) at distance $a/3$ from the front corner $(1, 1, 1)$, giving $x = 1 - \\frac{1}{3} = \\frac{2}{3}$.'
  },
  {
    id: 'MT15-Q15',
    numberLabel: 'Q15',
    year: '15 Batch · 2016',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q13–Q15 (Fig. 1)',
    layoutTag: 'Cubic Unit Cell (3/3) · Direction [023]',
    sharedGroupId: 'mt15_fig1',
    sharedTitle: 'Questions 13–15 · Figure 1 Cubic Unit Cell Directions',
    sharedContext: SHARED_FIG1_CONTEXT,
    diagram: 'mt15-fig1',
    diagramLabel: 'Figure 1 · Cubic Unit Cell with Points (i)–(v)',
    diagramAlt: 'Cubic unit cell with x, y, z axes and five points (i) to (v) placed on edges at distance a/3 from the nearest corner.',
    text: 'In Figure 1, which point, when connected to the origin, will show the direction $(023)$?',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    ans: 2,
    hints: [
      'Divide [023] by 3 to get fractional coordinates (0, 2/3, 1).',
      'This lies on the top-back edge (x = 0, z = 1), a distance a/3 left of the back-right corner (0, 1, 1).',
      'On Figure 1, that point is labeled (iii).'
    ],
    exp: 'Dividing $[023]$ by $3$ gives fractional coordinates $(0, \\frac{2}{3}, 1)$. In Figure 1, point <strong>(iii)</strong> lies on the top-back edge ($x = 0, z = 1$) at distance $a/3$ from $(0, 1, 1)$, giving $y = 1 - \\frac{1}{3} = \\frac{2}{3}$.'
  },
  {
    id: 'MT15-Q16',
    numberLabel: 'Q16',
    year: '15 Batch · 2016',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Crystallography · Close-Packed Planes',
    text: 'Which of the following planes is/are close packed?',
    opts: [
      '$(100)$ of Simple Cubic',
      '$(110)$ of BCC',
      '$(111)$ of BCC',
      '$(110)$ of FCC',
      'None of the above'
    ],
    ans: 4,
    hints: [
      'A truly close-packed plane has a 2D hexagonal arrangement of touching spheres (planar packing factor ≈ 0.907).',
      'Only the {111} planes of FCC and the (0001) basal plane of HCP are close-packed.',
      'BCC has no close-packed planes (its densest is {110} at 0.833), and (110) of FCC is not close-packed either.'
    ],
    exp: 'A close-packed plane has hexagonal 2D packing (planar packing fraction $\\frac{\\pi}{2\\sqrt{3}} \\approx 0.907$), which occurs only in $\\{111\\}$ of FCC and $(0001)$ of HCP. None of the listed planes is close-packed — hence <strong>None of the above</strong>.'
  },
  {
    id: 'MT15-Q17',
    numberLabel: 'Q17',
    year: '15 Batch · 2016',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Crystallography · Close-Packed Directions',
    text: 'Which of the following directions is/are close packed?',
    opts: [
      '$[110]$ of Simple Cubic',
      '$[110]$ of BCC',
      '$[100]$ of BCC',
      '$[110]$ of FCC',
      'All except (iii)'
    ],
    ans: 3,
    hints: [
      'A close-packed direction is one along which atoms touch continuously (linear packing factor = 1).',
      'In Simple Cubic, atoms touch along ⟨100⟩; in BCC, along ⟨111⟩; in FCC, along ⟨110⟩.',
      'Therefore only [110] of FCC is a close-packed direction.'
    ],
    exp: 'Atoms touch along $\\langle 100 \\rangle$ in Simple Cubic, $\\langle 111 \\rangle$ in BCC, and $\\langle 110 \\rangle$ in FCC. Among the options, only <strong>$[110]$ of FCC</strong> is a close-packed direction.'
  },
  {
    id: 'MT15-Q18',
    numberLabel: 'Q18',
    year: '15 Batch · 2016',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Phase Transformations · Allotropy',
    text: 'Iron changes from BCC to FCC structure on heating above $910^\\circ\\text{C}$. Such a behavior of iron is called',
    opts: [
      'allotropy',
      'melting',
      'polymeric',
      'extraction',
      'both (i) and (iii) are correct'
    ],
    ans: 0,
    hints: [
      'When a pure element can exist in more than one crystal structure depending on temperature/pressure, what is it called?',
      'Note that option (iii) says "polymeric" (a distractor for "polymorphic").',
      'For an elemental solid like iron, this phenomenon is called allotropy.'
    ],
    exp: 'The ability of a pure element (such as iron transforming from $\\alpha$-Fe BCC to $\\gamma$-Fe FCC at $910^\\circ\\text{C}$) to exist in more than one crystal structure is called <strong>allotropy</strong> (option iii says "polymeric", not "polymorphic").'
  },
  {
    id: 'MT15-Q19',
    numberLabel: 'Q19',
    year: '15 Batch · 2016',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Phase Transformations · Volume Change',
    text: 'What will happen to the volume of the material in Question 18 due to this structural change?',
    opts: [
      'increases',
      'decreases',
      'remains the same',
      'depends on the atomic radii before and after heating',
      'remains the same only if the atomic radius is unchanged'
    ],
    ans: 1,
    hints: [
      'Compare the atomic packing factor (APF) of BCC (0.68) and FCC (0.74).',
      'FCC packs atoms more densely than BCC (even accounting for the slight increase in coordination radius from 8 to 12).',
      'Therefore, transforming from BCC to FCC causes the volume to decrease (contraction of ~1%).'
    ],
    exp: 'BCC has an atomic packing factor of $0.68$, whereas FCC has a higher packing factor of $0.74$. When iron transforms from BCC to the more densely packed FCC structure at $910^\\circ\\text{C}$, its volume <strong>decreases</strong>.'
  },
  {
    id: 'MT15-Q20',
    numberLabel: 'Q20',
    year: '15 Batch · 2016',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Crystallography · FCC vs BCC',
    text: 'An FCC lattice and a BCC lattice have the same lattice parameter. Which of the following quantity will also be the same for these two lattices?',
    opts: [
      'Atomic radius',
      'Atomic packing factor',
      'Number of atoms per unit cell',
      'Volume of a single unit cell',
      'None of the above'
    ],
    ans: 3,
    hints: [
      'Both FCC and BCC are cubic unit cells with edge length a.',
      'Check each quantity: R_FCC = a√2/4 ≠ R_BCC = a√3/4; APF is 0.74 vs 0.68; atoms/cell is 4 vs 2.',
      'The volume of any cubic unit cell is simply V = a³, which depends only on the lattice parameter a.'
    ],
    exp: 'For any cubic unit cell of lattice parameter $a$, the unit cell volume is $V = a^3$. Since $a$ is identical for both lattices, the <strong>Volume of a single unit cell</strong> is the same (whereas $R$, APF, and atoms per unit cell all differ).'
  },

  // ============================================================================
  // QUESTIONS 21–28 · CORROSION & DEGRADATION
  // ============================================================================
  {
    id: 'MT15-Q21',
    numberLabel: 'Q21',
    year: '15 Batch · 2016',
    unit: 'Degradation',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Corrosion · Galvanic Corrosion',
    text: 'When two dissimilar metals are in contact in a corrosive environment, one metal corrodes while the second one is protected. By what name such corrosion is identified?',
    opts: [
      'Uniform corrosion',
      'Galvanic corrosion',
      'Differential aeration corrosion',
      'Crevice corrosion',
      'Inter-granular corrosion'
    ],
    ans: 1,
    hints: [
      'Two dissimilar metals in electrical contact inside an electrolyte form an electrochemical cell.',
      'The more active (anodic) metal corrodes preferentially while the more noble (cathodic) metal is protected.',
      'This is the definition of galvanic corrosion.'
    ],
    exp: 'When two dissimilar metals are electrically connected in a corrosive electrolyte, the more anodic metal corrodes preferentially while the more cathodic metal is protected. This is <strong>Galvanic corrosion</strong>.'
  },
  {
    id: 'MT15-Q22',
    numberLabel: 'Q22',
    year: '15 Batch · 2016',
    unit: 'Degradation',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Corrosion · Standard Electrode Potential',
    text: 'Standard electrode potentials (SEP) of two metals A and B are $-0.80\\text{ V}$ and $-0.60\\text{ V}$ respectively. Which metal is likely to corrode if they are electrically connected in domestic water environment?',
    opts: ['A', 'B', 'Both A & B', 'Neither A nor B', 'either A or B'],
    ans: 0,
    hints: [
      'In a galvanic couple, the metal with the more negative standard electrode potential is more anodic.',
      'Compare −0.80 V (metal A) and −0.60 V (metal B).',
      'Metal A has the more negative SEP, so A acts as the anode and corrodes.'
    ],
    exp: 'The metal with the more negative standard electrode potential acts as the anode and oxidizes (corrodes). Since $E^\\circ_A = -0.80\\text{ V} < E^\\circ_B = -0.60\\text{ V}$, metal <strong>A</strong> is the anode and is likely to corrode.'
  },
  {
    id: 'MT15-Q23',
    numberLabel: 'Q23',
    year: '15 Batch · 2016',
    unit: 'Degradation',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Corrosion · Cell Potential',
    text: 'What will be cell potential of the corrosion cell in Question 22?',
    opts: ['$0$', '$0.20\\text{ V}$', '$-0.20\\text{ V}$', '$-1.40\\text{ V}$', '$1.40\\text{ V}$'],
    ans: 1,
    hints: [
      'Standard cell potential is E°_cell = E°_cathode − E°_anode.',
      'Here B is the cathode (−0.60 V) and A is the anode (−0.80 V).',
      'E°_cell = (−0.60) − (−0.80) = +0.20 V.'
    ],
    exp: 'For a spontaneous corrosion cell, $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$:<br>$$E^\\circ_{\\text{cell}} = (-0.60\\text{ V}) - (-0.80\\text{ V}) = +0.20\\text{ V}$$Hence <strong>$0.20\\text{ V}$</strong>.'
  },
  {
    id: 'MT15-Q24',
    numberLabel: 'Q24',
    year: '15 Batch · 2016',
    unit: 'Degradation',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Corrosion · Passivation',
    text: 'Aluminum is usually protected against atmospheric corrosion by its passive $\\text{Al}_2\\text{O}_3$ layer. Similarly, which oxide gives corrosion protection in stainless steel?',
    opts: [
      '$\\text{FeO}$',
      '$\\text{Fe}_2\\text{O}_3$',
      '$\\text{Fe}_3\\text{O}_4$',
      '$\\text{Cr}_2\\text{O}_3$',
      'All of the above'
    ],
    ans: 3,
    hints: [
      'Stainless steel contains at least ~10.5–12 wt% chromium.',
      'Chromium reacts with oxygen to form a thin, adherent, self-healing passive oxide film on the surface.',
      'That protective passive oxide is chromium(III) oxide, Cr₂O₃.'
    ],
    exp: 'Stainless steel resists corrosion because its chromium content ($\\ge 10.5\\text{–}12\\%$) forms a thin, dense, self-healing passive layer of <strong>$\\text{Cr}_2\\text{O}_3$</strong> on the surface.'
  },
  {
    id: 'MT15-Q25',
    numberLabel: 'Q25',
    year: '15 Batch · 2016',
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
      'Zinc is more anodic (more active) than iron/steel in the galvanic series.',
      'Even when scratched, the surrounding zinc coating acts as a sacrificial anode and continues to protect the exposed steel.'
    ],
    exp: 'Galvanized steel is coated with zinc, which is more anodic than iron. Even if a scratch exposes the steel base metal, the surrounding zinc corrodes preferentially (sacrificial cathodic protection), so the <strong>Base metal will still be protected from corrosion by the coating metal</strong>.'
  },
  {
    id: 'MT15-Q26',
    numberLabel: 'Q26',
    year: '15 Batch · 2016',
    unit: 'Degradation',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Corrosion · Crevice Corrosion',
    text: 'Which of the following designs is/are susceptible to <u>crevice corrosion</u> after a prolonged use in <u>oxygen</u> atmosphere?',
    opts: [
      'A stainless steel rod ringed by a rubber band',
      'A steel tank half-filled with salt water',
      'An aluminum strip joined to a stainless steel plate',
      'A rivet joined copper tank storing water',
      'Both (i) and (iv)'
    ],
    ans: 4,
    hints: [
      'Crevice corrosion occurs in narrow, shielded gaps where stagnant electrolyte becomes oxygen-depleted.',
      'A rubber band tightly ringing a stainless steel rod creates a classic oxygen-starved crevice.',
      'A riveted lap joint in a water-storing copper tank also forms narrow crevices prone to crevice corrosion.'
    ],
    exp: 'Crevice corrosion develops in shielded micro-gaps where oxygen is depleted relative to the bulk surface. Both a <strong>stainless steel rod ringed by a rubber band</strong> (i) and a <strong>rivet joined copper tank storing water</strong> (iv) create such shielded crevices. Hence <strong>Both (i) and (iv)</strong>.'
  },
  {
    id: 'MT15-Q27',
    numberLabel: 'Q27',
    year: '15 Batch · 2016',
    unit: 'Degradation',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Corrosion · Galvanic Design',
    text: 'Which of the following designs is/are susceptible to <u>galvanic corrosion</u> after a prolonged use in <u>oxygen</u> atmosphere?',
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
      'Check which option joins two different metals together.',
      'An aluminum strip joined to a stainless steel plate forms a strong dissimilar-metal galvanic couple (Al is anodic to stainless steel).'
    ],
    exp: 'Galvanic corrosion occurs when two dissimilar metals are coupled. <strong>An aluminum strip joined to a stainless steel plate</strong> (option iii) pairs anodic aluminum with cathodic stainless steel (and with a small anode / large cathode area ratio, corrosion of Al is accelerated).'
  },
  {
    id: 'MT15-Q28',
    numberLabel: 'Q28',
    year: '15 Batch · 2016',
    unit: 'Degradation',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Corrosion · Prevention Methods',
    text: 'Which of the following method/s is/are used in preventing corrosion of underground steel pipes used for water supply?',
    opts: [
      'Sacrificial protection',
      'Coating',
      'Application of inhibitors',
      'All of the above',
      'Both (i) and (ii)'
    ],
    ans: 4,
    hints: [
      'Underground steel water pipes are routinely protected externally by barrier coatings and cathodic (sacrificial anode) protection.',
      'Adding chemical corrosion inhibitors to soil around buried pipes (or to potable water) is generally impractical or unsafe.',
      'Therefore both sacrificial protection (i) and coating (ii) are used.'
    ],
    exp: 'Underground steel water-supply pipes are protected against soil corrosion using <strong>sacrificial protection</strong> (cathodic protection with Mg/Zn anodes) and protective <strong>coatings</strong>. Inhibitors are not added to open soil or drinking water supply lines. Hence <strong>Both (i) and (ii)</strong>.'
  },

  // ============================================================================
  // QUESTIONS 29–30 · CERAMICS & PERIODIC TABLE
  // ============================================================================
  {
    id: 'MT15-Q29',
    numberLabel: 'Q29',
    year: '15 Batch · 2016',
    unit: 'Selection of Materials',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Ceramics · General Properties',
    text: 'Ceramic materials, in general have',
    opts: [
      'low toughness',
      'low hardness',
      'low tensile strength',
      'poor corrosion resistance',
      'both (i) and (iii)'
    ],
    ans: 4,
    hints: [
      'Ceramics are very hard and have excellent corrosion resistance, so (ii) and (iv) are false.',
      'Because of their strong ionic/covalent bonds and lack of slip systems, ceramics are brittle.',
      'Brittleness gives ceramics both low fracture toughness (i) and low tensile strength (iii).'
    ],
    exp: 'Ceramics are very hard and corrosion-resistant, but their strong ionic/covalent bonding makes them brittle, resulting in <strong>low toughness</strong> (i) and <strong>low tensile strength</strong> (iii) compared to their compressive strength. Hence <strong>both (i) and (iii)</strong>.'
  },
  {
    id: 'MT15-Q30',
    numberLabel: 'Q30',
    year: '15 Batch · 2016',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Atomic Structure · Periodic Table',
    text: 'Elements in a column in the periodic table have the same ...',
    opts: [
      'valence',
      'primary quantum number',
      'secondary quantum number',
      'magnetic quantum number',
      'spin quantum number'
    ],
    ans: 0,
    hints: [
      'Columns of the periodic table are groups (families) of elements with similar chemical behavior.',
      'Down a column, the principal (primary) quantum number n increases for each row.',
      'Elements in the same column share the same number of valence electrons (same valence).'
    ],
    exp: 'Elements in the same vertical column (group) of the periodic table have the same outer-shell electron configuration and therefore the same <strong>valence</strong>.'
  },

  // ============================================================================
  // QUESTIONS 31–36 · ELECTRICAL PROPERTIES & SEMICONDUCTORS
  // ============================================================================
  {
    id: 'MT15-Q31',
    numberLabel: 'Q31',
    year: '15 Batch · 2016',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Metals · Temperature Coefficient of Resistance',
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
      'Iron is a metal: as temperature increases, lattice vibrations (phonons) scatter electrons more, so resistance increases.',
      'Therefore the temperature coefficient of resistance α is positive.',
      'Because α = (1/R)(dR/dT) varies with the reference temperature T (and iron’s resistivity is non-linear with T), α is also dependent on temperature.'
    ],
    exp: 'For metals such as iron, resistivity increases with temperature, so the temperature coefficient of resistance $\\alpha = \\frac{1}{R}\\frac{dR}{dT}$ is <strong>positive</strong>. Furthermore, $\\alpha$ varies with temperature (especially across broad ranges and near the Curie temperature). Hence <strong>positive and dependent on temperature.</strong>'
  },
  {
    id: 'MT15-Q32',
    numberLabel: 'Q32',
    year: '15 Batch · 2016',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Semiconductors · Fermi Level Shift',
    text: 'If the concentration of the donor atoms is doubled in a p-type semiconductor, the new position of the Fermi-level will',
    opts: [
      'lie at the middle of the band gap.',
      'move towards the middle of the band gap.',
      'move towards the conduction band edge.',
      'move towards the valance band edge.',
      'none of the above is true'
    ],
    ans: 1,
    hints: [
      'In a p-type semiconductor, the Fermi level E_F lies below the mid-gap (closer to the valence band).',
      'Adding donor atoms compensates some of the acceptors, reducing the net hole concentration p ≈ N_A − N_D.',
      'As p decreases, E_F moves upward away from the valence band and towards the middle of the band gap.'
    ],
    exp: 'In a p-type semiconductor, $E_F$ sits near the valence band. Doubling the donor concentration $N_D$ partially compensates the acceptors, lowering the net hole concentration $p \\approx N_A - N_D$, which shifts $E_F$ upward — <strong>move towards the middle of the band gap.</strong>'
  },
  {
    id: 'MT15-Q33',
    numberLabel: 'Q33',
    year: '15 Batch · 2016',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Semiconductors · Fermi-Dirac Distribution',
    text: 'At any temperature $T$ and for energy $E = E_F$ (Fermi energy) Fermi-distribution function becomes',
    opts: ['$0$', 'infinity', '$1$', '$\\frac{1}{2}$', 'none of these'],
    ans: 3,
    hints: [
      'Recall the Fermi–Dirac distribution function: f(E) = 1 / [1 + exp((E − E_F) / kT)].',
      'Substitute E = E_F into the exponent.',
      'exp(0) = 1, so f(E_F) = 1 / (1 + 1) = 1/2.'
    ],
    exp: 'The Fermi–Dirac distribution function is:<br>$$f(E) = \\frac{1}{1 + \\exp\\!\\left(\\frac{E - E_F}{k_B T}\\right)}$$At $E = E_F$ (for any $T > 0$), $f(E_F) = \\frac{1}{1 + e^0} =$ <strong>$\\frac{1}{2}$</strong>.'
  },
  {
    id: 'MT15-Q34',
    numberLabel: 'Q34',
    year: '15 Batch · 2016',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Semiconductors · Absolute Zero',
    text: 'Pure semiconductor behaves as an insulator at',
    opts: [
      '$273\\text{ K}$',
      '$273^\\circ\\text{C}$',
      '$373\\text{ K}$',
      '$-273^\\circ\\text{C}$',
      '$373^\\circ\\text{C}$'
    ],
    ans: 3,
    hints: [
      'A pure (intrinsic) semiconductor has a completely filled valence band and empty conduction band when there is no thermal energy.',
      'No thermal excitation occurs at absolute zero: T = 0 K.',
      '0 K corresponds to −273 °C.'
    ],
    exp: 'At absolute zero ($0\\text{ K} = -273^\\circ\\text{C}$), there is no thermal energy to excite electrons across the band gap into the conduction band, so a pure semiconductor behaves as a perfect insulator. Hence <strong>$-273^\\circ\\text{C}$</strong>.'
  },
  {
    id: 'MT15-Q35',
    numberLabel: 'Q35',
    year: '15 Batch · 2016',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Semiconductors · Fermi Level & Type',
    text: 'The Fermi level of an impure silicon semiconductor material is found to be $0.25\\text{ eV}$ above the valance-band edge at $300\\text{ K}$. If the band gap of pure silicon is $1.12\\text{ eV}$, which of the following statement is true?',
    opts: [
      'The material is an n-type semiconductor',
      'The material is a p-type semiconductor',
      'The concentration of holes at $300\\text{ K}$ is approximately $6.6 \\times 10^{14}\\text{ /m}^3$.',
      'The concentration of electrons at $300\\text{ K}$ is approximately $6.6 \\times 10^{14}\\text{ /m}^3$.',
      'None of the above is true.'
    ],
    ans: 1,
    hints: [
      'For pure silicon, the mid-gap (intrinsic Fermi level) is at E_g / 2 = 1.12 / 2 = 0.56 eV above the valence band.',
      'Here E_F is at 0.25 eV above the valence-band edge, which is well below mid-gap (closer to the valence band).',
      'A Fermi level closer to the valence band indicates a p-type semiconductor.'
    ],
    exp: 'The mid-gap of silicon is at $E_g / 2 = 0.56\\text{ eV}$ above $E_v$. Since $E_F - E_v = 0.25\\text{ eV} < 0.56\\text{ eV}$, the Fermi level lies in the lower half of the band gap (closer to the valence band), so <strong>The material is a p-type semiconductor</strong>.'
  },
  {
    id: 'MT15-Q36',
    numberLabel: 'Q36',
    year: '15 Batch · 2016',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Drude Model · Resistivity',
    text: 'The relaxation time of conduction electron in a material is $3 \\times 10^{-14}\\text{ s}$. If the density of electrons is $5.8 \\times 10^{28}\\text{ m}^{-3}$, find the resistivity of the metal.',
    opts: [
      '$2 \\times 10^{28}\\ \\Omega\\text{m}$',
      '$2 \\times 10^{-28}\\ \\Omega\\text{m}$',
      '$2 \\times 10^{-8}\\ \\Omega\\text{m}$',
      '$2 \\times 10^{-2}\\ \\Omega\\text{m}$',
      'none of the above'
    ],
    ans: 2,
    hints: [
      'Use the Drude formula for resistivity: ρ = m_e / (n e² τ).',
      'Substitute m_e = 9.11 × 10⁻³¹ kg, e = 1.602 × 10⁻¹⁹ C, n = 5.8 × 10²⁸ m⁻³, τ = 3 × 10⁻¹⁴ s.',
      'ρ = 9.11×10⁻³¹ / (5.8×10²⁸ × 2.566×10⁻³⁸ × 3×10⁻¹⁴) ≈ 2.04 × 10⁻⁸ Ω·m.'
    ],
    exp: 'From the Drude model:<br>$$\\rho = \\frac{m_e}{n e^2 \\tau} = \\frac{9.11 \\times 10^{-31}}{(5.8 \\times 10^{28})(1.602 \\times 10^{-19})^2(3 \\times 10^{-14})} \\approx 2.04 \\times 10^{-8}\\ \\Omega\\text{m}$$Hence <strong>$2 \\times 10^{-8}\\ \\Omega\\text{m}$</strong>.'
  },

  // ============================================================================
  // QUESTIONS 37–39 · NANOTECHNOLOGY (CNTs & FABRICATION)
  // ============================================================================
  {
    id: 'MT15-Q37',
    numberLabel: 'Q37',
    year: '15 Batch · 2016',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Carbon Nanotubes · Chiral Angle',
    text: 'The angle of helicity ($\\theta$) of an armchair type of carbon nanotube is given by,',
    opts: [
      '$\\tan\\theta = \\frac{5}{\\sqrt{3}}$',
      '$\\tan\\theta = 5\\sqrt{3}$',
      '$\\tan\\theta = \\frac{\\sqrt{3}}{5}$',
      '$\\frac{1}{\\tan\\theta} = 5\\sqrt{3}$',
      'None of the above.'
    ],
    ans: 4,
    hints: [
      'For a carbon nanotube with chiral indices (n, m), the chiral (helicity) angle satisfies tan θ = √3 m / (2n + m).',
      'An armchair nanotube has n = m, which gives tan θ = √3 n / (3n) = 1/√3 (i.e., θ = 30°).',
      'None of options (i)–(iv) equals 1/√3.'
    ],
    exp: 'For an armchair carbon nanotube ($n = m$), the chiral angle is $\\theta = 30^\\circ$, so:<br>$$\\tan\\theta = \\frac{\\sqrt{3}\\,m}{2n + m} = \\frac{\\sqrt{3}\\,n}{3n} = \\frac{1}{\\sqrt{3}}$$Since none of options (i)–(iv) gives $\\tan\\theta = 1/\\sqrt{3}$, the answer is <strong>None of the above.</strong>'
  },
  {
    id: 'MT15-Q38',
    numberLabel: 'Q38',
    year: '15 Batch · 2016',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Nanofabrication · Top-Down Approach',
    text: 'Which of the following fall within the category called ‘top-down’ approach to fabrication?<br><br>A. <i>biological evolution</i><br>B. <i>electronic chip manufacturing</i><br>C. <i>micro-imprint lithography</i><br>D. <i>metal cutting and grinding</i>',
    opts: [
      'A and B',
      'B and C',
      'C and D',
      'A, B, C and D',
      'B, C and D'
    ],
    ans: 4,
    hints: [
      'Top-down fabrication starts with bulk material and removes/patterns it down to smaller features.',
      'Electronic chip manufacturing (photolithography/etching), micro-imprint lithography, and metal cutting/grinding are all top-down.',
      'Biological evolution/self-assembly builds from the molecular level up (bottom-up).'
    ],
    exp: 'Top-down fabrication carves or patterns smaller structures from bulk material: <strong>electronic chip manufacturing (B)</strong>, <strong>micro-imprint lithography (C)</strong>, and <strong>metal cutting and grinding (D)</strong> are top-down, whereas biological evolution (A) is bottom-up. Hence <strong>B, C and D</strong>.'
  },
  {
    id: 'MT15-Q39',
    numberLabel: 'Q39',
    year: '15 Batch · 2016',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Carbon Nanotubes · Diameter Formula',
    text: 'If the diameter of a single wall carbon nano-tube is $\\frac{30r}{\\pi}$ (where $r$ is the C–C bond distance) the nano tube could be,',
    opts: ['$(10,5)$', '$(5,5)$', '$(10,10)$', '$(15,10)$', '$(15,5)$'],
    ans: 2,
    hints: [
      'The diameter of a SWCNT is d = (√3 r / π) √(n² + nm + m²).',
      'Set √3 √(n² + nm + m²) = 30 ⇒ 3(n² + nm + m²) = 900 ⇒ n² + nm + m² = 300.',
      'Test the options: for (10, 10), 10² + 10(10) + 10² = 300.'
    ],
    exp: 'The SWCNT diameter is $d = \\frac{\\sqrt{3}\\,r}{\\pi}\\sqrt{n^2 + nm + m^2}$. Equating this to $\\frac{30r}{\\pi}$:<br>$$\\sqrt{3(n^2 + nm + m^2)} = 30 \\implies n^2 + nm + m^2 = 300$$For $(10, 10)$: $10^2 + (10)(10) + 10^2 = 300$. Hence <strong>$(10,10)$</strong>.'
  },

  // ============================================================================
  // QUESTIONS 40–46 · ELECTRICAL PROPERTIES & CNT DIAMETER
  // ============================================================================
  {
    id: 'MT15-Q40',
    numberLabel: 'Q40',
    year: '15 Batch · 2016',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Resistivity · Units of α',
    text: 'The units of temperature coefficient of resistivity is,',
    opts: [
      '$\\Omega\\ ^\\circ\\text{C}$',
      '$^\\circ\\text{C}\\ \\Omega^{-1}$',
      '$^\\circ\\text{C}^{-1}\\ \\Omega^{-1}$',
      '$\\Omega\\ ^\\circ\\text{C}^{-1}$',
      'None of these'
    ],
    ans: 4,
    hints: [
      'From ρ(T) = ρ₀ [1 + α(T − T₀)], the product α ΔT must be dimensionless.',
      'Therefore α has units of inverse temperature: °C⁻¹ or K⁻¹ (with no Ω factor).',
      'Check options (i)–(iv): every one includes Ω or Ω⁻¹, so none of them is correct.'
    ],
    exp: 'From $\\rho(T) = \\rho_0 [1 + \\alpha(T - T_0)]$, $\\alpha = \\frac{\\Delta\\rho}{\\rho_0 \\Delta T}$ has units of $^\\circ\\text{C}^{-1}$ (or $\\text{K}^{-1}$). Because options (i)–(iv) all include $\\Omega$ or $\\Omega^{-1}$, the answer is <strong>None of these</strong>.'
  },
  {
    id: 'MT15-Q41',
    numberLabel: 'Q41',
    year: '15 Batch · 2016',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Semiconductors · Donor Concentration',
    text: 'Determine the number density of donor atoms required to be added to an intrinsic semiconductor to produce an n-type semiconductor of conductivity $5\\ \\Omega^{-1}\\text{ cm}^{-1}$. Given the mobility of electrons is $3850\\text{ m}^2\\text{ V}^{-1}\\text{ s}^{-1}$. (Assume one electron per donor atom)',
    opts: [
      '$81 \\times 10^{16}\\text{ cm}^{-3}$',
      '$8.1 \\times 10^{16}\\text{ m}^{-3}$',
      '$8.1 \\times 10^{18}\\text{ m}^{-3}$',
      '$8.1 \\times 10^{15}\\text{ cm}^{-3}$',
      'None of the above'
    ],
    ans: 4,
    hints: [
      'Use σ = n e μ_e, and watch the units very carefully!',
      'Convert σ = 5 Ω⁻¹ cm⁻¹ = 500 Ω⁻¹ m⁻¹. With the printed μ_e = 3850 m² V⁻¹ s⁻¹:',
      'n = 500 / (1.602×10⁻¹⁹ × 3850) ≈ 8.11 × 10¹⁷ m⁻³ = 8.11 × 10¹¹ cm⁻³, which is not in (i)–(iv).'
    ],
    exp: 'Converting $\\sigma = 5\\ \\Omega^{-1}\\text{ cm}^{-1} = 500\\ \\Omega^{-1}\\text{ m}^{-1}$ and using the printed $\\mu_e = 3850\\text{ m}^2\\text{ V}^{-1}\\text{ s}^{-1}$:<br>$$n = \\frac{\\sigma}{e\\mu_e} = \\frac{500}{(1.602 \\times 10^{-19})(3850)} \\approx 8.11 \\times 10^{17}\\text{ m}^{-3} = 8.11 \\times 10^{11}\\text{ cm}^{-3}$$Since this does not match options (i)–(iv), strictly by the printed units the answer is <strong>None of the above</strong>. (Note: the printed $\\text{m}^2\\text{ V}^{-1}\\text{ s}^{-1}$ is likely a unit typo for $\\text{cm}^2\\text{ V}^{-1}\\text{ s}^{-1}$, which would give $8.1 \\times 10^{15}\\text{ cm}^{-3}$, option iv.)'
  },
  {
    id: 'MT15-Q42',
    numberLabel: 'Q42',
    year: '15 Batch · 2016',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Metals · Drift Velocity',
    text: 'What is the drift velocity of the free electrons of copper in an electric field of $0.5\\text{ Vm}^{-1}$? Given that the mobility of free electrons is $0.0035\\text{ m}^2\\text{ V}^{-1}\\text{ s}^{-1}$.',
    opts: [
      '$1.75 \\times 10^3\\text{ ms}^{-1}$',
      '$1.75 \\times 10^{-3}\\text{ ms}^{-1}$',
      '$1.75 \\times 10^3\\text{ cm s}^{-1}$',
      '$1.75 \\times 10^{-3}\\text{ cm s}^{-1}$',
      'None of the above'
    ],
    ans: 1,
    hints: [
      'Drift velocity is directly proportional to electric field: v_d = μ_e E.',
      'Both μ_e and E are already in SI units (m² V⁻¹ s⁻¹ and V m⁻¹).',
      'v_d = 0.0035 × 0.5 = 0.00175 m s⁻¹ = 1.75 × 10⁻³ m s⁻¹.'
    ],
    exp: 'Using $v_d = \\mu_e E$:<br>$$v_d = (0.0035\\text{ m}^2\\text{ V}^{-1}\\text{ s}^{-1})(0.5\\text{ V m}^{-1}) = 1.75 \\times 10^{-3}\\text{ m s}^{-1}$$Hence <strong>$1.75 \\times 10^{-3}\\text{ ms}^{-1}$</strong>.'
  },
  {
    id: 'MT15-Q43',
    numberLabel: 'Q43',
    year: '15 Batch · 2016',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Semiconductors · Thermal Excitation',
    text: 'What is the probability of an electron being thermally excited to conduction band in silicon at $25^\\circ\\text{C}$? (Band gap of silicon is $1.07\\text{ eV}$)',
    opts: [
      '$9.1 \\times 10^{10}$',
      '$9.1 \\times 10^{-10}$',
      '$0.91$',
      '$0.0091$',
      'None of the above'
    ],
    ans: 1,
    hints: [
      'For an intrinsic semiconductor, the Fermi level is at mid-gap, so E_c − E_F = E_g / 2 = 0.535 eV.',
      'At T = 25 °C = 298.15 K, k_B T = 8.617×10⁻⁵ × 298.15 ≈ 0.02569 eV.',
      'P ≈ exp(−E_g / (2 k_B T)) = exp(−0.535 / 0.02569) = exp(−20.82) ≈ 9.1 × 10⁻¹⁰.'
    ],
    exp: 'For intrinsic silicon, $E_c - E_F = E_g / 2 = 0.535\\text{ eV}$ and $k_B T = (8.617 \\times 10^{-5}\\text{ eV/K})(298.15\\text{ K}) \\approx 0.02569\\text{ eV}$:<br>$$f(E_c) \\approx \\exp\\!\\left(-\\frac{E_g}{2 k_B T}\\right) = \\exp\\!\\left(-\\frac{0.535}{0.02569}\\right) \\approx 9.05 \\times 10^{-10} \\approx 9.1 \\times 10^{-10}$$Hence <strong>$9.1 \\times 10^{-10}$</strong>.'
  },
  {
    id: 'MT15-Q44',
    numberLabel: 'Q44',
    year: '15 Batch · 2016',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Semiconductors · n-Type Properties',
    text: 'Which of the following are true about n-type semiconductors?<br><br>A. <i>Negatively charged</i><br>B. <i>Positively charged</i><br>C. <i>Produced when Indium is added as an impurity to Germanium</i><br>D. <i>Produced when phosphorous is added as an impurity to silicon</i>',
    opts: ['A & B', 'B & C', 'C & D', 'A & D', 'None of the above'],
    ans: 4,
    hints: [
      'Is an n-type semiconductor electrically charged overall? No — it is electrically neutral (extra electrons are balanced by positive donor ions).',
      'Indium (Group III) in Germanium produces a p-type semiconductor, so C is false.',
      'Only D (phosphorus, Group V, in silicon) is true, so none of the paired options (i)–(iv) is correct.'
    ],
    exp: 'An n-type semiconductor is <strong>electrically neutral</strong> (both A and B are false). Adding Indium (Group III) to Ge makes a p-type semiconductor (C is false). Only statement D (phosphorus, Group V, in Si) is true — which is not listed among the pairs (i)–(iv). Hence <strong>None of the above</strong>.'
  },
  {
    id: 'MT15-Q45',
    numberLabel: 'Q45',
    year: '15 Batch · 2016',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Semiconductors & Insulators · Band Theory',
    text: 'Which of the following are true for insulators and semiconductors?<br><br>A. <i>the electron band structures are the same except that the band gap for insulators is relatively wide</i><br>B. <i>at a given temperature, the larger the band gap, the lower the electrical conductivity</i><br>C. <i>increasing the temperature results in an enhancement of resistivity</i><br>D. <i>conductivity can be enhanced by increasing the concentration of impurities</i>',
    opts: ['A & B', 'B & C', 'C & D', 'A & D', 'None of the above'],
    ans: 0,
    hints: [
      'Both insulators and semiconductors have a filled valence band and empty conduction band separated by a band gap (wider in insulators) — A is true.',
      'A wider band gap means fewer thermally excited carriers at a given T, so lower conductivity — B is true.',
      'Increasing temperature decreases resistivity (C is false), and doping enhances semiconductor conductivity (D is not generally true for insulators).'
    ],
    exp: 'Statements <strong>A</strong> (same band structure topology with a wider band gap in insulators) and <strong>B</strong> (larger $E_g$ gives exponentially fewer carriers and lower conductivity) are both true for insulators and semiconductors. (C is false because heating lowers their resistivity.) Hence <strong>A & B</strong>.'
  },
  {
    id: 'MT15-Q46',
    numberLabel: 'Q46',
    year: '15 Batch · 2016',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Carbon Nanotubes · (10,10) Diameter',
    text: 'If the carbon–carbon bond length is $1.42\\text{ \\AA}$, the diameter of a $(10,10)$ type single wall carbon nano-tube is given by',
    opts: [
      '$\\frac{4.26}{\\pi}\\text{ nm}$',
      '$\\frac{4.26}{\\pi}\\text{ \\AA}$',
      '$4.26\\text{ \\AA}$',
      '$4.26\\text{ nm}$',
      'none of these'
    ],
    ans: 0,
    hints: [
      'From Q39, for a (10, 10) nanotube, d = 30r / π.',
      'Substitute r = 1.42 Å: d = (30 × 1.42) / π Å = 42.6 / π Å.',
      'Convert Ångströms to nanometers (1 nm = 10 Å): 42.6 / π Å = 4.26 / π nm.'
    ],
    exp: 'For a $(10, 10)$ SWCNT with $r = 1.42\\text{ \\AA}$:<br>$$d = \\frac{\\sqrt{3}\\,r}{\\pi}\\sqrt{10^2 + 10(10) + 10^2} = \\frac{30r}{\\pi} = \\frac{30 \\times 1.42}{\\pi}\\text{ \\AA} = \\frac{42.6}{\\pi}\\text{ \\AA} = \\frac{4.26}{\\pi}\\text{ nm}$$Hence <strong>$\\frac{4.26}{\\pi}\\text{ nm}$</strong>.'
  },

  // ============================================================================
  // QUESTIONS 47–60 · MECHANICAL PROPERTIES
  // ============================================================================
  {
    id: 'MT15-Q47',
    numberLabel: 'Q47',
    year: '15 Batch · 2016',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Elasticity · Hooke’s Law',
    text: 'A piece of copper originally $300\\text{ mm}$ long is pulled in tension with a stress of $275\\text{ MPa}$. What will be the resultant elongation, if the deformation is entirely elastic? $E = 275\\text{ GPa}$.',
    opts: ['$1\\text{ mm}$', '$300\\text{ mm}$', '$0.001\\text{ mm}$', '$0.3\\text{ mm}$', '$3\\text{ mm}$'],
    ans: 3,
    hints: [
      'Elastic strain is ε = σ / E.',
      'Convert units consistently: σ = 275 MPa = 0.275 GPa, so ε = 0.275 / 275 = 10⁻³.',
      'Elongation ΔL = ε L₀ = 10⁻³ × 300 mm = 0.3 mm.'
    ],
    exp: 'By Hooke’s law:<br>$$\\varepsilon = \\frac{\\sigma}{E} = \\frac{275 \\times 10^6\\text{ Pa}}{275 \\times 10^9\\text{ Pa}} = 10^{-3}$$<br>$$\\Delta L = \\varepsilon L_0 = 10^{-3} \\times 300\\text{ mm} = 0.3\\text{ mm}$$Hence <strong>$0.3\\text{ mm}$</strong>.'
  },
  {
    id: 'MT15-Q48',
    numberLabel: 'Q48',
    year: '15 Batch · 2016',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q48–Q49 (Fig. 2)',
    layoutTag: 'Poisson Effect (1/2) · Principal Strains',
    sharedGroupId: 'mt15_fig2',
    sharedTitle: 'Questions 48–49 · Figure 2 Isotropic Cube in Tension',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt15-fig2',
    diagramLabel: 'Figure 2 · Isotropic Cube Under Tensile Stress σ_z',
    diagramAlt: 'Isotropic cube subjected to tensile stress sigma_z along the z-axis, showing elongation along z and lateral contraction along x and y.',
    text: 'A cube made of an <u>isotropic</u> material is subjected to a tensile stress as shown in Figure 2. Which of the following is true about the strains ($\\varepsilon$) in different directions?',
    opts: [
      '$\\varepsilon_x = \\varepsilon_y = \\varepsilon_z$',
      '$\\varepsilon_x = \\varepsilon_y < \\varepsilon_z$',
      '$\\varepsilon_x = \\varepsilon_y > \\varepsilon_z$',
      '$\\varepsilon_x < \\varepsilon_y = \\varepsilon_z$',
      '$\\varepsilon_x > \\varepsilon_y = \\varepsilon_z$'
    ],
    ans: 1,
    hints: [
      'Tensile stress along z produces a positive (elongation) strain ε_z > 0.',
      'Due to the Poisson effect, the cube contracts equally in the lateral x and y directions (since it is isotropic): ε_x = ε_y < 0.',
      'Therefore ε_x = ε_y < ε_z.'
    ],
    exp: 'Under uniaxial tension along $z$, the axial strain $\\varepsilon_z$ is positive, while the lateral strains in an isotropic material are equal and negative ($\\varepsilon_x = \\varepsilon_y = -\\nu\\varepsilon_z < 0$). Therefore <strong>$\\varepsilon_x = \\varepsilon_y < \\varepsilon_z$</strong>.'
  },
  {
    id: 'MT15-Q49',
    numberLabel: 'Q49',
    year: '15 Batch · 2016',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q48–Q49 (Fig. 2)',
    layoutTag: 'Poisson Effect (2/2) · Poisson’s Ratio',
    sharedGroupId: 'mt15_fig2',
    sharedTitle: 'Questions 48–49 · Figure 2 Isotropic Cube in Tension',
    sharedContext: SHARED_FIG2_CONTEXT,
    diagram: 'mt15-fig2',
    diagramLabel: 'Figure 2 · Isotropic Cube Under Tensile Stress σ_z',
    diagramAlt: 'Isotropic cube subjected to tensile stress sigma_z along the z-axis, showing elongation along z and lateral contraction along x and y.',
    text: 'With reference to Figure 2, which of the following correctly defines Poisson’s ratio?',
    opts: [
      '$\\varepsilon_x / \\varepsilon_z$',
      '$\\varepsilon_x / \\varepsilon_y$',
      '$-\\varepsilon_x / \\varepsilon_z$',
      '$-\\varepsilon_x / \\varepsilon_y$',
      '$\\varepsilon_y / \\varepsilon_z$'
    ],
    ans: 2,
    hints: [
      'Poisson’s ratio ν is defined as the negative ratio of lateral strain to axial (longitudinal) strain.',
      'Here the load is applied along the z-axis (axial), and x and y are lateral directions.',
      'Therefore ν = −ε_x / ε_z = −ε_y / ε_z.'
    ],
    exp: 'Poisson’s ratio is $\\nu = -\\frac{\\varepsilon_{\\text{lateral}}}{\\varepsilon_{\\text{axial}}}$. Since the tensile stress is along $z$, <strong>$-\\varepsilon_x / \\varepsilon_z$</strong> correctly defines Poisson’s ratio.'
  },
  {
    id: 'MT15-Q50',
    numberLabel: 'Q50',
    year: '15 Batch · 2016',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Elasticity · Stiffness vs Strength',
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
      'Elastic modulus is E = σ / ε. Compare E_X = σ/ε and E_Y = σ/(2ε).',
      'So E_X = 2 E_Y — X is stiffer than Y.',
      'Elastic strain under a given stress tells us nothing about yield or ultimate strength, so we cannot deduce which is stronger.'
    ],
    exp: 'From Hooke’s law, $E_X = \\frac{\\sigma}{\\varepsilon}$ and $E_Y = \\frac{\\sigma}{2\\varepsilon} = \\frac{1}{2}E_X$, so <strong>Elastic modulus of X is greater than that of Y</strong>. Elastic stiffness does not determine strength, so (i) cannot be deduced.'
  },
  {
    id: 'MT15-Q51',
    numberLabel: 'Q51',
    year: '15 Batch · 2016',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Elasticity · Series Composite Rod',
    text: 'If the two rods in Question 50 are now joined firmly at their ends to form a combined rod of length $2L$, find the ‘elastic modulus’ of the combined rod.',
    opts: [
      '$\\sigma/\\varepsilon$',
      '$\\sigma/3\\varepsilon$',
      '$3\\sigma/\\varepsilon$',
      '$\\sigma\\pi D^2 / 4L\\varepsilon$',
      '$\\sigma\\pi D^2 / 12L\\varepsilon$'
    ],
    ans: 1,
    hints: [
      'In series, both rods carry the same stress σ: rod X elongates by εL and rod Y elongates by 2εL.',
      'Total elongation is ΔL = 3εL, so the exact combined strain over length 2L is (3εL)/(2L) = (3/2)ε, giving E_comb = 2σ/(3ε).',
      'Notice 2σ/(3ε) is not among the options — the exam key treated total strain as ε + 2ε = 3ε, yielding σ/(3ε).'
    ],
    exp: 'Under stress $\\sigma$, rod X elongates by $\\varepsilon L$ and rod Y by $2\\varepsilon L$, giving total elongation $\\Delta L = 3\\varepsilon L$. Exactly, the combined strain over length $2L$ is $\\varepsilon_{\\text{comb}} = \\frac{3\\varepsilon L}{2L} = \\frac{3}{2}\\varepsilon$, so $E_{\\text{comb}} = \\frac{2\\sigma}{3\\varepsilon}$. Because $\\frac{2\\sigma}{3\\varepsilon}$ is omitted from the printed options, the intended exam option (summing $\\varepsilon + 2\\varepsilon = 3\\varepsilon$ without dividing by $2$) is <strong>$\\sigma/3\\varepsilon$</strong>.'
  },
  {
    id: 'MT15-Q52',
    numberLabel: 'Q52',
    year: '15 Batch · 2016',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Elasticity · Intrinsic Property',
    text: 'A metal wire of radius $r$ and length $l$ has a Young’s modulus $E$. The Young’s modulus of a wire made of the same metal with <u>half</u> the radius and <u>double</u> the length will be',
    opts: ['$4E$', '$2E$', '$E$', '$E/2$', '$E/4$'],
    ans: 2,
    hints: [
      'Does Young’s modulus depend on the dimensions (radius or length) of a wire?',
      'Young’s modulus E is an intrinsic material property determined by interatomic bonding.',
      'Changing the geometry of the same metal leaves E unchanged.'
    ],
    exp: 'Young’s modulus $E$ is an <strong>intrinsic material property</strong> independent of specimen length or cross-sectional radius. For a wire of the same metal, it remains <strong>$E$</strong>.'
  },
  {
    id: 'MT15-Q53',
    numberLabel: 'Q53',
    year: '15 Batch · 2016',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Elasticity · Poisson Contraction Load',
    text: 'A tensile stress is applied along the axis of a cylindrical brass rod that has a diameter of $10\\text{ mm}$. Determine the load required to produce a $0.0025\\text{ mm}$ change in diameter if the deformation is entirely elastic. $E = 97\\text{ GPa}$; $\\nu = 0.34$',
    opts: ['$280\\text{ N}$', '$560\\text{ N}$', '$2800\\text{ N}$', '$5600\\text{ N}$', 'None of the above'],
    ans: 3,
    hints: [
      'Lateral strain magnitude: |ε_lat| = ΔD / D = 0.0025 / 10 = 2.5 × 10⁻⁴.',
      'Axial strain: ε_ax = |ε_lat| / ν = 2.5×10⁻⁴ / 0.34 ≈ 7.353 × 10⁻⁴, so σ = E ε_ax ≈ 71.32 MPa.',
      'Load F = σ × (π D² / 4) = 71.32×10⁶ × (π × 0.01² / 4) ≈ 5602 N ≈ 5600 N.'
    ],
    exp: 'The lateral strain magnitude is $|\\varepsilon_x| = \\frac{\\Delta D}{D} = \\frac{0.0025}{10} = 2.5 \\times 10^{-4}$, so the axial strain and stress are:<br>$$\\varepsilon_z = \\frac{|\\varepsilon_x|}{\\nu} = \\frac{2.5 \\times 10^{-4}}{0.34} \\approx 7.353 \\times 10^{-4}, \\qquad \\sigma = E\\varepsilon_z = 97 \\times 10^9 \\times 7.353 \\times 10^{-4} \\approx 71.32\\text{ MPa}$$Multiplying by the cross-sectional area $A = \\frac{\\pi(0.01\\text{ m})^2}{4} = 7.854 \\times 10^{-5}\\text{ m}^2$:<br>$$F = \\sigma A \\approx 5602\\text{ N} \\approx 5600\\text{ N}$$Hence <strong>$5600\\text{ N}$</strong>.'
  },
  {
    id: 'MT15-Q54',
    numberLabel: 'Q54',
    year: '15 Batch · 2016',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q54–Q59 (Fig. 3)',
    layoutTag: 'Stress–Strain Curves (1/6) · Strongest',
    sharedGroupId: 'mt15_fig3',
    sharedTitle: 'Questions 54–59 · Figure 3 Stress–Strain Diagrams',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt15-fig3',
    diagramLabel: 'Figure 3 · Stress–Strain Diagrams of 5 Different Materials',
    diagramAlt: 'Engineering stress-strain curves for five materials labeled (i) through (v).',
    text: 'Which material is the <u>strongest</u> of the five?',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    ans: 0,
    hints: [
      'Strength (ultimate tensile strength) is the maximum stress σ reached on the stress–strain curve.',
      'Compare the peak heights of curves (i) through (v) in Figure 3.',
      'Curve (i) reaches the highest stress peak.'
    ],
    exp: 'The strongest material has the highest ultimate tensile strength (maximum $\\sigma$). In Figure 3, curve <strong>(i)</strong> reaches the highest peak stress.'
  },
  {
    id: 'MT15-Q55',
    numberLabel: 'Q55',
    year: '15 Batch · 2016',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q54–Q59 (Fig. 3)',
    layoutTag: 'Stress–Strain Curves (2/6) · Most Ductile',
    sharedGroupId: 'mt15_fig3',
    sharedTitle: 'Questions 54–59 · Figure 3 Stress–Strain Diagrams',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt15-fig3',
    diagramLabel: 'Figure 3 · Stress–Strain Diagrams of 5 Different Materials',
    diagramAlt: 'Engineering stress-strain curves for five materials labeled (i) through (v).',
    text: 'Name the most ductile material among the five.',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    ans: 4,
    hints: [
      'Ductility is measured by the total plastic strain (elongation) before fracture.',
      'Look along the horizontal strain axis ε to see which curve extends farthest to the right.',
      'Curve (v) fractures at the largest strain.'
    ],
    exp: 'Ductility corresponds to the largest plastic strain at fracture along the horizontal $\\varepsilon$-axis. In Figure 3, curve <strong>(v)</strong> extends farthest to the right.'
  },
  {
    id: 'MT15-Q56',
    numberLabel: 'Q56',
    year: '15 Batch · 2016',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q54–Q59 (Fig. 3)',
    layoutTag: 'Stress–Strain Curves (3/6) · Highly Brittle',
    sharedGroupId: 'mt15_fig3',
    sharedTitle: 'Questions 54–59 · Figure 3 Stress–Strain Diagrams',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt15-fig3',
    diagramLabel: 'Figure 3 · Stress–Strain Diagrams of 5 Different Materials',
    diagramAlt: 'Engineering stress-strain curves for five materials labeled (i) through (v).',
    text: 'Which material is highly brittle?',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    ans: 1,
    hints: [
      'A highly brittle material fractures with almost no plastic deformation.',
      'Look for the curve that terminates abruptly right after its linear elastic region.',
      'Curve (ii) fractures at the smallest strain with virtually no yielding.'
    ],
    exp: 'A highly brittle material fractures abruptly with minimal plastic strain. In Figure 3, curve <strong>(ii)</strong> ends almost immediately after the elastic region at the smallest fracture strain.'
  },
  {
    id: 'MT15-Q57',
    numberLabel: 'Q57',
    year: '15 Batch · 2016',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q54–Q59 (Fig. 3)',
    layoutTag: 'Stress–Strain Curves (4/6) · Greatest Modulus',
    sharedGroupId: 'mt15_fig3',
    sharedTitle: 'Questions 54–59 · Figure 3 Stress–Strain Diagrams',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt15-fig3',
    diagramLabel: 'Figure 3 · Stress–Strain Diagrams of 5 Different Materials',
    diagramAlt: 'Engineering stress-strain curves for five materials labeled (i) through (v).',
    text: 'Which material has the greatest elastic modulus?',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    ans: 0,
    hints: [
      'Elastic modulus E is the slope (dσ/dε) of the initial linear elastic region.',
      'Compare the initial steepness of all five curves leaving the origin.',
      'Curve (i) has the steepest initial slope.'
    ],
    exp: 'Elastic modulus $E$ equals the slope of the initial linear elastic portion of the $\\sigma\\text{–}\\varepsilon$ curve. Curve <strong>(i)</strong> has the steepest initial slope.'
  },
  {
    id: 'MT15-Q58',
    numberLabel: 'Q58',
    year: '15 Batch · 2016',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q54–Q59 (Fig. 3)',
    layoutTag: 'Stress–Strain Curves (5/6) · Lowest Necking Point',
    sharedGroupId: 'mt15_fig3',
    sharedTitle: 'Questions 54–59 · Figure 3 Stress–Strain Diagrams',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt15-fig3',
    diagramLabel: 'Figure 3 · Stress–Strain Diagrams of 5 Different Materials',
    diagramAlt: 'Engineering stress-strain curves for five materials labeled (i) through (v).',
    text: 'Which material has the lowest necking point?',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    ans: 4,
    hints: [
      'Necking begins at the maximum (UTS) point of an engineering stress–strain curve, where the curve turns downward.',
      'Compare the stress level of the peak (necking onset) for the ductile curves (i), (iii), (iv), and (v).',
      'Curve (v) reaches its peak (necking point) at the lowest stress.'
    ],
    exp: 'Necking starts at the ultimate tensile strength (the peak where engineering stress begins to drop). Among the curves that neck, curve <strong>(v)</strong> has the lowest peak stress.'
  },
  {
    id: 'MT15-Q59',
    numberLabel: 'Q59',
    year: '15 Batch · 2016',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q54–Q59 (Fig. 3)',
    layoutTag: 'Stress–Strain Curves (6/6) · Toughest',
    sharedGroupId: 'mt15_fig3',
    sharedTitle: 'Questions 54–59 · Figure 3 Stress–Strain Diagrams',
    sharedContext: SHARED_FIG3_CONTEXT,
    diagram: 'mt15-fig3',
    diagramLabel: 'Figure 3 · Stress–Strain Diagrams of 5 Different Materials',
    diagramAlt: 'Engineering stress-strain curves for five materials labeled (i) through (v).',
    text: 'Name the toughest material among the five.',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    ans: 0,
    hints: [
      'Toughness is the total energy absorbed per unit volume up to fracture.',
      'Graphically, toughness equals the total area under the stress–strain curve.',
      'Curve (i) combines both the highest strength and large elongation, enclosing by far the largest area.'
    ],
    exp: 'Toughness is represented by the total area under the stress–strain curve up to fracture. Because curve <strong>(i)</strong> combines the highest strength with substantial ductility, it encloses the largest area.'
  },
  {
    id: 'MT15-Q60',
    numberLabel: 'Q60',
    year: '15 Batch · 2016',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q1–Q60',
    layoutTag: 'Mechanical Testing · Property Variability',
    text: 'It is required to determine the mechanical properties of a given metal rod. Five tensile testing specimens were prepared and subjected to tensile tests separately. Average values were calculated with the standard deviations for each of the required properties. Which of the following property is most likely to have the least standard deviation?',
    opts: [
      'Ultimate tensile strength',
      'Yield strength',
      'Percentage elongation',
      'Fracture strength',
      'Elastic modulus'
    ],
    ans: 4,
    hints: [
      'Distinguish between structure-sensitive and structure-insensitive mechanical properties.',
      'Yield strength, UTS, fracture strength, and % elongation depend strongly on dislocations, grain size, and surface flaws (high scatter).',
      'Elastic modulus depends almost exclusively on interatomic bonding, making it structure-insensitive with the smallest scatter.'
    ],
    exp: 'Unlike yield strength, UTS, fracture strength, and percentage elongation — which are structure-sensitive and vary noticeably with microstructural defects and specimen preparation — <strong>Elastic modulus</strong> is structure-insensitive (governed by interatomic bonding) and therefore exhibits the least standard deviation.'
  }
];
