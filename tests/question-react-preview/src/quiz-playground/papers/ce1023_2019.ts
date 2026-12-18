import type { PlaygroundQuestion } from '../types';

export const CE1023_2019_QUESTIONS: PlaygroundQuestion[] = [
  {
    id: 'CE18-Q1',
    numberLabel: 'Q1',
    year: '2018 Intake · June 2019',
    unit: 'Fluid Properties',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Text-Only 4-Opt · Relative Density',
    givenData: [
      'Volume $V = 2\\text{ m}^3$',
      'Weight $W = 10\\text{ kN}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'If $2\\text{ m}^3$ of a certain liquid weighs 10 kN, its relative density would be:',
    opts: ['0.509', '0.500', '0.0005', '0.590'],
    ans: 0,
    hints: [
      'First compute the specific weight $\\gamma = W / V$ (or mass density $\\rho = W / (gV)$) of the liquid.',
      'Convert $10\\text{ kN}$ to $10\\,000\\text{ N}$ and divide by $g V = 9.81 \\times 2$ to get $\\rho$ in $\\text{kg/m}^3$.',
      'Divide $\\rho$ by the density of water $\\rho_w = 1000\\text{ kg/m}^3$ (equivalently $S = \\gamma / \\gamma_w = 5000 / 9810$).'
    ],
    exp: 'Specific weight of the liquid: $$\\gamma = \\frac{W}{V} = \\frac{10 \\times 10^3\\text{ N}}{2\\text{ m}^3} = 5000\\text{ N/m}^3$$ Density of the liquid: $$\\rho = \\frac{\\gamma}{g} = \\frac{5000}{9.81} = 509.68\\text{ kg/m}^3$$ Relative density (specific gravity): $$S = \\frac{\\rho}{\\rho_w} = \\frac{509.68}{1000} = 0.5097 \\approx \\mathbf{0.509}$$ <em>(The exam key truncates $0.50968$ to $0.509$, matching option <strong>(a)</strong>.)</em>'
  },
  {
    id: 'CE18-Q2',
    numberLabel: 'Q2',
    year: '2018 Intake · June 2019',
    unit: 'Fluid Properties',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Text-Only 4-Opt · Bulk Modulus',
    givenData: [
      '$V = 0.1\\text{ m}^3$',
      '$p_1 = 150\\text{ kPa}$, $p_2 = 2000\\text{ kPa}$',
      'Volume decrease: $-\\Delta V / V = 0.2\\% = 0.002$'
    ],
    text: 'When a liquid with a volume of $0.1\\text{ m}^3$ at 150 kPa is subjected to a pressure of 2000 kPa, its volume get decreased by 0.2%. The bulk modulus of the liquid is:',
    opts: ['92.5 kPa', '925 kPa', '9.25 kPa', '- 92.5 kPa'],
    ans: 1,
    hints: [
      'Bulk modulus of elasticity is defined as $K = -\\frac{\\Delta p}{\\Delta V / V}$, and is always positive for stable fluids.',
      'Calculate the pressure rise $\\Delta p = 2000 - 150 = 1850\\text{ kPa}$ and volumetric strain $\\Delta V / V = -0.2\\% = -0.002$.',
      'Evaluating $1850 / 0.002$ gives $925\\,000\\text{ kPa} = 925\\text{ MPa}$ — note the original paper misprints the unit as kPa in option (b) instead of MPa.'
    ],
    exp: 'Bulk modulus is defined by $$K = -\\frac{\\Delta p}{\\Delta V / V}$$ With $\\Delta p = 2000 - 150 = 1850\\text{ kPa}$ and $\\frac{\\Delta V}{V} = -\\frac{0.2}{100} = -0.002$: $$K = -\\frac{1850\\text{ kPa}}{-0.002} = 925\\,000\\text{ kPa} = \\mathbf{925\\text{ MPa}}$$ <strong>Exam Paper Unit Misprint Note:</strong> All four printed options carry the unit <code>kPa</code> instead of <code>MPa</code> (so both worked answer sheets note "No answer" for the exact printed units). Option <strong>(b) 925 kPa</strong> is the intended answer key corresponding to the true magnitude <strong>$925\\text{ MPa}$</strong>.'
  },
  {
    id: 'CE18-Q3',
    numberLabel: 'Q3',
    year: '2018 Intake · June 2019',
    unit: 'Manometry',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure A · Shared Group (1/2) · Gauge Pressure',
    sharedGroupId: 'ce18_q3_4',
    sharedTitle: 'Questions 3–4 · Figure A · Closed Tank & Open Mercury Manometer',
    sharedContext:
      'The tank in Figure A is closed at top and contains a gas at pressure $p_A$. For the manometer reading shown, (* RD = Relative Density)',
    diagram: 'ce18-figA',
    diagramLabel: 'Figure A · Closed Tank with Oil, Water, and Open U-Tube Mercury Manometer',
    diagramAlt: 'Closed rectangular tank containing gas pA above 100 cm of oil (RD = 0.65) and water, connected to an open U-tube mercury manometer showing 175 cm from gas-oil interface to left mercury surface and 10 cm from left mercury surface down to water-mercury interface.',
    givenData: [
      'Oil: $h_{\\text{oil}} = 100\\text{ cm} = 1.00\\text{ m}$, $S_{\\text{oil}} = 0.65$',
      'Left drop: $175\\text{ cm}$ + $10\\text{ cm}$ to Hg–water interface',
      '$S_{\\text{Hg}} = 13.6$, $h_{\\text{atm}} = 10.3\\text{ m}$ of water',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'What is the gauge pressure of gas ($p_A$) inside the tank?',
    opts: ['- 0.14 kPa', '- 1.40 kPa', '- 0.39 kPa', '- 1.37 kPa'],
    ans: 3,
    hints: [
      'Choose a horizontal datum line through the water–mercury interface in the right leg of the U-tube.',
      'From Figure A, the total height from the gas–oil interface down to that datum is $175 + 10 = 185\\text{ cm}$, so the water column height above the datum is $185 - 100 = 85\\text{ cm} = 0.85\\text{ m}$.',
      'Equate gauge pressures at the datum: $p_A + (0.65)(1.00)\\rho_w g + (1.0)(0.85)\\rho_w g = (13.6)(0.10)\\rho_w g$.'
    ],
    exp: 'Take the horizontal datum at the water–mercury interface in the right limb of the U-tube:<br>• Total depth from gas–oil interface to datum $= 175 + 10 = 185\\text{ cm} = 1.85\\text{ m}$.<br>• Oil column height $h_{\\text{oil}} = 1.00\\text{ m}$ ($S_{\\text{oil}} = 0.65$).<br>• Water column height $h_w = 1.85 - 1.00 = 0.85\\text{ m}$.<br>• Mercury column in the left open limb above the datum $h_{\\text{Hg}} = 10\\text{ cm} = 0.10\\text{ m}$ ($S_{\\text{Hg}} = 13.6$).<br><br>Equating gauge pressures at the datum: $$p_A + \\rho_w g (S_{\\text{oil}} h_{\\text{oil}} + h_w) = \\rho_w g (S_{\\text{Hg}} h_{\\text{Hg}})$$ $$p_A = 1000(9.81)\\big[13.6(0.10) - 0.65(1.00) - 1.0(0.85)\\big] = 9810(1.36 - 0.65 - 0.85)$$ $$p_A = 9810(-0.14) = -1373.4\\text{ Pa} \\approx \\mathbf{-1.37\\text{ kPa}}$$ <em>(Note: Option (a) $-0.14$ is the head in metres of water without multiplying by $\\rho_w g$. One handwritten solution sheet, Answers (2), also derives $-1.37\\text{ kPa}$ correctly but mistakenly circles letter (b) instead of (d); the correct option is <strong>(d)</strong>.)</em>'
  },
  {
    id: 'CE18-Q4',
    numberLabel: 'Q4',
    year: '2018 Intake · June 2019',
    unit: 'Manometry',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure A · Shared Group (2/2) · Absolute Pressure',
    sharedGroupId: 'ce18_q3_4',
    sharedTitle: 'Questions 3–4 · Figure A · Closed Tank & Open Mercury Manometer',
    sharedContext:
      'The tank in Figure A is closed at top and contains a gas at pressure $p_A$. For the manometer reading shown, (* RD = Relative Density)',
    diagram: 'ce18-figA',
    diagramLabel: 'Figure A · Closed Tank with Oil, Water, and Open U-Tube Mercury Manometer',
    diagramAlt: 'Closed rectangular tank containing gas pA above 100 cm of oil (RD = 0.65) and water, connected to an open U-tube mercury manometer showing 175 cm from gas-oil interface to left mercury surface and 10 cm from left mercury surface down to water-mercury interface.',
    givenData: [
      'Oil: $h_{\\text{oil}} = 100\\text{ cm} = 1.00\\text{ m}$, $S_{\\text{oil}} = 0.65$',
      'Left drop: $175\\text{ cm}$ + $10\\text{ cm}$ to Hg–water interface',
      '$S_{\\text{Hg}} = 13.6$, $h_{\\text{atm}} = 10.3\\text{ m}$ of water',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The absolute pressure of gas inside the tank would be:',
    opts: ['100.65 kPa', '99.67 kPa', '10.16 kPa', '101.6 kPa'],
    ans: 1,
    hints: [
      'Absolute pressure is the sum of local atmospheric pressure and gauge pressure: $p_{\\text{abs}} = p_{\\text{atm}} + p_A$.',
      'Compute $p_{\\text{atm}}$ from the cover-sheet constant $h_{\\text{atm}} = 10.3\\text{ m}$ of water: $p_{\\text{atm}} = 1000 \\times 9.81 \\times 10.3 = 101.043\\text{ kPa}$.',
      'Add the negative gauge pressure $p_A = -1.373\\text{ kPa}$ from Question 3.'
    ],
    exp: 'Atmospheric pressure from the given head of $10.3\\text{ m}$ of water: $$p_{\\text{atm}} = \\rho_w g h_{\\text{atm}} = 1000 \\times 9.81 \\times 10.3 = 101\\,043\\text{ Pa} = 101.043\\text{ kPa}$$ Adding the gauge pressure $p_A = -1.373\\text{ kPa}$ from Question 3: $$p_{\\text{abs}} = p_{\\text{atm}} + p_A = 101.043 - 1.373 = \\mathbf{99.67\\text{ kPa}}$$'
  },
  {
    id: 'CE18-Q5',
    numberLabel: 'Q5',
    year: '2018 Intake · June 2019',
    unit: 'Curved Surfaces',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure B · Shared Group (1/3) · Vertical Thrust on Dam',
    sharedGroupId: 'ce18_q5_7',
    sharedTitle: 'Questions 5–7 · Figure B · Dam with Parabolic Upstream Face',
    sharedContext:
      'Figure B shows the cross-section of a dam with a parabolic face. The axis of the parabola is vertical and 12.5 m from the face at the water level. The centroid of the half parabolic cross section of water is 4.68 m from the vertical through O. Note - Area of a parabolic segment: $(2/3) \\times (\\text{width}) \\times (\\text{height})$',
    diagram: 'ce18-figB',
    diagramLabel: 'Figure B · Dam Cross-Section with Parabolic Upstream Face',
    diagramAlt: 'Cross-section of a dam with a parabolic upstream face of height 50 m and top width 12.5 m from vertical parabola axis L-O to M, with horizontal base O-P.',
    givenData: [
      'Water depth $h = 50\\text{ m}$, top width $b = 12.5\\text{ m}$',
      'Centroid of water wedge: $\\bar{x} = 4.68\\text{ m}$ from O',
      'Parabolic area $= \\frac{2}{3} b h$',
      'Unit length $L = 1\\text{ m}$, $\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The vertical component of the hydrostatic thrust per unit length of the dam is:',
    opts: ['8175 kN', '4167 kN', '4087.5 kN', '2043.7 kN'],
    ans: 2,
    hints: [
      'The downward vertical hydrostatic thrust $F_V$ on a curved surface equals the weight of the water column directly above the curved face up to the free surface.',
      'Use the given parabolic segment area formula for region OLM: $A = \\frac{2}{3} \\times 12.5 \\times 50\\text{ m}^2$.',
      'Multiply the area (volume per unit length) by $\\rho_w g = 9.81\\text{ kN/m}^3$.'
    ],
    exp: 'The vertical hydrostatic thrust per unit length equals the weight of water in the half-parabolic region $OLM$ directly above the curved face: $$A_{OLM} = \\frac{2}{3} \\times 12.5 \\times 50 = \\frac{1250}{3} = 416.67\\text{ m}^2$$ $$F_V = \\rho_w g A_{OLM} (1\\text{ m}) = 1000 \\times 9.81 \\times \\frac{1250}{3} = 4\\,087\\,500\\text{ N} = \\mathbf{4087.5\\text{ kN}}$$'
  },
  {
    id: 'CE18-Q6',
    numberLabel: 'Q6',
    year: '2018 Intake · June 2019',
    unit: 'Curved Surfaces',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure B · Shared Group (2/3) · Resultant Hydrostatic Thrust',
    sharedGroupId: 'ce18_q5_7',
    sharedTitle: 'Questions 5–7 · Figure B · Dam with Parabolic Upstream Face',
    sharedContext:
      'Figure B shows the cross-section of a dam with a parabolic face. The axis of the parabola is vertical and 12.5 m from the face at the water level. The centroid of the half parabolic cross section of water is 4.68 m from the vertical through O. Note - Area of a parabolic segment: $(2/3) \\times (\\text{width}) \\times (\\text{height})$',
    diagram: 'ce18-figB',
    diagramLabel: 'Figure B · Dam Cross-Section with Parabolic Upstream Face',
    diagramAlt: 'Cross-section of a dam with a parabolic upstream face of height 50 m and top width 12.5 m from vertical parabola axis L-O to M, with horizontal base O-P.',
    givenData: [
      'Water depth $h = 50\\text{ m}$, top width $b = 12.5\\text{ m}$',
      'Centroid of water wedge: $\\bar{x} = 4.68\\text{ m}$ from O',
      'Parabolic area $= \\frac{2}{3} b h$',
      'Unit length $L = 1\\text{ m}$, $\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The resultant hydrostatic thrust per unit length of the dam is:',
    opts: ['12925.8 kN', '14737.7 kN', '24863.3 kN', '13176.3 kN'],
    ans: 0,
    hints: [
      'Compute the horizontal component $F_H$ on the vertical projection of height $h = 50\\text{ m}$ per unit length: $F_H = \\frac{1}{2}\\rho_w g h^2$.',
      'Evaluate $F_H = 0.5 \\times 1000 \\times 9.81 \\times 50^2 = 12\\,262.5\\text{ kN}$.',
      'Combine with $F_V = 4087.5\\text{ kN}$ from Question 5 using $R = \\sqrt{F_H^2 + F_V^2}$.'
    ],
    exp: 'Horizontal hydrostatic thrust per unit length acts on the vertical projection $OL$ of height $h = 50\\text{ m}$: $$F_H = \\frac{1}{2}\\rho_w g h^2 (1\\text{ m}) = \\frac{1}{2}(1000)(9.81)(50)^2 = 12\\,262.5\\text{ kN}$$ Combining with $F_V = 4087.5\\text{ kN}$ from Question 5: $$R = \\sqrt{F_H^2 + F_V^2} = \\sqrt{12\\,262.5^2 + 4087.5^2} = \\mathbf{12\\,925.8\\text{ kN}}$$'
  },
  {
    id: 'CE18-Q7',
    numberLabel: 'Q7',
    year: '2018 Intake · June 2019',
    unit: 'Curved Surfaces',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure B · Shared Group (3/3) · Line of Action Intersection',
    sharedGroupId: 'ce18_q5_7',
    sharedTitle: 'Questions 5–7 · Figure B · Dam with Parabolic Upstream Face',
    sharedContext:
      'Figure B shows the cross-section of a dam with a parabolic face. The axis of the parabola is vertical and 12.5 m from the face at the water level. The centroid of the half parabolic cross section of water is 4.68 m from the vertical through O. Note - Area of a parabolic segment: $(2/3) \\times (\\text{width}) \\times (\\text{height})$',
    diagram: 'ce18-figB',
    diagramLabel: 'Figure B · Dam Cross-Section with Parabolic Upstream Face',
    diagramAlt: 'Cross-section of a dam with a parabolic upstream face of height 50 m and top width 12.5 m from vertical parabola axis L-O to M, with horizontal base O-P.',
    givenData: [
      'Water depth $h = 50\\text{ m}$, top width $b = 12.5\\text{ m}$',
      'Centroid of water wedge: $\\bar{x} = 4.68\\text{ m}$ from O',
      'Parabolic area $= \\frac{2}{3} b h$',
      'Unit length $L = 1\\text{ m}$, $\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'How far from O, does the line of action of the resultant hydrostatic thrust cuts the horizontal OP?',
    opts: ['104.68 m', '79.68 m', '29.68 m', '54.68 m'],
    ans: 3,
    hints: [
      'Locate the point where $F_H$ and $F_V$ intersect: $F_H$ acts horizontally at height $y = h/3 = 50/3\\text{ m}$ above O, while $F_V$ acts vertically downward at $x = 4.68\\text{ m}$ right of O.',
      'The resultant slopes downward to the right at angle $\\theta$ to the horizontal where $\\tan\\theta = F_V / F_H = 4087.5 / 12262.5 = 1/3$.',
      'Find the horizontal run $\\ell = y / \\tan\\theta = (50/3) / (1/3) = 50\\text{ m}$ beyond $x = 4.68\\text{ m}$, and add them.'
    ],
    exp: 'The horizontal thrust $F_H$ acts through the centre of pressure of the vertical projection at height $y = \\frac{h}{3} = \\frac{50}{3}\\text{ m}$ above base $OP$. The vertical thrust $F_V$ acts downward through the centroid of the water wedge at $x = 4.68\\text{ m}$ to the right of $O$.<br><br>Their lines of action intersect at $(4.68\\text{ m},\\, \\frac{50}{3}\\text{ m})$, and the resultant slopes downward to the right with: $$\\tan\\theta = \\frac{F_V}{F_H} = \\frac{4087.5}{12\\,262.5} = \\frac{1}{3}$$ The extra horizontal distance $\\ell$ travelled before cutting $OP$ ($y = 0$) is: $$\\ell = \\frac{y}{\\tan\\theta} = \\frac{50/3}{1/3} = 50\\text{ m}$$ Therefore, the line of action cuts $OP$ at a distance from $O$ of: $$d = 4.68 + 50 = \\mathbf{54.68\\text{ m}}$$'
  },
  {
    id: 'CE18-Q8',
    numberLabel: 'Q8',
    year: '2018 Intake · June 2019',
    unit: 'Hydrostatic Thrust',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure C · Shared Group (1/3) · Lock Gate Thrust',
    sharedGroupId: 'ce18_q8_10',
    sharedTitle: 'Questions 8–10 · Figure C · Mitre Lock Gates',
    sharedContext:
      'The gates of a lock which is 8 m wide make an angle of $120^\\circ$ with each other in plan as shown in Figure C. Each gate is supported on two hinges which are situated 0.60 m and 7 m above the bottom of the gate. The depths of water on the two sides of the gates are 9 m and 3 m respectively.',
    diagram: 'ce18-figC',
    diagramLabel: 'Figure C · Plan View of 8 m Wide Lock with 120° Mitre Gates',
    diagramAlt: 'Plan view of a lock channel 8 m wide with two mitre gates meeting along the centreline at an obtuse angle of 120 degrees.',
    givenData: [
      'Lock width $W = 8\\text{ m}$, angle between gates $= 120^\\circ$',
      'Hinge heights: $y_1 = 0.60\\text{ m}$, $y_2 = 7\\text{ m}$',
      'Water depths: $h_1 = 9\\text{ m}$, $h_2 = 3\\text{ m}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The resultant hydrostatic thrust on one gate is:',
    opts: ['3263.2 kN', '1412.6 kN', '1631.6 kN', '2825.3 kN'],
    ans: 2,
    hints: [
      'Find the actual length (width) $b$ of one gate in plan: half the lock width is $4\\text{ m}$ and each gate makes $60^\\circ$ with the lock centreline, so $b = 4 / \\sin 60^\\circ = 4.62\\text{ m}$.',
      'Compute the upstream hydrostatic force $F_1 = \\frac{1}{2}\\rho_w g h_1^2 b$ and downstream force $F_2 = \\frac{1}{2}\\rho_w g h_2^2 b$.',
      'Since $F_1$ and $F_2$ oppose each other across the gate, subtract them: $F_R = F_1 - F_2$.'
    ],
    exp: 'Each gate spans half the lock width ($4\\text{ m}$) at $60^\\circ$ to the centreline, so the width of one gate is: $$b = \\frac{4}{\\sin 60^\\circ} = \\frac{8}{\\sqrt{3}} \\approx 4.619\\text{ m} \\;(\\approx 4.62\\text{ m})$$ Hydrostatic forces on the upstream ($9\\text{ m}$) and downstream ($3\\text{ m}$) faces of one gate:<br>• $F_1 = \\frac{1}{2}\\rho_w g h_1^2 b = \\frac{1}{2}(1000)(9.81)(9)^2(4.62) = 1835.55\\text{ kN}$<br>• $F_2 = \\frac{1}{2}\\rho_w g h_2^2 b = \\frac{1}{2}(1000)(9.81)(3)^2(4.62) = 203.95\\text{ kN}$<br><br>Resultant hydrostatic thrust on one gate: $$F_R = F_1 - F_2 = 1835.55 - 203.95 = \\mathbf{1631.6\\text{ kN}}$$ <em>(Using unrounded $b = 8/\\sqrt{3}$ gives $1631.18\\text{ kN}$, matching option <strong>(c) $1631.6\\text{ kN}$</strong>.)</em>'
  },
  {
    id: 'CE18-Q9',
    numberLabel: 'Q9',
    year: '2018 Intake · June 2019',
    unit: 'Hydrostatic Thrust',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure C · Shared Group (2/3) · Centre of Pressure Height',
    sharedGroupId: 'ce18_q8_10',
    sharedTitle: 'Questions 8–10 · Figure C · Mitre Lock Gates',
    sharedContext:
      'The gates of a lock which is 8 m wide make an angle of $120^\\circ$ with each other in plan as shown in Figure C. Each gate is supported on two hinges which are situated 0.60 m and 7 m above the bottom of the gate. The depths of water on the two sides of the gates are 9 m and 3 m respectively.',
    diagram: 'ce18-figC',
    diagramLabel: 'Figure C · Plan View of 8 m Wide Lock with 120° Mitre Gates',
    diagramAlt: 'Plan view of a lock channel 8 m wide with two mitre gates meeting along the centreline at an obtuse angle of 120 degrees.',
    givenData: [
      'Lock width $W = 8\\text{ m}$, angle between gates $= 120^\\circ$',
      'Hinge heights: $y_1 = 0.60\\text{ m}$, $y_2 = 7\\text{ m}$',
      'Water depths: $h_1 = 9\\text{ m}$, $h_2 = 3\\text{ m}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The distance to the line of action of the resultant hydrostatic thrust from the bottom is:',
    opts: ['3.25 m', '0.75 m', '2.25 m', '2.75 m'],
    ans: 0,
    hints: [
      'For each triangular pressure distribution, the centre of pressure lies at one-third of the water depth above the bottom ($h_1/3 = 3\\text{ m}$ and $h_2/3 = 1\\text{ m}$).',
      'Take moments of $F_1$ and $F_2$ about the bottom of the gate: $F_R y_R = F_1(h_1/3) - F_2(h_2/3)$.',
      'Because $F \\propto h^2$, simplify directly to $y_R = \\frac{9^2(3) - 3^2(1)}{9^2 - 3^2} = \\frac{243 - 9}{72}$.'
    ],
    exp: 'Taking moments about the bottom of the gate ($F_1$ acts at $h_1/3 = 3\\text{ m}$ and $F_2$ acts oppositely at $h_2/3 = 1\\text{ m}$): $$F_R \\, y_R = F_1 \\left(\\frac{h_1}{3}\\right) - F_2 \\left(\\frac{h_2}{3}\\right)$$ Since $F_1 / F_2 = h_1^2 / h_2^2 = 81 / 9 = 9$: $$y_R = \\frac{81(3) - 9(1)}{81 - 9} = \\frac{243 - 9}{72} = \\frac{234}{72} = \\mathbf{3.25\\text{ m}}$$'
  },
  {
    id: 'CE18-Q10',
    numberLabel: 'Q10',
    year: '2018 Intake · June 2019',
    unit: 'Hydrostatic Thrust',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure C · Shared Group (3/3) · Hinge Reactions',
    sharedGroupId: 'ce18_q8_10',
    sharedTitle: 'Questions 8–10 · Figure C · Mitre Lock Gates',
    sharedContext:
      'The gates of a lock which is 8 m wide make an angle of $120^\\circ$ with each other in plan as shown in Figure C. Each gate is supported on two hinges which are situated 0.60 m and 7 m above the bottom of the gate. The depths of water on the two sides of the gates are 9 m and 3 m respectively.',
    diagram: 'ce18-figC',
    diagramLabel: 'Figure C · Plan View of 8 m Wide Lock with 120° Mitre Gates',
    diagramAlt: 'Plan view of a lock channel 8 m wide with two mitre gates meeting along the centreline at an obtuse angle of 120 degrees.',
    givenData: [
      'Lock width $W = 8\\text{ m}$, angle between gates $= 120^\\circ$',
      'Hinge heights: $y_1 = 0.60\\text{ m}$, $y_2 = 7\\text{ m}$',
      'Water depths: $h_1 = 9\\text{ m}$, $h_2 = 3\\text{ m}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'Magnitudes of the reactions at top and bottom hinges respectively are:',
    opts: [
      '765 kN and 922.3 kN',
      '1351.2 kN and 1912 kN',
      '584.9 kN and 827.7 kN',
      '675.6 kN and 956 kN'
    ],
    ans: 3,
    hints: [
      'In plan, each gate is held in equilibrium by three concurrent horizontal forces: thrust $F_R$ normal to the gate, reaction $R$ from the other gate perpendicular to the centreline (making $30^\\circ$ with the gate), and total hinge reaction $S$.',
      'Taking moments about the hinge line gives $R\\sin 30^\\circ \\cdot b = F_R (b/2) \\implies R = F_R$, and by symmetry $S = R = F_R = 1631.6\\text{ kN}$.',
      'Split total hinge reaction $S$ vertically between the hinges at $0.60\\text{ m}$ and $7.0\\text{ m}$ using $y_R = 3.25\\text{ m}$: $R_{\\text{top}} = S\\frac{3.25 - 0.60}{7.0 - 0.60}$.'
    ],
    exp: '<strong>Step 1 — Total hinge reaction $S$ in plan:</strong><br>By symmetry, the inter-gate reaction $R$ at the mitre post acts perpendicular to the lock centreline, making an angle $\\alpha = 90^\\circ - 60^\\circ = 30^\\circ$ with the gate plane (and $60^\\circ$ with the normal thrust $F_R$). Taking moments about the hinge axis: $$F_R \\left(\\frac{b}{2}\\right) = (R\\sin 30^\\circ)\\,b \\implies R = \\frac{F_R}{2\\sin 30^\\circ} = F_R$$ Since $F_R$, $R$, and total hinge reaction $S$ are concurrent and symmetric: $$S = R = F_R = 1631.6\\text{ kN}$$ <strong>Step 2 — Distribution between top ($7.0\\text{ m}$) and bottom ($0.60\\text{ m}$) hinges:</strong><br>Because $S$ acts at the same elevation $y_R = 3.25\\text{ m}$ as $F_R$, taking moments about the bottom hinge gives: $$R_{\\text{top}}(7.0 - 0.60) = S(3.25 - 0.60) \\implies R_{\\text{top}} = 1631.6 \\times \\frac{2.65}{6.40} = \\mathbf{675.6\\text{ kN}}$$ $$R_{\\text{bottom}} = S - R_{\\text{top}} = 1631.6 - 675.6 = \\mathbf{956\\text{ kN}}$$'
  },
  {
    id: 'CE18-Q11',
    numberLabel: 'Q11',
    year: '2018 Intake · June 2019',
    unit: 'Buoyancy & Stability',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Text-Only 4-Opt · Floating Block Stability',
    givenData: [
      'Cross-section: width $a$ (horizontal), depth $b$ (vertical)',
      'Longest axis $L$ horizontal',
      'Relative density $= s$'
    ],
    text: 'A block of wood of rectangular cross section, of sides $a$ and $b$, and of length $L$ has a relative density of $s$. If the block is to float in water with its longest axis horizontal and the side $b$ vertical, condition for stable equilibrium can be defined as:',
    opts: [
      '$\\frac{a}{b} > \\sqrt{6s(1 - s)}$',
      '$\\frac{b}{a} > \\sqrt{6s(1 - s)}$',
      '$\\frac{a}{b} > \\sqrt{s(1 - s)}$',
      '$\\frac{b}{a} > \\sqrt{s(1 - s)}$'
    ],
    ans: 0,
    hints: [
      'By vertical equilibrium, the submerged depth is $d = s b$, so $BG = \\frac{b}{2} - \\frac{d}{2} = \\frac{b(1 - s)}{2}$.',
      'Rolling occurs about the longest horizontal axis $L$, so the minimum waterplane second moment of area is $I = \\frac{L a^3}{12}$ and displaced volume is $V = L a d = L a s b$.',
      'Set the stability condition $GM = BM - BG > 0$, i.e. $\\frac{a^2}{12 s b} > \\frac{b(1 - s)}{2}$, and solve for $a/b$.'
    ],
    exp: 'For the block floating with length $L$ horizontal and side $b$ vertical:<br>• Submerged depth from buoyancy: $L a d \\rho_w g = L a b (s \\rho_w g) \\implies d = s b$.<br>• Distance between centre of buoyancy $B$ and centre of gravity $G$: $$BG = \\frac{b}{2} - \\frac{d}{2} = \\frac{b(1 - s)}{2}$$ • Metacentric radius about the critical longitudinal axis $L$: $$BM = \\frac{I_{\\min}}{V_{\\text{sub}}} = \\frac{L a^3 / 12}{L a (s b)} = \\frac{a^2}{12 s b}$$ For stable equilibrium, $GM = BM - BG > 0$: $$\\frac{a^2}{12 s b} > \\frac{b(1 - s)}{2} \\implies \\frac{a^2}{b^2} > 6s(1 - s) \\implies \\mathbf{\\frac{a}{b} > \\sqrt{6s(1 - s)}}$$'
  },
  {
    id: 'CE18-Q12',
    numberLabel: 'Q12',
    year: '2018 Intake · June 2019',
    unit: 'Buoyancy & Stability',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (1/2) · Floating Cone Draft',
    sharedGroupId: 'ce18_q12_13',
    sharedTitle: 'Questions 12–13 · Floating Solid Cone (Vertex Downwards)',
    sharedContext:
      'A solid cone of diameter 20 cm and height 25 cm floats with its vertex downwards in water. If the cone is made of a material with relative density of 0.8,\nNote: 1. Volume of a cone is given by $\\frac{1}{3} \\times \\frac{\\pi d^2}{4} \\times h$\n2. Centre of gravity of a cone is located at $\\frac{1}{4} h$ from the bottom',
    givenData: [
      'Cone diameter $D = 20\\text{ cm}$, height $H = 25\\text{ cm}$',
      'Relative density $s = 0.8$ (vertex downwards)',
      'Volume $= \\frac{1}{3}\\frac{\\pi d^2}{4}h$',
      'CG at $\\frac{1}{4}H$ from flat base ($\\frac{3}{4}H$ from vertex)'
    ],
    text: 'The depth of immersion of the cone is:',
    opts: ['25.0 cm', '23.2 cm', '20.0 cm', '25.2 cm'],
    ans: 1,
    hints: [
      'Because the submerged tip is geometrically similar to the full cone, its waterplane diameter scales linearly with submerged depth $h$: $d/D = h/H$.',
      'Therefore the submerged volume ratio equals $(h/H)^3$.',
      'Equate buoyancy to weight: $(h/H)^3 = s = 0.8$, then solve $h = 25 \\times (0.8)^{1/3}$.'
    ],
    exp: 'Let $h$ be the depth of immersion measured from the downward vertex, and $d$ the waterplane diameter. By similar triangles, $\\frac{d}{D} = \\frac{h}{H}$.<br><br>Equating weight of displaced water to weight of the solid cone: $$\\frac{1}{3}\\frac{\\pi d^2}{4} h \\,\\rho_w g = \\frac{1}{3}\\frac{\\pi D^2}{4} H \\,(s \\rho_w g)$$ $$\\left(\\frac{h}{H}\\right)^3 = s = 0.8 \\implies h = 25 \\times (0.8)^{1/3} = 23.208\\text{ cm} \\approx \\mathbf{23.2\\text{ cm}}$$'
  },
  {
    id: 'CE18-Q13',
    numberLabel: 'Q13',
    year: '2018 Intake · June 2019',
    unit: 'Buoyancy & Stability',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (2/2) · Floating Cone Metacentric Height',
    sharedGroupId: 'ce18_q12_13',
    sharedTitle: 'Questions 12–13 · Floating Solid Cone (Vertex Downwards)',
    sharedContext:
      'A solid cone of diameter 20 cm and height 25 cm floats with its vertex downwards in water. If the cone is made of a material with relative density of 0.8,\nNote: 1. Volume of a cone is given by $\\frac{1}{3} \\times \\frac{\\pi d^2}{4} \\times h$\n2. Centre of gravity of a cone is located at $\\frac{1}{4} h$ from the bottom',
    givenData: [
      'Cone diameter $D = 20\\text{ cm}$, height $H = 25\\text{ cm}$',
      'Relative density $s = 0.8$ (vertex downwards)',
      'Volume $= \\frac{1}{3}\\frac{\\pi d^2}{4}h$',
      'CG at $\\frac{1}{4}H$ from flat base ($\\frac{3}{4}H$ from vertex)'
    ],
    text: 'The metacentric height of the cone is:',
    opts: ['1.35 cm', '3.00 cm', '1.43 cm', '1.65 cm'],
    ans: 2,
    hints: [
      'With vertex $O$ downwards, the flat circular base is at the top, so $OG = \\frac{3}{4}H = 18.75\\text{ cm}$ and $OB = \\frac{3}{4}h = 17.40\\text{ cm}$.',
      'Find the waterplane radius $r = \\frac{10}{25}h = 0.4h$, then compute $BM = \\frac{I}{V_{\\text{sub}}} = \\frac{\\pi r^4 / 4}{\\frac{1}{3}\\pi r^2 h} = \\frac{3 r^2}{4 h} = 0.12 h$.',
      'Evaluate $GM = OB + BM - OG$ using $h = 23.2\\text{ cm}$.'
    ],
    exp: 'Measuring vertically upward from the submerged vertex $O$ (the flat base is at the top):<br>• Centre of gravity: $OG = \\frac{3}{4}H = \\frac{3}{4}(25) = 18.75\\text{ cm}$<br>• Centre of buoyancy (using $h = 23.2\\text{ cm}$ from Q12): $OB = \\frac{3}{4}h = \\frac{3}{4}(23.2) = 17.40\\text{ cm}$<br>• Waterplane radius: $r = \\frac{10}{25}h = 0.4(23.2) = 9.28\\text{ cm}$<br>• Metacentric radius: $$BM = \\frac{I}{V_{\\text{sub}}} = \\frac{\\pi r^4 / 4}{\\frac{1}{3}\\pi r^2 h} = \\frac{3 r^2}{4 h} = \\frac{3(9.28)^2}{4(23.2)} = 2.784\\text{ cm}$$ Therefore, the metacentric height is: $$GM = OB + BM - OG = 17.40 + 2.784 - 18.75 = 1.434\\text{ cm} \\approx \\mathbf{1.43\\text{ cm}}$$'
  },
  {
    id: 'CE18-Q14',
    numberLabel: 'Q14',
    year: '2018 Intake · June 2019',
    unit: 'Continuity',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure D · Porous Pipe Continuity',
    diagram: 'ce18-figD',
    diagramLabel: 'Figure D · Circular Pipe with 4 m Porous Section',
    diagramAlt: 'Horizontal circular pipe of diameter 10 cm with inlet velocity v1, outlet velocity v2, and a 4 m porous wall section emitting fluid uniformly at exit velocity ve.',
    givenData: [
      'Pipe diameter $D = 10\\text{ cm} = 0.10\\text{ m}$',
      'Porous length $L = 4\\text{ m}$',
      '$v_1 = 2.2\\text{ m/s}$, $v_2 = 1.4\\text{ m/s}$',
      'Liquid relative density $= 0.8$'
    ],
    text: 'A circular pipe of 10 cm diameter, carrying a liquid (relative density of 0.8), has a 4 m length which is porous as shown in figure D. In the porous section velocity of exit is constant. If the velocities at inlet and outlet of the porous section are 2.2 m/s and 1.4 m/s respectively, estimate the average velocity ($v_e$) of this emitted discharge.',
    opts: ['0.5 m/s', '0.002 m/s', '0.2 m/s', '0.005 m/s'],
    ans: 3,
    hints: [
      'Apply steady incompressible continuity to the porous section control volume: $Q_1 = Q_2 + Q_{\\text{porous}}$ (density cancels out).',
      'The emitted volumetric discharge is $Q_{\\text{porous}} = \\frac{\\pi D^2}{4}(v_1 - v_2)$ and leaves through cylindrical wall area $A_{\\text{wall}} = \\pi D L$.',
      'Simplify $v_e = \\frac{D(v_1 - v_2)}{4L}$ and substitute $D = 0.10\\text{ m}$, $L = 4\\text{ m}$, $v_1 - v_2 = 0.8\\text{ m/s}$.'
    ],
    exp: 'For steady incompressible flow (liquid density cancels from mass conservation): $$Q_{\\text{in}} = Q_{\\text{out}} + Q_{\\text{porous}} \\implies \\frac{\\pi D^2}{4}(v_1 - v_2) = (\\pi D L)\\, v_e$$ Solving for the uniform exit velocity $v_e$: $$v_e = \\frac{D(v_1 - v_2)}{4L} = \\frac{0.10 \\times (2.2 - 1.4)}{4 \\times 4} = \\frac{0.08}{16} = \\mathbf{0.005\\text{ m/s}}$$'
  },
  {
    id: 'CE18-Q15',
    numberLabel: 'Q15',
    year: '2018 Intake · June 2019',
    unit: 'Bernoulli & Energy',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure E · Shared Group (1/2) · Suction Pipe Pressure',
    sharedGroupId: 'ce18_q15_16',
    sharedTitle: 'Questions 15–16 · Figure E · Reservoir & Pump System',
    sharedContext:
      'Water is pumped at the rate of 150 litres/sec from a reservoir as shown in Figure E. If the pump supplies energy to the flow at the rate of 12 kW, (head losses can be neglected)',
    diagram: 'ce18-figE',
    diagramLabel: 'Figure E · Water Pumped from a Reservoir through 20 cm and 15 cm Pipes',
    diagramAlt: 'Reservoir feeding a 20 cm horizontal suction pipe containing point A at 3 m below the free surface, leading into a pump and up a 15 cm vertical delivery pipe containing point B at 1 m above the free surface.',
    givenData: [
      '$Q = 150\\text{ litres/sec} = 0.15\\text{ m}^3/\\text{s}$',
      'Pump power to flow $P = 12\\text{ kW}$, no losses',
      '$D_A = 20\\text{ cm}$, $z_A = -3\\text{ m}$ below surface',
      '$D_B = 15\\text{ cm}$, $z_B = +1\\text{ m}$ above surface'
    ],
    text: 'Pressure intensity at point A is:',
    opts: [
      '$18.25\\text{ kN/m}^2$',
      '$18.05\\text{ kN/m}^2$',
      '$17.85\\text{ kN/m}^2$',
      '$19.25\\text{ kN/m}^2$'
    ],
    ans: 1,
    hints: [
      'Apply Bernoulli between the large reservoir free surface ($p_0 = 0$, $v_0 \\approx 0$, $z_0 = 3\\text{ m}$) and point A ($z_A = 0$) before the pump.',
      'Calculate velocity at A from $v_A = \\frac{Q}{\\pi D_A^2 / 4} = \\frac{0.15}{\\pi(0.20)^2/4} \\approx 4.775\\text{ m/s}$ and velocity head $v_A^2/(2g) \\approx 1.162\\text{ m}$.',
      'Find pressure head $\\frac{p_A}{\\rho_w g} = 3 - 1.162 = 1.838\\text{ m}$ and multiply by $\\rho_w g = 9.81\\text{ kN/m}^3$.'
    ],
    exp: 'Taking the horizontal suction pipe centreline through A as the datum ($z_A = 0$, reservoir free surface at $z_0 = 3\\text{ m}$):<br>• Flow velocity at A: $$v_A = \\frac{Q}{\\pi D_A^2 / 4} = \\frac{0.15}{\\pi(0.20)^2 / 4} = 4.775\\text{ m/s}$$ • Velocity head at A: $\\frac{v_A^2}{2g} = \\frac{4.775^2}{2(9.81)} = 1.162\\text{ m}$.<br><br>Applying Bernoulli from the reservoir surface to A (neglecting losses): $$0 + 0 + 3 = \\frac{p_A}{\\rho_w g} + 1.162 + 0 \\implies \\frac{p_A}{\\rho_w g} = 1.838\\text{ m}$$ $$p_A = 1000 \\times 9.81 \\times 1.838 = 18.03\\text{ kN/m}^2 \\approx \\mathbf{18.05\\text{ kN/m}^2}$$ <em>(Using rounded $v_A = 4.77\\text{ m/s}$ gives $18.05\\text{ kN/m}^2$ directly, matching option <strong>(b)</strong>.)</em>'
  },
  {
    id: 'CE18-Q16',
    numberLabel: 'Q16',
    year: '2018 Intake · June 2019',
    unit: 'Bernoulli & Energy',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure E · Shared Group (2/2) · Delivery Pipe Pressure',
    sharedGroupId: 'ce18_q15_16',
    sharedTitle: 'Questions 15–16 · Figure E · Reservoir & Pump System',
    sharedContext:
      'Water is pumped at the rate of 150 litres/sec from a reservoir as shown in Figure E. If the pump supplies energy to the flow at the rate of 12 kW, (head losses can be neglected)',
    diagram: 'ce18-figE',
    diagramLabel: 'Figure E · Water Pumped from a Reservoir through 20 cm and 15 cm Pipes',
    diagramAlt: 'Reservoir feeding a 20 cm horizontal suction pipe containing point A at 3 m below the free surface, leading into a pump and up a 15 cm vertical delivery pipe containing point B at 1 m above the free surface.',
    givenData: [
      '$Q = 150\\text{ litres/sec} = 0.15\\text{ m}^3/\\text{s}$',
      'Pump power to flow $P = 12\\text{ kW}$, no losses',
      '$D_A = 20\\text{ cm}$, $z_A = -3\\text{ m}$ below surface',
      '$D_B = 15\\text{ cm}$, $z_B = +1\\text{ m}$ above surface'
    ],
    text: 'Pressure intensity at point B is:',
    opts: [
      '$34.14\\text{ kN/m}^2$',
      '$30.28\\text{ kN/m}^2$',
      '$32.58\\text{ kN/m}^2$',
      '$31.54\\text{ kN/m}^2$'
    ],
    ans: 0,
    hints: [
      'Convert the energy rate supplied by the pump ($12\\text{ kW}$) into pump head: $H_p = \\frac{P}{\\rho_w g Q} = \\frac{12\\,000}{9810 \\times 0.15} = 8.155\\text{ m}$.',
      'Compute velocity at B in the $15\\text{ cm}$ pipe: $v_B = \\frac{0.15}{\\pi(0.15)^2/4} = 8.488\\text{ m/s}$, giving $\\frac{v_B^2}{2g} = 3.672\\text{ m}$.',
      'Apply energy balance from the reservoir surface ($H_0 = 3\\text{ m}$) through the pump to B ($z_B = 4\\text{ m}$): $3 + H_p = 4 + \\frac{p_B}{\\rho_w g} + \\frac{v_B^2}{2g}$.'
    ],
    exp: 'Head added to the water by the pump: $$H_p = \\frac{P}{\\rho_w g Q} = \\frac{12 \\times 10^3}{1000 \\times 9.81 \\times 0.15} = 8.155\\text{ m}$$ Flow velocity in the $15\\text{ cm}$ delivery pipe at B: $$v_B = \\frac{0.15}{\\pi(0.15)^2/4} = 8.488\\text{ m/s} \\implies \\frac{v_B^2}{2g} = \\frac{8.488^2}{2(9.81)} = 3.672\\text{ m}$$ Applying the energy equation from the reservoir surface ($z_0 = 3\\text{ m}$) to B ($z_B = 3 + 1 = 4\\text{ m}$): $$3 + 8.155 = 4 + \\frac{p_B}{\\rho_w g} + 3.672 \\implies \\frac{p_B}{\\rho_w g} = 3.483\\text{ m}$$ $$p_B = 1000 \\times 9.81 \\times 3.483 = 34.16\\text{ kN/m}^2 \\approx \\mathbf{34.14\\text{ kN/m}^2}$$ <em>(Rounding $v_B = 8.49\\text{ m/s}$ and $H_p = 8.15\\text{ m}$ gives $34.14\\text{ kN/m}^2$, matching option <strong>(a)</strong>.)</em>'
  },
  {
    id: 'CE18-Q17',
    numberLabel: 'Q17',
    year: '2018 Intake · June 2019',
    unit: 'Pipe Flow & Friction',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure F · Shared Group (1/2) · Inclined Pipe Pressure',
    sharedGroupId: 'ce18_q17_18',
    sharedTitle: 'Questions 17–18 · Figure F · Inclined Steel Pipeline',
    sharedContext:
      'A steel pipe of 15 cm diameter is laid at a slope and carries water at a rate of 50 litres/sec as shown in Figure F. Points A and B are at 600 m apart along the pipe. If the pressure at B is to be $3\\text{ kg/cm}^2$, (friction factor for the pipe is 0.024)',
    diagram: 'ce18-figF',
    diagramLabel: 'Figure F · Inclined Steel Pipe of Length 600 m and Rise h = 12 m',
    diagramAlt: 'Inclined steel pipe rising vertically by h = 12 m over a pipe length of 600 m from point A to point B, with upward flow direction arrow.',
    givenData: [
      '$D = 15\\text{ cm} = 0.15\\text{ m}$, $L = 600\\text{ m}$, $h = 12\\text{ m}$',
      '$Q = 50\\text{ litres/sec} = 0.05\\text{ m}^3/\\text{s}$',
      '$p_B = 3\\text{ kg/cm}^2$ ($30\\text{ m}$ of water)',
      '$\\lambda = 0.024$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'What pressure must be maintained at A?',
    opts: [
      '$7.96\\text{ kg/cm}^2$',
      '$8.12\\text{ kg/cm}^2$',
      '$79.6\\text{ kg/cm}^2$',
      '$81.2\\text{ kg/cm}^2$'
    ],
    ans: 1,
    hints: [
      'Remember the engineering pressure unit conversion: $1\\text{ kg/cm}^2 = 1\\text{ kgf/cm}^2 = 98.1\\text{ kPa} = 10\\text{ m}$ of water head, so $p_B = 3\\text{ kg/cm}^2$ equals $30\\text{ m}$ of water.',
      'Compute $v = \\frac{0.05}{\\pi(0.15)^2/4} = 2.829\\text{ m/s}$ and Darcy friction loss $h_f = \\lambda\\frac{L}{D}\\frac{v^2}{2g} = 0.024\\left(\\frac{600}{0.15}\\right)\\frac{2.829^2}{2(9.81)} = 39.17\\text{ m}$.',
      'Since pipe diameter is uniform ($v_A = v_B$), add heads: $h_{pA} = h_{pB} + 12 + h_f = 81.17\\text{ m}$ of water, then divide by $10$ to convert back to $\\text{kg/cm}^2$.'
    ],
    exp: 'Converting $p_B = 3\\text{ kg/cm}^2$ (i.e., $\\text{kgf/cm}^2$) into metres of water head ($1\\text{ kgf/cm}^2 = 98.1\\text{ kPa} = 10\\text{ m}$ of water): $$\\frac{p_B}{\\rho_w g} = \\frac{3 \\times 9.81 \\times 10^4}{1000 \\times 9.81} = 30.0\\text{ m}$$ Flow velocity in the $15\\text{ cm}$ pipe: $$v = \\frac{Q}{A} = \\frac{0.05}{\\pi(0.15)^2/4} = 2.829\\text{ m/s}$$ Frictional head loss by the Darcy equation: $$h_f = \\lambda\\frac{L}{D}\\frac{v^2}{2g} = 0.024 \\times \\frac{600}{0.15} \\times \\frac{2.829^2}{2(9.81)} = 39.17\\text{ m}$$ Applying the energy equation from A ($z_A = 0$) to B ($z_B = 12\\text{ m}$), where velocity heads cancel ($v_A = v_B$): $$\\frac{p_A}{\\rho_w g} = \\frac{p_B}{\\rho_w g} + 12 + h_f = 30.0 + 12.0 + 39.17 = 81.17\\text{ m of water}$$ Converting back to $\\text{kg/cm}^2$: $$p_A = \\frac{81.17}{10} = 8.117\\text{ kg/cm}^2 \\approx \\mathbf{8.12\\text{ kg/cm}^2}$$'
  },
  {
    id: 'CE18-Q18',
    numberLabel: 'Q18',
    year: '2018 Intake · June 2019',
    unit: 'Pipe Flow & Friction',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure F · Shared Group (2/2) · Aged Pipe Capacity',
    sharedGroupId: 'ce18_q17_18',
    sharedTitle: 'Questions 17–18 · Figure F · Inclined Steel Pipeline',
    sharedContext:
      'A steel pipe of 15 cm diameter is laid at a slope and carries water at a rate of 50 litres/sec as shown in Figure F. Points A and B are at 600 m apart along the pipe. If the pressure at B is to be $3\\text{ kg/cm}^2$, (friction factor for the pipe is 0.024)',
    diagram: 'ce18-figF',
    diagramLabel: 'Figure F · Inclined Steel Pipe of Length 600 m and Rise h = 12 m',
    diagramAlt: 'Inclined steel pipe rising vertically by h = 12 m over a pipe length of 600 m from point A to point B, with upward flow direction arrow.',
    givenData: [
      '$D = 15\\text{ cm} = 0.15\\text{ m}$, $L = 600\\text{ m}$, $h = 12\\text{ m}$',
      'Initial $Q_1 = 50\\text{ litres/sec}$, $\\lambda_1 = 0.024$',
      'Aged $\\lambda_2 = 3\\lambda_1 = 0.072$',
      'Same pressures at A and B'
    ],
    text: 'What will be the capacity of the pipe after 10 years of service when the friction factor gets tripled? (Assume the same pressures at A and B)',
    opts: ['29.8 litres/sec', '27.8 litres/sec', '27.4 litres/sec', '28.8 litres/sec'],
    ans: 3,
    hints: [
      'Because $p_A$, $p_B$, and elevation difference $h = 12\\text{ m}$ remain unchanged, the available frictional head loss $h_f$ is identical.',
      'From the Darcy equation, $h_f = \\lambda\\frac{L}{D}\\frac{Q^2}{2gA^2}$, so for fixed $h_f$ and pipe geometry, $\\lambda Q^2 = \\text{constant}$.',
      'Set $(3\\lambda_1) Q_2^2 = \\lambda_1 Q_1^2 \\implies Q_2 = Q_1 / \\sqrt{3} = 50 / \\sqrt{3}$.'
    ],
    exp: 'With the same pressures at A and B and the same elevation rise $h = 12\\text{ m}$, the available frictional head loss $h_f = 39.17\\text{ m}$ is unchanged. Since $h_f \\propto \\lambda Q^2$: $$\\lambda_1 Q_1^2 = \\lambda_2 Q_2^2 = (3\\lambda_1) Q_2^2$$ $$Q_2 = \\frac{Q_1}{\\sqrt{3}} = \\frac{50}{\\sqrt{3}} = 28.87\\text{ litres/sec} \\approx \\mathbf{28.8\\text{ litres/sec}}$$'
  },
  {
    id: 'CE18-Q19',
    numberLabel: 'Q19',
    year: '2018 Intake · June 2019',
    unit: 'Impulse & Momentum',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure G · Shared Group (1/3) · Junction Flow Velocities',
    sharedGroupId: 'ce18_q19_21',
    sharedTitle: 'Questions 19–21 · Figure G · Dividing Pipe Junction',
    sharedContext:
      'Water flows through a pipe junction where pipes of different diameters are connected as shown in Figure G. Fluid pressure ($p_1$) at section 1 is 25 kPa. Flow rate at section 1 is 12 litres/sec while flow rate at section 3 is 4 litres/sec. Flow directions and pipe diameters are shown in the figure.',
    diagram: 'ce18-figG',
    diagramLabel: 'Figure G · Dividing Pipe Junction (10 cm, 8 cm, and 6 cm at 60°)',
    diagramAlt: 'Pipe junction with vertical inlet section 1 (10 cm DIA., v1), vertical outlet section 2 (8 cm DIA., v2), and side branch section 3 (6 cm DIA., v3) angled at 60 degrees above horizontal.',
    givenData: [
      'Section 1: $D_1 = 10\\text{ cm}$, $Q_1 = 12\\text{ L/s}$, $p_1 = 25\\text{ kPa}$',
      'Section 2: $D_2 = 8\\text{ cm}$ (straight outlet)',
      'Section 3: $D_3 = 6\\text{ cm}$, $Q_3 = 4\\text{ L/s}$, $60^\\circ$ to horizontal',
      '$\\rho_w = 1000\\text{ kg/m}^3$'
    ],
    text: 'Flow velocities $v_1$, $v_2$, and $v_3$ respectively are:',
    opts: [
      '1.592 m/s, 1.528 m/s, 1.415 m/s',
      '0.382 m/s, 0.398 m/s, 0.354 m/s',
      '0.398 m/s, 0.382 m/s, 0.354 m/s',
      '1.528 m/s, 1.592 m/s, 1.415 m/s'
    ],
    ans: 3,
    hints: [
      'Apply continuity at the junction to find $Q_2 = Q_1 - Q_3 = 12 - 4 = 8\\text{ litres/sec} = 0.008\\text{ m}^3/\\text{s}$.',
      'Compute each mean velocity using $v = \\frac{Q}{\\pi D^2 / 4} = \\frac{4Q}{\\pi D^2}$ (remember to use diameters in metres, not radii!).',
      'Check the order carefully: $v_1 = 1.528\\text{ m/s}$, $v_2 = 1.592\\text{ m/s}$, $v_3 = 1.415\\text{ m/s}$.'
    ],
    exp: 'By continuity, $Q_2 = Q_1 - Q_3 = 12 - 4 = 8\\text{ L/s} = 0.008\\text{ m}^3/\\text{s}$. Using $v = \\frac{4Q}{\\pi D^2}$:<br>• $v_1 = \\frac{4(0.012)}{\\pi(0.10)^2} = \\mathbf{1.528\\text{ m/s}}$<br>• $v_2 = \\frac{4(0.008)}{\\pi(0.08)^2} = \\mathbf{1.592\\text{ m/s}}$<br>• $v_3 = \\frac{4(0.004)}{\\pi(0.06)^2} = \\mathbf{1.415\\text{ m/s}}$<br><br>Watch the order in option (a) vs option (d): $v_1, v_2, v_3$ respectively are <strong>$1.528\\text{ m/s}, 1.592\\text{ m/s}, 1.415\\text{ m/s}$</strong> (option <strong>(d)</strong>).'
  },
  {
    id: 'CE18-Q20',
    numberLabel: 'Q20',
    year: '2018 Intake · June 2019',
    unit: 'Impulse & Momentum',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure G · Shared Group (2/3) · Junction Outlet Pressures',
    sharedGroupId: 'ce18_q19_21',
    sharedTitle: 'Questions 19–21 · Figure G · Dividing Pipe Junction',
    sharedContext:
      'Water flows through a pipe junction where pipes of different diameters are connected as shown in Figure G. Fluid pressure ($p_1$) at section 1 is 25 kPa. Flow rate at section 1 is 12 litres/sec while flow rate at section 3 is 4 litres/sec. Flow directions and pipe diameters are shown in the figure.',
    diagram: 'ce18-figG',
    diagramLabel: 'Figure G · Dividing Pipe Junction (10 cm, 8 cm, and 6 cm at 60°)',
    diagramAlt: 'Pipe junction with vertical inlet section 1 (10 cm DIA., v1), vertical outlet section 2 (8 cm DIA., v2), and side branch section 3 (6 cm DIA., v3) angled at 60 degrees above horizontal.',
    givenData: [
      'Section 1: $D_1 = 10\\text{ cm}$, $Q_1 = 12\\text{ L/s}$, $p_1 = 25\\text{ kPa}$',
      'Section 2: $D_2 = 8\\text{ cm}$ (straight outlet)',
      'Section 3: $D_3 = 6\\text{ cm}$, $Q_3 = 4\\text{ L/s}$, $60^\\circ$ to horizontal',
      '$\\rho_w = 1000\\text{ kg/m}^3$'
    ],
    text: 'Fluid pressures $p_2$ and $p_3$ at sections 2 and 3 respectively are:',
    opts: [
      '$24.9\\text{ kN/m}^2$ and $25.17\\text{ kN/m}^2$',
      '$18.6\\text{ kN/m}^2$ and $45.61\\text{ kN/m}^2$',
      '$25.64\\text{ kN/m}^2$ and $28.5\\text{ kN/m}^2$',
      '$29.3\\text{ kN/m}^2$ and $32.45\\text{ kN/m}^2$'
    ],
    ans: 0,
    hints: [
      'Treat the junction as lying in a horizontal plane (no elevation differences given) with negligible losses, and apply Bernoulli from section 1 to sections 2 and 3.',
      'Use $p_2 = p_1 + \\frac{1}{2}\\rho_w(v_1^2 - v_2^2)$: since $v_2 > v_1$, $p_2$ drops slightly below $25\\text{ kPa}$.',
      'Use $p_3 = p_1 + \\frac{1}{2}\\rho_w(v_1^2 - v_3^2)$: since $v_3 < v_1$, $p_3$ rises slightly above $25\\text{ kPa}$.'
    ],
    exp: 'Applying Bernoulli to the horizontal loss-free junction with $v_1 = 1.528\\text{ m/s}$, $v_2 = 1.592\\text{ m/s}$, $v_3 = 1.415\\text{ m/s}$:<br>• At section 2: $$p_2 = p_1 + \\frac{1}{2}\\rho_w(v_1^2 - v_2^2) = 25\\,000 + 500(1.528^2 - 1.592^2) = 24\\,900\\text{ Pa} = \\mathbf{24.9\\text{ kN/m}^2}$$ • At section 3: $$p_3 = p_1 + \\frac{1}{2}\\rho_w(v_1^2 - v_3^2) = 25\\,000 + 500(1.528^2 - 1.415^2) = 25\\,166\\text{ Pa} \\approx \\mathbf{25.17\\text{ kN/m}^2}$$'
  },
  {
    id: 'CE18-Q21',
    numberLabel: 'Q21',
    year: '2018 Intake · June 2019',
    unit: 'Impulse & Momentum',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure G · Shared Group (3/3) · Resultant Force on Junction',
    sharedGroupId: 'ce18_q19_21',
    sharedTitle: 'Questions 19–21 · Figure G · Dividing Pipe Junction',
    sharedContext:
      'Water flows through a pipe junction where pipes of different diameters are connected as shown in Figure G. Fluid pressure ($p_1$) at section 1 is 25 kPa. Flow rate at section 1 is 12 litres/sec while flow rate at section 3 is 4 litres/sec. Flow directions and pipe diameters are shown in the figure.',
    diagram: 'ce18-figG',
    diagramLabel: 'Figure G · Dividing Pipe Junction (10 cm, 8 cm, and 6 cm at 60°)',
    diagramAlt: 'Pipe junction with vertical inlet section 1 (10 cm DIA., v1), vertical outlet section 2 (8 cm DIA., v2), and side branch section 3 (6 cm DIA., v3) angled at 60 degrees above horizontal.',
    givenData: [
      'Section 1: $D_1 = 10\\text{ cm}$, $Q_1 = 12\\text{ L/s}$, $p_1 = 25\\text{ kPa}$',
      'Section 2: $D_2 = 8\\text{ cm}$, $Q_2 = 8\\text{ L/s}$, $p_2 = 24.9\\text{ kPa}$',
      'Section 3: $D_3 = 6\\text{ cm}$, $Q_3 = 4\\text{ L/s}$, $p_3 = 25.17\\text{ kPa}$',
      'Branch angle $= 60^\\circ$ to horizontal ($30^\\circ$ to main axis)'
    ],
    text: 'Resultant force acting on the pipe junction due to water flow is:',
    opts: ['40.85 kN', '39.76 kN', '41.53 kN', '38.23 kN'],
    ans: 1,
    hints: [
      'Compute pressure forces on the control volume faces: $F_{p1} = p_1 A_1 = 196.35\\text{ N}$, $F_{p2} = p_2 A_2 = 125.16\\text{ N}$, and $F_{p3} = p_3 A_3 = 71.16\\text{ N}$.',
      'Resolve the linear momentum equation along the main pipe axis ($y$, upward) and perpendicular to it ($x$, rightward), noting branch 3 is at $60^\\circ$ to the horizontal ($\\cos 60^\\circ = 0.5$, $\\sin 60^\\circ = \\sqrt{3}/2$).',
      'You obtain $F_x = -38.41\\text{ N}$, $F_y = 10.26\\text{ N}$, and $F_R = 39.76\\text{ N}$ — note the exam paper misprints kN instead of N across all four options.'
    ],
    exp: 'Let $+y$ point along the main pipe (from section 1 to section 2) and $+x$ point horizontally to the right (so branch 3 points along $(\\cos 60^\\circ,\\, \\sin 60^\\circ) = (0.5,\\, \\frac{\\sqrt{3}}{2})$).<br><br><strong>1. Pressure forces at the three sections:</strong><br>• $p_1 A_1 = 25\\,000 \\times \\frac{\\pi(0.10)^2}{4} = 196.35\\text{ N}$<br>• $p_2 A_2 = 24\\,901 \\times \\frac{\\pi(0.08)^2}{4} = 125.16\\text{ N}$<br>• $p_3 A_3 = 25\\,166 \\times \\frac{\\pi(0.06)^2}{4} = 71.16\\text{ N}$<br><br><strong>2. Momentum balance (force of fluid ON pipe junction):</strong><br>• Along $x$ (perpendicular to main pipe): $$F_x = -p_3 A_3 \\cos 60^\\circ - \\rho_w Q_3 v_3 \\cos 60^\\circ = -(71.16 + 1000 \\times 0.004 \\times 1.415)(0.5) = -38.41\\text{ N}$$ • Along $y$ (along main pipe): $$F_y = p_1 A_1 - p_2 A_2 - p_3 A_3 \\sin 60^\\circ + \\rho_w(Q_1 v_1 - Q_2 v_2 - Q_3 v_3 \\sin 60^\\circ)$$ $$F_y = 196.35 - 125.16 - 61.62 + 18.33 - 12.73 - 4.90 = +10.26\\text{ N}$$ <strong>3. Resultant force magnitude:</strong> $$F_R = \\sqrt{(-38.41)^2 + (10.26)^2} = \\mathbf{39.76\\text{ N}}$$ <strong>Exam Paper Unit Misprint Note:</strong> All four printed choices state <code>kN</code> instead of <code>N</code> (a factor of $1000\\times$ typo, which is why worked sheet Answers (1) writes "No answer" after obtaining $39.76\\text{ N}$, and Answers (2) omits Q21). Option <strong>(b) 39.76 kN</strong> is the intended answer key corresponding to the true force <strong>$39.76\\text{ N}$</strong>.'
  },
  {
    id: 'CE18-Q22',
    numberLabel: 'Q22',
    year: '2018 Intake · June 2019',
    unit: 'Centrifugal Pumps',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure H · Shared Group (1/3) · Operating Flow Rate',
    sharedGroupId: 'ce18_q22_24',
    sharedTitle: 'Questions 22–24 · Figure H · Centrifugal Pump & Pipeline System',
    sharedContext:
      'Two reservoirs with a water level difference of 8 m are connected by a pipe of diameter 120 mm and length 15 m. Darcy Friction Factor $\\lambda$ for the pipe is 0.005. A centrifugal pump having the characteristics shown in Figure H is installed in the pipe and water is pumped from the lower reservoir to the upper reservoir. The minor losses in the pipe can be neglected.',
    diagram: 'ce18-figH',
    diagramLabel: 'Figure H · Centrifugal Pump Head and Efficiency Curves',
    diagramAlt: 'Dual-axis centrifugal pump chart showing Head (m) dropping from 92 m at 0 m3/s to 20 m at 0.6 m3/s, and Efficiency (%) peaking near 81.5% at 0.31 m3/s and ending at 30% at 0.6 m3/s.',
    givenData: [
      'Static head $H_s = 8\\text{ m}$',
      'Pipe: $D = 120\\text{ mm} = 0.12\\text{ m}$, $L = 15\\text{ m}$',
      'Darcy friction factor $\\lambda = 0.005$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The flow rate in the pipe is (approximately):',
    opts: [
      '$0.47\\text{ m}^3/\\text{s}$',
      '$0.38\\text{ m}^3/\\text{s}$',
      '$0.43\\text{ m}^3/\\text{s}$',
      '$0.35\\text{ m}^3/\\text{s}$'
    ],
    ans: 2,
    hints: [
      'Build the system head curve $H_{\\text{sys}}(Q) = H_s + \\lambda\\frac{L}{D}\\frac{Q^2}{2gA^2}$ with $A = \\frac{\\pi(0.12)^2}{4} = 0.01131\\text{ m}^2$.',
      'Compute the resistance coefficient $K = \\frac{0.005 \\times 15}{0.12 \\times 2(9.81)(0.01131)^2} \\approx 249.04\\text{ s}^2/\\text{m}^5$, giving $H_{\\text{sys}} = 8 + 249.04\\,Q^2$.',
      'Test the candidate flow rates on Figure H: at $Q = 0.43\\text{ m}^3/\\text{s}$, $H_{\\text{sys}} = 54.05\\text{ m}$, matching the pump Head curve.'
    ],
    exp: 'Pipe cross-sectional area: $A = \\frac{\\pi(0.12)^2}{4} = 0.01131\\text{ m}^2$.<br>System head curve (minor losses neglected): $$H_{\\text{sys}}(Q) = H_s + \\lambda\\frac{L}{D}\\frac{Q^2}{2gA^2} = 8 + \\frac{0.005 \\times 15}{0.12 \\times 2(9.81)(0.01131)^2}Q^2 = 8 + 249.04\\,Q^2$$ Evaluating $H_{\\text{sys}}$ against the pump Head curve in Figure H:<br>• At $Q = 0.35$: $H_{\\text{sys}} = 38.5\\text{ m}$ (well below pump head $\\approx 65\\text{ m}$)<br>• At $Q = 0.38$: $H_{\\text{sys}} = 44.0\\text{ m}$ (below pump head $\\approx 61\\text{ m}$)<br>• At $Q = 0.43$: $H_{\\text{sys}} = 8 + 249.04(0.43)^2 = 54.05\\text{ m}$ — intersects the pump Head curve cleanly!<br>• At $Q = 0.47$: $H_{\\text{sys}} = 63.0\\text{ m}$ (well above pump head $\\approx 47\\text{ m}$)<br><br>Therefore, the operating flow rate is approximately <strong>$0.43\\text{ m}^3/\\text{s}$</strong>.'
  },
  {
    id: 'CE18-Q23',
    numberLabel: 'Q23',
    year: '2018 Intake · June 2019',
    unit: 'Centrifugal Pumps',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure H · Shared Group (2/3) · Pump Power Consumption',
    sharedGroupId: 'ce18_q22_24',
    sharedTitle: 'Questions 22–24 · Figure H · Centrifugal Pump & Pipeline System',
    sharedContext:
      'Two reservoirs with a water level difference of 8 m are connected by a pipe of diameter 120 mm and length 15 m. Darcy Friction Factor $\\lambda$ for the pipe is 0.005. A centrifugal pump having the characteristics shown in Figure H is installed in the pipe and water is pumped from the lower reservoir to the upper reservoir. The minor losses in the pipe can be neglected.',
    diagram: 'ce18-figH',
    diagramLabel: 'Figure H · Centrifugal Pump Head and Efficiency Curves',
    diagramAlt: 'Dual-axis centrifugal pump chart showing Head (m) dropping from 92 m at 0 m3/s to 20 m at 0.6 m3/s, and Efficiency (%) peaking near 81.5% at 0.31 m3/s and ending at 30% at 0.6 m3/s.',
    givenData: [
      'Static head $H_s = 8\\text{ m}$',
      'Pipe: $D = 120\\text{ mm} = 0.12\\text{ m}$, $L = 15\\text{ m}$',
      'Darcy friction factor $\\lambda = 0.005$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The power consumption of the pump is (approximately):',
    opts: ['326 kW', '286 kW', '337 kW', '292 kW'],
    ans: 0,
    hints: [
      'From Question 22, the operating point is $Q = 0.43\\text{ m}^3/\\text{s}$ and $H = 54.05\\text{ m}$.',
      'Read the pump efficiency $\\eta$ at $Q = 0.43\\text{ m}^3/\\text{s}$ on the right vertical axis of Figure H: $\\eta \\approx 70\\%$.',
      'Compute shaft input power $P_{\\text{in}} = \\frac{\\rho_w g Q H}{\\eta} = \\frac{1000 \\times 9.81 \\times 0.43 \\times 54.05}{0.70}$.'
    ],
    exp: 'At the operating point from Question 22 ($Q = 0.43\\text{ m}^3/\\text{s}$, $H = 54.05\\text{ m}$), reading the Efficiency curve in Figure H gives $\\eta \\approx 70\\% = 0.70$.<br><br>Hydraulic output power: $$P_{\\text{out}} = \\rho_w g Q H = 1000 \\times 9.81 \\times 0.43 \\times 54.05 = 227.99\\text{ kW}$$ Power consumed by the pump: $$P_{\\text{in}} = \\frac{P_{\\text{out}}}{\\eta} = \\frac{227.99}{0.70} = 325.7\\text{ kW} \\approx \\mathbf{326\\text{ kW}}$$'
  },
  {
    id: 'CE18-Q24',
    numberLabel: 'Q24',
    year: '2018 Intake · June 2019',
    unit: 'Centrifugal Pumps',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure H · Shared Group (3/3) · Two Pumps in Parallel',
    sharedGroupId: 'ce18_q22_24',
    sharedTitle: 'Questions 22–24 · Figure H · Centrifugal Pump & Pipeline System',
    sharedContext:
      'Two reservoirs with a water level difference of 8 m are connected by a pipe of diameter 120 mm and length 15 m. Darcy Friction Factor $\\lambda$ for the pipe is 0.005. A centrifugal pump having the characteristics shown in Figure H is installed in the pipe and water is pumped from the lower reservoir to the upper reservoir. The minor losses in the pipe can be neglected.',
    diagram: 'ce18-figH',
    diagramLabel: 'Figure H · Centrifugal Pump Head and Efficiency Curves',
    diagramAlt: 'Dual-axis centrifugal pump chart showing Head (m) dropping from 92 m at 0 m3/s to 20 m at 0.6 m3/s, and Efficiency (%) peaking near 81.5% at 0.31 m3/s and ending at 30% at 0.6 m3/s.',
    givenData: [
      'Static head $H_s = 8\\text{ m}$',
      'Pipe: $D = 120\\text{ mm} = 0.12\\text{ m}$, $L = 15\\text{ m}$',
      'Darcy friction factor $\\lambda = 0.005$',
      'System curve: $H_{\\text{sys}} = 8 + 249.04\\,Q^2$'
    ],
    text: 'If two identical pumps with the above characteristics are connected in parallel, the flow rate in the pipe is:',
    opts: [
      '$0.43\\text{ m}^3/\\text{s}$',
      '$0.59\\text{ m}^3/\\text{s}$',
      '$0.52\\text{ m}^3/\\text{s}$',
      '$0.63\\text{ m}^3/\\text{s}$'
    ],
    ans: 2,
    hints: [
      'For two identical pumps in parallel, at any given head $H$ the combined discharge is doubled: $Q_{\\text{total}} = 2 Q_{\\text{single}}$, so $H_{\\text{parallel}}(Q) = H_{\\text{single}}(Q/2)$.',
      'The pipeline system curve remains $H_{\\text{sys}}(Q) = 8 + 249.04\\,Q^2$, so we need $H_{\\text{single}}(Q/2) = 8 + 249.04\\,Q^2$.',
      'Test $Q = 0.52\\text{ m}^3/\\text{s}$: $H_{\\text{sys}}(0.52) = 75.3\\text{ m}$, and on Figure H the single-pump head at $Q/2 = 0.26\\text{ m}^3/\\text{s}$ is also $\\approx 75.3\\text{ m}$.'
    ],
    exp: 'For two identical pumps connected in parallel, both deliver the same head $H$ while each carries half the total pipe discharge ($Q_{\\text{single}} = Q / 2$). Thus the operating point satisfies: $$H_{\\text{single}}\\left(\\frac{Q}{2}\\right) = H_{\\text{sys}}(Q) = 8 + 249.04\\,Q^2$$ Checking the options against Figure H:<br>• At $Q = 0.52\\text{ m}^3/\\text{s}$ ($Q/2 = 0.26\\text{ m}^3/\\text{s}$): $H_{\\text{sys}}(0.52) = 8 + 249.04(0.52)^2 = 75.34\\text{ m}$, matching $H_{\\text{single}}(0.26) \\approx 75.3\\text{ m}$ on Figure H.<br>• At $Q = 0.59\\text{ m}^3/\\text{s}$: $H_{\\text{sys}} = 94.7\\text{ m} > H_{\\text{shutoff}} = 92\\text{ m}$ (impossible).<br><br>Hence the parallel-pump flow rate is <strong>$0.52\\text{ m}^3/\\text{s}$</strong>.'
  },
  {
    id: 'CE18-Q25',
    numberLabel: 'Q25',
    year: '2018 Intake · June 2019',
    unit: 'Centrifugal Pumps',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Statements · Hydraulic Machinery',
    text: 'Among the following(s), which is(are) the correct statement(s) related to hydraulic machinery?\n(i) Reciprocating pump is an example for positive displacement machines.\n(ii) Pressure of water is decreased when it flows through the impeller of the centrifugal pump.\n(iii) A centrifugal pump is an axial flow, rotodynamic pump.\n(iv) In a pump, energy transfer takes place from the operating parts of the pump to the fluid.',
    opts: ['ii and iii only', 'i and iv only', 'ii, iii and iv only', 'i, ii and iii only'],
    ans: 1,
    hints: [
      'Classify reciprocating vs rotodynamic pumps: a reciprocating piston traps and positively displaces a discrete volume of fluid each stroke.',
      'In a centrifugal pump, centrifugal action inside the rotating impeller increases both the pressure and velocity of the water, directing flow radially outward.',
      'Compare energy direction in pumps vs turbines: a pump transfers mechanical work from its moving parts to the fluid.'
    ],
    exp: '<strong>(i) Correct:</strong> A reciprocating pump positively encloses and displaces a fixed volume of fluid per stroke, making it a positive displacement machine.<br><strong>(ii) Incorrect:</strong> As water passes through the rotating impeller of a centrifugal pump, both its <strong>pressure</strong> and <strong>velocity increase</strong>.<br><strong>(iii) Incorrect:</strong> A centrifugal pump is a <strong>radial-flow</strong> rotodynamic pump (whereas propeller pumps are axial-flow rotodynamic pumps).<br><strong>(iv) Correct:</strong> By definition, a pump transfers mechanical energy from its operating/moving parts (impeller or piston) to the fluid.<br><br>Therefore, only statements <strong>(i) and (iv)</strong> are correct.'
  }
];
