import type { PlaygroundQuestion } from '../types';

const Q7_9_CONTEXT =
  "For Question 7 - Question 9, refer Figure Q.7-9. Given that the centroidal $X'$ and $Y'$ axes are parallel to $X$ and $Y$ axes respectively and Coordinates of centroid 'C' is given as $C = (0.93, 1.93)$.";

const Q7_9_GIVEN = [
  'Vertical leg: $1\\text{ cm} \\times 5\\text{ cm}$',
  'Horizontal leg: $3\\text{ cm}$ total width $\\times 1\\text{ cm}$ high',
  'Centroid $C = (0.93,\\, 1.93)\\text{ cm}$',
  "$X' \\parallel X$, $Y' \\parallel Y$ through $C$"
];

const Q11_12_CONTEXT =
  "For Question 11 and Question 12, refer Figure Q.11-12. The shear force diagram of a 8 m long beam which is simply supported at its ends is shown in Figure Q.11-12. This beam carries a uniformly distributed load of intensity 'w' per unit length over a length of 4 m of the beam and a concentrated load of magnitude 'P'. The self-weight of the beam is significant and has to be considered as a uniformly distributed load.";

const Q11_12_GIVEN = [
  'Simply supported span $L = 8\\text{ m}$ ($4\\text{ m} + 4\\text{ m}$)',
  'Left half SFD: $+420\\text{ N}$ to $+220\\text{ N}$',
  'Midspan drop: $+220\\text{ N}$ to $-80\\text{ N}$',
  'Right half SFD: $-80\\text{ N}$ to $-560\\text{ N}$',
  'Uniform self-weight over full $8\\text{ m}$; applied UDL $w$ over $4\\text{ m}$'
];

const Q13_14_CONTEXT =
  'For Question 13 and Question 14, refer Figure Q.13-14. A beam of length $L$ is placed on two supports and loaded symmetrically as shown in Figure Q.13-14.';

const Q13_14_GIVEN = [
  'Total beam length $= L$',
  'Symmetric supports at distance $a$ from each end',
  'Three equal point loads $P$: at left end, midspan, and right end'
];

const Q15_18_CONTEXT =
  'For Question 15 - Question 18, refer Figure Q.15-18. Symmetrical Fink roof truss supported by a pin at $A$ and a roller at $J$, with 8 equal top-chord segments, $30^\\circ$ roof pitch, $36\\text{ m}$ bottom chord ($6\\text{ m} + 6\\text{ m} + 12\\text{ m} + 6\\text{ m} + 6\\text{ m}$), five $2\\text{ kN}$ top-chord loads, and three $5\\text{ kN}$ bottom-chord loads at $F$, $G$, and $H$.';

const Q15_18_GIVEN = [
  'Bottom chord $AJ = 36\\text{ m}$ ($6 + 6 + 12 + 6 + 6\\text{ m}$)',
  '8 equal top-chord segments at $30^\\circ$ pitch (each $3\\sqrt{3}\\text{ m}$, horizontal projection $4.5\\text{ m}$)',
  'Top loads: $2\\text{ kN}$ at $C, D, E$ and right mirrors ($5 \\times 2\\text{ kN} = 10\\text{ kN}$)',
  'Bottom loads: $5\\text{ kN}$ at $F, G, H$ only (asymmetric — none at $I$)',
  'Struts $BF$, $IK$, and upper struts at $D, D\'$ are perpendicular to top chords'
];

