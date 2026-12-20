import type { PlaygroundQuestion } from '../types';

const Q1_2_GIVEN = [
  'Overhang $AB = 2\\text{ m}$, spans $BC = 3\\text{ m}$, $CD = 2\\text{ m}$',
  'Simple supports at $B$ and $D$',
  'Downward loads: $20\\text{ kN}$ at $A$, $40\\text{ kN}$ at $C$'
];

const Q3_4_GIVEN = [
  'Cantilever beam $AB$ of length $L$ fixed at $A$',
  'Triangular downward load: $0$ at $A$ to $2w_0 / \\text{unit length}$ at $B$',
  'Sign convention: Hogging ($+$), Sagging ($-$)'
];

const Q9_12_GIVEN = [
  'Outer height $= 100\\text{ mm}$, outer width $= 50\\text{ mm}$',
  'Uniform wall thickness $t = 10\\text{ mm}$ (web & both flanges)',
  'Origin $O$ at bottom-left ($Y$ along left edge, $X$ along bottom)',
  'Centroid $C$ with centroidal axes $X\'$ and $Y\'$'
];

const Q13_14_CONTEXT =
  'For Question 13 and Question 14, you may use the following information on plane areas:\n(i) Solid circular area of radius $R$: polar second moment of area $I_{zz} = \\frac{\\pi R^4}{2}$ (so $I_{xx} = I_{yy} = \\frac{\\pi R^4}{4}$).\n(ii) Semicircular area of radius $R$: centroid $C$ lies at distance $OC = \\frac{4R}{3\\pi}$ from the diameter centre $O$.';

const Q15_18_GIVEN = [
  'Pin support at $A$, roller support at $J$ on vertical wall',
  'Top chord $A\\text{–}B\\text{–}C\\text{–}D\\text{–}E$: $4 \\times 1\\text{ m}$ bays',
  'Bottom chord $J\\text{–}H\\text{–}G\\text{–}F\\text{–}E$ inclined at $\\angle DEJ = 30^\\circ$',
  'Downward loads: $1\\text{ kN}$ at $B, C, D, E$; $5\\text{ kN}$ at $H, G$'
];

