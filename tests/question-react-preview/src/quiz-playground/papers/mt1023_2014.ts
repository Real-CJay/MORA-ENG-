import type { DataTableSpec, PlaygroundQuestion } from '../types';

const TABLE_MECHANICAL: DataTableSpec = {
  caption: 'Mechanical Properties of Five Engineering Materials (A–E)',
  headers: [
    'Material',
    'Yield Strength (MPa)',
    'Tensile Strength (MPa)',
    'Strain at Fracture',
    'Fracture Strength (MPa)',
    'Elastic Modulus (GPa)'
  ],
  rows: [
    ['A', '310', '340', '0.23', '265', '210'],
    ['B', '100', '120', '0.40', '105', '150'],
    ['C', '415', '550', '0.15', '500', '310'],
    ['D', '700', '850', '0.14', '720', '210'],
    ['E', 'Fractures before yielding', 'Fractures before yielding', 'Fractures before yielding', '650', '350']
  ]
};

const SHARED_TABLE_CONTEXT = 'Use the table below to answer questions 21 to 25.';
const SHARED_CELL_CONTEXT = 'Use the figure below to answer questions 26 to 30.';

export const MT1023_2014_QUESTIONS: PlaygroundQuestion[] = [
  // ============================================================================
  // QUESTIONS 1–3 · ATOMIC BONDING & QUANTUM NUMBERS
  // ============================================================================
  {
    id: 'MT13-Q1',
    numberLabel: 'Q1',
    year: '13 Batch · August 2014',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Atomic Bonding · Transition Metals',
    text: 'Possible type/s of bonding in a transition metal:',
    opts: [
      'Metallic only',
      'Covalent only',
      'Metallic and covalent',
      'Metallic and ionic',
      'Metallic and hydrogen'
    ],
    ans: 2,
    hints: [
      'Transition metals have delocalized s-band valence electrons plus partially filled d-orbitals.',
      'Delocalized electrons give metallic bonding, while directional overlap of unfilled d-orbitals adds another bond character.',
      'This combination produces both metallic and covalent bonding.'
    ],
    exp: 'Transition metals (such as Fe, Cr, W, and Ti) form <strong>metallic and covalent</strong> bonds: their delocalized $s$ electrons provide metallic bonding, while directional overlap of partially filled $d$-orbitals contributes significant covalent character (explaining their high melting points and stiffness).'
  },
  {
    id: 'MT13-Q2',
    numberLabel: 'Q2',
    year: '13 Batch · August 2014',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Quantum Numbers · Subsidiary l',
    text: 'If the principal quantum number for an element is 3, the maximum possible value for its subsidiary quantum number would be',
    opts: ['0', '1', '2', '3', '4'],
    ans: 2,
    hints: [
      'The subsidiary (azimuthal) quantum number is denoted by l.',
      'For a given principal quantum number n, l can take integer values from 0 up to n − 1.',
      'Substitute n = 3 into l_max = n − 1.'
    ],
    exp: 'For principal quantum number $n$, the subsidiary (azimuthal) quantum number $l$ takes integer values $0, 1, \\dots, n - 1$. For $n = 3$, $l \\in \\{0, 1, 2\\}$, so the maximum possible value is <strong>2</strong>.'
  },
  {
    id: 'MT13-Q3',
    numberLabel: 'Q3',
    year: '13 Batch · August 2014',
    unit: 'Atomic Bonding',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Atomic Bonding · Metallic Bond',
    text: 'Metallic bonds form when:',
    opts: [
      'Atoms of non-metals accept electrons from metallic atoms.',
      'Atoms of non-metals share electrons to form complete outer shells.',
      'The valence electrons of atoms form a ‘sea of electrons’ that binds the proton cores together',
      'Atoms of different electro-negativities in a molecule cause the molecule to form a dipole that bonds with other molecules',
      'None of the above is true'
    ],
    ans: 2,
    hints: [
      'Distinguish ionic (electron transfer), covalent (electron sharing), metallic (delocalized electrons), and dipole (secondary) bonding.',
      'In metals, valence electrons are not bound to any single atom.',
      'They form a delocalized “sea of electrons” holding the positive ion cores together.'
    ],
    exp: 'Metallic bonding arises when <strong>the valence electrons of atoms form a ‘sea of electrons’ that binds the proton cores together</strong>. (Option (i) describes ionic bonding, (ii) covalent bonding, and (iv) dipole–dipole secondary bonding.)'
  },

  // ============================================================================
  // QUESTIONS 4–14 · CRYSTAL STRUCTURE & DEFECTS
  // ============================================================================
  {
    id: 'MT13-Q4',
    numberLabel: 'Q4',
    year: '13 Batch · August 2014',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Crystal Defects · Interstitial',
    text: 'An interstitial is:',
    opts: [
      'a defect that involve several atoms and thus occur over a finite volume of a crystalline material',
      'a pair of point defects produced when an ion moves to create an interstitial site, leaving behind a vacancy',
      'a point defect produced when an atom is placed into the crystal at a site that is normally not a lattice point',
      'a defect produced by an atom moving from its position and leaving a vacant lattice site behind',
      'a surface defect caused by improper stacking sequence of close packed planes'
    ],
    ans: 2,
    hints: [
      'An interstitial is a 0D point defect involving an extra atom squeezed into a void space.',
      'Eliminate volume defects (i), Frenkel defects (ii), vacancies (iv), and stacking faults (v).',
      'It occurs when an atom occupies a site that is normally not a lattice point.'
    ],
    exp: 'An interstitial is <strong>a point defect produced when an atom is placed into the crystal at a site that is normally not a lattice point</strong>. (Option (ii) defines a Frenkel defect, (iv) a vacancy, and (v) a stacking fault.)'
  },
  {
    id: 'MT13-Q5',
    numberLabel: 'Q5',
    year: '13 Batch · August 2014',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Crystallography · Miller Indices',
    text: 'What are the miller indices of a plane that intersects the three axes x, y and z of a cubic unit cell at 0.25a, 0.5a and 0.75a respectively where ‘a’ is the lattice parameter of the lattice?',
    opts: ['(1/4 1/2 3/4)', '(4 2 4/3)', '(12, 6, 4)', '(12 6 4)', '[12 6 4]'],
    ans: 3,
    hints: [
      'Express intercepts in units of a: (1/4, 1/2, 3/4), then take reciprocals.',
      'Reciprocals are (4, 2, 4/3). Clear the fraction by multiplying by 3 to get integers.',
      'Miller indices of a plane use parentheses (h k l) with NO commas (square brackets denote directions).'
    ],
    exp: 'Intercepts in lattice units are $(\\frac{1}{4}, \\frac{1}{2}, \\frac{3}{4})$. Taking reciprocals gives $(4, 2, \\frac{4}{3})$. Multiplying by $3$ to clear fractions yields $(12, 6, 4)$, which in standard crystallographic plane notation (parentheses, no commas) is written as <strong>(12 6 4)</strong>.'
  },
  {
    id: 'MT13-Q6',
    numberLabel: 'Q6',
    year: '13 Batch · August 2014',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Polymers · Crystallinity',
    text: 'Majority of the polymers are __________ in nature.',
    opts: [
      'Crystalline',
      'Non-crystalline',
      'Semi-crystalline',
      'Amorphous',
      'Both (ii) and (iv)'
    ],
    ans: 2,
    hints: [
      'Long tangled polymer chains rarely achieve 100% crystallinity.',
      'Most engineering polymers contain both ordered crystalline lamellae and disordered amorphous regions.',
      'This mixed structure is called semi-crystalline.'
    ],
    exp: 'Because long-chain macromolecules cannot completely disentangle during cooling, the majority of polymers consist of crystalline regions embedded in an amorphous matrix — i.e., they are <strong>Semi-crystalline</strong>.'
  },
  {
    id: 'MT13-Q7',
    numberLabel: 'Q7',
    year: '13 Batch · August 2014',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Crystal Structure · HCP Void Fraction',
    text: 'What volume percentage of a hexagonal close packed structure will be usually void?',
    opts: ['74%', '26%', '68%', '32%', '23%'],
    ans: 1,
    hints: [
      'Recall the atomic packing factor (APF) of close-packed structures (HCP and FCC).',
      'APF for HCP is 0.74 (74% of the volume is occupied by atoms).',
      'Void percentage = 100% − 74%.'
    ],
    exp: 'A hexagonal close-packed (HCP) structure has an atomic packing factor $\\text{APF} = 0.74$ ($74\\%$ occupied by atoms). Therefore, the empty void volume percentage is:<br>$$100\\% - 74\\% = \\mathbf{26\\%}$$'
  },
  {
    id: 'MT13-Q8',
    numberLabel: 'Q8',
    year: '13 Batch · August 2014',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Allotropy · FCC to SC Volume Change',
    text: 'A hypothetical metal changes from FCC to simple cubic, on cooling below a certain temperature. What will happen to the volume of the metal, if the change in atomic radius is negligible?',
    opts: [
      'Volume will decrease on cooling',
      'Volume will increase on cooling',
      'Volume will remain the same',
      'Volume change will be negligible',
      'None of the above is true'
    ],
    ans: 1,
    hints: [
      'Compare the atomic packing factors (APF) of FCC (0.74) and simple cubic (0.52).',
      'For the same number of atoms and same atomic radius, total volume is inversely proportional to APF.',
      'Moving from a denser packing (0.74) to a looser packing (0.52) increases the volume.'
    ],
    exp: 'Since total atomic volume $V_{\\text{atoms}}$ is constant, bulk volume scales as $V = V_{\\text{atoms}} / \\text{APF}$. Moving from FCC ($\\text{APF} = 0.74$) to simple cubic ($\\text{APF} = 0.52$) gives:<br>$$\\frac{V_{\\text{SC}}}{V_{\\text{FCC}}} = \\frac{0.74}{0.52} \\approx 1.42$$Thus, the <strong>Volume will increase on cooling</strong>.'
  },
  {
    id: 'MT13-Q9',
    numberLabel: 'Q9',
    year: '13 Batch · August 2014',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Non-Crystalline · Amorphous Materials',
    text: 'Which of the following is/are usually <em>amorphous</em> at room temperature?',
    opts: [
      'water',
      'glass',
      'diamond',
      'all of the above',
      'only (i) and (ii)'
    ],
    ans: 4,
    hints: [
      'Amorphous materials lack long-range periodic atomic order.',
      'Diamond is a crystalline network solid; glass is an amorphous solid.',
      'Liquid water at room temperature also lacks long-range crystalline order.'
    ],
    exp: 'At room temperature, both liquid <strong>water</strong> and <strong>glass</strong> lack long-range periodic atomic order (amorphous), whereas diamond is a well-ordered cubic crystal. Hence <strong>only (i) and (ii)</strong>.'
  },
  {
    id: 'MT13-Q10',
    numberLabel: 'Q10',
    year: '13 Batch · August 2014',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Crystallography · BCC Close-Packed Direction',
    text: 'Close packed direction/s in a BCC structure:',
    opts: ['[100]', '[110]', '[111]', 'Both (i) & (ii)', 'Both (ii) & (iii)'],
    ans: 2,
    hints: [
      'In a BCC unit cell, atoms touch along the body diagonal (corner → body center → opposite corner).',
      'The cube edge [100] and face diagonal [110] have gaps between atoms.',
      'The body diagonal direction is [111].'
    ],
    exp: 'In a body-centered cubic (BCC) unit cell, atoms are in direct contact along the body diagonals ($\\langle 111 \\rangle$ family). Therefore, the close-packed direction is <strong>[111]</strong>.'
  },
  {
    id: 'MT13-Q11',
    numberLabel: 'Q11',
    year: '13 Batch · August 2014',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Crystallography · FCC Close-Packed Direction',
    text: 'Close packed direction/s in an FCC structure:',
    opts: ['[100]', '[110]', '[111]', 'Both (i) & (ii)', 'Both (ii) & (iii)'],
    ans: 1,
    hints: [
      'In an FCC unit cell, atoms touch along the face diagonals (corner → face center → opposite corner).',
      'A face diagonal runs from (0,0,0) to (1,1,0).',
      'That direction is [110].'
    ],
    exp: 'In a face-centered cubic (FCC) unit cell, atoms touch continuously along the face diagonals ($\\langle 110 \\rangle$ family). Therefore, the close-packed direction is <strong>[110]</strong>.'
  },
  {
    id: 'MT13-Q12',
    numberLabel: 'Q12',
    year: '13 Batch · August 2014',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Crystallography · BCC Close-Packed Planes',
    text: 'Close packed plane/s in a BCC structure:',
    opts: ['(100)', '(110)', '(111)', 'Both (i) & (ii)', 'None of the above'],
    ans: 4,
    hints: [
      'A true close-packed plane has hexagonal 2D packing (each atom touches 6 neighbors in the plane, planar density 90.7%).',
      'In BCC, the densest plane is (110), with planar packing fraction ~83.3% — NOT 90.7%.',
      'BCC has no truly close-packed planes.'
    ],
    exp: 'Although $\\{110\\}$ are the most densely packed planes in BCC ($\\approx 83.3\\%$ planar packing), BCC has <strong>no</strong> truly close-packed planes (which require $90.7\\%$ hexagonal packing). Hence <strong>None of the above</strong>.'
  },
  {
    id: 'MT13-Q13',
    numberLabel: 'Q13',
    year: '13 Batch · August 2014',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Crystallography · FCC Close-Packed Plane',
    text: 'Close packed plane/s in an FCC structure:',
    opts: ['(100)', '(110)', '(111)', 'Both (ii) & (iii)', 'None of the above'],
    ans: 2,
    hints: [
      'FCC is built by ABCABC stacking of close-packed hexagonal atomic layers.',
      'These layers cut the cubic axes at equal intercepts (1, 1, 1).',
      'Hence the close-packed planes are the {111} family.'
    ],
    exp: 'In an FCC crystal, the $\\{111\\}$ planes have hexagonal close packing ($90.7\\%$ planar packing density) with an $ABCABC\\dots$ stacking sequence. Thus, the close-packed plane is <strong>(111)</strong>.'
  },
  {
    id: 'MT13-Q14',
    numberLabel: 'Q14',
    year: '13 Batch · August 2014',
    unit: 'Crystal Structure',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Visual MCQ · Close-Packed Planes',
    text: 'Which of the following planes is/are close packed?',
    opts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)'],
    optDiagrams: ['mt13-q14-i', 'mt13-q14-ii', 'mt13-q14-iii', 'mt13-q14-iv', 'mt13-q14-v'],
    ans: 4,
    hints: [
      'A true close-packed 2D plane has hexagonal packing where every atom touches 6 in-plane neighbors (90.7% area coverage).',
      'Check the symmetry of (i), (ii), and (iii): all three are square-grid planes (4-fold symmetry), not hexagonal!',
      '(i) is FCC (100) (78.5%), (ii) is BCC (100) (58.9%), and (iii) is SC (100) (78.5%) — none is close-packed.'
    ],
    exp: 'A close-packed atomic plane requires hexagonal 6-fold coordination (planar packing fraction $\\frac{\\pi}{2\\sqrt{3}} \\approx 90.7\\%$). Here, (i) is FCC $(100)$ ($\\frac{\\pi}{4} \\approx 78.5\\%$), (ii) is BCC $(100)$ ($\\approx 58.9\\%$), and (iii) is SC $(100)$ ($\\frac{\\pi}{4} \\approx 78.5\\%$, identical square packing to (i) rotated by $45^\\circ$). Therefore, strictly speaking, <strong>(v) None of the above are close packed</strong>. <em>(Note: The informal Answers.pdf key lists (iii), which is a known discrepancy since square packing is not close-packed.)</em>'
  },

  // ============================================================================
  // QUESTIONS 15–20 · MECHANICAL PROPERTIES
  // ============================================================================
  {
    id: 'MT13-Q15',
    numberLabel: 'Q15',
    year: '13 Batch · August 2014',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Classification · Mechanical Properties',
    text: 'A property of a material that cannot be categorized as ‘mechanical’:',
    opts: [
      'hardness',
      'strength',
      'toughness',
      'neutron absorption',
      'shock absorption'
    ],
    ans: 3,
    hints: [
      'Mechanical properties describe a material’s response to applied forces or loads.',
      'Hardness, strength, toughness, and shock absorption all involve mechanical loading.',
      'Neutron absorption is a nuclear property.'
    ],
    exp: 'Hardness, strength, toughness, and shock absorption all describe how a material responds to mechanical forces. <strong>neutron absorption</strong> is a nuclear property, not a mechanical property.'
  },
  {
    id: 'MT13-Q16',
    numberLabel: 'Q16',
    year: '13 Batch · August 2014',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Tensile Test · Brittle Fracture',
    text: 'During a tensile test, a metal failed before it could reach its yield stress. What can be deduced about its deformation up to fracture?',
    opts: [
      'The deformation is completely plastic',
      'The deformation is completely elastic',
      'The deformation is originally elastic and followed by plastic',
      'The deformation is originally plastic and followed by elastic',
      'The deformation is completely viscoelastic'
    ],
    ans: 1,
    hints: [
      'Yield stress marks the onset of permanent (plastic) deformation.',
      'If fracture occurs before reaching the yield stress, no plastic deformation has occurred.',
      'Therefore, all deformation up to fracture was elastic.'
    ],
    exp: 'Plastic deformation begins only when the applied stress reaches the yield stress. Because the metal fractured before reaching its yield stress, <strong>The deformation is completely elastic</strong>.'
  },
  {
    id: 'MT13-Q17',
    numberLabel: 'Q17',
    year: '13 Batch · August 2014',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Tensile Test · Ductility Measures',
    text: '<em>Both percent elongation</em> and <em>percent reduction in area</em>, in a tensile test, measure a material’s',
    opts: ['toughness', 'hardness', 'ductility', 'elasticity', 'robustness'],
    ans: 2,
    hints: [
      'Percent elongation (%EL) and percent reduction in area (%RA) quantify how much plastic strain a specimen endures before fracture.',
      'The ability to undergo significant plastic deformation prior to fracture is a classic mechanical property.',
      'That property is ductility.'
    ],
    exp: 'Both percent elongation ($\\%\\text{EL}$) and percent reduction in area ($\\%\\text{RA}$) quantify the extent of plastic deformation a material sustains before fracture, which is the standard measure of <strong>ductility</strong>.'
  },
  {
    id: 'MT13-Q18',
    numberLabel: 'Q18',
    year: '13 Batch · August 2014',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Hardness Testing · Vickers Indenter',
    diagram: 'mt13-q18',
    diagramLabel: 'Hardness Testing Indenter & Impression',
    diagramAlt: 'Diamond pyramid indenter with 136 degree face angle and resulting square indentation with diagonals d1 and d prime 1.',
    text: 'The figure below is related to a method of hardness testing employed for metals. Identify this method.',
    opts: [
      'Brinell hardness',
      'Rockwell hardness',
      'Moh hardness',
      'Vickers hardness',
      'Knoop hardness'
    ],
    ans: 3,
    hints: [
      'Notice the 136° included angle between opposite faces of the pyramid indenter.',
      'Look at the top view: the indentation is a symmetric square with equal-scale diagonals d₁ and d′₁ (unlike Knoop’s elongated rhomb).',
      'A 136° square-based diamond pyramid indenter defines the Vickers hardness test.'
    ],
    exp: 'A square-based diamond pyramid indenter with a $136^\\circ$ angle between opposite faces, producing a square indentation whose diagonals $d_1$ and $d\'_1$ are measured, is the defining geometry of <strong>Vickers hardness</strong>.'
  },
  {
    id: 'MT13-Q19',
    numberLabel: 'Q19',
    year: '13 Batch · August 2014',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Mechanical Definitions · Malleability',
    text: 'A material that undergoes plastic deformation, <strong>only</strong> during compression can be called',
    opts: [
      'ductile',
      'malleable',
      'brittle',
      'fissile',
      'Both (i) and (ii) are correct'
    ],
    ans: 1,
    hints: [
      'Ductility refers to plastic deformation under tensile stress (drawing into wire).',
      'Malleability refers to plastic deformation under compressive stress (hammering or rolling into sheets).',
      'A material that deforms plastically only under compression is malleable.'
    ],
    exp: '<strong>malleable</strong> describes a material’s ability to deform plastically under compressive stress (e.g., hammering or rolling into thin sheets), whereas ductility specifically involves plastic deformation under tension.'
  },
  {
    id: 'MT13-Q20',
    numberLabel: 'Q20',
    year: '13 Batch · August 2014',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Tensile Test · Yield Strength',
    text: 'The stress at which plastic deformation begins in a metal is known as',
    opts: [
      'Proportionality limit',
      'Elastic modulus',
      'UTS',
      'Yield strength',
      'Fracture stress'
    ],
    ans: 3,
    hints: [
      'Proportionality limit is where Hooke’s law (linearity) ends, not necessarily where yielding begins.',
      'UTS is the maximum engineering stress.',
      'The onset of permanent (plastic) deformation defines the yield strength.'
    ],
    exp: 'The stress at which a metal transitions from elastic to permanent plastic deformation is called its <strong>Yield strength</strong>.'
  },

  // ============================================================================
  // QUESTIONS 21–25 · MECHANICAL PROPERTIES TABLE (MATERIALS A–E)
  // ============================================================================
  {
    id: 'MT13-Q21',
    numberLabel: 'Q21',
    year: '13 Batch · August 2014',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q21–Q25 (Table)',
    layoutTag: 'Property Table (1/5) · % Reduction in Area',
    sharedGroupId: 'mt13_table1',
    sharedTitle: 'Questions 21–25 · Mechanical Properties Table',
    sharedContext: SHARED_TABLE_CONTEXT,
    dataTable: TABLE_MECHANICAL,
    text: 'Which material will experience the greatest percent reduction in area?',
    opts: ['A', 'B', 'C', 'D', 'E'],
    ans: 1,
    hints: [
      'Percent reduction in area is a measure of ductility, just like strain at fracture.',
      'Compare the “Strain at Fracture” column across materials A–E.',
      'Material B has the largest strain at fracture (0.40).'
    ],
    exp: 'Percent reduction in area scales with ductility, which is indicated by the strain at fracture. Material <strong>B</strong> has the highest strain at fracture ($0.40$), so it will experience the greatest percent reduction in area.'
  },
  {
    id: 'MT13-Q22',
    numberLabel: 'Q22',
    year: '13 Batch · August 2014',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q21–Q25 (Table)',
    layoutTag: 'Property Table (2/5) · Strongest Material',
    sharedGroupId: 'mt13_table1',
    sharedTitle: 'Questions 21–25 · Mechanical Properties Table',
    sharedContext: SHARED_TABLE_CONTEXT,
    dataTable: TABLE_MECHANICAL,
    text: 'Which material is the strongest of the five?',
    opts: ['A', 'B', 'C', 'D', 'E'],
    ans: 3,
    hints: [
      'Strength is measured by tensile strength (and yield strength).',
      'Compare the Tensile Strength (MPa) column for A (340), B (120), C (550), D (850), and E (fracture 650).',
      'Material D has the highest tensile strength at 850 MPa.'
    ],
    exp: 'Comparing tensile strengths (and fracture strength for brittle material E), Material <strong>D</strong> has the highest strength ($\\text{UTS} = 850\\text{ MPa}$, $\\sigma_y = 700\\text{ MPa}$).'
  },
  {
    id: 'MT13-Q23',
    numberLabel: 'Q23',
    year: '13 Batch · August 2014',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q21–Q25 (Table)',
    layoutTag: 'Property Table (3/5) · Stiffest Material',
    sharedGroupId: 'mt13_table1',
    sharedTitle: 'Questions 21–25 · Mechanical Properties Table',
    sharedContext: SHARED_TABLE_CONTEXT,
    dataTable: TABLE_MECHANICAL,
    text: 'Which material is the stiffest of the five?',
    opts: ['A', 'B', 'C', 'D', 'E'],
    ans: 4,
    hints: [
      'Stiffness is quantified by the Elastic Modulus (Young’s modulus, E).',
      'Read the rightmost column “Elastic Modulus (GPa)” for A–E.',
      'Material E has the highest elastic modulus at 350 GPa.'
    ],
    exp: 'Stiffness is determined by the elastic modulus $E$. Material <strong>E</strong> has the highest elastic modulus ($350\\text{ GPa}$, compared to $310\\text{ GPa}$ for C and $210\\text{ GPa}$ for A and D). <em>(Note: Answers.pdf leaves Q23 blank as “-”; E is unambiguously verified from the table.)</em>'
  },
  {
    id: 'MT13-Q24',
    numberLabel: 'Q24',
    year: '13 Batch · August 2014',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q21–Q25 (Table)',
    layoutTag: 'Property Table (4/5) · Greatest Ductility',
    sharedGroupId: 'mt13_table1',
    sharedTitle: 'Questions 21–25 · Mechanical Properties Table',
    sharedContext: SHARED_TABLE_CONTEXT,
    dataTable: TABLE_MECHANICAL,
    text: 'Which material has the greatest ductility?',
    opts: ['A', 'B', 'C', 'D', 'E'],
    ans: 1,
    hints: [
      'Ductility is directly reflected by the strain at fracture.',
      'Check the “Strain at Fracture” column: A = 0.23, B = 0.40, C = 0.15, D = 0.14.',
      'Material B has the largest strain at fracture (0.40).'
    ],
    exp: 'Ductility is measured by strain at fracture. Material <strong>B</strong> exhibits the largest strain at fracture ($0.40$, or $40\\%$), giving it the greatest ductility.'
  },
  {
    id: 'MT13-Q25',
    numberLabel: 'Q25',
    year: '13 Batch · August 2014',
    unit: 'Mechanical Properties',
    section: 'Multiple Choice · Q21–Q25 (Table)',
    layoutTag: 'Property Table (5/5) · Brittle Material',
    sharedGroupId: 'mt13_table1',
    sharedTitle: 'Questions 21–25 · Mechanical Properties Table',
    sharedContext: SHARED_TABLE_CONTEXT,
    dataTable: TABLE_MECHANICAL,
    text: 'Which material is brittle?',
    opts: ['A', 'B', 'C', 'D', 'E'],
    ans: 4,
    hints: [
      'A brittle material fractures with little or no plastic deformation.',
      'Look at the table entry for Material E.',
      'Material E “Fractures before yielding” — classic brittle behavior.'
    ],
    exp: 'Material <strong>E</strong> fractures before yielding (zero plastic deformation prior to failure), which is the defining characteristic of a brittle material.'
  },

  // ============================================================================
  // QUESTIONS 26–30 · ELECTROCHEMICAL CELL & CORROSION
  // ============================================================================
  {
    id: 'MT13-Q26',
    numberLabel: 'Q26',
    year: '13 Batch · August 2014',
    unit: 'Degradation',
    section: 'Multiple Choice · Q26–Q30 (Cell Figure)',
    layoutTag: 'Electrochemical Cell (1/5) · Anode',
    sharedGroupId: 'mt13_electrochem_cell',
    sharedTitle: 'Questions 26–30 · Fe–Cu Electrochemical Cell',
    sharedContext: SHARED_CELL_CONTEXT,
    diagram: 'mt13-q26-cell',
    diagramLabel: 'Fe–Cu Electrochemical Cell (0.780 V)',
    diagramAlt: 'Electrochemical cell with Fe electrode in 1.0 M Fe2+ solution on the left and Cu electrode in 1.0 M Cu2+ solution on the right, separated by a membrane, with voltmeter reading 0.780 V.',
    text: 'In the electrochemical cell shown here, find the anode.',
    opts: ['Fe', 'Cu', 'Fe⁺⁺', 'Cu⁺⁺', 'Membrane'],
    ans: 0,
    hints: [
      'Oxidation (loss of electrons) occurs at the anode, which is the negative (−) terminal of a galvanic cell.',
      'Look at the arrows in the figure: Fe is releasing Fe²⁺ ions into solution and electrons flow away from Fe toward Cu.',
      'Therefore, the Fe electrode is the anode.'
    ],
    exp: 'At the left electrode, iron oxidizes ($\\text{Fe} \\to \\text{Fe}^{2+} + 2e^-$) and supplies electrons to the external circuit (negative terminal of the voltmeter). Thus, <strong>Fe</strong> is the anode.'
  },
  {
    id: 'MT13-Q27',
    numberLabel: 'Q27',
    year: '13 Batch · August 2014',
    unit: 'Degradation',
    section: 'Multiple Choice · Q26–Q30 (Cell Figure)',
    layoutTag: 'Electrochemical Cell (2/5) · Electrode Mass',
    sharedGroupId: 'mt13_electrochem_cell',
    sharedTitle: 'Questions 26–30 · Fe–Cu Electrochemical Cell',
    sharedContext: SHARED_CELL_CONTEXT,
    diagram: 'mt13-q26-cell',
    diagramLabel: 'Fe–Cu Electrochemical Cell (0.780 V)',
    diagramAlt: 'Fe–Cu galvanic cell showing Fe dissolving as Fe2+ and Cu2+ plating onto Cu.',
    text: 'What will happen to the mass of each metal in the cell?',
    opts: [
      'Mass of Fe decreases with time while the mass of Cu increases',
      'Mass of Fe increases with time while the mass of Cu decreases',
      'Mass of Fe decreases with time while the mass of Cu is unchanged',
      'Mass of Cu decreases with time while the mass of Fe is unchanged',
      'Mass of Fe increases with time while the mass of Cu is unchanged'
    ],
    ans: 0,
    hints: [
      'At the anode (Fe), solid metal dissolves into Fe²⁺ ions.',
      'At the cathode (Cu), Cu²⁺ ions from solution are reduced and plated onto the solid Cu electrode.',
      'So Fe loses mass and Cu gains mass.'
    ],
    exp: 'Iron dissolves anodically ($\\text{Fe} \\to \\text{Fe}^{2+} + 2e^-$) while copper plates out cathodically ($\\text{Cu}^{2+} + 2e^- \\to \\text{Cu}$). Hence, <strong>Mass of Fe decreases with time while the mass of Cu increases</strong>.'
  },
  {
    id: 'MT13-Q28',
    numberLabel: 'Q28',
    year: '13 Batch · August 2014',
    unit: 'Degradation',
    section: 'Multiple Choice · Q26–Q30 (Cell Figure)',
    layoutTag: 'Electrochemical Cell (3/5) · Standard Potential',
    sharedGroupId: 'mt13_electrochem_cell',
    sharedTitle: 'Questions 26–30 · Fe–Cu Electrochemical Cell',
    sharedContext: SHARED_CELL_CONTEXT,
    diagram: 'mt13-q26-cell',
    diagramLabel: 'Fe–Cu Electrochemical Cell (0.780 V)',
    diagramAlt: 'Fe–Cu galvanic cell with voltmeter reading 0.780 V.',
    text: 'Calculate the standard electrode potential of Fe, if the standard electrode potential of Cu is +0.340V.',
    opts: ['0.440V', '-0.440V', '0.780V', '-0.780V', '0.000V'],
    ans: 1,
    hints: [
      'Use E°_cell = E°_cathode − E°_anode.',
      'Here Cu is the cathode (+0.340 V), Fe is the anode, and E°_cell = 0.780 V.',
      'Solve 0.780 = 0.340 − E°_Fe.'
    ],
    exp: 'For a galvanic cell at standard $1.0\\text{ M}$ concentrations:<br>$$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{Cu}} - E^\\circ_{\\text{Fe}} \\implies 0.780 = (+0.340) - E^\\circ_{\\text{Fe}}$$<br>$$E^\\circ_{\\text{Fe}} = 0.340 - 0.780 = \\mathbf{-0.440\\text{ V}}$$'
  },
  {
    id: 'MT13-Q29',
    numberLabel: 'Q29',
    year: '13 Batch · August 2014',
    unit: 'Degradation',
    section: 'Multiple Choice · Q26–Q30 (Cell Figure)',
    layoutTag: 'Electrochemical Cell (4/5) · Galvanic Corrosion',
    sharedGroupId: 'mt13_electrochem_cell',
    sharedTitle: 'Questions 26–30 · Fe–Cu Electrochemical Cell',
    sharedContext: SHARED_CELL_CONTEXT,
    diagram: 'mt13-q26-cell',
    diagramLabel: 'Fe–Cu Electrochemical Cell (0.780 V)',
    diagramAlt: 'Fe–Cu galvanic couple.',
    text: 'In a galvanic couple between Fe and Cu, which metal/s will corrode?',
    opts: ['Fe', 'Cu', 'Both the metals', 'None of the metals', 'The membrane'],
    ans: 0,
    hints: [
      'In a galvanic couple, the more active (more negative electrode potential) metal becomes the anode.',
      'Corrosion (oxidation/dissolution) occurs at the anode.',
      'Fe (−0.440 V) is anodic to Cu (+0.340 V).'
    ],
    exp: 'Because Fe ($E^\\circ = -0.440\\text{ V}$) is more anodic than Cu ($E^\\circ = +0.340\\text{ V}$), <strong>Fe</strong> oxidizes and corrodes preferentially while Cu is cathodically protected.'
  },
  {
    id: 'MT13-Q30',
    numberLabel: 'Q30',
    year: '13 Batch · August 2014',
    unit: 'Degradation',
    section: 'Multiple Choice · Q26–Q30 (Cell Figure)',
    layoutTag: 'Electrochemical Cell (5/5) · SHE Reference',
    sharedGroupId: 'mt13_electrochem_cell',
    sharedTitle: 'Questions 26–30 · Fe–Cu Electrochemical Cell',
    sharedContext: SHARED_CELL_CONTEXT,
    diagram: 'mt13-q26-cell',
    diagramLabel: 'Fe–Cu Electrochemical Cell (0.780 V)',
    diagramAlt: 'Fe–Cu cell with Cu replaced by Standard Hydrogen Electrode (SHE).',
    text: 'In the given cell, if the Cu electrode is replaced with the SHE, what will be the reading on the voltmeter?',
    opts: ['0.440V', '-0.440V', '0.780V', '-0.780V', '0.000V'],
    ans: 0,
    hints: [
      'The Standard Hydrogen Electrode (SHE) has a defined standard potential of 0.000 V.',
      'In the diagram, Fe is at the (−) terminal and the right electrode (now SHE) is at the (+) terminal.',
      'Voltmeter reading = E(+) − E(−) = E°_SHE − E°_Fe = 0.000 − (−0.440) = +0.440 V.'
    ],
    exp: 'Replacing Cu at the positive ($+$) terminal with the SHE ($E^\\circ = 0.000\\text{ V}$) keeps Fe ($-0.440\\text{ V}$) as the anode at the negative ($-$) terminal. The voltmeter reads:<br>$$V = E^\\circ_{\\text{SHE}} - E^\\circ_{\\text{Fe}} = 0.000 - (-0.440) = \\mathbf{0.440\\text{ V}}$$<em>(Note: Answers.pdf lists −0.440V, which is the electrode potential of Fe rather than the voltmeter reading with SHE at the + terminal.)</em>'
  },

  // ============================================================================
  // QUESTIONS 31–40 · NUCLEAR MATERIALS & RADIOACTIVITY
  // ============================================================================
  {
    id: 'MT13-Q31',
    numberLabel: 'Q31',
    year: '13 Batch · August 2014',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Nuclear Materials · Fission Applications',
    text: 'Fission reactions take place in',
    opts: [
      'Nuclear reactors',
      'Nuclear bombs',
      'Hydrogen bombs',
      'All of the above',
      'Only in (i) and (ii)'
    ],
    ans: 3,
    hints: [
      'Nuclear reactors use controlled fission; atomic (nuclear) bombs use uncontrolled fission.',
      'How does a hydrogen (thermonuclear) bomb reach the extreme temperatures needed to ignite fusion?',
      'It uses a fission primary stage! So fission takes place in all three.'
    ],
    exp: 'Nuclear fission occurs in nuclear reactors (controlled), fission/atomic bombs (uncontrolled), and hydrogen (thermonuclear) bombs (which use a fission primary stage to trigger fusion). Thus, <strong>All of the above</strong>.'
  },
  {
    id: 'MT13-Q32',
    numberLabel: 'Q32',
    year: '13 Batch · August 2014',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Radioactivity · Half-Life',
    text: 'Activity of a radioactive isotope falls to 12.5% of its original value in 30 years. What is the half-life of the isotope?',
    opts: ['2.5 yrs.', '5 yrs.', '7.5 yrs.', '10 yrs.', '12.5 yrs.'],
    ans: 3,
    hints: [
      'Write 12.5% as a power of 1/2: 12.5% = 1/8 = (1/2)³.',
      'This means 3 half-lives have elapsed in 30 years.',
      'Divide 30 years by 3.'
    ],
    exp: 'Since $12.5\\% = \\frac{1}{8} = \\left(\\frac{1}{2}\\right)^3$, exactly $3$ half-lives elapse in $30\\text{ years}$:<br>$$t_{1/2} = \\frac{30\\text{ yrs}}{3} = \\mathbf{10\\text{ yrs.}}$$'
  },
  {
    id: 'MT13-Q33',
    numberLabel: 'Q33',
    year: '13 Batch · August 2014',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Radioactivity · Decay Constant',
    text: 'What is the radioactive decay constant of the isotope in question 32?',
    opts: ['0.277/ yr', '0.139/yr', '0.092/yr', '0.069/yr', '0.055/yr'],
    ans: 3,
    hints: [
      'Recall the relation between decay constant λ and half-life t_{1/2}: λ = ln(2) / t_{1/2}.',
      'Use ln(2) ≈ 0.693 and t_{1/2} = 10 yrs from Q32.',
      '0.693 / 10 ≈ 0.069/yr.'
    ],
    exp: 'Using $t_{1/2} = 10\\text{ yr}$ from Q32:<br>$$\\lambda = \\frac{\\ln 2}{t_{1/2}} = \\frac{0.6931}{10\\text{ yr}} \\approx \\mathbf{0.069/\\text{yr}}$$'
  },
  {
    id: 'MT13-Q34',
    numberLabel: 'Q34',
    year: '13 Batch · August 2014',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Nuclear Materials · Fission Facts',
    text: 'Which of the following is <strong>false</strong> about nuclear fission?',
    opts: [
      'Single nucleus splits into two heavy nuclei',
      'Does not give much energy as fusion',
      'Used in hydrogen devices',
      'Widely used in nuclear reactors',
      'Used in atom bombs'
    ],
    ans: 2,
    hints: [
      'Check each statement against standard introductory nuclear physics.',
      'Fission splits a heavy nucleus, releases less energy per unit mass than fusion, and powers reactors and atom bombs.',
      'In introductory courses, hydrogen devices are categorized as fusion rather than fission.'
    ],
    exp: 'In the introductory nuclear materials syllabus, hydrogen devices (H-bombs) are classified as nuclear <em>fusion</em> devices rather than fission devices, making <strong>Used in hydrogen devices</strong> the keyed false statement (matching Answers.pdf; note the syllabus contrast with Q31 where a fission trigger is counted).'
  },
  {
    id: 'MT13-Q35',
    numberLabel: 'Q35',
    year: '13 Batch · August 2014',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Nuclear Fusion · Energy Calculation',
    text: 'If fusion of two deuterium nuclei releases $6 \\times 10^{-13}\\text{ J}$ of energy, estimate the amount of energy released by 1kg of deuterium by fusion. Relative atomic mass of deuterium is 2.015 and Avogadro’s number is $6.023 \\times 10^{23}\\text{ g/mol}$.',
    opts: [
      '$18 \\times 10^{-13}\\text{ J}$',
      '$9 \\times 10^{-13}\\text{ J}$',
      '$18 \\times 10^{13}\\text{ J}$',
      '$9 \\times 10^{13}\\text{ J}$',
      'relative atomic masses of the fusion products should be known'
    ],
    ans: 3,
    hints: [
      'The energy per fusion of TWO deuterium nuclei is already given, so you do NOT need the product masses.',
      'Find the number of deuterium atoms in 1000 g: N = (1000 / 2.015) × 6.023 × 10²³ ≈ 2.99 × 10²⁶.',
      'Since each reaction consumes 2 nuclei, divide N by 2 and multiply by 6 × 10⁻¹³ J.'
    ],
    exp: 'Number of deuterium nuclei in $1\\text{ kg} = 1000\\text{ g}$:<br>$$N = \\frac{1000}{2.015} \\times 6.023 \\times 10^{23} \\approx 2.989 \\times 10^{26}\\text{ nuclei}$$Each fusion consumes $2$ nuclei, giving $N/2 \\approx 1.495 \\times 10^{26}$ reactions:<br>$$E = 1.495 \\times 10^{26} \\times 6 \\times 10^{-13}\\text{ J} \\approx 8.97 \\times 10^{13}\\text{ J} \\approx \\mathbf{9 \\times 10^{13}\\text{ J}}$$<em>(Note: Answers.pdf erroneously keys (v), overlooking that the energy per fusion pair is already provided directly.)</em>'
  },
  {
    id: 'MT13-Q36',
    numberLabel: 'Q36',
    year: '13 Batch · August 2014',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Radiation Shielding · Neutrons',
    text: 'Water is used as a radiation shielding material against neutron radiation because',
    opts: [
      'it absorbs the neutrons',
      'it scatters the neutrons',
      'it washes the neutrons away',
      'it neutralizes the neutrons',
      'both (ii) and (iv)'
    ],
    ans: 1,
    hints: [
      'Neutrons are electrically neutral, so they cannot be “neutralized”.',
      'Water is rich in light hydrogen nuclei (protons), whose mass nearly equals that of a neutron.',
      'Elastic collisions with hydrogen nuclei efficiently scatter and slow down fast neutrons.'
    ],
    exp: 'Water is rich in hydrogen nuclei (protons), which have nearly the same mass as neutrons. Fast neutrons lose energy rapidly through elastic collisions — i.e., <strong>it scatters the neutrons</strong>.'
  },
  {
    id: 'MT13-Q37',
    numberLabel: 'Q37',
    year: '13 Batch · August 2014',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Radiation Shielding · Half-Value Layer',
    text: '50cm thick concrete wall reduces the activity of a radioactive source to 50%. To what percent will 1.5m thick concrete reduce the activity?',
    opts: ['100%', '50%', '25%', '12.5%', '6.25%'],
    ans: 3,
    hints: [
      '50 cm is one half-value layer (HVL), reducing activity by a factor of 1/2.',
      'Convert 1.5 m to cm: 150 cm = 3 × 50 cm = 3 half-value layers.',
      'Remaining activity = 100% × (1/2)³.'
    ],
    exp: 'Since $50\\text{ cm}$ is one half-value layer ($\\text{HVL}$), a $1.5\\text{ m} = 150\\text{ cm}$ wall equals $150/50 = 3\\text{ HVLs}$:<br>$$\\frac{I}{I_0} = \\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8} = \\mathbf{12.5\\%}$$'
  },
  {
    id: 'MT13-Q38',
    numberLabel: 'Q38',
    year: '13 Batch · August 2014',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Nuclear Reactors · Moderator',
    text: 'What is the function of the moderator in a nuclear reactor?',
    opts: [
      'Absorption of neutrons',
      'Absorption of protons',
      'Slowing down neutrons',
      'Slowing down protons',
      'Both (i) and (iii)'
    ],
    ans: 2,
    hints: [
      'Control rods absorb neutrons; the moderator has a different job.',
      'Fission produces fast neutrons, but U-235 fissions most efficiently with slow (thermal) neutrons.',
      'The moderator slows fast neutrons down without absorbing them.'
    ],
    exp: 'The moderator (e.g., water, heavy water, or graphite) is responsible for <strong>Slowing down neutrons</strong> from fast energies to thermal energies so they can efficiently sustain $^{235}\\text{U}$ fission.'
  },
  {
    id: 'MT13-Q39',
    numberLabel: 'Q39',
    year: '13 Batch · August 2014',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Nuclear Reactors · Coolant Properties',
    text: 'Desirable property/properties of a coolant of a nuclear reactor:',
    opts: [
      'High thermal capacity',
      'Low thermal conductivity',
      'Low neutron absorption',
      'All of the above',
      'Only (i) and (iii)'
    ],
    ans: 4,
    hints: [
      'A coolant must carry heat away efficiently — so it needs HIGH thermal capacity and HIGH (not low) thermal conductivity.',
      'It must also not waste neutrons needed for the chain reaction.',
      'Therefore, (i) and (iii) are desirable, while (ii) is undesirable.'
    ],
    exp: 'A reactor coolant should have <strong>high thermal capacity</strong> (to absorb large amounts of heat), <strong>high</strong> thermal conductivity (so (ii) is undesirable), and <strong>low neutron absorption</strong> (to preserve neutron economy). Hence <strong>Only (i) and (iii)</strong>.'
  },
  {
    id: 'MT13-Q40',
    numberLabel: 'Q40',
    year: '13 Batch · August 2014',
    unit: 'Functional Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Radioactivity · Units',
    text: 'Curie and Becquerel are units of',
    opts: [
      'Radioactive decay constant',
      'Activity of radioisotopes',
      'Linear absorption coefficient',
      'Mass absorption coefficient',
      'Atomic weight'
    ],
    ans: 1,
    hints: [
      '1 Becquerel (Bq) = 1 nuclear disintegration per second.',
      '1 Curie (Ci) = 3.7 × 10¹⁰ Bq.',
      'Disintegrations per second measures the activity of a radioisotope.'
    ],
    exp: 'Both the Becquerel ($1\\text{ Bq} = 1\\text{ decay/s}$) and the Curie ($1\\text{ Ci} = 3.7 \\times 10^{10}\\text{ Bq}$) are units of the <strong>Activity of radioisotopes</strong>.'
  },

  // ============================================================================
  // QUESTIONS 41–46 · ELECTRICAL PROPERTIES & SEMICONDUCTORS
  // ============================================================================
  {
    id: 'MT13-Q41',
    numberLabel: 'Q41',
    year: '13 Batch · August 2014',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Semiconductors · n-Type Carriers',
    text: 'In <em>n</em>-type semiconductors, number of holes __________ number of electrons.',
    opts: [
      'is equal to the',
      'is greater than the',
      'is less than the',
      'is twice as the',
      'is not related to the'
    ],
    ans: 2,
    hints: [
      'In n-type semiconductors, donor impurities supply excess conduction electrons.',
      'Electrons are the majority carriers and holes are the minority carriers.',
      'Therefore, the number of holes is less than the number of electrons.'
    ],
    exp: 'In an $n$-type semiconductor, electrons are the majority carriers and holes are the minority carriers ($p \\ll n$). Therefore, the number of holes <strong>is less than the</strong> number of electrons.'
  },
  {
    id: 'MT13-Q42',
    numberLabel: 'Q42',
    year: '13 Batch · August 2014',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Semiconductors · n-Type Dopants',
    text: 'Example for a doping element in n- type semiconductor',
    opts: ['Boron', 'Aluminium', 'Gallium', 'Indium', 'Antimony'],
    ans: 4,
    hints: [
      'n-type doping of Si or Ge requires a Group V (pentavalent) donor element such as P, As, or Sb.',
      'Boron, Aluminium, Gallium, and Indium are all Group III (trivalent) p-type acceptors.',
      'Antimony (Sb) is in Group V.'
    ],
    exp: 'Boron, aluminium, gallium, and indium are Group III (trivalent) acceptors used for $p$-type doping. <strong>Antimony</strong> ($\\text{Sb}$) is a Group V (pentavalent) donor used to create $n$-type semiconductors.'
  },
  {
    id: 'MT13-Q43',
    numberLabel: 'Q43',
    year: '13 Batch · August 2014',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Semiconductors · p-n Junction I-V',
    text: 'The relationship between current (I) and applied voltage (V) across a p-n junction:',
    opts: [
      'follows Ohm ’s law',
      'is linear',
      'is nonlinear',
      'discontinuous',
      'none of the above is correct'
    ],
    ans: 2,
    hints: [
      'A p-n junction acts as a diode (rectifier), conducting easily in forward bias and blocking current in reverse bias.',
      'Its I–V characteristic is exponential: I = I₀(e^(qV/kT) − 1).',
      'An exponential curve is nonlinear.'
    ],
    exp: 'A $p$-$n$ junction obeys the Shockley diode equation $I = I_0\\left(e^{qV/kT} - 1\\right)$, which is exponential and rectifying — hence it <strong>is nonlinear</strong>.'
  },
  {
    id: 'MT13-Q44',
    numberLabel: 'Q44',
    year: '13 Batch · August 2014',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Electrical Properties · Superconductivity',
    text: 'The electrical resistance of some metals or compounds becomes zero under certain conditions. This phenomenon is known as',
    opts: [
      'semi conductivity',
      'supra conductivity',
      'superior conductivity',
      'superconductivity',
      'none of the above'
    ],
    ans: 3,
    hints: [
      'Below a critical temperature Tc, certain materials exhibit exactly zero DC electrical resistance.',
      'This phenomenon also expels magnetic fields (Meissner effect).',
      'It is called superconductivity.'
    ],
    exp: 'The complete disappearance of electrical resistance in certain metals and compounds below a critical temperature $T_c$ is known as <strong>superconductivity</strong>.'
  },
  {
    id: 'MT13-Q45',
    numberLabel: 'Q45',
    year: '13 Batch · August 2014',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Semiconductors · Depletion Region',
    text: 'Further recombination of electrons and holes is not possible after the formation of depletion region in a p-n junction. This is because',
    opts: [
      'Diffusion of electrons towards the junction will be repelled by the negative ions within the p-type crystal',
      'Diffusion of holes towards the junction will be repelled by the positive ions within the n-type crystal',
      'Diffusion of electrons towards the junction will be repelled by the negative ions within the n-type crystal',
      'Both (i) and (ii)',
      'Both (i) and (iii)'
    ],
    ans: 3,
    hints: [
      'In the depletion region, uncovered acceptor ions on the p-side are negatively charged, and uncovered donor ions on the n-side are positively charged.',
      'Negative acceptor ions on the p-side repel diffusing electrons; positive donor ions on the n-side repel diffusing holes.',
      'Both (i) and (ii) are true.'
    ],
    exp: 'Once the depletion region forms, immobile negative acceptor ions on the $p$-side repel electrons diffusing from the $n$-side, and immobile positive donor ions on the $n$-side repel holes diffusing from the $p$-side. Hence <strong>Both (i) and (ii)</strong>.'
  },
  {
    id: 'MT13-Q46',
    numberLabel: 'Q46',
    year: '13 Batch · August 2014',
    unit: 'Electrical Properties',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Semiconductors · Carrier Drift',
    text: 'In a semiconductor, under the influence of an external electric field,',
    opts: [
      'Electrons move within the conduction band in the direction of the electric field.',
      'Holes move within the valence band in the direction of the electric field',
      'Holes move within the valence band and conduction band in the direction of the electric field.',
      'Holes move within the conduction band in the direction of the electric field.',
      'All of the above happen'
    ],
    ans: 1,
    hints: [
      'Electrons carry negative charge, so they drift OPPOSITE to the electric field (in the conduction band).',
      'Holes behave as positive charges, so they drift IN the direction of the electric field.',
      'Holes exist in the valence band, not the conduction band.'
    ],
    exp: 'Negatively charged electrons in the conduction band drift opposite to the electric field, while positively charged <strong>Holes move within the valence band in the direction of the electric field</strong>.'
  },

  // ============================================================================
  // QUESTIONS 47–50 · CARBON NANOTUBES (NANOTECHNOLOGY)
  // ============================================================================
  {
    id: 'MT13-Q47',
    numberLabel: 'Q47',
    year: '13 Batch · August 2014',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Carbon Nanotubes · Metallic Condition',
    text: 'Carbon nanotube with, which one of the following chiral indexes, is a good electrical conductor?',
    opts: ['(10, 5)', '(10, 10)', '(10, 9)', '(10, 0)', '(0, 10)'],
    ans: 1,
    hints: [
      'A single-walled carbon nanotube (n, m) is metallic (good conductor) when (n − m) is a multiple of 3.',
      'Compute n − m for each option: 5, 0, 1, 10, −10.',
      'Only (10, 10) gives n − m = 0 (an armchair metallic nanotube).'
    ],
    exp: 'A carbon nanotube $(n, m)$ is metallic when $n - m$ is a multiple of $3$. Checking all options: $10 - 5 = 5$, $10 - 10 = 0$ (multiple of $3$), $10 - 9 = 1$, $10 - 0 = 10$, $0 - 10 = -10$. Only armchair <strong>(10, 10)</strong> is metallic and a good electrical conductor.'
  },
  {
    id: 'MT13-Q48',
    numberLabel: 'Q48',
    year: '13 Batch · August 2014',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Carbon Nanotubes · Optical Activity',
    text: 'Carbon nanotube with, which one of the following chiral indexes, is optically active?',
    opts: ['(10, 5)', '(10, 10)', '(10, 9)', '(10, 0)', '(0, 10)'],
    ans: 0,
    hints: [
      'Optical activity requires chirality (lack of mirror symmetry).',
      'Armchair (n = m) and zigzag (m = 0 or n = 0) nanotubes are achiral (have mirror planes).',
      'Chiral nanotubes have n ≠ m and n, m ≠ 0 — e.g., (10, 5) (and also (10, 9)).'
    ],
    exp: 'A carbon nanotube is optically active when it is chiral ($n \\neq m$ and $n, m \\neq 0$, lacking mirror symmetry). Armchair $(10, 10)$ and zigzag $(10, 0)$ / $(0, 10)$ are achiral. <strong>(10, 5)</strong> is chiral and optically active. <em>(Note: (10, 9) is also chiral/optically active; Answers.pdf lists “1 and 3 and 5”, though (0, 10) is actually zigzag/achiral.)</em>'
  },
  {
    id: 'MT13-Q49',
    numberLabel: 'Q49',
    year: '13 Batch · August 2014',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Carbon Nanotubes · Symmetry & Properties',
    text: 'Which of the following statement/s about carbon nanotubes is/are true?',
    opts: [
      '(10,5) carbon nanotubes has no mirror symmetry',
      '(19, 0) carbon nanotubes has only one mirror plane',
      '(19,3) carbon nanotubes are not semiconductors',
      '(19,19) carbon nanotubes are not metallic',
      'All the above statements are true'
    ],
    ans: 0,
    hints: [
      'Check (19, 19): n = m is armchair, which IS metallic (so iv is false).',
      'Check (19, 3): 19 − 3 = 16, not divisible by 3, so it IS a semiconductor (so iii is false).',
      'Check (10, 5): it is a chiral nanotube, so it has no mirror symmetry (i is true).'
    ],
    exp: 'Because $(10, 5)$ has $n \\neq m$ and $m \\neq 0$, it is a chiral nanotube and therefore <strong>(10,5) carbon nanotubes has no mirror symmetry</strong>. (By contrast, $(19,0)$ has multiple mirror planes, $(19,3)$ has $19-3=16 \\not\\equiv 0 \\pmod 3$ so it is semiconducting, and $(19,19)$ is armchair metallic.)'
  },
  {
    id: 'MT13-Q50',
    numberLabel: 'Q50',
    year: '13 Batch · August 2014',
    unit: 'Nanotechnology',
    section: 'Multiple Choice · Q1–Q50',
    layoutTag: 'Carbon Nanotubes · Chiral Angle',
    text: 'Carbon nanotube with the lowest chiral angle (angle of helicity)?',
    opts: ['(10, 5)', '(10, 10)', '(10, 9)', '(10, 0)', '(0, 10)'],
    ans: 3,
    hints: [
      'The chiral angle θ is defined by tan(θ) = √3·m / (2n + m) for 0° ≤ θ ≤ 30°.',
      'Armchair (n, n) has the maximum chiral angle θ = 30°.',
      'Zigzag (n, 0) has m = 0, giving θ = 0°.'
    ],
    exp: 'The chiral angle is given by $\\tan\\theta = \\frac{\\sqrt{3}\\,m}{2n + m}$. For zigzag <strong>(10, 0)</strong>, $m = 0 \\implies \\theta = 0^\\circ$, which is the lowest possible chiral angle (compared to $19.1^\\circ$ for $(10,5)$, $28.3^\\circ$ for $(10,9)$, and $30^\\circ$ for $(10,10)$).'
  }
];