export const ME1032_2016_QUESTIONS: PlaygroundQuestion[] = [
  // ===========================================================================
  // SECTION A — STATICS (Q1–Q20)
  // ===========================================================================
  {
    id: 'ME15-Q1',
    numberLabel: 'Q1',
    year: 'June 2016 · 15 Batch',
    unit: 'Composite Centroids',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.1 · L-Section Centroid',
    kind: 'mcq',
    diagram: 'me15-q1',
    diagramLabel: 'Figure Q.1 · L-Shaped Plane Area (Dimensions in mm)',
    diagramAlt: 'L-shaped plane area in the first quadrant with vertical leg 60 mm high by 20 mm wide and horizontal leg 80 mm wide by 20 mm high.',
    givenData: [
      'Vertical leg: $20\\text{ mm} \\times 60\\text{ mm}$',
      'Total base width: $80\\text{ mm}$, height: $20\\text{ mm}$',
      'All dimensions in $\\text{mm}$'
    ],
    text: 'The coordinates of centroid of the plane area in Figure Q.1 would be;',
    opts: [
      '$(30,\\, 20)$',
      '$(20,\\, 13.33)$',
      '$(31.67,\\, 20)$',
      '$(31.67,\\, 21.67)$',
      'None of the above.'
    ],
    ans: 0,
    hints: [
      'Split the L-section into two non-overlapping rectangles: a full-height left vertical strip ($20 \\times 60\\text{ mm}$) and the remaining right horizontal strip ($60 \\times 20\\text{ mm}$).',
      'Notice both rectangles have the exact same area: $A_1 = 20 \\times 60 = 1200\\text{ mm}^2$ and $A_2 = 60 \\times 20 = 1200\\text{ mm}^2$.',
      'Find their individual centroids $(10,\\, 30)$ and $(50,\\, 10)$, then take the simple midpoint because $A_1 = A_2$.'
    ],
    exp: 'Divide the L-section along $x = 20\\text{ mm}$ into two rectangles:<br>• <strong>Vertical rectangle (1):</strong> $20 \\times 60\\text{ mm} \\implies A_1 = 1200\\text{ mm}^2$, centroid $(x_1, y_1) = (10,\\, 30)\\text{ mm}$.<br>• <strong>Horizontal rectangle (2):</strong> $(80 - 20) \\times 20 = 60 \\times 20\\text{ mm} \\implies A_2 = 1200\\text{ mm}^2$, centroid $(x_2, y_2) = (20 + 30,\\, 10) = (50,\\, 10)\\text{ mm}$.<br><br>Computing the composite centroid:<br>$$\\bar{x} = \\frac{A_1 x_1 + A_2 x_2}{A_1 + A_2} = \\frac{1200(10) + 1200(50)}{2400} = \\mathbf{30\\text{ mm}}$$<br>$$\\bar{y} = \\frac{A_1 y_1 + A_2 y_2}{A_1 + A_2} = \\frac{1200(30) + 1200(10)}{2400} = \\mathbf{20\\text{ mm}}$$<br>Hence the centroid is at <strong>$(30,\\, 20)$</strong> — Option <strong>(A)</strong>.'
  },
  {
    id: 'ME15-Q2',
    numberLabel: 'Q2',
    year: 'June 2016 · 15 Batch',
    unit: 'Shear Force & Bending Moment',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.2 · Cantilever with Point Load & Couple',
    kind: 'mcq',
    diagram: 'me15-q2',
    diagramLabel: 'Figure Q.2 · Loaded 6 m Cantilever Beam AB',
    diagramAlt: 'Cantilever beam AB fixed at wall A, 6 m long, carrying a 20 kNm counter-clockwise couple at C (4 m from A) and a 4 kN downward point load at free end B.',
    givenData: [
      'Cantilever fixed at $A$, length $6\\text{ m}$ ($AC = 4\\text{ m}$, $CB = 2\\text{ m}$)',
      'Applied couple at $C$: $20\\text{ kNm}$ counter-clockwise',
      'Point load at $B$: $4\\text{ kN}$ downward'
    ],
    text: 'The maximum absolute bending moment in the loaded cantilever beam of 6 m long, shown in Figure Q.2 is,',
    opts: ['16 kNm', '4 kNm', '8 kNm', '12 kNm', '44 kNm'],
    ans: 3,
    hints: [
      'Check the rotation sense of the $20\\text{ kNm}$ couple at $C$ carefully: the arrow is counter-clockwise (CCW), which opposes the clockwise moment of the downward $4\\text{ kN}$ load.',
      'Work from the free end $B$ toward the fixed support $A$: just right of $C$, $M(C^+) = -4 \\times 2 = -8\\text{ kNm}$ (hogging).',
      'Crossing the CCW couple at $C$ adds $+20\\text{ kNm}$ (sagging), jumping $M$ to $+12\\text{ kNm}$ at $C^-$, then changing linearly to $-4\\text{ kNm}$ at $A$. Compare $|M|$ at $A$, $C^-$, and $C^+$.'
    ],
    exp: 'Taking sagging bending moment as positive and evaluating from the free end $B$ ($x = 6\\text{ m}$) back to the fixed wall $A$ ($x = 0$):<br>• <strong>Segment $CB$ ($4 < x \\le 6\\text{ m}$):</strong> Only the $4\\text{ kN}$ downward load acts on the right segment:<br>$$M(x) = -4(6 - x) \\implies M(B) = 0,\\quad M(C^+) = -4(2) = -8\\text{ kNm}\\text{ (hogging)}$$<br>• <strong>Jump at $C$ ($x = 4\\text{ m}$):</strong> The $20\\text{ kNm}$ couple at $C$ is <strong>counter-clockwise (CCW)</strong>, which induces a $+20\\text{ kNm}$ sagging jump on the right free body:<br>$$M(C^-) = -8 + 20 = \\mathbf{+12\\text{ kNm}}\\text{ (sagging)}$$<br>• <strong>Segment $AC$ ($0 \\le x < 4\\text{ m}$):</strong><br>$$M(x) = 20 - 4(6 - x) = 4x - 4 \\implies M(A) = -4\\text{ kNm}\\text{ (hogging)}$$<br><br>Comparing magnitudes $|M(A)| = 4\\text{ kNm}$, $|M(C^+)| = 8\\text{ kNm}$, and $|M(C^-)| = 12\\text{ kNm}$, the maximum absolute bending moment is <strong>$12\\text{ kNm}$</strong> (occurring just left of $C$) — Option <strong>(D)</strong>.'
  },
  {
    id: 'ME15-Q3',
    numberLabel: 'Q3',
    year: 'June 2016 · 15 Batch',
    unit: 'Shear Force & Bending Moment',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Text-Only 5-Opt · Simply Supported UDL Shear',
    kind: 'mcq',
    givenData: ['Simply supported beam of span $2L$', 'UDL intensity $= 3w$ per unit length'],
    text: 'The absolute maximum shear force in a simply supported beam of length $2L$, carrying a uniformly distributed load of intensity $3w$ per unit length is,',
    opts: [
      '$\\dfrac{3wL}{2}$',
      '$3wL$',
      '$\\dfrac{3wL^2}{2}$',
      '$\\dfrac{9wL^2}{4}$',
      '$\\dfrac{3wL}{4}$'
    ],
    ans: 1,
    hints: [
      'First compute the total downward load on the beam: $\\text{intensity} \\times \\text{span} = (3w)(2L)$.',
      'By symmetry, each simple support carries half of the total load.',
      'For a simply supported beam with full-span UDL, the maximum shear force occurs at the supports and equals the support reaction.'
    ],
    exp: 'Total downward distributed load on the beam of span $2L$:<br>$$W = (\\text{intensity}) \\times (\\text{length}) = (3w)(2L) = 6wL$$<br>By symmetry, each end support reaction is:<br>$$R_A = R_B = \\frac{6wL}{2} = 3wL$$<br>The shear force varies linearly from $+3wL$ at the left support to $-3wL$ at the right support, so the absolute maximum shear force is <strong>$3wL$</strong> — Option <strong>(B)</strong>. <em>(Check units: $wL^2$ has units of bending moment, ruling out C and D immediately.)</em>'
  },
  {
    id: 'ME15-Q4',
    numberLabel: 'Q4',
    year: 'June 2016 · 15 Batch',
    unit: 'Second Moments of Area',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.4 · Regular Hexagon Principal Axes',
    kind: 'mcq',
    diagram: 'me15-q4',
    diagramLabel: 'Figure Q.4 · Regular Hexagonal Plane Area',
    diagramAlt: 'Regular hexagonal plane area of side length a with centroid C and orthogonal centroidal axes X and Y.',
    givenData: [
      'Regular hexagon of side length $a$',
      'Centroidal $I_x = I_0$',
      'Centroidal axes $X, Y$ (both axes of symmetry)'
    ],
    text: "Following statements are made on the regular hexagonal plane area having length of each side '$a$' as shown in Figure Q.4. (It is given that the second moment of area of this plane area about X-axis passing through the centroid is $I_0$)\nA. The polar moment of area about Z-axis passing through centroid ($I_z$) is $2I_0$.\nB. All principal axes passing through the centroid are axes of symmetry.\nC. The second moment of area about Y-axis passing through centroid ($I_y$) is $I_0$.\nD. The product of moment of area about X and Y-axes passing through centroid ($I_{xy}$) is $2I_0$.\nWhich of the above statements are correct?",
    opts: ['B and D', 'A, B and C', 'B, C and D', 'A and C', 'Only B'],
    ans: 3,
    hints: [
      'For any regular polygon with $n \\ge 3$ sides (such as an equilateral triangle, square, or regular hexagon), the second moment of area is identical about EVERY centroidal axis ($I_x = I_y = I_0$).',
      'Because $X$ and $Y$ are orthogonal axes of symmetry, $I_{xy} = 0$, and by the perpendicular axis theorem $I_z = I_x + I_y$.',
      'Watch Statement B carefully: when $I_x = I_y$ and $I_{xy} = 0$, EVERY centroidal axis (at ANY angle, e.g. $15^\\circ$) is a principal axis — are all of those axes of symmetry of the hexagon?'
    ],
    exp: 'Evaluate each statement for a regular hexagon of side $a$ ($I_x = I_0 = \\frac{5\\sqrt{3}}{16}a^4$):<br>• <strong>Statement C — True:</strong> Every regular polygon with $n \\ge 3$ sides has rotational symmetry of order $\\ge 3$, which forces the second moment of area to be the same about every centroidal axis: $I_y = I_x = I_0$.<br>• <strong>Statement A — True:</strong> By the perpendicular axis theorem, the centroidal polar moment of area is $I_z = I_x + I_y = I_0 + I_0 = 2I_0$.<br>• <strong>Statement B — False:</strong> Because $I_x = I_y = I_0$ and $I_{xy} = 0$, Mohr’s circle for inertia shrinks to a single point $(I_0, 0)$, meaning <em>every</em> line through the centroid $C$ at any angle is a principal axis. However, a regular hexagon has only 6 axes of symmetry (spaced every $30^\\circ$); for example, the centroidal axis at $15^\\circ$ is a principal axis but is <strong>not</strong> an axis of symmetry.<br>• <strong>Statement D — False:</strong> Since $X$ and $Y$ are axes of symmetry, the product moment of area is $I_{xy} = 0$ (not $2I_0$).<br><br>Therefore only <strong>A and C</strong> are correct — Option <strong>(D)</strong>.'
  },
  {
    id: 'ME15-Q5',
    numberLabel: 'Q5',
    year: 'June 2016 · 15 Batch',
    unit: 'Composite Centroids',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.5 · Trapezoid Centroid Height',
    kind: 'mcq',
    diagram: 'me15-q5',
    diagramLabel: 'Figure Q.5 · Symmetric Trapezoidal Plane Area',
    diagramAlt: 'Symmetric trapezoid resting on horizontal base B-B with top width 4 cm, base segments 3 cm + 4 cm + 3 cm (total 10 cm), and height 6 cm.',
    givenData: [
      'Top parallel edge $a = 4\\text{ cm}$',
      'Bottom base $b = 3 + 4 + 3 = 10\\text{ cm}$',
      'Height $h = 6\\text{ cm}$'
    ],
    text: 'What is the distance to the centroid of the plane area in Figure Q.5 from the base B-B?',
    opts: ['1.80 cm', '2.667 cm', '2.142 cm', '3.176 cm', '2.571 cm'],
    ans: 4,
    hints: [
      'Decompose the symmetric trapezoid into a central rectangle ($4 \\times 6\\text{ cm}$) and two identical right triangles (each base $3\\text{ cm}$, height $6\\text{ cm}$).',
      'The rectangle centroid lies at $h/2 = 3\\text{ cm}$ above B–B, while each triangle centroid lies at $h/3 = 2\\text{ cm}$ above B–B.',
      'Compute $\\bar{y} = \\frac{A_{\\text{rect}}(3) + 2 A_{\\text{tri}}(2)}{A_{\\text{rect}} + 2 A_{\\text{tri}}}$, or apply the trapezoid formula $\\bar{y} = \\frac{h}{3}\\frac{b + 2a}{b + a}$.'
    ],
    exp: 'Split the trapezoid into a central rectangle and two side right triangles:<br>• <strong>Central rectangle:</strong> $A_1 = 4 \\times 6 = 24\\text{ cm}^2$, $y_1 = 6/2 = 3\\text{ cm}$.<br>• <strong>Two side triangles combined:</strong> $A_2 = 2 \\times \\frac{1}{2}(3)(6) = 18\\text{ cm}^2$, $y_2 = 6/3 = 2\\text{ cm}$.<br><br>Distance from base $B\\text{–}B$ to the centroid:<br>$$\\bar{y} = \\frac{A_1 y_1 + A_2 y_2}{A_1 + A_2} = \\frac{24(3) + 18(2)}{24 + 18} = \\frac{72 + 36}{42} = \\frac{108}{42} = \\frac{18}{7} \\approx \\mathbf{2.571\\text{ cm}}$$<br><em>(Formula check: $\\bar{y} = \\frac{h}{3}\\cdot\\frac{b + 2a}{b + a} = \\frac{6}{3}\\cdot\\frac{10 + 8}{10 + 4} = \\frac{18}{7} = 2.571\\text{ cm}$.)</em> Option <strong>(E)</strong> is correct.'
  },
  {
    id: 'ME15-Q6',
    numberLabel: 'Q6',
    year: 'June 2016 · 15 Batch',
    unit: 'Second Moments of Area',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Visual 5-Opt · Built-Up Beam Deflection',
    kind: 'mcq',
    givenData: [
      'Four steel plates, each $10\\text{ mm} \\times 150\\text{ mm}$',
      'Simply supported beam with central point load',
      'Centroidal principal axis $X\\text{–}X$ kept horizontal'
    ],
    text: 'A steel beam is to be made by welding four steel plates, each having a cross section of 10 mm × 150 mm. Five built-up beam sections considered are shown below.\nThis built-up beam will be used as a simply supported beam which will carry a concentrated load at the centre of the span. Which of the following built-up section will result in the maximum deflection?\n(Assume that the centroidal principal axis X-X is kept horizontal for all cases)',
    opts: ['(A)', '(B)', '(C)', '(D)', '(E)'],
    optDiagrams: ['me15-q6-a', 'me15-q6-b', 'me15-q6-c', 'me15-q6-d', 'me15-q6-e'],
    ans: 1,
    hints: [
      'For a simply supported beam with central concentrated load $P$, the midspan deflection is $\\delta_{\\max} = \\frac{PL^3}{48 E I_{xx}}$, which is inversely proportional to $I_{xx}$.',
      'To get the MAXIMUM deflection, look for the built-up section with the MINIMUM second moment of area $I_{xx}$ about the horizontal neutral axis X–X.',
      'All five sections have two vertical $10 \\times 150\\text{ mm}$ plates centered on X–X; the difference is the distance $d$ of the two horizontal plates from X–X ($+2Ad^2$). Which diagram packs both horizontal plates closest to X–X?'
    ],
    exp: 'Central deflection of a simply supported beam under load $P$ is $\\delta_{\\max} = \\frac{PL^3}{48 E I_{xx}}$. Because $P, L, E$ are identical for all five beams, <strong>maximum deflection occurs for the section with the smallest $I_{xx}$</strong>.<br><br>Every section has two vertical plates ($10 \\times 150\\text{ mm}$) centered on $X\\text{–}X$, contributing $2 \\times \\frac{10 \\times 150^3}{12} = 5.625 \\times 10^6\\text{ mm}^4$, plus two horizontal plates ($A_h = 1500\\text{ mm}^2$, $I_{h0} = \\frac{150 \\times 10^3}{12} = 0.0125 \\times 10^6\\text{ mm}^4$) offset by distance $d$ from $X\\text{–}X$:<br>$$I_{xx} = 5.65 \\times 10^6 + 2(1500)d^2\\text{ mm}^4$$<br>• <strong>(B)</strong> Horizontal plates touch directly along $X\\text{–}X$ ($d = 5\\text{ mm}$): $I_{xx} = \\mathbf{5.725 \\times 10^6\\text{ mm}^4}$ <strong>(minimum $I_{xx} \\implies$ maximum deflection!)</strong><br>• <strong>(A)</strong> Horizontal plates separated across $X\\text{–}X$ ($d > 5\\text{ mm}$): larger $I_{xx}$.<br>• <strong>(C)</strong> Box with horizontal plates flush inside ($d = 70\\text{ mm}$): $I_{xx} = 20.35 \\times 10^6\\text{ mm}^4$.<br>• <strong>(D) &amp; (E)</strong> Horizontal plates outside vertical plates ($d = 80\\text{ mm}$): $I_{xx} = 24.85 \\times 10^6\\text{ mm}^4$ (maximum stiffness, minimum deflection).<br><br>Therefore <strong>(B)</strong> produces the maximum deflection.'
  },
  {
    id: 'ME15-Q7',
    numberLabel: 'Q7',
    year: 'June 2016 · 15 Batch',
    unit: 'Second Moments of Area',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.7-9 · Second Moment About Base X-Axis',
    kind: 'mcq',
    sharedGroupId: 'me15-q7-9',
    sharedTitle: 'Questions 7–9 · Figure Q.7-9 L-Section Inertia',
    sharedContext: Q7_9_CONTEXT,
    diagram: 'me15-q7-9',
    diagramLabel: 'Figure Q.7-9 · L-Shaped Plane Area (Dimensions in cm)',
    diagramAlt: "L-shaped plane area 5 cm high by 3 cm wide with 1 cm thick legs along X and Y axes, showing centroid C(0.93, 1.93) and centroidal axes X' and Y'.",
    givenData: Q7_9_GIVEN,
    text: 'The second moment of area about X-axis ($I_x$) of the plane area shown in Figure Q.7-9 is;',
    opts: [
      '$5.583\\text{ cm}^4$',
      '$22.333\\text{ cm}^4$',
      '$42.333\\text{ cm}^4$',
      '$42.666\\text{ cm}^4$',
      '$10.333\\text{ cm}^4$'
    ],
    ans: 2,
    hints: [
      'Split the L-section vertically along $x = 1\\text{ cm}$ into two rectangles that BOTH rest directly on the X-axis: a $1 \\times 5\\text{ cm}$ vertical strip and a $2 \\times 1\\text{ cm}$ horizontal strip.',
      'For any rectangle of width $b$ and height $h$ resting on its base axis, the second moment of area about the base is $I_{\\text{base}} = \\frac{bh^3}{3}$.',
      'Sum $I_x = \\frac{1(5^3)}{3} + \\frac{2(1^3)}{3}$.'
    ],
    exp: 'Split the L-section along $x = 1\\text{ cm}$ into two rectangles resting directly on the $X$-axis:<br>• <strong>Rectangle 1 (left vertical):</strong> $b_1 = 1\\text{ cm}$, $h_1 = 5\\text{ cm} \\implies I_{x1} = \\frac{b_1 h_1^3}{3} = \\frac{1 \\times 5^3}{3} = \\frac{125}{3} = 41.667\\text{ cm}^4$.<br>• <strong>Rectangle 2 (right horizontal):</strong> $b_2 = 2\\text{ cm}$, $h_2 = 1\\text{ cm} \\implies I_{x2} = \\frac{b_2 h_2^3}{3} = \\frac{2 \\times 1^3}{3} = \\frac{2}{3} = 0.667\\text{ cm}^4$.<br><br>Summing both contributions:<br>$$I_x = \\frac{125}{3} + \\frac{2}{3} = \\frac{127}{3} = \\mathbf{42.333\\text{ cm}^4}$$<br>Option <strong>(C)</strong> is correct.'
  },
  {
    id: 'ME15-Q8',
    numberLabel: 'Q8',
    year: 'June 2016 · 15 Batch',
    unit: 'Parallel Axis Theorem',
    section: 'Section A · Statics (MCQ)',
    layoutTag: "Fig Q.7-9 · Centroidal Moment I_{x'}",
    kind: 'mcq',
    sharedGroupId: 'me15-q7-9',
    sharedTitle: 'Questions 7–9 · Figure Q.7-9 L-Section Inertia',
    sharedContext: Q7_9_CONTEXT,
    diagram: 'me15-q7-9',
    diagramLabel: 'Figure Q.7-9 · L-Shaped Plane Area (Dimensions in cm)',
    diagramAlt: "L-shaped plane area 5 cm high by 3 cm wide with 1 cm thick legs along X and Y axes, showing centroid C(0.93, 1.93) and centroidal axes X' and Y'.",
    givenData: Q7_9_GIVEN,
    text: "The second moment of area about centroidal $X'$ - axis ($I_{x'}$) of the plane area in Figure Q.7-9 is;",
    opts: [
      '$68.741\\text{ cm}^4$',
      '$16.593\\text{ cm}^4$',
      '$36.279\\text{ cm}^4$',
      '$68.407\\text{ cm}^4$',
      '$16.259\\text{ cm}^4$'
    ],
    ans: 4,
    hints: [
      'Apply the parallel axis theorem in reverse to transfer from the base X-axis to the centroidal $X\'$-axis: $I_{x\'} = I_x - A\\bar{y}^2$.',
      'Watch the sign: the centroidal axis ALWAYS has a smaller second moment of area than any parallel axis (so $I_{x\'} < I_x = 42.333\\text{ cm}^4$).',
      'Compute $A = 5 + 2 = 7\\text{ cm}^2$ and use the given $\\bar{y} = 1.93\\text{ cm}$: $I_{x\'} = 42.3333 - 7(1.93)^2$.'
    ],
    exp: 'By the parallel axis theorem, $I_x = I_{x\'} + A\\bar{y}^2$, so:<br>$$I_{x\'} = I_x - A\\bar{y}^2$$<br>Total area $A = (1 \\times 5) + (2 \\times 1) = 7\\text{ cm}^2$, $I_x = 42.3333\\text{ cm}^4$ (from Q7), and using the given centroid coordinate $\\bar{y} = 1.93\\text{ cm}$:<br>$$I_{x\'} = 42.3333 - 7(1.93)^2 = 42.3333 - 26.0743 = \\mathbf{16.259\\text{ cm}^4}$$<br><em>(Using the unrounded exact $\\bar{y} = \\frac{13.5}{7} = 1.9286\\text{ cm}$ gives $16.298\\text{ cm}^4$; the paper’s option matches the given $\\bar{y} = 1.93\\text{ cm}$ to 3 decimal places.)</em> Option <strong>(E)</strong> is correct.'
  },
  {
    id: 'ME15-Q9',
    numberLabel: 'Q9',
    year: 'June 2016 · 15 Batch',
    unit: 'Second Moments of Area',
    section: 'Section A · Statics (MCQ)',
    layoutTag: "Fig Q.7-9 · Centroidal Product Moment I_{x'y'}",
    kind: 'mcq',
    sharedGroupId: 'me15-q7-9',
    sharedTitle: 'Questions 7–9 · Figure Q.7-9 L-Section Inertia',
    sharedContext: Q7_9_CONTEXT,
    diagram: 'me15-q7-9',
    diagramLabel: 'Figure Q.7-9 · L-Shaped Plane Area (Dimensions in cm)',
    diagramAlt: "L-shaped plane area 5 cm high by 3 cm wide with 1 cm thick legs along X and Y axes, showing centroid C(0.93, 1.93) and centroidal axes X' and Y'.",
    givenData: Q7_9_GIVEN,
    text: "The centroidal product of moment of area ($I_{x'y'}$) of the plane area in Figure Q.7-9 with respect to centroidal $X'$ and $Y'$ axes;",
    opts: [
      '$-4.286\\text{ cm}^4$',
      '$-1.426\\text{ cm}^4$',
      '$-2.566\\text{ cm}^4$',
      'zero',
      'None of the above.'
    ],
    ans: 0,
    hints: [
      'Each component rectangle is symmetric about its own centroidal axes, so its local product moment of area is $I_{x_i y_i} = 0$.',
      'First compute the product moment about the base axes $X, Y$: $I_{xy} = A_1 x_1 y_1 + A_2 x_2 y_2 = 5(0.5)(2.5) + 2(2.0)(0.5) = 8.25\\text{ cm}^4$.',
      'Apply the parallel axis theorem for product moment: $I_{x\'y\'} = I_{xy} - A\\bar{x}\\bar{y}$ using exact $\\bar{x} = \\frac{6.5}{7}$ and $\\bar{y} = \\frac{13.5}{7}$.'
    ],
    exp: 'For each rectangle (whose own centroidal product moment of area is zero by symmetry):<br>• <strong>Rectangle 1 ($1 \\times 5\\text{ cm}$):</strong> $A_1 = 5\\text{ cm}^2$, centroid $(0.5,\\, 2.5)\\text{ cm} \\implies A_1 x_1 y_1 = 6.25\\text{ cm}^4$.<br>• <strong>Rectangle 2 ($2 \\times 1\\text{ cm}$):</strong> $A_2 = 2\\text{ cm}^2$, centroid $(2.0,\\, 0.5)\\text{ cm} \\implies A_2 x_2 y_2 = 2.00\\text{ cm}^4$.<br><br>Product moment about the $X, Y$ axes:<br>$$I_{xy} = 6.25 + 2.00 = 8.25\\text{ cm}^4$$<br>Using the parallel axis theorem with exact centroid $\\bar{x} = \\frac{5(0.5)+2(2)}{7} = \\frac{6.5}{7}\\text{ cm}$ and $\\bar{y} = \\frac{5(2.5)+2(0.5)}{7} = \\frac{13.5}{7}\\text{ cm}$:<br>$$I_{x\'y\'} = I_{xy} - A\\bar{x}\\bar{y} = 8.25 - 7\\left(\\frac{6.5}{7}\\right)\\left(\\frac{13.5}{7}\\right) = 8.25 - \\frac{87.75}{7} = -\\frac{30}{7} \\approx \\mathbf{-4.286\\text{ cm}^4}$$<br><em>(Physically, most of the L-section lies in the 2nd and 4th quadrants relative to $C$, confirming $I_{x\'y\'} < 0$.)</em> Option <strong>(A)</strong> is correct.'
  },
  {
    id: 'ME15-Q10',
    numberLabel: 'Q10',
    year: 'June 2016 · 15 Batch',
    unit: 'Bending Moment Diagrams',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Text-Only 5-Opt · Point of Contraflexure Definition',
    kind: 'mcq',
    text: 'Among the following statements, which one explains the point of contraflexure more accurately?',
    opts: [
      'Bending moment is a constant and shear force is zero.',
      'Shear force is zero and its sign changes through that point.',
      'Bending moment is zero and its sign changes through that point.',
      'Bending moment is zero',
      'Shear force is zero.'
    ],
    ans: 2,
    hints: [
      '“Contraflexure” literally means reversal of flexure (bending curvature): sagging changes to hogging or hogging changes to sagging.',
      'By Euler–Bernoulli beam theory ($\\kappa = M / EI$), curvature reverses sign precisely where the bending moment $M$ passes through zero and changes sign.',
      'Compare (C) and (D): at a simple support or free end, $M = 0$ without changing sign — those are NOT points of contraflexure.'
    ],
    exp: '<strong>(C) is the most accurate definition:</strong> A <strong>point of contraflexure</strong> (point of inflection on the deflected beam axis) is a point along a beam where curvature reverses from sagging to hogging (or vice versa) — that is, where the <strong>bending moment is zero AND changes sign through that point</strong>.<br><br>Why the others are inaccurate:<br>• <strong>(D)</strong> is incomplete because $M = 0$ at simple supports and free ends without any sign reversal.<br>• <strong>(B) &amp; (E)</strong> describe a local extremum (maximum/minimum) of bending moment where $V = dM/dx = 0$, not a point of contraflexure.<br>• <strong>(A)</strong> describes a region of pure bending.'
  },
  {
    id: 'ME15-Q11',
    numberLabel: 'Q11',
    year: 'June 2016 · 15 Batch',
    unit: 'Shear Force & Bending Moment',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.11-12 · Concentrated Load from SFD Jump',
    kind: 'mcq',
    sharedGroupId: 'me15-q11-12',
    sharedTitle: 'Questions 11–12 · Figure Q.11-12 Shear Force Diagram',
    sharedContext: Q11_12_CONTEXT,
    diagram: 'me15-q11-12',
    diagramLabel: 'Figure Q.11-12 · Shear Force Diagram of 8 m Simply Supported Beam',
    diagramAlt: 'Shear force diagram of an 8 m beam decreasing linearly from 420 N to 220 N over the left 4 m, dropping vertically to -80 N at midspan, and decreasing linearly to -560 N over the right 4 m.',
    givenData: Q11_12_GIVEN,
    text: 'The applied concentrated load on the beam is ;',
    opts: ['200 N', '140', '300 N', '480 N', '420 N'],
    ans: 2,
    hints: [
      'A concentrated point load $P$ creates a sudden vertical discontinuity (step jump) in the shear force diagram at its point of application.',
      'Look at the midspan ($x = 4\\text{ m}$) in Figure Q.11-12: the shear force jumps vertically from $+220\\text{ N}$ down to $-80\\text{ N}$.',
      'Take the total step magnitude: $P = 220 - (-80)$.'
    ],
    exp: 'On a shear force diagram, a downward concentrated point load $P$ produces an abrupt downward vertical drop equal to $P$. At midspan ($x = 4\\text{ m}$), the shear force drops from $+220\\text{ N}$ to $-80\\text{ N}$:<br>$$P = 220 - (-80) = \\mathbf{300\\text{ N}}$$<br>Option <strong>(C)</strong> is correct.'
  },
  {
    id: 'ME15-Q12',
    numberLabel: 'Q12',
    year: 'June 2016 · 15 Batch',
    unit: 'Shear Force & Bending Moment',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.11-12 · Applied UDL Intensity from SFD Slopes',
    kind: 'mcq',
    sharedGroupId: 'me15-q11-12',
    sharedTitle: 'Questions 11–12 · Figure Q.11-12 Shear Force Diagram',
    sharedContext: Q11_12_CONTEXT,
    diagram: 'me15-q11-12',
    diagramLabel: 'Figure Q.11-12 · Shear Force Diagram of 8 m Simply Supported Beam',
    diagramAlt: 'Shear force diagram of an 8 m beam decreasing linearly from 420 N to 220 N over the left 4 m, dropping vertically to -80 N at midspan, and decreasing linearly to -560 N over the right 4 m.',
    givenData: Q11_12_GIVEN,
    text: 'What is the intensity of the applied uniformly distributed load ($w$)?',
    opts: ['70 N/m', '120 N/m', '50 N/m', '20 N/m', '85 N/m'],
    ans: 0,
    hints: [
      'Recall the differential relation between shear force and downward distributed load: $q(x) = -\\frac{dV}{dx}$.',
      'Find the distributed load intensity on BOTH $4\\text{ m}$ halves from the slopes of the SFD: left half $= \\frac{420 - 220}{4}$ and right half $= \\frac{-80 - (-560)}{4}$.',
      'Remember the beam’s uniform self-weight acts across the ENTIRE $8\\text{ m}$ span, whereas the applied UDL $w$ acts on only ONE $4\\text{ m}$ half — subtract the self-weight from the steeper half!'
    ],
    exp: 'Using $q = -\\frac{dV}{dx}$ on each $4\\text{ m}$ half of the beam:<br>• <strong>Left half ($0 \\le x < 4\\text{ m}$):</strong><br>$$q_{\\text{left}} = \\frac{420 - 220}{4} = \\frac{200}{4} = 50\\text{ N/m}$$<br>• <strong>Right half ($4 < x \\le 8\\text{ m}$):</strong><br>$$q_{\\text{right}} = \\frac{-80 - (-560)}{4} = \\frac{480}{4} = 120\\text{ N/m}$$<br>Because the beam’s uniform self-weight $w_{\\text{self}}$ acts along the full $8\\text{ m}$ length while the applied UDL $w$ acts over only $4\\text{ m}$ (here the right half):<br>$$w_{\\text{self}} = 50\\text{ N/m}, \\qquad w_{\\text{self}} + w = 120\\text{ N/m} \\implies w = 120 - 50 = \\mathbf{70\\text{ N/m}}$$<br><em>(Equilibrium cross-check: total load $= 50(8) + 300 + 70(4) = 980\\text{ N} = 420 + 560$, and $R_B = \\frac{400(4) + 300(4) + 280(6)}{8} = 560\\text{ N}$.)</em> Option <strong>(A)</strong> is correct.'
  },
  {
    id: 'ME15-Q13',
    numberLabel: 'Q13',
    year: 'June 2016 · 15 Batch',
    unit: 'Bending Moment Diagrams',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.13-14 · Optimal Overhang for Min Peak Moment',
    kind: 'mcq',
    sharedGroupId: 'me15-q13-14',
    sharedTitle: 'Questions 13–14 · Figure Q.13-14 Symmetrically Loaded Overhanging Beam',
    sharedContext: Q13_14_CONTEXT,
    diagram: 'me15-q13-14',
    diagramLabel: 'Figure Q.13-14 · Symmetrically Overhanging Beam of Length L',
    diagramAlt: 'Beam of total length L resting on two symmetric supports at distance a inward from each end, carrying three equal downward loads P at the left end, midspan, and right end.',
    givenData: Q13_14_GIVEN,
    text: "For the absolute maximum bending moment in the beam shown in Figure Q.13-14 to be as small as possible, what would be the distance '$a$' ?",
    opts: ['$L/5$', '$L/2$', '$L/6$', '$L/3$', '$L/10$'],
    ans: 4,
    hints: [
      'By symmetry, total load is $3P$, so each support reaction is $R = \\frac{3}{2}P$.',
      'Write the two critical bending moments: hogging at each support $M_{\\text{sup}} = -Pa$ and moment at midspan $M_{\\text{mid}} = -P(\\frac{L}{2}) + \\frac{3P}{2}(\\frac{L}{2} - a) = \\frac{PL}{4} - \\frac{3Pa}{2}$.',
      'As $a$ increases, $|M_{\\text{sup}}|$ rises while $M_{\\text{mid}}$ falls; the minimax peak moment occurs when $|M_{\\text{sup}}| = M_{\\text{mid}}$.'
    ],
    exp: 'By symmetry, each support carries $R = \\frac{3P}{2}$. The bending moment diagram is piecewise linear with critical values at the supports ($x = a$) and at midspan ($x = L/2$):<br>• <strong>At each support ($x = a$):</strong> $M_{\\text{sup}} = -Pa$ (hogging magnitude $Pa$).<br>• <strong>At midspan ($x = L/2$):</strong><br>$$M_{\\text{mid}} = -P\\left(\\frac{L}{2}\\right) + \\frac{3P}{2}\\left(\\frac{L}{2} - a\\right) = \\frac{PL}{4} - \\frac{3Pa}{2}$$<br>To minimize $\\max(|M_{\\text{sup}}|, |M_{\\text{mid}}|)$, equate the hogging magnitude at the supports to the sagging magnitude at midspan:<br>$$Pa = \\frac{PL}{4} - \\frac{3Pa}{2} \\implies \\frac{5}{2}Pa = \\frac{PL}{4} \\implies a = \\mathbf{\\frac{L}{10}}$$<br>At $a = L/10$, both peaks equal $0.10\\,PL$ (any smaller $a$ increases $M_{\\text{mid}}$; any larger $a$ increases $|M_{\\text{sup}}|$). Option <strong>(E)</strong> is correct.'
  },
  {
    id: 'ME15-Q14',
    numberLabel: 'Q14',
    year: 'June 2016 · 15 Batch',
    unit: 'Bending Moment Diagrams',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.13-14 · Zero Sagging Moment Support Placement',
    kind: 'mcq',
    sharedGroupId: 'me15-q13-14',
    sharedTitle: 'Questions 13–14 · Figure Q.13-14 Symmetrically Loaded Overhanging Beam',
    sharedContext: Q13_14_CONTEXT,
    diagram: 'me15-q13-14',
    diagramLabel: 'Figure Q.13-14 · Symmetrically Overhanging Beam of Length L',
    diagramAlt: 'Beam of total length L resting on two symmetric supports at distance a inward from each end, carrying three equal downward loads P at the left end, midspan, and right end.',
    givenData: Q13_14_GIVEN,
    text: "If sagging bending moments are not to be developed in the beam in Figure Q.13-14, what is the suitable placement '$a$' ?",
    opts: ['$L/5$', '$L/6$', '$L/4$', '$L/3$', '$L/10$'],
    ans: 1,
    hints: [
      'Use the midspan bending moment derived in Q13: $M_{\\text{mid}} = \\frac{PL}{4} - \\frac{3Pa}{2}$.',
      'Since the BMD is linear between each support ($M = -Pa \\le 0$) and midspan, sagging moments are completely avoided if and only if $M_{\\text{mid}} \\le 0$.',
      'Solve the limiting threshold $M_{\\text{mid}} = 0$ to find the minimum (most economical) overhang $a$ that eliminates all sagging.'
    ],
    exp: 'From Q13, the bending moment is negative (hogging) on the overhangs ($M(a) = -Pa \\le 0$) and reaches its maximum algebraic value at midspan:<br>$$M_{\\text{mid}} = \\frac{PL}{4} - \\frac{3Pa}{2}$$<br>For <strong>no sagging bending moment</strong> to develop anywhere in the beam, we require $M_{\\text{mid}} \\le 0$:<br>$$\\frac{PL}{4} - \\frac{3Pa}{2} \\le 0 \\implies a \\ge \\frac{L}{6}$$<br>The limiting (and structurally optimal, minimum-hogging) support placement is <strong>$a = L/6$</strong>, where $M_{\\text{mid}} = 0$ and peak hogging at the supports is kept at its lowest zero-sagging value ($PL/6$). <em>(Note: larger overhangs such as $L/5, L/4, L/3$ also avoid sagging, but incur larger hogging moments $-Pa$ at the supports.)</em> Option <strong>(B)</strong> is correct.'
  },
  {
    id: 'ME15-Q15',
    numberLabel: 'Q15',
    year: 'June 2016 · 15 Batch',
    unit: 'Equilibrium & Friction',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.15-18 · Fink Truss Support Reaction R_A',
    kind: 'mcq',
    sharedGroupId: 'me15-q15-18',
    sharedTitle: 'Questions 15–18 · Figure Q.15-18 Fink Roof Truss',
    sharedContext: Q15_18_CONTEXT,
    diagram: 'me15-q15-18',
    diagramLabel: 'Figure Q.15-18 · 36 m Span Fink Roof Truss',
    diagramAlt: 'Fink roof truss ABCDEFGHIKJ of 36 m span (6+6+12+6+6 m), 30 degree roof pitch, 8 equal top-chord segments, five 2 kN downward top loads, and three 5 kN downward bottom loads at F, G, and H.',
    givenData: Q15_18_GIVEN,
    text: 'What is the reaction at $A$ for the truss in Figure Q.15-18? (Note that the 8 top chord members are all equal and that the total length of the bottom chord is $36\\text{ m}$)',
    opts: ['14.17 kN', '10.83 kN', '9.17 kN', '5.83 kN', '14.72 kN'],
    ans: 0,
    hints: [
      'Notice the five $2\\text{ kN}$ top-chord loads ($10\\text{ kN}$ total) are symmetrically placed about midspan $E$, so they contribute exactly half ($5\\text{ kN}$) to $R_A$ and half ($5\\text{ kN}$) to $R_J$!',
      'Only the three $5\\text{ kN}$ bottom-chord loads are asymmetric: $F$ ($6\\text{ m}$ from $A$), $G$ ($12\\text{ m}$ from $A$), and $H$ ($24\\text{ m}$ from $A$, i.e., $12\\text{ m}$ from $J$ — notice $G$ and $H$ are symmetric too!).',
      'Take moments about $J$ ($36\\text{ m}$ from $A$): $R_A(36) = 10(18) + 5(30) + 5(24) + 5(12)$.'
    ],
    exp: 'Exploit symmetry to simplify $\\sum M_J = 0$ (all vertical loads total $5 \\times 2 + 3 \\times 5 = 25\\text{ kN}$):<br>• The <strong>five $2\\text{ kN}$ top loads</strong> ($10\\text{ kN}$) are symmetrically placed about midspan ($x = 18\\text{ m}$) $\\implies$ contribute $5\\text{ kN}$ each to $R_A$ and $R_J$.<br>• The <strong>$5\\text{ kN}$ loads at $G$ ($x=12\\text{ m}$) and $H$ ($x=24\\text{ m}$)</strong> are also symmetric about midspan $\\implies$ contribute $5\\text{ kN}$ each to $R_A$ and $R_J$.<br>• The remaining <strong>$5\\text{ kN}$ load at $F$ ($x = 6\\text{ m}$, distance $30\\text{ m}$ from $J$)</strong> contributes $5 \\times \\frac{30}{36} = \\frac{25}{6} = 4.167\\text{ kN}$ to $R_A$.<br><br>Summing directly (or via $\\sum M_J = 0$):<br>$$R_A = \\frac{10(18) + 5(30) + 5(24) + 5(12)}{36} = \\frac{180 + 150 + 120 + 60}{36} = \\frac{510}{36} = \\frac{85}{6} \\approx \\mathbf{14.17\\text{ kN}}$$<br><em>(And $R_J = 25 - 14.17 = 10.83\\text{ kN}$.)</em> Option <strong>(A)</strong> is correct.'
  },
  {
    id: 'ME15-Q16',
    numberLabel: 'Q16',
    year: 'June 2016 · 15 Batch',
    unit: 'Trusses · Method of Joints',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.15-18 · Zero-Force Member BF Analysis',
    kind: 'mcq',
    sharedGroupId: 'me15-q15-18',
    sharedTitle: 'Questions 15–18 · Figure Q.15-18 Fink Roof Truss',
    sharedContext: Q15_18_CONTEXT,
    diagram: 'me15-q15-18',
    diagramLabel: 'Figure Q.15-18 · 36 m Span Fink Roof Truss',
    diagramAlt: 'Fink roof truss ABCDEFGHIKJ of 36 m span (6+6+12+6+6 m), 30 degree roof pitch, 8 equal top-chord segments, five 2 kN downward top loads, and three 5 kN downward bottom loads at F, G, and H.',
    givenData: Q15_18_GIVEN,
    text: 'What is correct about the force in member $BF$ in Figure Q.15-18?',
    opts: [
      'Will increase if load at F is increased.',
      'Not equal to the force in member IK because loading is not symmetrical',
      'Equal to zero because there is no external load at B',
      'Should be a tensile force',
      'Should be a compressive force'
    ],
    ans: 2,
    hints: [
      'Isolate joint $B$ on the top chord in Figure Q.15-18 and count how many members meet there.',
      'Members $AB$ and $BC$ are collinear along the $30^\\circ$ top chord, while member $BF$ meets them at $90^\\circ$ — and there is NO external load applied at joint $B$.',
      'Apply the zero-force member rule: resolving forces perpendicular to the collinear line $ABC$ at unloaded joint $B$ immediately gives $F_{BF}$.'
    ],
    exp: 'Isolating <strong>joint $B$</strong>: three members meet at $B$ — two collinear top-chord members ($AB$ and $BC$) and a third member $BF$ perpendicular to $ABC$ — with <strong>no external load applied at $B$</strong>.<br>Resolving equilibrium perpendicular to the top chord $ABC$:<br>$$\\sum F_{\\perp ABC} = 0 \\implies F_{BF} = \\mathbf{0}$$<br>Thus $BF$ is a <strong>zero-force member</strong> (as is $IK$ at unloaded joint $K$, so $F_{BF} = F_{IK} = 0$ regardless of the load at $F$ or loading asymmetry). Option <strong>(C)</strong> is correct.'
  },
  {
    id: 'ME15-Q17',
    numberLabel: 'Q17',
    year: 'June 2016 · 15 Batch',
    unit: 'Trusses · Method of Sections',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.15-18 · Force in Top Chord Member DE',
    kind: 'mcq',
    sharedGroupId: 'me15-q15-18',
    sharedTitle: 'Questions 15–18 · Figure Q.15-18 Fink Roof Truss',
    sharedContext: Q15_18_CONTEXT,
    diagram: 'me15-q15-18',
    diagramLabel: 'Figure Q.15-18 · 36 m Span Fink Roof Truss',
    diagramAlt: 'Fink roof truss ABCDEFGHIKJ of 36 m span (6+6+12+6+6 m), 30 degree roof pitch, 8 equal top-chord segments, five 2 kN downward top loads, and three 5 kN downward bottom loads at F, G, and H.',
    givenData: Q15_18_GIVEN,
    text: 'What is the force in member $DE$ in Figure Q.15-18? (Hint: use the method of sections)',
    opts: [
      '22.83 kN in tension',
      '34.84 kN in tension',
      '28.34 kN in compression',
      '34.84 kN in compression',
      '22.83 kN in compression'
    ],
    ans: 4,
    hints: [
      'Make a section cut just left of apex $E$ slicing through ONLY 3 members: $DE$, the upper leg of $GE$ (above the internal node), and the bottom chord $GH$.',
      'Notice BOTH of the other two cut members (line $GE$ and line $GH$) intersect at joint $G$ ($x = 12\\text{ m}$)! Taking $\\sum M_G = 0$ isolates $F_{DE}$ directly.',
      'Find the perpendicular lever arm from $G$ to top chord $AE$ ($d = AG\\sin 30^\\circ = 12(0.5) = 6\\text{ m}$) and remember the $2\\text{ kN}$ load at $D$ acts at $x_D = 3 \\times 4.5 = 13.5\\text{ m}$ ($1.5\\text{ m}$ to the RIGHT of $G$!).'
    ],
    exp: 'Pass a section cut just left of apex $E$ through the three members <strong>$DE$</strong>, the upper segment of <strong>$GE$</strong>, and <strong>$GH$</strong>. Both the $GE$ segment and $GH$ pass through joint <strong>$G$</strong> ($x = 12\\text{ m}$), so taking moments about $G$ isolates $F_{DE}$ directly.<br><br>Horizontal positions of the 4 equal left top-chord segments ($\\Delta x = 18/4 = 4.5\\text{ m}$): $x_C = 9.0\\text{ m}$, $x_D = 13.5\\text{ m}$.<br>Perpendicular distance from $G$ to top chord $AE$ (inclined at $30^\\circ$ through $A$):<br>$$d = AG\\sin 30^\\circ = 12 \\times 0.5 = 6.0\\text{ m}$$<br>Taking $\\sum M_G = 0$ (CCW positive) on the <strong>left free body</strong> (with $R_A = \\frac{85}{6} = 14.167\\text{ kN}$, assuming $F_{DE}$ tensile, pulling up-right along $AE$):<br>$$-R_A(12) + 5(12 - 6) + 2(12 - 9) - 2(13.5 - 12) - F_{DE}(6) = 0$$<br>$$-170 + 30 + 6 - 3 - 6 F_{DE} = 0 \\implies 6 F_{DE} = -137 \\implies F_{DE} = -\\frac{137}{6} \\approx \\mathbf{-22.83\\text{ kN}}$$<br>The negative sign indicates <strong>$22.83\\text{ kN}$ in compression</strong> — Option <strong>(E)</strong>. <em>(Cross-check on the right free body with $R_J = 10.833\\text{ kN}$ yields the exact same $-137/6 = -22.83\\text{ kN}$.)</em>'
  },
  {
    id: 'ME15-Q18',
    numberLabel: 'Q18',
    year: 'June 2016 · 15 Batch',
    unit: 'Trusses · Method of Joints',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.15-18 · Joint A Equilibrium for Member AB',
    kind: 'mcq',
    sharedGroupId: 'me15-q15-18',
    sharedTitle: 'Questions 15–18 · Figure Q.15-18 Fink Roof Truss',
    sharedContext: Q15_18_CONTEXT,
    diagram: 'me15-q15-18',
    diagramLabel: 'Figure Q.15-18 · 36 m Span Fink Roof Truss',
    diagramAlt: 'Fink roof truss ABCDEFGHIKJ of 36 m span (6+6+12+6+6 m), 30 degree roof pitch, 8 equal top-chord segments, five 2 kN downward top loads, and three 5 kN downward bottom loads at F, G, and H.',
    givenData: [...Q15_18_GIVEN, 'New upward support reaction at $A$: $R_A = 20\\text{ kN}$'],
    text: 'If the support reaction at $A$ increases to $20\\text{ kN}$ due to additional loads not shown in Figure Q.15-18, what will be the new force in member $AB$?',
    opts: [
      '8.66 kN in compression',
      '34.6 kN in tension',
      '10.0 kN in compression',
      '40.0 kN in compression',
      'Cannot be determined since we do not know whether there will be a new additional load at B'
    ],
    ans: 3,
    hints: [
      'Isolate pin support joint $A$: only TWO members ($AB$ at $30^\\circ$ and horizontal $AF$) meet at $A$.',
      'Once the vertical support reaction $R_A = 20\\text{ kN}$ is already known, loads elsewhere on the truss (including at $B$) do not enter the vertical equilibrium of joint $A$!',
      'Write $\\sum F_y = 0$ at joint $A$: $R_A + F_{AB}\\sin 30^\\circ = 0$.'
    ],
    exp: 'Isolating support <strong>joint $A$</strong>: only two members meet at $A$ — horizontal bottom chord $AF$ and inclined top chord $AB$ (at $30^\\circ$ above horizontal) — along with the known upward support reaction $R_A = 20\\text{ kN}$. Any additional loads applied elsewhere (such as at $B$) are already accounted for in $R_A$.<br><br>Assuming $F_{AB}$ tensile (pulling up-right away from $A$), vertical equilibrium at $A$ gives:<br>$$\\sum F_y = 0: \\quad 20 + F_{AB}\\sin 30^\\circ = 0 \\implies F_{AB} = -\\frac{20}{0.5} = \\mathbf{-40.0\\text{ kN}}$$<br>Hence member $AB$ carries <strong>$40.0\\text{ kN}$ in compression</strong> — Option <strong>(D)</strong>.'
  },
  {
    id: 'ME15-Q19',
    numberLabel: 'Q19',
    year: 'June 2016 · 15 Batch',
    unit: 'Trusses · Method of Joints',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.19 · Indeterminate 3-Bar Open Truss',
    kind: 'mcq',
    diagram: 'me15-q19',
    diagramLabel: 'Figure Q.19 · Statically Indeterminate 3-Bar Open Truss',
    diagramAlt: 'Statically indeterminate 3-bar open truss with joint J loaded vertically by W and supported by vertical bar JL, bar JK inclined at 30 degrees, and bar JM inclined at 45 degrees.',
    givenData: [
      'All 3 bars have equal $E$ and $A$',
      'Downward vertical load $W$ at $J$',
      '$\\theta_{JK} = 30^\\circ$, $\\theta_{JL} = 0^\\circ$, $\\theta_{JM} = 45^\\circ$ to vertical'
    ],
    text: "Which of the statements below is WRONG about the member forces in the statically indeterminate open truss of Figure Q. 19, where all members have the same cross sectional area and Young's modulus and loaded at $J$ with a vertical load $W$?",
    opts: [
      'The force in JL is the largest because it is directly in line with the load',
      'The force in JL is the largest because it has the smallest shortening due to the load',
      'The force in JM is the smallest because it has the greatest inclination (angle) to the load direction',
      'The force in JM is the smallest because it has the greatest length',
      '(Force in JK) $\\times \\sin 30^\\circ$ = (Force in JM) $\\times \\sin 45^\\circ$'
    ],
    ans: 1,
    hints: [
      'When joint $J$ deflects downward by $\\delta_v$ under vertical load $W$, the axial shortening of a bar at angle $\\theta$ to the vertical is approximately $\\delta \\approx \\delta_v \\cos\\theta$.',
      'Check which bar shortens the MOST vs the LEAST: $\\cos 0^\\circ = 1 > \\cos 30^\\circ > \\cos 45^\\circ$, AND Hooke’s law says $F = \\frac{EA}{L}\\delta$ (greater shortening gives GREATER force!).',
      'Verify (E) via horizontal equilibrium at joint $J$: since $JL$ is purely vertical, horizontal components of $F_{JK}$ and $F_{JM}$ must cancel exactly.'
    ],
    exp: '<strong>Statement (B) is WRONG:</strong> Under the downward load $W$ at $J$, vertical bar $JL$ lies directly along the primary deflection direction and therefore experiences the <strong>LARGEST axial shortening</strong> (not the smallest!). By Hooke’s law $F_i = \\frac{EA}{L_i}\\delta_i$, a larger shortening combined with the shortest length $L_{JL} = h$ makes $F_{JL}$ the largest.<br><br>Exact elastic stiffness verification (including both vertical deflection $v$ and small horizontal sway $u$ of $J$, with $h = 1, EA = 1$):<br>• <strong>$JL$ ($0^\\circ$, $L = h$):</strong> shortening $\\delta_{JL} = 0.4994\\,Wh/(EA)$ (largest), force $F_{JL} = \\mathbf{0.4994\\,W}$ (largest).<br>• <strong>$JK$ ($30^\\circ$, $L = 1.155h$):</strong> shortening $\\delta_{JK} = 0.4231\\,Wh/(EA)$, force $F_{JK} = \\mathbf{0.3664\\,W}$.<br>• <strong>$JM$ ($45^\\circ$, $L = 1.414h$):</strong> shortening $\\delta_{JM} = 0.3664\\,Wh/(EA)$ (smallest), force $F_{JM} = \\mathbf{0.2591\\,W}$ (smallest).<br>• <strong>Check (E):</strong> $\\sum F_x = 0$ at $J \\implies F_{JK}\\sin 30^\\circ = F_{JM}\\sin 45^\\circ$ ($0.1832\\,W = 0.1832\\,W$, true).<br><br>Thus <strong>(B)</strong> is the wrong statement.'
  },
  {
    id: 'ME15-Q20',
    numberLabel: 'Q20',
    year: 'June 2016 · 15 Batch',
    unit: 'Trusses · Method of Joints',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.20 · Open Truss Stability & Determinacy',
    kind: 'mcq',
    diagram: 'me15-q20',
    diagramLabel: 'Figure Q.20 · Open Truss Supported Off a Vertical Wall',
    diagramAlt: 'Open truss supported off a vertical wall with 3 fixed support pins, 3 free joints, and 6 members including an upper rectangular bay anchored by a lower diagonal strut and a right-hand triangular bay.',
    givenData: [
      '$j_F = 3$ free joints (open circles)',
      '$3$ fixed pins on rigid vertical wall $\\Rightarrow j_T = 6$',
      '$m = 6$ truss members',
      'Open truss condition: $m = 2 j_F$'
    ],
    text: 'What is correct about the open truss in Figure Q.20 supported off a vertical wall?\n(Note: $j_F =$ number of free joints; $j_T =$ total number of joints; $m =$ number of members)',
    opts: [
      'Unstable because not fully made up of triangles',
      'Simply stiff because $m = 2 j_T - 3$',
      'Unstable because $m < 2 j_T - 3$',
      'Indeterminate because $m > 2 j_F$',
      'Stable because every free joint can be connected by 2 members to 2 stable points'
    ],
    ans: 4,
    hints: [
      'For an OPEN truss anchored to a rigid wall/foundation, the determinacy criterion uses the number of FREE joints $j_F$: $m = 2 j_F$ (NOT the closed-truss formula $m = 2 j_T - 3$).',
      'Count carefully: $j_F = 3$ free joints and $m = 6$ members (including the lower diagonal strut anchoring the bottom-middle joint to the 3rd wall pin), so $m = 2 j_F = 6$.',
      'Trace joint-by-joint stability from the rigid wall: the bottom-middle joint is fixed by 2 members to 2 wall pins; then the top-middle joint is fixed by 2 members to the top wall pin and the now-stable bottom-middle joint (even though that panel is a rectangle!); finally the tip joint is fixed by 2 members.'
    ],
    exp: '<strong>(E) is correct:</strong> The open truss has $3$ fixed wall pins, $j_F = 3$ free joints ($j_T = 6$), and $m = 6$ members (satisfying the open-truss simply-stiff count $m = 2 j_F = 6$).<br><br>Step-by-step geometric stability verification:<br>1. The <strong>bottom-middle free joint</strong> is connected by 2 non-collinear members (the middle horizontal bar and the lower diagonal brace) to 2 fixed pins on the rigid wall $\\implies$ <strong>stable</strong>.<br>2. The <strong>top-middle free joint</strong> is connected by 2 non-collinear members (the top horizontal bar and the vertical bar) to the top wall pin and the already-stable bottom-middle joint $\\implies$ <strong>stable</strong> (even though the upper-left bay is rectangular, not triangular!).<br>3. The <strong>far-right free joint</strong> is connected by 2 non-collinear members to the two stable middle joints $\\implies$ <strong>stable</strong>.<br><br>Why the other options are false:<br>• <strong>(A)</strong> False — a 2-D open truss does not need every panel to be a triangle to be rigid.<br>• <strong>(B) &amp; (C)</strong> Wrongly apply the <em>closed</em>-truss formula $2 j_T - 3$ ($= 9 \\ne 6$) to an <em>open</em> truss.<br>• <strong>(D)</strong> False because $m = 6 = 2 j_F$ (simply stiff/determinate, not $> 2 j_F$).<br><br><em>(Scan note: the bottom edge of the original scanned page slightly clipped the 3rd wall pin, leaving the top of the 6th diagonal strut visible below the bottom-middle joint; the full figure has $m = 6 = 2 j_F$.)</em>'
  },

  // ===========================================================================
  // SECTION B — DYNAMICS (Q21–Q23, Structured)
  // ===========================================================================
  {
    id: 'ME15-Q21',
    numberLabel: 'Q21',
    year: 'June 2016 · 15 Batch',
    unit: 'Instantaneous Centres & Coriolis Acceleration',
    section: 'Section B · Dynamics (Structured)',
    layoutTag: 'Structured · Rotating Cylinder, IC & Coriolis (12 Marks)',
    kind: 'structured',
    marks: '12 Marks',
    diagram: 'me15-q21',
    diagramLabel: 'Figure Q21 · Piston-Rod AB Sliding in Rotating Cylinder',
    diagramAlt: 'Piston-rod AB of length 273.2 mm sliding inward at 1 m/s relative to a cylinder inclined at 45 degrees rotating clockwise at 10 rad/s about fixed pivot O, with OA = 100 mm and OB = 373.2 mm.',
    givenData: [
      'Piston-rod length $AB = 273.2\\text{ mm}$',
      '$OA = 100\\text{ mm}$, $OB = 373.2\\text{ mm}$',
      'Sliding speed $v_s = 1\\text{ m/s}$ downward/inward (uniform $\\Rightarrow \\ddot{r} = 0$)',
      'Cylinder angular velocity $\\omega = 10\\text{ rad/s}$ clockwise (constant $\\Rightarrow \\alpha = 0$)',
      'Inclination $\\theta = 45^\\circ$ to horizontal'
    ],
    text: 'Piston-rod $AB$ of length $273.2\\text{ mm}$ slides in a rotating cylinder at a uniform sliding velocity (relative to the cylinder) $v_s = 1\\text{ m/s}$, downwards, as shown in Figure Q21. The cylinder rotates about fixed point $O$ at a constant angular velocity $\\omega = 10\\text{ rad/s}$ in clockwise. At the instant shown, $OA = 100\\text{ mm}$, and $OAB$ makes an angle of $45^\\circ$ to the horizontal.',
    subParts: [
      {
        label: '(a)',
        marks: '03 Marks',
        text: 'Determine the absolute velocities of points $A$ and $B$ of the piston-rod for the instant shown.'
      },
      {
        label: '(b)',
        marks: '06 Marks',
        text: 'Locate the instantaneous centre of rotation of the piston-rod.'
      },
      {
        label: '(c)',
        marks: '03 Marks',
        text: 'Find the magnitude and direction of the absolute acceleration of point $B$ for the configuration shown.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In part (a), combine radial inward sliding ($v_r = -1\\text{ m/s}$ at $225^\\circ$) and clockwise transverse velocity ($v_\\theta = r\\omega$ at $-45^\\circ$) for $r_A = 0.100\\text{ m}$ and $r_B = 0.3732\\text{ m}$. Notice $\\cot 15^\\circ = 2 + \\sqrt{3} \\approx 3.732$!',
      'In part (b), draw perpendiculars to $\\mathbf{v}_A$ (straight down $\\Rightarrow$ horizontal line through $A$) and $\\mathbf{v}_B$ (at $-60^\\circ$ $\\Rightarrow$ line at $+30^\\circ$ through $B$), or directly use $OI = |v_s|/\\omega = 100\\text{ mm}$ perpendicular to $OAB$ up-left from $O$.',
      'In part (c), check the Coriolis sign VERY carefully: $\\dot{r} = -1\\text{ m/s}$ (inward) and $\\dot{\\theta} = -10\\text{ rad/s}$ (CW), so $a_\\theta = 2\\dot{r}\\dot{\\theta} = +20\\text{ m/s}^2$ points UP-LEFT ($135^\\circ$), opposing the CW tangential speed!'
    ],
    exp:
      'Use plane polar unit vectors at $\\theta = 45^\\circ$: $\\hat{e}_r = (\\cos 45^\\circ, \\sin 45^\\circ)$ (up-right along $OAB$) and $\\hat{e}_\\theta = (-\\sin 45^\\circ, \\cos 45^\\circ)$ (up-left, CCW). Here $\\dot{r} = -1\\text{ m/s}$, $\\ddot{r} = 0$, $\\dot{\\theta} = -10\\text{ rad/s}$ (clockwise), and $\\ddot{\\theta} = 0$.<br><br>' +
      '<strong>(a) Absolute Velocities of Points $A$ and $B$ [03 Marks]:</strong><br>' +
      '• <strong>At point $A$ ($r_A = 0.100\\text{ m}$):</strong><br>' +
      '&nbsp;&nbsp;Radial component: $v_{rA} = \\dot{r} = -1\\text{ m/s}$ (down-left at $225^\\circ$).<br>' +
      '&nbsp;&nbsp;Transverse component: $v_{\\theta A} = r_A\\dot{\\theta} = 0.100(-10) = -1\\text{ m/s}$ (magnitude $1\\text{ m/s}$ down-right at $-45^\\circ$).<br>' +
      '&nbsp;&nbsp;Since both components have equal magnitude $1\\text{ m/s}$ at $45^\\circ$ on either side of the downward vertical:<br>' +
      '$$v_A = \\sqrt{1^2 + 1^2} = \\mathbf{\\sqrt{2} \\approx 1.414\\text{ m/s}}\\quad (\\text{vertically downward, } -90^\\circ)$$<br>' +
      '• <strong>At point $B$ ($r_B = 0.3732\\text{ m}$):</strong><br>' +
      '&nbsp;&nbsp;Radial component: $v_{rB} = -1\\text{ m/s}$ (down-left at $225^\\circ$).<br>' +
      '&nbsp;&nbsp;Transverse component: $v_{\\theta B} = r_B\\dot{\\theta} = 0.3732(-10) = -3.732\\text{ m/s}$ (magnitude $3.732\\text{ m/s}$ down-right at $-45^\\circ$).<br>' +
      '$$v_B = \\sqrt{1^2 + 3.732^2} = \\mathbf{3.864\\text{ m/s}}$$<br>' +
      '&nbsp;&nbsp;Angle from the transverse direction ($-45^\\circ$) toward the radial inward direction: $\\tan\\phi = \\frac{1}{3.732} = \\tan 15^\\circ \\implies \\phi = 15^\\circ$.<br>' +
      '&nbsp;&nbsp;Hence $\\mathbf{v}_B$ is directed at $45^\\circ + 15^\\circ = \\mathbf{60^\\circ\\text{ below the positive }x\\text{-axis}}$ (i.e., $-60^\\circ$, or $30^\\circ$ right of the downward vertical).<br><br>' +
      '<strong>(b) Instantaneous Centre of Rotation $I$ of the Piston-Rod [06 Marks]:</strong><br>' +
      'Because the piston-rod slides rigidly inside the cylinder, it shares the cylinder’s angular velocity $\\omega = 10\\text{ rad/s}$ (clockwise). Drawing perpendiculars to $\\mathbf{v}_A$ and $\\mathbf{v}_B$:<br>' +
      '1. $\\mathbf{v}_A$ is vertically downward $\\implies$ perpendicular line through $A$ is <strong>horizontal</strong> (passing left from $A$).<br>' +
      '2. $\\mathbf{v}_B$ is at $-60^\\circ$ $\\implies$ perpendicular line through $B$ slopes down-left at $30^\\circ$ to the horizontal.<br>' +
      'In $\\triangle IAB$: $\\angle IAB = 180^\\circ - 45^\\circ = 135^\\circ$, $\\angle IBA = 45^\\circ - 30^\\circ = 15^\\circ$, and $\\angle AIB = 30^\\circ$. By the sine rule (or directly $v_A = \\omega \\cdot IA$):<br>' +
      '$$IA = \\frac{v_A}{\\omega} = \\frac{\\sqrt{2}}{10} = \\mathbf{141.42\\text{ mm}}\\quad (\\text{horizontally to the LEFT of } A)$$<br>' +
      '$$IB = \\frac{v_B}{\\omega} = \\frac{3.8637}{10} = \\mathbf{386.37\\text{ mm}}\\quad (\\text{at } 210^\\circ\\text{ from } B)$$<br>' +
      'Relative to fixed pivot $O$, $\\triangle OIA$ is a $45^\\circ\\text{–}45^\\circ\\text{–}90^\\circ$ right triangle with $\\angle IOA = 90^\\circ$, so:<br>' +
      '$$OI = \\frac{v_s}{\\omega} = \\frac{1}{10} = \\mathbf{100\\text{ mm}}\\text{ perpendicular to } OAB\\text{ (up-left at } 135^\\circ\\text{ from } O\\text{)},\\quad I = (-70.71\\text{ mm},\\, +70.71\\text{ mm})$$<br><br>' +
      '<strong>(c) Absolute Acceleration of Point $B$ [03 Marks]:</strong><br>' +
      'Using polar acceleration formulas at $r_B = 0.3732\\text{ m}$ ($\\ddot{r} = 0$, $\\ddot{\\theta} = 0$):<br>' +
      '• <strong>Radial (centripetal) component:</strong><br>' +
      '$$a_r = \\ddot{r} - r_B\\dot{\\theta}^2 = 0 - 0.3732(10)^2 = \\mathbf{-37.32\\text{ m/s}^2}\\quad (\\text{inward from } B\\text{ toward } O,\\, 225^\\circ)$$<br>' +
      '• <strong>Transverse (Coriolis) component:</strong><br>' +
      '$$a_\\theta = r_B\\ddot{\\theta} + 2\\dot{r}\\dot{\\theta} = 0 + 2(-1)(-10) = \\mathbf{+20.0\\text{ m/s}^2}\\quad (\\text{along } +\\hat{e}_\\theta,\\text{ UP-LEFT at } 135^\\circ)$$<br>' +
      '<em>(Direction check: rotating $\\mathbf{v}_s$ at $225^\\circ$ by $90^\\circ$ in the clockwise sense of $\\boldsymbol{\\omega}$ gives $135^\\circ$. Physically, as $B$ moves closer to $O$, its clockwise tangential speed $r\\omega$ decreases, so $a_\\theta$ must point anticlockwise / up-left.)</em><br><br>' +
      'Resultant acceleration magnitude and direction:<br>' +
      '$$|\\mathbf{a}_B| = \\sqrt{(-37.32)^2 + (20.0)^2} = \\mathbf{42.34\\text{ m/s}^2}$$<br>' +
      'Angle measured clockwise from the inward radial direction ($225^\\circ$) toward $+\\hat{e}_\\theta$ ($135^\\circ$):<br>' +
      '$$\\beta = \\tan^{-1}\\!\\left(\\frac{20.0}{37.32}\\right) = 28.19^\\circ \\implies \\text{angle from }+x = 225^\\circ - 28.19^\\circ = \\mathbf{196.81^\\circ}\\quad (\\mathbf{16.81^\\circ\\text{ below the negative }x\\text{-axis}})$$<br>' +
      '<em>(Cartesian check: $\\mathbf{a}_B = (-40.53,\\, -12.25)\\text{ m/s}^2$.)</em><br>' +
      '<em>Note on handwritten Answer PDF: the magnitude $42.34\\text{ m/s}^2$ agrees, but the handwritten sketch mistakenly drew the Coriolis vector $20\\text{ m/s}^2$ down-right ($315^\\circ$) instead of up-left ($135^\\circ$), yielding an incorrect direction of $73.18^\\circ$ below the negative horizontal axis. First-principles polar differentiation confirms $16.81^\\circ$ below the negative $x$-axis ($196.81^\\circ$).</em>'
  },
  {
    id: 'ME15-Q22',
    numberLabel: 'Q22',
    year: 'June 2016 · 15 Batch',
    unit: 'Velocity & Acceleration Diagrams',
    section: 'Section B · Dynamics (Structured)',
    layoutTag: 'Structured · Whitworth Quick-Return Kinematics & Kinetics (24 Marks)',
    kind: 'structured',
    marks: '24 Marks',
    diagram: 'me15-q22',
    diagramLabel: 'Figure Q22 · Whitworth Quick-Return Mechanism',
    diagramAlt: 'Whitworth quick-return mechanism with crank OA = 0.2 m inclined at 60 degrees rotating clockwise at 10 rad/s driving a slider inside slotted lever AQ perpendicular to OA, with centre of mass G at GQ = 0.3 m.',
    givenData: [
      'Crank $OA = 0.2\\text{ m}$ at $60^\\circ$ to horizontal',
      '$\\omega_{OA} = 10\\text{ rad/s}$ clockwise (uniform $\\Rightarrow \\alpha_{OA} = 0$)',
      'Slotted lever $AQ \\perp OA$ ($\\angle OAQ = 90^\\circ$)',
      '$GQ = 0.3\\text{ m}$',
      'Slotted lever: $m = 10\\text{ kg}$, $k_G = 0.2\\text{ m}$, vertical plane, frictionless'
    ],
    text: 'Figure Q22 shows a schematic diagram of a part of Whitworth quick-return mechanism. Crank $OA$ of radius $0.2\\text{ m}$ rotates in clockwise, about fixed pivot $O$, at a uniform angular velocity $\\omega_{OA} = 10\\text{ rad/s}$. The crank end $A$ is pivoted to a slider which slides in slotted lever $AQ$ pivoted at fixed point $Q$ as shown. For the configuration of the mechanism given, crank $OA$ makes an angle of $60^\\circ$ to the horizontal and the slotted lever is perpendicular to the crank radius.',
    subParts: [
      {
        label: '(a)',
        marks: '02 Marks',
        text: "Use Gruebler's equation to assess, based on the overall number of degrees of freedom, the viability of the system as a kinematic link mechanism. Choose the appropriate elements with labels 1-(fixed members), 2-(crank), 3-(slider), and 4-(slotted lever)."
      },
      {
        label: '(b)',
        marks: '04 Marks',
        text: "Sketch the velocity diagram for the instant shown and determine the angular velocity of the slotted lever and the sliding velocity between the slider and the slotted lever. Take the point on the slotted lever as $A'$ coinciding with pivot point $A$ on the slider and the crank."
      },
      {
        label: '(c)',
        marks: '10 Marks',
        givenData: ['$GQ = 0.3\\text{ m}$', '$AQ = OA\\tan 60^\\circ = 0.2\\sqrt{3}\\text{ m}$'],
        text: 'Sketch the acceleration diagram for the given configuration. Determine the angular acceleration of slotted lever $AQ$ and the linear acceleration of its centre of mass $G$ positioned $0.3\\text{ m}$ from $Q$.'
      },
      {
        label: '(d)',
        marks: '08 Marks',
        givenData: ['$m = 10\\text{ kg}$', '$k_G = 0.2\\text{ m}$', '$g = 9.81\\text{ m/s}^2$', 'Vertical plane, frictionless slider & pivots'],
        text: 'For the given instant, considering the dynamic equilibrium condition, sketch the free-body diagram of the slotted lever. The lever weighs $10\\text{ kg}$ and has a radius of gyration about its centre of mass, $k_G = 0.2\\text{ m}$. Determine the components (parallel and normal to $QA$) of reactions at the slider and pivot $Q$ acting on the slotted lever. Assume that the entire structure lies on a vertical plane and neglect friction at the slider and the pivots.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a)–(b), $n = 4$ links and $j_1 = 4$ lower pairs give $F = 1$. Since $OA \\perp AQ$, crank velocity $\\mathbf{v}_A$ ($2\\text{ m/s}$) acts purely ALONG the slot $AQ$ — meaning this is a dead-centre reversal instant where $\\omega_{AQ} = 0$!',
      'In (c), because $\\omega_{AQ} = 0$, BOTH the centripetal acceleration of $A\'$ ($\\omega_{AQ}^2 AQ$) AND the Coriolis acceleration ($2\\omega_{AQ} v_{A/A\'}$) vanish! Thus $a_{A\'}^t = a_A = \\omega_{OA}^2 OA = 20\\text{ m/s}^2$, and $\\alpha_{AQ} = a_A / (0.2\\sqrt{3})$.',
      'In (d), apply $\\sum M_Q = I_Q \\alpha_{AQ}$ (with $I_Q = I_G + m\\cdot GQ^2 = 1.30\\text{ kg}\\cdot\\text{m}^2$) carefully checking that gravity $mg$ pulls $AQ$ CCW in the SAME sense as $\\alpha_{AQ}$! Then resolve $\\sum F_{\\parallel} = 0$ and $\\sum F_{\\perp} = m a_G$.'
    ],
    exp:
      '<strong>Geometry at the Given Instant:</strong> In right triangle $\\triangle OAQ$ ($\\angle OAQ = 90^\\circ$, $\\angle AOQ = 60^\\circ$, $\\angle OQA = 30^\\circ$):<br>' +
      '$$OQ = \\frac{OA}{\\cos 60^\\circ} = 0.40\\text{ m}, \\qquad AQ = OA\\tan 60^\\circ = 0.2\\sqrt{3} \\approx 0.3464\\text{ m}$$<br>' +
      '<strong>(a) Gruebler’s Mobility Analysis [02 Marks]:</strong><br>' +
      'Links ($n = 4$): <strong>1</strong>-Fixed frame ($OQ$), <strong>2</strong>-Crank ($OA$), <strong>3</strong>-Slider, <strong>4</strong>-Slotted lever ($AQ$).<br>' +
      'Kinematic pairs: $j_1 = 4$ lower pairs — turning (1–2) at $O$, turning (2–3) at $A$, sliding (3–4) in slot, turning (1–4) at $Q$; $j_2 = 0$ higher pairs.<br>' +
      '$$F = 3(n - 1) - 2j_1 - j_2 = 3(4 - 1) - 2(4) - 0 = 9 - 8 = \\mathbf{1}$$<br>' +
      'Since $F = 1$, the system is a <strong>viable, fully constrained 1-DOF kinematic mechanism</strong>.<br><br>' +
      '<strong>(b) Velocity Diagram &amp; Velocities [04 Marks]:</strong><br>' +
      'Velocity of crank pin $A$: $v_A = \\omega_{OA}\\cdot OA = 10 \\times 0.2 = 2.0\\text{ m/s}$, perpendicular to $OA$, directed down-right (i.e., <strong>directly along slot $AQ$ toward $Q$</strong>).<br>' +
      'From $\\mathbf{v}_A = \\mathbf{v}_{A\'} + \\mathbf{v}_{A/A\'}$, where $\\mathbf{v}_{A\'} \\perp AQ$ and $\\mathbf{v}_{A/A\'} \\parallel AQ$, the velocity diagram collapses onto a single line along $AQ$ with points $o, q, a\'$ coincident:<br>' +
      '• Angular velocity of slotted lever: $v_{A\'} = 0 \\implies \\omega_{AQ} = \\mathbf{0\\text{ rad/s}}$ (instantaneous reversal / extreme position of lever $AQ$).<br>' +
      '• Sliding velocity between slider and lever: $v_{A/A\'} = \\mathbf{2.0\\text{ m/s}}$ (slider $A$ moves toward $Q$ along the slot).<br><br>' +
      '<strong>(c) Acceleration Diagram, $\\alpha_{AQ}$ &amp; $a_G$ [10 Marks]:</strong><br>' +
      '• Crank pin $A$ has pure centripetal acceleration toward $O$: $a_A = \\omega_{OA}^2\\cdot OA = 10^2(0.2) = 20.0\\text{ m/s}^2$, directed from $A$ toward $O$ (<strong>perpendicular to $QA$</strong>, down-left at $240^\\circ$).<br>' +
      '• Because $\\omega_{AQ} = 0$ at this instant:<br>' +
      '&nbsp;&nbsp;– Centripetal acceleration of $A\'$: $a_{A\'}^n = \\omega_{AQ}^2\\cdot AQ = 0$.<br>' +
      '&nbsp;&nbsp;– Coriolis acceleration: $a_c = 2\\omega_{AQ} v_{A/A\'} = 0$.<br>' +
      '• From $\\mathbf{a}_A = \\mathbf{a}_{A\'}^t + \\mathbf{a}_{A/A\'}^r$ (with $\\mathbf{a}_{A\'}^t \\perp QA$ and $\\mathbf{a}_{A/A\'}^r \\parallel QA$), since $\\mathbf{a}_A$ is already perpendicular to $QA$, $a_{A/A\'}^r = 0$ and $a_{A\'}^t = a_A = 20.0\\text{ m/s}^2$ (down-left, causing <strong>anticlockwise</strong> rotation about $Q$):<br>' +
      '$$\\alpha_{AQ} = \\frac{a_{A\'}^t}{AQ} = \\frac{20.0}{0.2\\sqrt{3}} = \\frac{100}{\\sqrt{3}} \\approx \\mathbf{57.74\\text{ rad/s}^2\\text{ (anticlockwise)}}$$<br>' +
      '• Linear acceleration of centre of mass $G$ ($GQ = 0.3\\text{ m}$, $a_G^n = 0$ since $\\omega_{AQ} = 0$):<br>' +
      '$$a_G = \\alpha_{AQ}\\cdot GQ = 57.735 \\times 0.3 = \\mathbf{17.32\\text{ m/s}^2}\\quad (\\text{normal to } QA,\\text{ down-left at } 60^\\circ\\text{ below }-x)$$<br><br>' +
      '<strong>(d) Dynamic Equilibrium &amp; Reactions on Slotted Lever [08 Marks]:</strong><br>' +
      'Take axes parallel to $QA$ ($\\hat{u}_{\\parallel}$ pointing up-left from $Q$ toward $A$, at $150^\\circ$) and normal to $QA$ ($\\hat{u}_{\\perp}$ pointing down-left toward $O$, at $240^\\circ$, matching $\\mathbf{a}_G$ and CCW rotation about $Q$).<br>' +
      'Properties ($g = 9.81\\text{ m/s}^2$): $mg = 98.1\\text{ N}$ (components $mg\\sin 30^\\circ = 49.05\\text{ N}$ along $-\\hat{u}_{\\parallel}$ toward $Q$, and $mg\\cos 30^\\circ = 84.96\\text{ N}$ along $+\\hat{u}_{\\perp}$ down-left); $I_G = m k_G^2 = 10(0.2)^2 = 0.40\\text{ kg}\\cdot\\text{m}^2$; $I_Q = I_G + m(GQ)^2 = 0.40 + 10(0.3)^2 = 1.30\\text{ kg}\\cdot\\text{m}^2$.<br>' +
      '• <strong>Slider reaction at $A$ on lever:</strong> Because the slider is frictionless, its parallel component is <strong>$R_{A\\parallel} = 0\\text{ N}$</strong>. Taking moments about $Q$ (CCW positive; note weight $mg$ pulls $G$ CCW in the <em>same</em> sense as $\\alpha_{AQ}$):<br>' +
      '$$R_{A\\perp}\\cdot AQ + mg(GQ\\cos 30^\\circ) = I_Q\\alpha_{AQ} \\quad (\\text{equivalently } I_G\\alpha_{AQ} + m a_G\\cdot GQ)$$<br>' +
      '$$R_{A\\perp}(0.2\\sqrt{3}) + 98.1(0.3\\cos 30^\\circ) = 1.30(57.735) \\implies 0.34641\\,R_{A\\perp} = 75.056 - 25.487 = 49.568$$<br>' +
      '$$R_{A\\perp} = \\mathbf{143.09\\text{ N}}\\quad (\\text{normal to } QA,\\text{ directed down-left toward } O)$$<br>' +
      '• <strong>Pivot reaction at $Q$ on lever:</strong><br>' +
      '&nbsp;&nbsp;– Parallel to $QA$ ($a_{G\\parallel} = 0$): $Q_{\\parallel} - mg\\sin 30^\\circ = 0 \\implies Q_{\\parallel} = \\mathbf{49.05\\text{ N}}$ (directed <strong>up-left, from $Q$ toward $A$</strong>).<br>' +
      '&nbsp;&nbsp;– Normal to $QA$ ($a_{G\\perp} = +17.321\\text{ m/s}^2$ down-left):<br>' +
      '$$R_{A\\perp} + Q_{\\perp} + mg\\cos 30^\\circ = m a_G \\implies Q_{\\perp} = 10(17.321) - 143.092 - 84.957 = \\mathbf{-54.84\\text{ N}}$$<br>' +
      '&nbsp;&nbsp;Thus $Q_{\\perp} = \\mathbf{54.84\\text{ N}}$ directed <strong>up-right</strong> (normal to $QA$, opposite to $R_{A\\perp}$).<br>' +
      '<em>(Moment verification about $G$: $(AQ - GQ)R_{A\\perp} - GQ\\cdot Q_{\\perp} = 0.04641(143.092) + 0.3(54.844) = 23.094\\text{ N}\\cdot\\text{m} = I_G\\alpha_{AQ}$.)</em><br><br>' +
      '<em>Note on handwritten Answer PDF: in part (c), the handwritten notes miscalculated $20/(0.2\\sqrt{3})$ as $10/\\sqrt{3} = 5.77\\text{ rad/s}^2$ (missing a factor of 10; correct value is $57.74\\text{ rad/s}^2$), though their $a_G = 17.32\\text{ m/s}^2$ implicitly used the correct $\\alpha$. In part (d), the handwritten notes substituted $\\alpha = 20$ instead of $57.74$, reversed the sign of the gravity torque, omitted $m a_G$ from the normal force balance, and miswrote $\\cos 30^\\circ$ for $\\sin 30^\\circ$ in $Q_\\parallel$; the first-principles values above ($R_{A\\perp} = 143.09\\text{ N}$, $Q_\\parallel = 49.05\\text{ N}$, $Q_\\perp = 54.84\\text{ N}$ up-right) satisfy all three dynamic equilibrium equations identically.</em>'
  },
  {
    id: 'ME15-Q23',
    numberLabel: 'Q23',
    year: 'June 2016 · 15 Batch',
    unit: 'Damped & Forced Vibrations',
    section: 'Section B · Dynamics (Structured)',
    layoutTag: 'Structured · Robot Arm Torsional Suspension (14 Marks)',
    kind: 'structured',
    marks: '14 Marks',
    diagram: 'me15-q23',
    diagramLabel: 'Figure Q23 · Robot Arm OA with Torsional Spring-Damper Suspension',
    diagramAlt: 'Robot arm OA of effective length 0.5 m and mass moment of inertia I_O = 1.2 kgm^2 supported at O by a torsional spring k_t = 1 kNm/rad and damper c_t, holding load M = 6 kg at A.',
    givenData: [
      'Effective arm length $L = OA = 0.5\\text{ m}$',
      'Arm inertia about $O$ (without load): $I_O = 1.2\\text{ kg}\\cdot\\text{m}^2$',
      'Torsional spring stiffness $k_t = 1\\text{ kNm/rad} = 1000\\text{ N}\\cdot\\text{m/rad}$',
      'Design load $M_1 = 6\\text{ kg}$ (critically damped)',
      'New load $M_2 = 10\\text{ kg}$'
    ],
    text: 'Robot arm $OA$ of effective length $0.5\\text{ m}$ holds a load of $M = 6\\text{ kg}$ as shown in Figure Q23. The arm is entirely supported at $O$ by a torsional suspension unit comprising of a spring and a damper. The torsional spring has a stiffness $k_t = 1\\text{ kNm/rad}$. The entire arm (without the load) has a mass moment of inertia (about $O$), $I_O = 1.2\\text{ kgm}^2$.',
    subParts: [
      {
        label: '(a)',
        marks: '05 Marks',
        text: 'Obtain governing differential equation to describe the motion of the robot-arm for small angular displacements (from the equilibrium level) $\\theta$ in terms of $k_t$, $c_t$, $I_O$, $M$, and $L = OA$. Load $M$ can be taken as a concentrated mass.\nHint: Consider the moments of forces, couples about $O$, based on the dynamic equilibrium.'
      },
      {
        label: '(b)',
        marks: '04 Marks',
        givenData: ['$M = 6\\text{ kg}$', '$\\zeta = 1$ (critical damping)'],
        text: 'If the system is designed to have the critical damping condition for a load of $6\\text{ kg}$, determine the damping constant $c_t$.'
      },
      {
        label: '(c)',
        marks: '02 Marks',
        givenData: ['$M = 10\\text{ kg}$', 'Same $c_t$ from part (b)'],
        text: 'If the robot arm now handles a load of $10\\text{ kg}$, for the same damping constant found in part-(b), determine the damping ratio.'
      },
      {
        label: '(d)',
        marks: '03 Marks',
        givenData: ['$M = 10\\text{ kg}$', 'Target: $\\zeta = 1$'],
        text: 'Find the percentage change required in $c_t$ for the system to have critical damping condition for $10\\text{ kg}$ load.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In part (a), because $\\theta$ is measured from the static horizontal equilibrium level (where static spring preload cancels the gravity moments of arm + load, and $\\cos\\theta \\approx 1$ for small $\\theta$), only the incremental restoring torque $-k_t\\theta$ and damping torque $-c_t\\dot{\\theta}$ remain, with total inertia $I_{\\text{eq}} = I_O + M L^2$.',
      'In part (b), compute $I_{\\text{eq},1} = 1.2 + 6(0.5)^2 = 2.7\\text{ kg}\\cdot\\text{m}^2$ and apply $c_t = c_{c1} = 2\\sqrt{k_t I_{\\text{eq},1}}$ (remembering $k_t = 1000\\text{ N}\\cdot\\text{m/rad}$!).',
      'In parts (c)–(d), with $M = 10\\text{ kg}$, $I_{\\text{eq},2} = 1.2 + 10(0.5)^2 = 3.7\\text{ kg}\\cdot\\text{m}^2$, so $\\zeta_2 = \\sqrt{I_{\\text{eq},1}/I_{\\text{eq},2}}$ and the required percentage increase is $(\\sqrt{I_{\\text{eq},2}/I_{\\text{eq},1}} - 1) \\times 100\\%$.'
    ],
    exp:
      '<strong>(a) Governing Differential Equation [05 Marks]:</strong><br>' +
      'At the horizontal static equilibrium position, the static preload torque of the torsional spring ($\\tau_0 = k_t\\theta_0$) exactly balances the gravitational moments of both the arm and load $M$ about $O$. When displaced by a small angle $\\theta$ downward from the equilibrium level, $\\cos\\theta \\approx 1$, so gravity torques continue to cancel the static spring preload.<br>' +
      '• Total effective mass moment of inertia about $O$ (treating $M$ as a point mass at distance $L$): $I_{\\text{eq}} = I_O + M L^2$.<br>' +
      '• Restoring spring torque: $-k_t\\theta$; viscous damping torque: $-c_t\\dot{\\theta}$.<br>' +
      '• By dynamic equilibrium about $O$ ($\\sum M_O - I_{\\text{eq}}\\ddot{\\theta} = 0$):<br>' +
      '$$\\mathbf{(I_O + M L^2)\\ddot{\\theta} + c_t\\dot{\\theta} + k_t\\theta = 0}$$<br><br>' +
      '<strong>(b) Critical Damping Constant $c_t$ for $M = 6\\text{ kg}$ [04 Marks]:</strong><br>' +
      'Effective inertia with $M_1 = 6\\text{ kg}$, $L = 0.5\\text{ m}$, $I_O = 1.2\\text{ kg}\\cdot\\text{m}^2$:<br>' +
      '$$I_{\\text{eq},1} = 1.2 + 6(0.5)^2 = 1.2 + 1.5 = 2.7\\text{ kg}\\cdot\\text{m}^2$$<br>' +
      'Natural circular frequency: $\\omega_{n1} = \\sqrt{\\frac{k_t}{I_{\\text{eq},1}}} = \\sqrt{\\frac{1000}{2.7}} = 19.245\\text{ rad/s}$.<br>' +
      'For critical damping ($\\zeta = 1$):<br>' +
      '$$c_t = c_{c1} = 2\\sqrt{k_t I_{\\text{eq},1}} = 2\\omega_{n1} I_{\\text{eq},1} = 2\\sqrt{1000 \\times 2.7} = \\mathbf{103.92\\text{ N}\\cdot\\text{m}\\cdot\\text{s/rad}}$$<br><br>' +
      '<strong>(c) New Damping Ratio for $M = 10\\text{ kg}$ [02 Marks]:</strong><br>' +
      'New effective inertia:<br>' +
      '$$I_{\\text{eq},2} = 1.2 + 10(0.5)^2 = 1.2 + 2.5 = 3.7\\text{ kg}\\cdot\\text{m}^2$$<br>' +
      'New critical damping constant: $c_{c2} = 2\\sqrt{k_t I_{\\text{eq},2}} = 2\\sqrt{1000 \\times 3.7} = 121.655\\text{ N}\\cdot\\text{m}\\cdot\\text{s/rad}$ ($\\omega_{n2} = 16.440\\text{ rad/s}$).<br>' +
      'Damping ratio with unchanged $c_t = 103.923\\text{ N}\\cdot\\text{m}\\cdot\\text{s/rad}$:<br>' +
      '$$\\zeta_2 = \\frac{c_t}{c_{c2}} = \\sqrt{\\frac{I_{\\text{eq},1}}{I_{\\text{eq},2}}} = \\sqrt{\\frac{2.7}{3.7}} \\approx \\mathbf{0.854}\\quad (\\text{underdamped})$$<br><br>' +
      '<strong>(d) Percentage Change Required in $c_t$ for Critical Damping at $10\\text{ kg}$ [03 Marks]:</strong><br>' +
      'To restore critical damping ($c_{t,\\text{new}} = c_{c2} = 121.655\\text{ N}\\cdot\\text{m}\\cdot\\text{s/rad}$):<br>' +
      '$$\\text{Percentage increase} = \\frac{c_{c2} - c_{c1}}{c_{c1}} \\times 100\\% = \\left(\\sqrt{\\frac{3.7}{2.7}} - 1\\right) \\times 100\\% = (1.17063 - 1) \\times 100\\% = \\mathbf{+17.06\\%}\\;(\\approx +17.1\\%)$$'
  }
];
