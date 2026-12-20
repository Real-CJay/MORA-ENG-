import type { PlaygroundQuestion } from '../types';

const Q2_3_GIVEN = [
  'Top flange: $150\\text{ mm} \\times 50\\text{ mm}$',
  'Web: $50\\text{ mm} \\times 250\\text{ mm}$ (between flanges)',
  'Bottom flange: $250\\text{ mm} \\times 50\\text{ mm}$',
  'Base reference line $B\\text{–}B$ along bottom edge'
];

const Q10_11_GIVEN = [
  'Simply supported span $L = 4\\text{ m}$',
  'Concentrated load $P = 12\\text{ kN}$ at $3\\text{ m}$ from left support ($1\\text{ m}$ from right)'
];

const Q13_14_GIVEN = [
  'Simply supported span $L = 9\\text{ m}$',
  'Uniformly varying load: $0$ at left end to $5\\text{ kN/m}$ at right end'
];

const Q17_19_GIVEN = [
  '4-bay bridge truss: bay width $L$, depth $L$ (all diagonals at $45^\\circ$)',
  'Supports: pin at $J$, roller at $F$',
  'Top point loads: $4W$ at $B$, $2W$ at $C$, $2W$ at $D$, $3W$ at $E$',
  'Tension positive ($+$)'
];

