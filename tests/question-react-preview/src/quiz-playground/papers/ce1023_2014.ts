import type { PlaygroundQuestion } from '../types';

export const CE1023_2014_QUESTIONS: PlaygroundQuestion[] = [
  {
    id: 'CE13-Q1',
    numberLabel: 'Q1',
    year: '2013 Intake · 2014',
    unit: 'Fluid Properties',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Text-Only 4-Opt · Specific Weight',
    givenData: [
      'Relative density $S = 0.8$',
      '$\\rho_w = 1000\\text{ kg/m}^3$',
      '$g = 9.81\\text{ m/s}^2$'
    ],
    text: 'If the relative density of a liquid is 0.8, its specific weight (unit weight) would be:',
    opts: [
      '$800\\text{ kgm}^{-3}$',
      '$7848\\text{ kgm}^{-3}$',
      '$800\\text{ Nm}^{-3}$',
      '$7848\\text{ Nm}^{-3}$'
    ],
    ans: 3,
    hints: [
      'Specific weight (unit weight) $\\gamma$ is weight per unit volume: $\\gamma = \\rho g$.',
      'First obtain the liquid density from its relative density: $\\rho = S \\rho_w = 0.8 \\times 1000 = 800\\text{ kg/m}^3$.',
      'Multiply $\\rho$ by $g = 9.81\\text{ m/s}^2$ and check the SI unit: $(\\text{kg/m}^3)(\\text{m/s}^2) = \\text{N/m}^3$.'
    ],
    exp: 'Specific weight (unit weight) is weight per unit volume, $\\gamma = \\rho g = S \\rho_w g$: $$\\gamma = 0.8 \\times 1000\\text{ kg/m}^3 \\times 9.81\\text{ m/s}^2 = \\mathbf{7848\\text{ Nm}^{-3}}$$ Note that $800\\text{ kgm}^{-3}$ is the mass density $\\rho$, not the specific weight.'
  },
  {
    id: 'CE13-Q2',
    numberLabel: 'Q2',
    year: '2013 Intake · 2014',
    unit: 'Manometry',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Figure 1 · Shared Group (1/2) · Inverted Manometer',
    sharedGroupId: 'ce13_q2_3',
    sharedTitle: 'Questions 2–3 · Inverted U-Tube Air–Water Manometer',
    sharedContext:
      'An inverted manometer is connected between points (1) and (2) in a pipe conveying water as shown in the figure. The density of air in the manometer can be neglected. The values of pressure at (1) and (2) are $P_1$ and $P_2$ respectively.',
    diagram: 'ce13-fig1',
    diagramLabel: 'Figure 1 · Inverted U-Tube Manometer Between Points 1 and 2',
    diagramAlt: 'Inverted U-tube air-water manometer connecting pipe 1 on the lower left and pipe 2 on the right, showing 0.95 m between menisci, 0.4 m from pipe 2 to right meniscus, and 0.15 m elevation rise from pipe 1 to pipe 2.',
    givenData: [
      'Meniscus difference $= 0.95\\text{ m}$',
      'Right water column $= 0.4\\text{ m}$',
      'Elevation rise $z_2 - z_1 = 0.15\\text{ m}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$, $\\rho_{\\text{air}} \\approx 0$'
    ],
    text: 'The pressure difference $(P_1 - P_2)$ is,',
    opts: [
      '$5.4\\text{ kN/m}^2$',
      '$9.3\\text{ kN/m}^2$',
      '$10.8\\text{ kN/m}^2$',
      '$13.2\\text{ kN/m}^2$'
    ],
    ans: 2,
    hints: [
      'Because air density is neglected, the air pressure at the left meniscus equals the air pressure at the right meniscus.',
      'Find the total height of water above point (1) to the left meniscus: $h_1 = 0.15 + 0.40 + 0.95 = 1.50\\text{ m}$, while the water column above point (2) is $h_2 = 0.40\\text{ m}$.',
      'Equate $P_1 - \\rho_w g (1.50) = P_2 - \\rho_w g (0.40)$ so that $P_1 - P_2 = \\rho_w g (1.10)$.'
    ],
    exp: 'Equating pressure across the trapped air pocket (neglecting air density):<br>• Left meniscus pressure: $p_{\\text{air}} = P_1 - \\rho_w g(0.15 + 0.40 + 0.95) = P_1 - 1.50\\,\\rho_w g$<br>• Right meniscus pressure: $p_{\\text{air}} = P_2 - 0.40\\,\\rho_w g$<br><br>Therefore: $$P_1 - P_2 = \\rho_w g(1.50 - 0.40) = 1.10 \\times 1000 \\times 9.81 = 10\\,791\\text{ N/m}^2 \\approx \\mathbf{10.8\\text{ kN/m}^2}$$ <em>Note on Answer PDF:</em> The handwritten Answer PDF selected (b) $9.3\\text{ kN/m}^2$ by writing $P_1 - P_2 = 0.95\\rho_w g$, omitting the $0.15\\text{ m}$ elevation difference between points (1) and (2). Question 3 independently confirms $P_1 - P_2 = 10.8\\text{ kN/m}^2$ because $50.1 - 10.79 + 101.04 = 140.35\\text{ kN/m}^2$ matches Q3 option (c) $140.3\\text{ kN/m}^2$ exactly.'
  },
  {
    id: 'CE13-Q3',
    numberLabel: 'Q3',
    year: '2013 Intake · 2014',
    unit: 'Manometry',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Figure 1 · Shared Group (2/2) · Absolute Pressure at Point 2',
    sharedGroupId: 'ce13_q2_3',
    sharedTitle: 'Questions 2–3 · Inverted U-Tube Air–Water Manometer',
    sharedContext:
      'An inverted manometer is connected between points (1) and (2) in a pipe conveying water as shown in the figure. The density of air in the manometer can be neglected. The values of pressure at (1) and (2) are $P_1$ and $P_2$ respectively.',
    diagram: 'ce13-fig1',
    diagramLabel: 'Figure 1 · Inverted U-Tube Manometer Between Points 1 and 2',
    diagramAlt: 'Inverted U-tube air-water manometer connecting pipe 1 on the lower left and pipe 2 on the right, showing 0.95 m between menisci, 0.4 m from pipe 2 to right meniscus, and 0.15 m elevation rise from pipe 1 to pipe 2.',
    givenData: [
      '$P_{1,\\text{gauge}} = 50.1\\text{ kN/m}^2$',
      '$H_{\\text{atm}} = 10.3\\text{ m}$ of water',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'If the gauge pressure at (1) is $50.1\\text{ kN/m}^2$, the absolute pressure at (2) is:',
    opts: [
      '$39.7\\text{ kN/m}^2$',
      '$66.1\\text{ kN/m}^2$',
      '$140.3\\text{ kN/m}^2$',
      '$164.3\\text{ kN/m}^2$'
    ],
    ans: 2,
    hints: [
      'First find the gauge pressure at point (2) using $P_1 - P_2 = 10.79\\text{ kN/m}^2$ from Question 2.',
      'Convert the atmospheric head $H_{\\text{atm}} = 10.3\\text{ m}$ of water into pressure: $p_{\\text{atm}} = \\rho_w g H_{\\text{atm}} = 101.04\\text{ kN/m}^2$.',
      'Add atmospheric pressure to the gauge pressure at (2): $P_{2,\\text{abs}} = P_{2,\\text{gauge}} + p_{\\text{atm}}$.'
    ],
    exp: 'From Question 2, $P_1 - P_2 = 1.10\\,\\rho_w g = 10.79\\text{ kN/m}^2$, so the gauge pressure at (2) is: $$P_{2,\\text{gauge}} = 50.1 - 10.79 = 39.31\\text{ kN/m}^2$$ Using the given atmospheric head $H_{\\text{atm}} = 10.3\\text{ m}$ of water: $$p_{\\text{atm}} = 1000 \\times 9.81 \\times 10.3 = 101.04\\text{ kN/m}^2$$ Thus the absolute pressure at (2) is: $$P_{2,\\text{abs}} = 39.31 + 101.04 = 140.35\\text{ kN/m}^2 \\approx \\mathbf{140.3\\text{ kN/m}^2}$$ <em>Note on Answer PDF:</em> The Answer PDF also chose (c), though carrying its Q2 value ($9.3\\text{ kN/m}^2$) produced $141.84\\text{ kN/m}^2$ instead of the exact $140.35\\text{ kN/m}^2$.'
  },
  {
    id: 'CE13-Q4',
    numberLabel: 'Q4',
    year: '2013 Intake · 2014',
    unit: 'Curved Surfaces',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Figure 2 · Shared Group (1/3) · Horizontal Hydrostatic Thrust',
    sharedGroupId: 'ce13_q4_6',
    sharedTitle: 'Questions 4–6 · Curved Quadrant Surface in a Water Tank',
    sharedContext:
      'A circular quadrant curved surface of radius $1.2\\text{ m}$ and length $2.0\\text{ m}$ (perpendicular to the plane of the figure) forms the lower corner of a water tank, with the free water surface $2.4\\text{ m}$ above the top edge of the quadrant, as shown in the figure.',
    diagram: 'ce13-fig2',
    diagramLabel: 'Figure 2 · Circular Quadrant Surface of Radius 1.2 m and Length 2.0 m',
    diagramAlt: 'Cross-section of a water tank with a 2.4 m vertical upper wall above a 1.2 m radius circular quadrant corner extending 2.0 m into the page.',
    givenData: [
      'Quadrant radius $R = 1.2\\text{ m}$',
      'Depth above quadrant $h_1 = 2.4\\text{ m}$',
      'Perpendicular length $L = 2.0\\text{ m}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The horizontal component of the hydrostatic thrust on the quadrant is,',
    opts: ['105.9 kN', '70.6 kN', '141.2 kN', '10.8 kN'],
    ans: 1,
    hints: [
      'The horizontal thrust on a curved surface equals the hydrostatic force on its vertical projection.',
      'The vertical projection of the quadrant is a rectangle of height $R = 1.2\\text{ m}$ and width $L = 2.0\\text{ m}$ spanning depths from $2.4\\text{ m}$ to $3.6\\text{ m}$.',
      'Compute $F_H = \\rho_w g \\bar{h} A$ with centroid depth $\\bar{h} = 2.4 + 0.6 = 3.0\\text{ m}$ and $A = 1.2 \\times 2.0 = 2.4\\text{ m}^2$.'
    ],
    exp: 'Projecting the quadrant onto a vertical plane gives a rectangle of height $R = 1.2\\text{ m}$ and length $L = 2.0\\text{ m}$:<br>• Projected area: $A = R \\times L = 1.2 \\times 2.0 = 2.4\\text{ m}^2$<br>• Depth to centroid of projected area: $\\bar{h} = 2.4 + \\frac{1.2}{2} = 3.0\\text{ m}$<br><br>Horizontal component of hydrostatic thrust: $$F_H = \\rho_w g \\bar{h} A = 1000 \\times 9.81 \\times 3.0 \\times 2.4 = 70\\,632\\text{ N} \\approx \\mathbf{70.6\\text{ kN}}$$'
  },
  {
    id: 'CE13-Q5',
    numberLabel: 'Q5',
    year: '2013 Intake · 2014',
    unit: 'Curved Surfaces',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Figure 2 · Shared Group (2/3) · Vertical Hydrostatic Thrust',
    sharedGroupId: 'ce13_q4_6',
    sharedTitle: 'Questions 4–6 · Curved Quadrant Surface in a Water Tank',
    sharedContext:
      'A circular quadrant curved surface of radius $1.2\\text{ m}$ and length $2.0\\text{ m}$ (perpendicular to the plane of the figure) forms the lower corner of a water tank, with the free water surface $2.4\\text{ m}$ above the top edge of the quadrant, as shown in the figure.',
    diagram: 'ce13-fig2',
    diagramLabel: 'Figure 2 · Circular Quadrant Surface of Radius 1.2 m and Length 2.0 m',
    diagramAlt: 'Cross-section of a water tank with a 2.4 m vertical upper wall above a 1.2 m radius circular quadrant corner extending 2.0 m into the page.',
    givenData: [
      'Quadrant radius $R = 1.2\\text{ m}$',
      'Depth above quadrant $h_1 = 2.4\\text{ m}$',
      'Perpendicular length $L = 2.0\\text{ m}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The vertical component of the hydrostatic thrust on the quadrant is,',
    opts: ['78.7 kN', '118.0 kN', '157.3 kN', '187.2 kN'],
    ans: 0,
    hints: [
      'The downward vertical thrust equals the weight of the entire column of water standing directly above the curved quadrant up to the free surface.',
      'Split the cross-sectional area above the quadrant into a $1.2\\text{ m} \\times 2.4\\text{ m}$ rectangle plus a quarter-circle of radius $1.2\\text{ m}$.',
      'Multiply the total cross-sectional area by length $L = 2.0\\text{ m}$ and specific weight $\\rho_w g = 9.81\\text{ kN/m}^3$.'
    ],
    exp: 'The vertical hydrostatic thrust equals the weight of water vertically above the quadrant up to the free surface:<br>• Cross-sectional area above arc: $$A_V = (1.2 \\times 2.4) + \\frac{\\pi (1.2)^2}{4} = 2.88 + 1.131 = 4.011\\text{ m}^2$$ • Vertical thrust over length $L = 2.0\\text{ m}$: $$F_V = \\rho_w g A_V L = 1000 \\times 9.81 \\times 4.011 \\times 2.0 = 78\\,695\\text{ N} \\approx \\mathbf{78.7\\text{ kN}}$$'
  },
  {
    id: 'CE13-Q6',
    numberLabel: 'Q6',
    year: '2013 Intake · 2014',
    unit: 'Curved Surfaces',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Figure 2 · Shared Group (3/3) · Resultant Force Angle',
    sharedGroupId: 'ce13_q4_6',
    sharedTitle: 'Questions 4–6 · Curved Quadrant Surface in a Water Tank',
    sharedContext:
      'A circular quadrant curved surface of radius $1.2\\text{ m}$ and length $2.0\\text{ m}$ (perpendicular to the plane of the figure) forms the lower corner of a water tank, with the free water surface $2.4\\text{ m}$ above the top edge of the quadrant, as shown in the figure.',
    diagram: 'ce13-fig2',
    diagramLabel: 'Figure 2 · Circular Quadrant Surface of Radius 1.2 m and Length 2.0 m',
    diagramAlt: 'Cross-section of a water tank with a 2.4 m vertical upper wall above a 1.2 m radius circular quadrant corner extending 2.0 m into the page.',
    givenData: [
      '$F_H = 70.63\\text{ kN}$ (from Q4)',
      '$F_V = 78.70\\text{ kN}$ (from Q5)'
    ],
    text: 'The angle (with the horizontal plane) of the resultant hydrostatic thrust on the quadrant is:',
    opts: ['$48^\\circ$', '$24^\\circ$', '$36^\\circ$', '$60^\\circ$'],
    ans: 0,
    hints: [
      'Use the horizontal ($F_H$) and vertical ($F_V$) thrust components found in Questions 4 and 5.',
      'The angle $\\theta$ between the resultant force vector and the horizontal plane satisfies $\\tan\\theta = F_V / F_H$.',
      'Compute $\\arctan(78.7 / 70.6)$.'
    ],
    exp: 'Using $F_H = 70.63\\text{ kN}$ and $F_V = 78.70\\text{ kN}$ from Questions 4 and 5: $$\\tan\\theta = \\frac{F_V}{F_H} = \\frac{78.70}{70.63} = 1.1142$$ $$\\theta = \\arctan(1.1142) = 48.09^\\circ \\approx \\mathbf{48^\\circ}$$'
  },
  {
    id: 'CE13-Q7',
    numberLabel: 'Q7',
    year: '2013 Intake · 2014',
    unit: 'Buoyancy & Stability',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Text-Only 4-Opt · Submerged Equilibrium',
    text: 'The equilibrium of an unsupported object fully submerged in a fluid depends on,',
    opts: [
      'The density of the object & the density of the fluid',
      'The density of the object & the acceleration due to gravity',
      'The density of the fluid & the acceleration due to gravity',
      'None of the above.'
    ],
    ans: 0,
    hints: [
      'Compare the two vertical forces acting on a fully submerged object of volume $V$: downward weight $W$ and upward buoyancy $F_B$.',
      'Write $W = \\rho_{\\text{obj}} V g$ and $F_B = \\rho_{\\text{fluid}} V g$.',
      'Notice that both $V$ and $g$ cancel out in the equilibrium condition $W = F_B$.'
    ],
    exp: 'For an unsupported body of volume $V$ fully submerged in a fluid, the downward weight is $W = \\rho_{\\text{obj}} V g$ and the upward buoyant force is $F_B = \\rho_{\\text{fluid}} V g$. Vertical equilibrium requires: $$\\rho_{\\text{obj}} V g = \\rho_{\\text{fluid}} V g \\implies \\rho_{\\text{obj}} = \\rho_{\\text{fluid}}$$ Both $V$ and $g$ cancel out, so equilibrium depends solely on <strong>the density of the object and the density of the fluid</strong>.'
  },
  {
    id: 'CE13-Q8',
    numberLabel: 'Q8',
    year: '2013 Intake · 2014',
    unit: 'Buoyancy & Stability',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Symbolic 4-Opt · Floating Cylinder Stability',
    givenData: [
      'Relative density $S < 1$',
      'Diameter $D$, height $H$',
      '$I_{\\text{circle}} = \\pi r^4 / 4$'
    ],
    text: 'A homogeneous circular cylinder of relative density (specific gravity) $S$ ($S < 1$), diameter $D$ and height $H$ is floating in water with its axis vertically. The condition for stable equilibrium is,\n(Note: the 2nd moment of area of a circle of radius $r$ about its diameter is $\\pi r^4 / 4$)',
    opts: [
      '$D > H\\sqrt{8S(1 - S)}$',
      '$D > S\\sqrt{2H(1 - H)}$',
      '$D > S\\sqrt{8H(1 - S)}$',
      '$D > H\\sqrt{4S(1 - S)}$'
    ],
    ans: 0,
    hints: [
      'Find the submerged depth $x$ from buoyancy: $x = S H$, so $KB = SH/2$ and $KG = H/2$, giving $BG = \\frac{H}{2}(1 - S)$.',
      'Calculate metacentric radius $BM = I / V_{\\text{sub}} = \\frac{\\pi(D/2)^4 / 4}{\\pi(D/2)^2 (SH)} = \\frac{D^2}{16 S H}$.',
      'For stable equilibrium require $GM = BM - BG > 0$ and solve for $D$.'
    ],
    exp: 'For a homogeneous cylinder floating vertically in water:<br>• Submerged depth: $x = S H$, displaced volume $V = \\frac{\\pi D^2}{4}(S H)$<br>• Center of buoyancy height: $KB = \\frac{S H}{2}$; center of gravity height: $KG = \\frac{H}{2}$<br>• Distance $BG = KG - KB = \\frac{H}{2}(1 - S)$<br>• Metacentric radius: $$BM = \\frac{I}{V} = \\frac{\\pi (D/2)^4 / 4}{\\pi (D/2)^2 (S H)} = \\frac{D^2}{16 S H}$$ Stable equilibrium requires $GM = BM - BG > 0$: $$\\frac{D^2}{16 S H} > \\frac{H(1 - S)}{2} \\implies D^2 > 8 S (1 - S) H^2 \\implies \\mathbf{D > H\\sqrt{8S(1 - S)}}$$'
  },
  {
    id: 'CE13-Q9',
    numberLabel: 'Q9',
    year: '2013 Intake · 2014',
    unit: 'Buoyancy & Stability',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Figure 3 · Two-Fluid Interface Buoyancy',
    diagram: 'ce13-fig3',
    diagramLabel: 'Figure 3 · Stainless Steel Block at Water–Mercury Interface',
    diagramAlt: 'Uniform rectangular steel block (S = 7.65) floating at a horizontal water-mercury interface with height a in water and height b in mercury (S = 13.55).',
    givenData: [
      '$S_{\\text{steel}} = 7.65$',
      '$S_{\\text{Hg}} = 13.55$',
      '$S_{\\text{water}} = 1.0$'
    ],
    text: 'A uniform block of stainless steel with relative density 7.65 is floating in equilibrium at a Hg–water interface, as shown in the figure. If the relative density of Hg is 13.55, the ratio $(a/b)$ is:',
    opts: ['0.872', '0.887', '0.895', '0.902'],
    ans: 1,
    hints: [
      'Equate the weight of the block to the sum of the buoyant forces from the water layer (depth $a$) and the mercury layer (depth $b$).',
      'Cross-sectional area $A$, $\\rho_w$, and $g$ cancel out, leaving $(a + b) S_{\\text{steel}} = a (1) + b S_{\\text{Hg}}$.',
      'Divide through by $b$ and solve for $a/b = (S_{\\text{Hg}} - S_{\\text{steel}}) / (S_{\\text{steel}} - 1)$.'
    ],
    exp: 'For vertical equilibrium of the uniform block of cross-sectional area $A$: $$A(a + b) S_{\\text{steel}} \\rho_w g = A a (1)\\rho_w g + A b S_{\\text{Hg}} \\rho_w g$$ Cancelling $A\\rho_w g$ and dividing by $b$: $$\\left(\\frac{a}{b} + 1\\right)(7.65) = \\frac{a}{b} + 13.55 \\implies \\frac{a}{b}(7.65 - 1) = 13.55 - 7.65$$ $$\\frac{a}{b} = \\frac{5.90}{6.65} = 0.8872 \\approx \\mathbf{0.887}$$'
  },
  {
    id: 'CE13-Q10',
    numberLabel: 'Q10',
    year: '2013 Intake · 2014',
    unit: 'Hydrostatics',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Shared Context (1/3) · Accelerating Tank Spill Limit',
    sharedGroupId: 'ce13_q10_12',
    sharedTitle: 'Questions 10–12 · Accelerating Rectangular Railcar Oil Tanker',
    sharedContext:
      'An open rectangular railcar tanker is $8.0\\text{ m}$ long, $2.25\\text{ m}$ wide and has a depth of $1.5\\text{ m}$. It is used to transport oil of relative density $0.8$ filled to a depth of $1\\text{ m}$.',
    givenData: [
      'Tank: $L = 8.0\\text{ m}$, $W = 2.25\\text{ m}$, $H = 1.5\\text{ m}$',
      'Oil: $S = 0.8$, initial depth $h_0 = 1.0\\text{ m}$',
      '$g = 9.81\\text{ m/s}^2$'
    ],
    text: 'What is the maximum constant horizontal acceleration possible without causing the oil to spill?',
    opts: ['$1.23\\text{ ms}^{-2}$', '$2.03\\text{ ms}^{-2}$', '$1.90\\text{ ms}^{-2}$', '$1.84\\text{ ms}^{-2}$'],
    ans: 0,
    hints: [
      'Under horizontal acceleration $a$, the free surface tilts at an angle $\\theta$ given by $\\tan\\theta = a / g$.',
      'Before spilling, the surface pivots about its midpoint, so the oil at the rear wall can rise by at most $H - h_0 = 1.5 - 1.0 = 0.5\\text{ m}$ over half the length $L/2 = 4.0\\text{ m}$.',
      'Set $\\tan\\theta = 0.5 / 4.0 = 0.125 = a / g$ and solve for $a$.'
    ],
    exp: 'Under constant horizontal acceleration $a$, the free surface tilts at slope $\\tan\\theta = \\frac{a}{g}$. Just before spilling, the liquid reaches the top of the rear wall (rise $\\Delta h = 1.5 - 1.0 = 0.5\\text{ m}$ over $L/2 = 4.0\\text{ m}$, while the front drops to $0.5\\text{ m}$ without exposing the floor): $$\\frac{a_{\\max}}{g} = \\frac{0.5}{4.0} = 0.125 \\implies a_{\\max} = 0.125 \\times 9.81 = 1.226\\text{ ms}^{-2} \\approx \\mathbf{1.23\\text{ ms}^{-2}}$$'
  },
  {
    id: 'CE13-Q11',
    numberLabel: 'Q11',
    year: '2013 Intake · 2014',
    unit: 'Hydrostatics',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Shared Context (2/3) · Spilled Oil Volume',
    sharedGroupId: 'ce13_q10_12',
    sharedTitle: 'Questions 10–12 · Accelerating Rectangular Railcar Oil Tanker',
    sharedContext:
      'An open rectangular railcar tanker is $8.0\\text{ m}$ long, $2.25\\text{ m}$ wide and has a depth of $1.5\\text{ m}$. It is used to transport oil of relative density $0.8$ filled to a depth of $1\\text{ m}$.',
    givenData: [
      'Tank: $L = 8.0\\text{ m}$, $W = 2.25\\text{ m}$, $H = 1.5\\text{ m}$',
      'Initial oil volume $V_0 = 18.0\\text{ m}^3$',
      'Acceleration $a = 2.0\\text{ ms}^{-2}$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'What is the amount of oil spilled if a constant horizontal acceleration of $2.0\\text{ ms}^{-2}$ is applied to the tank?',
    opts: ['$3.3\\text{ m}^3$', '$3.9\\text{ m}^3$', '$5.02\\text{ m}^3$', '$5.58\\text{ m}^3$'],
    ans: 3,
    hints: [
      'Compute the free-surface slope $\\tan\\theta = a / g = 2.0 / 9.81 = 0.2039$.',
      'Check whether the tank floor becomes exposed: the horizontal distance from the top rear rim to the floor along slope $\\tan\\theta$ is $y = H / \\tan\\theta = 1.5 / 0.2039 = 7.3575\\text{ m} < 8.0\\text{ m}$ — YES, the floor is exposed!',
      'Remaining oil forms a triangular prism of base $7.3575\\text{ m}$, height $1.5\\text{ m}$, and width $2.25\\text{ m}$. Subtract $V_{\\text{rem}}$ from $V_0 = 8 \\times 2.25 \\times 1.0 = 18\\text{ m}^3$.'
    ],
    exp: 'At $a = 2.0\\text{ ms}^{-2}$, the free-surface slope is $\\tan\\theta = \\frac{2.0}{9.81} = 0.20387$. Because the oil spills over the rear top rim ($h_{\\text{rear}} = 1.5\\text{ m}$), check where the free surface meets the tank floor: $$y = \\frac{H}{\\tan\\theta} = \\frac{1.5}{2.0 / 9.81} = 7.3575\\text{ m} < 8.0\\text{ m}$$ Thus part of the front floor is exposed and the remaining oil forms a triangular wedge:<br>• Initial volume: $V_0 = 8.0 \\times 2.25 \\times 1.0 = 18.00\\text{ m}^3$<br>• Remaining volume: $V_{\\text{rem}} = \\frac{1}{2}(7.3575)(1.5)(2.25) = 12.416\\text{ m}^3$<br><br>Volume of oil spilled: $$\\Delta V = 18.00 - 12.416 = 5.584\\text{ m}^3 \\approx \\mathbf{5.58\\text{ m}^3}$$'
  },
  {
    id: 'CE13-Q12',
    numberLabel: 'Q12',
    year: '2013 Intake · 2014',
    unit: 'Hydrostatics',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Shared Context (3/3) · Bottom Pressure at Rear End',
    sharedGroupId: 'ce13_q10_12',
    sharedTitle: 'Questions 10–12 · Accelerating Rectangular Railcar Oil Tanker',
    sharedContext:
      'An open rectangular railcar tanker is $8.0\\text{ m}$ long, $2.25\\text{ m}$ wide and has a depth of $1.5\\text{ m}$. It is used to transport oil of relative density $0.8$ filled to a depth of $1\\text{ m}$.',
    givenData: [
      'Oil relative density $S = 0.8$',
      'Tank depth $H = 1.5\\text{ m}$',
      'Horizontal acceleration $a = 2\\text{ ms}^{-2}$ ($a_z = 0$)'
    ],
    text: 'What is the pressure on the bottom of the tank at its rear end when the acceleration is $2\\text{ ms}^{-2}$?',
    opts: [
      '$9.82\\text{ kN/m}^2$',
      '$11.77\\text{ kN/m}^2$',
      '$10.34\\text{ kN/m}^2$',
      '$12.23\\text{ kN/m}^2$'
    ],
    ans: 1,
    hints: [
      'For purely horizontal acceleration ($a_z = 0$), vertical pressure variation remains strictly hydrostatic: $p = \\rho_{\\text{oil}} g h$.',
      'At $a = 2\\text{ ms}^{-2} > a_{\\max}$, the oil fills the rear wall right up to its rim, so the depth directly above the rear bottom is $h = H = 1.5\\text{ m}$.',
      'Compute $p = (0.8 \\times 1000)(9.81)(1.5)$.'
    ],
    exp: 'Since the acceleration is purely horizontal ($a_z = 0$), gauge pressure at any point equals $\\rho_{\\text{oil}} g h$, where $h$ is the vertical depth below the free surface directly above that point. Because oil is spilling at $a = 2\\text{ ms}^{-2}$, the oil depth at the rear wall equals the full tank height $h = 1.5\\text{ m}$: $$p_{\\text{rear}} = (0.8 \\times 1000)(9.81)(1.5) = 11\\,772\\text{ N/m}^2 = \\mathbf{11.77\\text{ kN/m}^2}$$'
  },
  {
    id: 'CE13-Q13',
    numberLabel: 'Q13',
    year: '2013 Intake · 2014',
    unit: 'Siphon & Pipeline',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Shared Context (1/4) · Ideal Siphon Flow Rate',
    sharedGroupId: 'ce13_q13_16',
    sharedTitle: 'Questions 13–16 · 50 mm Siphon Pipe Discharging from a Large Tank',
    sharedContext:
      'A siphon formed by a pipe of $50\\text{ mm}$ diameter and $20\\text{ m}$ length is used to discharge water from a large tank. The pipe outlet is located $2.5\\text{ m}$ below the water level in the tank.',
    givenData: [
      'Pipe diameter $D = 50\\text{ mm} = 0.05\\text{ m}$',
      'Total pipe length $L = 20\\text{ m}$',
      'Outlet drop $H = 2.5\\text{ m}$',
      '$H_{\\text{atm}} = 10.3\\text{ m}$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'When the head loss in the pipe is neglected, what is the flow rate in the pipe?',
    opts: ['15.1 l/s', '12.3 l/s', '13.8 l/s', '7.1 l/s'],
    ans: 2,
    hints: [
      'Apply Bernoulli between the large tank free surface ($v \\approx 0, p_g = 0, z = 2.5\\text{ m}$) and the atmospheric pipe outlet ($p_g = 0, z = 0$).',
      'Solve for exit velocity $v = \\sqrt{2 g H} = \\sqrt{2(9.81)(2.5)} = 7.004\\text{ m/s}$.',
      'Multiply by pipe area $A = \\frac{\\pi(0.05)^2}{4}$ and convert $\\text{m}^3/\\text{s}$ to $\\text{l/s}$ (multiply by $1000$).'
    ],
    exp: 'Applying Bernoulli between the large tank water surface and the atmospheric pipe outlet (with zero head loss): $$2.5 = \\frac{v^2}{2g} \\implies v = \\sqrt{2(9.81)(2.5)} = 7.004\\text{ m/s}$$ Flow rate in the $50\\text{ mm}$ pipe: $$Q = A v = \\frac{\\pi (0.05)^2}{4}(7.004) = 0.01375\\text{ m}^3/\\text{s} = 13.75\\text{ l/s} \\approx \\mathbf{13.8\\text{ l/s}}$$ <em>Note on Answer PDF:</em> The handwritten Answer PDF calculated $Q = 13.7\\text{ l/s}$ correctly, but accidentally circled option letter (b) instead of (c).'
  },
  {
    id: 'CE13-Q14',
    numberLabel: 'Q14',
    year: '2013 Intake · 2014',
    unit: 'Siphon & Pipeline',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Shared Context (2/4) · Ideal Siphon Summit Limit',
    sharedGroupId: 'ce13_q13_16',
    sharedTitle: 'Questions 13–16 · 50 mm Siphon Pipe Discharging from a Large Tank',
    sharedContext:
      'A siphon formed by a pipe of $50\\text{ mm}$ diameter and $20\\text{ m}$ length is used to discharge water from a large tank. The pipe outlet is located $2.5\\text{ m}$ below the water level in the tank.',
    givenData: [
      'Velocity head $v^2/(2g) = 2.5\\text{ m}$ (lossless)',
      'Minimum $h_{\\text{abs}} = 3\\text{ m}$ of water',
      '$H_{\\text{atm}} = 10.3\\text{ m}$ of water'
    ],
    text: 'When the head loss in the pipe is neglected and the absolute pressure at the highest point in the siphon is to be maintained above 3 m of water, what is the maximum height to that point above the water level in the tank?',
    opts: ['6.8 m', '4.8 m', '5.3 m', '4.3 m'],
    ans: 1,
    hints: [
      'Apply Bernoulli in absolute pressure heads between the tank water surface ($h_{\\text{atm}} = 10.3\\text{ m}$, $z = 0$, $v \\approx 0$) and the siphon summit ($z = z_{\\max}$).',
      'Because pipe diameter is uniform, the velocity head at the summit equals the exit velocity head $v^2/(2g) = 2.5\\text{ m}$.',
      'Solve $10.3 = 3.0 + z_{\\max} + 2.5$ for $z_{\\max}$.'
    ],
    exp: 'Applying the Bernoulli equation in <strong>absolute pressure heads</strong> between the tank free surface (datum $z = 0$) and the highest point of the siphon (height $z_{\\max}$ above tank level): $$H_{\\text{atm}} = h_{\\text{abs}} + \\frac{v^2}{2g} + z_{\\max}$$ With $H_{\\text{atm}} = 10.3\\text{ m}$, $h_{\\text{abs}} = 3.0\\text{ m}$, and $\\frac{v^2}{2g} = 2.5\\text{ m}$: $$10.3 = 3.0 + 2.5 + z_{\\max} \\implies z_{\\max} = 10.3 - 5.5 = \\mathbf{4.8\\text{ m}}$$'
  },
  {
    id: 'CE13-Q15',
    numberLabel: 'Q15',
    year: '2013 Intake · 2014',
    unit: 'Siphon & Pipeline',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Shared Context (3/4) · Siphon Flow with Friction',
    sharedGroupId: 'ce13_q13_16',
    sharedTitle: 'Questions 13–16 · 50 mm Siphon Pipe Discharging from a Large Tank',
    sharedContext:
      'A siphon formed by a pipe of $50\\text{ mm}$ diameter and $20\\text{ m}$ length is used to discharge water from a large tank. The pipe outlet is located $2.5\\text{ m}$ below the water level in the tank.',
    givenData: [
      'Pipe diameter $D = 50\\text{ mm}$, $L = 20\\text{ m}$',
      'Outlet drop $H = 2.5\\text{ m}$',
      'Total friction head loss $h_f = 1.5\\text{ m}$'
    ],
    text: 'When the total friction loss in the pipe is 1.5 m of water and the local head losses can be neglected, what is the flow rate in the pipe?',
    opts: ['8.7 l/s', '6.2 l/s', '12.3 l/s', '10.7 l/s'],
    ans: 0,
    hints: [
      'Write the energy equation from the tank surface to the outlet including the total friction head loss $h_f = 1.5\\text{ m}$.',
      'Solve $\\frac{v^2}{2g} = 2.5 - 1.5 = 1.0\\text{ m}$ to get $v = \\sqrt{2(9.81)(1.0)} = 4.429\\text{ m/s}$.',
      'Compute $Q = \\frac{\\pi(0.05)^2}{4} \\times 4.429$ and convert to $\\text{l/s}$.'
    ],
    exp: 'Applying the energy equation between the tank water surface and the atmospheric pipe outlet with $h_f = 1.5\\text{ m}$: $$2.5 = \\frac{v^2}{2g} + 1.5 \\implies \\frac{v^2}{2g} = 1.0\\text{ m}$$ $$v = \\sqrt{2(9.81)(1.0)} = 4.429\\text{ m/s}$$ Flow rate: $$Q = \\frac{\\pi (0.05)^2}{4}(4.429) = 0.00870\\text{ m}^3/\\text{s} = \\mathbf{8.7\\text{ l/s}}$$'
  },
  {
    id: 'CE13-Q16',
    numberLabel: 'Q16',
    year: '2013 Intake · 2014',
    unit: 'Siphon & Pipeline',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Shared Context (4/4) · Siphon Summit with Friction',
    sharedGroupId: 'ce13_q13_16',
    sharedTitle: 'Questions 13–16 · 50 mm Siphon Pipe Discharging from a Large Tank',
    sharedContext:
      'A siphon formed by a pipe of $50\\text{ mm}$ diameter and $20\\text{ m}$ length is used to discharge water from a large tank. The pipe outlet is located $2.5\\text{ m}$ below the water level in the tank.',
    givenData: [
      'Total $h_f = 1.5\\text{ m}$ over $L = 20\\text{ m}$',
      'Length to summit $L_s = 8\\text{ m}$',
      'Velocity head $v^2/(2g) = 1.0\\text{ m}$ (from Q15)',
      '$H_{\\text{atm}} = 10.3\\text{ m}$, min $h_{\\text{abs}} = 3\\text{ m}$'
    ],
    text: 'When the total friction loss in the pipe is 1.5 m of water and the local head losses can be neglected, and if the absolute pressure at the highest point in the siphon is to be maintained above 3 m of water, what is the maximum height to that point above the water level in the tank when the pipe length between the entry and the highest point is 8 m?',
    opts: ['6.2 m', '5.2 m', '5.7 m', '4.3 m'],
    ans: 2,
    hints: [
      'Because pipe diameter and velocity are uniform, friction head loss scales linearly with pipe length: $h_{f,s} = \\frac{8}{20} \\times 1.5 = 0.6\\text{ m}$.',
      'From Question 15, the velocity head in the pipe is $v^2/(2g) = 1.0\\text{ m}$.',
      'Apply the absolute-head energy equation from tank surface to summit: $10.3 = 3.0 + z_{\\max} + 1.0 + 0.6$.'
    ],
    exp: 'Frictional head loss from the pipe entry to the highest point ($8\\text{ m}$ out of $20\\text{ m}$): $$h_{f,s} = \\frac{8}{20} \\times 1.5 = 0.60\\text{ m}$$ From Question 15, $\\frac{v^2}{2g} = 1.00\\text{ m}$. Writing the energy equation in absolute heads from the tank water level ($z = 0$) to the summit ($z = z_{\\max}$): $$10.3 = 3.0 + z_{\\max} + 1.00 + 0.60 \\implies z_{\\max} = 10.3 - 4.6 = \\mathbf{5.7\\text{ m}}$$'
  },
  {
    id: 'CE13-Q17',
    numberLabel: 'Q17',
    year: '2013 Intake · 2014',
    unit: 'Moving Vanes',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Text-Only 4-Opt · Inclined Moving Plate',
    givenData: [
      'Nozzle diameter $D = 8\\text{ cm} = 0.08\\text{ m}$',
      'Jet velocity $V = 6\\text{ m/s}$',
      'Angle to plate normal $\\theta = 60^\\circ$',
      'Plate speed $u = 2\\text{ m/s}$ (opposite to jet)'
    ],
    text: 'A horizontal water jet emerging from an 8 cm diameter nozzle at a velocity of 6 m/s strikes a smooth plate at an angle of $60^\\circ$ to the normal to the plane. What is the impact force on the plane if it is moving in the opposite direction to the jet at a velocity of 2 m/s?',
    opts: ['251.3 N', '160.8 N', '40.2 N', '138.3 N'],
    ans: 1,
    hints: [
      'Because the plate moves in the OPPOSITE direction to the jet (toward the nozzle), the relative striking velocity is $V_r = V + u = 6 + 2 = 8\\text{ m/s}$.',
      'For a smooth flat plate, there is no tangential shear force; the entire impact force acts normal to the plate.',
      'The mass flow rate striking the moving plate is $\\dot{m}_r = \\rho A V_r$, and its normal velocity component before impact is $V_r \\cos 60^\\circ$, so $F_n = \\rho A V_r^2 \\cos 60^\\circ$.'
    ],
    exp: 'Jet cross-sectional area: $$A = \\frac{\\pi (0.08)^2}{4} = 5.0265 \\times 10^{-3}\\text{ m}^2$$ Since the plate moves <strong>toward</strong> the jet (opposite direction to jet flow), the relative velocity of the jet striking the plate is: $$V_r = V + u = 6 + 2 = 8\\text{ m/s}$$ Because the plate is smooth, the force acts purely normal to the plate and equals the rate of destruction of normal momentum: $$F_n = \\rho_w A V_r (V_r \\cos 60^\\circ) = 1000(5.0265 \\times 10^{-3})(8)^2(0.5) = 160.85\\text{ N} \\approx \\mathbf{160.8\\text{ N}}$$ <em>Note on Answer PDF:</em> The handwritten Answer PDF wrote "Data is not enough" and substituted $D = 0.8\\text{ m}$, $V - u = 6 - 2$, $g = 9.81$, and $2\\cos 60^\\circ$. First-principles impulse–momentum gives $160.8\\text{ N}$ cleanly (and notice option (c) $40.2\\text{ N}$ is the trap from mistakenly using $V - u = 4\\text{ m/s}$).'
  },
  {
    id: 'CE13-Q18',
    numberLabel: 'Q18',
    year: '2013 Intake · 2014',
    unit: 'Impulse & Momentum',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Figure 4 · 45° Horizontal Reducer Pipe Bend',
    diagram: 'ce13-fig4',
    diagramLabel: 'Figure 4 · Horizontal 45° Converging Reducer Pipe Bend',
    diagramAlt: 'Horizontal 45 degree converging reducer pipe bend tapering from 20 cm inlet diameter to 15 cm outlet diameter discharging water at 0.4 m3/s to atmosphere, with x-y coordinate axes.',
    givenData: [
      'Inlet $D_1 = 20\\text{ cm} = 0.20\\text{ m}$',
      'Outlet $D_2 = 15\\text{ cm} = 0.15\\text{ m}$ (atmosphere, $p_2 = 0$)',
      'Deflection $\\theta = 45^\\circ$ (horizontal)',
      'Flow rate $Q = 0.4\\text{ m}^3/\\text{s}$, $\\rho_w = 1000\\text{ kg/m}^3$'
    ],
    text: 'A reducer pipe having an outlet diameter of 15 cm discharges water into the atmosphere as shown in the figure. The bend is connected to a pipe of diameter 20 cm and deflects the flow by $45^\\circ$ in a horizontal plane. The force acting on the bend in the $x$ direction when the flow rate of water through the bend is $0.4\\text{ m}^3/\\text{s}$ is,',
    opts: ['6548 N', '9431 N', '4194 N', '1876 N'],
    ans: 2,
    hints: [
      'Calculate inlet and outlet velocities from continuity: $v_1 = Q / A_1 = 12.73\\text{ m/s}$ and $v_2 = Q / A_2 = 22.64\\text{ m/s}$.',
      'Use horizontal loss-free Bernoulli (with $p_2 = 0$ gauge at atmospheric discharge) to find inlet gauge pressure $p_1 = \\frac{1}{2}\\rho(v_2^2 - v_1^2) = 175.12\\text{ kN/m}^2$.',
      'Apply the $x$-momentum equation to the water inside the bend: $F_{x,\\text{on bend}} = p_1 A_1 + \\rho Q (v_1 - v_2 \\cos 45^\\circ)$.'
    ],
    exp: 'Cross-sectional areas and velocities:<br>• $A_1 = \\frac{\\pi(0.20)^2}{4} = 0.031416\\text{ m}^2 \\implies v_1 = \\frac{0.4}{0.031416} = 12.732\\text{ m/s}$<br>• $A_2 = \\frac{\\pi(0.15)^2}{4} = 0.017671\\text{ m}^2 \\implies v_2 = \\frac{0.4}{0.017671} = 22.635\\text{ m/s}$<br><br>By horizontal Bernoulli (with $p_2 = 0$ gauge at atmospheric discharge): $$p_1 = \\frac{1}{2}\\rho_w(v_2^2 - v_1^2) = 500(22.635^2 - 12.732^2) = 175\\,123\\text{ N/m}^2$$ $$p_1 A_1 = 175\\,123 \\times 0.031416 = 5501.7\\text{ N}$$ Applying $x$-momentum balance to the fluid inside the bend, the force exerted by the water <strong>on the bend</strong> in the $+x$ direction is: $$F_x = p_1 A_1 + \\rho_w Q (v_1 - v_2\\cos 45^\\circ) = 5501.7 + 1000(0.4)(12.732 - 22.635\\cos 45^\\circ)$$ $$F_x = 5501.7 + 5093.0 - 6402.2 = 4192.4\\text{ N} \\approx \\mathbf{4194\\text{ N}}$$ <em>Note on handwritten source &amp; Answer PDF:</em> The handwritten student copy of the question paper miscopied outlet diameter "$15\\text{ cm}$" as "$50\\text{ cm}$" (crossed/smudged), which the Answer PDF misread as "$5\\text{ cm}$" and marked "Q is wrong". Using the intended reducer outlet $D_2 = 15\\text{ cm}$ reproduces option (c) $4194\\text{ N}$ (exact $4194.5\\text{ N}$ with $\\pi = 3.14$), and options (a) $6548\\text{ N}$ and (b) $9431\\text{ N}$ match $Q = 0.5$ and $0.6\\text{ m}^3/\\text{s}$ respectively.'
  },
  {
    id: 'CE13-Q19',
    numberLabel: 'Q19',
    year: '2013 Intake · 2014',
    unit: 'Bernoulli & Energy',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Figure 5 · Shared Group (1/2) · U-Bend Inlet Pressure',
    sharedGroupId: 'ce13_q19_20',
    sharedTitle: 'Questions 19–20 · 180° Pipe Bend with Bolted Flange B and Nozzle A',
    sharedContext:
      'Water flows at a rate of $0.12\\text{ m}^3/\\text{s}$ along the pipe bend discharging to the atmosphere at A through a nozzle of diameter $5\\text{ cm}$. The bend is connected to the main pipe (diameter $12\\text{ cm}$) by bolts at B. The head losses can be neglected.',
    diagram: 'ce13-fig5',
    diagramLabel: 'Figure 5 · 180° Pipe Bend with Bolted Flange at B and Nozzle at A',
    diagramAlt: '180 degree U-bend pipe of diameter 12 cm connected by bolts at flange B on the lower leg, discharging rightward to atmosphere through a 5 cm nozzle at A.',
    givenData: [
      'Flow rate $Q = 0.12\\text{ m}^3/\\text{s}$',
      'Main pipe at B: $D_B = 12\\text{ cm} = 0.12\\text{ m}$',
      'Nozzle at A: $D_A = 5\\text{ cm} = 0.05\\text{ m}$ ($p_A = 0$ gauge)',
      '$\\rho_w = 1000\\text{ kg/m}^3$, head losses neglected'
    ],
    text: 'The pressure of water at B is,',
    opts: [
      '$1694\\text{ kNm}^{-2}$',
      '$1832\\text{ kNm}^{-2}$',
      '$1811\\text{ kNm}^{-2}$',
      '$1235\\text{ kNm}^{-2}$'
    ],
    ans: 2,
    hints: [
      'Compute the flow velocities at B ($D_B = 0.12\\text{ m}$) and at nozzle exit A ($D_A = 0.05\\text{ m}$) using $v = Q / (\\frac{\\pi}{4}D^2)$.',
      'You should get $v_B = 10.61\\text{ m/s}$ and $v_A = 61.12\\text{ m/s}$.',
      'Apply Bernoulli between B and atmospheric outlet A (neglecting head loss and elevation difference): $p_B = \\frac{1}{2}\\rho_w(v_A^2 - v_B^2)$.'
    ],
    exp: 'Velocities at sections B and A:<br>• $A_B = \\frac{\\pi(0.12)^2}{4} = 0.011310\\text{ m}^2 \\implies v_B = \\frac{0.12}{0.011310} = 10.610\\text{ m/s}$<br>• $A_A = \\frac{\\pi(0.05)^2}{4} = 0.0019635\\text{ m}^2 \\implies v_A = \\frac{0.12}{0.0019635} = 61.115\\text{ m/s}$<br><br>Applying Bernoulli between B and the atmospheric nozzle exit A ($p_A = 0$ gauge, neglecting losses and minor elevation change): $$p_B = \\frac{1}{2}\\rho_w(v_A^2 - v_B^2) = 500(61.115^2 - 10.610^2) = 1\\,811\\,260\\text{ N/m}^2 \\approx \\mathbf{1811\\text{ kNm}^{-2}}$$'
  },
  {
    id: 'CE13-Q20',
    numberLabel: 'Q20',
    year: '2013 Intake · 2014',
    unit: 'Impulse & Momentum',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Figure 5 · Shared Group (2/2) · Bolt Force at Flange B',
    sharedGroupId: 'ce13_q19_20',
    sharedTitle: 'Questions 19–20 · 180° Pipe Bend with Bolted Flange B and Nozzle A',
    sharedContext:
      'Water flows at a rate of $0.12\\text{ m}^3/\\text{s}$ along the pipe bend discharging to the atmosphere at A through a nozzle of diameter $5\\text{ cm}$. The bend is connected to the main pipe (diameter $12\\text{ cm}$) by bolts at B. The head losses can be neglected.',
    diagram: 'ce13-fig5',
    diagramLabel: 'Figure 5 · 180° Pipe Bend with Bolted Flange at B and Nozzle at A',
    diagramAlt: '180 degree U-bend pipe of diameter 12 cm connected by bolts at flange B on the lower leg, discharging rightward to atmosphere through a 5 cm nozzle at A.',
    givenData: [
      '$Q = 0.12\\text{ m}^3/\\text{s}$, $p_B = 1811.3\\text{ kN/m}^2$',
      '$v_B = 10.61\\text{ m/s}$ (leftward), $v_A = 61.12\\text{ m/s}$ (rightward)',
      '$A_B = 0.01131\\text{ m}^2$, $\\rho_w = 1000\\text{ kg/m}^3$'
    ],
    text: 'Force on the bolts at B is,',
    opts: ['21.7 kN', '31.9 kN', '11.7 kN', '29.1 kN'],
    ans: 3,
    hints: [
      'Take the entire water-filled U-bend (from flange B to nozzle A) as your control volume, with $+x$ pointing to the right.',
      'Water enters at B moving LEFT ($v_{B,x} = -10.61\\text{ m/s}$) with pressure force pushing LEFT ($-p_B A_B$), and exits at A moving RIGHT ($v_{A,x} = +61.12\\text{ m/s}$) at zero gauge pressure.',
      'From $F_{\\text{bolts}} - p_B A_B = \\rho Q(v_A - (-v_B))$, compute $F_{\\text{bolts}} = p_B A_B + \\rho Q(v_A + v_B)$.'
    ],
    exp: 'Taking $+x$ to the right on the U-bend control volume between flange B and atmospheric exit A:<br>• Pressure force on water at B (pushing leftward into the bend): $-p_B A_B = -1811.26 \\times 0.011310 = -20.485\\text{ kN}$<br>• Momentum reversal ($180^\\circ$ turn from $-v_B$ to $+v_A$): $$\\dot{m}(v_{A,x} - v_{B,x}) = \\rho_w Q(v_A + v_B) = 1000(0.12)(61.115 + 10.610) = 8.607\\text{ kN}$$ Horizontal momentum balance gives the rightward tensile restraining force required from the bolts at B: $$F_{\\text{bolts}} = p_B A_B + \\rho_w Q(v_A + v_B) = 20.485 + 8.607 = 29.09\\text{ kN} \\approx \\mathbf{29.1\\text{ kN}}$$ <em>Note on Answer PDF:</em> The handwritten Answer PDF crossed out the momentum calculation and computed only the static pressure force $p_B A_B = 20.48\\text{ kN}$ (which does not match any option). Including the $180^\\circ$ momentum reversal gives $29.1\\text{ kN}$ (d) directly.'
  },
  {
    id: 'CE13-Q21',
    numberLabel: 'Q21',
    year: '2013 Intake · 2014',
    unit: 'Centrifugal Pumps',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Figure 6 · Shared Group (1/4) · Single-Pump Operating Flow Rate',
    sharedGroupId: 'ce13_q21_24',
    sharedTitle: 'Questions 21–24 · Centrifugal Pump & 5000 m Pipeline System',
    sharedContext:
      'A centrifugal pump having the characteristic shown in the figure is used to pump water between two reservoirs with a water level difference of $50\\text{ m}$. The pipe connecting the reservoirs in which the pump is installed is $300\\text{ mm}$ in diameter and $5000\\text{ m}$ in length. A constant Darcy friction factor $\\lambda$ of $0.024$ may be assumed for the flow in the pipe and the local head losses can be neglected.',
    diagram: 'ce13-fig6',
    diagramLabel: 'Figure 6 · Centrifugal Pump Head and Efficiency Characteristic Curves',
    diagramAlt: 'Dual-axis centrifugal pump chart plotting Head (0 to 250 m on left axis) and Efficiency (0 to 100% on right axis) against Flow rate (0 to 0.20 m3/s).',
    givenData: [
      'Static head $H_s = 50\\text{ m}$',
      'Pipe: $D = 300\\text{ mm} = 0.3\\text{ m}$, $L = 5000\\text{ m}$',
      'Darcy $\\lambda = 0.024$, $h_f = \\lambda\\frac{L}{D}\\frac{v^2}{2g}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The flow rate in the pipe is,',
    opts: [
      '$0.11\\text{ m}^3/\\text{s}$',
      '$0.17\\text{ m}^3/\\text{s}$',
      '$0.22\\text{ m}^3/\\text{s}$',
      '$0.14\\text{ m}^3/\\text{s}$'
    ],
    ans: 0,
    hints: [
      'Write the pipeline system head curve $H_{\\text{sys}}(Q) = H_s + h_f$ using $v = Q / A$ and $A = \\frac{\\pi(0.3)^2}{4} = 0.07069\\text{ m}^2$.',
      'Compute the resistance coefficient $K = \\frac{\\lambda L}{2 g D A^2} = 4080.3\\text{ s}^2/\\text{m}^5$, giving $H_{\\text{sys}}(Q) = 50 + 4080.3\\,Q^2$.',
      'Plot $H_{\\text{sys}}(Q)$ on the pump chart and find where it intersects the pump Head curve (around $H \\approx 98\\text{ m}$).'
    ],
    exp: 'Pipe cross-sectional area: $A = \\frac{\\pi(0.3)^2}{4} = 0.07069\\text{ m}^2$.<br>System resistance coefficient: $$K = \\frac{\\lambda L}{2 g D A^2} = \\frac{0.024 \\times 5000}{2(9.81)(0.3)(0.07069)^2} = 4080.3\\text{ s}^2/\\text{m}^5$$ System head equation: $$H_{\\text{sys}}(Q) = 50 + 4080.3\\,Q^2$$ Checking intersection with the pump Head curve:<br>• At $Q = 0.08\\text{ m}^3/\\text{s}$: $H_{\\text{sys}} = 76.1\\text{ m}$ (below pump curve)<br>• At $Q = 0.11\\text{ m}^3/\\text{s}$: $H_{\\text{sys}} \\approx 98.5\\text{–}99.4\\text{ m}$, intersecting the pump Head curve directly.<br>• At $Q = 0.14\\text{ m}^3/\\text{s}$: $H_{\\text{sys}} = 130.0\\text{ m}$ (well above pump curve).<br><br>Hence the operating flow rate is <strong>$0.11\\text{ m}^3/\\text{s}$</strong>.<br><em>Note on handwritten source &amp; Answer PDF:</em> The handwritten copy dropped a zero on $\\lambda$ (writing $0.24$ instead of $0.024$), and the Answer PDF left Q21–Q24 unsolved ("Graph question").'
  },
  {
    id: 'CE13-Q22',
    numberLabel: 'Q22',
    year: '2013 Intake · 2014',
    unit: 'Centrifugal Pumps',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Figure 6 · Shared Group (2/4) · Operating Point Efficiency',
    sharedGroupId: 'ce13_q21_24',
    sharedTitle: 'Questions 21–24 · Centrifugal Pump & 5000 m Pipeline System',
    sharedContext:
      'A centrifugal pump having the characteristic shown in the figure is used to pump water between two reservoirs with a water level difference of $50\\text{ m}$. The pipe connecting the reservoirs in which the pump is installed is $300\\text{ mm}$ in diameter and $5000\\text{ m}$ in length. A constant Darcy friction factor $\\lambda$ of $0.024$ may be assumed for the flow in the pipe and the local head losses can be neglected.',
    diagram: 'ce13-fig6',
    diagramLabel: 'Figure 6 · Centrifugal Pump Head and Efficiency Characteristic Curves',
    diagramAlt: 'Dual-axis centrifugal pump chart plotting Head (0 to 250 m on left axis) and Efficiency (0 to 100% on right axis) against Flow rate (0 to 0.20 m3/s).',
    givenData: [
      'Operating flow rate $Q = 0.11\\text{ m}^3/\\text{s}$ (from Q21)',
      'Read Efficiency (%) on the right vertical axis'
    ],
    text: 'The operating point efficiency of the pump is:',
    opts: ['74%', '81%', '77%', '70%'],
    ans: 1,
    hints: [
      'Locate the single-pump operating flow rate $Q = 0.11\\text{ m}^3/\\text{s}$ from Question 21 on the horizontal axis.',
      'Move vertically up to the green Efficiency curve (just to the left of the $0.12\\text{ m}^3/\\text{s}$ peak).',
      'Read the corresponding value on the right-hand Efficiency (%) axis.'
    ],
    exp: 'At the operating discharge $Q = 0.11\\text{ m}^3/\\text{s}$ found in Question 21, projecting vertically to the Efficiency curve (just left of its peak near $0.12\\text{ m}^3/\\text{s}$) and reading horizontally to the right vertical axis gives an operating efficiency of <strong>$81\\%$</strong>.<br><em>Note on Answer PDF:</em> Left unsolved ("Graph question") in the handwritten Answer PDF.'
  },
  {
    id: 'CE13-Q23',
    numberLabel: 'Q23',
    year: '2013 Intake · 2014',
    unit: 'Centrifugal Pumps',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Figure 6 · Shared Group (3/4) · Pump Power Consumption',
    sharedGroupId: 'ce13_q21_24',
    sharedTitle: 'Questions 21–24 · Centrifugal Pump & 5000 m Pipeline System',
    sharedContext:
      'A centrifugal pump having the characteristic shown in the figure is used to pump water between two reservoirs with a water level difference of $50\\text{ m}$. The pipe connecting the reservoirs in which the pump is installed is $300\\text{ mm}$ in diameter and $5000\\text{ m}$ in length. A constant Darcy friction factor $\\lambda$ of $0.024$ may be assumed for the flow in the pipe and the local head losses can be neglected.',
    diagram: 'ce13-fig6',
    diagramLabel: 'Figure 6 · Centrifugal Pump Head and Efficiency Characteristic Curves',
    diagramAlt: 'Dual-axis centrifugal pump chart plotting Head (0 to 250 m on left axis) and Efficiency (0 to 100% on right axis) against Flow rate (0 to 0.20 m3/s).',
    givenData: [
      '$Q \\approx 0.11\\text{ m}^3/\\text{s}$ (from Q21)',
      'Operating head $H \\approx 97\\text{–}98\\text{ m}$',
      'Efficiency $\\eta = 81\\%$ (from Q22)',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The power consumption of the pump is,',
    opts: ['116 kW', '129 kW', '163 kW', '200 kW'],
    ans: 1,
    hints: [
      'Power consumed (shaft input power) is the hydraulic power divided by pump efficiency: $P = \\frac{\\rho_w g Q H}{\\eta}$.',
      'At the operating point $Q \\approx 0.109\\text{–}0.11\\text{ m}^3/\\text{s}$, the pump supplies $H \\approx 97\\text{–}98.5\\text{ m}$ at $\\eta = 0.81$.',
      'Compute $P = (1000 \\times 9.81 \\times 0.109 \\times 98.5) / 0.81 \\approx 129\\text{–}130\\text{ kW}$.'
    ],
    exp: 'At the single-pump operating point ($Q = 0.109\\text{ m}^3/\\text{s} \\approx 0.11\\text{ m}^3/\\text{s}$, $H = 98.5\\text{ m}$, $\\eta = 81\\%$): $$P = \\frac{\\rho_w g Q H}{\\eta} = \\frac{1000 \\times 9.81 \\times 0.109 \\times 98.5}{0.81} \\approx \\mathbf{129\\text{–}130\\text{ kW}}$$ (Or with $Q = 0.11\\text{ m}^3/\\text{s}$, $H = 97\\text{ m}$, $\\eta = 0.81$: $P = 129.2\\text{ kW}$.) Thus the closest option is <strong>$129\\text{ kW}$</strong>.<br><em>Note on Answer PDF:</em> Left unsolved ("Graph question") in the handwritten Answer PDF.'
  },
  {
    id: 'CE13-Q24',
    numberLabel: 'Q24',
    year: '2013 Intake · 2014',
    unit: 'Centrifugal Pumps',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Figure 6 · Shared Group (4/4) · Two Identical Pumps in Series',
    sharedGroupId: 'ce13_q21_24',
    sharedTitle: 'Questions 21–24 · Centrifugal Pump & 5000 m Pipeline System',
    sharedContext:
      'A centrifugal pump having the characteristic shown in the figure is used to pump water between two reservoirs with a water level difference of $50\\text{ m}$. The pipe connecting the reservoirs in which the pump is installed is $300\\text{ mm}$ in diameter and $5000\\text{ m}$ in length. A constant Darcy friction factor $\\lambda$ of $0.024$ may be assumed for the flow in the pipe and the local head losses can be neglected.',
    diagram: 'ce13-fig6',
    diagramLabel: 'Figure 6 · Centrifugal Pump Head and Efficiency Characteristic Curves',
    diagramAlt: 'Dual-axis centrifugal pump chart plotting Head (0 to 250 m on left axis) and Efficiency (0 to 100% on right axis) against Flow rate (0 to 0.20 m3/s).',
    givenData: [
      'Two identical pumps in series: $H_{\\text{series}}(Q) = 2 H_p(Q)$',
      'System head $H_{\\text{sys}}(Q) = 50 + 4080.3\\,Q^2$'
    ],
    text: 'If 2 identical pumps with the above characteristics are connected in series, the flow rate in the pipe is,',
    opts: [
      '$0.11\\text{ m}^3/\\text{s}$',
      '$0.17\\text{ m}^3/\\text{s}$',
      '$0.22\\text{ m}^3/\\text{s}$',
      '$0.14\\text{ m}^3/\\text{s}$'
    ],
    ans: 1,
    hints: [
      'For two identical pumps connected in series, their heads add at the same flow rate: $H_{\\text{series}}(Q) = 2 H_p(Q)$.',
      'Equate combined head to the system curve: $2 H_p(Q) = 50 + 4080.3\\,Q^2 \\iff H_p(Q) = 25 + 2040.2\\,Q^2$.',
      'Test $Q = 0.17\\text{ m}^3/\\text{s}$: $H_{\\text{sys}}(0.17) = 167.9\\text{ m} \\implies H_p = 84.0\\text{ m}$, which matches the pump Head curve.'
    ],
    exp: 'For two identical pumps connected in series, the same flow rate $Q$ passes through both pumps and their heads add: $$2 H_p(Q) = H_{\\text{sys}}(Q) = 50 + 4080.3\\,Q^2 \\implies H_p(Q) = 25 + 2040.2\\,Q^2$$ Evaluating at $Q = 0.17\\text{ m}^3/\\text{s}$: $$H_{\\text{sys}}(0.17) = 50 + 4080.3(0.17)^2 = 167.9\\text{ m} \\implies H_p(0.17) = \\frac{167.9}{2} = 84.0\\text{ m}$$ On the pump characteristic chart, $H_p = 84.0\\text{ m}$ lies right on the single-pump Head curve at $Q = 0.17\\text{ m}^3/\\text{s}$ (while $0.22\\text{ m}^3/\\text{s}$ exceeds the plotted curve range). Hence the operating flow rate is <strong>$0.17\\text{ m}^3/\\text{s}$</strong>.<br><em>Note on Answer PDF:</em> Left unsolved ("Graph question") in the handwritten Answer PDF.'
  },
  {
    id: 'CE13-Q25',
    numberLabel: 'Q25',
    year: '2013 Intake · 2014',
    unit: 'Turbines',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Statements · Hydraulic Turbine Classification',
    text: 'Identify the correct statement:\n(i) An impulse turbine could be considered as a centrifugal pump working in the reverse direction\n(ii) A reaction turbine consists of a beam on which a series of buckets are mounted to deflect the incoming jet of water\n(iii) In a turbine, energy transfer takes place from operating parts of the turbine to the fluid\n(iv) In a turbine, the rotating element through which the energy transfer takes place is known as impeller',
    opts: ['(i) only', '(ii) only', '(iii), (iv) only', 'None of the above.'],
    ans: 3,
    hints: [
      'Compare impulse (Pelton) and reaction (Francis/Kaplan) turbines: which one resembles a centrifugal pump operating in reverse, and which one uses buckets struck by a jet?',
      'Check the direction of energy transfer in a turbine versus a pump.',
      'Recall the terminology for the rotating element: pumps have an impeller, whereas turbines have a runner.'
    ],
    exp: '<strong>(i) Incorrect:</strong> A <strong>reaction</strong> turbine (e.g., Francis turbine) — not an impulse turbine — can be viewed as a centrifugal pump working in reverse.<br><strong>(ii) Incorrect:</strong> A wheel (copied as "beam" in the handwritten source) carrying buckets that deflect an incoming water jet describes an <strong>impulse</strong> turbine (Pelton wheel), not a reaction turbine.<br><strong>(iii) Incorrect:</strong> In a turbine, energy transfers from the <strong>fluid to the rotating parts</strong> (extracting work); transferring energy from moving parts to the fluid describes a pump.<br><strong>(iv) Incorrect:</strong> In a turbine, the rotating element is called a <strong>runner</strong>, whereas an <strong>impeller</strong> is the rotating element of a pump.<br><br>Since all four statements are incorrect, the answer is <strong>None of the above.</strong>'
  }
];
