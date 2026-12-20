import type { PlaygroundQuestion } from '../types';

const Q1_3_GIVEN = [
  'Simply supported beam $AB$, total span $= 8\\text{ m}$ ($4\\text{ m} + 4\\text{ m}$)',
  'UDL over left $4\\text{ m}$: $w = 4\\text{ kN/m}$',
  'Total load: $W = 4 \\times 4 = 16\\text{ kN}$'
];

const Q8_9_GIVEN = [
  'Simply supported beam, span $L = 6\\text{ m}$',
  'Triangular load: $0$ at left support ($x = 0$) to $30\\text{ kN/m}$ at right support ($x = 6\\text{ m}$)',
  'Distance $x$ measured from left end support'
];

const Q14_15_GIVEN = [
  'Channel outer dimensions: $6\\text{ cm} \\times 10\\text{ cm}$',
  'Web & flange thickness: $2\\text{ cm}$; inner recess: $4\\text{ cm} \\times 6\\text{ cm}$ ($3\\text{ cm} + 3\\text{ cm}$)',
  '$2\\text{ cm}$ diameter hole drilled through top flange ($2\\text{ cm} \\times 2\\text{ cm}$ removed area)',
  'Reference axis $P\\text{–}P$ at mid-height ($y = 0$)'
];

const Q16_17_GIVEN = [
  'Open truss with $4$ wall pin supports, $6$ free joints ($j = 10$ total joints), $m = 12$ members',
  'Vertical loads: $1\\text{ kN}$ each at $P$, $Q$, and $R$ (total $3\\text{ kN}$)',
  'Sloping top chord $ABNR$ inclined at $60^\\circ$ to horizontal (implied by $6/\\sqrt{3}\\text{ kN}$ option & Answer PDF)'
];

const Q19_20_GIVEN = [
  'Symmetrical pitched roof truss supported at $A$ and $E$',
  'Vertical members: $BH$, $CG$, $DF$; loads: $W$ at $H$, $2W$ at $G$, $W$ at $F$',
  'Standard $45^\\circ$ pitch ($4 \\times 2\\text{ m} = 8\\text{ m}$ span, $4\\text{ m}$ apex height; omitted in handwritten scan)',
  'Tensile forces positive ($+$)'
];