export const ME1032_2019_QUESTIONS: PlaygroundQuestion[] = [
  // ===========================================================================
  // SECTION A — STATICS (Q1–Q20)
  // ===========================================================================
  {
    id: 'ME18-Q1',
    numberLabel: 'Q1',
    year: '2019 · 18 Batch',
    unit: 'Second Moments of Area',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.1 · Doubly Symmetric I-Section I_yy',
    kind: 'mcq',
    diagram: 'me18-q1',
    diagramLabel: 'Figure Q.1 · Doubly Symmetric I-Section',
    diagramAlt: 'Doubly symmetric I-section with two 150 mm by 20 mm flanges and a 200 mm high by 20 mm thick web, showing centroidal axes X-X and Y-Y.',
    givenData: [
      'Top & bottom flanges: $150\\text{ mm} \\times 20\\text{ mm}$ each',
      'Web: $200\\text{ mm}$ high $\\times 20\\text{ mm}$ thick',
      'About vertical centroidal axis $Y\\text{–}Y$'
    ],
    text: 'The second moment of area of the plane area in Figure Q.1, about its centroidal Y-Y axis would be,',
    opts: [
      '$11.381 \\times 10^6\\text{ mm}^4$',
      '$24.58 \\times 10^6\\text{ mm}^4$',
      '$86.13 \\times 10^6\\text{ mm}^4$',
      '$13.53 \\times 10^6\\text{ mm}^4$',
      '$5.76 \\times 10^6\\text{ mm}^4$'
    ],
    ans: 0,
    hints: [
      'Take care with the axis: the question asks for $I_{yy}$ about the VERTICAL centroidal axis $Y\\text{–}Y$, not $I_{xx}$!',
      'For a rectangle of height $h$ parallel to $Y\\text{–}Y$ and width $b$ perpendicular to $Y\\text{–}Y$, $I_{yy} = \\frac{1}{12} h b^3$ (all three rectangles are already centered on $Y\\text{–}Y$, so no parallel-axis shift is needed).',
      'Add two flanges $2 \\times \\frac{1}{12}(20)(150)^3$ plus the web $\\frac{1}{12}(200)(20)^3$.'
    ],
    exp: 'All three rectangular components are symmetric about the vertical centroidal axis $Y\\text{–}Y$, so their centroids lie directly on $Y\\text{–}Y$:<br>• <strong>Two flanges</strong> ($h = 20\\text{ mm}$, $b = 150\\text{ mm}$ each):<br>$$I_{yy,\\text{flanges}} = 2 \\times \\frac{20 \\times 150^3}{12} = 2 \\times 5.625 \\times 10^6 = 11.25 \\times 10^6\\text{ mm}^4$$<br>• <strong>Web</strong> ($h = 200\\text{ mm}$, $b = 20\\text{ mm}$):<br>$$I_{yy,\\text{web}} = \\frac{200 \\times 20^3}{12} = 0.1333 \\times 10^6\\text{ mm}^4$$<br>• <strong>Total:</strong><br>$$I_{yy} = (11.25 + 0.1333) \\times 10^6 = \\mathbf{11.383 \\times 10^6\\text{ mm}^4}$$<br><em>(Note: Option <strong>(A)</strong> prints $11.381 \\times 10^6\\text{ mm}^4$ due to a minor final-digit print typo on the examination sheet for $11.383 \\times 10^6\\text{ mm}^4$, and is the intended answer.)</em>'
  },
  {
    id: 'ME18-Q2',
    numberLabel: 'Q2',
    year: '2019 · 18 Batch',
    unit: 'Composite Centroids',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.2-3 · Unsymmetric I-Beam Centroid',
    kind: 'mcq',
    sharedGroupId: 'me18-q2-3',
    sharedTitle: 'Questions 2–3 · Figure Q.2-3 Unsymmetric I-Beam',
    sharedContext: 'For Questions 2 – 3, refer Figure Q.2-3 showing the cross-sectional dimensions (in mm) of an unsymmetric I-beam with base reference line B-B and centroidal axes X-X and Y-Y.',
    diagram: 'me18-q2-3',
    diagramLabel: 'Figure Q.2-3 · Unsymmetric I-Beam Cross Section',
    diagramAlt: 'Unsymmetric I-beam cross section with 150 mm by 50 mm top flange, 50 mm by 250 mm web, and 250 mm by 50 mm bottom flange above base line B-B.',
    givenData: Q2_3_GIVEN,
    text: 'Figure Q.2-3 shows the cross-sectional dimensions of an I-beam. The distance to the centroid of this plane area from the base B-B is,',
    opts: ['171.58 mm', '146.15 mm', '151.92 mm', '203.85 mm', '132.69 mm'],
    ans: 2,
    hints: [
      'Split the cross section into three horizontal rectangles measured upward from base $B\\text{–}B$: bottom flange ($0$ to $50\\text{ mm}$), web ($50$ to $300\\text{ mm}$), and top flange ($300$ to $350\\text{ mm}$).',
      'Find each area and centroid height: bottom flange $A_1 = 12{,}500\\text{ mm}^2$ at $y_1 = 25\\text{ mm}$; web $A_2 = 12{,}500\\text{ mm}^2$ at $y_2 = 175\\text{ mm}$; top flange $A_3 = 7{,}500\\text{ mm}^2$ at $y_3 = 325\\text{ mm}$.',
      'Evaluate $\\bar{y} = \\sum A_i y_i / \\sum A_i$ (or cancel the common factor $50\\text{ mm}$ width/thickness first).'
    ],
    exp: 'Measuring vertically upward from base $B\\text{–}B$ ($y = 0$, total height $= 50 + 250 + 50 = 350\\text{ mm}$):<br>• <strong>Bottom flange:</strong> $A_1 = 250 \\times 50 = 12{,}500\\text{ mm}^2$, $y_1 = 25\\text{ mm}$.<br>• <strong>Web:</strong> $A_2 = 50 \\times 250 = 12{,}500\\text{ mm}^2$, $y_2 = 50 + 125 = 175\\text{ mm}$.<br>• <strong>Top flange:</strong> $A_3 = 150 \\times 50 = 7{,}500\\text{ mm}^2$, $y_3 = 300 + 25 = 325\\text{ mm}$.<br><br>Total area $A = 12{,}500 + 12{,}500 + 7{,}500 = 32{,}500\\text{ mm}^2$.<br>$$\\bar{y} = \\frac{12{,}500(25) + 12{,}500(175) + 7{,}500(325)}{32{,}500} = \\frac{312{,}500 + 2{,}187{,}500 + 2{,}437{,}500}{32{,}500} = \\frac{4{,}937{,}500}{32{,}500} = \\mathbf{151.92\\text{ mm}}$$'
  },
  {
    id: 'ME18-Q3',
    numberLabel: 'Q3',
    year: '2019 · 18 Batch',
    unit: 'Second Moments of Area',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.2-3 · Symmetry & Product Moment I_xy',
    kind: 'mcq',
    sharedGroupId: 'me18-q2-3',
    sharedTitle: 'Questions 2–3 · Figure Q.2-3 Unsymmetric I-Beam',
    sharedContext: 'For Questions 2 – 3, refer Figure Q.2-3 showing the cross-sectional dimensions (in mm) of an unsymmetric I-beam with base reference line B-B and centroidal axes X-X and Y-Y.',
    diagram: 'me18-q2-3',
    diagramLabel: 'Figure Q.2-3 · Unsymmetric I-Beam Cross Section',
    diagramAlt: 'Unsymmetric I-beam cross section with 150 mm by 50 mm top flange, 50 mm by 250 mm web, and 250 mm by 50 mm bottom flange above base line B-B.',
    givenData: Q2_3_GIVEN,
    text: 'For the above plane area in Figure Q.2-3, the product of moment of area about the centroidal axes X-X and Y-Y is,',
    opts: [
      '$502 \\times 10^6\\text{ mm}^4$',
      'zero',
      '$72.44 \\times 10^6\\text{ mm}^4$',
      '$69.27 \\times 10^6\\text{ mm}^4$',
      '$81.77 \\times 10^6\\text{ mm}^4$'
    ],
    ans: 1,
    hints: [
      'Before doing any numerical integration, inspect the symmetry of Figure Q.2-3 about the centroidal axes $X\\text{–}X$ and $Y\\text{–}Y$.',
      'Even though the top and bottom flanges differ, the vertical axis $Y\\text{–}Y$ is an exact axis of symmetry.',
      'Whenever at least one of two orthogonal axes is an axis of symmetry, pairs of mirror elements $(+x, y)$ and $(-x, y)$ cancel identically in $I_{xy} = \\int xy\\,dA$.'
    ],
    exp: 'The vertical centroidal axis $Y\\text{–}Y$ is an <strong>axis of symmetry</strong> of the I-beam cross section. For every area element $dA$ at $(+x, y)$, there is an identical mirror element at $(-x, y)$, so their contributions $(+x)y\\,dA$ and $(-x)y\\,dA$ cancel pairwise:<br>$$I_{xy} = \\int_A xy\\,dA = \\mathbf{0}$$<br>Equivalently, $Y\\text{–}Y$ and its perpendicular $X\\text{–}X$ are centroidal principal axes, so the product of moment of area is <strong>zero</strong>.'
  },
  {
    id: 'ME18-Q4',
    numberLabel: 'Q4',
    year: '2019 · 18 Batch',
    unit: 'Parallel Axis Theorem',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.4 · Z-Section Product Moment I_xy',
    kind: 'mcq',
    diagram: 'me18-q4',
    diagramLabel: 'Figure Q.4 · Point-Symmetric Z-Section',
    diagramAlt: 'Z-section with 100 mm by 20 mm top flange extending right, 20 mm by 200 mm vertical web, 100 mm by 20 mm bottom flange extending left, and centroidal X and Y axes through C.',
    givenData: [
      'Top flange (right): $100\\text{ mm} \\times 20\\text{ mm}$',
      'Web (vertical): $20\\text{ mm} \\times 200\\text{ mm}$ (between flanges)',
      'Bottom flange (left): $100\\text{ mm} \\times 20\\text{ mm}$',
      'Axes $+X$ right, $+Y$ up through centroid $C$'
    ],
    text: 'Figure Q.4 shows the cross-sectional dimensions of a plane area. The product of moment of area of this plane area with respect to the centroidal X and Y axes is,',
    opts: [
      'zero',
      '$17.6 \\times 10^6\\text{ mm}^4$',
      '$22 \\times 10^6\\text{ mm}^4$',
      '$14.08 \\times 10^6\\text{ mm}^4$',
      '$-22 \\times 10^6\\text{ mm}^4$'
    ],
    ans: 1,
    hints: [
      'Split the Z-section into three rectangles whose own centroidal product moments are zero: top flange ($100 \\times 20$), center web ($20 \\times 200$), and bottom flange ($100 \\times 20$).',
      'Be careful locating the top flange centroid $x_1$: the $100\\text{ mm}$ width starts at the LEFT face of the web ($x = -10\\text{ mm}$), so $x_1 = -10 + 50 = +40\\text{ mm}$ (not $+50\\text{ mm}$)!',
      'Apply the parallel axis theorem $I_{xy} = \\sum (\\bar{I}_{xy,i} + A_i x_i y_i)$ with $y_1 = +110\\text{ mm}$ and $(x_2, y_2) = (-40, -110)\\text{ mm}$.'
    ],
    exp: 'Divide the Z-section into three rectangles aligned with the axes (so $\\bar{I}_{xy,i} = 0$ for each part) with origin at centroid $C$ ($+X$ right, $+Y$ up):<br>• <strong>Central web</strong> ($20 \\times 200\\text{ mm}$, $x \\in [-10, 10]$, $y \\in [-100, 100]$): centroid at $(0, 0) \\implies I_{xy,\\text{web}} = 0$.<br>• <strong>Top flange</strong> ($100 \\times 20\\text{ mm}$, $x \\in [-10, +90]$, $y \\in [100, 120]$): $A_1 = 2000\\text{ mm}^2$, $x_1 = +40\\text{ mm}$, $y_1 = +110\\text{ mm}$.<br>• <strong>Bottom flange</strong> ($100 \\times 20\\text{ mm}$, $x \\in [-90, +10]$, $y \\in [-120, -100]$): $A_2 = 2000\\text{ mm}^2$, $x_2 = -40\\text{ mm}$, $y_2 = -110\\text{ mm}$.<br><br>Applying the parallel axis theorem for product moments:<br>$$I_{xy} = A_1 x_1 y_1 + A_2 x_2 y_2 = 2000(40)(110) + 2000(-40)(-110) = 8.8 \\times 10^6 + 8.8 \\times 10^6 = \\mathbf{+17.6 \\times 10^6\\text{ mm}^4}$$<br><em>(Common trap: using $x_1 = 50\\text{ mm}$ instead of $40\\text{ mm}$ produces the distractor $22 \\times 10^6\\text{ mm}^4$.)</em>'
  },
  {
    id: 'ME18-Q5',
    numberLabel: 'Q5',
    year: '2019 · 18 Batch',
    unit: 'Composite Centroids',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.5 · Hollow Triangle Centroid',
    kind: 'mcq',
    diagram: 'me18-q5',
    diagramLabel: 'Figure Q.5 · Triangle with Rectangular Cutout',
    diagramAlt: 'Shaded triangle of base 150 mm and total height 120 mm with a centered 20 mm wide by 40 mm high rectangular hole located 40 mm above the base.',
    givenData: [
      'Triangle: base $= 150\\text{ mm}$, height $= 40 + 40 + 40 = 120\\text{ mm}$',
      'Rectangular cutout: $20\\text{ mm} \\times 40\\text{ mm}$',
      'Hole bottom edge: $40\\text{ mm}$ above base'
    ],
    text: 'A rectangular hole is cut from a triangular section as shown in Figure Q.5. The distance to the centroid of this shaded hollow section from the base is,',
    opts: ['48.75 mm', '40 mm', '41.95 mm', '37.5 mm', '38.05 mm'],
    ans: 4,
    hints: [
      'Use the method of composite areas with subtraction: $\\bar{y} = (A_1 y_1 - A_2 y_2)/(A_1 - A_2)$.',
      'For the full triangle ($b = 150\\text{ mm}$, $h = 120\\text{ mm}$): $A_1 = \\frac{1}{2}bh = 9000\\text{ mm}^2$ and $y_1 = h/3 = 40\\text{ mm}$.',
      'For the rectangular hole ($20 \\times 40\\text{ mm}$): $A_2 = 800\\text{ mm}^2$ and its center lies at $y_2 = 40 + 20 = 60\\text{ mm}$ above the base.'
    ],
    exp: 'Measuring vertically upward from the base:<br>• <strong>Full triangle:</strong> $A_1 = \\frac{1}{2}(150)(120) = 9000\\text{ mm}^2$, $y_1 = \\frac{120}{3} = 40\\text{ mm}$.<br>• <strong>Rectangular hole (subtracted):</strong> $A_2 = 20 \\times 40 = 800\\text{ mm}^2$, $y_2 = 40 + \\frac{40}{2} = 60\\text{ mm}$.<br><br>Centroid height of the hollow shaded section:<br>$$\\bar{y} = \\frac{A_1 y_1 - A_2 y_2}{A_1 - A_2} = \\frac{9000(40) - 800(60)}{9000 - 800} = \\frac{360{,}000 - 48{,}000}{8200} = \\frac{312{,}000}{8200} = 38.049 \\approx \\mathbf{38.05\\text{ mm}}$$'
  },
  {
    id: 'ME18-Q6',
    numberLabel: 'Q6',
    year: '2019 · 18 Batch',
    unit: 'Second Moments of Area',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Text-Only 5-Opt · Principal Axes Theory',
    kind: 'mcq',
    text: 'Consider the following statements made on plane areas. Which of the following is not true?',
    opts: [
      'Any plane area has at least two principal axes through a point on that plane area.',
      'The principal axes of a plane area are always its axes of symmetry.',
      'The product of moment of area about principal axes is zero.',
      'If a plane area has more than 2 axes of symmetry through a point, all axes through that point on the plane area are principal axes.',
      'The second moments of area about principal axes through a point on the plane area will be maximum or minimum.'
    ],
    ans: 1,
    hints: [
      'Carefully check the direction of implication between "axis of symmetry" and "principal axis".',
      'Every axis of symmetry is a principal axis — but does an unsymmetric section (such as an unequal L-angle or Z-section) still have principal axes?',
      'Recall that on Mohr’s circle of inertia, every point on any plane area has orthogonal principal axes ($I_{uv} = 0$) giving $I_{\\max}$ and $I_{\\min}$, regardless of symmetry.'
    ],
    exp: '<strong>Statement (B) is NOT true:</strong> While every axis of symmetry is a principal axis, the converse is false — <strong>principal axes do not have to be axes of symmetry</strong>. Asymmetric plane areas (such as an unequal-leg angle section or a Z-section) have no axes of symmetry yet still possess a unique pair of orthogonal principal axes at every point.<br><br>Why the other statements are true:<br>• <strong>(A)</strong> At every point, rotating axes by $\\tan 2\\theta = -\\frac{2I_{xy}}{I_{xx}-I_{yy}}$ yields at least two orthogonal principal axes (or infinitely many when $I_1 = I_2$).<br>• <strong>(C)</strong> By definition, $I_{uv} = 0$ about principal axes.<br>• <strong>(D)</strong> More than 2 symmetry axes through a point forces $I_1 = I_2$, shrinking Mohr’s circle to a point so every axis through that point is principal.<br>• <strong>(E)</strong> Principal second moments of area are the stationary maximum and minimum values (or constant when $I_1 = I_2$).'
  },
  {
    id: 'ME18-Q7',
    numberLabel: 'Q7',
    year: '2019 · 18 Batch',
    unit: 'Polar Moment of Area',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.7 · Rectangle Minus Two Semicircles',
    kind: 'mcq',
    diagram: 'me18-q7',
    diagramLabel: 'Figure Q.7 · Rectangle with Two Semicircular Cutouts',
    diagramAlt: 'Shaded 80 mm wide by 100 mm tall rectangle with two 60 mm diameter semicircular cutouts centered on left and right vertical sides along centroidal axis X-X, leaving a 20 mm neck.',
    givenData: [
      'Outer rectangle: $b = 80\\text{ mm}$, $h = 20 + 60 + 20 = 100\\text{ mm}$',
      'Two semicircular cutouts: $D = 60\\text{ mm}$ centered on $X\\text{–}X$',
      'Polar moment of a circle: $I_{zz} = \\pi D^4 / 32$'
    ],
    text: 'Figure Q.7 shows a shaded area where two semicircular areas have been removed from a rectangular plane area. The second moment of area of this shaded area about its centroidal X-X axis would be, (Taking polar moment of area $I_{zz}$ of a circle as $\\pi D^4/32$.)',
    opts: [
      '$6.03 \\times 10^6\\text{ mm}^4$',
      '$5.39 \\times 10^6\\text{ mm}^4$',
      '$6.65 \\times 10^6\\text{ mm}^4$',
      '$6.62 \\times 10^6\\text{ mm}^4$',
      '$4.12 \\times 10^6\\text{ mm}^4$'
    ],
    ans: 0,
    hints: [
      'Notice that the horizontal axis $X\\text{–}X$ passes right through the geometric centers of both semicircular cutouts ($D = 60\\text{ mm}$)!',
      'Because $I_{xx}$ depends only on vertical distance $y$ from $X\\text{–}X$, the two semicircles together have the exact same $I_{xx}$ as one full circle of diameter $D = 60\\text{ mm}$ about its diameter.',
      'Use the perpendicular axis theorem $I_{zz} = I_{xx} + I_{yy} = 2I_{xx} \\implies I_{xx,\\text{circle}} = \\frac{\\pi D^4}{64}$, and subtract from $\\frac{1}{12}(80)(100)^3$.'
    ],
    exp: 'Both semicircular cutouts ($D = 60\\text{ mm}$, radius $R = 30\\text{ mm}$; check neck width $80 - 30 - 30 = 20\\text{ mm}$) have their centers directly on the horizontal centroidal axis $X\\text{–}X$. Since $I_{xx} = \\int y^2\\,dA$ is unchanged by horizontal translation, the two semicircles combine to equal <strong>one full circle</strong> of diameter $D = 60\\text{ mm}$ about its diametral axis:<br>• From the perpendicular axis theorem for a circle ($I_{xx} = I_{yy}$):<br>$$I_{xx,\\text{circle}} = \\frac{1}{2} I_{zz} = \\frac{\\pi D^4}{64} = \\frac{\\pi (60)^4}{64} = 0.6362 \\times 10^6\\text{ mm}^4$$<br>• Outer rectangle ($b = 80\\text{ mm}$, $h = 20 + 60 + 20 = 100\\text{ mm}$):<br>$$I_{xx,\\text{rect}} = \\frac{bh^3}{12} = \\frac{80 \\times 100^3}{12} = 6.6667 \\times 10^6\\text{ mm}^4$$<br>• Shaded area:<br>$$I_{xx} = (6.6667 - 0.6362) \\times 10^6 = 6.0305 \\times 10^6 \\approx \\mathbf{6.03 \\times 10^6\\text{ mm}^4}$$'
  },
  {
    id: 'ME18-Q8',
    numberLabel: 'Q8',
    year: '2019 · 18 Batch',
    unit: 'Shear Force & Bending Moment',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.8 · Loading Inference from SFD',
    kind: 'mcq',
    diagram: 'me18-q8',
    diagramLabel: 'Figure Q.8 · Shear Force Diagram (5 m Beam)',
    diagramAlt: 'Shear force diagram of a 5 m simply supported beam showing +5 kN constant shear over the left 3 m and -5 kN constant shear over the right 2 m.',
    givenData: [
      'Simply supported beam length $L = 5\\text{ m}$',
      'Left $3\\text{ m}$: constant $V = +5\\text{ kN}$',
      'Right $2\\text{ m}$: constant $V = -5\\text{ kN}$'
    ],
    text: 'Figure Q.8 shows the shear force diagram of a 5 m long beam which is simply supported at its ends and subjected to a loading system.\nWhich of the following statements is correct with respect to the applied loading system on the beam?',
    opts: [
      'This beam carries only a point load.',
      'This beam carries only a moment.',
      'This beam carries a point load and a moment.',
      'This beam carries a uniformly distributed load throughout the beam.',
      'None of the above is correct.'
    ],
    ans: 2,
    hints: [
      'Read the support reactions and interior jump from the SFD: $R_A = +5\\text{ kN}$, $R_B = +5\\text{ kN}$, and a downward point load $P = 5 - (-5) = 10\\text{ kN}$ at $x = 3\\text{ m}$.',
      'Check rotational equilibrium ($\\sum M_A = 0$) if ONLY that $10\\text{ kN}$ point load acted at $x = 3\\text{ m}$!',
      'With only a $10\\text{ kN}$ load at $3\\text{ m}$, reactions would be $R_A = 4\\text{ kN}$ and $R_B = 6\\text{ kN}$ — so an external couple of $5\\text{ kNm}$ (CCW) must also act on the beam (couples shift reactions without creating a jump in the SFD).'
    ],
    exp: 'From the shear force diagram of the $5\\text{ m}$ simply supported beam:<br>• Left reaction $R_A = +5\\text{ kN}$ (upward), right reaction $R_B = +5\\text{ kN}$ (upward).<br>• Constant horizontal segments mean zero distributed load ($w = -dV/dx = 0$).<br>• Vertical step drop of $5 - (-5) = 10\\text{ kN}$ at $x = 3\\text{ m}$ implies a <strong>$10\\text{ kN}$ downward point load at $x = 3\\text{ m}$</strong>.<br><br>Now check <strong>moment equilibrium</strong> about the left support $A$:<br>$$\\sum M_A = R_B(5) - 10(3) = 5(5) - 30 = -5\\text{ kNm} \\neq 0$$<br>A beam carrying <em>only</em> the $10\\text{ kN}$ point load at $3\\text{ m}$ would have reactions $R_A = 4\\text{ kN}$ and $R_B = 6\\text{ kN}$, not $5\\text{ kN}$ each! To satisfy $\\sum M_A = 0$ without altering the SFD shape, the beam must also carry a <strong>concentrated moment of $5\\text{ kNm}$ (counter-clockwise)</strong>. Therefore, <strong>(C)</strong> is correct.'
  },
  {
    id: 'ME18-Q9',
    numberLabel: 'Q9',
    year: '2019 · 18 Batch',
    unit: 'Shear Force & Bending Moment',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Text-Only 5-Opt · Point of Contraflexure',
    kind: 'mcq',
    text: 'Which of the following statements defines the point of contraflexure most correctly?',
    opts: [
      'It is a point at which the shear force is zero.',
      'It is a point at which the bending moment is zero.',
      'It is a point at which the shear force is zero and bending moment is constant throughout the beam.',
      'It is a point at which the bending moment is zero and bending moment changes its sign through that point.',
      'It is a point at which the shear force is zero and shear force changes its sign through that point.'
    ],
    ans: 3,
    hints: [
      'Distinguish between the point of maximum bending moment (where $V = 0$ and changes sign) and the point of contraflexure (inflection point of curvature).',
      'At a simple pin end of a beam, the bending moment is zero — yet that pin end is NOT a point of contraflexure.',
      'Curvature $\\kappa = M/(EI)$ reverses sign (from sagging to hogging or vice versa) only where $M = 0$ AND changes sign.'
    ],
    exp: 'A <strong>point of contraflexure</strong> (point of inflection of the deflected elastic curve) is a section where the curvature $\\kappa = M/(EI)$ reverses direction — that is, where <strong>the bending moment is zero and changes its sign</strong> (from sagging to hogging or vice versa).<br><br><em>Note:</em> Option (B) is incomplete because $M = 0$ also occurs at free ends and simple supports without a sign change; option (E) describes a local extremum of bending moment, not contraflexure.'
  },
  {
    id: 'ME18-Q10',
    numberLabel: 'Q10',
    year: '2019 · 18 Batch',
    unit: 'Shear Force & Bending Moment',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.10-11 · Point Load Max Bending Moment',
    kind: 'mcq',
    sharedGroupId: 'me18-q10-11',
    sharedTitle: 'Questions 10–11 · Figure Q.10-11 Simply Supported Beam',
    sharedContext: 'For Questions 10 – 11, refer Figure Q.10-11 showing a 4 m simply supported beam carrying a 12 kN downward concentrated load at 3 m from the left support and 1 m from the right support.',
    diagram: 'me18-q10-11',
    diagramLabel: 'Figure Q.10-11 · 4 m Simply Supported Beam with 12 kN Point Load',
    diagramAlt: 'Simply supported 4 m beam with pin at left, roller at right, and a 12 kN downward concentrated load 3 m from the left support and 1 m from the right support.',
    givenData: Q10_11_GIVEN,
    text: 'A 4m long simply supported beam is subjected to a concentrated load of 12 kN as shown in Figure Q.10-11. What is the absolute maximum bending moment in the beam?',
    opts: ['12 kNm', '3 kNm', '9 kNm', '27 kNm', '14.4 kNm'],
    ans: 2,
    hints: [
      'Take moments about the left support to find $R_R = 12 \\times \\frac{3}{4} = 9\\text{ kN}$ and $R_L = 3\\text{ kN}$.',
      'For a simply supported beam with a single point load $P$ splitting span $L$ into $a$ and $b$, the maximum bending moment occurs directly under the load.',
      'Evaluate $M_{\\max} = R_L a = R_R b = \\frac{Pab}{L}$.'
    ],
    exp: 'Support reactions for $P = 12\\text{ kN}$ at $a = 3\\text{ m}$, $b = 1\\text{ m}$ ($L = 4\\text{ m}$):<br>$$R_L = \\frac{Pb}{L} = \\frac{12(1)}{4} = 3\\text{ kN}, \\qquad R_R = \\frac{Pa}{L} = \\frac{12(3)}{4} = 9\\text{ kN}$$<br>The maximum bending moment occurs directly beneath the point load:<br>$$|M_{\\max}| = R_L a = 3 \\times 3 = \\mathbf{9\\text{ kNm}}$$'
  },
  {
    id: 'ME18-Q11',
    numberLabel: 'Q11',
    year: '2019 · 18 Batch',
    unit: 'Shear Force & Bending Moment',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.10-11 · Combined Load Mid-Span Moment',
    kind: 'mcq',
    sharedGroupId: 'me18-q10-11',
    sharedTitle: 'Questions 10–11 · Figure Q.10-11 Simply Supported Beam',
    sharedContext: 'For Questions 10 – 11, refer Figure Q.10-11 showing a 4 m simply supported beam carrying a 12 kN downward concentrated load at 3 m from the left support and 1 m from the right support.',
    diagram: 'me18-q10-11',
    diagramLabel: 'Figure Q.10-11 · 4 m Simply Supported Beam with 12 kN Point Load',
    diagramAlt: 'Simply supported 4 m beam with pin at left, roller at right, and a 12 kN downward concentrated load 3 m from the left support and 1 m from the right support.',
    givenData: [...Q10_11_GIVEN, 'Added full-span UDL: $w = 2\\text{ kN/m}$', 'Sign convention: hogging positive ($+$)'],
    text: 'For the same loaded beam in Figure Q.10-11, in addition to the 12 kN concentrated load, if another uniformly distributed load of 2 kN/m is applied throughout the beam, what is the mid-span bending moment? (Take hogging bending moments as positive)',
    opts: ['2 kNm', '-13 kNm', '-16 kNm', '-10 kNm', '-4 kNm'],
    ans: 3,
    hints: [
      'Use superposition at mid-span ($x = 2\\text{ m}$) or compute the combined left reaction $R_L = 3 + \\frac{1}{2}(2 \\times 4) = 7\\text{ kN}$.',
      'Compute the sagging moment at $x = 2\\text{ m}$: $M_{\\text{sag}} = R_L(2) - w(2)(1)$ (or $3(2) + wL^2/8 = 6 + 4$).',
      'Watch the sign convention explicitly requested: hogging is positive, so a sagging moment is NEGATIVE.'
    ],
    exp: 'Total UDL is $wL = 2 \\times 4 = 8\\text{ kN}$, adding $4\\text{ kN}$ to each support reaction:<br>$$R_L = 3 + 4 = 7\\text{ kN}, \\qquad R_R = 9 + 4 = 13\\text{ kN}$$<br>Taking a section cut at mid-span ($x = 2\\text{ m}$, to the left of the $12\\text{ kN}$ load) with <strong>hogging positive</strong> (downward loads to the left give $+$, upward reactions to the left give $-$):<br>$$M(2) = +w(2)\\left(\\frac{2}{2}\\right) - R_L(2) = 2(2)(1) - 7(2) = 4 - 14 = \\mathbf{-10\\text{ kNm}}$$<br><em>(Superposition check: point load gives $-3(2) = -6\\text{ kNm}$ and UDL gives $-wL^2/8 = -2(16)/8 = -4\\text{ kNm}$; total $= -10\\text{ kNm}$.)</em>'
  },
  {
    id: 'ME18-Q12',
    numberLabel: 'Q12',
    year: '2019 · 18 Batch',
    unit: 'Shear Force & Bending Moment',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.12 · Pure Bending Overhanging Beam',
    kind: 'mcq',
    diagram: 'me18-q12',
    diagramLabel: 'Figure Q.12 · Overhanging Beam with Equal End Moments M₀',
    diagramAlt: 'Overhanging beam A-B-C-D supported at B and C with equal opposite hogging couples M0 applied at ends A and D.',
    givenData: [
      'Max allowable shear force: $V_{\\max} = 10\\text{ kN}$',
      'Max allowable bending moment: $M_{\\max} = 3\\text{ kNm}$',
      'Equal opposite hogging couples $M_0$ at ends $A$ and $D$'
    ],
    text: 'An overhanging beam subjected to moments at each end is shown in Figure Q.12. This beam will fail if the maximum shear force at any section reaches 10 kN or the maximum bending moment reaches 3 kNm. What is the magnitude of the maximum bending moment ($M_0$) that can be applied on the beam as shown in Figure Q.12.',
    opts: ['3 kNm', '6 kNm', '13 kNm', '20 kNm', '10 kNm'],
    ans: 0,
    hints: [
      'Apply global equilibrium to the overhanging beam $ABCD$: the end couples $M_0$ at $A$ (CCW) and $M_0$ at $D$ (CW) are equal and opposite!',
      'Take moments about support $B$: $+M_0 - M_0 + R_C \\cdot L_{BC} = 0 \\implies R_C = 0$ and $R_B = 0$.',
      'With zero support reactions and no transverse loads, the shear force is identically zero everywhere and the bending moment equals $M_0$ everywhere.'
    ],
    exp: 'Because the two applied end couples $M_0$ at $A$ (counter-clockwise) and $D$ (clockwise) are equal and opposite, global equilibrium gives:<br>• $\\sum M_B = 0 \\implies M_0 - M_0 + R_C \\cdot L_{BC} = 0 \\implies R_C = 0$.<br>• $\\sum F_y = 0 \\implies R_B + R_C = 0 \\implies R_B = 0$.<br><br>Consequently:<br>• <strong>Shear force</strong> $V(x) = 0$ throughout the entire beam (never reaches the $10\\text{ kN}$ shear limit).<br>• <strong>Bending moment</strong> $M(x) = M_0$ (pure constant hogging bending) at every section along $ABCD$.<br><br>Thus failure is governed solely by the bending moment limit:<br>$$M_0 = M_{\\max} = \\mathbf{3\\text{ kNm}}$$'
  },
  {
    id: 'ME18-Q13',
    numberLabel: 'Q13',
    year: '2019 · 18 Batch',
    unit: 'Shear Force & Bending Moment',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.13-14 · Triangular UVL Max Shear',
    kind: 'mcq',
    sharedGroupId: 'me18-q13-14',
    sharedTitle: 'Questions 13–14 · Figure Q.13-14 Beam with Triangular UVL',
    sharedContext: 'For Questions 13 – 14, refer Figure Q.13-14 showing a 9 m simply supported beam loaded with a uniformly varying triangular load increasing linearly from 0 at the left end to 5 kN/m at the right end.',
    diagram: 'me18-q13-14',
    diagramLabel: 'Figure Q.13-14 · 9 m Simply Supported Beam with Triangular UVL',
    diagramAlt: 'Simply supported 9 m beam carrying a triangular downward load increasing linearly from 0 at the left support to 5 kN/m at the right support.',
    givenData: Q13_14_GIVEN,
    text: 'The beam loaded with a uniformly varying load is shown in Figure Q.13-14. What is the absolute maximum shear force in the beam?',
    opts: ['22.5 kN', '10 kN', '5 kN', '2.5 kN', '15 kN'],
    ans: 4,
    hints: [
      'Find the resultant of the triangular load as its area: $W = \\frac{1}{2} w_0 L = \\frac{1}{2}(5)(9) = 22.5\\text{ kN}$.',
      'This resultant acts through the triangle’s centroid, at $\\frac{2}{3}L = 6\\text{ m}$ from the left support ($3\\text{ m}$ from the right support).',
      'Compute $R_L = \\frac{1}{3}W$ and $R_R = \\frac{2}{3}W$; the absolute maximum shear force equals the larger support reaction.'
    ],
    exp: 'Total triangular load:<br>$$W = \\frac{1}{2} w_0 L = \\frac{1}{2}(5)(9) = 22.5\\text{ kN}$$<br>acting at $\\frac{2}{3}L = 6\\text{ m}$ from the left support $A$.<br>Taking moments about $A$:<br>$$R_B(9) = 22.5(6) \\implies R_B = \\mathbf{15\\text{ kN}}, \\qquad R_A = 22.5 - 15 = 7.5\\text{ kN}$$<br>Since the load acts downward throughout the span, shear force decreases monotonically from $+7.5\\text{ kN}$ at $A$ to $-15\\text{ kN}$ at $B$. Hence the absolute maximum shear force is <strong>$15\\text{ kN}$</strong>.'
  },
  {
    id: 'ME18-Q14',
    numberLabel: 'Q14',
    year: '2019 · 18 Batch',
    unit: 'Shear Force & Bending Moment',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.13-14 · Triangular UVL Max Moment',
    kind: 'mcq',
    sharedGroupId: 'me18-q13-14',
    sharedTitle: 'Questions 13–14 · Figure Q.13-14 Beam with Triangular UVL',
    sharedContext: 'For Questions 13 – 14, refer Figure Q.13-14 showing a 9 m simply supported beam loaded with a uniformly varying triangular load increasing linearly from 0 at the left end to 5 kN/m at the right end.',
    diagram: 'me18-q13-14',
    diagramLabel: 'Figure Q.13-14 · 9 m Simply Supported Beam with Triangular UVL',
    diagramAlt: 'Simply supported 9 m beam carrying a triangular downward load increasing linearly from 0 at the left support to 5 kN/m at the right support.',
    givenData: Q13_14_GIVEN,
    text: 'The beam loaded with a uniformly varying load in Figure Q.13-14, what is the absolute maximum bending moment in the beam?',
    opts: ['31.47 kNm', '73.48 kNm', '25.0 kNm', '25.98 kNm', '51.96 kNm'],
    ans: 3,
    hints: [
      'Write the load intensity at distance $x$ from the left end: $w(x) = \\frac{5}{9}x$, so $V(x) = R_A - \\frac{1}{2}w(x)\\cdot x = 7.5 - \\frac{5}{18}x^2$.',
      'Set $V(x) = 0$ to find the location of maximum bending moment: $x = L/\\sqrt{3} = 3\\sqrt{3}\\text{ m}$.',
      'Substitute $x = 3\\sqrt{3}$ into $M(x) = 7.5x - \\frac{5}{54}x^3$ (or use the standard formula $M_{\\max} = \\frac{w_0 L^2}{9\\sqrt{3}}$).'
    ],
    exp: 'At distance $x$ from the left support $A$, the load intensity is $w(x) = \\frac{5}{9}x\\text{ kN/m}$. The shear force is:<br>$$V(x) = R_A - \\frac{1}{2}\\left(\\frac{5}{9}x\\right)x = 7.5 - \\frac{5}{18}x^2$$<br>Maximum bending moment occurs where $V(x) = 0$:<br>$$7.5 - \\frac{5}{18}x^2 = 0 \\implies x^2 = 27 \\implies x = 3\\sqrt{3} \\approx 5.196\\text{ m}$$<br>Integrating $V(x)$ with $M(0) = 0$ gives the sagging moment $M(x) = 7.5x - \\frac{5}{54}x^3$:<br>$$|M_{\\max}| = 7.5(3\\sqrt{3}) - \\frac{5}{54}(27 \\cdot 3\\sqrt{3}) = 22.5\\sqrt{3} - 7.5\\sqrt{3} = 15\\sqrt{3} \\approx \\mathbf{25.98\\text{ kNm}}$$<br><em>(Quick formula check: $M_{\\max} = \\dfrac{w_0 L^2}{9\\sqrt{3}} = \\dfrac{5 \\times 9^2}{9\\sqrt{3}} = 15\\sqrt{3} = 25.98\\text{ kNm}$.)</em>'
  },
  {
    id: 'ME18-Q15',
    numberLabel: 'Q15',
    year: '2019 · 18 Batch',
    unit: 'Trusses · Method of Joints',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.15 · Determinacy & Zero-Force Members',
    kind: 'mcq',
    diagram: 'me18-q15',
    diagramLabel: 'Figure Q.15 · Pin- and Roller-Supported Truss',
    diagramAlt: 'Truss with 6 joints and 9 members, pinned to a vertical wall at middle-left joint, roller-supported on horizontal ground at bottom-middle joint, and loaded downward by W at bottom-right joint.',
    givenData: [
      'Joints $j = 6$, members $m = 9$',
      'Supports: wall pin ($2$ reactions) + ground roller ($1$ reaction) $\\Rightarrow r = 3$',
      'Single downward load $W$ at bottom-right joint'
    ],
    text: 'Following statements are made with respect to the truss shown in Figure Q.15.\nStatement 1: This truss is a statically determinate truss.\nStatement 2: This truss is a statically indeterminate truss.\nStatement 3: This truss has two zero force members.\nStatement 4: This truss has four zero force members.\nWhich of the above statements are correct?',
    opts: [
      'Statements 1 and 4',
      'Statements 1 and 3',
      'Statements 2 and 3',
      'Only Statements 1 is correct',
      'Only Statements 2 is correct'
    ],
    ans: 0,
    hints: [
      'Check static determinacy using $m + r$ vs $2j$: count $j = 6$ joints, $m = 9$ members, and $r = 2 + 1 = 3$ non-concurrent support reactions.',
      'Recall the zero-force member rule: if only TWO non-collinear members meet at an unloaded, unsupported joint, BOTH members carry zero force!',
      'Inspect BOTH the top-right apex joint AND the bottom-left corner joint — neither has a support or an external load.'
    ],
    exp: '<strong>1. Static determinacy:</strong><br>Counting joints, members, and support reactions: $j = 6$, $m = 9$, and $r = 3$ (2 at the left wall pin + 1 vertical reaction at the bottom middle roller, whose line of action does not pass through the wall pin). Since $m + r = 9 + 3 = 12 = 2j$ and the truss is formed from rigid connected triangles, the truss is <strong>statically determinate</strong> (Statement 1 is correct).<br><br><strong>2. Zero-force members:</strong><br>• <strong>Top-right apex joint:</strong> meets only 2 non-collinear members (sloping top chord and right vertical) with no external load or support $\\implies$ <strong>2 zero-force members</strong>.<br>• <strong>Bottom-left corner joint:</strong> meets only 2 non-collinear members (left vertical and bottom-left horizontal) with no external load or support $\\implies$ <strong>2 more zero-force members</strong>.<br>• Solving the remaining 5 active members confirms all 5 carry nonzero forces ($\\pm 2W$, $-W$, and $\\pm\\sqrt{5}W$).<br><br>Hence the truss has <strong>four zero-force members</strong> (Statement 4 is correct), giving <strong>(A) Statements 1 and 4</strong>.'
  },
  {
    id: 'ME18-Q16',
    numberLabel: 'Q16',
    year: '2019 · 18 Batch',
    unit: 'Bending Moment Diagrams',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.16 · Visual BMD with UDL & Couple',
    kind: 'mcq',
    diagram: 'me18-q16',
    diagramLabel: 'Figure Q.16 · Overhanging Beam A–E with UDL and Point Couple',
    diagramAlt: 'Beam A-B-C-D-E of spans 1 m, 1 m, 1 m, 2 m carrying 4 kN/m UDL on AC, upward reaction RB = 6 kN at B, clockwise 8 kNm couple at D, and upward reaction RE = 2 kN at E.',
    givenData: [
      'Spans: $AB = 1\\text{ m}$, $BC = 1\\text{ m}$, $CD = 1\\text{ m}$, $DE = 2\\text{ m}$',
      'UDL on $AC$ ($2\\text{ m}$): $4\\text{ kN/m}$',
      '$R_B = 6\\text{ kN}$, $R_E = 2\\text{ kN}$',
      'Clockwise couple at $D$: $8\\text{ kNm}$',
      'Hogging positive (drawn above baseline)'
    ],
    text: 'For the loaded beam shown in Figure Q.16, which of the following diagram gives the correct bending moment diagram for this loading system? (Take hogging moments as positive)',
    opts: ['(A)', '(B)', '(C)', '(D)', 'None of the above diagrams is correct.'],
    optDiagrams: ['me18-q16-a', 'me18-q16-b', 'me18-q16-c', 'me18-q16-d', null],
    ans: 2,
    hints: [
      'On overhang $AB$ ($0 \\le x \\le 1\\text{ m}$), the downward $4\\text{ kN/m}$ UDL causes HOGGING ($+$): $M_{\\text{hog}}(x) = +2x^2$, rising parabolically to $+2\\text{ kNm}$ at $B$ (ruling out A).',
      'On $BC$ ($1 \\le x \\le 2\\text{ m}$), the UDL still acts so $M(x) = 2x^2 - 6(x - 1) = 2x^2 - 6x + 6$ is NOT flat — check its minimum at $x = 1.5\\text{ m}$ (ruling out B)!',
      'Check segment $DE$ from the right end $E$: upward reaction $R_E = 2\\text{ kN}$ creates SAGGING ($-$), reaching $-4\\text{ kNm}$ just right of $D$ (ruling out D).'
    ],
    exp: 'Evaluate the bending moment $M_{\\text{hog}}(x)$ (hogging positive, drawn above baseline) along each span:<br>• <strong>$AB$ ($0 \\le x \\le 1\\text{ m}$):</strong> $M(x) = +\\frac{1}{2}(4)x^2 = +2x^2$, rising parabolically from $0$ at $A$ to <strong>$+2\\text{ kNm}$</strong> at $B$. <em>(Eliminates A.)</em><br>• <strong>$BC$ ($1 \\le x \\le 2\\text{ m}$):</strong> $M(x) = 2x^2 - 6(x - 1) = 2x^2 - 6x + 6$. At $x = 1.5\\text{ m}$ ($dM/dx = 4x - 6 = 0$), it dips parabolically to a local minimum of $M(1.5) = \\mathbf{+1.5\\text{ kNm}}$ before returning to $M(2) = \\mathbf{+2\\text{ kNm}}$ at $C$. <em>(Eliminates B.)</em><br>• <strong>$CD$ ($2 \\le x \\le 3\\text{ m}$):</strong> Net force to the left is $8 - 6 = 2\\text{ kN}$ downward at $x = 1\\text{ m}$, so $M(x) = +2(x - 1)$ rises linearly from $+2\\text{ kNm}$ at $C$ to <strong>$+4\\text{ kNm}$</strong> at $D^-$.<br>• <strong>Jump at $D$ &amp; span $DE$ ($3 \\le x \\le 5\\text{ m}$):</strong> The clockwise $8\\text{ kNm}$ couple drops $M_{\\text{hog}}$ from $+4\\text{ kNm}$ to $4 - 8 = \\mathbf{-4\\text{ kNm}}$ at $D^+$; working from right end $E$, $M(x) = -R_E(5 - x) = -2(5 - x)$ returns linearly from $-4\\text{ kNm}$ to $0$ at $E$. <em>(Eliminates D.)</em><br><br>Only <strong>Diagram (C)</strong> matches every segment accurately.'
  },
  {
    id: 'ME18-Q17',
    numberLabel: 'Q17',
    year: '2019 · 18 Batch',
    unit: 'Trusses · Method of Sections',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.17-19 · Force in Top Chord CD',
    kind: 'mcq',
    sharedGroupId: 'me18-q17-19',
    sharedTitle: 'Questions 17–19 · Figure Q.17-19 Bridge Truss',
    sharedContext: '(Hint: Use the method of sections) A bridge truss is supported at J and F and loaded with four point loads as shown in Figure Q.17-19. It is necessary to find the forces in truss members CD, CG and HI. (Take tension as positive)',
    diagram: 'me18-q17-19',
    diagramLabel: 'Figure Q.17-19 · Four-Bay Bridge Truss',
    diagramAlt: 'Four-bay parallel-chord bridge truss of bay width L and depth L, pinned at J and roller-supported at F, with Howe diagonals JB, IC, CG, DF and top downward loads 4W at B, 2W at C, 2W at D, and 3W at E.',
    givenData: Q17_19_GIVEN,
    text: 'What is the force in member CD in the truss shown in Figure Q.17-19?',
    opts: ['$-5W$', '$1.5W$', '$-1.5W$', '$3.5W$', '$-3.5W$'],
    ans: 4,
    hints: [
      'First compute the support reactions by taking moments about pin $J$: $R_F(4L) = 4W(L) + 2W(2L) + 2W(3L) + 3W(4L) = 26WL$.',
      'Make a vertical section cut through Bay 3 slicing members $CD$, $CG$, and $GH$, and isolate the right-hand free body.',
      'Take moments about joint $G$ (which eliminates both $CG$ and $GH$, plus the $2W$ load at $D$) to solve directly for $F_{CD}$.'
    ],
    exp: 'Total vertical load $= 4W + 2W + 2W + 3W = 11W$. Taking moments about pin $J$:<br>$$R_F(4L) = 4W(L) + 2W(2L) + 2W(3L) + 3W(4L) = 26WL \\implies R_F = 6.5W$$<br>$$R_J = 11W - 6.5W = 4.5W$$<br>Cut vertically through Bay 3 (cutting $CD$, $CG$, $GH$) and take the <strong>right-hand free body</strong> (assuming tensile forces pull left away from the cut). Summing moments about joint $G$ (counter-clockwise positive):<br>$$\\sum M_G = 0: \\quad F_{CD}(L) + R_F(L) - 3W(L) = 0 \\implies F_{CD} = 3W - 6.5W = \\mathbf{-3.5W}\\text{ (compression)}$$'
  },
  {
    id: 'ME18-Q18',
    numberLabel: 'Q18',
    year: '2019 · 18 Batch',
    unit: 'Trusses · Method of Sections',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.17-19 · Force in Diagonal CG',
    kind: 'mcq',
    sharedGroupId: 'me18-q17-19',
    sharedTitle: 'Questions 17–19 · Figure Q.17-19 Bridge Truss',
    sharedContext: '(Hint: Use the method of sections) A bridge truss is supported at J and F and loaded with four point loads as shown in Figure Q.17-19. It is necessary to find the forces in truss members CD, CG and HI. (Take tension as positive)',
    diagram: 'me18-q17-19',
    diagramLabel: 'Figure Q.17-19 · Four-Bay Bridge Truss',
    diagramAlt: 'Four-bay parallel-chord bridge truss of bay width L and depth L, pinned at J and roller-supported at F, with Howe diagonals JB, IC, CG, DF and top downward loads 4W at B, 2W at C, 2W at D, and 3W at E.',
    givenData: Q17_19_GIVEN,
    text: 'What is the force in member CG of the truss shown in Figure Q.17-19?',
    opts: ['$2\\sqrt{2}\\,W$', '$3W/\\sqrt{2}$', '$-2\\sqrt{2}\\,W$', '$-3W/\\sqrt{2}$', '$3\\sqrt{2}\\,W$'],
    ans: 3,
    hints: [
      'Reuse the vertical section cut through Bay 3 ($CD$, $CG$, $GH$) and its right-hand free body ($R_F = 6.5W$ up; loads $2W$ at $D$ and $3W$ at $E$ down).',
      'Since $CD$ and $GH$ are purely horizontal, vertical equilibrium ($\\sum F_y = 0$) isolates diagonal $CG$ directly!',
      'Watch the slope of $CG$: on the right-hand free body, tensile $F_{CG}$ pulls UP-LEFT at $45^\\circ$, giving $+F_{CG}\\sin 45^\\circ + 6.5W - 2W - 3W = 0$.'
    ],
    exp: 'Using the right-hand free body of the Bay 3 cut ($CD$, $CG$, $GH$), diagonal $CG$ slopes up-left at $45^\\circ$ from $G$ toward $C$. Assuming $F_{CG}$ is tensile (pulling up-left), vertical equilibrium gives:<br>$$\\sum F_y = 0: \\quad F_{CG}\\sin 45^\\circ + R_F - 2W - 3W = 0$$<br>$$\\frac{F_{CG}}{\\sqrt{2}} + 6.5W - 5W = 0 \\implies \\frac{F_{CG}}{\\sqrt{2}} = -1.5W \\implies F_{CG} = -1.5\\sqrt{2}\\,W = \\mathbf{-\\frac{3W}{\\sqrt{2}}}\\text{ (compression)}$$'
  },
  {
    id: 'ME18-Q19',
    numberLabel: 'Q19',
    year: '2019 · 18 Batch',
    unit: 'Trusses · Method of Sections',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.17-19 · Force in Bottom Chord HI',
    kind: 'mcq',
    sharedGroupId: 'me18-q17-19',
    sharedTitle: 'Questions 17–19 · Figure Q.17-19 Bridge Truss',
    sharedContext: '(Hint: Use the method of sections) A bridge truss is supported at J and F and loaded with four point loads as shown in Figure Q.17-19. It is necessary to find the forces in truss members CD, CG and HI. (Take tension as positive)',
    diagram: 'me18-q17-19',
    diagramLabel: 'Figure Q.17-19 · Four-Bay Bridge Truss',
    diagramAlt: 'Four-bay parallel-chord bridge truss of bay width L and depth L, pinned at J and roller-supported at F, with Howe diagonals JB, IC, CG, DF and top downward loads 4W at B, 2W at C, 2W at D, and 3W at E.',
    givenData: Q17_19_GIVEN,
    text: 'What is the force in member HI of the truss shown in Figure Q.17-19?',
    opts: ['$8W$', '$5W$', '$-1.5W$', 'zero', '$1.5W$'],
    ans: 1,
    hints: [
      'Cut vertically through Bay 2 slicing $BC$, $IC$, and $HI$, and isolate the left-hand free body (reaction $R_J = 4.5W$ at $J$, load $4W$ at $B$).',
      'Take moments about joint $C$ (where $BC$ and $IC$ intersect) so only $F_{HI}$ remains unknown.',
      'Alternatively, check bottom joint $H$: only vertical $CH$ meets collinear bottom chords $HI$ and $GH$, so $F_{HI} = F_{GH}$ from $\\sum F_x = 0$ on Bay 3!'
    ],
    exp: '<strong>Method 1 (Bay 2 section cut):</strong> Cut through $BC$, $IC$, and $HI$ and isolate the left-hand free body ($R_J = 4.5W$ up at $J$, $4W$ down at $B$). Taking moments about joint $C$ (counter-clockwise positive):<br>$$\\sum M_C = 0: \\quad F_{HI}(L) + 4W(L) - R_J(2L) = 0 \\implies F_{HI} = 2(4.5W) - 4W = \\mathbf{+5W}\\text{ (tension)}$$<br><br><strong>Method 2 (Cross-check via joint $H$ &amp; Bay 3):</strong> At bottom joint $H$, vertical $CH$ has no horizontal component, so $F_{HI} = F_{GH}$. From $\\sum F_x = 0$ on the Bay 3 right-hand free body: $F_{GH} = -F_{CD} - F_{CG}\\cos 45^\\circ = -(-3.5W) - (-1.5W) = \\mathbf{+5W}$.'
  },
  {
    id: 'ME18-Q20',
    numberLabel: 'Q20',
    year: '2019 · 18 Batch',
    unit: 'Trusses · Method of Joints',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.20 · Collinear Members at Joint B',
    kind: 'mcq',
    diagram: 'me18-q20',
    diagramLabel: 'Figure Q.20 · Three Truss Members Meeting at Joint B',
    diagramAlt: 'Truss joint B with collinear inclined members AB and BC at 30 degrees to the vertical, vertical member BD going downward, and vertical downward load W applied at B.',
    givenData: [
      'Members $AB$ and $BC$ are collinear at $30^\\circ$ to vertical',
      'Member $BD$ and external load $W$ are both vertical'
    ],
    text: 'Figure Q.20 shows three members of a truss meeting at a joint. Which of the following statements is always correct?',
    opts: [
      'Force in BD is equal to a compressive force of $W$.',
      'Force in BC is equal to zero.',
      'Force in BC is always a tensile force.',
      'Force in AB is equal to a compressive force of $\\sqrt{3}W/2$.',
      'The member forces cannot be found as there are three unknown forces at the joint'
    ],
    ans: 0,
    hints: [
      'Notice that members $AB$ and $BC$ lie along the EXACT same straight line passing through joint $B$!',
      'Choose an equilibrium axis PERPENDICULAR to the collinear line $ABC$ so that both $F_{AB}$ and $F_{BC}$ drop out completely.',
      'Along that perpendicular axis, only $W$ and $F_{BD}$ have components (both multiplied by $\\sin 30^\\circ$).'
    ],
    exp: 'Resolve forces at joint $B$ <strong>perpendicular to the collinear line $A\\text{–}B\\text{–}C$</strong>. Because $F_{AB}$ and $F_{BC}$ act strictly along line $ABC$, neither contributes to the perpendicular direction. Assuming $F_{BD}$ tensile (pulling downward away from $B$ along with load $W$):<br>$$\\sum F_{\\perp ABC} = 0: \\quad (W + F_{BD})\\sin 30^\\circ = 0 \\implies F_{BD} = -W$$<br>Thus <strong>the force in $BD$ is always a compressive force of magnitude $W$</strong> (pushing upward on joint $B$ to directly support $W$), and resolving along $ABC$ yields $F_{BC} = F_{AB}$ (which cannot be determined uniquely from joint $B$ alone). Hence <strong>(A)</strong> is always correct.'
  },

  // ===========================================================================
  // SECTION B — DYNAMICS (Q21–Q23, Structured)
  // ===========================================================================
  {
    id: 'ME18-Q21',
    numberLabel: 'Q21',
    year: '2019 · 18 Batch',
    unit: 'Planar Mechanisms & Kinematics',
    section: 'Section B · Dynamics (Structured)',
    layoutTag: 'Structured · Gruebler Mobility & Actuator IC (18 Marks)',
    kind: 'structured',
    marks: '18 Marks',
    diagram: 'me18-q21a',
    diagramLabel: 'Figure Q21-(a) · Gear-Driven Toggle Mechanism',
    diagramAlt: 'Toggle mechanism with fixed frame 1, pinion wheel 2 meshing with gear wheel and rigid arm 3, pivoted links 4, 5, and 6 meeting at a common pin, and sliding element 7 in fixed horizontal guide 1.',
    extraDiagrams: [
      {
        id: 'me18-q21b',
        label: 'Figure Q21-(b) · Rotating Crank-Cylinder Actuator',
        alt: 'Crank OA of length 100 mm rotating clockwise at 4 rad/s about fixed pivot O with rigidly attached perpendicular cylinder and piston rod AB sliding outwards at 0.1 m/s; OB is vertical, angle AOB is 60 degrees, and AB makes 30 degrees with vertical.'
      }
    ],
    givenData: [
      'Part (a): $N = 7$ elements (1-Frame, 2-Pinion, 3-Gear+Arm, 4,5,6-Links, 7-Slider)',
      'Part (b): $OA = 100\\text{ mm}$, $\\omega = 4\\text{ rad/s}$ CW',
      'Sliding speed $v_{\\text{rel}} = 0.1\\text{ m/s}$ outwards',
      '$OB$ vertical, $\\angle AOB = 60^\\circ$, $\\angle OBA = 30^\\circ$ ($\\Rightarrow \\angle OAB = 90^\\circ$)'
    ],
    text: '',
    subParts: [
      {
        label: '(a)',
        marks: '06 Marks',
        diagram: 'me18-q21a',
        diagramLabel: 'Figure Q21-(a) · Toggle Mechanism',
        diagramAlt: 'Toggle mechanism with numbered links 1 through 7.',
        text: "Figure Q21-(a) shows a toggle mechanism in which a pinion wheel drives a gear wheel. An arm is rigidly fitted to the gear wheel as shown. Identify the types of kinematic pairs and use Gruebler's equation to assess, based on the overall number of degrees of freedom, the mobility of the system as a kinematic link mechanism. Clearly write the kinematic pairs stating if they are lower (primary) or higher pairs. Choose the appropriate kinematic elements with labels 1-Fixed members, 2-Pinion gear, 3- Gear wheel with the arm, and 4, 5, and 6 -pivoted links as shown, 7- sliding element."
      },
      {
        label: '(b)',
        marks: '12 Marks',
        diagram: 'me18-q21b',
        diagramLabel: 'Figure Q21-(b) · Crank-Cylinder Actuator',
        diagramAlt: 'Actuator piston rod AB sliding in cylinder rigidly attached to crank OA rotating clockwise at 4 rad/s about O.',
        givenData: ['$OA = 100\\text{ mm} = 0.1\\text{ m}$', '$\\omega = 4\\text{ rad/s}$ CW', '$v_{\\text{rel}} = 0.1\\text{ m/s}$ outwards', '$OB$ vertical, $\\angle OBA = 30^\\circ$'],
        text: 'Piston rod AB of an actuator is sliding in a cylinder as shown in Figure Q21-(b). The cylinder is rigidly fitted to crank OA. The crank-cylinder unit rotates at a uniform speed of 4 rad/s clockwise about fixed axis O as shown. The piston rod slides at a uniform speed of 0.1 m/s outwards, relative to the cylinder. At the instant shown, OB is vertical and AB makes an angle of $30^\\circ$ with the vertical. OA is 100 mm.',
        children: [
          {
            label: '(i)',
            marks: '08 Marks',
            text: 'Find the location of the instantaneous centre of rotation of piston rod AB.\nHint: Need to determine the absolute velocities of A and B.'
          },
          {
            label: '(ii)',
            marks: '04 Marks',
            text: 'Using the location of the instantaneous centre of rotation obtained in part-(i) above, determine the angular velocity of piston rod AB.'
          }
        ]
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), remember that the ternary (compound) pin joint where links 4, 5, and 6 meet counts as $3 - 1 = 2$ lower revolute pairs, giving $L = 8$ lower pairs and $H = 1$ higher pair (gear mesh 2–3).',
      'In (b)(i), notice $\\triangle OAB$ is a $30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$ right triangle ($\\angle OAB = 90^\\circ$), so $OB = 0.2\\text{ m}$ and $AB = 0.1\\sqrt{3}\\text{ m}$; find $\\mathbf{v}_A = \\mathbf{v}_{A\'} + \\mathbf{v}_{A/A\'}$ and $\\mathbf{v}_B = \\mathbf{v}_{B\'} + \\mathbf{v}_{B/B\'}$.',
      'In (b)(i)–(ii), draw perpendiculars to $\\mathbf{v}_A$ (along line $AO$ extended!) and $\\mathbf{v}_B$ (inclined $5.82^\\circ$ clockwise from vertical $BO$) to intersect at $I_{AB}$, then compute $\\omega_{AB} = v_A / AI_{AB}$.'
    ],
    exp: '<strong>Part (a) — Kinematic Pairs &amp; Gruebler’s Equation [06 Marks]:</strong><br>Number of kinematic elements (links): $N = 7$ (1-Fixed frame/guides, 2-Pinion gear, 3-Gear wheel + rigid arm, 4, 5, 6-Pivoted links, 7-Sliding element).<br>• <strong>Lower (primary) pairs ($L = 8$):</strong><br>&nbsp;&nbsp;(1, 2) turning/revolute (pinion on frame);<br>&nbsp;&nbsp;(1, 3) turning/revolute (gear wheel on frame);<br>&nbsp;&nbsp;(3, 4) turning/revolute (arm to link 4);<br>&nbsp;&nbsp;(4, 5) and (4, 6) — <strong>two</strong> turning/revolute pairs at the ternary pin connecting links 4, 5, and 6 (equivalently (4, 5) and (5, 6));<br>&nbsp;&nbsp;(1, 5) turning/revolute (link 5 on frame);<br>&nbsp;&nbsp;(6, 7) turning/revolute (link 6 to slider 7);<br>&nbsp;&nbsp;(1, 7) sliding/prismatic (slider 7 in fixed horizontal guide 1).<br>• <strong>Higher (secondary) pairs ($H = 1$):</strong><br>&nbsp;&nbsp;(2, 3) gear-tooth meshing line contact between pinion wheel 2 and gear wheel 3.<br>• <strong>Gruebler’s mobility equation:</strong><br>$$F = 3(N - 1) - 2L - H = 3(7 - 1) - 2(8) - 1 = 18 - 16 - 1 = \\mathbf{1}$$<br>• <strong>Assessment:</strong> Since $F = 1$, the system has <strong>1 degree of freedom</strong> and forms a fully constrained kinematic mechanism: a single rotational input at pinion wheel 2 uniquely drives the motion of every link and slider 7.<br><br><strong>Part (b)(i) — Instantaneous Centre $I_{AB}$ of Piston Rod AB [08 Marks]:</strong><br><strong>1. Geometry of $\\triangle OAB$:</strong> Since $\\angle AOB = 60^\\circ$ and $\\angle OBA = 30^\\circ$, $\\angle OAB = 180^\\circ - 60^\\circ - 30^\\circ = 90^\\circ$ (cylinder is perpendicular to crank $OA = 0.1\\text{ m}$):<br>$$OB = \\frac{OA}{\\cos 60^\\circ} = \\frac{0.1}{0.5} = 0.20\\text{ m}, \\qquad AB = OB\\sin 60^\\circ = 0.1\\sqrt{3} \\approx 0.1732\\text{ m}$$<br><strong>2. Absolute velocity of $A$ (on piston rod):</strong> Let $A\'$ be the coincident point on the cylinder.<br>• $v_{A\'} = \\omega \\cdot OA = 4 \\times 0.1 = 0.4\\text{ m/s}$, perpendicular to $OA$ (directed outward along $AB$, at $60^\\circ$ above horizontal).<br>• $v_{A/A\'} = 0.1\\text{ m/s}$ (also directed outward along $AB$, at $60^\\circ$ above horizontal).<br>• Since both vectors are collinear in the same direction:<br>$$v_A = 0.4 + 0.1 = \\mathbf{0.50\\text{ m/s}}\\quad (\\text{outward along }AB,\\; 60^\\circ\\text{ above horizontal})$$<br><strong>3. Absolute velocity of $B$ (on piston rod):</strong> Let $B\'$ be the imaginary point rigidly attached to the crank–cylinder body instantaneously coinciding with $B$.<br>• $v_{B\'} = \\omega \\cdot OB = 4 \\times 0.2 = 0.8\\text{ m/s}$ (horizontally to the right, since $OB$ is vertical and $\\omega$ is clockwise).<br>• $v_{B/B\'} = 0.1\\text{ m/s}$ outward along $AB$ ($60^\\circ$ above horizontal, i.e., $30^\\circ$ east of vertical).<br>• Resolving $\\mathbf{v}_B = \\mathbf{v}_{B\'} + \\mathbf{v}_{B/B\'}$ into horizontal ($x$) and vertical ($y$) components:<br>$$v_{Bx} = 0.8 + 0.1\\cos 60^\\circ = 0.85\\text{ m/s}, \\qquad v_{By} = 0.1\\sin 60^\\circ = 0.05\\sqrt{3} \\approx 0.08660\\text{ m/s}$$<br>$$v_B = \\sqrt{0.85^2 + (0.05\\sqrt{3})^2} = \\sqrt{0.73} \\approx \\mathbf{0.8544\\text{ m/s}}, \\qquad \\alpha = \\arctan\\!\\left(\\frac{0.05\\sqrt{3}}{0.85}\\right) \\approx \\mathbf{5.82^\\circ}\\text{ above horizontal}$$<br><strong>4. Locating $I_{AB}$:</strong><br>• The perpendicular to $\\mathbf{v}_A$ through $A$ lies directly along line <strong>$AO$ extended</strong>.<br>• The perpendicular to $\\mathbf{v}_B$ through $B$ slopes down-right at $\\alpha = 5.82^\\circ$ to the vertical $BO$, making angle $\\angle ABI_{AB} = 30^\\circ + 5.82^\\circ = 35.82^\\circ$ with rod $AB$.<br>• In right triangle $\\triangle ABI_{AB}$ (right angle at $A$):<br>$$AI_{AB} = AB\\tan(35.817^\\circ) = 0.1\\sqrt{3} \\times \\frac{1.25}{\\sqrt{3}} = \\mathbf{0.125\\text{ m}}$$<br>$$BI_{AB} = \\frac{AB}{\\cos(35.817^\\circ)} = \\mathbf{0.2136\\text{ m}}$$<br>Thus $I_{AB}$ lies on line $AO$ extended at <strong>$0.125\\text{ m}$ ($125\\text{ mm}$) from $A$</strong>, i.e., <strong>$0.025\\text{ m}$ ($25\\text{ mm}$) beyond fixed pivot $O$</strong> (and $0.2136\\text{ m}$ from $B$).<br><br><strong>Part (b)(ii) — Angular Velocity of Piston Rod AB [04 Marks]:</strong><br>$$\\omega_{AB} = \\frac{v_A}{AI_{AB}} = \\frac{0.50}{0.125} = \\mathbf{4.0\\text{ rad/s}\\text{ (clockwise)}}$$<br><em>(Cross-check: $\\omega_{AB} = v_B / BI_{AB} = 0.8544 / 0.2136 = 4.0\\text{ rad/s}$ CW, confirming physically that a rod sliding inside a straight cylinder shares the cylinder’s exact angular velocity.)</em>'
  },
  {
    id: 'ME18-Q22',
    numberLabel: 'Q22',
    year: '2019 · 18 Batch',
    unit: 'Coriolis Acceleration',
    section: 'Section B · Dynamics (Structured)',
    layoutTag: 'Structured · Slotted Lever, Coriolis & Kinetics (18 Marks)',
    kind: 'structured',
    marks: '18 Marks',
    diagram: 'me18-q22',
    diagramLabel: 'Figure Q22 · Slotted Lever OA Driving 20 kg Slider',
    diagramAlt: 'Slotted lever OA inclined at 45 degrees up-left from fixed pivot O rotating clockwise at 2 rad/s, driving a 20 kg slider inside a horizontal guide against a 2 kN leftward force P with OQ = 2 m.',
    givenData: [
      'Slider mass $m = 20\\text{ kg}$ (vertical plane, frictionless)',
      '$\\omega_{OA} = \\dot{\\theta} = 2\\text{ rad/s}$ (clockwise, uniform $\\Rightarrow \\ddot{\\theta} = 0$)',
      '$\\theta = 45^\\circ$ (up-left from $O$), $r = OQ = 2\\text{ m}$',
      'Opposing horizontal force $P = 2\\text{ kN}$ (leftward)'
    ],
    text: "Figure Q22 shows a 2D link mechanism used to move a slider of 20 kg along a horizontal fixed guide. The slider carries pin Q rigidly fitted on it. Slotted lever OA is rotating clockwise at a uniform speed of 2 rad/s. Pin Q is engaged in the slot of lever OA as shown. At the instant shown, the slotted lever makes an angle of $45^\\circ$ with the horizontal and the distance OQ is 2 m.\nYou may assume the following expressions, with usual notation, for the radial and transverse components of velocity and acceleration of a particle in plane-polar coordinates: $v_r = \\dot{r},\\; v_\\theta = (\\dot{\\theta} \\times r),\\; a_r = (\\ddot{r} + \\dot{\\theta} \\times (\\dot{\\theta} \\times r)),\\; a_\\theta = ((\\ddot{\\theta} \\times r) + (2\\dot{\\theta} \\times \\dot{r}))$.",
    subParts: [
      {
        label: '(a)',
        marks: '04 Marks',
        text: "Sketch the velocity diagram for the instant shown and determine the velocity of the slider and the velocity of sliding between pin Q and the slotted lever. Take the point on the slotted lever as $Q'$ coinciding with point Q on the pin."
      },
      {
        label: '(b)',
        marks: '10 Marks',
        text: 'Sketch the acceleration diagram for the instant shown and determine the acceleration of the slider and the acceleration of sliding between pin Q and the slotted lever. State whether the slider is accelerating or decelerating at this instant.'
      },
      {
        label: '(c)',
        marks: '04 Marks',
        givenData: ['Opposing force $P = 2\\text{ kN}$', 'Slider mass $m = 20\\text{ kg}$', 'Vertical plane ($g = 9.81\\text{ m/s}^2$), neglect friction'],
        text: 'At the instant shown, if a horizontal force P of 2 kN is acting on the slider in the opposite direction to its motion, determine the reaction force on pin Q exerted by the slotted lever. What is the normal reaction on the slider exerted by the wall of the horizontal guide? Assume that the entire mechanism lies on a vertical plane. Neglect sliding friction.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), compute $v_{Q\'} = \\omega \\cdot OQ = 2(2) = 4\\text{ m/s}$ perpendicular to $OA$ (up-right at $45^\\circ$). Close the right-angled velocity triangle with horizontal $\\mathbf{v}_Q$ (right) and $\\mathbf{v}_{Q/Q\'}$ along $OA$ (down-right toward $O$).',
      'In (b), combine $a_{Q\'}^n = \\omega^2 r = 8\\text{ m/s}^2$ (down-right toward $O$), $a_{Q\'}^t = 0$, Coriolis $a_c = 2\\omega |v_{Q/Q\'}| = 16\\text{ m/s}^2$ (rotate inward $\\mathbf{v}_{Q/Q\'}$ by $90^\\circ$ CW $\\Rightarrow$ down-left), and sliding acceleration $\\ddot{r}$ along $OA$ to close onto the horizontal line.',
      'In (c), the frictionless slot pushes pin $Q$ normal to $OA$ (up-right at $45^\\circ$): apply $\\sum F_x = m a_x$ (noting $a_x = -22.63\\text{ m/s}^2$) and $\\sum F_y = 0$ INCLUDING gravity $mg = 20(9.81) = 196.2\\text{ N}$ since the mechanism lies in a vertical plane!'
    ],
    exp: '<strong>Part (a) — Velocity Diagram &amp; Velocities [04 Marks]:</strong><br>Lever $OA$ leans up-left ($135^\\circ$ from $+x$) and rotates clockwise at $\\omega = 2\\text{ rad/s}$. From $\\mathbf{v}_Q = \\mathbf{v}_{Q\'} + \\mathbf{v}_{Q/Q\'}$:<br>• Coincident point $Q\'$ on lever: $v_{Q\'} = \\omega \\cdot OQ = 2 \\times 2 = 4.0\\text{ m/s}$, perpendicular to $OA$, directed <strong>up-right at $45^\\circ$</strong>.<br>• Slider $Q$ moves horizontally; relative sliding velocity $\\mathbf{v}_{Q/Q\'}$ acts along slot $OA$ ($135^\\circ / 315^\\circ$).<br>• Since $\\mathbf{v}_{Q\'} \\perp \\mathbf{v}_{Q/Q\'}$, the velocity diagram $\\triangle o q\' q$ is a $45^\\circ\\text{–}45^\\circ\\text{–}90^\\circ$ right triangle with horizontal hypotenuse $oq$ pointing <strong>right</strong>:<br>$$v_{\\text{slider}} = v_Q = \\frac{v_{Q\'}}{\\cos 45^\\circ} = 4\\sqrt{2} \\approx \\mathbf{5.657\\text{ m/s}\\text{ (to the right)}}$$<br>$$v_{\\text{sliding}} = |v_{Q/Q\'}| = 4\\tan 45^\\circ = \\mathbf{4.0\\text{ m/s}}\\quad (\\dot{r} = -4.0\\text{ m/s},\\;\\text{pin slides radially inward toward }O)$$<br><br><strong>Part (b) — Acceleration Diagram, Slider &amp; Sliding Accelerations [10 Marks]:</strong><br>Using $\\mathbf{a}_Q = \\mathbf{a}_{Q\'}^n + \\mathbf{a}_{Q\'}^t + \\mathbf{a}_c + \\mathbf{a}_{Q/Q\'}^r$:<br>1. <strong>Centripetal acceleration of $Q\'$:</strong> $a_{Q\'}^n = \\omega^2 r = 2^2(2) = 8.0\\text{ m/s}^2$, directed radially inward from $Q$ toward $O$ (<strong>down-right at $-45^\\circ$</strong>).<br>2. <strong>Tangential acceleration of $Q\'$:</strong> $a_{Q\'}^t = \\ddot{\\theta}\\,r = 0$ (uniform angular speed).<br>3. <strong>Coriolis component:</strong> $a_c = 2\\omega |\\dot{r}| = 2(2)(4) = \\mathbf{16.0\\text{ m/s}^2}$. Rotating $\\mathbf{v}_{Q/Q\'}$ (down-right toward $O$) by $90^\\circ$ in the clockwise sense of $\\boldsymbol{\\omega}$ directs $\\mathbf{a}_c$ <strong>down-left at $225^\\circ$</strong> (perpendicular to $OA$).<br>4. <strong>Radial sliding acceleration $\\mathbf{a}_{Q/Q\'}^r = \\ddot{r}\\,\\hat{e}_r$:</strong> parallel to slot $OA$ ($135^\\circ$).<br><br>Closing the polygon onto the horizontal slider line ($a_{Qy} = 0$):<br>• Vertical projection: $-8\\sin 45^\\circ - 16\\sin 45^\\circ + \\ddot{r}\\sin 45^\\circ = 0 \\implies \\ddot{r} = 8 + 16 = \\mathbf{+24.0\\text{ m/s}^2}$ (directed <strong>outward along $OA$ toward $A$</strong>).<br>• Horizontal projection:<br>$$a_Q = +8\\cos 45^\\circ - 16\\cos 45^\\circ - 24\\cos 45^\\circ = -32\\cos 45^\\circ = -16\\sqrt{2} \\approx \\mathbf{-22.63\\text{ m/s}^2}\\quad (\\mathbf{22.63\\text{ m/s}^2\\text{ to the left}})$$<br>• <strong>Acceleration state:</strong> Because $\\mathbf{v}_Q$ is to the <strong>right</strong> ($+5.657\\text{ m/s}$) while $\\mathbf{a}_Q$ is to the <strong>left</strong> ($-22.63\\text{ m/s}^2$), the slider is <strong>decelerating</strong>.<br>• <strong>Acceleration of sliding:</strong> Along the slot axis, the radial sliding acceleration is $\\mathbf{a_{Q/Q\'}^r = \\ddot{r} = 24.0\\text{ m/s}^2}$ (outward toward $A$, decelerating the inward sliding). <em>(Note: The resultant relative acceleration vector $q\'_1 q_1$ combining radial sliding and Coriolis components has magnitude $\\sqrt{\\ddot{r}^2 + a_c^2} = \\sqrt{24^2 + 16^2} = \\mathbf{28.84\\text{ m/s}^2}$, which is the figure reported in the student Answer PDF.)</em><br><br><strong>Part (c) — Kinetics of the 20 kg Slider in a Vertical Plane [04 Marks]:</strong><br>Opposing horizontal force $P = 2000\\text{ N}$ acts to the <strong>left</strong>. With friction neglected, the slot exerts normal reaction force $F$ on pin $Q$ perpendicular to slot $OA$ (directed <strong>up-right at $45^\\circ$</strong> above $+x$).<br>• <strong>Horizontal equation of motion ($\\sum F_x = m a_x$, right positive):</strong><br>$$F\\cos 45^\\circ - 2000 = 20(-16\\sqrt{2}) = -452.55\\text{ N}$$<br>$$F\\frac{\\sqrt{2}}{2} = 1547.45\\text{ N} \\implies F = 1547.45\\sqrt{2} = \\mathbf{2188.43\\text{ N}}\\quad (\\text{up-right at }45^\\circ\\text{ to horizontal})$$<br>• <strong>Vertical equilibrium in a vertical plane ($\\sum F_y = 0$, upward positive, including slider weight $W = mg = 20 \\times 9.81 = 196.2\\text{ N}$):</strong><br>$$R_N + F\\sin 45^\\circ - mg = 0 \\implies R_N = 196.2 - 1547.45 = \\mathbf{-1351.25\\text{ N}}$$<br>Hence the normal reaction exerted by the guide wall on the slider is <strong>$1351.25\\text{ N}$ vertically downward</strong> (exerted by the <strong>upper wall</strong> of the horizontal guide).<br><em>(Answer PDF Discrepancy Note: The handwritten Answer PDF omitted the slider weight $mg = 196.2\\text{ N}$ despite the explicit statement "Assume that the entire mechanism lies on a vertical plane", obtaining $1547.45\\text{ N}$ downward instead of $1351.25\\text{ N}$ downward.)</em>'
  },
  {
    id: 'ME18-Q23',
    numberLabel: 'Q23',
    year: '2019 · 18 Batch',
    unit: 'Damped & Forced Vibrations',
    section: 'Section B · Dynamics (Structured)',
    layoutTag: 'Structured · SDOF Car Suspension & MR Dampers (14 Marks)',
    kind: 'structured',
    marks: '14 Marks',
    givenData: [
      'Car body mass $m_b = 1500\\text{ kg}$',
      'Static deflection $\\delta_{\\text{st}} = 8\\text{ cm} = 0.08\\text{ m}$',
      'Driver mass $m_d = 70\\text{ kg}$ (critically damped with driver)',
      '3 extra passengers: $3 \\times 70 = 210\\text{ kg}$',
      '$g = 9.81\\text{ m/s}^2$'
    ],
    text: '',
    subParts: [
      {
        label: '(a)',
        marks: '03 Marks',
        text: 'State two types of dampers used in systems subjected to mechanical vibrations. Describe briefly the importance to reach critical damping condition in certain engineering designs.'
      },
      {
        label: '(b)',
        marks: '11 Marks',
        text: 'A sports car has a body of mass 1500 kg and it gives a static deflection of 8 cm when mounted on suspension springs. The car is designed to reach critical damping condition with a driver of 70 kg. Assume that the car can be modelled as a single degree of freedom system for its vertical oscillations.',
        children: [
          {
            label: '(i)',
            marks: '02 Marks',
            text: 'Find the total stiffness of the suspension springs.'
          },
          {
            label: '(ii)',
            marks: '04 Marks',
            text: 'Determine the equivalent damping coefficient of the suspensions units.'
          },
          {
            label: '(iii)',
            marks: '03 Marks',
            text: 'In addition to the driver, if three passengers of weight 70 kg each are now in the car, comment on the new damping condition estimating the value of new damping ratio.'
          },
          {
            label: '(iv)',
            marks: '02 Marks',
            text: 'Calculate the percentage change needed for the damping constant in order to reach critical damping condition under the new load described in part-(iii) above. Assume that magneto rheological fluids are used in dampers.'
          }
        ]
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'For (a), name two standard engineering damper types (e.g., viscous/hydraulic dampers, Coulomb/dry-friction dampers, magneto-rheological dampers, or eddy-current/hysteretic dampers) and recall critical damping gives fastest return without overshoot.',
      'For (b)(i)–(ii), compute $k = m_b g / \\delta_{\\text{st}}$ using $m_b = 1500\\text{ kg}$, then use $m_1 = 1500 + 70 = 1570\\text{ kg}$ in $c = 2\\sqrt{k m_1}$.',
      'For (b)(iii)–(iv), with 3 passengers $m_2 = 1570 + 210 = 1780\\text{ kg}$: $\\zeta_2 = \\sqrt{m_1 / m_2} < 1$ (underdamped), and required percentage increase is $(\\sqrt{m_2 / m_1} - 1) \\times 100\\%$.'
    ],
    exp: '<strong>Part (a) — Types of Dampers &amp; Importance of Critical Damping [03 Marks]:</strong><br>• <strong>Two types of dampers</strong> (any two):<br>&nbsp;&nbsp;1. <strong>Viscous (hydraulic / fluid) dampers</strong> (including magneto-rheological fluid shock absorbers), where damping force is proportional to velocity.<br>&nbsp;&nbsp;2. <strong>Dry-friction (Coulomb) dampers</strong> (or structural/hysteretic metallic dampers, pneumatic dampers, or eddy-current electromagnetic dampers).<br>• <strong>Importance of critical damping ($\\zeta = 1$):</strong> A critically damped system returns to its equilibrium position in the <strong>shortest possible time without overshooting or oscillating</strong>. This is essential in automotive suspensions (maintaining tire road contact and ride stability without bouncing), measuring instruments such as analog meters and balances (fast steady pointer reading), gun recoil buffers, and automatic door closers.<br><br><strong>Part (b)(i) — Total Suspension Spring Stiffness [02 Marks]:</strong><br>Using car body mass $m_b = 1500\\text{ kg}$ and static deflection $\\delta_{\\text{st}} = 8\\text{ cm} = 0.08\\text{ m}$:<br>$$k = \\frac{m_b g}{\\delta_{\\text{st}}} = \\frac{1500 \\times 9.81}{0.08} = \\mathbf{183{,}937.5\\text{ N/m} \\approx 1.839 \\times 10^5\\text{ N/m}}$$<br><br><strong>Part (b)(ii) — Equivalent Damping Coefficient [04 Marks]:</strong><br>Critically damped ($\\zeta = 1$) with car body plus driver: $m_1 = 1500 + 70 = 1570\\text{ kg}$.<br>$$c = c_{c1} = 2\\sqrt{k m_1} = 2\\sqrt{183{,}937.5 \\times 1570} = \\mathbf{33{,}987\\text{ N}\\cdot\\text{s/m}\\;(\\approx 3.399 \\times 10^4\\text{ N}\\cdot\\text{s/m})}$$<br><em>(Note: Substituting rounded $k = 1.839 \\times 10^5\\text{ N/m}$ gives $3.3984 \\times 10^4\\text{ N}\\cdot\\text{s/m}$, as written in the Answer PDF.)</em><br><br><strong>Part (b)(iii) — New Damping Condition &amp; Ratio with 3 Passengers [03 Marks]:</strong><br>New total sprung mass: $m_2 = 1500 + 70 + 3(70) = 1780\\text{ kg}$.<br>New critical damping constant: $c_{c2} = 2\\sqrt{k m_2} = 2\\sqrt{183{,}937.5 \\times 1780} = 36{,}189\\text{ N}\\cdot\\text{s/m}$.<br>New damping ratio:<br>$$\\zeta_2 = \\frac{c}{c_{c2}} = \\sqrt{\\frac{m_1}{m_2}} = \\sqrt{\\frac{1570}{1780}} \\approx \\mathbf{0.9392}$$<br><strong>Comment:</strong> Since $\\zeta_2 = 0.9392 < 1$, the suspension becomes <strong>underdamped</strong> — after road disturbances, the car body will oscillate with gradually decaying amplitude before settling.<br><br><strong>Part (b)(iv) — Percentage Change Needed in Damping Constant [02 Marks]:</strong><br>To restore critical damping ($c_{\\text{new}} = c_{c2}$) by adjusting the magnetic field in the magneto-rheological dampers:<br>$$\\text{Percentage increase} = \\frac{c_{c2} - c_{c1}}{c_{c1}} \\times 100\\% = \\left(\\sqrt{\\frac{1780}{1570}} - 1\\right) \\times 100\\% = (1.06478 - 1) \\times 100\\% = \\mathbf{+6.48\\%}$$'
  }
];
