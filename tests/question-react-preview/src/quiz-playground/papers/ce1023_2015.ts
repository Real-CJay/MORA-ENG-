import type { PlaygroundQuestion } from '../types';

export const CE1023_2015_QUESTIONS: PlaygroundQuestion[] = [
  {
    id: 'CE14-Q1',
    numberLabel: 'Q1',
    year: '2014 Intake · June 2015',
    unit: 'Fluid Properties',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Text-Only 4-Opt · Relative Density',
    givenData: [
      '$\\gamma = 8339\\text{ N/m}^3$',
      '$\\rho_w = 1000\\text{ kg/m}^3$',
      '$g = 9.81\\text{ m/s}^2$'
    ],
    text: 'If the specific weight (unit weight) of a liquid is $8339\\text{ N/m}^3$, its relative density would be:',
    opts: ['0.80', '0.83', '0.85', '0.88'],
    ans: 2,
    hints: [
      'Specific weight (unit weight) is related to density by $\\gamma = \\rho g$.',
      'Relative density (specific gravity) is the ratio of the liquid density to water density, or equivalently $\\gamma / \\gamma_w$.',
      'Compute $\\gamma_w = \\rho_w g = 1000 \\times 9.81 = 9810\\text{ N/m}^3$ and divide $8339$ by $9810$.'
    ],
    exp: 'Specific weight of water is $\\gamma_w = \\rho_w g = 1000 \\times 9.81 = 9810\\text{ N/m}^3$. The relative density $S$ of the liquid is: $$S = \\frac{\\rho}{\\rho_w} = \\frac{\\gamma}{\\gamma_w} = \\frac{8339}{9810} = 0.8501 \\approx \\mathbf{0.85}$$'
  },
  {
    id: 'CE14-Q2',
    numberLabel: 'Q2',
    year: '2014 Intake · June 2015',
    unit: 'Manometry',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (1/2) · Differential Manometer',
    sharedGroupId: 'ce14_q2_3',
    sharedTitle: 'Questions 2–3 · Inclined Pipeline & Differential Mercury Manometer',
    sharedContext:
      'Water flows in an inclined pipeline in an upward direction from Section A towards Section B. A differential u-tube mercury manometer connected between A and B indicates a mercury level difference of 25 cm. The difference in elevation between A and B is 2 m.',
    givenData: [
      '$x_{\\text{Hg}} = 25\\text{ cm} = 0.25\\text{ m}$',
      '$z_B - z_A = 2\\text{ m}$ (upward flow A → B)',
      '$S_{\\text{Hg}} = 13.6$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'What is the pressure head difference between A and B ?',
    opts: ['5.40 m', '5.15 m', '3.15 m', '1.40 m'],
    ans: 1,
    hints: [
      'A differential U-tube manometer directly measures the piezometric head drop $\\Delta h^* = h_A^* - h_B^* = x(S_{\\text{Hg}} - 1)$, not the static pressure head difference alone.',
      'Calculate the piezometric head difference: $\\Delta h^* = 0.25 \\times (13.6 - 1) = 3.15\\text{ m}$ of water.',
      'Because flow moves upward from A to B ($z_B - z_A = +2\\text{ m}$), add the elevation difference: $(p_A - p_B)/(\\rho_w g) = 3.15 + 2.00 = 5.15\\text{ m}$.'
    ],
    exp: 'For upward flow from A to B, the differential mercury manometer measures the drop in <strong>piezometric head</strong>: $$h_A^* - h_B^* = \\left(\\frac{p_A}{\\rho_w g} + z_A\\right) - \\left(\\frac{p_B}{\\rho_w g} + z_B\\right) = x(S_{\\text{Hg}} - 1) = 0.25(13.6 - 1) = 3.15\\text{ m}$$ Since Section B is $2\\text{ m}$ higher than Section A ($z_B - z_A = 2\\text{ m}$), the <strong>pressure head difference</strong> between A and B is: $$\\frac{p_A - p_B}{\\rho_w g} = (h_A^* - h_B^*) + (z_B - z_A) = 3.15 + 2.00 = \\mathbf{5.15\\text{ m}}$$'
  },
  {
    id: 'CE14-Q3',
    numberLabel: 'Q3',
    year: '2014 Intake · June 2015',
    unit: 'Manometry',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (2/2) · Gauge Pressure at B',
    sharedGroupId: 'ce14_q2_3',
    sharedTitle: 'Questions 2–3 · Inclined Pipeline & Differential Mercury Manometer',
    sharedContext:
      'Water flows in an inclined pipeline in an upward direction from Section A towards Section B. A differential u-tube mercury manometer connected between A and B indicates a mercury level difference of 25 cm. The difference in elevation between A and B is 2 m.',
    givenData: [
      '$x_{\\text{Hg}} = 25\\text{ cm} = 0.25\\text{ m}$',
      '$z_B - z_A = 2\\text{ m}$ (upward flow A → B)',
      '$p_A = 73.5\\text{ kN/m}^2$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'If a Pressure Gauge fitted at A indicated a pressure of $73.5\\text{ KN/m}^2$, the reading of a Pressure Gauge fitted at B would be:',
    opts: ['$124\\text{ KN/m}^2$', '$50.5\\text{ KN/m}^2$', '$23\\text{ KN/m}^2$', '$20.5\\text{ KN/m}^2$'],
    ans: 2,
    hints: [
      'Use the pressure head difference $(p_A - p_B)/(\\rho_w g) = 5.15\\text{ m}$ found in Question 2.',
      'Convert $5.15\\text{ m}$ of water head into pressure: $\\Delta p = \\rho_w g \\Delta h = 1000 \\times 9.81 \\times 5.15 = 50.52\\text{ kN/m}^2$.',
      'Because water flows upward from A to B, $p_B < p_A$, so subtract: $p_B = 73.5 - 50.52 \\approx 23\\text{ kN/m}^2$.'
    ],
    exp: 'From Question 2, the static pressure head drops by $5.15\\text{ m}$ of water from A to B: $$p_A - p_B = \\rho_w g \\Delta h_p = 1000 \\times 9.81 \\times 5.15 = 50\\,521.5\\text{ N/m}^2 \\approx 50.52\\text{ kN/m}^2$$ Therefore, the pressure gauge reading at B is: $$p_B = 73.5 - 50.52 = 22.98\\text{ kN/m}^2 \\approx \\mathbf{23\\text{ kN/m}^2}$$'
  },
  {
    id: 'CE14-Q4',
    numberLabel: 'Q4',
    year: '2014 Intake · June 2015',
    unit: 'Hydrostatic Thrust',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 1 · Stratified Tank Wall Thrust',
    diagram: 'ce14-fig1',
    diagramLabel: 'Figure 1 · Tank Filled with Oil and Water',
    diagramAlt: '3D rectangular tank of length 4 m and width 2 m containing 0.8 m of oil (RD 0.85) floating over 0.7 m of water.',
    givenData: [
      'Side dimensions: $2\\text{ m} \\times 1.5\\text{ m}$',
      'Oil layer: $h_1 = 0.8\\text{ m}$, $S_{\\text{oil}} = 0.85$',
      'Water layer: $h_2 = 0.7\\text{ m}$, $\\rho_w = 1000\\text{ kg/m}^3$',
      '$g = 9.81\\text{ m/s}^2$'
    ],
    text: 'A tank filled with water and an oil of relative density 0.85 is shown in the figure below. The static fluid thrust (hydrostatic thrust) on a 2 m x 1.5 m side of the tank is:',
    opts: ['7.08 KN', '9.75 KN', '14.15 KN', '19.5 KN'],
    ans: 3,
    hints: [
      'Find gauge pressure at the oil–water interface ($0.8\\text{ m}$ depth) and at the bottom ($1.5\\text{ m}$ depth).',
      'Compute thrust on the oil zone (triangular pressure distribution) and water zone (trapezoidal pressure distribution) over width $b = 2\\text{ m}$.',
      'Sum the two thrusts: $F_1 = 5.34\\text{ kN}$ and $F_2 = 14.15\\text{ kN}$ to get $19.48\\text{ kN} \\approx 19.5\\text{ kN}$.'
    ],
    exp: 'For the vertical wall of width $b = 2\\text{ m}$:<br>1. Gauge pressure at the oil–water interface ($h_1 = 0.8\\text{ m}$): $$p_1 = (0.85 \\times 1000)(9.81)(0.8) = 6.671\\text{ kN/m}^2$$ 2. Gauge pressure at the bottom ($1.5\\text{ m}$ depth): $$p_2 = 6.671 + (1000)(9.81)(0.7) = 6.671 + 6.867 = 13.538\\text{ kN/m}^2$$ 3. Hydrostatic force on each layer:<br>• Oil layer: $F_1 = \\frac{1}{2} p_1 h_1 b = \\frac{1}{2}(6.671)(0.8)(2) = 5.337\\text{ kN}$<br>• Water layer: $F_2 = \\frac{p_1 + p_2}{2} h_2 b = \\frac{6.671 + 13.538}{2}(0.7)(2) = 14.146\\text{ kN}$<br><br>Total hydrostatic thrust: $$F = F_1 + F_2 = 5.337 + 14.146 = 19.48\\text{ kN} \\approx \\mathbf{19.5\\text{ kN}}$$'
  },
  {
    id: 'CE14-Q5',
    numberLabel: 'Q5',
    year: '2014 Intake · June 2015',
    unit: 'Curved Surfaces',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 2 · Shared Group (1/2) · Sector Gate Force',
    sharedGroupId: 'ce14_q5_6',
    sharedTitle: 'Questions 5–6 · 45° Sector Gate on Dam Spillway',
    sharedContext:
      'A $45^\\circ$ sector gate of radius 4.2 m is mounted on the spillway of a dam as shown in the figure below. The gate is hinged and one of its end radial arms is at the same horizontal level as the water surface. The length of the gate is 3.0 m.',
    diagram: 'ce14-fig2',
    diagramLabel: 'Figure 2 · 45° Sector Gate Mounted on a Dam Spillway',
    diagramAlt: 'A 45 degree circular sector gate of radius 4.2 m hinged at the top-right water surface level with water on the left and a hatched spillway block under the bottom tip.',
    givenData: [
      'Sector angle $\\theta = 45^\\circ = \\pi/4\\text{ rad}$',
      'Radius $r = 4.2\\text{ m}$, length $L = 3.0\\text{ m}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The hydrostatic thrust on the gate is:',
    opts: ['203.87 KN', '149.44 KN', '67.96 KN', '49.81 KN'],
    ans: 1,
    hints: [
      'Resolve the hydrostatic thrust on the curved surface into horizontal ($F_H$) and vertical ($F_V$) components.',
      'The horizontal thrust acts on the vertical projection of height $h = r\\sin 45^\\circ$: $F_H = \\frac{1}{2}\\rho g h^2 L$.',
      'The vertical thrust equals the weight of the water column directly above the curved arc: $A_V = A_{\\text{sector}} - A_{\\text{triangle}} = \\frac{1}{2}r^2\\left(\\frac{\\pi}{4} - \\frac{1}{2}\\right)$, then $F_R = \\sqrt{F_H^2 + F_V^2}$.'
    ],
    exp: 'Vertical projection height of the curved arc: $h = r\\sin 45^\\circ = 4.2\\sin 45^\\circ = 2.970\\text{ m}$.<br><br><strong>Horizontal component $F_H$:</strong> $$F_H = \\frac{1}{2}\\rho g h^2 L = \\frac{1}{2}(1000)(9.81)(2.970)^2(3.0) = 129.79\\text{ kN}$$ <strong>Vertical component $F_V$ (upward):</strong><br>The cross-sectional area of water vertically above the curved arc up to the horizontal water surface is the sector area minus the right triangle at the hinge: $$A_V = \\frac{1}{2}r^2\\theta - \\frac{1}{2}(r\\cos 45^\\circ)(r\\sin 45^\\circ) = \\frac{1}{2}(4.2)^2\\left(\\frac{\\pi}{4} - \\frac{1}{2}\\right) = 2.517\\text{ m}^2$$ $$F_V = \\rho g A_V L = (1000)(9.81)(2.517)(3.0) = 74.08\\text{ kN}$$ <strong>Resultant hydrostatic thrust:</strong> $$F_R = \\sqrt{F_H^2 + F_V^2} = \\sqrt{129.79^2 + 74.08^2} = \\mathbf{149.44\\text{ kN}}$$'
  },
  {
    id: 'CE14-Q6',
    numberLabel: 'Q6',
    year: '2014 Intake · June 2015',
    unit: 'Curved Surfaces',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 2 · Shared Group (2/2) · Line of Action Angle',
    sharedGroupId: 'ce14_q5_6',
    sharedTitle: 'Questions 5–6 · 45° Sector Gate on Dam Spillway',
    sharedContext:
      'A $45^\\circ$ sector gate of radius 4.2 m is mounted on the spillway of a dam as shown in the figure below. The gate is hinged and one of its end radial arms is at the same horizontal level as the water surface. The length of the gate is 3.0 m.',
    diagram: 'ce14-fig2',
    diagramLabel: 'Figure 2 · 45° Sector Gate Mounted on a Dam Spillway',
    diagramAlt: 'A 45 degree circular sector gate of radius 4.2 m hinged at the top-right water surface level with water on the left and a hatched spillway block under the bottom tip.',
    givenData: [
      'Sector angle $\\theta = 45^\\circ = \\pi/4\\text{ rad}$',
      'Radius $r = 4.2\\text{ m}$, length $L = 3.0\\text{ m}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The angle of the line of action of the hydrostatic thrust with the horizontal plane is:',
    opts: ["$29^\\circ 43'$", "$39^\\circ 43'$", "$50^\\circ 17'$", "$60^\\circ 17'$"],
    ans: 0,
    hints: [
      'Use the horizontal ($F_H$) and vertical ($F_V$) components computed in Question 5.',
      'The angle $\\alpha$ measured from the horizontal plane is given by $\\tan\\alpha = F_V / F_H$.',
      'Evaluate $\\arctan(74.08 / 129.79) = 29.718^\\circ$ and convert the decimal part to minutes ($0.718 \\times 60 \\approx 43\'$).'
    ],
    exp: 'From Question 5, $F_H = 129.79\\text{ kN}$ and $F_V = 74.08\\text{ kN}$. The angle $\\alpha$ of the resultant thrust with the horizontal plane is: $$\\tan\\alpha = \\frac{F_V}{F_H} = \\frac{74.082}{129.786} = 0.5708$$ $$\\alpha = \\arctan(0.5708) = 29.718^\\circ = \\mathbf{29^\\circ 43\'}$$ (Since all elementary pressure forces on a circular arc are radial, the resultant line of action passes through the hinge at $29^\\circ 43\'$ to the horizontal.)'
  },
  {
    id: 'CE14-Q7',
    numberLabel: 'Q7',
    year: '2014 Intake · June 2015',
    unit: 'Buoyancy & Stability',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 3 · Shared Group (1/3) · Metacentric Height',
    sharedGroupId: 'ce14_q7_9',
    sharedTitle: 'Questions 7–9 · Floating Rectangular Tank Stability',
    sharedContext:
      'A floating tank has the plan view (horizontal cross section) shown in the figure below. It floats in water with its sides vertical and has a submerged depth of 1.5 m. Its centre of gravity is at a height of 2.1 m above the flat bottom.',
    diagram: 'ce14-fig3',
    diagramLabel: 'Figure 3 · Rectangular Plan View of Floating Tank',
    diagramAlt: 'Rectangular plan view of floating tank centered at O, measuring 20 m along X-X (10 m each side) and 6 m along Y-Y (3 m each side), with point A 2 m above O on Y-Y and point B 6 m right of O on X-X.',
    givenData: [
      'Plan: $L = 20\\text{ m}$, $B = 6\\text{ m}$',
      'Submerged depth $d = 1.5\\text{ m}$, $KG = 2.1\\text{ m}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The metacentric height for rolling is,',
    opts: ['6.31 m', '4.21 m', '2.75 m', '0.65 m'],
    ans: 3,
    hints: [
      'Rolling takes place about the longitudinal axis X-X, which has the smaller second moment of area $I_{XX} = \\frac{1}{12} L B^3$.',
      'Compute $BM_{\\text{roll}} = \\frac{I_{XX}}{V} = \\frac{L B^3 / 12}{L B d} = \\frac{B^2}{12 d} = \\frac{6^2}{12(1.5)} = 2.00\\text{ m}$.',
      'Find $BG = KG - KB = 2.1 - (1.5 / 2) = 1.35\\text{ m}$, then subtract $GM_{\\text{roll}} = BM_{\\text{roll}} - BG$.'
    ],
    exp: 'Rolling occurs about the longitudinal axis X-X (minimum second moment of area $I_{XX}$):<br>• Displaced volume: $V = L B d = 20 \\times 6 \\times 1.5 = 180\\text{ m}^3$<br>• Second moment of area: $I_{XX} = \\frac{1}{12} L B^3 = \\frac{1}{12}(20)(6^3) = 360\\text{ m}^4$<br>• Metacentric radius: $$BM_{\\text{roll}} = \\frac{I_{XX}}{V} = \\frac{360}{180} = 2.00\\text{ m}$$ • Centre of buoyancy height: $KB = \\frac{d}{2} = \\frac{1.5}{2} = 0.75\\text{ m}$<br>• Distance $BG = KG - KB = 2.10 - 0.75 = 1.35\\text{ m}$<br><br>Metacentric height for rolling: $$GM_{\\text{roll}} = BM_{\\text{roll}} - BG = 2.00 - 1.35 = \\mathbf{0.65\\text{ m}}$$'
  },
  {
    id: 'CE14-Q8',
    numberLabel: 'Q8',
    year: '2014 Intake · June 2015',
    unit: 'Buoyancy & Stability',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 3 · Shared Group (2/3) · Rolling Tilt Angle',
    sharedGroupId: 'ce14_q7_9',
    sharedTitle: 'Questions 7–9 · Floating Rectangular Tank Stability',
    sharedContext:
      'A floating tank has the plan view (horizontal cross section) shown in the figure below. It floats in water with its sides vertical and has a submerged depth of 1.5 m. Its centre of gravity is at a height of 2.1 m above the flat bottom.',
    diagram: 'ce14-fig3',
    diagramLabel: 'Figure 3 · Rectangular Plan View of Floating Tank',
    diagramAlt: 'Rectangular plan view of floating tank centered at O, measuring 20 m along X-X (10 m each side) and 6 m along Y-Y (3 m each side), with point A 2 m above O on Y-Y and point B 6 m right of O on X-X.',
    givenData: [
      'Plan: $L = 20\\text{ m}$, $B = 6\\text{ m}$, $d = 1.5\\text{ m}$',
      'Load $P = 60\\text{ kN}$ moved $2\\text{ m}$ from O to A',
      '$GM_{\\text{roll}} = 0.65\\text{ m}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The angle of tilt when a load of 60 kN is moved from O to A is,',
    opts: ['$9^\\circ$', '$6^\\circ$', '$3^\\circ$', '$1.5^\\circ$'],
    ans: 1,
    hints: [
      'Moving a load from O to A ($2\\text{ m}$ along Y-Y) produces a rolling moment about axis X-X, so use $GM_{\\text{roll}} = 0.65\\text{ m}$.',
      'Total weight of the floating tank equals the weight of displaced water: $W = \\rho_w g V = 1000 \\times 9.81 \\times 180 = 1765.8\\text{ kN}$.',
      'Compute $\\tan\\theta = \\frac{P \\cdot x_A}{W \\cdot GM_{\\text{roll}}} = \\frac{60 \\times 2}{1765.8 \\times 0.65}$ and convert to degrees.'
    ],
    exp: 'Moving the $60\\text{ kN}$ load $2\\text{ m}$ along Y-Y tilts the tank about axis X-X (rolling, $GM_{\\text{roll}} = 0.65\\text{ m}$).<br><br>Total weight of the floating tank: $$W = \\rho_w g (L B d) = 1000 \\times 9.81 \\times (20 \\times 6 \\times 1.5) = 1765.8\\text{ kN}$$ Equating overturning moment to righting moment: $$\\tan\\theta = \\frac{P \\cdot x_A}{W \\cdot GM_{\\text{roll}}} = \\frac{60 \\times 2}{1765.8 \\times 0.65} = 0.10455$$ $$\\theta = \\arctan(0.10455) = 5.97^\\circ \\approx \\mathbf{6^\\circ}$$ (Small-angle approximation gives $0.10455\\text{ rad} = 5.99^\\circ \\approx 6^\\circ$.)'
  },
  {
    id: 'CE14-Q9',
    numberLabel: 'Q9',
    year: '2014 Intake · June 2015',
    unit: 'Buoyancy & Stability',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 3 · Shared Group (3/3) · Pitching Tilt Angle',
    sharedGroupId: 'ce14_q7_9',
    sharedTitle: 'Questions 7–9 · Floating Rectangular Tank Stability',
    sharedContext:
      'A floating tank has the plan view (horizontal cross section) shown in the figure below. It floats in water with its sides vertical and has a submerged depth of 1.5 m. Its centre of gravity is at a height of 2.1 m above the flat bottom.',
    diagram: 'ce14-fig3',
    diagramLabel: 'Figure 3 · Rectangular Plan View of Floating Tank',
    diagramAlt: 'Rectangular plan view of floating tank centered at O, measuring 20 m along X-X (10 m each side) and 6 m along Y-Y (3 m each side), with point A 2 m above O on Y-Y and point B 6 m right of O on X-X.',
    givenData: [
      'Plan: $L = 20\\text{ m}$, $B = 6\\text{ m}$, $d = 1.5\\text{ m}$',
      'Load $P = 60\\text{ kN}$ moved $6\\text{ m}$ from O to B',
      '$W = 1765.8\\text{ kN}$, $BG = 1.35\\text{ m}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The angle of tilt when a load of 60 kN is moved from O to B is,',
    opts: ['$18^\\circ$', "$9^\\circ 33'$", "$0^\\circ 33'$", 'None of (a), (b) or (c)'],
    ans: 2,
    hints: [
      'Moving the load from O to B ($6\\text{ m}$ along X-X) causes pitching about the transverse axis Y-Y, so use $I_{YY} = \\frac{1}{12} B L^3$.',
      'Compute $BM_{\\text{pitch}} = \\frac{L^2}{12 d} = \\frac{20^2}{12(1.5)} = 22.22\\text{ m}$, giving $GM_{\\text{pitch}} = 22.22 - 1.35 = 20.87\\text{ m}$.',
      'Calculate $\\tan\\theta = \\frac{60 \\times 6}{1765.8 \\times 20.87} \\approx 0.00977$ and convert the tiny angle into degrees and arc-minutes.'
    ],
    exp: 'Moving the $60\\text{ kN}$ load $6\\text{ m}$ along X-X produces pitching about axis Y-Y:<br>• Second moment of area: $I_{YY} = \\frac{1}{12} B L^3 = \\frac{1}{12}(6)(20^3) = 4000\\text{ m}^4$<br>• Metacentric radius: $$BM_{\\text{pitch}} = \\frac{I_{YY}}{V} = \\frac{4000}{180} = 22.22\\text{ m}$$ • Metacentric height for pitching: $$GM_{\\text{pitch}} = BM_{\\text{pitch}} - BG = 22.22 - 1.35 = 20.87\\text{ m}$$ Therefore, $$\\tan\\theta = \\frac{P \\cdot x_B}{W \\cdot GM_{\\text{pitch}}} = \\frac{60 \\times 6}{1765.8 \\times 20.872} = 0.009768$$ $$\\theta = 0.56^\\circ \\approx \\mathbf{0^\\circ 33\'}$$ (Exact value is $0^\\circ 33.6\'$, matching option <strong>(c) $0^\\circ 33\'$</strong>.)'
  },
  {
    id: 'CE14-Q10',
    numberLabel: 'Q10',
    year: '2014 Intake · June 2015',
    unit: 'Flow Kinematics',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Statements · Fluid Flow Concepts',
    text: 'Which of the following statement(s) is(are) correct ?\n(i) In steady flow, the velocity varies with time\n(ii) In turbulent flow, fluid particles move in orderly manner in layers\n(iii) The viscous shear stress in a fluid flow is proportional to the pressure gradient across the flow\n(iv) The path traced by an individual fluid particle is known as a streamline',
    opts: ['iii only', 'iii and iv only', 'All i, ii, iii and iv', 'None of i, ii, iii and iv'],
    ans: 3,
    hints: [
      'Check the definitions of steady flow ($\\partial \\mathbf{v}/\\partial t = 0$) and laminar vs. turbulent flow.',
      'By Newton\'s law of viscosity $\\tau = \\mu\\,(du/dy)$, what gradient is viscous shear stress proportional to?',
      'Distinguish carefully between a pathline (actual trajectory of a single fluid particle over time) and a streamline (instantaneous curve tangent to velocity vectors).'
    ],
    exp: '<strong>(i) Incorrect:</strong> In steady flow, fluid velocity (and other properties) at a fixed point does <em>not</em> vary with time ($\\partial \\mathbf{v}/\\partial t = 0$).<br><strong>(ii) Incorrect:</strong> Orderly layered motion describes <em>laminar</em> flow; turbulent flow is chaotic with irregular eddies and mixing.<br><strong>(iii) Incorrect:</strong> Viscous shear stress $\\tau = \\mu\\,(du/dy)$ is proportional to the <em>velocity gradient</em> across the flow, not the pressure gradient.<br><strong>(iv) Incorrect:</strong> The path traced by an individual fluid particle over time is a <em>pathline</em>, whereas a streamline is everywhere tangent to the instantaneous velocity field.<br><br>Therefore, <strong>None of i, ii, iii and iv</strong> are correct.'
  },
  {
    id: 'CE14-Q11',
    numberLabel: 'Q11',
    year: '2014 Intake · June 2015',
    unit: 'Continuity',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (1/2) · Branching Pipe Discharge',
    sharedGroupId: 'ce14_q11_12',
    sharedTitle: 'Questions 11–12 · Tapering & Branching Water Pipe',
    sharedContext:
      'In a pipe carrying water, the diameter varies from 15 cm at A to 10 cm at B. The pipe is divided at B into two branches C and D. The diameters of C and D are 5 cm and 3 cm respectively. The velocity at A is 2.2 m/s and the flow rate in D is 15.5 litres/s.',
    givenData: [
      '$D_A = 15\\text{ cm}$, $D_B = 10\\text{ cm}$',
      '$D_C = 5\\text{ cm}$, $D_D = 3\\text{ cm}$',
      '$v_A = 2.2\\text{ m/s}$, $Q_D = 15.5\\text{ litres/s}$'
    ],
    text: 'The flow rate in C is',
    opts: ['23.4 litres/s', '38.9 litres/s', '43.4 litres/s', '58.9 litres/s'],
    ans: 0,
    hints: [
      'First compute the total volumetric discharge entering at section A: $Q_A = A_A v_A = \\frac{\\pi D_A^2}{4} v_A$.',
      'Convert $Q_A$ from $\\text{m}^3/\\text{s}$ to $\\text{litres/s}$ by multiplying by $1000$.',
      'Apply continuity at junction B: $Q_A = Q_C + Q_D \\implies Q_C = Q_A - Q_D$.'
    ],
    exp: 'Total discharge at section A ($D_A = 0.15\\text{ m}$, $v_A = 2.2\\text{ m/s}$): $$Q_A = \\frac{\\pi D_A^2}{4}\\,v_A = \\frac{\\pi(0.15)^2}{4}(2.2) = 0.03888\\text{ m}^3/\\text{s} = 38.88\\text{ litres/s}$$ By incompressible continuity at the junction B, $Q_A = Q_C + Q_D$: $$Q_C = Q_A - Q_D = 38.88 - 15.5 = 23.38\\text{ litres/s} \\approx \\mathbf{23.4\\text{ litres/s}}$$'
  },
  {
    id: 'CE14-Q12',
    numberLabel: 'Q12',
    year: '2014 Intake · June 2015',
    unit: 'Continuity',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (2/2) · Velocity at Section B',
    sharedGroupId: 'ce14_q11_12',
    sharedTitle: 'Questions 11–12 · Tapering & Branching Water Pipe',
    sharedContext:
      'In a pipe carrying water, the diameter varies from 15 cm at A to 10 cm at B. The pipe is divided at B into two branches C and D. The diameters of C and D are 5 cm and 3 cm respectively. The velocity at A is 2.2 m/s and the flow rate in D is 15.5 litres/s.',
    givenData: [
      '$D_A = 15\\text{ cm}$, $D_B = 10\\text{ cm}$',
      '$D_C = 5\\text{ cm}$, $D_D = 3\\text{ cm}$',
      '$v_A = 2.2\\text{ m/s}$, $Q_D = 15.5\\text{ litres/s}$'
    ],
    text: 'The flow velocity at B is',
    opts: ['4.95 m/s', '4.40 m/s', '1.97 m/s', '0.81 m/s'],
    ans: 0,
    hints: [
      'Apply the continuity equation between section A and section B (just before the junction): $A_A v_A = A_B v_B$.',
      'Since $A = \\frac{\\pi D^2}{4}$, velocity scales inversely with the square of diameter: $v_B = v_A (D_A / D_B)^2$.',
      'Evaluate $v_B = 2.2 \\times (15 / 10)^2 = 2.2 \\times 2.25$.'
    ],
    exp: 'By continuity between sections A and B: $$A_A v_A = A_B v_B \\implies v_B = v_A \\left(\\frac{D_A}{D_B}\\right)^2 = 2.2 \\times \\left(\\frac{15}{10}\\right)^2 = 2.2 \\times 2.25 = \\mathbf{4.95\\text{ m/s}}$$'
  },
  {
    id: 'CE14-Q13',
    numberLabel: 'Q13',
    year: '2014 Intake · June 2015',
    unit: 'Siphon & Pipeline',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (1/3) · Siphon Pipe Velocity',
    sharedGroupId: 'ce14_q13_15',
    sharedTitle: 'Questions 13–15 · Siphon Discharging from Reservoir',
    sharedContext:
      'Water from a large reservoir is taken through a siphon formed by a pipe of diameter 100 mm and discharged horizontally at an elevation, 10 m below the water surface in the reservoir. The length of the pipe is 75 m and the frictional head loss in the pipe can be taken as 6.5 m. The local head losses can be neglected.',
    givenData: [
      'Pipe $D = 100\\text{ mm} = 0.10\\text{ m}$, $L = 75\\text{ m}$',
      'Elevation drop $H = 10\\text{ m}$, total $h_f = 6.5\\text{ m}$',
      '$h_{\\text{atm}} = 10.3\\text{ m}$ of water, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The flow velocity in the pipe is:',
    opts: ['18.0 m/s', '14.0 m/s', '11.3 m/s', '8.3 m/s'],
    ans: 3,
    hints: [
      'Apply the energy equation (Bernoulli with friction loss) between the large reservoir surface and the horizontal pipe exit.',
      'At the large reservoir surface $p_g = 0, v \\approx 0, z = 10\\text{ m}$; at the open pipe exit $p_g = 0, z = 0$.',
      'Solve $\\frac{v^2}{2g} = 10 - 6.5 = 3.5\\text{ m}$ for $v$.'
    ],
    exp: 'Applying the energy equation from the large reservoir water surface (datum at pipe exit, $z_1 = 10\\text{ m}$) to the atmospheric pipe discharge ($z_2 = 0$, $p_2 = 0$): $$10 = \\frac{v^2}{2g} + h_f \\implies \\frac{v^2}{2g} = 10 - 6.5 = 3.5\\text{ m}$$ $$v = \\sqrt{2(9.81)(3.5)} = \\sqrt{68.67} = 8.29\\text{ m/s} \\approx \\mathbf{8.3\\text{ m/s}}$$'
  },
  {
    id: 'CE14-Q14',
    numberLabel: 'Q14',
    year: '2014 Intake · June 2015',
    unit: 'Siphon & Pipeline',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (2/3) · Siphon Summit Cavitation Limit',
    sharedGroupId: 'ce14_q13_15',
    sharedTitle: 'Questions 13–15 · Siphon Discharging from Reservoir',
    sharedContext:
      'Water from a large reservoir is taken through a siphon formed by a pipe of diameter 100 mm and discharged horizontally at an elevation, 10 m below the water surface in the reservoir. The length of the pipe is 75 m and the frictional head loss in the pipe can be taken as 6.5 m. The local head losses can be neglected.',
    givenData: [
      'Pipe $D = 100\\text{ mm}$, $L = 75\\text{ m}$, $L_{\\text{inlet} \\to A} = 25\\text{ m}$',
      'Total $h_f = 6.5\\text{ m}$, $h_{A,\\text{abs}} \\ge 3\\text{ m}$',
      '$h_{\\text{atm}} = 10.3\\text{ m}$ of water, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The pipe length between the inlet and the highest point A of the siphon is 25 m. If the absolute pressure head at A is to be maintained above 3 m of water, the maximum elevation of A above the water surface level would be:',
    opts: ['0.5 m', '1.6 m', '3.8 m', '4.6 m'],
    ans: 1,
    hints: [
      'For a uniform pipe, frictional head loss is proportional to length: $h_{f,A} = \\frac{25}{75} \\times 6.5 = 2.17\\text{ m}$.',
      'The velocity head inside the uniform siphon pipe is the same as at the exit: $\\frac{v^2}{2g} = 3.50\\text{ m}$ (from Question 13).',
      'Apply Bernoulli in absolute pressure heads from the reservoir surface ($h_{\\text{atm}} = 10.3\\text{ m}, z = 0$) to summit A: $10.3 = 3.0 + z_A + 3.50 + 2.17$.'
    ],
    exp: 'Frictional head loss from the inlet to the summit A ($25\\text{ m}$ of $75\\text{ m}$): $$h_{f,A} = \\frac{25}{75} \\times 6.5 = 2.167\\text{ m}$$ From Question 13, the velocity head throughout the uniform $100\\text{ mm}$ pipe is $\\frac{v^2}{2g} = 3.50\\text{ m}$. Writing the energy equation in <strong>absolute pressure head</strong> between the reservoir surface ($z = 0$, $h_{\\text{atm}} = 10.3\\text{ m}$) and summit A: $$10.3 = h_{A,\\text{abs}} + z_A + \\frac{v^2}{2g} + h_{f,A}$$ $$10.3 = 3.0 + z_A + 3.50 + 2.167 \\implies z_A = 10.3 - 8.667 = 1.633\\text{ m} \\approx \\mathbf{1.6\\text{ m}}$$'
  },
  {
    id: 'CE14-Q15',
    numberLabel: 'Q15',
    year: '2014 Intake · June 2015',
    unit: 'Siphon & Pipeline',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (3/3) · Tank Filling Time',
    sharedGroupId: 'ce14_q13_15',
    sharedTitle: 'Questions 13–15 · Siphon Discharging from Reservoir',
    sharedContext:
      'Water from a large reservoir is taken through a siphon formed by a pipe of diameter 100 mm and discharged horizontally at an elevation, 10 m below the water surface in the reservoir. The length of the pipe is 75 m and the frictional head loss in the pipe can be taken as 6.5 m. The local head losses can be neglected.',
    givenData: [
      'Pipe $D = 100\\text{ mm} = 0.10\\text{ m}$',
      'Flow velocity $v = 8.29\\text{ m/s}$',
      'Tank volume $V = 1000\\text{ m}^3$'
    ],
    text: 'The flow emerging from the pipe is to be collected in a large empty tank. If the volume of the tank is $1000\\text{ m}^3$, the time (in minutes) taken to fill it would be:',
    opts: ['71', '152', '256', '512'],
    ans: 2,
    hints: [
      'Calculate the volumetric flow rate $Q = A v = \\frac{\\pi D^2}{4} v$ using $D = 0.10\\text{ m}$ and $v = 8.29\\text{ m/s}$.',
      'Find filling time in seconds: $t = V / Q = 1000 / 0.0651$.',
      'Divide by $60$ to convert seconds into minutes.'
    ],
    exp: 'Volumetric discharge from the $100\\text{ mm}$ pipe ($v = 8.287\\text{ m/s}$): $$Q = \\frac{\\pi D^2}{4}\\,v = \\frac{\\pi(0.10)^2}{4}(8.287) = 0.06508\\text{ m}^3/\\text{s}$$ Time required to fill the $1000\\text{ m}^3$ tank: $$t = \\frac{1000}{0.06508 \\times 60} = 256.1\\text{ min} \\approx \\mathbf{256\\text{ min}}$$ (Using rounded $v = 8.3\\text{ m/s}$ gives $Q = 0.06519\\text{ m}^3/\\text{s}$ and $t = 255.7\\text{ min} \\approx 256\\text{ min}$.)'
  },
  {
    id: 'CE14-Q16',
    numberLabel: 'Q16',
    year: '2014 Intake · June 2015',
    unit: 'Bernoulli & Energy',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (1/3) · Horizontal Nozzle Exit Velocity',
    sharedGroupId: 'ce14_q16_18',
    sharedTitle: 'Questions 16–18 · Horizontal Pipe Nozzle & Moving 90° Vane',
    sharedContext:
      'A horizontal jet of water emerges from a nozzle fitted to the end of a pipe. The pipe is 100 mm in diameter and the nozzle exit is 50 mm in diameter. The pressure at the entry to the nozzle is $60\\text{ kN/m}^2$. The head loss in the nozzle can be neglected. The jet is deflected by a vane, by $90^\\circ$ relative to the vane, in a horizontal plane. The jet enters the vane tangentially and the frictional resistance on the flow along the vane can be neglected.',
    givenData: [
      'Pipe $D_1 = 100\\text{ mm}$, nozzle exit $D_2 = 50\\text{ mm}$',
      'Nozzle entry gauge pressure $p_1 = 60\\text{ kN/m}^2$',
      'Vane deflection $\\theta = 90^\\circ$ (horizontal, frictionless)',
      '$\\rho_w = 1000\\text{ kg/m}^3$'
    ],
    text: 'What is the velocity of the emerging jet of water from the nozzle?',
    opts: ['2.8 m/s', '11.3 m/s', '14.0 m/s', '16.8 m/s'],
    ans: 1,
    hints: [
      'Relate nozzle entry velocity $v_1$ to exit velocity $v_2$ via continuity: $v_1 = v_2(D_2 / D_1)^2 = v_2 / 4$.',
      'Apply Bernoulli across the horizontal, loss-free nozzle (with $p_2 = 0$ gauge at the free jet): $p_1 + \\frac{1}{2}\\rho v_1^2 = \\frac{1}{2}\\rho v_2^2$.',
      'Substitute $v_1 = v_2 / 4$ to get $p_1 = \\frac{1}{2}\\rho v_2^2\\left(1 - \\frac{1}{16}\\right) = \\frac{15}{32}\\rho v_2^2$ and solve for $v_2$.'
    ],
    exp: 'By continuity between pipe ($D_1 = 100\\text{ mm}$) and nozzle exit ($D_2 = 50\\text{ mm}$): $$v_1 = v_2\\left(\\frac{50}{100}\\right)^2 = \\frac{v_2}{4}$$ Applying Bernoulli along the horizontal nozzle ($z_1 = z_2$, $p_2 = 0$ gauge, no head loss): $$p_1 + \\frac{1}{2}\\rho v_1^2 = \\frac{1}{2}\\rho v_2^2 \\implies 60\\,000 = \\frac{1}{2}(1000)\\left(1 - \\frac{1}{16}\\right)v_2^2$$ $$v_2^2 = \\frac{120 \\times 16}{15} = 128 \\implies v_2 = \\sqrt{128} = 11.31\\text{ m/s} \\approx \\mathbf{11.3\\text{ m/s}}$$'
  },
  {
    id: 'CE14-Q17',
    numberLabel: 'Q17',
    year: '2014 Intake · June 2015',
    unit: 'Impulse & Momentum',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (2/3) · Force on Nozzle',
    sharedGroupId: 'ce14_q16_18',
    sharedTitle: 'Questions 16–18 · Horizontal Pipe Nozzle & Moving 90° Vane',
    sharedContext:
      'A horizontal jet of water emerges from a nozzle fitted to the end of a pipe. The pipe is 100 mm in diameter and the nozzle exit is 50 mm in diameter. The pressure at the entry to the nozzle is $60\\text{ kN/m}^2$. The head loss in the nozzle can be neglected. The jet is deflected by a vane, by $90^\\circ$ relative to the vane, in a horizontal plane. The jet enters the vane tangentially and the frictional resistance on the flow along the vane can be neglected.',
    givenData: [
      'Pipe $D_1 = 100\\text{ mm}$, nozzle exit $D_2 = 50\\text{ mm}$',
      '$p_1 = 60\\text{ kN/m}^2$, $p_2 = 0$ (gauge)',
      '$v_2 = 11.31\\text{ m/s}$, $v_1 = 2.83\\text{ m/s}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$'
    ],
    text: 'What is the force on the nozzle due to the flow through it?',
    opts: ['283 N', '203 N', '188 N', '108 N'],
    ans: 0,
    hints: [
      'Draw a horizontal control volume around the water inside the nozzle: net force on water in the flow direction is $p_1 A_1 - F_{\\text{nozzle} \\to \\text{water}}$.',
      'Equate net force on the fluid to the rate of momentum change: $p_1 A_1 - R_x = \\rho Q (v_2 - v_1)$, where $R_x$ equals the force exerted by the fluid on the nozzle.',
      'Evaluate $p_1 A_1 = 471.2\\text{ N}$ and $\\rho Q (v_2 - v_1) = 188.5\\text{ N}$, then subtract.'
    ],
    exp: 'Taking a control volume around the fluid inside the nozzle:<br>• Entry area $A_1 = \\frac{\\pi(0.10)^2}{4} = 7.854 \\times 10^{-3}\\text{ m}^2$, exit area $A_2 = \\frac{\\pi(0.05)^2}{4} = 1.9635 \\times 10^{-3}\\text{ m}^2$<br>• Discharge $Q = A_2 v_2 = 1.9635 \\times 10^{-3} \\times 11.314 = 0.02221\\text{ m}^3/\\text{s}$<br>• Pressure force at inlet: $p_1 A_1 = 60\\,000 \\times 7.854 \\times 10^{-3} = 471.24\\text{ N}$<br>• Momentum flux change: $\\rho Q(v_2 - v_1) = 1000(0.02221)(11.314 - 2.828) = 188.50\\text{ N}$<br><br>By linear momentum balance ($p_1 A_1 - R_x = \\rho Q(v_2 - v_1)$), the force on the nozzle in the flow direction is: $$R_x = 471.24 - 188.50 = 282.74\\text{ N} \\approx \\mathbf{283\\text{ N}}$$'
  },
  {
    id: 'CE14-Q18',
    numberLabel: 'Q18',
    year: '2014 Intake · June 2015',
    unit: 'Moving Vanes',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (3/3) · Single Moving 90° Vane',
    sharedGroupId: 'ce14_q16_18',
    sharedTitle: 'Questions 16–18 · Horizontal Pipe Nozzle & Moving 90° Vane',
    sharedContext:
      'A horizontal jet of water emerges from a nozzle fitted to the end of a pipe. The pipe is 100 mm in diameter and the nozzle exit is 50 mm in diameter. The pressure at the entry to the nozzle is $60\\text{ kN/m}^2$. The head loss in the nozzle can be neglected. The jet is deflected by a vane, by $90^\\circ$ relative to the vane, in a horizontal plane. The jet enters the vane tangentially and the frictional resistance on the flow along the vane can be neglected.',
    givenData: [
      'Jet exit $D_2 = 50\\text{ mm}$, $v_2 = 11.31\\text{ m/s}$',
      'Vane velocity $u = 4\\text{ m/s}$ in jet direction',
      'Relative deflection $\\theta = 90^\\circ$ (frictionless)',
      '$\\rho_w = 1000\\text{ kg/m}^3$'
    ],
    text: 'What is the force exerted on the vane by the jet of water, when the vane moves in the direction of the jet at a velocity of 4 m/s ?',
    opts: ['90 N', '105 N', '148 N', '210 N'],
    ans: 2,
    hints: [
      'For a single moving vane, work in the vane\'s reference frame: the relative speed striking the vane is $V_r = v_2 - u = 11.31 - 4 = 7.31\\text{ m/s}$.',
      'The mass flow rate intercepted by a single moving vane uses the relative velocity: $\\dot{m}_r = \\rho A_2 V_r$, giving $F_x = \\rho A_2 V_r^2$ and $F_y = \\rho A_2 V_r^2$ for a smooth $90^\\circ$ deflection.',
      'Combine both perpendicular components to get the resultant force: $F_R = \\sqrt{F_x^2 + F_y^2} = \\sqrt{2}\\,\\rho A_2 (v_2 - u)^2$.'
    ],
    exp: 'For a single smooth vane moving at $u = 4\\text{ m/s}$ in the jet direction:<br>• Relative jet velocity entering (and leaving, since frictionless) the vane: $V_r = v_2 - u = 11.314 - 4 = 7.314\\text{ m/s}$<br>• Mass flow rate striking the single vane: $\\dot{m}_r = \\rho A_2 V_r$<br>• Force components exerted by the jet on the vane for $90^\\circ$ relative deflection:<br>&nbsp;&nbsp;$F_x = \\rho A_2 V_r^2 (1 - \\cos 90^\\circ) = 1000\\left(\\frac{\\pi \\times 0.05^2}{4}\\right)(7.314)^2 = 105.0\\text{ N}$<br>&nbsp;&nbsp;$F_y = \\rho A_2 V_r^2 \\sin 90^\\circ = 105.0\\text{ N}$<br><br>Resultant force exerted on the vane: $$F_R = \\sqrt{F_x^2 + F_y^2} = \\sqrt{2}\\,(105.0) = 148.5\\text{ N} \\approx \\mathbf{148\\text{ N}}$$ (Using rounded $v_2 = 11.3\\text{ m/s}$ gives $F_x = F_y = 104.6\\text{ N}$ and $F_R = 148.0\\text{ N}$. Note: the scanned student Answer PDF leaves Q18 unfinished and mistakenly writes $\\rho Q(V - 4)$ and $\\rho Q V$ instead of the relative mass flow rate $\\rho A_2 V_r$ and relative exit speed $V_r$.)'
  },
  {
    id: 'CE14-Q19',
    numberLabel: 'Q19',
    year: '2014 Intake · June 2015',
    unit: 'Centrifugal Pumps',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 4 · Shared Group (1/3) · Operating Flow Rate',
    sharedGroupId: 'ce14_q19_21',
    sharedTitle: 'Questions 19–21 · Centrifugal Pump & Pipeline System',
    sharedContext:
      'A centrifugal pump having the characteristics shown in the figure below is used to pump water between two reservoirs with a water level difference of 50 m. The pipe connecting the reservoirs, in which the pump is installed, is 300 mm in diameter and 5000 m in length. A constant Darcy Friction Factor $\\lambda$ of 0.026 may be assumed for the flow in the pipe and the local head losses can be neglected.',
    diagram: 'ce14-fig4',
    diagramLabel: 'Figure 4 · Pump Characteristic Curves (Head & Efficiency vs Flow Rate)',
    diagramAlt: 'Dual-axis Pump Characteristic Curves plotting Head (m) from 110 m at 0 m3/s to 65 m at 0.2 m3/s, and Efficiency (%) peaking at about 82.6% at 0.12 m3/s.',
    givenData: [
      'Static head $H_s = 50\\text{ m}$',
      'Pipe: $D = 300\\text{ mm}$, $L = 5000\\text{ m}$, $\\lambda = 0.026$',
      'Darcy: $h_f = \\lambda \\frac{L}{D} \\frac{v^2}{2g}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The flow rate in the pipe is (approximately):',
    opts: [
      '$0.045\\text{ m}^3/\\text{s}$',
      '$0.105\\text{ m}^3/\\text{s}$',
      '$0.185\\text{ m}^3/\\text{s}$',
      '$0.20\\text{ m}^3/\\text{s}$'
    ],
    ans: 1,
    hints: [
      'Write the system head curve $H_{\\text{sys}}(Q) = H_s + h_f$ using $v = Q / A$ with $A = \\pi(0.30)^2 / 4 = 0.07069\\text{ m}^2$.',
      'Evaluate the resistance coefficient $K = \\frac{\\lambda L}{2 g D A^2} \\approx 4420.4\\text{ s}^2/\\text{m}^5$, so $H_{\\text{sys}} = 50 + 4420.4\\,Q^2$.',
      'Test the choices against the pump Head curve in Figure 4: at $Q = 0.105\\text{ m}^3/\\text{s}$, $H_{\\text{sys}} = 98.7\\text{ m}$, matching the Head curve.'
    ],
    exp: 'Pipe cross-sectional area: $A = \\frac{\\pi(0.30)^2}{4} = 0.07069\\text{ m}^2$.<br>Using the Darcy equation $h_f = \\lambda\\frac{L}{D}\\frac{Q^2}{2gA^2}$, the pipeline resistance coefficient is: $$K = \\frac{0.026 \\times 5000}{0.30 \\times 2(9.81)(0.07069)^2} = 4420.4\\text{ s}^2/\\text{m}^5$$ System head curve: $$H_{\\text{sys}}(Q) = 50 + 4420.4\\,Q^2$$ Checking intersection with the pump Head curve in Figure 4:<br>• At $Q = 0.045\\text{ m}^3/\\text{s}$: $H_{\\text{sys}} = 59.0\\text{ m}$ (pump gives $\\approx 109\\text{ m}$)<br>• At $Q = 0.105\\text{ m}^3/\\text{s}$: $H_{\\text{sys}} = 50 + 4420.4(0.105)^2 = 98.73\\text{ m}$, matching the pump Head curve ($H_p \\approx 99\\text{ m}$)<br>• At $Q = 0.185\\text{ m}^3/\\text{s}$: $H_{\\text{sys}} = 201.3\\text{ m}$ (far above pump curve)<br><br>Hence the operating flow rate is approximately <strong>$0.105\\text{ m}^3/\\text{s}$</strong>.'
  },
  {
    id: 'CE14-Q20',
    numberLabel: 'Q20',
    year: '2014 Intake · June 2015',
    unit: 'Centrifugal Pumps',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 4 · Shared Group (2/3) · Pump Power Consumption',
    sharedGroupId: 'ce14_q19_21',
    sharedTitle: 'Questions 19–21 · Centrifugal Pump & Pipeline System',
    sharedContext:
      'A centrifugal pump having the characteristics shown in the figure below is used to pump water between two reservoirs with a water level difference of 50 m. The pipe connecting the reservoirs, in which the pump is installed, is 300 mm in diameter and 5000 m in length. A constant Darcy Friction Factor $\\lambda$ of 0.026 may be assumed for the flow in the pipe and the local head losses can be neglected.',
    diagram: 'ce14-fig4',
    diagramLabel: 'Figure 4 · Pump Characteristic Curves (Head & Efficiency vs Flow Rate)',
    diagramAlt: 'Dual-axis Pump Characteristic Curves plotting Head (m) from 110 m at 0 m3/s to 65 m at 0.2 m3/s, and Efficiency (%) peaking at about 82.6% at 0.12 m3/s.',
    givenData: [
      'Operating flow rate $Q = 0.105\\text{ m}^3/\\text{s}$',
      'Operating head $H = 98.73\\text{ m}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The power consumption of the pump is (approximately):',
    opts: ['221 kW', '177 kW', '127 kW', '98 kW'],
    ans: 2,
    hints: [
      'Use the operating point from Question 19: $Q = 0.105\\text{ m}^3/\\text{s}$ and $H = 98.73\\text{ m}$.',
      'Read the efficiency $\\eta$ at $Q = 0.105\\text{ m}^3/\\text{s}$ from the right vertical axis of Figure 4 ($\\eta \\approx 80\\%$).',
      'Calculate input shaft power using $P_{\\text{in}} = \\frac{\\rho_w g Q H}{\\eta}$.'
    ],
    exp: 'At the operating point from Question 19 ($Q = 0.105\\text{ m}^3/\\text{s}$, $H = 98.73\\text{ m}$), reading the efficiency curve in Figure 4 gives $\\eta \\approx 80\\%$:<br>• Hydraulic power output: $P_{\\text{out}} = \\rho_w g Q H = 1000 \\times 9.81 \\times 0.105 \\times 98.73 = 101.7\\text{ kW}$<br>• Pump power consumption: $$P_{\\text{in}} = \\frac{P_{\\text{out}}}{\\eta} = \\frac{101.7}{0.80} = 127.1\\text{ kW} \\approx \\mathbf{127\\text{ kW}}$$'
  },
  {
    id: 'CE14-Q21',
    numberLabel: 'Q21',
    year: '2014 Intake · June 2015',
    unit: 'Centrifugal Pumps',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 4 · Shared Group (3/3) · Two Pumps in Series',
    sharedGroupId: 'ce14_q19_21',
    sharedTitle: 'Questions 19–21 · Centrifugal Pump & Pipeline System',
    sharedContext:
      'A centrifugal pump having the characteristics shown in the figure below is used to pump water between two reservoirs with a water level difference of 50 m. The pipe connecting the reservoirs, in which the pump is installed, is 300 mm in diameter and 5000 m in length. A constant Darcy Friction Factor $\\lambda$ of 0.026 may be assumed for the flow in the pipe and the local head losses can be neglected.',
    diagram: 'ce14-fig4',
    diagramLabel: 'Figure 4 · Pump Characteristic Curves (Head & Efficiency vs Flow Rate)',
    diagramAlt: 'Dual-axis Pump Characteristic Curves plotting Head (m) from 110 m at 0 m3/s to 65 m at 0.2 m3/s, and Efficiency (%) peaking at about 82.6% at 0.12 m3/s.',
    givenData: [
      'Two identical pumps in series: $H_{\\text{series}}(Q) = 2 H_p(Q)$',
      'System head: $H_{\\text{sys}}(Q) = 50 + 4420.4\\,Q^2$'
    ],
    text: 'If two identical pumps with the above characteristics are connected in series, the flow rate in the pipe is (approximately):',
    opts: [
      '$0.08\\text{ m}^3/\\text{s}$',
      '$0.11\\text{ m}^3/\\text{s}$',
      '$0.16\\text{ m}^3/\\text{s}$',
      '$0.19\\text{ m}^3/\\text{s}$'
    ],
    ans: 2,
    hints: [
      'When two identical pumps are connected in series, their heads double at the same flow rate: $H_{\\text{series}}(Q) = 2 H_p(Q)$.',
      'Equate combined pump head to the system head: $2 H_p(Q) = 50 + 4420.4\\,Q^2$, or $H_p(Q) = 25 + 2210.2\\,Q^2$.',
      'Evaluate at $Q = 0.16\\text{ m}^3/\\text{s}$: $H_{\\text{sys}} = 163.2\\text{ m}$, requiring $H_p = 81.6\\text{ m}$ per pump — check Figure 4 at $Q = 0.16$.'
    ],
    exp: 'For two identical pumps in series, the combined head at discharge $Q$ is $2 H_p(Q)$, which must match the system head $H_{\\text{sys}}(Q) = 50 + 4420.4\\,Q^2$:<br>• At $Q = 0.08\\text{ m}^3/\\text{s}$: $H_{\\text{sys}} = 78.3\\text{ m}$ vs. $2 H_p \\approx 2(104) = 208\\text{ m}$<br>• At $Q = 0.11\\text{ m}^3/\\text{s}$: $H_{\\text{sys}} = 103.5\\text{ m}$ vs. $2 H_p \\approx 2(97) = 194\\text{ m}$<br>• At $Q = 0.16\\text{ m}^3/\\text{s}$: $H_{\\text{sys}} = 50 + 4420.4(0.16)^2 = 163.2\\text{ m}$ vs. $2 H_p \\approx 2(81.6) = 163.2\\text{ m}$ ✓<br>• At $Q = 0.19\\text{ m}^3/\\text{s}$: $H_{\\text{sys}} = 209.6\\text{ m}$ vs. $2 H_p \\approx 2(69) = 138\\text{ m}$<br><br>Therefore, the series operating flow rate is approximately <strong>$0.16\\text{ m}^3/\\text{s}$</strong>.'
  },
  {
    id: 'CE14-Q22',
    numberLabel: 'Q22',
    year: '2014 Intake · June 2015',
    unit: 'Hydrostatics',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (1/2) · Accelerating Fuel Tank',
    sharedGroupId: 'ce14_q22_23',
    sharedTitle: 'Questions 22–23 · Hybrid Car Accelerating Fuel Tank',
    sharedContext:
      'A newly designed hybrid electric car has a rectangular fuel tank with reduced size of 600 mm long, 320 mm wide and 240 mm high, mounted horizontally in the car with the long side of the tank parallel to the axis of the rear axle. A fuel warning indicator light is pre-programmed to come on when the fuel level of the tank drops below a sensor level, which is fixed 40 mm above the bottom face and 80 mm from the front face of the tank. The fuel level in the tank is 48 mm above the bottom when the car is stationary.',
    givenData: [
      'Tank: $600\\text{ mm}$ (transverse) $\\times\\ 320\\text{ mm}$ (front-to-back) $\\times\\ 240\\text{ mm}$ (high)',
      'Sensor: $h_s = 40\\text{ mm}$ above bottom, $80\\text{ mm}$ from front face',
      'Stationary depth $h_0 = 48\\text{ mm}$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'What is the linear acceleration of the car when the light just comes on ?',
    opts: ['$0.981\\text{ m/s}^2$', '$1.962\\text{ m/s}^2$', '$2.616\\text{ m/s}^2$', '$2.780\\text{ m/s}^2$'],
    ans: 0,
    hints: [
      'Read the tank orientation carefully: the $600\\text{ mm}$ side is parallel to the rear axle (side-to-side), so the front-to-back length along acceleration is $L = 320\\text{ mm}$.',
      'Under forward acceleration $a$, the free surface tilts downward toward the front with slope $\\tan\\theta = a / g$, pivoting about the longitudinal midpoint ($160\\text{ mm}$ from the front face).',
      'The sensor sits $160 - 80 = 80\\text{ mm}$ ahead of the midpoint and the level drops by $48 - 40 = 8\\text{ mm}$ there, giving $\\tan\\theta = 8 / 80 = 0.10$.'
    ],
    exp: 'Because the $600\\text{ mm}$ side lies parallel to the rear axle (transverse to motion), the tank dimension along the direction of car acceleration (front-to-back) is $L = 320\\text{ mm}$, with midpoint at $x_{\\text{mid}} = 160\\text{ mm}$ from the front face.<br><br>Under forward acceleration $a$, the fuel surface tilts downward toward the front about the midpoint with slope $\\tan\\theta = a / g$. At the sensor ($x_s = 80\\text{ mm}$ from the front, i.e., $\\Delta x = 160 - 80 = 80\\text{ mm}$ ahead of the midpoint), the light activates when the surface drops from $48\\text{ mm}$ to $40\\text{ mm}$ ($\\Delta h = 8\\text{ mm}$): $$\\tan\\theta = \\frac{a}{g} = \\frac{\\Delta h}{\\Delta x} = \\frac{8\\text{ mm}}{80\\text{ mm}} = 0.10$$ (Check front-wall depth: $48 - 160(0.10) = 32\\text{ mm} > 0$, so the bottom is not exposed.)<br><br>Therefore: $$a = 0.10 \\times 9.81 = \\mathbf{0.981\\text{ m/s}^2}$$'
  },
  {
    id: 'CE14-Q23',
    numberLabel: 'Q23',
    year: '2014 Intake · June 2015',
    unit: 'Hydrostatics',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (2/2) · Remaining Fuel Volume',
    sharedGroupId: 'ce14_q22_23',
    sharedTitle: 'Questions 22–23 · Hybrid Car Accelerating Fuel Tank',
    sharedContext:
      'A newly designed hybrid electric car has a rectangular fuel tank with reduced size of 600 mm long, 320 mm wide and 240 mm high, mounted horizontally in the car with the long side of the tank parallel to the axis of the rear axle. A fuel warning indicator light is pre-programmed to come on when the fuel level of the tank drops below a sensor level, which is fixed 40 mm above the bottom face and 80 mm from the front face of the tank. The fuel level in the tank is 48 mm above the bottom when the car is stationary.',
    givenData: [
      'Tank: $W = 0.600\\text{ m}$ (transverse), $L = 0.320\\text{ m}$ (longitudinal), $H = 0.240\\text{ m}$',
      'Trial acceleration: $0 \\to 100\\text{ km/h}$ in $10\\text{ s}$',
      'Sensor: $h_s = 40\\text{ mm}$ at $x_s = 80\\text{ mm}$ from front',
      '$g = 9.81\\text{ m/s}^2$'
    ],
    text: 'During a trial run along a straight flat path, if the vehicle is uniformly accelerated from 0 ~ 100 km/h in 10 seconds, what is the amount of fuel remaining in the tank (in litres), when the fuel indicator light just comes on ?',
    opts: ['8.56', '10.25', '12.03', '15.15'],
    ans: 2,
    hints: [
      'Convert $100\\text{ km/h}$ to $\\text{m/s}$ ($100 / 3.6 = 27.78\\text{ m/s}$) and divide by $10\\text{ s}$ to get $a = 2.778\\text{ m/s}^2$ and free-surface slope $\\tan\\theta = a / g = 0.2832$.',
      'When the light just turns on, the tilted surface passes through $(x_s = 80\\text{ mm},\\, y_s = 40\\text{ mm})$. Check front and rear depths to confirm the fuel forms a full trapezoid with no exposed bottom.',
      'Find the midpoint (mean) depth $y_{\\text{avg}} = 40 + (160 - 80)\\tan\\theta = 62.65\\text{ mm}$ and multiply by the tank footprint $0.320\\text{ m} \\times 0.600\\text{ m}$ (then $\\times 1000$ for litres).'
    ],
    exp: 'Uniform acceleration from $0$ to $100\\text{ km/h}$ ($27.778\\text{ m/s}$) in $10\\text{ s}$: $$a = \\frac{27.778}{10} = 2.778\\text{ m/s}^2 \\implies \\tan\\theta = \\frac{a}{g} = \\frac{2.778}{9.81} = 0.2832$$ When the warning light just comes on, the inclined free surface passes through the sensor at $x_s = 80\\text{ mm}$, $y_s = 40\\text{ mm}$:<br>• Depth at front wall ($x = 0$): $y_{\\text{front}} = 40 - 80(0.2832) = 17.35\\text{ mm} > 0$ (no bottom exposure)<br>• Depth at rear wall ($x = 320\\text{ mm}$): $y_{\\text{rear}} = 40 + 240(0.2832) = 107.96\\text{ mm} < 240\\text{ mm}$ (no top contact)<br>• Mean depth (at midpoint $x = 160\\text{ mm}$): $$y_{\\text{avg}} = \\frac{17.35 + 107.96}{2} = 62.65\\text{ mm} = 0.06265\\text{ m}$$ Remaining fuel volume: $$V = y_{\\text{avg}} \\cdot L \\cdot W = 0.06265 \\times 0.320 \\times 0.600 = 0.01203\\text{ m}^3 = \\mathbf{12.03\\text{ litres}}$$'
  },
  {
    id: 'CE14-Q24',
    numberLabel: 'Q24',
    year: '2014 Intake · June 2015',
    unit: 'Vortex Flow',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (1/2) · Forced Vortex Speed',
    sharedGroupId: 'ce14_q24_25',
    sharedTitle: 'Questions 24–25 · Rotating Open Cylindrical Mixer Vessel',
    sharedContext:
      'An open cylindrical vessel attached to a mixer machine has a diameter of 2.0 m and a height of 3.0 m. The tank is filled with water to a depth of 2.0 m and rotated around its vertical axis. The profile of the free surface is given by $Z = \\frac{\\omega^2 r^2}{2g} + Z_0$ (with the symbols representing their usual notation).',
    givenData: [
      'Diameter $D = 2.0\\text{ m}$ ($R = 1.0\\text{ m}$)',
      'Height $H = 3.0\\text{ m}$, initial depth $h_0 = 2.0\\text{ m}$',
      'Axis depth $Z_0 = 1.0\\text{ m}$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'What is the speed of rotation (in rpm) at which $Z_0 = 1.0\\text{ m}$ and water spills out of the tank ?',
    opts: ['48.6', '59.8', '64.2', '68.6'],
    ans: 1,
    hints: [
      'Water just reaches the rim when $Z = H = 3.0\\text{ m}$ at $r = R = 1.0\\text{ m}$ (which indeed matches $Z_0 = 2.0 - 1.0 = 1.0\\text{ m}$ by paraboloid volume conservation).',
      'Substitute $Z = 3.0\\text{ m}$, $Z_0 = 1.0\\text{ m}$, and $r = 1.0\\text{ m}$ into $Z = \\frac{\\omega^2 r^2}{2g} + Z_0$ to find $\\omega$ in $\\text{rad/s}$.',
      'Convert angular speed from $\\text{rad/s}$ to $\\text{rpm}$ using $N = \\frac{60\\,\\omega}{2\\pi}$.'
    ],
    exp: 'At the onset of spilling, the free surface reaches the top rim ($Z = 3.0\\text{ m}$ at $r = R = 1.0\\text{ m}$), and by volume conservation the drop at the axis equals the $1.0\\text{ m}$ rise at the rim, giving $Z_0 = 2.0 - 1.0 = 1.0\\text{ m}$.<br><br>Substituting into the forced-vortex free-surface equation: $$3.0 = \\frac{\\omega^2 (1.0)^2}{2(9.81)} + 1.0 \\implies \\omega^2 = 2(9.81)(2.0) = 39.24$$ $$\\omega = \\sqrt{39.24} = 6.264\\text{ rad/s}$$ Converting to revolutions per minute: $$N = \\frac{60\\,\\omega}{2\\pi} = \\frac{60 \\times 6.264}{2\\pi} = 59.82\\text{ rpm} \\approx \\mathbf{59.8\\text{ rpm}}$$'
  },
  {
    id: 'CE14-Q25',
    numberLabel: 'Q25',
    year: '2014 Intake · June 2015',
    unit: 'Vortex Flow',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (2/2) · Bottom Gauge Pressure',
    sharedGroupId: 'ce14_q24_25',
    sharedTitle: 'Questions 24–25 · Rotating Open Cylindrical Mixer Vessel',
    sharedContext:
      'An open cylindrical vessel attached to a mixer machine has a diameter of 2.0 m and a height of 3.0 m. The tank is filled with water to a depth of 2.0 m and rotated around its vertical axis. The profile of the free surface is given by $Z = \\frac{\\omega^2 r^2}{2g} + Z_0$ (with the symbols representing their usual notation).',
    givenData: [
      'Radius $R = 1.0\\text{ m}$, $Z_0 = 1.0\\text{ m}$',
      '$\\omega^2 / (2g) = 2.0\\text{ m}^{-1}$ (from Q24)',
      'Point radius $r = 0.6\\text{ m}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'For the above vessel under the same rotational speed, what is the gauge pressure at a point on the bottom (in $\\text{KN/m}^2$), located 0.6 m from the centre ?',
    opts: ['12.24', '14.56', '15.45', '16.87'],
    ans: 3,
    hints: [
      'In a forced vortex with vertical axis, pressure varies hydrostatically in the vertical direction, so bottom gauge pressure at radius $r$ is simply $p = \\rho_w g Z(r)$.',
      'Find the water height $Z(0.6)$ directly above $r = 0.6\\text{ m}$ using $\\frac{\\omega^2}{2g} = 2.0\\text{ m}^{-1}$ and $Z_0 = 1.0\\text{ m}$.',
      'Compute $Z(0.6) = 2.0(0.6)^2 + 1.0 = 1.72\\text{ m}$, then multiply by $\\rho_w g = 9.81\\text{ kN/m}^3$.'
    ],
    exp: 'From Question 24, $\\frac{\\omega^2}{2g} = \\frac{39.24}{2(9.81)} = 2.0\\text{ m}^{-1}$ and $Z_0 = 1.0\\text{ m}$. The vertical depth of water above the bottom at radius $r = 0.6\\text{ m}$ is: $$Z(0.6) = \\frac{\\omega^2 (0.6)^2}{2g} + Z_0 = 2.0(0.36) + 1.0 = 1.72\\text{ m}$$ Since vertical pressure distribution in a forced vortex is hydrostatic, the gauge pressure at the bottom is: $$p = \\rho_w g Z(0.6) = 1000 \\times 9.81 \\times 1.72 = 16\\,873\\text{ N/m}^2 = \\mathbf{16.87\\text{ kN/m}^2}$$'
  }
];