export const ME1032_2014_QUESTIONS: PlaygroundQuestion[] = [
  // ===========================================================================
  // SECTION A — STATICS (Q1–Q20, MCQ)
  // ===========================================================================
  {
    id: 'ME13-Q1',
    numberLabel: 'Q1',
    year: '2014 · 13 Batch',
    unit: 'Shear Force & Bending Moment',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.(1–3) · Partial UDL Max Shear',
    kind: 'mcq',
    sharedGroupId: 'me13-q1-3',
    sharedTitle: 'Questions 1–3 · Figure Q.(1–3) Simply Supported Beam AB',
    sharedContext:
      'A simply supported beam $AB$ of total length $8\\text{ m}$ carries a uniformly distributed load of $4\\text{ kN/m}$ over its left half ($4\\text{ m}$). Questions 1–3 refer to this beam.',
    diagram: 'me13-q1-3',
    diagramLabel: 'Figure Q.(1–3) · Simply Supported Beam AB (Half-Span UDL)',
    diagramAlt:
      'Simply supported 8 m beam AB carrying a uniformly distributed load of 4 kN/m over the left 4 m span.',
    givenData: Q1_3_GIVEN,
    text: 'A simply supported beam of length 8 m carries a udl of 4 kN/m over half its span as shown in the figure. The maximum absolute shear force in the beam is,',
    opts: ['8 kN', '4 kN', '16 kN', '12 kN', '10 kN'],
    ans: 3,
    hints: [
      'Replace the $4\\text{ kN/m}$ UDL over the left $4\\text{ m}$ by its resultant $W = 4 \\times 4 = 16\\text{ kN}$ acting at $2\\text{ m}$ from support $A$.',
      'Take moments about support $A$ to find $R_B$, then use vertical equilibrium $R_A + R_B = 16\\text{ kN}$ to obtain $R_A$.',
      'For a simply supported beam with downward loading only, the maximum absolute shear force occurs at one of the supports and equals $\\max(R_A, R_B)$.'
    ],
    exp:
      'Replace the UDL over the left $4\\text{ m}$ by its resultant load $W = 4 \\times 4 = 16\\text{ kN}$ acting at its midpoint, $x = 2\\text{ m}$ from $A$.<br>' +
      '• Taking moments about $A$ ($\\sum M_A = 0$):<br>$$R_B(8) = 16(2) = 32 \\implies R_B = 4\\text{ kN}$$<br>' +
      '• Vertical equilibrium ($\\sum F_y = 0$):<br>$$R_A = 16 - 4 = 12\\text{ kN}$$<br>' +
      'The shear force varies linearly from $+12\\text{ kN}$ at $A$ to $-4\\text{ kN}$ at midspan ($x = 4\\text{ m}$), and stays constant at $-4\\text{ kN}$ to $B$. Therefore, the maximum absolute shear force in the beam is <strong>$12\\text{ kN}$</strong> — <strong>(D)</strong>.'
  },
  {
    id: 'ME13-Q2',
    numberLabel: 'Q2',
    year: '2014 · 13 Batch',
    unit: 'Shear Force & Bending Moment',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.(1–3) · Location of Max Moment',
    kind: 'mcq',
    sharedGroupId: 'me13-q1-3',
    sharedTitle: 'Questions 1–3 · Figure Q.(1–3) Simply Supported Beam AB',
    sharedContext:
      'A simply supported beam $AB$ of total length $8\\text{ m}$ carries a uniformly distributed load of $4\\text{ kN/m}$ over its left half ($4\\text{ m}$). Questions 1–3 refer to this beam.',
    diagram: 'me13-q1-3',
    diagramLabel: 'Figure Q.(1–3) · Simply Supported Beam AB (Half-Span UDL)',
    diagramAlt:
      'Simply supported 8 m beam AB carrying a uniformly distributed load of 4 kN/m over the left 4 m span.',
    givenData: Q1_3_GIVEN,
    text: 'At what distance from A will the maximum B.M. in the beam in the above figure occur?',
    opts: ['4 m', '3 m', '6 m', '5 m', '2 m'],
    ans: 1,
    hints: [
      'Maximum bending moment occurs at the cross-section where the shear force $V(x) = dM/dx$ crosses zero.',
      'In the loaded left half ($0 \\le x \\le 4\\text{ m}$), write $V(x) = R_A - wx = 12 - 4x$.',
      'Solve $12 - 4x = 0$ for $x$.'
    ],
    exp:
      'From Q1, the left support reaction is $R_A = 12\\text{ kN}$. Across the loaded left half ($0 \\le x \\le 4\\text{ m}$), the shear force is:<br>' +
      '$$V(x) = R_A - wx = 12 - 4x$$<br>' +
      'The bending moment reaches its maximum where $V(x) = 0$:<br>' +
      '$$12 - 4x = 0 \\implies x = \\mathbf{3\\text{ m}}\\text{ from } A$$<br>' +
      '<em>(At $x = 3\\text{ m}$, $M_{\\max} = 12(3) - 2(3)^2 = 18\\text{ kNm}$.)</em> Hence <strong>(B)</strong> is correct.'
  },
  {
    id: 'ME13-Q3',
    numberLabel: 'Q3',
    year: '2014 · 13 Batch',
    unit: 'Bending Moment Diagrams',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.(1–3) · Visual BMD Identification',
    kind: 'mcq',
    sharedGroupId: 'me13-q1-3',
    sharedTitle: 'Questions 1–3 · Figure Q.(1–3) Simply Supported Beam AB',
    sharedContext:
      'A simply supported beam $AB$ of total length $8\\text{ m}$ carries a uniformly distributed load of $4\\text{ kN/m}$ over its left half ($4\\text{ m}$). Questions 1–3 refer to this beam.',
    diagram: 'me13-q1-3',
    diagramLabel: 'Figure Q.(1–3) · Simply Supported Beam AB (Half-Span UDL)',
    diagramAlt:
      'Simply supported 8 m beam AB carrying a uniformly distributed load of 4 kN/m over the left 4 m span.',
    givenData: Q1_3_GIVEN,
    text: 'Which diagram best describes the bending moment variation in the beam AB in the above figure? (Note: The B.M. at any distance along the beam is the height of the shaded area.)',
    opts: ['(A)', '(B)', '(C)', '(D)', '(E)'],
    optDiagrams: ['me13-q3-a', 'me13-q3-b', 'me13-q3-c', 'me13-q3-d', 'me13-q3-e'],
    ans: 4,
    hints: [
      'A simply supported beam with purely downward loads experiences sagging bending moment everywhere (never reversing sign across the baseline), eliminating (A), (B), and (C).',
      'Under the UDL ($0 \\le x \\le 4\\text{ m}$), $M(x) = 12x - 2x^2$ is a smooth parabola peaking at $x = 3\\text{ m}$ (left of midspan), eliminating the straight-sided triangle (D).',
      'Over the unloaded right half ($4 \\le x \\le 8\\text{ m}$), shear is constant ($-4\\text{ kN}$), so $M(x) = 4(8 - x)$ is a straight line joining the parabola tangentially at midspan.'
    ],
    exp:
      'Writing the sagging bending moment along both halves of beam $AB$:<br>' +
      '• <strong>Left half ($0 \\le x \\le 4\\text{ m}$):</strong> $M(x) = 12x - 2x^2$ — a smooth parabola starting at $0$, peaking at $x = 3\\text{ m}$ ($M_{\\max} = 18\\text{ kNm}$, <strong>left of midspan</strong>), and reaching $M(4) = 16\\text{ kNm}$ with slope $-4\\text{ kN}$.<br>' +
      '• <strong>Right half ($4 \\le x \\le 8\\text{ m}$):</strong> $M(x) = R_B(8 - x) = 4(8 - x)$ — a <strong>straight line</strong> tangent to the parabola at midspan and decreasing linearly to $0$ at $B$.<br><br>' +
      'Since sagging remains single-signed across the entire span, (A), (B), and (C) are ruled out, and (D) is purely linear (corresponding to a point load, not a UDL). Only <strong>Diagram (E)</strong> matches.'
  },
  {
    id: 'ME13-Q4',
    numberLabel: 'Q4',
    year: '2014 · 13 Batch',
    unit: 'Shear Force & Bending Moment',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.4 · Cantilever with End Couple',
    kind: 'mcq',
    diagram: 'me13-q4',
    diagramLabel: 'Figure Q.4 · Cantilever Beam with Point Load & End Couple',
    diagramAlt:
      'Cantilever beam fixed at left support A with point B at 3 m, 2 kN downward load at 5 m, and 2 kNm counter-clockwise couple at free end D (7 m).',
    givenData: [
      'Fixed support at $A$; $AB = 3\\text{ m}$',
      'Point load $2\\text{ kN}$ downward at $2\\text{ m}$ right of $B$',
      'End couple $2\\text{ kNm}$ CCW at free end $D$ ($4\\text{ m}$ right of $B$)',
      'Hogging moments positive ($+$)'
    ],
    text: "What's the B.M. at point B (3 m from support A) in the cantilever beam of the figure? (Hogging moments are treated as positive.)",
    opts: ['4 kNm', '6 kNm', '-6 kNm', '2 kNm', '0 kNm'],
    ans: 3,
    hints: [
      'Take a free-body cut at $B$ and look only at the right-hand segment $BD$ ($4\\text{ m}$ long) — you do not need to find the wall reactions at $A$.',
      'The downward $2\\text{ kN}$ load at $2\\text{ m}$ right of $B$ produces a clockwise (hogging, $+$) moment of $2 \\times 2 = +4\\text{ kNm}$ at $B$.',
      'A concentrated couple at free end $D$ is a free vector and is NOT multiplied by lever arm $4\\text{ m}$: the $2\\text{ kNm}$ counter-clockwise couple at the right end causes sagging ($-2\\text{ kNm}$).'
    ],
    exp:
      'Cut the cantilever at point $B$ and take moments of all external loads on the right-hand segment $BD$ (treating <strong>hogging moments as positive</strong>):<br>' +
      '1. <strong>Downward $2\\text{ kN}$ point load</strong> at $2\\text{ m}$ to the right of $B$: exerts a clockwise moment about $B$, bending the beam convex upward (hogging):<br>$$M_1 = +(2\\text{ kN})(2\\text{ m}) = +4\\text{ kNm}$$<br>' +
      '2. <strong>Counter-clockwise $2\\text{ kNm}$ end couple</strong> at free end $D$: a pure couple is independent of distance and bends the right end concave upward (sagging):<br>$$M_2 = -2\\text{ kNm}$$<br>' +
      'Summing both contributions gives the bending moment at $B$:<br>$$M_B = +4 - 2 = \\mathbf{+2\\text{ kNm}}$$ — <strong>(D)</strong>.<br><br>' +
      '<em>Note on source PDFs:</em> The handwritten question scan wrote the unit of the curved end couple as "$2\\text{ kN/m}$" (a transcription slip for "$2\\text{ kNm}$"), and the handwritten Answer PDF marked (A) $4\\text{ kNm}$ by mistakenly writing $2 \\times 2 - 2 \\times 4 + M_B = 0$ — erroneously multiplying the $2\\text{ kNm}$ point couple by the $4\\text{ m}$ lever arm.'
  },
  {
    id: 'ME13-Q5',
    numberLabel: 'Q5',
    year: '2014 · 13 Batch',
    unit: 'Shear Force & Bending Moment',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.5 · Double-Overhanging Beam',
    kind: 'mcq',
    diagram: 'me13-q5',
    diagramLabel: 'Figure Q.5 · Symmetrical Double-Overhanging Beam (10 m Total)',
    diagramAlt:
      '10 m beam with equal 1 m overhangs carrying downward end loads W at both free ends and a uniformly distributed load over the central 8 m span between supports.',
    givenData: [
      'Total length $= 10\\text{ m}$; equal overhangs $a = 1\\text{ m}$ each side',
      'Central span between supports: $L = 10 - 1 - 1 = 8\\text{ m}$',
      'Condition: no sagging B.M. anywhere ($M_{\\text{mid, sag}} \\le 0$)',
      'Scan omission: UDL intensity $w$ omitted ($w = 10\\text{ kN/m} \\Rightarrow 80\\text{ kN}$)'
    ],
    text: 'The figure shows loads applied on a beam with equal overhangs on both sides. What is the minimum load W that has to be applied at both ends of the beam if sagging B.M. are not to be developed in the beam?',
    opts: ['80 kN', '10 kN', '20 kN', '40 kN', '160 kN'],
    ans: 0,
    hints: [
      'With $1\\text{ m}$ overhangs on both ends of a $10\\text{ m}$ beam, the central simply supported span between the two supports is $L = 8\\text{ m}$.',
      'Each overhanging load $W$ at distance $a = 1\\text{ m}$ outside its support induces a constant hogging moment $M_{\\text{hog}} = W a$ across the entire central span (NOT $2 W a$!).',
      'To eliminate sagging at midspan, set the support hogging moment $W a$ equal to the free-span midspan sagging moment $\\frac{w L^2}{8}$, giving $W_{\\min} = \\frac{w L^2}{8a} = 8w$.'
    ],
    exp:
      'Let the supports be $1\\text{ m}$ from each end ($a = 1\\text{ m}$), leaving a central span $L = 10 - 2(1) = 8\\text{ m}$ carrying a uniformly distributed load of intensity $w$:<br>' +
      '• Each overhanging end load $W$ produces a hogging moment $M_{\\text{sup}} = W a = W(1) = W$ at its adjacent support.<br>' +
      '• By superposition across the central span $L = 8\\text{ m}$, the equal support hogging moments shift the entire parabolic bending moment diagram upward by $W a$ (not $2 W a$), while the central UDL produces a maximum free sagging moment of $\\frac{w L^2}{8}$ at midspan.<br>' +
      '• For <strong>no sagging bending moment anywhere in the beam</strong>, the net sagging moment at midspan must be $\\le 0$:<br>' +
      '$$M_{\\text{sag, mid}} = \\frac{w L^2}{8} - W a \\le 0 \\implies W_{\\min} = \\frac{w L^2}{8 a} = \\frac{w(8)^2}{8(1)} = \\mathbf{8w}$$<br>' +
      'With $w = 10\\text{ kN/m}$, this yields $W_{\\min} = 8(10) = \\mathbf{80\\text{ kN}}$ — <strong>(A)</strong>.<br><br>' +
      '<em>Source-PDF Omission Note:</em> The handwritten student scan of Q5 omitted both the UDL intensity label $w$ and the support triangles at the $1\\text{ m}$ marks (for which reason the handwritten Answer PDF wrote "??"). Notice that option (A) $80\\text{ kN}$ is pulled out of the otherwise strictly ascending distractor progression $10, 20, 40, 160\\text{ kN}$, strongly indicating $w = 10\\text{ kN/m} \\implies 80\\text{ kN}$ in the original exam (if the original print instead stated $w = 5\\text{ kN/m}$, the exact formula $W_{\\min} = 8w$ would give (D) $40\\text{ kN}$).'
  },
  {
    id: 'ME13-Q6',
    numberLabel: 'Q6',
    year: '2014 · 13 Batch',
    unit: 'Hydrostatic Loading',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.6 · Cantilever Reservoir Wall',
    kind: 'mcq',
    diagram: 'me13-q6',
    diagramLabel: 'Figure Q.6 · Cantilever Reservoir Wall (10 m Water Depth)',
    diagramAlt:
      'Vertical 10 m high reservoir wall fixed at its base and free at the top, retaining full-depth water on the right with triangular hydrostatic pressure distribution.',
    givenData: [
      'Water depth $H = 10\\text{ m}$',
      'Wall fixed at base (cantilever, free at top)',
      'Specific weight of water: $\\gamma_w = 10\\text{ kN/m}^3$',
      'Per $1\\text{ m}$ horizontal length of wall'
    ],
    text: "The figure shows a cross section of a long wall in a reservoir that stores water to a height of 10 m. The wall can be assumed fixed at its base. What's the greatest B.M. in the wall (for a 1 m horizontal length of the wall)? Assume that the specific weight of water is $10\\text{ kN/m}^3$.",
    opts: ['1250 kNm/m', '833 kNm/m', '1667 kNm/m', '83 kNm/m', '167 kNm/m'],
    ans: 2,
    hints: [
      'Hydrostatic water pressure increases linearly with depth from $0$ at the surface to $p_{\\max} = \\gamma_w H = 10 \\times 10 = 100\\text{ kN/m}^2$ at the base.',
      'Find the total horizontal hydrostatic thrust per $1\\text{ m}$ length of wall as the area of the pressure triangle: $F = \\frac{1}{2} p_{\\max} H = 500\\text{ kN/m}$.',
      'The triangular resultant acts at centroid height $H/3$ above the fixed base, where the maximum cantilever bending moment occurs: $M_{\\max} = F \\cdot (H/3)$.'
    ],
    exp:
      'For a $1\\text{ m}$ horizontal length of the $10\\text{ m}$ cantilever wall:<br>' +
      '• Hydrostatic pressure at base: $p_{\\max} = \\gamma_w H = 10 \\times 10 = 100\\text{ kN/m}^2$.<br>' +
      '• Total hydrostatic horizontal force (area of pressure triangle):<br>$$F = \\frac{1}{2} p_{\\max} H = \\frac{1}{2}(100)(10) = 500\\text{ kN/m}$$<br>' +
      '• Line of action: at the centroid of the pressure triangle, $\\frac{H}{3} = \\frac{10}{3}\\text{ m}$ above the fixed base.<br>' +
      '• Greatest bending moment (at the fixed base):<br>$$M_{\\max} = F \\cdot \\frac{H}{3} = \\frac{1}{6}\\gamma_w H^3 = 500 \\times \\frac{10}{3} = 1666.67 \\approx \\mathbf{1667\\text{ kNm/m}}$$<br>' +
      'Hence <strong>(C)</strong> is correct.'
  },
  {
    id: 'ME13-Q7',
    numberLabel: 'Q7',
    year: '2014 · 13 Batch',
    unit: 'Shear Force & Bending Moment',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.7 · Gerber Beam Shear Jump at B',
    kind: 'mcq',
    diagram: 'me13-q7',
    diagramLabel: 'Figure Q.7 · Compound Beam with Supports A, B, C & Hinge D',
    diagramAlt:
      'Compound beam of length 6 m with supports at A (0 m), B (2 m), and C (6 m), internal hinge at D (4 m), and 2 kN downward point loads at 1 m and 5 m.',
    givenData: [
      'Supports at $A$ ($0\\text{ m}$), $B$ ($2\\text{ m}$), $C$ ($6\\text{ m}$)',
      'Internal hinge at $D$ ($4\\text{ m}$, so $M_D = 0$)',
      'Two $2\\text{ kN}$ downward loads at $x = 1\\text{ m}$ and $x = 5\\text{ m}$',
      'Clockwise (left-up, right-down) shear force positive'
    ],
    text: "The beam in the figure has 3 supports at A, B, C & a hinge at D. What's the variation in shear force that occurs at support B? (Left up, right down, i.e., clockwise shear force is taken as positive.)",
    opts: [
      '$0\\text{ to }(+3)\\text{ kN}$',
      '$(+2)\\text{ to }(-1)\\text{ kN}$',
      '$(-1)\\text{ to }(+1)\\text{ kN}$',
      '$(-2)\\text{ to }(+2)\\text{ kN}$',
      '$(-2)\\text{ to }(+1)\\text{ kN}$'
    ],
    ans: 4,
    hints: [
      'Separate the compound beam at internal hinge $D$ ($M_D = 0$): span $DC$ ($2\\text{ m}$ long) carries a central $2\\text{ kN}$ load, so $R_C = 1\\text{ kN}$ and hinge $D$ transfers $1\\text{ kN}$ downward onto segment $ABD$.',
      'On segment $ABD$, take moments about $A$ to find $R_B$: $R_B(2) = 2(1) + 1(4) \\implies R_B = 3\\text{ kN}$, leaving $R_A = 0\\text{ kN}$.',
      'Compute the shear just to the left of $B$ ($V(B^-) = R_A - 2$) and just to the right of $B$ ($V(B^+) = V(B^-) + R_B$).'
    ],
    exp:
      'Split the statically determinate compound (Gerber) beam at internal hinge $D$ (where bending moment $M_D = 0$):<br>' +
      '1. <strong>Segment $DC$ ($2\\text{ m}$ span, $2\\text{ kN}$ at midpoint):</strong><br>' +
      'By symmetry, $R_C = 1\\text{ kN}$ upward and the hinge vertical reaction at $D$ is $1\\text{ kN}$ upward on $DC$, which acts <strong>$1\\text{ kN}$ downward</strong> on cantilever overhang $BD$.<br><br>' +
      '2. <strong>Segment $ABD$ ($AB = 2\\text{ m}$, overhang $BD = 2\\text{ m}$):</strong><br>' +
      '• Taking moments about $A$ ($\\sum M_A = 0$):<br>$$R_B(2) - 2(1) - 1(4) = 0 \\implies 2R_B = 6 \\implies R_B = 3\\text{ kN}\\;(\\text{upward})$$<br>' +
      '• Vertical equilibrium ($\\sum F_y = 0$):<br>$$R_A + R_B = 2 + 1 \\implies R_A = 0\\text{ kN}$$<br>' +
      '3. <strong>Shear force variation across support $B$ (left-up positive):</strong><br>' +
      '• Just to the <em>left</em> of $B$ ($x = 2^-$): $V(B^-) = R_A - 2 = 0 - 2 = \\mathbf{-2\\text{ kN}}$.<br>' +
      '• Just to the <em>right</em> of $B$ ($x = 2^+$): $V(B^+) = -2 + R_B = -2 + 3 = \\mathbf{+1\\text{ kN}}$ (confirmed from the right: $1\\text{ kN}$ downward at $D$ produces clockwise / $+1\\text{ kN}$ shear).<br><br>' +
      'Thus the shear force at support $B$ jumps from <strong>$(-2)\\text{ kN}$ to $(+1)\\text{ kN}$</strong> — <strong>(E)</strong>.<br>' +
      '<em>(Note: The handwritten question scan wrote "hinadge" for "hinge" and "at a support beam" for "at support B", and the handwritten Answer PDF left Q7 blank.)</em>'
  },
  {
    id: 'ME13-Q8',
    numberLabel: 'Q8',
    year: '2014 · 13 Batch',
    unit: 'Shear Force & Bending Moment',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.(8–9) · Triangular Load Shear V(x)',
    kind: 'mcq',
    sharedGroupId: 'me13-q8-9',
    sharedTitle: 'Questions 8–9 · Figure Q.(8–9) Beam with Triangular Load',
    sharedContext:
      'A $6\\text{ m}$ long beam is simply supported at its ends and carries a distributed load whose intensity varies linearly from $0$ at the left end support ($x = 0$) to $30\\text{ kN/m}$ at the right end support ($x = 6\\text{ m}$). Questions 8–9 refer to this beam.',
    diagram: 'me13-q8-9',
    diagramLabel: 'Figure Q.(8–9) · 6 m Simply Supported Beam with Triangular Load',
    diagramAlt:
      'Simply supported 6 m beam with triangular downward load increasing linearly from 0 at left support to 30 kN/m at right support, with coordinate x measured from the left end.',
    givenData: Q8_9_GIVEN,
    text: 'A 6 m long beam is simply supported at its ends & carries a distributed load of which the intensity varies linearly from 0 at the left end support to 30 kN/m at the right end support. Which of the following expressions for shear force distribution (in kN) is the correct one? (Note: The distance x is measured from the left end support.)',
    opts: [
      '$30 - 2.5x^2$',
      '$45 - 2.5x^2$',
      '$-2.5x^2$',
      '$30 + 2.5x^2$',
      '$5x$'
    ],
    ans: 0,
    hints: [
      'First compute the total load $W = \\frac{1}{2}(6)(30) = 90\\text{ kN}$ acting at $\\frac{2}{3}(6) = 4\\text{ m}$ from the left support (i.e. $2\\text{ m}$ from the right support).',
      'Take moments about the right support to find the left support reaction $R_A = 90 \\times \\frac{2}{6} = 30\\text{ kN}$ — do not omit this constant when integrating!',
      'With load intensity $w(x) = \\frac{30}{6}x = 5x$, the downward load over $[0, x]$ is $\\frac{1}{2}(x)(5x) = 2.5x^2$, so $V(x) = R_A - 2.5x^2$.'
    ],
    exp:
      'The linearly varying load intensity at distance $x$ from the left support is:<br>$$w(x) = \\frac{30}{6}x = 5x\\text{ kN/m}$$<br>' +
      '• Total downward load: $W = \\frac{1}{2}(6)(30) = 90\\text{ kN}$, acting at its triangular centroid $x = \\frac{2}{3}(6) = 4\\text{ m}$ from left support $A$ ($2\\text{ m}$ from right support $B$).<br>' +
      '• Left support reaction ($\\sum M_B = 0$):<br>$$R_A(6) = 90(2) \\implies R_A = 30\\text{ kN} \\quad (R_B = 60\\text{ kN})$$<br>' +
      '• Shear force at section $x$ (left-up positive):<br>$$V(x) = R_A - \\int_0^x 5u\\,du = \\mathbf{30 - 2.5x^2}\\text{ kN}$$<br>' +
      'Boundary check: $V(0) = +30\\text{ kN} = R_A$ and $V(6) = 30 - 2.5(36) = -60\\text{ kN} = -R_B$. Hence <strong>(A)</strong> is correct.<br><br>' +
      '<em>Discrepancy Note:</em> The handwritten Answer PDF marked (C) $-2.5x^2$ because it integrated $dS/dx = -5x$ without including the boundary constant $V(0) = R_A = 30\\text{ kN}$.'
  },
  {
    id: 'ME13-Q9',
    numberLabel: 'Q9',
    year: '2014 · 13 Batch',
    unit: 'Shear Force & Bending Moment',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.(8–9) · Triangular Load Moment M(x)',
    kind: 'mcq',
    sharedGroupId: 'me13-q8-9',
    sharedTitle: 'Questions 8–9 · Figure Q.(8–9) Beam with Triangular Load',
    sharedContext:
      'A $6\\text{ m}$ long beam is simply supported at its ends and carries a distributed load whose intensity varies linearly from $0$ at the left end support ($x = 0$) to $30\\text{ kN/m}$ at the right end support ($x = 6\\text{ m}$). Questions 8–9 refer to this beam.',
    diagram: 'me13-q8-9',
    diagramLabel: 'Figure Q.(8–9) · 6 m Simply Supported Beam with Triangular Load',
    diagramAlt:
      'Simply supported 6 m beam with triangular downward load increasing linearly from 0 at left support to 30 kN/m at right support, with coordinate x measured from the left end.',
    givenData: [...Q8_9_GIVEN, 'Hogging moments taken as positive ($+$)'],
    text: 'Which of the following expressions for bending moment distribution (in kNm) is the correct one for the beam in Q.8? (Hogging moments taken as +.)',
    opts: [
      '$0.83x^3$',
      '$-45x + 0.83x^3$',
      '$-30x + 0.83x^3$',
      '$-30x + 1.67x^3$',
      '$2.5x^2$'
    ],
    ans: 2,
    hints: [
      'A simply supported beam under downward load experiences sagging everywhere, so with hogging moments positive, $M(x)$ must be negative on $(0, 6)$ and satisfy $M(0) = M(6) = 0$.',
      'Take a cut at $x$: upward reaction $R_A = 30\\text{ kN}$ gives sagging ($-30x$), while the downward triangular load $2.5x^2$ acts at distance $x/3$ from the cut, giving hogging $+(2.5x^2)(x/3)$.',
      'Check the right-end boundary condition $M(6) = 0$ on every option to verify $-30(6) + \\frac{5}{6}(6)^3 = -180 + 180 = 0$.'
    ],
    exp:
      'Taking a free-body cut at distance $x$ from the left support $A$ (with <strong>hogging moments positive</strong>):<br>' +
      '• Upward reaction $R_A = 30\\text{ kN}$ at distance $x$ causes sagging: $-30x$.<br>' +
      '• Downward triangular load over $[0, x]$ has magnitude $\\frac{1}{2}(x)(5x) = 2.5x^2$ and its centroid lies $\\frac{x}{3}$ to the left of the cut, causing hogging: $+(2.5x^2)\\left(\\frac{x}{3}\\right) = +\\frac{5}{6}x^3 \\approx +0.833x^3$.<br><br>' +
      'Combining both terms (equivalently integrating $-dM_{\\text{hog}}/dx = V(x) = 30 - 2.5x^2$ with $M(0) = 0$):<br>' +
      '$$M_{\\text{hog}}(x) = -30x + \\frac{5}{6}x^3 \\approx \\mathbf{-30x + 0.83x^3}$$<br>' +
      'Boundary check at the right pin support ($x = 6\\text{ m}$): $M(6) = -30(6) + \\frac{5}{6}(216) = -180 + 180 = 0\\text{ kNm}$. Hence <strong>(C)</strong> is correct.<br><br>' +
      '<em>Discrepancy Note:</em> The handwritten Answer PDF marked (D) $-30x + 1.67x^3$, which mistakenly uses lever arm $2x/3$ instead of $x/3$ from the cut and violates equilibrium at the right support ($M(6) = +180\\text{ kNm} \\neq 0$).'
  },
  {
    id: 'ME13-Q10',
    numberLabel: 'Q10',
    year: '2014 · 13 Batch',
    unit: 'Second Moments of Area',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.10 · I-Section Principal Axes',
    kind: 'mcq',
    diagram: 'me13-q10',
    diagramLabel: 'Figure Q.10 · Doubly Symmetric I-Section',
    diagramAlt:
      'Doubly symmetric I-section with centroidal axes of symmetry X-X and Y-Y and parallel axis P-P along the top flange edge.',
    givenData: ['X–X and Y–Y are planes (axes) of symmetry', 'P–P runs along the top flange edge parallel to X–X'],
    text: 'Which of the following expressions is correct about the I-section shown in the figure (with X-X & Y-Y being planes of symmetry)?',
    opts: [
      'The second moment of area about the centroidal axis X-X is greater than the second moment of area about axis P-P.',
      'Since there are 2 planes of symmetry in this section, every centroidal axis is a principal axis.',
      'The product moment $I_{xy}$ is not 0 because $I_{xx} \\neq I_{yy}$.',
      '$I_{xx} - I_{yy}$ will be a constant for any set of perpendicular centroidal axes.',
      'The axis X-X is a principal centroidal axis.'
    ],
    ans: 4,
    hints: [
      'By the parallel axis theorem $I_{PP} = I_{XX} + A d^2$, a centroidal axis always gives the minimum second moment of area among all parallel axes.',
      'An axis of symmetry guarantees that the product moment of area $I_{xy} = 0$ about that axis and its perpendicular axis.',
      'A centroidal axis for which $I_{xy} = 0$ is by definition a principal centroidal axis.'
    ],
    exp:
      '<strong>(E) is correct:</strong> Because $X\\text{–}X$ and $Y\\text{–}Y$ are orthogonal axes of symmetry passing through the centroid, the product moment of area $I_{xy} = 0$, making $X\\text{–}X$ (and $Y\\text{–}Y$) a <strong>principal centroidal axis</strong>.<br><br>' +
      'Why the other options are false:<br>' +
      '• <strong>(A)</strong> By the parallel axis theorem, $I_{PP} = I_{XX} + A d^2 > I_{XX}$, so $I_{XX}$ is <em>smaller</em> than $I_{PP}$.<br>' +
      '• <strong>(B)</strong> Every centroidal axis is a principal axis only when $I_{xx} = I_{yy}$ (e.g. a square or circle); for an I-section, $I_{xx} \\neq I_{yy}$.<br>' +
      '• <strong>(C)</strong> Symmetry forces $I_{xy} = 0$ regardless of whether $I_{xx} = I_{yy}$.<br>' +
      '• <strong>(D)</strong> The rotational invariant is the <em>sum</em> $I_{xx} + I_{yy} = J_G$, not the difference $I_{xx} - I_{yy}$.'
  },
  {
    id: 'ME13-Q11',
    numberLabel: 'Q11',
    year: '2014 · 13 Batch',
    unit: 'Second Moments of Area',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.11 · Square Section Integral Properties',
    kind: 'mcq',
    diagram: 'me13-q11',
    diagramLabel: 'Figure Q.11 · Square Cross-Section (b × b) with Strip dy',
    diagramAlt:
      'Square cross-section of side b with horizontal centroidal axis x, upper and lower halves b/2, and horizontal strip of thickness dy at distance y above axis x.',
    givenData: [
      'Square cross-section: width $= b$, height $= b$ ($b/2$ above and below axis $x$)',
      'Elemental horizontal strip: width $b$, thickness $dy$ at height $y$'
    ],
    text: 'Considering the figure with symbols having usual meanings, which of the following statements is not true?',
    opts: [
      '$\\displaystyle \\int_{-b/2}^{+b/2} b y\\,dy = 0$',
      '$\\displaystyle I_{xx} = \\int_{-b/2}^{+b/2} b y^2\\,dy$',
      '$I_{xx}$ is a function of $b^3$',
      '$\\displaystyle I_{xx} = 2\\int_{0}^{+b/2} b y^2\\,dy$',
      'Second moment of area about every centroidal axis is identical'
    ],
    ans: 2,
    hints: [
      'Check the dimensions of second moment of area: $[I] = [\\text{Length}]^4$. For a square of side $b$, both width and height equal $b$.',
      'Evaluate $I_{xx} = \\int_{-b/2}^{+b/2} b y^2\\,dy = \\frac{b \\cdot b^3}{12} = \\frac{b^4}{12}$.',
      'Verify option (E): for a square, $I_{xx} = I_{yy} = b^4/12$ and $I_{xy} = 0$, so Mohr’s circle collapses to a single point and $I$ is identical about every centroidal axis.'
    ],
    exp:
      '<strong>(C) is NOT true:</strong> For a square of width $b$ and depth $h = b$, the centroidal second moment of area is:<br>' +
      '$$I_{xx} = \\int_{-b/2}^{+b/2} b y^2\\,dy = b\\left[\\frac{y^3}{3}\\right]_{-b/2}^{+b/2} = \\frac{b^4}{12}$$<br>' +
      'Thus $I_{xx}$ is proportional to <strong>$b^4$</strong> (dimension $[L]^4$), <em>not</em> $b^3$.<br><br>' +
      'Verification of the true statements:<br>' +
      '• <strong>(A) True:</strong> First moment of area about the centroidal axis $x$ is $\\int_{-b/2}^{+b/2} b y\\,dy = 0$ (odd integrand over symmetric limits).<br>' +
      '• <strong>(B) True:</strong> Definition of second moment of area using horizontal strips $dA = b\\,dy$.<br>' +
      '• <strong>(D) True:</strong> Since $y^2$ is an even function, $\\int_{-b/2}^{+b/2} b y^2\\,dy = 2\\int_{0}^{+b/2} b y^2\\,dy$.<br>' +
      '• <strong>(E) True:</strong> Because $I_{xx} = I_{yy} = b^4/12$ and $I_{xy} = 0$, the transformation formula $I_{x\'x\'} = \\frac{I_{xx}+I_{yy}}{2} + \\frac{I_{xx}-I_{yy}}{2}\\cos 2\\theta - I_{xy}\\sin 2\\theta$ gives $I_{x\'x\'} = b^4/12$ for every angle $\\theta$.<br><br>' +
      '<em>Transcription &amp; Answer-PDF Note:</em> In the handwritten question scan, the superscript $2$ on $y^2$ in (B) was flattened (leading the handwritten Answer PDF to mark (B)), and the leading symmetry factor $2$ before the integral in (D) was inadvertently omitted during copying. Statement (C) "$I_{xx}$ is a function of $b^3$" is unequivocally false.'
  },
  {
    id: 'ME13-Q12',
    numberLabel: 'Q12',
    year: '2014 · 13 Batch',
    unit: 'Composite Centroids',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.12 · Triangle + Rectangle Centroid',
    kind: 'mcq',
    diagram: 'me13-q12',
    diagramLabel: 'Figure Q.12 · Composite Triangle and Rectangle Area',
    diagramAlt:
      'Composite shape formed by a triangle of height b resting on top of a rectangle of height b and base width d, with horizontal reference axis P-P along the base.',
    givenData: [
      'Lower rectangle: width $d$, height $b$',
      'Upper triangle: base $d$, height $b$',
      'Reference axis $P\\text{–}P$ along bottom base'
    ],
    text: 'What is the distance to the centroid of the combined area in the figure from the reference axis P-P?',
    opts: ['$11b/12$', '$4b/9$', '$3b/4$', '$7b/9$', '$7b/12$'],
    ans: 3,
    hints: [
      'Split the shape into two simple parts: a rectangle of area $A_1 = bd$ and a triangle of area $A_2 = \\frac{1}{2}bd$.',
      'Measure both part centroids from the bottom reference axis $P\\text{–}P$: $y_1 = \\frac{b}{2}$ for the rectangle and $y_2 = b + \\frac{b}{3} = \\frac{4b}{3}$ for the triangle.',
      'Evaluate $\\bar{y} = (A_1 y_1 + A_2 y_2)/(A_1 + A_2)$; notice the width $d$ cancels cleanly.'
    ],
    exp:
      'Measure heights upward from base reference axis $P\\text{–}P$:<br>' +
      '• <strong>Rectangle:</strong> $A_1 = bd$, centroid $y_1 = \\frac{b}{2} \\implies A_1 y_1 = \\frac{1}{2}b^2 d$.<br>' +
      '• <strong>Triangle:</strong> $A_2 = \\frac{1}{2}bd$, centroid $y_2 = b + \\frac{b}{3} = \\frac{4b}{3} \\implies A_2 y_2 = \\frac{2}{3}b^2 d$.<br><br>' +
      'Combining both parts:<br>' +
      '$$\\bar{y} = \\frac{A_1 y_1 + A_2 y_2}{A_1 + A_2} = \\frac{\\left(\\frac{1}{2} + \\frac{2}{3}\\right)b^2 d}{\\left(1 + \\frac{1}{2}\\right)bd} = \\frac{7/6}{3/2}\\,b = \\mathbf{\\frac{7b}{9}}$$<br>' +
      'Hence <strong>(D)</strong> is correct.'
  },
  {
    id: 'ME13-Q13',
    numberLabel: 'Q13',
    year: '2014 · 13 Batch',
    unit: 'Centroids',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.13 · Parabolic Cusped Area',
    kind: 'mcq',
    diagram: 'me13-q13',
    diagramLabel: 'Figure Q.13 · Parabolic Area ABC',
    diagramAlt:
      'Parabolic curve AB given by y = b(x/a)^2 from origin A to apex B(a,b), mirrored across vertical line P-P as curve BC down to C(2a,0) along the x-axis.',
    givenData: ['Curve $AB$: $y = b(x/a)^2$', '$BC$ mirrors $AB$ about vertical line $P\\text{–}P$', 'Origin at $A$'],
    text: "The figure shows a shape generated by 2 curved lines AB & BC and a straight line AC along the x axis. A is the origin of the axes. The parabolic shape of the line AB is defined by the equation given in the figure while the line BC is a mirror image of AB about the vertical line P-P. What's the distance to the centroid of the shape ABC from the line AC?",
    opts: ['$3b/10$', '$3b/5$', '$b/3$', '$b/4$', '$2b/7$'],
    ans: 0,
    hints: [
      'By mirror symmetry about $P\\text{–}P$, the centroid height $\\bar{y}$ of $ABC$ equals $\\bar{y}$ of the left half under $y = b(x/a)^2$ on $[0, a]$.',
      'Take a vertical strip of width $dx$ and height $y$: area $dA = y\\,dx$ with strip centroid at height $y_c = y/2$.',
      'Integrate $A = \\int_0^a y\\,dx = ab/3$ and $\\int_0^a (y/2)y\\,dx = ab^2/10$, then divide.'
    ],
    exp:
      'By symmetry about the vertical line $P\\text{–}P$, the centroid height $\\bar{y}$ of shape $ABC$ equals that of the left parabolic spandrel ($0 \\le x \\le a$, $y = b(x/a)^2$):<br>' +
      '$$A = \\int_0^a b\\left(\\frac{x}{a}\\right)^2 dx = \\frac{b}{a^2}\\left[\\frac{x^3}{3}\\right]_0^a = \\frac{ab}{3}$$<br>' +
      'Using vertical strips of area $dA = y\\,dx$ with strip centroid at $y_c = y/2$:<br>' +
      '$$\\int y_c\\,dA = \\frac{1}{2}\\int_0^a y^2\\,dx = \\frac{b^2}{2a^4}\\int_0^a x^4\\,dx = \\frac{b^2}{2a^4}\\cdot\\frac{a^5}{5} = \\frac{ab^2}{10}$$<br>' +
      'Therefore:<br>' +
      '$$\\bar{y} = \\frac{ab^2/10}{ab/3} = \\mathbf{\\frac{3b}{10}}$$<br>' +
      'Hence <strong>(A)</strong> is correct. <em>(Note: The handwritten Answer PDF left Q13 blank after an incomplete integration attempt on page 5.)</em>'
  },
  {
    id: 'ME13-Q14',
    numberLabel: 'Q14',
    year: '2014 · 13 Batch',
    unit: 'Composite Centroids',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.(14–15) · Channel Section Centroid',
    kind: 'mcq',
    sharedGroupId: 'me13-q14-15',
    sharedTitle: 'Questions 14–15 · Figure Q.(14–15) Channel Section with Top Hole',
    sharedContext:
      'A channel cross-section of overall size $6\\text{ cm} \\times 10\\text{ cm}$ ($2\\text{ cm}$ web and flanges) has a $2\\text{ cm}$ diameter bolt hole drilled through its $2\\text{ cm}$ thick top flange. Reference axis $P\\text{–}P$ lies at mid-height. Questions 14–15 refer to this section.',
    diagram: 'me13-q14-15',
    diagramLabel: 'Figure Q.(14–15) · Channel Section with 2 cm Ø Hole in Top Flange',
    diagramAlt:
      'Channel section 6 cm wide and 10 cm tall with 2 cm web and flanges, horizontal mid-height axis P-P, and a 2 cm wide by 2 cm deep hole cutout in the top flange.',
    givenData: Q14_15_GIVEN,
    text: 'The figure shows the cross sectional dimensions (all in cm) of a channel type section with a 2 cm diameter hole on the top. The distance $y_0$ to the centroid of this plane area from the line (P-P) at mid height of this section is:',
    opts: ['-0.125 cm', '0.5 cm', '-0.44 cm', '-0.5 cm', '0 cm'],
    ans: 3,
    hints: [
      'A $2\\text{ cm}$ diameter bolt hole passing vertically through the $2\\text{ cm}$ thick top flange removes a $2\\text{ cm} \\times 2\\text{ cm} = 4\\text{ cm}^2$ rectangular cutout in the cross-section.',
      'The uncut channel is symmetric about $P\\text{–}P$ with area $A_{\\text{uncut}} = (6 \\times 10) - (4 \\times 6) = 36\\text{ cm}^2$, so the net area is $A_{\\text{net}} = 36 - 4 = 32\\text{ cm}^2$.',
      'Since the removed $4\\text{ cm}^2$ cutout is centered at $y = +4\\text{ cm}$ above $P\\text{–}P$, compute $y_0 = \\frac{0 - (4)(+4)}{32}$.'
    ],
    exp:
      'Take axis $P\\text{–}P$ as $y = 0$ (positive upward):<br>' +
      '• <strong>Uncut channel (symmetric about $P\\text{–}P$):</strong><br>' +
      '$$A_{\\text{uncut}} = (6 \\times 10) - (4 \\times 6) = 60 - 24 = 36\\text{ cm}^2, \\quad \\bar{y}_{\\text{uncut}} = 0$$<br>' +
      '• <strong>Removed bolt-hole cross-section in top flange:</strong> A $2\\text{ cm}$ diameter hole passing through the $2\\text{ cm}$ thick flange removes a $2\\text{ cm} \\times 2\\text{ cm}$ area:<br>' +
      '$$A_{\\text{hole}} = 2 \\times 2 = 4\\text{ cm}^2, \\quad y_{\\text{hole}} = +(3 + 1) = +4\\text{ cm}$$<br>' +
      '• <strong>Net section centroid $y_0$ from $P\\text{–}P$:</strong><br>' +
      '$$A_{\\text{net}} = 36 - 4 = 32\\text{ cm}^2$$<br>' +
      '$$y_0 = \\frac{A_{\\text{uncut}}(0) - A_{\\text{hole}}(+4)}{A_{\\text{net}}} = \\frac{-16}{32} = \\mathbf{-0.5\\text{ cm}}$$ (i.e., $0.5\\text{ cm}$ below $P\\text{–}P$).<br>' +
      'Hence <strong>(D)</strong> is correct.'
  },
  {
    id: 'ME13-Q15',
    numberLabel: 'Q15',
    year: '2014 · 13 Batch',
    unit: 'Parallel Axis Theorem',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.(14–15) · Channel Section I_PP',
    kind: 'mcq',
    sharedGroupId: 'me13-q14-15',
    sharedTitle: 'Questions 14–15 · Figure Q.(14–15) Channel Section with Top Hole',
    sharedContext:
      'A channel cross-section of overall size $6\\text{ cm} \\times 10\\text{ cm}$ ($2\\text{ cm}$ web and flanges) has a $2\\text{ cm}$ diameter bolt hole drilled through its $2\\text{ cm}$ thick top flange. Reference axis $P\\text{–}P$ lies at mid-height. Questions 14–15 refer to this section.',
    diagram: 'me13-q14-15',
    diagramLabel: 'Figure Q.(14–15) · Channel Section with 2 cm Ø Hole in Top Flange',
    diagramAlt:
      'Channel section 6 cm wide and 10 cm tall with 2 cm web and flanges, horizontal mid-height axis P-P, and a 2 cm wide by 2 cm deep hole cutout in the top flange.',
    givenData: Q14_15_GIVEN,
    text: 'The second moment of area of the section in Q.14 about the axis P-P is,',
    opts: [
      '$426.67\\text{ cm}^4$',
      '$362.67\\text{ cm}^4$',
      '$354.67\\text{ cm}^4$',
      '$370.67\\text{ cm}^4$',
      '$490.67\\text{ cm}^4$'
    ],
    ans: 1,
    hints: [
      'Notice the question asks for $I_{PP}$ about axis $P\\text{–}P$ (NOT about the shifted centroidal axis — $354.67\\text{ cm}^4$ is the centroidal trap!).',
      'First compute the uncut channel about $P\\text{–}P$ by outer minus inner rectangle: $I_{PP,\\text{uncut}} = \\frac{6(10)^3}{12} - \\frac{4(6)^3}{12} = 500 - 72 = 428\\text{ cm}^4$.',
      'Subtract the $2 \\times 2\\text{ cm}$ hole at $y = +4\\text{ cm}$ using the parallel axis theorem: $I_{PP,\\text{hole}} = \\frac{2(2)^3}{12} + (4)(4^2) = 65.33\\text{ cm}^4$.'
    ],
    exp:
      'Compute the second moment of area about horizontal mid-height axis $P\\text{–}P$ by subtracting the inner recess and the top-flange hole from the $6 \\times 10\\text{ cm}$ bounding rectangle:<br>' +
      '1. <strong>Uncut channel about $P\\text{–}P$:</strong><br>' +
      '$$I_{PP,\\text{uncut}} = \\frac{6 \\times 10^3}{12} - \\frac{4 \\times 6^3}{12} = 500 - 72 = 428.00\\text{ cm}^4$$<br>' +
      '2. <strong>$2\\text{ cm} \\times 2\\text{ cm}$ hole (centered $d = 4\\text{ cm}$ above $P\\text{–}P$):</strong><br>' +
      '$$I_{PP,\\text{hole}} = \\frac{2 \\times 2^3}{12} + (2 \\times 2)(4^2) = 1.333 + 64 = 65.333\\text{ cm}^4$$<br>' +
      '3. <strong>Net second moment of area about $P\\text{–}P$:</strong><br>' +
      '$$I_{PP} = 428.00 - 65.333 = 362.667 \\approx \\mathbf{362.67\\text{ cm}^4}$$<br>' +
      'Hence <strong>(B)</strong> is correct. <em>(Note: Option (C) $354.67\\text{ cm}^4 = 362.67 - 32(0.5)^2$ is the centroidal $I_{GG}$, not $I_{PP}$. Also note the handwritten scan had a minor typo referencing "Q 15" instead of "Q 14".)</em>'
  },
  {
    id: 'ME13-Q16',
    numberLabel: 'Q16',
    year: '2014 · 13 Batch',
    unit: 'Trusses · Method of Joints',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.(16–17) · Open Truss Stability',
    kind: 'mcq',
    sharedGroupId: 'me13-q16-17',
    sharedTitle: 'Questions 16–17 · Figure Q.(16–17) Wall-Mounted Open Truss',
    sharedContext:
      'An open plane truss anchored to a rigid vertical wall at 4 pin supports ($j = 10$ total joints, $m = 12$ members) carries downward loads of $1\\text{ kN}$ each at joints $P$, $Q$, and $R$. Questions 16–17 refer to this truss.',
    diagram: 'me13-q16-17',
    diagramLabel: 'Figure Q.(16–17) · Wall-Mounted Open Truss (4 Wall Pins)',
    diagramAlt:
      'Wall-mounted open truss anchored at 4 fixed wall supports with sloping chord ABNR, horizontal and vertical members forming rectangular and triangular bays, and 1 kN downward loads at P, Q, and R.',
    givenData: Q16_17_GIVEN,
    text: 'The open truss in the figure, which has a total number of $j$ joints & $m$ members, is loaded at joints P, Q & R. Which statement below is the most correct?',
    opts: [
      'Unstable: because it is not completely triangulated',
      'Stable: because $m = 2(j - 4)$',
      'Statically indeterminate internally: because there are 4 external supports',
      'Unstable: because $m < 2j$',
      'Stable: because it is made of 2 members & a free joint added in sequence to stable points'
    ],
    ans: 4,
    hints: [
      'An open truss attached to 4 rigid wall supports has $j_{\\text{free}} = j - 4 = 6$ free joints and $m = 12$ members — check if $m = 2(j - 4)$ is sufficient on its own to prove stability.',
      'Remember that a counting equation like $m = 2(j - 4)$ is only a necessary condition for static determinacy, NOT a sufficient proof of geometric stability.',
      'Start from the 4 fixed wall supports and check whether every free joint ($B$, then internal node below $B$, then $P$, then the next chord joint, then $Q$, then $R$) is attached by 2 non-collinear members to already-stable points.'
    ],
    exp:
      '<strong>(E) is the most correct statement:</strong> Starting from the 4 rigid wall pin supports (which are fixed stable points), every one of the 6 free joints can be built sequentially by adding exactly <strong>2 non-collinear members and 1 free joint</strong> to previously stabilized points:<br>' +
      '1. Joint $B$ attached to wall pins 1 and 2 (inclined + horizontal) $\\implies$ stable.<br>' +
      '2. Middle vertical node below $B$ attached to wall pin 3 and $B$ (horizontal + vertical) $\\implies$ stable.<br>' +
      '3. Joint $P$ attached to wall pin 4 and the node above $P$ $\\implies$ stable.<br>' +
      '4. Next sloping-chord node above $Q$ attached to $B$ and the middle node $\\implies$ stable.<br>' +
      '5. Joint $Q$ attached to $P$ and the node above $Q$ $\\implies$ stable.<br>' +
      '6. Tip joint $R$ attached to $Q$ and the sloping-chord node $\\implies$ stable.<br><br>' +
      'Why the other options are incorrect or insufficient:<br>' +
      '• <strong>(A)</strong> A truss need not consist solely of triangles when supported by multiple rigid wall pins.<br>' +
      '• <strong>(B)</strong> Although $m = 12 = 2(10 - 4)$ holds, a member-count equation alone is <em>necessary but not sufficient</em> to guarantee stability.<br>' +
      '• <strong>(C)</strong> For an open truss with $4$ wall pins, $m = 2(j - 4)$ means it is statically <em>determinate</em>, not indeterminate.<br>' +
      '• <strong>(D)</strong> $j$ is the <em>total</em> number of joints (including the 4 fixed supports), so the criterion is $m = 2(j - 4)$, not $m = 2j$.'
  },
  {
    id: 'ME13-Q17',
    numberLabel: 'Q17',
    year: '2014 · 13 Batch',
    unit: 'Trusses · Method of Sections',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.(16–17) · Tensile Force in AB',
    kind: 'mcq',
    sharedGroupId: 'me13-q16-17',
    sharedTitle: 'Questions 16–17 · Figure Q.(16–17) Wall-Mounted Open Truss',
    sharedContext:
      'An open plane truss anchored to a rigid vertical wall at 4 pin supports ($j = 10$ total joints, $m = 12$ members) carries downward loads of $1\\text{ kN}$ each at joints $P$, $Q$, and $R$. Questions 16–17 refer to this truss.',
    diagram: 'me13-q16-17',
    diagramLabel: 'Figure Q.(16–17) · Wall-Mounted Open Truss (4 Wall Pins)',
    diagramAlt:
      'Wall-mounted open truss anchored at 4 fixed wall supports with sloping chord ABNR, horizontal and vertical members forming rectangular and triangular bays, and 1 kN downward loads at P, Q, and R.',
    givenData: Q16_17_GIVEN,
    text: "What's the tensile force in member AB of the truss in the figure above?",
    opts: [
      '$2/\\sqrt{3}\\text{ kN}$',
      '$6/\\sqrt{3}\\text{ kN}$',
      '$2\\text{ kN}$',
      '$6\\text{ kN}$',
      '$12\\text{ kN}$'
    ],
    ans: 1,
    hints: [
      'Make a vertical section cut right alongside the supporting wall, slicing through all 4 members connected to the wall.',
      'Notice that the 3 lower wall-connected members are purely horizontal, so ONLY inclined member $AB$ can resist the total vertical load of the entire truss!',
      'Write vertical equilibrium for the entire truss: $T_{AB}\\sin\\theta = 1 + 1 + 1 = 3\\text{ kN}$; with $\\theta = 60^\\circ$, compute $T_{AB} = 3/\\sin 60^\\circ$.'
    ],
    exp:
      'Take a vertical section cut immediately adjacent to the vertical wall, cutting inclined top member $AB$ and the three horizontal wall-attached members.<br>' +
      'Since all three lower cut members are purely horizontal, inclined member $AB$ carries <strong>100% of the vertical load</strong> of the entire truss:<br>' +
      '$$\\sum F_y = 0: \\quad T_{AB}\\sin\\theta = 1 + 1 + 1 = 3\\text{ kN} \\implies T_{AB} = \\frac{3}{\\sin\\theta}$$<br>' +
      'With the steep chord inclination $\\theta = 60^\\circ$ ($\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$):<br>' +
      '$$T_{AB} = \\frac{3}{\\sqrt{3}/2} = \\mathbf{\\frac{6}{\\sqrt{3}}\\text{ kN}} \\;(= 2\\sqrt{3}\\text{ kN}\\text{ tension})$$<br>' +
      'Hence <strong>(B)</strong> is correct.<br><br>' +
      '<em>Source-PDF Omission Note:</em> The handwritten question scan omitted the label $A$ at the top wall pin and the chord angle $\\theta = 60^\\circ$ (which caused the Answer PDF to write "$3/\\sin\\theta$" on page 4 and "$T = 6/\\sqrt{3}$" on page 6), and also duplicated "$6/\\sqrt{3}\\text{ kN}$" across options (a) and (b) where the lower-chord distractor $2/\\sqrt{3}\\text{ kN}$ ($= 1/\\sin 60^\\circ$) pairs with (c) $2\\text{ kN}$ ($= 1/\\sin 30^\\circ$).'
  },
  {
    id: 'ME13-Q18',
    numberLabel: 'Q18',
    year: '2014 · 13 Batch',
    unit: 'Trusses · Method of Joints',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.18 · Truss X vs Truss Y Analysis',
    kind: 'mcq',
    diagram: 'me13-q18',
    diagramLabel: 'Figure Q.18 · Truss X (Pratt) and Truss Y (Howe)',
    diagramAlt:
      'Two 4-bay parallel-chord trusses (span 4 m, depth 1 m) carrying top nodal loads 0.5, 1, 1, 1, 0.5 kN: Truss X has Pratt diagonals sloping down toward center; Truss Y has Howe diagonals sloping up toward center.',
    givenData: [
      '4 bays of $1\\text{ m} \\times 1\\text{ m}$ each',
      'Top nodal loads: $\\tfrac{1}{2}, 1, 1, 1, \\tfrac{1}{2}\\text{ kN}$ (total $4\\text{ kN}$)',
      'Support reactions: $R_L = R_R = 2\\text{ kN}$ vertical'
    ],
    text: 'Which of the following statements is wrong about Truss X & Truss Y in the figure?',
    opts: [
      'All members in Truss X have non-zero forces',
      'Top chord members in Truss Y have smaller forces than similar members in Truss X',
      'Bottom chord members in Truss X have smaller forces than similar members in Truss Y',
      'One web member in Truss Y can be removed without disturbing equilibrium',
      'Truss X has shorter compression web members than Truss Y'
    ],
    ans: 0,
    hints: [
      'Inspect the bottom-left and bottom-right corner support joints in Truss X: only the end vertical post and the end bottom-chord member meet there!',
      'Because the support reaction at the bottom corner is purely vertical ($2\\text{ kN}$, zero horizontal load), horizontal equilibrium $\\sum F_x = 0$ immediately gives the end bottom-chord force in Truss X.',
      'Check the center vertical of Truss Y (bottom center joint has no external load and no diagonals attached) and compare chord forces bay-by-bay to confirm (B)–(E) are all true.'
    ],
    exp:
      '<strong>Statement (A) is WRONG:</strong> At both bottom corner support joints of <strong>Truss X</strong>, only two members meet — the end vertical post and the end bottom-chord member — under a purely vertical support reaction ($2\\text{ kN}$, zero horizontal force). Applying $\\sum F_x = 0$ shows that <strong>both end bottom-chord members in Truss X are zero-force members</strong>.<br><br>' +
      'Exact member-force verification of statements (B)–(E):<br>' +
      '• <strong>(B) True:</strong> Top-chord compressive forces across the 4 bays are $(1.5, 2.0, 2.0, 1.5)\\text{ kN}$ in Truss X vs. $(0, 1.5, 1.5, 0)\\text{ kN}$ in Truss Y — smaller in Truss Y in every bay.<br>' +
      '• <strong>(C) True:</strong> Bottom-chord tensile forces across the 4 bays are $(0, 1.5, 1.5, 0)\\text{ kN}$ in Truss X vs. $(1.5, 2.0, 2.0, 1.5)\\text{ kN}$ in Truss Y — smaller in Truss X in every bay.<br>' +
      '• <strong>(D) True:</strong> In Truss Y, the bottom midspan joint connects only two collinear bottom chords and the central vertical post with no external load, so the central vertical is a zero-force web member and can be removed without disturbing equilibrium.<br>' +
      '• <strong>(E) True:</strong> Truss X (Pratt) puts its shorter $1\\text{ m}$ verticals in compression and its longer $\\sqrt{2}\\text{ m}$ diagonals in tension, whereas Truss Y (Howe) puts its longer $\\sqrt{2}\\text{ m}$ diagonals in compression.<br><br>' +
      '<em>Discrepancy Note:</em> The handwritten Answer PDF erroneously marked (D) as wrong; however, the center vertical of Truss Y is undeniably a zero-force member, while (A) is demonstrably false.'
  },
  {
    id: 'ME13-Q19',
    numberLabel: 'Q19',
    year: '2014 · 13 Batch',
    unit: 'Trusses · Method of Sections',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.(19–20) · Permissible Section Cuts',
    kind: 'mcq',
    sharedGroupId: 'me13-q19-20',
    sharedTitle: 'Questions 19–20 · Figure Q.(19–20) Symmetrical Roof Truss',
    sharedContext:
      'A symmetrical pitched roof truss $ABCDEFGH$ supported at $A$ and $E$ carries downward loads $W$, $2W$, and $W$ at bottom joints $H$, $G$, and $F$ respectively. Members $BH$, $CG$, and $DF$ are vertical. Questions 19–20 refer to this truss.',
    diagram: 'me13-q19-20',
    diagramLabel: 'Figure Q.(19–20) · Symmetrical Roof Truss with Section Cuts 1–5',
    diagramAlt:
      'Symmetrical roof truss ABCDEFGH with vertical members BH, CG, DF, diagonals BG, DG, downward loads W, 2W, W at H, G, F, and five dashed section cuts labeled 1 to 5.',
    givenData: Q19_20_GIVEN,
    text: 'The figure shows a truss supported at A & E & loaded at F, G & H. Truss members BH, CG, DF are vertical. If the method of sections is to be used to find the force in FG, which of the cuts through the truss in the figure is not permissible?',
    opts: ['Cut 1', 'Cut 2', 'Cut 3', 'Cut 4', 'Cut 5'],
    ans: 3,
    hints: [
      'In 2-D statics, a single free-body section provides only 3 independent equilibrium equations ($\\sum F_x = 0$, $\\sum F_y = 0$, $\\sum M = 0$).',
      'Check Cuts 1, 2, 3, and 5: Cut 1 cuts 2 members ($DE, FE$, and $F_{FG} = F_{FE}$); Cut 2 cuts $DE, DF, FG$; Cut 3 cuts $CD, DG, FG$; Cut 5 cuts $BC, BG, HG$ (symmetry gives $F_{FG} = F_{HG}$).',
      'Trace Cut 4 carefully: it slices through FOUR members — $BC$, $CG$ (above $G$), $DG$, and $FG$ — with the three unwanted members neither concurrent nor parallel.'
    ],
    exp:
      'Examine each dashed cut in Figure Q.(19–20):<br>' +
      '• <strong>Cut 1 (Permissible):</strong> Slices 2 members ($DE, FE$), giving $F_{FE}$; since $DF$ is vertical with no horizontal force at $F$, $F_{FG} = F_{FE}$.<br>' +
      '• <strong>Cut 2 (Permissible):</strong> Slices 3 members ($DE, DF, FG$); taking $\\sum M_D = 0$ isolates $F_{FG}$ directly.<br>' +
      '• <strong>Cut 3 (Permissible):</strong> Slices 3 members ($CD, DG, FG$); taking $\\sum M_D = 0$ isolates $F_{FG}$ directly.<br>' +
      '• <strong>Cut 5 (Permissible):</strong> Slices 3 members ($BC, BG, HG$); taking $\\sum M_B = 0$ gives $F_{HG}$, and by truss symmetry $F_{FG} = F_{HG}$.<br>' +
      '• <strong>Cut 4 (NOT permissible):</strong> Slices <strong>4 members</strong> ($BC, CG, DG, FG$). Taking $\\sum M_G = 0$ finds $F_{BC}$, leaving 3 concurrent unknowns ($CG, DG, FG$) at $G$ with only 2 remaining equations ($\\sum F_x = 0, \\sum F_y = 0$). Hence $F_{FG}$ cannot be solved from Cut 4 alone — <strong>(D)</strong>.<br><br>' +
      '<em>Discrepancy Note:</em> The handwritten Answer PDF marked (C) Cut 3, which is incorrect because Cut 3 slices only 3 members ($CD, DG, FG$) and yields $F_{FG}$ cleanly via $\\sum M_D = 0$.'
  },
  {
    id: 'ME13-Q20',
    numberLabel: 'Q20',
    year: '2014 · 13 Batch',
    unit: 'Trusses · Method of Sections',
    section: 'Section A · Statics (MCQ)',
    layoutTag: 'Fig Q.(19–20) · Force in Member FG',
    kind: 'mcq',
    sharedGroupId: 'me13-q19-20',
    sharedTitle: 'Questions 19–20 · Figure Q.(19–20) Symmetrical Roof Truss',
    sharedContext:
      'A symmetrical pitched roof truss $ABCDEFGH$ supported at $A$ and $E$ carries downward loads $W$, $2W$, and $W$ at bottom joints $H$, $G$, and $F$ respectively. Members $BH$, $CG$, and $DF$ are vertical. Questions 19–20 refer to this truss.',
    diagram: 'me13-q19-20',
    diagramLabel: 'Figure Q.(19–20) · Symmetrical Roof Truss with Section Cuts 1–5',
    diagramAlt:
      'Symmetrical roof truss ABCDEFGH with vertical members BH, CG, DF, diagonals BG, DG, downward loads W, 2W, W at H, G, F, and five dashed section cuts labeled 1 to 5.',
    givenData: Q19_20_GIVEN,
    text: 'What is the force in member FG in the above figure? (Assume tensile forces as positive.)',
    opts: ['$-2W$', '$2W$', '$\\sqrt{2}W$', '$W$', '$2\\sqrt{2}W$'],
    ans: 1,
    hints: [
      'Total downward load is $W + 2W + W = 4W$; by symmetry, the upward support reactions are $R_A = R_E = 2W$.',
      'Use Cut 3 (through $CD, DG, FG$) and isolate the right-hand portion of the truss.',
      'Take moments about joint $D$ (for the $45^\\circ$ pitched truss, height $DF$ equals horizontal distance $FE$): $R_E(FE) - F_{FG}(DF) = 0$.'
    ],
    exp:
      'By symmetry, total load $W + 2W + W = 4W$ divides equally between supports $A$ and $E$: $R_A = R_E = 2W$ upward.<br>' +
      'Using <strong>Cut 3</strong> (slicing $CD$, $DG$, and $FG$) on the right-hand free body and summing moments about joint $D$ (where $CD$, $DG$, and the vertical load $W$ at $F$ all pass through $D$):<br>' +
      'For this $45^\\circ$ pitched truss ($4 \\times 2\\text{ m} = 8\\text{ m}$ span, $4\\text{ m}$ apex height), $DF = FE = 2\\text{ m}$:<br>' +
      '$$\\sum M_D = 0\\;(\\text{CCW +}): \\quad R_E(2) - F_{FG}(2) = 0 \\implies F_{FG} = R_E = \\mathbf{+2W}\\;(\\text{tension})$$<br>' +
      'Hence <strong>(B)</strong> is correct. <em>(Note: The handwritten question scan omitted the $45^\\circ$ / $2\\text{ m} \\times 4, 4\\text{ m}$ truss dimensions, and the handwritten Answer PDF left Q20 blank after assuming a $60^\\circ$ pitch on page 7.)</em>'
  },

  // ===========================================================================
  // SECTION B — DYNAMICS (Q21–Q24, Structured)
  // ===========================================================================
  {
    id: 'ME13-Q21',
    numberLabel: 'Q21',
    year: '2014 · 13 Batch',
    unit: 'Instantaneous Centres',
    section: 'Section B · Dynamics (Structured)',
    layoutTag: 'Dynamics Q1 · Epicyclic Gear Train & IC',
    kind: 'structured',
    diagram: 'me13-q21',
    diagramLabel: 'Figure D.1 · Epicyclic Gear Train (Sun S, Planet P, Lever L)',
    diagramAlt:
      'Epicyclic gear train with sun wheel S of radius 2a rotating clockwise at omega S about fixed pivot O, planet wheel P of radius a centered at A, and carrier lever L rotating clockwise at omega L.',
    givenData: [
      'Sun wheel $S$: radius $R_S = 2a$, rotates CW about fixed axis $O$ at $\\omega_S$',
      'Planet wheel $P$: radius $R_P = a$, centre at $A$ ($OA = 3a$)',
      'Carrier lever $L$: rotates independently CW about $O$ at $\\omega_L$'
    ],
    text: 'The figure shows a part of an epicyclic gear train consisting of a sun wheel $S$ of radius $2a$ (free to rotate about fixed axis $O$) and a planet wheel $P$ of radius $a$. Lever $L$ carries the planet wheel and independently rotates about $O$, as shown. If the absolute angular speeds of the sun wheel and the lever are $\\omega_S$ and $\\omega_L$ (both in clockwise) respectively, answer the following:',
    subParts: [
      {
        label: '(a)',
        diagram: 'me13-q21',
        diagramLabel: 'Figure D.1 · Epicyclic Gear Train',
        diagramAlt: 'Epicyclic gear train with sun S, planet P, and lever L.',
        text: 'Determine the absolute angular speed of the planet wheel $P$.'
      },
      {
        label: '(b)',
        text: 'Hence show that the distance to the instantaneous centre of rotation of planet wheel $P$ from its centre $A$ along the centre line $OA$ is:\n$$\\frac{3a}{3 - 2\\left(\\frac{\\omega_S}{\\omega_L}\\right)}$$'
      },
      {
        label: '(c)',
        text: 'Briefly explain the situation when $\\omega_S = 1.5\\,\\omega_L$.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'Take clockwise as positive. Find the horizontal velocities of planet centre $A$ ($v_A = 3a\\,\\omega_L$) and pitch-point contact $C$ on the sun wheel ($v_C = 2a\\,\\omega_S$).',
      'For planet wheel $P$ rotating CW at $\\omega_P$, the no-slip velocity relation between $A$ and bottom point $C$ (distance $a$ below $A$) is $v_C = v_A - \\omega_P a$, yielding $\\omega_P = 3\\omega_L - 2\\omega_S$.',
      'Locate instantaneous centre $I$ along $OA$ at distance $x$ below $A$ where $v_I = v_A - \\omega_P x = 0$, then examine $\\omega_P$ and $x$ when $\\omega_S = 1.5\\,\\omega_L$.'
    ],
    exp:
      '<strong>(a) Absolute Angular Speed $\\omega_P$ of Planet Wheel $P$:</strong><br>' +
      'Take <strong>clockwise (CW)</strong> angular velocity as positive and horizontal velocity to the right as positive. Let $C$ be the pitch-point mesh between sun gear $S$ and planet gear $P$ along vertical line $OA$ ($OC = 2a$, $CA = a$, $OA = 3a$):<br>' +
      '• Velocity of planet centre $A$ (carried by lever $L$):<br>$$v_A = \\omega_L \\cdot OA = 3a\\,\\omega_L \\quad (\\rightarrow)$$<br>' +
      '• Velocity of pitch contact point $C$ on sun wheel $S$ (no slip with planet wheel $P$):<br>$$v_C = \\omega_S \\cdot OC = 2a\\,\\omega_S \\quad (\\rightarrow)$$<br>' +
      '• Rigid-body kinematics of planet wheel $P$ (centre $A$, bottom point $C$ at distance $a$ below $A$, assuming $\\omega_P$ clockwise):<br>' +
      '$$v_C = v_A - \\omega_P a \\implies 2a\\,\\omega_S = 3a\\,\\omega_L - \\omega_P a \\implies \\mathbf{\\omega_P = 3\\omega_L - 2\\omega_S\\;(\\text{clockwise})}$$<br>' +
      '<em>(Cross-check via Willis relative-velocity equation: $\\dfrac{\\omega_P - \\omega_L}{\\omega_S - \\omega_L} = -\\dfrac{R_S}{R_P} = -\\dfrac{2a}{a} = -2 \\implies \\omega_P = 3\\omega_L - 2\\omega_S$.)</em><br><br>' +
      '<strong>(b) Instantaneous Centre $I$ of Planet Wheel $P$:</strong><br>' +
      'Since both $\\mathbf{v}_A$ and $\\mathbf{v}_C$ are horizontal (perpendicular to $OA$), the instantaneous centre $I$ lies on their common perpendicular — the centre line $OA$. Let $x$ be the distance from centre $A$ to $I$, measured downward towards $O$ along $OA$. Setting the velocity at $I$ to zero:<br>' +
      '$$v_I = v_A - \\omega_P x = 0 \\implies x = \\frac{v_A}{\\omega_P} = \\frac{3a\\,\\omega_L}{3\\omega_L - 2\\omega_S} = \\mathbf{\\frac{3a}{3 - 2\\left(\\frac{\\omega_S}{\\omega_L}\\right)}}$$<br>' +
      '<em>(Equivalently, by similar velocity triangles: $\\dfrac{x}{x - a} = \\dfrac{v_A}{v_C} = \\dfrac{3a\\,\\omega_L}{2a\\,\\omega_S} \\implies x = \\dfrac{3a}{3 - 2(\\omega_S/\\omega_L)}$.)</em><br><br>' +
      '<strong>(c) Situation when $\\omega_S = 1.5\\,\\omega_L$:</strong><br>' +
      'Substituting $\\frac{\\omega_S}{\\omega_L} = 1.5 = \\frac{3}{2}$:<br>' +
      '• Absolute angular velocity of the planet wheel becomes $\\omega_P = 3\\omega_L - 2(1.5\\,\\omega_L) = \\mathbf{0\\text{ rad/s}}$.<br>' +
      '• Velocity at contact point $C$ equals $v_C = 2a(1.5\\,\\omega_L) = 3a\\,\\omega_L = v_A$ — every point on planet wheel $P$ has the exact same instantaneous velocity.<br>' +
      '• The instantaneous centre distance $x = \\frac{3a}{3 - 3} \\to \\mathbf{\\infty}$.<br>' +
      '• <strong>Physical motion:</strong> Planet wheel $P$ undergoes <strong>pure curvilinear translation</strong> (zero absolute rotation about its own axis — it maintains a constant spatial orientation like a Ferris-wheel cabin while its centre $A$ orbits $O$ in a circle of radius $3a$ at speed $3a\\,\\omega_L$).<br>' +
      '<em>(Note: In the handwritten question scan, "1.5" is written slightly closed like "1.8", but the denominator $3 - 2(\\omega_S/\\omega_L)$ vanishes specifically at $1.5$, as confirmed by the Answer PDF.)</em>'
  },
  {
    id: 'ME13-Q22',
    numberLabel: 'Q22',
    year: '2014 · 13 Batch',
    unit: 'Planar Mechanisms & Kinematics',
    section: 'Section B · Dynamics (Structured)',
    layoutTag: 'Dynamics Q2 · 2-Finger Robot Gripper Mobility',
    kind: 'structured',
    diagram: 'me13-q22',
    diagramLabel: 'Figure D.2 · Schematic Diagram of 2-Finger Robot Gripper',
    diagramAlt:
      '2-finger robot gripper mechanism showing fixed frame 1, driver gear 2, driven gears 3 and 6 with rigidly fitted extended arms, gripper fingers 4 and 7, and parallel guide links 5 and 8.',
    givenData: [
      'Links: 1-Frame, 2-Driver gear, 3 & 6-Driven gears with rigid extended links',
      '4 & 7-Gripper fingers, 5 & 8-Parallel guide links',
      'Gruebler–Kutzbach equation: $F = 3(n - 1) - 2j_1 - j_2$'
    ],
    text: 'The figure shows a schematic representation of a 2-finger robot gripper mechanism. Driver gear wheel (2) and driven gear wheels (6 & 3) are mounted on a fixed frame (1) as shown. Extended links rigidly fitted to the driven gear wheels are pivoted with the links (4 & 7).',
    subParts: [
      {
        label: '(a)',
        diagram: 'me13-q22',
        diagramLabel: 'Figure D.2 · 2-Finger Robot Gripper',
        diagramAlt: 'Schematic diagram of 2-finger robot gripper mechanism with links 1 through 8.',
        text: 'State the nature of all kinematic pairs of the mechanism (clearly distinguishing lower/primary pairs and higher pairs).'
      },
      {
        label: '(b)',
        text: "Use Gruebler's equation to check the overall degrees of freedom (mobility) of the mechanism and comment on its kinematic constraint."
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'Count all rigid kinematic links carefully: the extended arms are rigidly fitted to driven gears 3 and 6, so they form single links 3 and 6 — giving $n = 8$ links total (1 through 8).',
      'List every revolute (turning/pin) joint as a lower pair ($j_1$): 5 pivots on fixed frame 1 plus 4 moving pivots on the two gripper fingers.',
      'Identify the two gear-tooth meshing contacts as higher pairs ($j_2 = 2$), then substitute $n = 8, j_1 = 9, j_2 = 2$ into $F = 3(n - 1) - 2j_1 - j_2$.'
    ],
    exp:
      '<strong>(a) Identification of Kinematic Links &amp; Pairs:</strong><br>' +
      'Since the extended arms are <em>rigidly</em> fitted to driven gears (3) and (6), each gear-plus-arm acts as a single rigid link. The total number of links is <strong>$n = 8$</strong>:<br>' +
      '• <strong>1</strong>: Fixed frame &nbsp;|&nbsp; <strong>2</strong>: Driver gear wheel &nbsp;|&nbsp; <strong>3</strong>: Right driven gear + extended arm &nbsp;|&nbsp; <strong>4</strong>: Right gripper finger<br>' +
      '• <strong>5</strong>: Right guide link &nbsp;|&nbsp; <strong>6</strong>: Left driven gear + extended arm &nbsp;|&nbsp; <strong>7</strong>: Left gripper finger &nbsp;|&nbsp; <strong>8</strong>: Left guide link.<br><br>' +
      '<strong>Lower (Primary) Pairs — $j_1 = 9$ (all binary revolute / turning pin pairs, 1 DOF each):</strong><br>' +
      '• Pivots on fixed frame (1): <strong>(1, 2)</strong>, <strong>(1, 3)</strong>, <strong>(1, 6)</strong>, <strong>(1, 5)</strong>, <strong>(1, 8)</strong> — 5 revolute pairs.<br>' +
      '• Moving pivots on fingers: <strong>(3, 4)</strong>, <strong>(5, 4)</strong>, <strong>(6, 7)</strong>, <strong>(8, 7)</strong> — 4 revolute pairs.<br>' +
      'Total lower pairs: $j_1 = 5 + 4 = \\mathbf{9}$.<br><br>' +
      '<strong>Higher Pairs — $j_2 = 2$ (gear-tooth rolling/sliding line contact, 2 DOF each):</strong><br>' +
      '• <strong>(2, 3)</strong>: Gear mesh between driver gear (2) and right driven gear (3).<br>' +
      '• <strong>(3, 6)</strong>: Gear mesh between right driven gear (3) and left driven gear (6).<br>' +
      'Total higher pairs: $j_2 = \\mathbf{2}$.<br><br>' +
      '<strong>(b) Gruebler’s Mobility Check:</strong><br>' +
      '$$F = 3(n - 1) - 2j_1 - j_2 = 3(8 - 1) - 2(9) - 2 = 21 - 18 - 2 = \\mathbf{1}$$<br>' +
      '<strong>Conclusion:</strong> Because $F = 1$, the robot gripper is a <strong>fully constrained, single-degree-of-freedom mechanism</strong>. A single actuator input driving gear (2) uniquely produces synchronized, symmetric parallel opening and closing of both gripper fingers (4) and (7).'
  },
  {
    id: 'ME13-Q23',
    numberLabel: 'Q23',
    year: '2014 · 13 Batch',
    unit: 'Coriolis Acceleration',
    section: 'Section B · Dynamics (Structured)',
    layoutTag: 'Dynamics Q3 · Rotating Arm & Hydraulic Actuator',
    kind: 'structured',
    diagram: 'me13-q23',
    diagramLabel: 'Figure D.3 · Rotating Arm OA & Hydraulic Cylinder Actuator AB',
    diagramAlt:
      'Vertical arm OA of length 0.25 m rotating anticlockwise at 0.1 rad/s rigidly carrying a horizontal hydraulic cylinder whose actuator rod AB of effective length 0.8 m slides inwards to the right at 0.3 m/s relative to the cylinder.',
    givenData: [
      'Arm radius $OA = 0.25\\text{ m}$ (vertical upward at instant shown)',
      'Angular speed $\\omega = 0.1\\text{ rad/s}$ anticlockwise (constant $\\Rightarrow \\alpha = 0$)',
      'Actuator rod $AB = 0.8\\text{ m}$ (horizontal left from $A$)',
      'Sliding speed $v_{\\text{rel}} = 0.3\\text{ m/s}$ inwards (right, uniform $\\Rightarrow a_{\\text{rel}} = 0$)'
    ],
    text: 'The hydraulic cylinder shown in the figure is rigidly fitted to an arm of effective radius $OA = 0.25\\text{ m}$ which rotates anticlockwise at a constant speed of $\\omega = 0.1\\text{ rad/s}$. At the instant shown, the actuator rod is of effective length $AB = 0.8\\text{ m}$ and is sliding inwards at a uniform speed of $v = 0.3\\text{ m/s}$ relative to the cylinder.\nFor the instant shown, sketching velocity and acceleration diagrams or by other methods, determine the following.\nYou may assume the following expressions, with usual notations, for the radial & transverse components of velocity & acceleration of a point in plane polar coordinates:\n$$v_r = \\dot{r}, \\quad v_\\theta = \\dot{\\theta} \\times r, \\quad a_r = \\ddot{r} + \\dot{\\theta} \\times (\\dot{\\theta} \\times r), \\quad a_\\theta = \\ddot{\\theta} \\times r + 2\\dot{\\theta} \\times \\dot{r}$$',
    subParts: [
      {
        label: '(1)',
        diagram: 'me13-q23',
        diagramLabel: 'Figure D.3 · Rotating Arm & Hydraulic Cylinder',
        diagramAlt: 'Arm OA rotating anticlockwise carrying horizontal hydraulic cylinder with actuator rod AB sliding inwards.',
        text: 'Determine the absolute velocity of point $B$ (magnitude and direction).'
      },
      {
        label: '(2)',
        text: 'Determine the absolute acceleration of point $B$ (magnitude and direction).'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'Because the cylinder is rigidly attached to arm $OA$, the entire cylinder rotates anticlockwise about $O$ at constant $\\boldsymbol{\\omega} = +0.1\\,\\hat{\\mathbf{k}}\\text{ rad/s}$ ($\\boldsymbol{\\alpha} = \\mathbf{0}$).',
      'For (1), combine $\\mathbf{v}_A = -0.025\\,\\hat{\\mathbf{i}}$ (left), $\\mathbf{v}_{B\'/A} = -0.08\\,\\hat{\\mathbf{j}}$ (down), and relative inward sliding $\\mathbf{v}_{B/B\'} = +0.3\\,\\hat{\\mathbf{i}}$ (right).',
      'For (2), include ALL THREE non-zero acceleration terms: centripetal $\\mathbf{a}_A = -0.0025\\,\\hat{\\mathbf{j}}$ (down), centripetal $\\mathbf{a}_{B\'/A}^n = +0.008\\,\\hat{\\mathbf{i}}$ (right), AND the Coriolis acceleration $\\mathbf{a}_c = 2\\boldsymbol{\\omega} \\times \\mathbf{v}_{\\text{rel}} = +0.06\\,\\hat{\\mathbf{j}}$ (up)!'
    ],
    exp:
      'Set Cartesian axes at fixed pivot $O$ with $+x$ ($\\hat{\\mathbf{i}}$) to the right, $+y$ ($\\hat{\\mathbf{j}}$) upward, and $+z$ ($\\hat{\\mathbf{k}}$) anticlockwise out of the page. Let $B\'$ be the coincident point fixed to the cylinder at the instantaneous location of $B$. Since the cylinder is rigidly fitted to arm $OA$:<br>' +
      '• $\\boldsymbol{\\omega} = +0.1\\,\\hat{\\mathbf{k}}\\text{ rad/s}$, $\\boldsymbol{\\alpha} = \\mathbf{0}$ (constant angular speed).<br>' +
      '• $\\mathbf{r}_A = 0.25\\,\\hat{\\mathbf{j}}\\text{ m}$, $\\mathbf{r}_{B/A} = -0.8\\,\\hat{\\mathbf{i}}\\text{ m} \\implies \\mathbf{r}_B = -0.8\\,\\hat{\\mathbf{i}} + 0.25\\,\\hat{\\mathbf{j}}\\text{ m}$.<br>' +
      '• Relative inward sliding velocity &amp; acceleration: $\\mathbf{v}_{B/B\'} = +0.3\\,\\hat{\\mathbf{i}}\\text{ m/s}$ (to the right), $\\mathbf{a}_{B/B\'}^r = \\mathbf{0}$ (uniform speed).<br><br>' +
      '<strong>(1) Absolute Velocity of Point $B$:</strong><br>' +
      'Using $\\mathbf{v}_B = \\mathbf{v}_A + \\mathbf{v}_{B\'/A} + \\mathbf{v}_{B/B\'}$:<br>' +
      '• $\\mathbf{v}_A = \\boldsymbol{\\omega} \\times \\mathbf{r}_A = (0.1\\,\\hat{\\mathbf{k}}) \\times (0.25\\,\\hat{\\mathbf{j}}) = -0.025\\,\\hat{\\mathbf{i}}\\text{ m/s}$ (left).<br>' +
      '• $\\mathbf{v}_{B\'/A} = \\boldsymbol{\\omega} \\times \\mathbf{r}_{B/A} = (0.1\\,\\hat{\\mathbf{k}}) \\times (-0.8\\,\\hat{\\mathbf{i}}) = -0.08\\,\\hat{\\mathbf{j}}\\text{ m/s}$ (down).<br>' +
      '• $\\mathbf{v}_{B/B\'} = +0.300\\,\\hat{\\mathbf{i}}\\text{ m/s}$ (right).<br>' +
      'Summing components:<br>' +
      '$$\\mathbf{v}_B = (-0.025 + 0.300)\\,\\hat{\\mathbf{i}} - 0.08\\,\\hat{\\mathbf{j}} = \\mathbf{0.275\\,\\hat{\\mathbf{i}} - 0.08\\,\\hat{\\mathbf{j}}\\text{ m/s}}$$<br>' +
      '$$|\\mathbf{v}_B| = \\sqrt{0.275^2 + (-0.08)^2} = \\sqrt{0.082025} = \\mathbf{0.2864\\text{ m/s}}$$<br>' +
      '$$\\theta_v = \\tan^{-1}\\!\\left(\\frac{-0.08}{0.275}\\right) = \\mathbf{16.22^\\circ\\text{ below the }+x\\text{ horizontal (right and down)}}$$<br><br>' +
      '<strong>(2) Absolute Acceleration of Point $B$:</strong><br>' +
      'Using $\\mathbf{a}_B = \\mathbf{a}_A^n + \\mathbf{a}_{B\'/A}^n + \\mathbf{a}_c + \\mathbf{a}_{B/B\'}^r$ (with all tangential terms zero since $\\alpha = 0$ and $a_{\\text{rel}} = 0$):<br>' +
      '1. <strong>Centripetal acceleration of $A$:</strong><br>' +
      '$$\\mathbf{a}_A^n = -\\omega^2\\mathbf{r}_A = -(0.1)^2(0.25\\,\\hat{\\mathbf{j}}) = -0.0025\\,\\hat{\\mathbf{j}}\\text{ m/s}^2\\;(\\text{downward toward }O)$$<br>' +
      '2. <strong>Centripetal acceleration of $B\'$ relative to $A$:</strong><br>' +
      '$$\\mathbf{a}_{B\'/A}^n = -\\omega^2\\mathbf{r}_{B/A} = -(0.1)^2(-0.8\\,\\hat{\\mathbf{i}}) = +0.008\\,\\hat{\\mathbf{i}}\\text{ m/s}^2\\;(\\text{rightward toward }A)$$<br>' +
      '3. <strong>Coriolis acceleration of $B$ relative to $B\'$:</strong><br>' +
      '$$\\mathbf{a}_c = 2\\boldsymbol{\\omega} \\times \\mathbf{v}_{B/B\'} = 2(0.1\\,\\hat{\\mathbf{k}}) \\times (0.3\\,\\hat{\\mathbf{i}}) = \\mathbf{+0.06\\,\\hat{\\mathbf{j}}\\text{ m/s}^2}\\;(\\text{upward})$$<br>' +
      '<em>(Direction check: rotate $\\mathbf{v}_{\\text{rel}}$ [$+x$, right] by $90^\\circ$ in the anticlockwise sense of $\\boldsymbol{\\omega}$ $\\implies$ $+y$, upward!)</em><br><br>' +
      'Summing all acceleration vectors:<br>' +
      '$$\\mathbf{a}_B = 0.008\\,\\hat{\\mathbf{i}} + (-0.0025 + 0.06)\\,\\hat{\\mathbf{j}} = \\mathbf{0.008\\,\\hat{\\mathbf{i}} + 0.0575\\,\\hat{\\mathbf{j}}\\text{ m/s}^2}$$<br>' +
      '$$|\\mathbf{a}_B| = \\sqrt{0.008^2 + 0.0575^2} = \\sqrt{0.00337025} = \\mathbf{0.05805\\text{ m/s}^2 \\approx 0.0581\\text{ m/s}^2}$$<br>' +
      '$$\\theta_a = \\tan^{-1}\\!\\left(\\frac{0.0575}{0.008}\\right) = \\mathbf{82.08^\\circ\\text{ above the }+x\\text{ horizontal (almost vertically upward)}}$$<br><br>' +
      '<em>Major Discrepancy Note (Answer PDF p. 3):</em> The handwritten Answer PDF agreed with part (1) ($v_B = 0.286\\text{ m/s}$), but gave an erroneous $a_B = 0.0286\\text{ m/s}^2$ for part (2) because it completely omitted the dominant Coriolis acceleration ($+0.06\\,\\hat{\\mathbf{j}}\\text{ m/s}^2$) and also miscalculated $0.8 \\times 0.1^2$ as $0.08$ instead of $0.008\\text{ m/s}^2$.'
  },
  {
    id: 'ME13-Q24',
    numberLabel: 'Q24',
    year: '2014 · 13 Batch',
    unit: 'Damped & Forced Vibrations',
    section: 'Section B · Dynamics (Structured)',
    layoutTag: 'Dynamics Q4 · SDOF Magneto-Rheological Suspension',
    kind: 'structured',
    givenData: [
      'Unloaded automobile mass: $m_1 = 1700\\text{ kg}$',
      'Static deflection under $m_1$: $\\delta_{\\text{st}} = 50\\text{ mm} = 0.050\\text{ m}$',
      'Added load (passengers & luggage): $\\Delta m = 300\\text{ kg} \\Rightarrow m_2 = 2000\\text{ kg}$',
      'Initial condition: critically damped ($\\beta_1 = 1$) at $m_1 = 1700\\text{ kg}$',
      '$g = 9.81\\text{ m/s}^2$'
    ],
    text: 'An automobile weighs 1700 kg without passengers and luggage & gives a static deflection of 50 mm under this load.\nA magneto-rheological fluid is used in suspension dampers to change the effective damping coefficient to ensure critical damping condition of the automobile when the load varies.\nAssume the modelling of vertical vibration of the automobile as a single degree of freedom system.',
    subParts: [
      {
        label: '(a)',
        text: 'Calculate the required change of the equivalent damping coefficient of the suspension system for a load of 300 kg.'
      },
      {
        label: '(b)',
        text: 'If the damper is not adjusted for this 300 kg load increment, calculate the damping ratio and the ratio between the amplitudes over one complete cycle of the free oscillations.\nYou may assume the ratio of the amplitudes of damped oscillations in usual notation is given by:\n$$\\frac{a_1}{a_n} = e^{\\frac{2(n - 1)\\pi\\beta}{\\sqrt{1 - \\beta^2}}}$$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'Find equivalent spring stiffness from the unloaded static deflection: $k = m_1 g / \\delta_{\\text{st}} = (1700 \\times 9.81)/0.050 = 333.54\\text{ kN/m}$.',
      'For part (a), compute BOTH critical damping constants $c_1 = 2\\sqrt{k m_1}$ and $c_2 = 2\\sqrt{k m_2}$ (with $m_2 = 2000\\text{ kg}$), then take their difference $\\Delta c = c_2 - c_1$.',
      'For part (b), with $c$ unadjusted at $c_1$, the new damping ratio is $\\beta = c_1 / c_2 = \\sqrt{m_1 / m_2} = \\sqrt{0.85} \\approx 0.922$; substitute $n = 2$ (one full cycle) into $a_1 / a_2 = e^{2\\pi\\beta / \\sqrt{1 - \\beta^2}}$.'
    ],
    exp:
      '<strong>(a) Required Change in Equivalent Damping Coefficient $\\Delta c$:</strong><br>' +
      '1. <strong>Equivalent suspension stiffness $k$:</strong><br>' +
      '$$k = \\frac{m_1 g}{\\delta_{\\text{st}}} = \\frac{1700 \\times 9.81}{50 \\times 10^{-3}} = 333{,}540\\text{ N/m} = 333.54\\text{ kN/m}$$<br>' +
      '2. <strong>Initial critical damping coefficient ($m_1 = 1700\\text{ kg}$, $\\beta = 1$):</strong><br>' +
      '$$c_1 = 2\\sqrt{k m_1} = 2\\sqrt{333{,}540 \\times 1700} = 47{,}624.3\\text{ N}\\cdot\\text{s/m} \\approx 47.624\\text{ kN}\\cdot\\text{s/m}$$<br>' +
      '3. <strong>New critical damping coefficient ($m_2 = 1700 + 300 = 2000\\text{ kg}$, $\\beta = 1$):</strong><br>' +
      '$$c_2 = 2\\sqrt{k m_2} = 2\\sqrt{333{,}540 \\times 2000} = 51{,}655.8\\text{ N}\\cdot\\text{s/m} \\approx 51.656\\text{ kN}\\cdot\\text{s/m}$$<br>' +
      '4. <strong>Required change (increase) in damping coefficient:</strong><br>' +
      '$$\\Delta c = c_2 - c_1 = 51{,}655.8 - 47{,}624.3 = \\mathbf{+4{,}031.5\\text{ N}\\cdot\\text{s/m} \\;(\\approx +4.032\\text{ kN}\\cdot\\text{s/m},\\; +8.47\\%)}$$<br><br>' +
      '<strong>(b) Unadjusted Damper — New Damping Ratio &amp; Amplitude Ratio over One Cycle:</strong><br>' +
      'If $c$ remains at $c_1 = 47.624\\text{ kN}\\cdot\\text{s/m}$ while mass increases to $m_2 = 2000\\text{ kg}$:<br>' +
      '1. <strong>New damping ratio $\\beta$ (i.e., $\\zeta$):</strong><br>' +
      '$$\\beta = \\frac{c_1}{c_2} = \\sqrt{\\frac{m_1}{m_2}} = \\sqrt{\\frac{1700}{2000}} = \\sqrt{0.85} = \\mathbf{0.9220}$$<br>' +
      'Since $\\beta < 1$, the system is now <strong>underdamped</strong>.<br>' +
      '2. <strong>Amplitude ratio over one complete cycle ($n = 2$, so $n - 1 = 1$):</strong><br>' +
      'First compute the logarithmic decrement $\\delta$:<br>' +
      '$$\\delta = \\frac{2\\pi\\beta}{\\sqrt{1 - \\beta^2}} = \\frac{2\\pi\\sqrt{0.85}}{\\sqrt{0.15}} = 2\\pi\\sqrt{\\frac{17}{3}} = 14.957$$<br>' +
      'Therefore, the ratio of consecutive peak amplitudes over one complete cycle is:<br>' +
      '$$\\frac{a_1}{a_2} = e^{\\delta} = e^{14.957} \\approx \\mathbf{3.13 \\times 10^6} \\quad \\left(\\text{equivalently } \\frac{a_2}{a_1} \\approx 3.19 \\times 10^{-7}\\right)$$<br>' +
      '<em>(Because $\\beta = 0.922$ is very close to critical damping, oscillations decay almost instantaneously — by a factor of over 3 million within a single damped cycle!)</em><br><br>' +
      '<em>Discrepancy Note (Answer PDF p. 3):</em> In part (a), the handwritten Answer PDF calculated $c_2 = 51.655\\text{ kN}\\cdot\\text{s/m}$ and stopped without subtracting $c_1 = 47.624\\text{ kN}\\cdot\\text{s/m}$ to obtain the required <em>change</em> $\\Delta c$. In part (b), the handwritten question scan accidentally wrote the exponential $e^{\\frac{2(n-1)\\pi\\beta}{\\sqrt{1-\\beta^2}}}$ as a fraction $\\frac{2(n-1)\\pi\\beta}{e\\sqrt{1-\\beta^2}}$, causing the Answer PDF to stop with "??".'
  }
];