export const ME1032_2015_QUESTIONS: PlaygroundQuestion[] = [
  // ===========================================================================
  // SECTION A — STATICS (Q1–Q20, MCQ)
  // ===========================================================================
  {
    id: 'ME14-Q1',
    numberLabel: 'Q1',
    year: '2015 · 14 Batch',
    unit: 'Shear Force & Bending Moment',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q1 · Overhanging Beam Max Shear',
    kind: 'mcq',
    sharedGroupId: 'me14-q1-2',
    sharedTitle: 'Questions 1–2 · Figure Q1 Overhanging Beam ABCD',
    sharedContext:
      'Refer to the overhanging beam $ABCD$ supported at $B$ and $D$ shown in Figure Q1 to answer Questions 1 and 2.',
    diagram: 'me14-q1-2',
    diagramLabel: 'Figure Q1 · Overhanging Beam ABCD',
    diagramAlt:
      'Horizontal overhanging beam ABCD supported at B and D with AB = 2 m, BC = 3 m, CD = 2 m, carrying downward point loads of 20 kN at A and 40 kN at C.',
    givenData: Q1_2_GIVEN,
    text: 'The absolute maximum shear force of the loaded beam shown in Figure Q1 is,',
    opts: ['24 kN', '20 kN', '16 kN', '44 kN', '40 kN'],
    ans: 0,
    hints: [
      'Take moments about support $B$ to find the upward reaction $R_D$, then use vertical equilibrium $\\sum F_y = 0$ to obtain $R_B$.',
      'Walk from left ($A$) to right ($D$) adding vertical forces to find the constant shear force on each segment $AB$, $BC$, and $CD$.',
      'Compare $|-20\\text{ kN}|$, $|+24\\text{ kN}|$, and $|-16\\text{ kN}|$ to select the absolute maximum shear force.'
    ],
    exp: 'First determine the support reactions $R_B$ and $R_D$:<br>• Moments about $B$ ($\\sum M_B = 0$, clockwise positive):<br>$$-20(2) + 40(3) - R_D(5) = 0 \\implies 5R_D = 80 \\implies R_D = 16\\text{ kN}\\;(\\uparrow)$$<br>• Vertical equilibrium ($\\sum F_y = 0$):<br>$$R_B + R_D = 20 + 40 = 60 \\implies R_B = 44\\text{ kN}\\;(\\uparrow)$$<br><br>Now evaluate the shear force along each segment (left to right, upward positive):<br>• Segment $AB$: $V_{AB} = -20\\text{ kN}$<br>• Segment $BC$: $V_{BC} = -20 + 44 = +24\\text{ kN}$<br>• Segment $CD$: $V_{CD} = +24 - 40 = -16\\text{ kN}$<br><br>The absolute maximum shear force is $\\max(|-20|, |+24|, |-16|) = \\mathbf{24\\text{ kN}}$ — option <strong>(A)</strong>.'
  },
  {
    id: 'ME14-Q2',
    numberLabel: 'Q2',
    year: '2015 · 14 Batch',
    unit: 'Shear Force & Bending Moment',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q1 · Point of Contraflexure',
    kind: 'mcq',
    sharedGroupId: 'me14-q1-2',
    sharedTitle: 'Questions 1–2 · Figure Q1 Overhanging Beam ABCD',
    sharedContext:
      'Refer to the overhanging beam $ABCD$ supported at $B$ and $D$ shown in Figure Q1 to answer Questions 1 and 2.',
    diagram: 'me14-q1-2',
    diagramLabel: 'Figure Q1 · Overhanging Beam ABCD',
    diagramAlt:
      'Horizontal overhanging beam ABCD supported at B and D with AB = 2 m, BC = 3 m, CD = 2 m, carrying downward point loads of 20 kN at A and 40 kN at C.',
    givenData: Q1_2_GIVEN,
    text: 'For the loading system shown in Figure Q1 above, the distance to the point of contraflexure from support B is,',
    opts: ['3.33 m', '2.5 m', '1.67 m', '1.33 m', '3.67 m'],
    ans: 2,
    hints: [
      'A point of contraflexure occurs where the bending moment changes sign, i.e., $M(x) = 0$.',
      'At support $B$, the $20\\text{ kN}$ overhang creates a hogging moment of $40\\text{ kNm}$; at $C$, the moment is sagging ($+32\\text{ kNm}$), so contraflexure lies between $B$ and $C$.',
      'Write $M(d) = -20(2 + d) + 44d = 0$ for distance $d$ to the right of $B$ and solve for $d$.'
    ],
    exp: 'Let $d$ be the distance measured to the right from support $B$ within span $BC$ ($0 \\le d \\le 3\\text{ m}$). Using the reactions $R_B = 44\\text{ kN}$ and $R_D = 16\\text{ kN}$ from Q1, the sagging bending moment at distance $d$ from $B$ is:<br>$$M(d) = -20(2 + d) + 44d = -40 + 24d$$<br>At the point of contraflexure, $M(d) = 0$:<br>$$24d - 40 = 0 \\implies d = \\frac{40}{24} = \\frac{5}{3} \\approx \\mathbf{1.67\\text{ m}}$$<br>(Check: $M_B = -40\\text{ kNm}$ hogging and $M_C = R_D \\times 2 = +32\\text{ kNm}$ sagging, confirming $M = 0$ lies inside $BC$ at $1.67\\text{ m}$ from $B$.) This matches option <strong>(C)</strong>.'
  },
  {
    id: 'ME14-Q3',
    numberLabel: 'Q3',
    year: '2015 · 14 Batch',
    unit: 'Shear Force & Bending Moment',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q3 · Triangular Load Cantilever BM',
    kind: 'mcq',
    sharedGroupId: 'me14-q3-4',
    sharedTitle: 'Questions 3–4 · Figure Q3 Cantilever with Triangular Load',
    sharedContext:
      'A cantilever beam of length $L$, is loaded with a uniformly varying load as shown in Figure Q3. Sign convention: Hogging moments positive ($+$), Sagging moments negative ($-$).',
    diagram: 'me14-q3-4',
    diagramLabel: 'Figure Q3 · Cantilever Beam with Triangular Load',
    diagramAlt:
      'Cantilever beam AB of length L fixed at left wall A carrying a downward uniformly varying triangular load from 0 at A to 2w0 per unit length at free end B, with sign convention hogging positive and sagging negative.',
    givenData: Q3_4_GIVEN,
    text: 'A cantilever beam of length $L$, is loaded with a uniformly varying load as shown in Figure Q3. The bending moment at a distance $L/2$ from the fixed end is',
    opts: [
      '$\\dfrac{w_0 L^2}{6}$',
      '$\\dfrac{3w_0 L}{4}$',
      '$\\dfrac{3w_0 L^2}{4}$',
      '$-\\dfrac{11w_0 L^2}{24}$',
      '$\\dfrac{5w_0 L^2}{24}$'
    ],
    ans: 4,
    hints: [
      'Cut the cantilever at $x = L/2$ and consider the free right-hand segment of length $L/2$ (from $x = L/2$ to $x = L$).',
      'At $x = L/2$, the linear load intensity is $w_0$, increasing to $2w_0$ at $B$; split this trapezoidal load into a uniform rectangle $w_0$ plus a triangle of peak $w_0$.',
      'Sum their moments about the cut (hogging positive): $\\left(w_0\\cdot\\frac{L}{2}\\right)\\left(\\frac{L}{4}\\right) + \\left(\\frac{1}{2}w_0\\cdot\\frac{L}{2}\\right)\\left(\\frac{2}{3}\\cdot\\frac{L}{2}\\right)$.'
    ],
    exp: 'Measure $x$ rightward from the fixed support $A$. The downward load intensity is $w(x) = \\frac{2w_0}{L}x$. Cut the beam at $x = L/2$ and examine the right-hand segment $[L/2, L]$ of length $L/2$, where $w(L/2) = w_0$ and $w(L) = 2w_0$.<br><br>Decompose the trapezoidal load on $[L/2, L]$ into:<br>• <strong>Uniform rectangle</strong> of height $w_0$ over length $L/2$: resultant $F_1 = w_0\\left(\\frac{L}{2}\\right) = \\frac{w_0 L}{2}$ acting at $\\frac{L}{4}$ from the cut.<br>• <strong>Triangle</strong> rising from $0$ to $w_0$ over length $L/2$: resultant $F_2 = \\frac{1}{2}(w_0)\\left(\\frac{L}{2}\\right) = \\frac{w_0 L}{4}$ acting at $\\frac{2}{3}\\left(\\frac{L}{2}\\right) = \\frac{L}{3}$ from the cut.<br><br>Under the given sign convention (<strong>hogging positive</strong>), the downward loads produce a positive hogging moment:<br>$$M\\left(\\frac{L}{2}\\right) = \\left(\\frac{w_0 L}{2}\\right)\\left(\\frac{L}{4}\\right) + \\left(\\frac{w_0 L}{4}\\right)\\left(\\frac{L}{3}\\right) = \\frac{w_0 L^2}{8} + \\frac{w_0 L^2}{12} = \\mathbf{\\frac{5w_0 L^2}{24}}$$<br><em>(Integral cross-check: $\\int_{L/2}^{L} \\frac{2w_0 x}{L}\\left(x - \\frac{L}{2}\\right)dx = \\frac{5w_0 L^2}{24}$. Note: The handwritten Answer PDF contains a minor intermediate slip writing $w_0 L^2/8$ where $w_0 L^2/4$ was meant in one step, but still reaches the correct final answer <strong>(E)</strong>.)</em>'
  },
  {
    id: 'ME14-Q4',
    numberLabel: 'Q4',
    year: '2015 · 14 Batch',
    unit: 'Shear Force & Bending Moment',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q3 · Triangular Load Cantilever Max SF',
    kind: 'mcq',
    sharedGroupId: 'me14-q3-4',
    sharedTitle: 'Questions 3–4 · Figure Q3 Cantilever with Triangular Load',
    sharedContext:
      'A cantilever beam of length $L$, is loaded with a uniformly varying load as shown in Figure Q3. Sign convention: Hogging moments positive ($+$), Sagging moments negative ($-$).',
    diagram: 'me14-q3-4',
    diagramLabel: 'Figure Q3 · Cantilever Beam with Triangular Load',
    diagramAlt:
      'Cantilever beam AB of length L fixed at left wall A carrying a downward uniformly varying triangular load from 0 at A to 2w0 per unit length at free end B, with sign convention hogging positive and sagging negative.',
    givenData: Q3_4_GIVEN,
    text: 'The absolute maximum shear force in the beam is',
    opts: [
      '$w_0 L$',
      '$2w_0$',
      '$\\dfrac{2w_0 L^2}{3}$',
      '$\\dfrac{w_0 L^2}{3}$',
      '$-2w_0$'
    ],
    ans: 0,
    hints: [
      'For a cantilever carrying only downward loads, the shear force magnitude increases monotonically toward the fixed support $A$.',
      'Therefore, the maximum shear force equals the total downward load carried by the beam.',
      'Compute the area of the load triangle of base $L$ and maximum height $2w_0$.'
    ],
    exp: 'Because all distributed loading acts downward, the maximum shear force occurs right at the fixed wall support $A$ and equals the total resultant downward load (area of the triangular load diagram):<br>$$|V_{\\max}| = R_A = \\frac{1}{2} \\times \\text{base} \\times \\text{height} = \\frac{1}{2}(L)(2w_0) = \\mathbf{w_0 L}$$<br>This matches option <strong>(A)</strong>.'
  },
  {
    id: 'ME14-Q5',
    numberLabel: 'Q5',
    year: '2015 · 14 Batch',
    unit: 'Shear Force & Bending Moment',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Simply Supported Beam · Max BM Formula',
    kind: 'mcq',
    givenData: ['Simply supported beam', 'Span $= 2L$', 'UDL intensity $= 3w$ per unit length'],
    text: 'The absolute maximum bending moment in a simply supported beam of length $2L$, carrying a uniformly distributed load of intensity $3w$ per unit length is,',
    opts: [
      '$3wL$',
      '$\\dfrac{3wL^2}{8}$',
      '$\\dfrac{3wL^2}{4}$',
      '$\\dfrac{3wL^2}{2}$',
      '$\\dfrac{9wL^2}{4}$'
    ],
    ans: 3,
    hints: [
      'Recall the standard maximum bending moment formula for a simply supported beam of span $L_{\\text{eff}}$ carrying a uniform load $w_{\\text{eff}}$: $M_{\\max} = \\frac{w_{\\text{eff}} L_{\\text{eff}}^2}{8}$.',
      'Substitute $w_{\\text{eff}} = 3w$ and $L_{\\text{eff}} = 2L$ carefully — do not forget to square the factor of $2$ in $(2L)^2$!',
      'Simplify $\\frac{(3w)(4L^2)}{8}$.'
    ],
    exp: 'For a simply supported beam of span $L_{\\text{eff}}$ carrying a uniform load $w_{\\text{eff}}$, each support reaction is $R = \\frac{w_{\\text{eff}} L_{\\text{eff}}}{2}$ and the maximum bending moment at mid-span is:<br>$$M_{\\max} = \\frac{w_{\\text{eff}} L_{\\text{eff}}^2}{8}$$<br>Substituting $w_{\\text{eff}} = 3w$ and $L_{\\text{eff}} = 2L$:<br>$$M_{\\max} = \\frac{(3w)(2L)^2}{8} = \\frac{12wL^2}{8} = \\mathbf{\\frac{3wL^2}{2}}$$<br>This matches option <strong>(D)</strong>.'
  },
  {
    id: 'ME14-Q6',
    numberLabel: 'Q6',
    year: '2015 · 14 Batch',
    unit: 'Equilibrium & Friction',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q6 · Support Degrees of Freedom',
    kind: 'mcq',
    diagram: 'me14-q6',
    diagramLabel: 'Figure Q6 · Propped Cantilever Beam AB',
    diagramAlt:
      'Horizontal beam AB fixed to a vertical support wall at A and roller supported at B, carrying a downward point load W at mid-span.',
    givenData: ['Fixed support at $A$', 'Roller support at $B$', 'Point load $W$ at mid-span'],
    text: "The beam AB shown in Figure Q6 is fixed to a vertical support at A and roller supported at B. This beam carries a point load of W at the mid-span. The degree of freedom (DOF) of the beam at supports 'A' and 'B' are",
    opts: [
      'zero and 1 respectively.',
      'zero and 2 respectively.',
      '1 and 2 respectively.',
      '3 and 1 respectively.',
      '3 and 2 respectively.'
    ],
    ans: 1,
    hints: [
      'In 2D planar mechanics, a free point on a rigid beam has $3$ possible motions: horizontal translation ($x$), vertical translation ($y$), and in-plane rotation ($\\theta$).',
      'At fixed (built-in) support $A$, how many of those 3 motions are permitted?',
      'At roller support $B$, only vertical displacement normal to the surface is restrained — both horizontal translation and rotation remain free.'
    ],
    exp: 'A 2D planar beam end has $3$ total kinematic motions ($u_x, u_y, \\theta_z$). The degrees of freedom at a support equal $3$ minus the number of independent restraints:<br>• <strong>Fixed support at $A$:</strong> Restrains horizontal translation, vertical translation, and rotation ($3$ restraints) $\\implies \\text{DOF}_A = 3 - 3 = \\mathbf{0}$.<br>• <strong>Roller support at $B$:</strong> Restrains only vertical translation ($1$ restraint), allowing free horizontal translation and free rotation $\\implies \\text{DOF}_B = 3 - 1 = \\mathbf{2}$.<br><br>Hence the DOFs at $A$ and $B$ are <strong>zero and 2 respectively</strong> — option <strong>(B)</strong>.'
  },
  {
    id: 'ME14-Q7',
    numberLabel: 'Q7',
    year: '2015 · 14 Batch',
    unit: 'Second Moments of Area',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q7 · Right Isosceles Triangle I_G',
    kind: 'mcq',
    diagram: 'me14-q7',
    diagramLabel: 'Figure Q7 · Isosceles Right Triangle ABC',
    diagramAlt:
      'Shaded isosceles right triangular area ABC with a 90-degree angle at top apex A, equal sides AB = AC = a, horizontal base BC, and dashed centroidal axis parallel to BC.',
    givenData: ['$\\angle BAC = 90^\\circ$', '$AB = AC = a$', 'Axis: centroidal, parallel to base $BC$'],
    text: 'The second moment of area of the triangular plane area (ABC) shown in Figure Q7, about the centroidal axis parallel to the base BC is,',
    opts: [
      '$\\dfrac{a^4}{24}$',
      '$\\dfrac{a^4}{12}$',
      '$\\dfrac{a^4}{36}$',
      '$\\dfrac{a^4}{72\\sqrt{2}}$',
      '$\\dfrac{a^4}{72}$'
    ],
    ans: 4,
    hints: [
      'Use the standard triangle formula $I_G = \\frac{bh^3}{36}$ about the centroidal axis parallel to base $b$.',
      'Since $\\triangle ABC$ is a $45^\\circ\\text{–}45^\\circ\\text{–}90^\\circ$ triangle with legs $AB = AC = a$, find hypotenuse base $b = BC = a\\sqrt{2}$.',
      'Find perpendicular height $h = a\\sin 45^\\circ = \\frac{a}{\\sqrt{2}}$ and substitute both $b$ and $h$ into $\\frac{bh^3}{36}$.'
    ],
    exp: 'For $\\triangle ABC$ with $\\angle BAC = 90^\\circ$ and $AB = AC = a$:<br>• Base length along $BC$: $b = \\sqrt{a^2 + a^2} = a\\sqrt{2}$.<br>• Perpendicular altitude from apex $A$ to base $BC$: $h = a\\sin 45^\\circ = \\frac{a}{\\sqrt{2}}$.<br><br>Using the centroidal second moment of area of a triangle about an axis parallel to its base:<br>$$I_G = \\frac{b h^3}{36} = \\frac{(a\\sqrt{2})\\left(\\dfrac{a}{\\sqrt{2}}\\right)^3}{36} = \\frac{a^4 \\sqrt{2}}{36 \\cdot 2\\sqrt{2}} = \\mathbf{\\frac{a^4}{72}}$$<br>This matches option <strong>(E)</strong>.'
  },
  {
    id: 'ME14-Q8',
    numberLabel: 'Q8',
    year: '2015 · 14 Batch',
    unit: 'Bending Moment Diagrams',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q8 · Loading System from Step BMD',
    kind: 'mcq',
    diagram: 'me14-q8',
    diagramLabel: 'Figure Q8 · Cantilever Bending Moment Diagram',
    diagramAlt:
      'Step bending moment diagram of a 5 m cantilever beam showing constant +10 kNm hogging moment over the left 2 m and constant -5 kNm sagging moment over the right 3 m, with hogging positive and sagging negative.',
    givenData: [
      'Left $2\\text{ m}$: constant $M = +10\\text{ kNm}$ (hogging)',
      'Right $3\\text{ m}$: constant $M = -5\\text{ kNm}$ (sagging)',
      'Sign convention: Hogging ($+$), Sagging ($-$)'
    ],
    text: 'Figure Q8 shows the bending moment diagram of a loaded cantilever beam. Which of the following gives the correct loading system on the beam?',
    opts: ['(A)', '(B)', '(C)', '(D)', '(E)'],
    optDiagrams: ['me14-q8-a', 'me14-q8-b', 'me14-q8-c', 'me14-q8-d', 'me14-q8-e'],
    ans: 3,
    hints: [
      'Notice the bending moment diagram is completely horizontal (zero slope) on BOTH segments: since $V = dM/dx = 0$ everywhere, there cannot be any vertical point forces!',
      'A non-zero constant moment starting right at the free end ($x = 5\\text{ m}$) requires an applied concentrated couple of $5\\text{ kNm}$ producing sagging (CCW couple at the right tip).',
      'At $x = 2\\text{ m}$, $M$ jumps from $-5\\text{ kNm}$ (sagging) to $+10\\text{ kNm}$ (hogging) — a hogging step of $+15\\text{ kNm}$, produced by a clockwise $15\\text{ kNm}$ couple on a fixed cantilever.'
    ],
    exp: 'Read the key features of Figure Q8 (with hogging positive, sagging negative):<br>1. <strong>Zero shear force everywhere:</strong> Because $M(x)$ is constant ($dM/dx = 0$) along both the $2\\text{ m}$ and $3\\text{ m}$ segments, the shear force is zero everywhere — eliminating any loading with transverse point forces (options A, B, C, and E).<br>2. <strong>Fixed left wall (cantilever):</strong> Required so the left support can carry the $10\\text{ kNm}$ hogging reaction moment.<br>3. <strong>Right free end ($x = 5\\text{ m}$):</strong> $M = -5\\text{ kNm}$ (sagging) requires a <strong>counterclockwise (CCW) couple of $5\\text{ kNm}$</strong> curving the free tip upward.<br>4. <strong>Step jump at $x = 2\\text{ m}$:</strong> Moving from right to left across $x = 2\\text{ m}$, the moment jumps by $+10 - (-5) = +15\\text{ kNm}$ into hogging, produced by a <strong>clockwise (CW) couple of $15\\text{ kNm}$</strong> at $x = 2\\text{ m}$.<br><br>Only <strong>Diagram (D)</strong> produces this exact bending moment diagram.'
  },
  {
    id: 'ME14-Q9',
    numberLabel: 'Q9',
    year: '2015 · 14 Batch',
    unit: 'Composite Centroids',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q9 · Channel Section Centroid x̄',
    kind: 'mcq',
    sharedGroupId: 'me14-q9-12',
    sharedTitle: 'Questions 9–12 · Figure Q9 Symmetrical Channel Section',
    sharedContext:
      'Refer to the symmetrical $100\\text{ mm} \\times 50\\text{ mm} \\times 10\\text{ mm}$ channel cross section shown in Figure Q9 to answer Questions 9 through 12.',
    diagram: 'me14-q9-12',
    diagramLabel: 'Figure Q9 · Symmetrical C-Channel Section',
    diagramAlt:
      'Symmetrical C-channel section of outer height 100 mm, outer width 50 mm, and uniform wall thickness 10 mm with reference axes X and Y at bottom-left corner O and centroidal axes X-prime and Y-prime through C.',
    givenData: Q9_12_GIVEN,
    text: "The cross section of a symmetrical channel section is shown in Figure Q9. The distance to the Centroid 'C' of this section from Y-axis (to the nearest second decimal place) is,",
    opts: ['16.11 mm', '50.00 mm', '22.31 mm', '11.67 mm', '13.89 mm'],
    ans: 0,
    hints: [
      'Split the C-channel into 3 non-overlapping rectangles: vertical web ($10 \\times 100\\text{ mm}$) and two horizontal flange projections (each $40 \\times 10\\text{ mm}$).',
      'Find each rectangle’s area and horizontal centroid distance from the left $Y$-axis: $x_1 = 5\\text{ mm}$ for the web, and $x_2 = x_3 = 10 + 20 = 30\\text{ mm}$ for both flanges.',
      'Compute $\\bar{x} = \\frac{\\sum A_i x_i}{\\sum A_i} = \\frac{1000(5) + 2(400)(30)}{1800}$.'
    ],
    exp: 'Divide the channel section into three non-overlapping rectangles measured from the left edge ($Y$-axis, $x = 0$):<br>• <strong>Vertical web ($10 \\times 100\\text{ mm}$):</strong> $A_1 = 1000\\text{ mm}^2$, $x_1 = 5\\text{ mm}$.<br>• <strong>Top flange projection ($40 \\times 10\\text{ mm}$):</strong> $A_2 = 400\\text{ mm}^2$, $x_2 = 10 + 20 = 30\\text{ mm}$.<br>• <strong>Bottom flange projection ($40 \\times 10\\text{ mm}$):</strong> $A_3 = 400\\text{ mm}^2$, $x_3 = 10 + 20 = 30\\text{ mm}$.<br><br>Total area $A = 1000 + 400 + 400 = 1800\\text{ mm}^2$. Distance from $Y$-axis:<br>$$\\bar{x} = \\frac{A_1 x_1 + A_2 x_2 + A_3 x_3}{A} = \\frac{1000(5) + 400(30) + 400(30)}{1800} = \\frac{29{,}000}{1800} = \\frac{145}{9} \\approx \\mathbf{16.11\\text{ mm}}$$<br>This matches option <strong>(A)</strong>. <em>(Note: The handwritten Answer PDF accidentally wrote symbol $\\bar{y}$ for this horizontal distance, though its numerical calculation $16.11\\text{ mm}$ is correct.)</em>'
  },
  {
    id: 'ME14-Q10',
    numberLabel: 'Q10',
    year: '2015 · 14 Batch',
    unit: 'Parallel Axis Theorem',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q9 · Product Moment I_xy',
    kind: 'mcq',
    sharedGroupId: 'me14-q9-12',
    sharedTitle: 'Questions 9–12 · Figure Q9 Symmetrical Channel Section',
    sharedContext:
      'Refer to the symmetrical $100\\text{ mm} \\times 50\\text{ mm} \\times 10\\text{ mm}$ channel cross section shown in Figure Q9 to answer Questions 9 through 12.',
    diagram: 'me14-q9-12',
    diagramLabel: 'Figure Q9 · Symmetrical C-Channel Section',
    diagramAlt:
      'Symmetrical C-channel section of outer height 100 mm, outer width 50 mm, and uniform wall thickness 10 mm with reference axes X and Y at bottom-left corner O and centroidal axes X-prime and Y-prime through C.',
    givenData: Q9_12_GIVEN,
    text: 'The product of moment of area of the plane area in Figure Q9, about X and Y axes is,',
    opts: [
      'zero',
      '$1.41 \\times 10^6\\text{ mm}^4$',
      '$1.45 \\times 10^6\\text{ mm}^4$',
      '$1.05 \\times 10^6\\text{ mm}^4$',
      '$1.25 \\times 10^6\\text{ mm}^4$'
    ],
    ans: 2,
    hints: [
      'Use the parallel axis theorem for product moment of area: $I_{xy} = I_{x\'y\'} + A\\bar{x}\\bar{y}$.',
      'Because $X\'$ is a horizontal axis of symmetry through centroid $C$, $I_{x\'y\'} = 0$ and $\\bar{y} = 50\\text{ mm}$.',
      'Use exact values $A = 1800\\text{ mm}^2$ and $\\bar{x} = \\frac{145}{9}\\text{ mm}$ to compute $A\\bar{x}\\bar{y}$ cleanly without rounding error.'
    ],
    exp: 'By symmetry about the horizontal centroidal axis $X\'$, we have $I_{x\'y\'} = 0$ and $\\bar{y} = 50\\text{ mm}$. From Q9, $A = 1800\\text{ mm}^2$ and $\\bar{x} = \\frac{145}{9}\\text{ mm}$. Applying the parallel axis theorem for product moment of area:<br>$$I_{xy} = I_{x\'y\'} + A\\bar{x}\\bar{y} = 0 + (1800)\\left(\\frac{145}{9}\\right)(50) = 200 \\times 145 \\times 50 = 1{,}450{,}000\\text{ mm}^4 = \\mathbf{1.45 \\times 10^6\\text{ mm}^4}$$<br><em>(Direct-sum cross-check: $1000(5)(50) + 400(30)(95) + 400(30)(5) = 250{,}000 + 1{,}140{,}000 + 60{,}000 = 1.45 \\times 10^6\\text{ mm}^4$.)</em> Matches option <strong>(C)</strong>.'
  },
  {
    id: 'ME14-Q11',
    numberLabel: 'Q11',
    year: '2015 · 14 Batch',
    unit: 'Second Moments of Area',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q9 · Centroidal Product Moment I_x\'y\'',
    kind: 'mcq',
    sharedGroupId: 'me14-q9-12',
    sharedTitle: 'Questions 9–12 · Figure Q9 Symmetrical Channel Section',
    sharedContext:
      'Refer to the symmetrical $100\\text{ mm} \\times 50\\text{ mm} \\times 10\\text{ mm}$ channel cross section shown in Figure Q9 to answer Questions 9 through 12.',
    diagram: 'me14-q9-12',
    diagramLabel: 'Figure Q9 · Symmetrical C-Channel Section',
    diagramAlt:
      'Symmetrical C-channel section of outer height 100 mm, outer width 50 mm, and uniform wall thickness 10 mm with reference axes X and Y at bottom-left corner O and centroidal axes X-prime and Y-prime through C.',
    givenData: Q9_12_GIVEN,
    text: "The product of moment of area of the plane area in Figure Q9, about the centroidal X' and Y' axes is,",
    opts: [
      'zero',
      '$2.9 \\times 10^6\\text{ mm}^4$',
      '$-3.99 \\times 10^4\\text{ mm}^4$',
      '$2.5 \\times 10^6\\text{ mm}^4$',
      '$1.21 \\times 10^6\\text{ mm}^4$'
    ],
    ans: 0,
    hints: [
      'Check whether either of the centroidal axes $X\'$ or $Y\'$ is an axis of symmetry of the C-channel.',
      'For every elemental area $dA$ at $(x\', +y\')$ above $X\'$, there is an identical mirror element at $(x\', -y\')$ below $X\'$.',
      'Their contributions $x\'(+y\')\\,dA + x\'(-y\')\\,dA$ cancel pairwise everywhere in $\\int x\'y\'\\,dA$.'
    ],
    exp: 'The horizontal centroidal axis $X\'$ is an <strong>axis of symmetry</strong> of the channel section: every area element $dA$ at $(x\', +y\')$ is paired with an identical element at $(x\', -y\')$. Therefore:<br>$$I_{x\'y\'} = \\iint_A x\' y\'\\,dA = \\mathbf{0}$$<br>Consequently, $X\'$ and $Y\'$ are centroidal principal axes of the channel section. Matches option <strong>(A)</strong>.'
  },
  {
    id: 'ME14-Q12',
    numberLabel: 'Q12',
    year: '2015 · 14 Batch',
    unit: 'Parallel Axis Theorem',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q9 · Centroidal Second Moment I_y\'',
    kind: 'mcq',
    sharedGroupId: 'me14-q9-12',
    sharedTitle: 'Questions 9–12 · Figure Q9 Symmetrical Channel Section',
    sharedContext:
      'Refer to the symmetrical $100\\text{ mm} \\times 50\\text{ mm} \\times 10\\text{ mm}$ channel cross section shown in Figure Q9 to answer Questions 9 through 12.',
    diagram: 'me14-q9-12',
    diagramLabel: 'Figure Q9 · Symmetrical C-Channel Section',
    diagramAlt:
      'Symmetrical C-channel section of outer height 100 mm, outer width 50 mm, and uniform wall thickness 10 mm with reference axes X and Y at bottom-left corner O and centroidal axes X-prime and Y-prime through C.',
    givenData: Q9_12_GIVEN,
    text: "The second moment of area of the plane area in Figure Q9, about the centroidal Y' axis is,",
    opts: [
      '$2.122 \\times 10^5\\text{ mm}^4$',
      '$-2.383 \\times 10^3\\text{ mm}^4$',
      '$1.372 \\times 10^5\\text{ mm}^4$',
      '$3.928 \\times 10^5\\text{ mm}^4$',
      '$6.150 \\times 10^5\\text{ mm}^4$'
    ],
    ans: 3,
    hints: [
      'Apply the parallel axis theorem $I_{y\'} = \\sum \\left(\\frac{h_i b_i^3}{12} + A_i (x_i - \\bar{x})^2\\right)$ to the web and two flange projections (where $b_i$ is the horizontal width perpendicular to $Y\'$).',
      'Web ($h=100, b=10$): $d_1 = 5 - 16.111 = -11.111\\text{ mm}$. Each flange ($h=10, b=40$): $d_2 = 30 - 16.111 = +13.889\\text{ mm}$.',
      'Alternatively, compute $I_Y = \\frac{100(50^3)}{3} - \\left(\\frac{80(40^3)}{12} + 3200\\times 30^2\\right)$ and subtract $A\\bar{x}^2$.'
    ],
    exp: 'Using the 3-rectangle decomposition with $\\bar{x} = \\frac{145}{9} \\approx 16.111\\text{ mm}$ (remembering that about vertical axis $Y\'$, the cubed dimension is the horizontal width $b$):<br>• <strong>Vertical web ($100 \\times 10\\text{ mm}$):</strong> $d_1 = 5 - \\frac{145}{9} = -\\frac{100}{9}\\text{ mm}$:<br>$$I_{y\',\\text{web}} = \\frac{100(10)^3}{12} + 1000\\left(\\frac{100}{9}\\right)^2 = 8{,}333.3 + 123{,}456.8 = 131{,}790.1\\text{ mm}^4$$<br>• <strong>Two flange projections (each $10 \\times 40\\text{ mm}$):</strong> $d_2 = 30 - \\frac{145}{9} = \\frac{125}{9}\\text{ mm}$:<br>$$I_{y\',\\text{flanges}} = 2\\left[\\frac{10(40)^3}{12} + 400\\left(\\frac{125}{9}\\right)^2\\right] = 2(53{,}333.3 + 77{,}160.5) = 260{,}987.7\\text{ mm}^4$$<br><br>Summing all parts:<br>$$I_{y\'} = 131{,}790.1 + 260{,}987.7 = \\frac{3{,}535{,}000}{9} = 392{,}777.8\\text{ mm}^4 \\approx \\mathbf{3.928 \\times 10^5\\text{ mm}^4}$$<br>This matches option <strong>(D)</strong>.'
  },
  {
    id: 'ME14-Q13',
    numberLabel: 'Q13',
    year: '2015 · 14 Batch',
    unit: 'Second Moments of Area',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q13 · Rectangle Minus 2 Semicircles I_Y',
    kind: 'mcq',
    sharedTitle: 'Reference Formulas (Q13–Q14) · Plane Area Properties',
    sharedContext: Q13_14_CONTEXT,
    diagram: 'me14-q13',
    diagramLabel: 'Figure Q13 · 15 mm × 10 mm Rectangle with Semicircular Cutouts',
    diagramAlt:
      'Shaded plane area formed by a 15 mm wide by 10 mm high rectangle with two inward semicircular cutouts of radius 5 mm centered on the left and right edges, with centroidal X and Y axes.',
    extraDiagrams: [
      {
        id: 'me14-q13-14-ref',
        label: 'Reference Sheet (Q13–Q14) · Circle & Semicircle Formulas',
        alt: 'Reference formulas showing solid circle polar second moment Izz = pi R^4 / 2 and semicircle centroid distance OC = 4R / (3 pi).'
      }
    ],
    givenData: [
      'Rectangle: $15\\text{ mm} \\times 10\\text{ mm}$',
      'Two inward semicircular cutouts: $R = 5\\text{ mm}$',
      'Circle: $I_{zz} = \\frac{\\pi R^4}{2}$',
      'Semicircle centroid: $OC = \\frac{4R}{3\\pi}$'
    ],
    text: 'The second moment of area of the shaded area in Figure Q13 about centroidal Y axis is,',
    opts: [
      '$403.7\\text{ mm}^4$',
      '$997.4\\text{ mm}^4$',
      '$1608.1\\text{ mm}^4$',
      '$2675.3\\text{ mm}^4$',
      '$2321.6\\text{ mm}^4$'
    ],
    ans: 0,
    hints: [
      'Compute $I_Y$ of the full $15 \\times 10\\text{ mm}$ rectangle first: $I_{Y,\\text{rect}} = \\frac{10(15)^3}{12} = 2812.5\\text{ mm}^4$, then subtract $2 \\times I_{Y,\\text{semi}}$.',
      'Watch out! You CANNOT jump directly from a semicircle’s diameter axis to the $Y$-axis — first shift from the diameter to the semicircle’s OWN centroid $G_s$ ($I_{G_s} = \\frac{\\pi R^4}{8} - A_s d_s^2$), THEN shift to $Y$ ($+ A_s x_c^2$).',
      'With $R = 5\\text{ mm}$, $d_s = \\frac{4R}{3\\pi} \\approx 2.122\\text{ mm}$ and $x_c = 7.5 - d_s \\approx 5.378\\text{ mm}$; evaluate $2812.5 - 2(I_{G_s} + A_s x_c^2)$.'
    ],
    exp: 'Compute $I_Y$ by subtracting the two inward semicircular cutouts ($R = 5\\text{ mm}$) from the $15\\text{ mm} \\times 10\\text{ mm}$ rectangle:<br>1. <strong>Full rectangle about centroidal $Y$-axis:</strong><br>$$I_{Y,\\text{rect}} = \\frac{h b^3}{12} = \\frac{10 \\times 15^3}{12} = 2812.50\\text{ mm}^4$$<br>2. <strong>One semicircle ($R = 5\\text{ mm}$) about its own vertical centroidal axis:</strong><br>• Area: $A_s = \\frac{1}{2}\\pi R^2 = \\frac{25\\pi}{2} \\approx 39.270\\text{ mm}^2$.<br>• Distance from straight diameter edge to semicircle centroid: $d_s = \\frac{4R}{3\\pi} = \\frac{20}{3\\pi} \\approx 2.1221\\text{ mm}$.<br>• Second moment about diameter (half of full circle $I_{yy} = \\frac{\\pi R^4}{4}$): $I_{\\text{diam}} = \\frac{\\pi R^4}{8} = \\frac{625\\pi}{8} \\approx 245.437\\text{ mm}^4$.<br>• Transfer to semicircle’s own centroidal axis:<br>$$I_{G_s} = I_{\\text{diam}} - A_s d_s^2 = 245.437 - 39.270(2.1221)^2 = 68.598\\text{ mm}^4$$<br>3. <strong>Transfer from semicircle centroid to main $Y$-axis:</strong><br>Since the straight edge lies at $x = 7.5\\text{ mm}$ and the semicircle curves <em>inward</em>, its centroid sits at $x_c = 7.5 - 2.1221 = 5.3779\\text{ mm}$ from the $Y$-axis:<br>$$I_{Y,\\text{semi}} = I_{G_s} + A_s x_c^2 = 68.598 + 39.270(5.3779)^2 = 1204.369\\text{ mm}^4$$<br>4. <strong>Net shaded area:</strong><br>$$I_Y = I_{Y,\\text{rect}} - 2 I_{Y,\\text{semi}} = 2812.50 - 2(1204.369) = 403.76\\text{ mm}^4 \\approx \\mathbf{403.7\\text{ mm}^4}$$<br>This matches option <strong>(A)</strong> (the minor $0.06\\text{ mm}^4$ difference comes from rounding intermediate decimals to 2 d.p. in the exam key).'
  },
  {
    id: 'ME14-Q14',
    numberLabel: 'Q14',
    year: '2015 · 14 Batch',
    unit: 'Parallel Axis Theorem',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q14 · Perforated Circular Plate I_X',
    kind: 'mcq',
    sharedTitle: 'Reference Formulas (Q13–Q14) · Plane Area Properties',
    sharedContext: Q13_14_CONTEXT,
    diagram: 'me14-q14',
    diagramLabel: 'Figure Q14 · Circular Plate with Four Circular Holes',
    diagramAlt:
      'Circular plate of radius R centered at O with four circular holes of radius R/8 located at radial distance R/2 along the four 45-degree diagonals from axes X-X and Y-Y.',
    extraDiagrams: [
      {
        id: 'me14-q13-14-ref',
        label: 'Reference Sheet (Q13–Q14) · Circle & Semicircle Formulas',
        alt: 'Reference formulas showing solid circle polar second moment Izz = pi R^4 / 2 and semicircle centroid distance OC = 4R / (3 pi).'
      }
    ],
    givenData: [
      'Plate radius $= R$',
      '4 holes, each radius $r = R/8$',
      'Hole centres at radius $R/2$ on $45^\\circ$ diagonals (equidistant from $X\\text{–}X$ & $Y\\text{–}Y$)',
      'Circle: $I_{zz} = \\frac{\\pi R^4}{2} \\implies I_{xx} = \\frac{\\pi R^4}{4}$'
    ],
    text: 'Four holes of radius $R/8$ are cut in a circular plate as shown in Figure Q14. The radius of the circular plate is $R$ and all circular holes are located at equal distances from X-X and Y-Y axes. The second moment of area of this hollow circular plate about X-X axis is;',
    opts: [
      '$\\dfrac{1023\\pi R^4}{4096}$',
      '$\\dfrac{767\\pi R^4}{4096}$',
      '$\\dfrac{991\\pi R^4}{4096}$',
      '$\\dfrac{1055\\pi R^4}{4096}$',
      '$\\dfrac{1023\\pi R^4}{2048}$'
    ],
    ans: 2,
    hints: [
      'From the reference formula $I_{zz} = \\frac{\\pi R^4}{2}$ and circular symmetry $I_{xx} = I_{yy}$, a solid circle has $I_{xx} = \\frac{\\pi R^4}{4}$.',
      'Each hole lies at radial distance $R/2$ along a $45^\\circ$ diagonal, so its perpendicular distance from the $X\\text{–}X$ axis is $y_h = \\frac{R}{2}\\sin 45^\\circ = \\frac{R}{2\\sqrt{2}}$ (giving $y_h^2 = \\frac{R^2}{8}$).',
      'Apply $I_{X,\\text{hole}} = \\frac{\\pi (R/8)^4}{4} + \\pi\\left(\\frac{R}{8}\\right)^2\\left(\\frac{R^2}{8}\\right)$ and subtract $4\\,I_{X,\\text{hole}}$ from $\\frac{\\pi R^4}{4}$.'
    ],
    exp: 'From $I_{zz} = I_{xx} + I_{yy} = \\frac{\\pi R^4}{2}$ and symmetry ($I_{xx} = I_{yy}$), any solid circle of radius $\\rho$ has centroidal $I_{xx} = \\frac{\\pi \\rho^4}{4}$.<br>• <strong>Solid outer plate ($\\rho = R$):</strong><br>$$I_{X,\\text{plate}} = \\frac{\\pi R^4}{4} = \\frac{1024\\pi R^4}{4096}$$<br>• <strong>Each circular hole ($r = R/8$):</strong> Located at radius $R/2$ on a $45^\\circ$ diagonal, its perpendicular distance from $X\\text{–}X$ is $y_h = \\frac{R}{2}\\sin 45^\\circ = \\frac{R}{2\\sqrt{2}} \\implies y_h^2 = \\frac{R^2}{8}$. By the parallel axis theorem:<br>$$I_{X,\\text{hole}} = \\frac{\\pi (R/8)^4}{4} + \\pi\\left(\\frac{R}{8}\\right)^2\\left(\\frac{R^2}{8}\\right) = \\pi R^4\\left(\\frac{1}{16{,}384} + \\frac{1}{512}\\right)$$<br>• <strong>All four holes combined:</strong><br>$$4\\,I_{X,\\text{hole}} = \\pi R^4\\left(\\frac{1}{4096} + \\frac{1}{128}\\right) = \\pi R^4\\left(\\frac{1 + 32}{4096}\\right) = \\frac{33\\pi R^4}{4096}$$<br><br>Subtracting the four holes from the solid plate:<br>$$I_X = \\frac{1024\\pi R^4}{4096} - \\frac{33\\pi R^4}{4096} = \\mathbf{\\frac{991\\pi R^4}{4096}}$$<br>This matches option <strong>(C)</strong>.'
  },
  {
    id: 'ME14-Q15',
    numberLabel: 'Q15',
    year: '2015 · 14 Batch',
    unit: 'Trusses · Method of Joints',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q15 · Truss Stability & Determinacy',
    kind: 'mcq',
    sharedGroupId: 'me14-q15-18',
    sharedTitle: 'Questions 15–18 · Figure Q15 Wall-Mounted Cantilever Truss',
    sharedContext:
      'Refer to the wall-mounted cantilever truss $ABCDEFGHJ$ shown in Figure Q15 (pinned at $A$, roller at $J$, top horizontal bays $4 \\times 1\\text{ m}$, bottom chord inclined at $30^\\circ$) to answer Questions 15 through 18.',
    diagram: 'me14-q15-18',
    diagramLabel: 'Figure Q15 · Cantilever Truss ABCDEFGHJ',
    diagramAlt:
      'Cantilever truss ABCDEFGHJ attached to a vertical wall with a pin at A and roller at J, four 1 m horizontal top chord bays A-B-C-D-E, 30-degree inclined bottom chord J-H-G-F-E, verticals AJ, BH, CG, DF, diagonals AH, BG, CF, 1 kN downward loads at B, C, D, E, and 5 kN downward loads at H and G.',
    givenData: Q15_18_GIVEN,
    text: 'Consider the truss in Figure Q15. Which of the statements below is false?',
    opts: [
      'This is a closed truss where at least $(2j-3)$ members are required to make the truss stable (here $j$ is the total number of joints).',
      'This will become an open truss if member $AJ$ is removed and the support $J$ is changed from a roller support to a fixed support',
      'Removing the member $AH$ will not make the truss unstable if another member $BJ$ is added',
      'Removing the member $JH$ will not make the truss unstable if both the 5 kN loads on the bottom chord are removed',
      'Adding a member $CH$ will make the truss indeterminate'
    ],
    ans: 3,
    hints: [
      'Count the joints and members of the truss: $j = 9$ joints ($A$–$J$, skipping $I$) and $m = 15 = 2(9) - 3$ members, with $3$ external support reactions.',
      'Stability of a truss is a geometric property — does removing external loads ever prevent a mechanism from collapsing when an essential chord member is deleted?',
      'Check what happens to the leftmost rectangular panel $ABHJ$ if bottom chord $JH$ is removed: roller $J$ becomes completely disconnected from the right portion of the truss, and $m$ drops to $14 < 2j - 3$!'
    ],
    exp: '<strong>Statement (D) is FALSE:</strong> Stability is an intrinsic geometric property of a truss, independent of which loads are applied. The truss has $j = 9$ joints and $m = 15 = 2j - 3$ members (minimum required for stability of a closed 2D truss). Removing the essential bottom-chord member $JH$ leaves $m = 14 < 2j - 3$ and leaves joint $J$ attached only to vertical member $AJ$ and the horizontal roller — the entire cantilevered assembly would rotate/collapse about pin $A$ under the remaining top-chord loads (and is geometrically unstable regardless of loading).<br><br>Verification of the true statements:<br>• <strong>(A) True:</strong> With pin $A$ + roller $J$ ($3$ external reactions) and closed bar $AJ$, it is a closed 2D truss requiring $m \\ge 2j - 3$ ($15 = 2(9)-3$).<br>• <strong>(B) True:</strong> Removing wall bar $AJ$ and changing roller $J$ to a pin/fixed wall attachment uses the wall directly to provide $4$ support reactions (an open truss supported by the rigid wall with $m = 14 = 2j_{\\text{free}}$ for $7$ free joints).<br>• <strong>(C) True:</strong> Swapping diagonal $AH$ for opposite diagonal $BJ$ keeps panel $ABHJ$ fully triangulated ($m = 15$).<br>• <strong>(E) True:</strong> Adding redundant diagonal $CH$ in panel $BCGH$ gives $m = 16 > 2j - 3$, making the truss statically indeterminate to the 1st degree.'
  },
  {
    id: 'ME14-Q16',
    numberLabel: 'Q16',
    year: '2015 · 14 Batch',
    unit: 'Trusses · Method of Sections',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q15 · Horizontal Wall Reaction at A',
    kind: 'mcq',
    sharedGroupId: 'me14-q15-18',
    sharedTitle: 'Questions 15–18 · Figure Q15 Wall-Mounted Cantilever Truss',
    sharedContext:
      'Refer to the wall-mounted cantilever truss $ABCDEFGHJ$ shown in Figure Q15 (pinned at $A$, roller at $J$, top horizontal bays $4 \\times 1\\text{ m}$, bottom chord inclined at $30^\\circ$) to answer Questions 15 through 18.',
    diagram: 'me14-q15-18',
    diagramLabel: 'Figure Q15 · Cantilever Truss ABCDEFGHJ',
    diagramAlt:
      'Cantilever truss ABCDEFGHJ attached to a vertical wall with a pin at A and roller at J, four 1 m horizontal top chord bays A-B-C-D-E, 30-degree inclined bottom chord J-H-G-F-E, verticals AJ, BH, CG, DF, diagonals AH, BG, CF, 1 kN downward loads at B, C, D, E, and 5 kN downward loads at H and G.',
    givenData: Q15_18_GIVEN,
    text: 'What is the horizontal reaction at the support A?',
    opts: [
      '14 kN',
      '25 kN',
      '$\\dfrac{25\\sqrt{3}}{4}\\text{ kN}$',
      '12.5 kN',
      '$\\dfrac{25}{4\\sqrt{3}}\\text{ kN}$'
    ],
    ans: 2,
    hints: [
      'Take moments of the entire truss about support $J$ to eliminate the roller reaction $R_J$ and the vertical reaction $V_A$ (whose line of action passes through $J$).',
      'Sum the clockwise overturning moments of all six downward loads about the vertical wall line $AJ$: $1(1) + 1(2) + 1(3) + 1(4) + 5(1) + 5(2)$.',
      'Find wall height $AJ = AE\\tan 30^\\circ = \\frac{4}{\\sqrt{3}}\\text{ m}$, then solve $H_A \\cdot AJ = 25\\text{ kNm}$.'
    ],
    exp: 'Take moments of the entire truss as a free body about support $J$. Both the horizontal roller reaction $R_J$ and the vertical pin reaction $V_A$ pass directly through $J$, leaving only the horizontal pin reaction $H_A$ (pulling leftward into the wall):<br>• Vertical height of wall support: $AJ = AE\\tan 30^\\circ = 4 \\cdot \\frac{1}{\\sqrt{3}} = \\frac{4}{\\sqrt{3}}\\text{ m}$.<br>• Total clockwise moment of downward loads about $J$:<br>$$M_{\\text{loads}} = 1(1) + 1(2) + 1(3) + 1(4) + 5(1) + 5(2) = 1 + 2 + 3 + 4 + 5 + 10 = 25\\text{ kNm}$$<br>• Equilibrium ($\\sum M_J = 0$):<br>$$H_A \\cdot AJ = 25 \\implies H_A = \\frac{25}{4/\\sqrt{3}} = \\mathbf{\\frac{25\\sqrt{3}}{4}\\text{ kN}}$$ (approx. $10.83\\text{ kN}$, pulling leftward).<br>This matches option <strong>(C)</strong>.'
  },
  {
    id: 'ME14-Q17',
    numberLabel: 'Q17',
    year: '2015 · 14 Batch',
    unit: 'Trusses · Method of Sections',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q15 · Method of Sections for Member GF',
    kind: 'mcq',
    sharedGroupId: 'me14-q15-18',
    sharedTitle: 'Questions 15–18 · Figure Q15 Wall-Mounted Cantilever Truss',
    sharedContext:
      'Refer to the wall-mounted cantilever truss $ABCDEFGHJ$ shown in Figure Q15 (pinned at $A$, roller at $J$, top horizontal bays $4 \\times 1\\text{ m}$, bottom chord inclined at $30^\\circ$) to answer Questions 15 through 18.',
    diagram: 'me14-q15-18',
    diagramLabel: 'Figure Q15 · Cantilever Truss ABCDEFGHJ',
    diagramAlt:
      'Cantilever truss ABCDEFGHJ attached to a vertical wall with a pin at A and roller at J, four 1 m horizontal top chord bays A-B-C-D-E, 30-degree inclined bottom chord J-H-G-F-E, verticals AJ, BH, CG, DF, diagonals AH, BG, CF, 1 kN downward loads at B, C, D, E, and 5 kN downward loads at H and G.',
    givenData: Q15_18_GIVEN,
    text: 'What is the force in the member GF?',
    opts: [
      'There is not enough information to find this force',
      '3 kN',
      '2 kN',
      '$\\sqrt{3}\\text{ kN}$',
      '$\\dfrac{\\sqrt{3}}{2}\\text{ kN}$'
    ],
    ans: 1,
    hints: [
      'Use the Method of Sections: slice through members $CD$, $CF$, and $GF$ and isolate the right-hand free body (joints $D, E, F$).',
      'Take moments about joint $C$: the lines of action of both unknown forces $F_{CD}$ and $F_{CF}$ pass straight through $C$!',
      'Notice the perpendicular lever arm from $C$ to the bottom chord line $GF$ (which passes through $E$) is $CE\\sin 30^\\circ = 2(0.5) = 1\\text{ m}$!'
    ],
    exp: 'Make a vertical/inclined section cut through members $CD$, $CF$, and $GF$, isolating the <strong>right-hand portion</strong> ($D, E, F$), which carries only the two $1\\text{ kN}$ downward loads at $D$ ($1\\text{ m}$ right of $C$) and $E$ ($2\\text{ m}$ right of $C$).<br><br>Take moments about joint $C$ (where $F_{CD}$ and $F_{CF}$ intersect):<br>• Clockwise moment of external loads about $C$: $1(1) + 1(2) = 3\\text{ kNm}$.<br>• Perpendicular distance from $C$ to bottom chord line $GFE$: since $CE = 2\\text{ m}$ and $\\angle CEG = 30^\\circ$,<br>$$d_\\perp = CE\\sin 30^\\circ = 2 \\times \\frac{1}{2} = 1\\text{ m}$$<br>• Moment equilibrium ($\\sum M_C = 0$):<br>$$F_{GF} \\cdot (1\\text{ m}) = 3\\text{ kNm} \\implies F_{GF} = \\mathbf{3\\text{ kN}}\\text{ (compression)}$$<br>This matches option <strong>(B)</strong>.'
  },
  {
    id: 'ME14-Q18',
    numberLabel: 'Q18',
    year: '2015 · 14 Batch',
    unit: 'Trusses · Method of Joints',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q15 · Joint E Analysis for Member DE',
    kind: 'mcq',
    sharedGroupId: 'me14-q15-18',
    sharedTitle: 'Questions 15–18 · Figure Q15 Wall-Mounted Cantilever Truss',
    sharedContext:
      'Refer to the wall-mounted cantilever truss $ABCDEFGHJ$ shown in Figure Q15 (pinned at $A$, roller at $J$, top horizontal bays $4 \\times 1\\text{ m}$, bottom chord inclined at $30^\\circ$) to answer Questions 15 through 18.',
    diagram: 'me14-q15-18',
    diagramLabel: 'Figure Q15 · Cantilever Truss ABCDEFGHJ',
    diagramAlt:
      'Cantilever truss ABCDEFGHJ attached to a vertical wall with a pin at A and roller at J, four 1 m horizontal top chord bays A-B-C-D-E, 30-degree inclined bottom chord J-H-G-F-E, verticals AJ, BH, CG, DF, diagonals AH, BG, CF, 1 kN downward loads at B, C, D, E, and 5 kN downward loads at H and G.',
    givenData: Q15_18_GIVEN,
    text: 'What is the force in the member DE?',
    opts: [
      'Zero',
      '1 kN',
      '$\\dfrac{\\sqrt{3}}{2}\\text{ kN}$',
      '2 kN',
      '$\\sqrt{3}\\text{ kN}$'
    ],
    ans: 4,
    hints: [
      'Isolate the free tip joint $E$: only two members meet there ($DE$ horizontal and $FE$ at $30^\\circ$ below horizontal) plus the $1\\text{ kN}$ downward load.',
      'Apply vertical equilibrium $\\sum F_y = 0$ at joint $E$ to find $F_{FE}$ first: $F_{FE}\\sin 30^\\circ = 1\\text{ kN}$.',
      'Then apply horizontal equilibrium $\\sum F_x = 0$ at joint $E$: $F_{DE} = F_{FE}\\cos 30^\\circ$.'
    ],
    exp: 'Consider equilibrium of joint $E$, where horizontal member $DE$, inclined member $FE$ (at $30^\\circ$ below horizontal), and the downward $1\\text{ kN}$ load meet:<br>• Vertical equilibrium ($\\sum F_y = 0$):<br>$$F_{FE}\\sin 30^\\circ = 1\\text{ kN} \\implies F_{FE} = \\frac{1}{1/2} = 2\\text{ kN}\\text{ (compression, pushing up-right into }E\\text{)}$$<br>• Horizontal equilibrium ($\\sum F_x = 0$):<br>$$F_{DE} = F_{FE}\\cos 30^\\circ = 2 \\times \\frac{\\sqrt{3}}{2} = \\mathbf{\\sqrt{3}\\text{ kN}}\\text{ (tension, pulling left away from }E\\text{)}$$<br>This matches option <strong>(E)</strong>.'
  },
  {
    id: 'ME14-Q19',
    numberLabel: 'Q19',
    year: '2015 · 14 Batch',
    unit: 'Trusses · Method of Joints',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Truss Stability & Determinacy Theory',
    kind: 'mcq',
    text: 'Which of the following statements is FALSE?',
    opts: [
      'If a 2-D closed truss has $2j-3$ members it is a statically determinate stable truss. (Note: $j$ = total number of joints).',
      'If a 3-D open truss has less than $2j$ members (where $j$ = number of free joints), it is unstable.',
      'If a stable 2-D closed truss has more than $2j-3$ members it is statically indeterminate. (Note: $j$ = total number of joints).',
      'When adding a new joint to a stable 3-D truss, we need to add 3 members as well, in order to ensure stability.',
      "Even if a 2-D truss is not 'completely triangulated', it can still be stable. (Note: 'complete triangulation' means that every part of the truss is divided by members into triangles)."
    ],
    ans: 0,
    hints: [
      'Recall the crucial distinction between a NECESSARY condition and a SUFFICIENT condition for truss stability.',
      'Can you have a 2D closed truss with $m = 2j - 3$ where one bay has an X-brace (over-braced/redundant) while another bay is an unbraced rectangle (collapsible mechanism)?',
      'Also check (B) carefully: a 3D open truss needs at least $3j$ members to be stable, so having fewer than $2j$ members ($< 3j$) definitely makes it unstable (true statement!).'
    ],
    exp: '<strong>Statement (A) is FALSE:</strong> Satisfying $m = 2j - 3$ is only a <em>necessary</em> condition — <strong>not a sufficient condition</strong> — for a 2D closed truss to be stable. If members are arranged poorly (for example, one panel is over-braced with two diagonals while an adjacent panel has no diagonal, or three supports are concurrent/parallel), the truss can have $m = 2j - 3$ and still be geometrically unstable (a collapsible mechanism).<br><br>Why the other statements are TRUE:<br>• <strong>(B) True:</strong> A 3D open truss with $j$ free joints requires at least $3j$ members for stability; if $m < 2j$, then certainly $m < 3j$, so it is guaranteed to be unstable.<br>• <strong>(C) True:</strong> Adding extra bars to an already stable 2D closed truss so that $m > 2j - 3$ introduces static redundancies, making it statically indeterminate. <em>(Exam paper typo note: the original paper printed “if is statically indeterminate” instead of “it is statically indeterminate”.)</em><br>• <strong>(D) True:</strong> In 3D space, each new joint adds $3$ translational DOFs ($x, y, z$), requiring $3$ non-coplanar bars to fix its position.<br>• <strong>(E) True:</strong> Certain non-triangulated arrangements (such as statically determinate compound/complex trusses like a Henneberg or braced quadrilateral assembly with proper geometry) can still be stable without every internal cell being a triangle.'
  },
  {
    id: 'ME14-Q20',
    numberLabel: 'Q20',
    year: '2015 · 14 Batch',
    unit: 'Trusses · Method of Sections',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q20 · Pratt vs Howe 8-Bay Trusses',
    kind: 'mcq',
    diagram: 'me14-q20',
    diagramLabel: 'Figure Q20(a) & Q20(b) · 8-Bay Pratt vs Howe Trusses',
    diagramAlt:
      'Two 8-bay parallel-chord trusses (span 8 m, depth 1 m) carrying identical top loads (0.5, 1, 1, 1, 1, 1, 1, 1, 0.5 kN): Figure Q20(a) is a Pratt truss with diagonals sloping downward toward center; Figure Q20(b) is a Howe truss with diagonals sloping upward toward center.',
    givenData: [
      'Span $= 1\\text{ m} \\times 8 = 8\\text{ m}$, depth $= 1\\text{ m}$',
      'Vertical web length $= 1\\text{ m}$; diagonal web length $= \\sqrt{2}\\text{ m}$',
      'Top loads: $\\tfrac{1}{2}, 1, 1, 1, 1, 1, 1, 1, \\tfrac{1}{2}\\text{ kN}$',
      'Fig Q20(a): Pratt (diagonals $\\searrow\\swarrow$); Fig Q20(b): Howe (diagonals $\\nearrow\\nwarrow$)'
    ],
    text: 'The truss in Figure Q20(a) is better than the truss in Figure Q20(b) MAINLY because',
    opts: [
      'There are fewer unstressed chord members in Figure Q20(a) than in Fig. Q20(b)',
      'The joints are easier to make in Fig. Q20(a) than in Figure Q20(b)',
      'The web compression members are vertical and hence shorter in Fig. Q20(a), rather than inclined and hence longer as in Figure Q20(b)',
      'One web member in Fig. Q.20(b) is unstressed',
      'None of the above'
    ],
    ans: 2,
    hints: [
      'Compare a Pratt truss [Fig. Q20(a), diagonals sloping downward toward midspan] with a Howe truss [Fig. Q20(b), diagonals sloping upward toward midspan] under downward gravity loading.',
      'In a simply supported truss under downward loads, positive shear on the left half pulls downward-sloping diagonals (Pratt) in TENSION and pushes upward-sloping diagonals (Howe) in COMPRESSION.',
      'Longer compression members are much more vulnerable to Euler buckling ($P_{\\text{cr}} \\propto 1/L^2$): compare vertical web length ($1\\text{ m}$) vs diagonal length ($\\sqrt{2}\\text{ m}$).'
    ],
    exp: 'Under symmetrical downward gravity loading on a simply supported parallel-chord truss (reactions $R_L = R_R = 4\\text{ kN}$), the shear force is positive ($+$) across the left four bays and negative ($-$) across the right four bays:<br>• <strong>Figure Q20(a) — Pratt Truss:</strong> The diagonals slope <em>downward</em> toward midspan, placing the longer <strong>$\\sqrt{2}\\text{ m}$ diagonals in tension</strong> and the shorter <strong>$1\\text{ m}$ vertical posts in compression</strong>.<br>• <strong>Figure Q20(b) — Howe Truss:</strong> The diagonals slope <em>upward</em> toward midspan, placing the longer <strong>$\\sqrt{2}\\text{ m}$ diagonals in compression</strong> and the vertical posts in tension.<br><br>Because slender compression struts fail by buckling ($P_{\\text{cr}} = \\frac{\\pi^2 EI}{L^2} \\propto \\frac{1}{L^2}$), keeping the compression web members shorter ($1\\text{ m}$ verticals rather than $\\sqrt{2}\\text{ m}$ diagonals) halves the buckling susceptibility and saves material weight. Hence <strong>(C)</strong> is the main engineering advantage.<br><br>Why the other options are wrong:<br>• <strong>(A) False:</strong> Fig. Q20(a) actually has <em>more</em> unstressed bottom end-chord bars (2 zero-force bottom end chords at the supports), whereas Fig. Q20(b) has 2 zero-force top end chords — equal count (2 each).<br>• <strong>(B) False:</strong> Both trusses have identical joint geometries and member counts.<br>• <strong>(D) Not the main reason:</strong> Although the central vertical in Fig. Q20(b) is indeed a zero-force web member, that is not the principal structural advantage over a Howe truss.<br><em>(Discrepancy note: Q20 was omitted entirely from the handwritten Answer PDF, and a student pencil underline on the scanned question paper erroneously marked (e); first-principles Pratt vs Howe buckling analysis confirms <strong>(C)</strong>.)</em>'
  },

  // ===========================================================================
  // SECTION B — DYNAMICS (Q21–Q23, Structured)
  // ===========================================================================
  {
    id: 'ME14-Q21',
    numberLabel: 'Q21',
    year: '2015 · 14 Batch',
    unit: 'Instantaneous Centres',
    section: 'Section B · Dynamics (Structured)',
    layoutTag: 'Structured · Sliders, Rods & Roller IC + Gruebler (18 Marks)',
    kind: 'structured',
    marks: '18 Marks',
    diagram: 'me14-q21',
    diagramLabel: 'Figure Q21 · Slider-Rod-Roller Planar Mechanism',
    diagramAlt:
      'Planar mechanism with fixed guides intersecting at O (1), vertical slider A (2) moving downward at 0.5 m/s, 4 m rod AB (3) at 45 degrees with midpoint C, horizontal slider B (4), horizontal 4 m rod CD (5), and 0.5 m radius roller (6) rolling without slip on a rough 5 m concave cylindrical track centered at Q with QD at 30 degrees to vertical.',
    givenData: [
      'Slider $A$ moves downward at $v_A = 0.5\\text{ m/s}$',
      'Rod $AB = 4\\text{ m}$ at $45^\\circ$ to horizontal; $AC = CB = 2\\text{ m}$',
      'Horizontal rod $CD = 4\\text{ m}$',
      'Roller radius $r = 0.5\\text{ m}$, rolls without slip on rough concave track $R = 5\\text{ m}$ centred at $Q$',
      '$QD$ makes $30^\\circ$ with the vertical',
      'Links: 1-Frame/guides/track, 2-Slider A, 3-Rod AB, 4-Slider B, 5-Rod CD, 6-Roller'
    ],
    text: 'In the mechanism shown in Figure Q21, sliders A and B move in vertical and horizontal guides respectively. Rods AB and CD are each of length 4 m and C is the mid-point of AB. At the instant shown, slider A moves downward at a velocity of $0.5\\text{ m/s}$, rod AB makes $45^\\circ$ to the horizontal, and rod CD is horizontal. A roller of radius $0.5\\text{ m}$ is pivoted to rod CD at D and rolls without slipping on a rough concave cylindrical surface of radius $5\\text{ m}$ centred at Q, where QD makes $30^\\circ$ to the vertical. Answer parts (a), (b), and (c).',
    subParts: [
      {
        label: '(a)',
        marks: '10 Marks',
        text: 'Using the method of instantaneous centres, locate the instantaneous centres of rods AB and CD. Hence determine for the instant shown: (i) the angular velocity of rod AB, (ii) the velocity of slider B, (iii) the angular velocity of rod CD, and (iv) the angular velocity of the roller.'
      },
      {
        label: '(b)',
        marks: '03 Marks',
        text: 'Determine the equation of the locus (space centrode) of the instantaneous centre of rod AB with respect to the origin O (intersection of the vertical and horizontal guide axes).'
      },
      {
        label: '(c)',
        marks: '05 Marks',
        text: "Using Gruebler's equation with the numbered kinematic links 1 to 6 shown in Figure Q21, classify all kinematic pairs (lower and higher) and determine the mobility (degrees of freedom) of the mechanism. Discuss what happens to the mobility and motion of the mechanism if the roller is locked to rod CD."
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'For (a), draw perpendiculars to $\\mathbf{v}_A$ (horizontal from $A$) and $\\mathbf{v}_B$ (vertical from $B$) to meet at $I_{AB} = (2\\sqrt{2}, 2\\sqrt{2})$: find $\\omega_{AB}$, $v_B$, and $v_C = \\omega_{AB}\\cdot I_{AB}C$ (down-right at $45^\\circ$).',
      'Next locate $I_{CD}$ where the normal to $\\mathbf{v}_C$ ($45^\\circ$ up-right from $C$) meets line $DQ$ ($60^\\circ$ above $DC$): solve $\\triangle CDI_{CD}$ ($45^\\circ, 60^\\circ, 75^\\circ$) by the Sine Rule to get $\\omega_{CD}$, $v_D$, and $\\omega_{\\text{roller}} = v_D/r$.',
      'For (b), write $I_{AB} = (4\\cos\\theta, 4\\sin\\theta) \\implies x^2 + y^2 = 16$. For (c), count $N=6, j_1=6$ and note how pure no-slip rolling removes the roller’s idle spin freedom so $F_{\\text{eff}} = 1$.'
    ],
    exp: '<strong>Part (a) — Instantaneous Centres &amp; Velocities [10 Marks]:</strong><br>Take origin $O$ at the guide intersection ($+x$ right, $+y$ up). At $45^\\circ$:<br>$$A = (0,\\, 2\\sqrt{2}), \\qquad B = (2\\sqrt{2},\\, 0), \\qquad C = (\\sqrt{2},\\, \\sqrt{2})\\text{ m}$$<br><br><strong>1. Instantaneous centre $I_{AB}$ of rod $AB$:</strong><br>• $\\mathbf{v}_A = 0.5\\text{ m/s}$ downward $\\implies$ perpendicular line is horizontal through $A$ ($y = 2\\sqrt{2}$).<br>• $\\mathbf{v}_B$ is horizontal $\\implies$ perpendicular line is vertical through $B$ ($x = 2\\sqrt{2}$).<br>• Intersection gives $I_{AB} = (2\\sqrt{2},\\, 2\\sqrt{2})\\text{ m}$, so $I_{AB}A = I_{AB}B = 2\\sqrt{2} \\approx 2.828\\text{ m}$ and $I_{AB}C = \\sqrt{(\\sqrt{2})^2 + (\\sqrt{2})^2} = 2.00\\text{ m}$.<br>• <strong>Angular velocity of rod $AB$:</strong> Since $A$ moves downward and $I_{AB}$ lies to the right of $A$, rod $AB$ rotates <strong>anticlockwise (CCW)</strong>:<br>$$\\omega_{AB} = \\frac{v_A}{I_{AB}A} = \\frac{0.5}{2\\sqrt{2}} = \\frac{1}{4\\sqrt{2}} \\approx \\mathbf{0.1768\\text{ rad/s}\\text{ (CCW)}}$$<br>• <strong>Velocity of slider $B$:</strong><br>$$v_B = \\omega_{AB} \\cdot I_{AB}B = \\frac{1}{4\\sqrt{2}}(2\\sqrt{2}) = \\mathbf{0.50\\text{ m/s}\\text{ (to the right)}}$$<br>• <strong>Velocity of midpoint $C$:</strong><br>$$v_C = \\omega_{AB} \\cdot I_{AB}C = \\frac{1}{4\\sqrt{2}}(2) = \\frac{1}{2\\sqrt{2}} \\approx 0.3536\\text{ m/s}$$ directed perpendicular to $I_{AB}C$, i.e., <strong>down-right at $45^\\circ$ below the horizontal</strong> ($\\mathbf{v}_C = (0.25,\\, -0.25)\\text{ m/s}$).<br><br><strong>2. Instantaneous centre $I_{CD}$ of rod $CD$:</strong><br>• Line perpendicular to $\\mathbf{v}_C$ through $C$ slopes up-right at $45^\\circ$ above horizontal $CD$.<br>• Roller centre $D$ moves along a circular arc centred at $Q$, so $\\mathbf{v}_D \\perp QD$ (up-right at $30^\\circ$ above horizontal). The line perpendicular to $\\mathbf{v}_D$ through $D$ is radial line $DQ$, sloping up-left at $60^\\circ$ above $DC$.<br>• These lines meet at $I_{CD}$ forming $\\triangle CDI_{CD}$ with $CD = 4\\text{ m}$, $\\angle I_{CD}CD = 45^\\circ$, $\\angle I_{CD}DC = 60^\\circ$, and $\\angle CI_{CD}D = 180^\\circ - 45^\\circ - 60^\\circ = 75^\\circ$.<br>• By the Sine Rule:<br>$$CI_{CD} = \\frac{4\\sin 60^\\circ}{\\sin 75^\\circ} \\approx 3.5863\\text{ m}, \\qquad DI_{CD} = \\frac{4\\sin 45^\\circ}{\\sin 75^\\circ} \\approx 2.9282\\text{ m}$$<br>• <strong>Angular velocity of rod $CD$:</strong> Because $I_{CD}$ lies above $CD$ while $C$ moves down-right and $D$ moves up-right, rod $CD$ rotates <strong>anticlockwise (CCW)</strong>:<br>$$\\omega_{CD} = \\frac{v_C}{CI_{CD}} = \\frac{0.35355}{3.58630} \\approx \\mathbf{0.0986\\text{ rad/s}\\text{ (CCW)}}$$<br>• <strong>Velocity of roller centre $D$:</strong><br>$$v_D = \\omega_{CD} \\cdot DI_{CD} = 0.098584 \\times 2.92820 = \\frac{1}{2\\sqrt{3}} \\approx 0.2887\\text{ m/s}$$ directed up-right at $30^\\circ$ above horizontal. <em>(Horizontal-rod check: $v_{Dx} = v_D\\cos 30^\\circ = 0.25 = v_{Cx}$, exact!)</em><br>• <strong>Angular velocity of roller ($r = 0.5\\text{ m}$):</strong> For pure rolling without slip on the concave surface below-right of $D$, the contact point $P_c$ is instantaneously at rest ($I_{\\text{roller}} = P_c$). Since centre $D$ moves up-right while the lower contact point $P_c$ is stationary, the roller turns <strong>clockwise (CW)</strong>:<br>$$\\omega_{\\text{roller}} = \\frac{v_D}{r} = \\frac{0.28868}{0.5} = \\frac{1}{\\sqrt{3}} \\approx \\mathbf{0.5774\\text{ rad/s}\\text{ (CW)}}$$<br><br><strong>Part (b) — Locus (Space Centrode) of $I_{AB}$ [03 Marks]:</strong><br>When rod $AB$ (length $L = 4\\text{ m}$) makes an arbitrary angle $\\theta$ with the horizontal ($0 \\le \\theta \\le 90^\\circ$), $A = (0,\\, 4\\sin\\theta)$ and $B = (4\\cos\\theta,\\, 0)$, so the coordinates of $I_{AB} = (x, y)$ are:<br>$$x = 4\\cos\\theta, \\qquad y = 4\\sin\\theta \\implies \\mathbf{x^2 + y^2 = 16}$$<br>Thus the locus of $I_{AB}$ is a <strong>circular arc (quarter-circle in the first quadrant, $x \\ge 0,\\, y \\ge 0$) of radius $4\\text{ m}$ centred at origin $O$</strong>. <em>(Note: The handwritten Answer PDF also unnecessarily computed the locus of midpoint $C$, $x^2 + y^2 = 4$, which was not asked.)</em><br><br><strong>Part (c) — Gruebler Mobility &amp; Effect of Locking Roller [05 Marks]:</strong><br>Count the $N = 6$ numbered links: (1) Fixed frame/guides/track, (2) Slider $A$, (3) Rod $AB$, (4) Slider $B$, (5) Rod $CD$, (6) Roller.<br>• <strong>Lower (primary) pairs ($j_1 = 6$):</strong> (1–2) sliding (slider $A$), (2–3) turning (pin $A$), (3–4) turning (pin $B$), (1–4) sliding (slider $B$), (3–5) turning (pin $C$), (5–6) turning (pin $D$).<br>• <strong>Roller–track contact pair (1–6):</strong><br>&nbsp;&nbsp;– <em>Standard general-contact model ($j_2 = 1$ higher pair, permitting roll + slip):</em><br>$$F = 3(N - 1) - 2j_1 - j_2 = 3(6 - 1) - 2(6) - 1 = 15 - 12 - 1 = 2$$<br>&nbsp;&nbsp;Here 1 DOF is a <strong>local/passive roller spin freedom</strong>; the rough no-slip rolling condition removes that 1 redundant spin DOF, leaving an <strong>effective mobility $F_{\\text{eff}} = 2 - 1 = \\mathbf{1}$</strong> (fully constrained, viable single-input mechanism!).<br>&nbsp;&nbsp;– <em>Pure no-slip rolling contact model (2 constraints, so $j_1^{\\text{eff}} = 7,\\, j_2 = 0$):</em><br>$$F = 3(6 - 1) - 2(7) - 0 = \\mathbf{1}$$<br>• <strong>If the roller (6) is locked to rod $CD$ (5):</strong> Links 5 and 6 merge into one rigid link ($N = 5$) and pin joint (5–6) disappears ($j_1 = 5$).<br>&nbsp;&nbsp;– If sliding is allowed at the contact ($j_2 = 1$): $F = 3(5 - 1) - 2(5) - 1 = \\mathbf{1}$. The <strong>gross kinematics of links 2, 3, 4, and 5 remain unchanged</strong>, but rolling contact becomes pure sliding, causing high friction, wear, and energy loss.<br>&nbsp;&nbsp;– If the rough surface strictly prohibits slip ($j_1^{\\text{eff}} = 6,\\, j_2 = 0$): $F = 3(4) - 2(6) = \\mathbf{0}$, so the mechanism jams/locks.<br><em>(Answer PDF Discrepancy Note: The handwritten Answer PDF computed $F = 2$ and erroneously claimed “the system is not viable as a mechanism” until the roller is locked. In reality, the roller’s extra DOF is a passive/redundant local freedom eliminated by pure rolling, so the unlocked mechanism IS fully viable with $F_{\\text{eff}} = 1$.)</em>'
  },
  {
    id: 'ME14-Q22',
    numberLabel: 'Q22',
    year: '2015 · 14 Batch',
    unit: 'Coriolis Acceleration',
    section: 'Section B · Dynamics (Structured)',
    layoutTag: 'Structured · Aircraft Nose Gear & Coriolis (17 Marks)',
    kind: 'structured',
    marks: '17 Marks',
    diagram: 'me14-q22',
    diagramLabel: 'Figure Q22 · Aircraft Nose-Wheel Landing Gear Mechanism',
    diagramAlt:
      'Aircraft nose-wheel landing gear mechanism with main strut OA = 2 m inclined at 30 degrees to vertical pivoted at O, vertical hydraulic cylinder PA = 1 m pivoted at P, and piston B moving downward relative to the cylinder at 0.2 m/s with PB = BA = 0.5 m.',
    givenData: [
      'Main strut $OA = 2\\text{ m}$ at $30^\\circ$ to the vertical',
      'Hydraulic cylinder $PA$ is vertical; $PB = BA = 0.5\\text{ m}$ ($PA = 1.0\\text{ m}$)',
      'Piston $B$ moves downward relative to cylinder at $v_s = 0.2\\text{ m/s}$',
      'Polar formulas: $v_r = \\dot{r}$, $v_\\theta = \\dot{\\theta}\\times r$, $a_r = \\ddot{r} + \\dot{\\theta}\\times(\\dot{\\theta}\\times r)$, $a_\\theta = (\\ddot{\\theta}\\times r) + (2\\dot{\\theta}\\times\\dot{r})$'
    ],
    text: 'Figure Q22 shows a schematic diagram of a nose-wheel landing gear mechanism of an aircraft. The main strut OA of length $2\\text{ m}$ is pivoted at O and makes an angle of $30^\\circ$ to the vertical at the instant shown. The landing gear is operated by a hydraulic actuator cylinder PA pivoted at P, which is vertical at this instant with $PB = BA = 0.5\\text{ m}$. The piston B moves downward relative to the cylinder at a uniform speed of $0.2\\text{ m/s}$.\nYou may assume the following expressions, with usual notation, for the radial and transverse components of velocity and acceleration of a particle in plane-polar coordinates: $v_r = \\dot{r},\\; v_\\theta = (\\dot{\\theta} \\times r),\\; a_r = (\\ddot{r} + \\dot{\\theta} \\times (\\dot{\\theta} \\times r)),\\; a_\\theta = ((\\ddot{\\theta} \\times r) + (2\\dot{\\theta} \\times \\dot{r}))$.',
    subParts: [
      {
        label: '(a)',
        marks: '12 Marks',
        text: 'Draw the velocity diagram for the mechanism at the instant shown and determine the angular velocity of the main strut OA and the angular velocity of the hydraulic cylinder PA (clearly indicating their directions).'
      },
      {
        label: '(b)',
        marks: '05 Marks',
        text: "Determine the magnitude and direction of the Coriolis component of acceleration between the piston ($B$) and the coincident point ($B'$) on the hydraulic cylinder."
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'For (a), let $A\'$ be the coincident point on cylinder $PA$ at $A$. Write $\\mathbf{v}_A = \\mathbf{v}_{A\'} + \\mathbf{v}_{A/A\'}$ where $\\mathbf{v}_{A/A\'} = 0.2\\text{ m/s}$ downward (vertical), $\\mathbf{v}_{A\'}$ is horizontal ($\\perp PA$), and $\\mathbf{v}_A$ is perpendicular to $OA$ ($30^\\circ$ below horizontal).',
      'Solve the $30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$ velocity triangle: $v_A \\sin 30^\\circ = 0.2 \\implies v_A = 0.4\\text{ m/s}$ and $v_{A\'} = v_A \\cos 30^\\circ = 0.2\\sqrt{3}\\text{ m/s}$. Divide by $OA = 2\\text{ m}$ and $PA = 1\\text{ m}$.',
      'For (b), compute $a_c = 2\\omega_{PA} v_s$ and find its direction by rotating $\\mathbf{v}_{B/B\'}$ (downward) by $90^\\circ$ in the CCW direction of $\\boldsymbol{\\omega}_{PA}$.'
    ],
    exp: '<strong>Part (a) — Velocity Diagram &amp; Angular Velocities [12 Marks]:</strong><br>Let $A$ be the pin connecting the piston rod to main strut $OA$, and let $A\'$ be the coincident point instantaneously on the hydraulic cylinder $PA$ ($PA = PB + BA = 0.5 + 0.5 = 1.0\\text{ m}$).<br>• Relative velocity of piston/rod $A$ with respect to cylinder $A\'$: $\\mathbf{v}_{A/A\'} = \\mathbf{v}_{B/B\'} = 0.2\\text{ m/s}$ directed straight <strong>downward</strong> along vertical cylinder $PA$.<br>• Transverse velocity of $A\'$ on vertical cylinder $PA$: $\\mathbf{v}_{A\'} \\perp PA$, hence purely <strong>horizontal</strong>.<br>• Velocity of pin $A$ on main strut $OA$: $\\mathbf{v}_A \\perp OA$. Since $OA$ slopes down-left at $30^\\circ$ to the vertical, $\\mathbf{v}_A$ lies at $30^\\circ$ below the positive horizontal (down-right).<br><br>Constructing the right-angled velocity triangle $\\triangle o a\' a$ from pole $o$ using $\\mathbf{v}_A = \\mathbf{v}_{A\'} + \\mathbf{v}_{A/A\'}$:<br>• Draw $\\vec{oa\'}$ horizontally to the right (direction of $\\mathbf{v}_{A\'}$), drop $\\vec{a\'a} = 0.2\\text{ m/s}$ vertically downward, and close the hypotenuse $\\vec{oa}$ at $30^\\circ$ below the horizontal:<br>$$v_A = \\frac{v_{A/A\'}}{\\sin 30^\\circ} = \\frac{0.2}{0.5} = \\mathbf{0.40\\text{ m/s}\\text{ (down-right at }30^\\circ\\text{ below horizontal)}}$$<br>$$v_{A\'} = v_A \\cos 30^\\circ = 0.40 \\times \\frac{\\sqrt{3}}{2} = 0.2\\sqrt{3} \\approx \\mathbf{0.3464\\text{ m/s}\\text{ (horizontally to the right)}}$$<br><br>Therefore, the angular velocities are:<br>• <strong>Main strut $OA$ ($OA = 2\\text{ m}$):</strong> Since $A$ moves down-right about top-right pivot $O$, $OA$ rotates <strong>anticlockwise (CCW)</strong>:<br>$$\\omega_{OA} = \\frac{v_A}{OA} = \\frac{0.40}{2.0} = \\mathbf{0.20\\text{ rad/s}\\text{ (anticlockwise)}}$$<br>• <strong>Hydraulic cylinder $PA$ ($PA = 1.0\\text{ m}$):</strong> Since $A\'$ moves horizontally to the right below fixed pivot $P$, cylinder $PA$ also rotates <strong>anticlockwise (CCW)</strong>:<br>$$\\omega_{PA} = \\frac{v_{A\'}}{PA} = \\frac{0.2\\sqrt{3}}{1.0} = \\frac{\\sqrt{3}}{5} \\approx \\mathbf{0.3464\\text{ rad/s}\\text{ (anticlockwise)}}$$<br><br><strong>Part (b) — Coriolis Component of Acceleration [05 Marks]:</strong><br>The Coriolis acceleration of piston $B$ relative to coincident point $B\'$ on the rotating cylinder is $\\mathbf{a}_c = 2\\,\\boldsymbol{\\omega}_{PA} \\times \\mathbf{v}_{B/B\'}$ (note it depends on $\\omega_{PA}$ and $v_s$, independent of distance $PB$):<br>• <strong>Magnitude:</strong><br>$$a_c = 2\\omega_{PA} v_s = 2\\left(\\frac{\\sqrt{3}}{5}\\right)(0.2) = \\frac{2\\sqrt{3}}{25} \\approx \\mathbf{0.1386\\text{ m/s}^2}$$<br>• <strong>Direction:</strong> Rotating $\\mathbf{v}_{B/B\'}$ (straight <strong>downward</strong>) by $90^\\circ$ in the <strong>anticlockwise (CCW)</strong> sense of $\\boldsymbol{\\omega}_{PA}$ yields a vector directed <strong>horizontally to the right</strong> (i.e., $+0.1386\\,\\hat{i}\\text{ m/s}^2$ for $B$ relative to $B\'$).'
  },
  {
    id: 'ME14-Q23',
    numberLabel: 'Q23',
    year: '2015 · 14 Batch',
    unit: 'Damped & Forced Vibrations',
    section: 'Section B · Dynamics (Structured)',
    layoutTag: 'Structured · SDOF Viscously Damped Vibration (15 Marks)',
    kind: 'structured',
    marks: '15 Marks',
    givenData: [
      'Machine mass $m = 200\\text{ kg}$',
      'Total spring stiffness $k = 80\\text{ kN/m} = 80{,}000\\text{ N/m}$',
      'Free vibration amplitude: $a_1 = 21.6\\text{ mm} \\to a_4 = 1.2\\text{ mm}$ in $3$ complete oscillations ($n - 1 = 3$)',
      'Formula given: $\\dfrac{a_1}{a_n} = e^{\\frac{2(n-1)\\pi\\beta}{\\sqrt{1-\\beta^2}}}$',
      'Part (d): Single new spring $k_{\\text{new}} = 10\\text{ kN/m}$, same damper'
    ],
    text: 'A machine of mass $200\\text{ kg}$ is mounted on springs of total stiffness $80\\text{ kN/m}$ together with a viscous damper. During a free vibration test, the amplitude of oscillation falls from $21.6\\text{ mm}$ to $1.2\\text{ mm}$ in $3$ complete oscillations.\nYou may use the standard logarithmic decrement relation $\\dfrac{a_1}{a_n} = e^{\\frac{2(n-1)\\pi\\beta}{\\sqrt{1-\\beta^2}}}$, where $\\beta$ is the damping ratio. Answer parts (a) to (d).',
    subParts: [
      {
        label: '(a)',
        marks: '04 Marks',
        text: 'Determine the damping ratio ($\\beta$) of the system.'
      },
      {
        label: '(b)',
        marks: '04 Marks',
        text: 'Calculate the damping constant ($c$) of the viscous damper.'
      },
      {
        label: '(c)',
        marks: '02 Marks',
        text: 'Find the natural frequency of damped vibration.'
      },
      {
        label: '(d)',
        marks: '05 Marks',
        text: 'If the original springs are replaced by a single spring of stiffness $10\\text{ kN/m}$ while retaining the same viscous damper, determine the maximum mass that can be mounted on this system so that the response to an initial disturbance is non-oscillatory.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'For (a), 3 complete oscillations means $n - 1 = 3$ (from peak $a_1$ to peak $a_4$): take $\\ln(21.6 / 1.2) = \\ln(18) = \\frac{6\\pi\\beta}{\\sqrt{1-\\beta^2}}$ and solve for $\\beta$.',
      'For (b) & (c), compute undamped natural frequency $\\omega_n = \\sqrt{k/m} = 20\\text{ rad/s}$, then $c = 2\\beta\\sqrt{mk}$ and $\\omega_d = \\omega_n\\sqrt{1-\\beta^2}$.',
      'For (d), non-oscillatory motion requires critical or overdamping ($\\beta_{\\text{new}} \\ge 1$, i.e., $c \\ge 2\\sqrt{m_{\\text{new}} k_{\\text{new}}}$): solve for $m_{\\max} = c^2 / (4k_{\\text{new}})$.'
    ],
    exp: '<strong>Part (a) — Damping Ratio $\\beta$ [04 Marks]:</strong><br>After $3$ complete oscillations, $n - 1 = 3$ (going from $a_1 = 21.6\\text{ mm}$ to $a_4 = 1.2\\text{ mm}$):<br>$$\\ln\\left(\\frac{a_1}{a_4}\\right) = \\frac{2(3)\\pi\\beta}{\\sqrt{1-\\beta^2}} \\implies \\ln\\left(\\frac{21.6}{1.2}\\right) = \\ln(18) = 2.89037 = \\frac{6\\pi\\beta}{\\sqrt{1-\\beta^2}}$$<br>Let $r = \\frac{\\beta}{\\sqrt{1-\\beta^2}} = \\frac{\\ln(18)}{6\\pi} = \\frac{2.89037}{18.84956} = 0.153339$. Squaring and solving for $\\beta$:<br>$$\\beta = \\frac{r}{\\sqrt{1 + r^2}} = \\frac{0.153339}{\\sqrt{1 + 0.153339^2}} = \\mathbf{0.1516}\\;\\text{(exact: }0.15157\\text{)}$$<br><br><strong>Part (b) — Viscous Damping Constant $c$ [04 Marks]:</strong><br>Critical damping constant of the original system ($m = 200\\text{ kg}$, $k = 80{,}000\\text{ N/m}$):<br>$$c_c = 2\\sqrt{mk} = 2\\sqrt{200 \\times 80{,}000} = 2\\sqrt{16 \\times 10^6} = 8000\\text{ N}\\cdot\\text{s/m}$$<br>$$c = \\beta c_c = 0.151567 \\times 8000 = \\mathbf{1212.5\\text{ N}\\cdot\\text{s/m}}$$<br><em>(Using rounded $\\beta = 0.1516$ gives $c = 1212.8\\text{ N}\\cdot\\text{s/m}$.)</em><br><br><strong>Part (c) — Natural Frequency of Damped Vibration [02 Marks]:</strong><br>Undamped circular natural frequency:<br>$$\\omega_n = \\sqrt{\\frac{k}{m}} = \\sqrt{\\frac{80{,}000}{200}} = \\sqrt{400} = 20.0\\text{ rad/s}$$<br>Damped natural frequency:<br>$$\\omega_d = \\omega_n\\sqrt{1 - \\beta^2} = 20\\sqrt{1 - (0.151567)^2} = \\mathbf{19.77\\text{ rad/s}}$$<br>(Equivalently, in hertz: $f_d = \\frac{\\omega_d}{2\\pi} = \\mathbf{3.146\\text{ Hz}}$.)<br><br><strong>Part (d) — Maximum Mass for Non-Oscillatory Response [05 Marks]:</strong><br>With $k_{\\text{new}} = 10\\text{ kN/m} = 10{,}000\\text{ N/m}$ and the same damper $c = 1212.54\\text{ N}\\cdot\\text{s/m}$, non-oscillatory motion requires $\\beta_{\\text{new}} \\ge 1$ (critically damped or overdamped):<br>$$\\beta_{\\text{new}} = \\frac{c}{2\\sqrt{m_{\\text{new}} k_{\\text{new}}}} \\ge 1 \\implies m_{\\text{new}} \\le \\frac{c^2}{4 k_{\\text{new}}}$$<br>$$m_{\\max} = \\frac{(1212.54)^2}{4 \\times 10{,}000} = \\frac{1{,}470{,}252}{40{,}000} = \\mathbf{36.76\\text{ kg}}$$<br><em>(Using rounded $c = 1212.8\\text{ N}\\cdot\\text{s/m}$ gives $36.77\\text{ kg}$; the Answer PDF obtains $36.75\\text{ kg}$ from rounding intermediate values.)</em>'
  }
];
