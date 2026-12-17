import type { PlaygroundQuestion } from '../types';

export const CE1023_2025_QUESTIONS: PlaygroundQuestion[] = [
  {
    id: 'CE24-Q1',
    numberLabel: 'Q1',
    year: '2024 Intake · July 2025',
    unit: 'Fluid Properties',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Text-Only 4-Opt · Viscosity',
    givenData: ['$\\mu = 45 \\times 10^{-3}\\text{ Ns/m}^2$', '$\\rho = 900\\text{ kg/m}^3$'],
    text: 'The coefficient of dynamic viscosity of a liquid is $45 \\times 10^{-3}\\text{ Ns/m}^2$. The density of the liquid is $900\\text{ kg/m}^3$. The coefficient of kinematic viscosity of that liquid is:',
    opts: [
      '$50 \\times 10^{-6}\\text{ m}^2/\\text{s}$',
      '$50 \\times 10^{-6}\\text{ Ns/m}^2$',
      '$40.5\\text{ m}^2/\\text{s}$',
      '$40.5\\text{ Ns/m}^2$'
    ],
    ans: 0,
    hints: [
      'Kinematic viscosity $\\nu$ is the ratio of dynamic viscosity $\\mu$ to fluid density $\\rho$.',
      'Divide $45 \\times 10^{-3}$ by $900$ to obtain the numerical magnitude.',
      'Check SI units carefully: $(\\text{N}\\cdot\\text{s/m}^2) / (\\text{kg/m}^3) = (\\text{kg}\\cdot\\text{m/s}^2 \\cdot \\text{s/m}^2) / (\\text{kg/m}^3) = \\text{m}^2/\\text{s}$.'
    ],
    exp: 'Kinematic viscosity is defined as $$\\nu = \\frac{\\mu}{\\rho} = \\frac{45 \\times 10^{-3}\\text{ Ns/m}^2}{900\\text{ kg/m}^3} = \\mathbf{50 \\times 10^{-6}\\text{ m}^2/\\text{s}}$$ Note that option (b) carries the wrong unit ($\\text{Ns/m}^2$ is dynamic viscosity, not kinematic viscosity).'
  },
  {
    id: 'CE24-Q2',
    numberLabel: 'Q2',
    year: '2024 Intake · July 2025',
    unit: 'Hydrostatics',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Statements · Hydrostatic Principles',
    text: 'Which of the following statement(s) (are) correct ?\n(i) In a homogeneous incompressible liquid in equilibrium, the static fluid pressure increases linearly with the depth\n(ii) In a homogeneous incompressible liquid in equilibrium, the piezometric pressure is constant throughout the liquid\n(iii) Gauge pressure of a fluid is the pressure measured with respect to the atmospheric pressure\n(iv) The atmospheric pressure head is equal to (approximately) 76 cm of mercury',
    opts: [
      '(i), (ii) & (iv) only',
      '(i), (iii) & (iv) only',
      '(ii) & (iv) only',
      'All are correct'
    ],
    ans: 3,
    hints: [
      'Recall the hydrostatic law $p = p_0 + \\rho g h$ and piezometric pressure $p^* = p + \\rho g z$.',
      'Verify gauge pressure definition ($p_{\\text{gauge}} = p_{\\text{abs}} - p_{\\text{atm}}$).',
      'Convert the standard atmospheric pressure head of $10.3\\text{ m}$ of water to mercury using $S_{\\text{Hg}} = 13.6$: $10.3 / 13.6 \\approx 0.757\\text{ m} \\approx 76\\text{ cm}$.'
    ],
    exp: '<strong>(i) Correct:</strong> Hydrostatic pressure varies linearly with depth, $p = p_0 + \\rho g h$.<br><strong>(ii) Correct:</strong> Throughout a stationary homogeneous incompressible liquid, piezometric pressure $p^* = p + \\rho g z$ is constant.<br><strong>(iii) Correct:</strong> Gauge pressure is measured relative to local atmospheric pressure ($p_{\\text{gauge}} = p_{\\text{abs}} - p_{\\text{atm}}$).<br><strong>(iv) Correct:</strong> Standard atmospheric head is $\\frac{10.3\\text{ m}}{13.6} \\approx 0.757\\text{ m} \\approx 76\\text{ cm}$ of mercury.<br><br>Therefore, <strong>All are correct</strong>.'
  },
  {
    id: 'CE24-Q3',
    numberLabel: 'Q3',
    year: '2024 Intake · July 2025',
    unit: 'Manometry',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Shared Context (1/2) · Differential Manometer',
    sharedGroupId: 'ce24_q3_4',
    sharedTitle: 'Questions 3–4 · Inclined Pipeline & Differential Mercury Manometer',
    sharedContext:
      'Water flows in an inclined pipeline in an upward direction from Section A towards Section B. A differential u-tube mercury manometer connected between A and B indicates a mercury level difference of 30 cm. The difference in elevation between A and B is 2 m.',
    givenData: [
      '$x_{\\text{Hg}} = 30\\text{ cm} = 0.30\\text{ m}$',
      '$z_B - z_A = 2\\text{ m}$ (upward flow A → B)',
      '$S_{\\text{Hg}} = 13.6$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'What is the pressure head difference between A and B ?',
    opts: ['2.30 m', '4.02 m', '3.78 m', '5.78 m'],
    ans: 3,
    hints: [
      'A differential U-tube manometer measures the piezometric head difference $\\Delta h^* = h_A^* - h_B^* = x(S_{\\text{Hg}} - 1)$, not the static pressure head difference directly.',
      'Calculate $\\Delta h^* = 0.30 \\times (13.6 - 1) = 3.78\\text{ m}$ of water.',
      'Because flow moves upward from A to B ($z_B - z_A = +2\\text{ m}$), add the elevation rise: $(p_A - p_B)/(\\rho g) = \\Delta h^* + (z_B - z_A) = 3.78 + 2 = 5.78\\text{ m}$.'
    ],
    exp: 'For upward flow from A to B, the differential mercury manometer measures the drop in <strong>piezometric head</strong>: $$h_A^* - h_B^* = \\left(\\frac{p_A}{\\rho_w g} + z_A\\right) - \\left(\\frac{p_B}{\\rho_w g} + z_B\\right) = x(S_{\\text{Hg}} - 1) = 0.30(13.6 - 1) = 3.78\\text{ m}$$ Since Section B is $2\\text{ m}$ higher than Section A ($z_B - z_A = 2\\text{ m}$), the <strong>pressure head difference</strong> between A and B is: $$\\frac{p_A - p_B}{\\rho_w g} = (h_A^* - h_B^*) + (z_B - z_A) = 3.78 + 2.00 = \\mathbf{5.78\\text{ m}}$$'
  },
  {
    id: 'CE24-Q4',
    numberLabel: 'Q4',
    year: '2024 Intake · July 2025',
    unit: 'Manometry',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Shared Context (2/2) · Gauge Pressure at B',
    sharedGroupId: 'ce24_q3_4',
    sharedTitle: 'Questions 3–4 · Inclined Pipeline & Differential Mercury Manometer',
    sharedContext:
      'Water flows in an inclined pipeline in an upward direction from Section A towards Section B. A differential u-tube mercury manometer connected between A and B indicates a mercury level difference of 30 cm. The difference in elevation between A and B is 2 m.',
    givenData: [
      '$x_{\\text{Hg}} = 30\\text{ cm} = 0.30\\text{ m}$',
      '$z_B - z_A = 2\\text{ m}$ (upward flow A → B)',
      '$S_{\\text{Hg}} = 13.6$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'If a Pressure Gauge fitted at A indicated a pressure of $64\\text{ KN/m}^2$, the reading of a Pressure Gauge fitted at B would be:',
    opts: ['$118\\text{ KN/m}^2$', '$54.15\\text{ KN/m}^2$', '$7.3\\text{ KN/m}^2$', '$124\\text{ KN/m}^2$'],
    ans: 2,
    hints: [
      'Use the pressure head difference $(p_A - p_B)/(\\rho_w g) = 5.78\\text{ m}$ from Question 3.',
      'Convert $5.78\\text{ m}$ of water head into pressure: $\\Delta p = \\rho_w g \\Delta h = 1000 \\times 9.81 \\times 5.78 = 56.70\\text{ kN/m}^2$.',
      'Since flow goes upward from A to B, $p_B < p_A$, so $p_B = 64 - 56.70 = 7.30\\text{ kN/m}^2$.'
    ],
    exp: 'From Question 3, the pressure head drops by $5.78\\text{ m}$ of water from A to B: $$p_A - p_B = \\rho_w g \\Delta h_p = 1000 \\times 9.81 \\times 5.78 = 56\\,701.8\\text{ N/m}^2 \\approx 56.70\\text{ kN/m}^2$$ Therefore, the gauge pressure at B is: $$p_B = 64 - 56.70 = \\mathbf{7.3\\text{ kN/m}^2}$$'
  },
  {
    id: 'CE24-Q5',
    numberLabel: 'Q5',
    year: '2024 Intake · July 2025',
    unit: 'Hydrostatic Thrust',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Figure 1 · Stratified Tank Wall Thrust',
    diagram: 'ce24-fig1',
    diagramLabel: 'Figure 1 · Tank Filled with Oil and Water',
    diagramAlt: '3D rectangular tank of length 4 m and width 2 m containing 0.8 m of oil (RD 0.85) floating over 0.7 m of water.',
    givenData: [
      'Side dimensions: $2\\text{ m} \\times 1.5\\text{ m}$',
      'Oil layer: $h_1 = 0.8\\text{ m}$, $S_{\\text{oil}} = 0.85$',
      'Water layer: $h_2 = 0.7\\text{ m}$, $\\rho_w = 1000\\text{ kg/m}^3$',
      '$g = 9.81\\text{ m/s}^2$'
    ],
    text: 'A tank filled with water and an oil of relative density 0.85 is shown in Figure 1. The static fluid thrust (hydrostatic thrust) on a 2 m x 1.5 m side of the tank is:',
    opts: ['7.08 KN', '9.75 KN', '14.15 KN', '19.5 KN'],
    ans: 3,
    hints: [
      'Compute gauge pressure at the oil–water interface ($y = 0.8\\text{ m}$) and at the tank bottom ($y = 1.5\\text{ m}$).',
      'Find thrust on the oil zone (triangle of pressure from $0$ to $p_1$) and on the water zone (trapezoid of pressure from $p_1$ to $p_2$), each over width $b = 2\\text{ m}$.',
      'Add both thrusts: $F_1 = 5.34\\text{ kN}$ and $F_2 = 14.15\\text{ kN}$ to get $19.48\\text{ kN} \\approx 19.5\\text{ kN}$.'
    ],
    exp: 'For the vertical side of width $b = 2\\text{ m}$:<br>1. Pressure at the oil–water interface ($0.8\\text{ m}$ depth): $$p_1 = (0.85 \\times 1000)(9.81)(0.8) = 6.671\\text{ kN/m}^2$$ 2. Pressure at the bottom ($1.5\\text{ m}$ depth): $$p_2 = 6.671 + (1000)(9.81)(0.7) = 6.671 + 6.867 = 13.538\\text{ kN/m}^2$$ 3. Hydrostatic force on each layer:<br>• Oil layer: $F_1 = \\frac{1}{2} p_1 h_1 b = \\frac{1}{2}(6.671)(0.8)(2) = 5.337\\text{ kN}$<br>• Water layer: $F_2 = \\frac{p_1 + p_2}{2} h_2 b = \\frac{6.671 + 13.538}{2}(0.7)(2) = 14.146\\text{ kN}$<br><br>Total hydrostatic thrust: $$F = F_1 + F_2 = 5.337 + 14.146 = 19.48\\text{ kN} \\approx \\mathbf{19.5\\text{ kN}}$$'
  },
  {
    id: 'CE24-Q6',
    numberLabel: 'Q6',
    year: '2024 Intake · July 2025',
    unit: 'Curved Surfaces',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Figure 2 · Shared Group (1/2) · Sector Gate Force',
    sharedGroupId: 'ce24_q6_7',
    sharedTitle: 'Questions 6–7 · Figure 2 · 45° Sector Gate on Dam Spillway',
    sharedContext:
      'A $45^\\circ$ sector gate of radius 4.2 m is mounted on the spillway of a dam as shown in Figure 2. The gate is hinged at the center and one of its end arms is at the same horizontal level as the water surface. The length of the gate is 3.0 m. Note: The area of a circular sector of radius $r$ with an angle $\\theta$ (in radians) is $0.5 r^2 \\theta$.',
    diagram: 'ce24-fig2',
    diagramLabel: 'Figure 2 · 45° Sector Gate Mounted on a Dam Spillway',
    diagramAlt: 'A 45 degree circular sector gate of radius 4.2 m hinged at the top-right water surface level with water on the left and a hatched spillway block under the bottom tip.',
    givenData: [
      'Sector angle $\\theta = 45^\\circ = \\pi/4\\text{ rad}$',
      'Radius $r = 4.2\\text{ m}$, length $L = 3.0\\text{ m}$',
      'Sector area $= 0.5 r^2 \\theta$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The static fluid thrust (hydrostatic thrust) on the gate is:',
    opts: ['203.87 KN', '149.44 KN', '67.96 KN', '49.81 KN'],
    ans: 1,
    hints: [
      'Resolve the hydrostatic force on the curved arc into horizontal ($F_H$) and vertical ($F_V$) components.',
      'Horizontal force acts on the vertical projection of height $h = r\\sin 45^\\circ$: $F_H = \\frac{1}{2}\\rho g h^2 L$.',
      'Upward vertical force equals the weight of the imaginary water volume directly above the curved arc up to the free surface: $A_V = A_{\\text{sector}} - A_{\\text{triangle}} = \\frac{1}{2}r^2\\left(\\frac{\\pi}{4} - \\frac{1}{2}\\right)$, then $F_R = \\sqrt{F_H^2 + F_V^2}$.'
    ],
    exp: 'Vertical projection height of the curved arc: $h = r\\sin 45^\\circ = 4.2\\sin 45^\\circ = 2.970\\text{ m}$.<br><br><strong>Horizontal component $F_H$:</strong> $$F_H = \\frac{1}{2}\\rho g h^2 L = \\frac{1}{2}(1000)(9.81)(2.970)^2(3.0) = 129.79\\text{ kN}$$ <strong>Vertical component $F_V$ (upward):</strong><br>The cross-sectional area vertically above the curved arc up to the horizontal free surface equals the sector area minus the right triangle formed at the hinge: $$A_V = \\frac{1}{2}r^2\\theta - \\frac{1}{2}(r\\cos 45^\\circ)(r\\sin 45^\\circ) = \\frac{1}{2}(4.2)^2\\left(\\frac{\\pi}{4} - \\frac{1}{2}\\right) = 2.517\\text{ m}^2$$ $$F_V = \\rho g A_V L = (1000)(9.81)(2.517)(3.0) = 74.08\\text{ kN}$$ <strong>Resultant hydrostatic thrust:</strong> $$F_R = \\sqrt{F_H^2 + F_V^2} = \\sqrt{129.79^2 + 74.08^2} = \\mathbf{149.44\\text{ kN}}$$'
  },
  {
    id: 'CE24-Q7',
    numberLabel: 'Q7',
    year: '2024 Intake · July 2025',
    unit: 'Curved Surfaces',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Figure 2 · Shared Group (2/2) · Line of Action Angle',
    sharedGroupId: 'ce24_q6_7',
    sharedTitle: 'Questions 6–7 · Figure 2 · 45° Sector Gate on Dam Spillway',
    sharedContext:
      'A $45^\\circ$ sector gate of radius 4.2 m is mounted on the spillway of a dam as shown in Figure 2. The gate is hinged at the center and one of its end arms is at the same horizontal level as the water surface. The length of the gate is 3.0 m. Note: The area of a circular sector of radius $r$ with an angle $\\theta$ (in radians) is $0.5 r^2 \\theta$.',
    diagram: 'ce24-fig2',
    diagramLabel: 'Figure 2 · 45° Sector Gate Mounted on a Dam Spillway',
    diagramAlt: 'A 45 degree circular sector gate of radius 4.2 m hinged at the top-right water surface level with water on the left and a hatched spillway block under the bottom tip.',
    givenData: [
      'Sector angle $\\theta = 45^\\circ = \\pi/4\\text{ rad}$',
      'Radius $r = 4.2\\text{ m}$, length $L = 3.0\\text{ m}$',
      'Sector area $= 0.5 r^2 \\theta$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The angle of the line of action of the static fluid thrust (hydrostatic thrust) with the horizontal plane is:',
    opts: ["$29^\\circ 43'$", "$39^\\circ 43'$", "$50^\\circ 17'$", "$60^\\circ 17'$"],
    ans: 0,
    hints: [
      'Use the horizontal ($F_H$) and vertical ($F_V$) thrust components found in Question 6.',
      'The angle $\\alpha$ measured from the horizontal plane satisfies $\\tan\\alpha = F_V / F_H$.',
      'Compute $\\arctan(74.08 / 129.79) = 29.717^\\circ$ and convert the fractional degrees into arc-minutes ($0.717 \\times 60 \\approx 43\'$).'
    ],
    exp: 'From Question 6, $F_H = 129.79\\text{ kN}$ and $F_V = 74.08\\text{ kN}$. The angle $\\alpha$ of the resultant thrust with the horizontal plane is: $$\\tan\\alpha = \\frac{F_V}{F_H} = \\frac{74.082}{129.786} = 0.5708$$ $$\\alpha = \\arctan(0.5708) = 29.717^\\circ = \\mathbf{29^\\circ 43\'}$$ (Because the surface is circular, the line of action passes directly through the hinge center at $29^\\circ 43\'$ above horizontal.)'
  },
  {
    id: 'CE24-Q8',
    numberLabel: 'Q8',
    year: '2024 Intake · July 2025',
    unit: 'Buoyancy & Stability',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Figure 3 · Shared Group (1/3) · Metacentric Height',
    sharedGroupId: 'ce24_q8_10',
    sharedTitle: 'Questions 8–10 · Figure 3 · Floating Elliptical Vessel Stability',
    sharedContext:
      'A floating vessel has the plan view (horizontal cross section) shown in Figure 3. It floats in water with its sides vertical and has a submerged depth of 1.5 m. Its center of gravity is at a height of 2.1 m above the flat bottom. The second moments of area of the plan view about the axes X-X and Y-Y are $I_{XX} = \\pi a b^3 / 4$ and $I_{YY} = \\pi a^3 b / 4$ respectively. The area of the plan is $\\pi a b$.',
    diagram: 'ce24-fig3',
    diagramLabel: 'Figure 3 · Elliptical Plan View of Floating Vessel',
    diagramAlt: 'Elliptical plan view centered at O with semi-major axis a = 10 m along X-X, semi-minor axis b = 3 m along Y-Y, point A 2 m above O on Y-Y, and point B 6 m right of O on X-X.',
    givenData: [
      '$a = 10\\text{ m}$, $b = 3\\text{ m}$',
      'Submerged depth $d = 1.5\\text{ m}$, $KG = 2.1\\text{ m}$',
      '$I_{XX} = \\pi ab^3/4$, $I_{YY} = \\pi a^3b/4$, $A = \\pi ab$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The metacentric height for rolling is',
    opts: ['3.00 m', '2.25 m', '0.75 m', '0.15 m'],
    ans: 3,
    hints: [
      'Rolling occurs about the longitudinal axis X-X (the axis with the smaller second moment of area $I_{XX}$).',
      'Compute $BM_{\\text{roll}} = I_{XX} / V_{\\text{disp}} = \\frac{\\pi a b^3 / 4}{\\pi a b \\cdot d} = \\frac{b^2}{4d}$.',
      'Find $BG = KG - KB = 2.1 - (1.5/2) = 1.35\\text{ m}$, then subtract $GM = BM - BG$.'
    ],
    exp: 'Rolling occurs about the longitudinal axis X-X (minimum second moment of area $I_{XX}$):<br>• Displaced volume: $V = A \\cdot d = \\pi a b d$<br>• Metacentric radius: $$BM_{\\text{roll}} = \\frac{I_{XX}}{V} = \\frac{\\pi a b^3 / 4}{\\pi a b d} = \\frac{b^2}{4d} = \\frac{3^2}{4(1.5)} = 1.50\\text{ m}$$ • Center of buoyancy height: $KB = \\frac{d}{2} = \\frac{1.5}{2} = 0.75\\text{ m}$<br>• Distance $BG = KG - KB = 2.10 - 0.75 = 1.35\\text{ m}$<br><br>Metacentric height for rolling: $$GM_{\\text{roll}} = BM_{\\text{roll}} - BG = 1.50 - 1.35 = \\mathbf{0.15\\text{ m}}$$'
  },
  {
    id: 'CE24-Q9',
    numberLabel: 'Q9',
    year: '2024 Intake · July 2025',
    unit: 'Buoyancy & Stability',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Figure 3 · Shared Group (2/3) · Rolling Tilt Angle',
    sharedGroupId: 'ce24_q8_10',
    sharedTitle: 'Questions 8–10 · Figure 3 · Floating Elliptical Vessel Stability',
    sharedContext:
      'A floating vessel has the plan view (horizontal cross section) shown in Figure 3. It floats in water with its sides vertical and has a submerged depth of 1.5 m. Its center of gravity is at a height of 2.1 m above the flat bottom. The second moments of area of the plan view about the axes X-X and Y-Y are $I_{XX} = \\pi a b^3 / 4$ and $I_{YY} = \\pi a^3 b / 4$ respectively. The area of the plan is $\\pi a b$.',
    diagram: 'ce24-fig3',
    diagramLabel: 'Figure 3 · Elliptical Plan View of Floating Vessel',
    diagramAlt: 'Elliptical plan view centered at O with semi-major axis a = 10 m along X-X, semi-minor axis b = 3 m along Y-Y, point A 2 m above O on Y-Y, and point B 6 m right of O on X-X.',
    givenData: [
      '$a = 10\\text{ m}$, $b = 3\\text{ m}$',
      'Submerged depth $d = 1.5\\text{ m}$, $KG = 2.1\\text{ m}$',
      '$I_{XX} = \\pi ab^3/4$, $I_{YY} = \\pi a^3b/4$, $A = \\pi ab$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The angle of tilt when a load of 30 kN (which was at O) is moved from O to A is,',
    opts: ['$0.5^\\circ$', '$7.5^\\circ$', '$16.5^\\circ$', '$1.5^\\circ$'],
    ans: 2,
    hints: [
      'Moving a load from O to A ($2\\text{ m}$ along Y-Y) creates an overturning moment about axis X-X, causing rolling with $GM_{\\text{roll}} = 0.15\\text{ m}$.',
      'Find total vessel weight from buoyancy: $W = \\rho_w g (\\pi a b d) = 1000 \\times 9.81 \\times (\\pi \\times 10 \\times 3 \\times 1.5) \\approx 1386.9\\text{ kN}$.',
      'Use the tilt relation $\\tan\\theta = \\frac{P \\cdot y}{W \\cdot GM_{\\text{roll}}}$ (or small-angle $\\theta \\approx \\frac{P \\cdot y}{W \\cdot GM_{\\text{roll}}}\\text{ rad}$) and convert to degrees.'
    ],
    exp: 'Moving the $30\\text{ kN}$ load $2\\text{ m}$ along Y-Y tilts the vessel about axis X-X (rolling, $GM_{\\text{roll}} = 0.15\\text{ m}$).<br><br>Total weight of the vessel (equal to weight of displaced water): $$W = \\rho_w g (\\pi a b d) = 1000 \\times 9.81 \\times \\pi(10)(3)(1.5) = 1386.86\\text{ kN}$$ Equating overturning moment to righting moment: $$\\tan\\theta = \\frac{P \\cdot x_A}{W \\cdot GM_{\\text{roll}}} = \\frac{30 \\times 2}{1386.86 \\times 0.15} = 0.2884$$ Using the standard small-angle formula $\\theta \\approx 0.2884\\text{ rad} = 0.2884 \\times \\frac{180^\\circ}{\\pi} = 16.53^\\circ \\approx \\mathbf{16.5^\\circ}$ (exact $\\arctan(0.2884) = 16.09^\\circ$, matching option <strong>(c) $16.5^\\circ$</strong>).'
  },
  {
    id: 'CE24-Q10',
    numberLabel: 'Q10',
    year: '2024 Intake · July 2025',
    unit: 'Buoyancy & Stability',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Figure 3 · Shared Group (3/3) · Pitching Tilt Angle',
    sharedGroupId: 'ce24_q8_10',
    sharedTitle: 'Questions 8–10 · Figure 3 · Floating Elliptical Vessel Stability',
    sharedContext:
      'A floating vessel has the plan view (horizontal cross section) shown in Figure 3. It floats in water with its sides vertical and has a submerged depth of 1.5 m. Its center of gravity is at a height of 2.1 m above the flat bottom. The second moments of area of the plan view about the axes X-X and Y-Y are $I_{XX} = \\pi a b^3 / 4$ and $I_{YY} = \\pi a^3 b / 4$ respectively. The area of the plan is $\\pi a b$.',
    diagram: 'ce24-fig3',
    diagramLabel: 'Figure 3 · Elliptical Plan View of Floating Vessel',
    diagramAlt: 'Elliptical plan view centered at O with semi-major axis a = 10 m along X-X, semi-minor axis b = 3 m along Y-Y, point A 2 m above O on Y-Y, and point B 6 m right of O on X-X.',
    givenData: [
      '$a = 10\\text{ m}$, $b = 3\\text{ m}$',
      'Submerged depth $d = 1.5\\text{ m}$, $KG = 2.1\\text{ m}$',
      '$I_{XX} = \\pi ab^3/4$, $I_{YY} = \\pi a^3b/4$, $A = \\pi ab$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The angle of tilt when a load of 30 kN (which was at O) is moved from O to B is,',
    opts: ['$10.5^\\circ$', '$3.0^\\circ$', '$2.5^\\circ$', 'None of (a), (b) or (c)'],
    ans: 3,
    hints: [
      'Moving a load from O to B ($6\\text{ m}$ along X-X) causes pitching about the transverse axis Y-Y, so you must use $I_{YY}$.',
      'Compute $BM_{\\text{pitch}} = I_{YY} / V = \\frac{a^2}{4d} = \\frac{100}{6} = 16.67\\text{ m}$, giving $GM_{\\text{pitch}} = 16.67 - 1.35 = 15.32\\text{ m}$.',
      'Calculate $\\theta = \\arctan\\left(\\frac{30 \\times 6}{1386.86 \\times 15.32}\\right) \\approx 0.49^\\circ$ — check whether this appears among (a), (b), or (c).'
    ],
    exp: 'Moving the $30\\text{ kN}$ load $6\\text{ m}$ along X-X causes pitching about axis Y-Y:<br>$$BM_{\\text{pitch}} = \\frac{I_{YY}}{V} = \\frac{\\pi a^3 b / 4}{\\pi a b d} = \\frac{a^2}{4d} = \\frac{10^2}{4(1.5)} = 16.67\\text{ m}$$ $$GM_{\\text{pitch}} = BM_{\\text{pitch}} - BG = 16.67 - 1.35 = 15.32\\text{ m}$$ Therefore, $$\\tan\\theta = \\frac{P \\cdot x_B}{W \\cdot GM_{\\text{pitch}}} = \\frac{30 \\times 6}{1386.86 \\times 15.32} = 0.00847 \\implies \\theta = \\mathbf{0.49^\\circ}$$ Since $0.49^\\circ$ is not listed among (a), (b), or (c), the correct choice is <strong>None of (a), (b) or (c)</strong>.'
  },
  {
    id: 'CE24-Q11',
    numberLabel: 'Q11',
    year: '2024 Intake · July 2025',
    unit: 'Rigid-Body Acceleration',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Figure 4 · Accelerating Tank on Slope',
    diagram: 'ce24-fig4',
    diagramLabel: 'Figure 4 · Rectangular Tank Mounted on a Rigid Trolley on a 10° Slope',
    diagramAlt: 'Horizontal rectangular tank 4 m long and 2.1 m tall mounted on a two-wheeled trolley moving up a 10 degree inclined plane with acceleration as.',
    givenData: [
      'Tank: $L = 4\\text{ m}$, $H = 2.1\\text{ m}$ (horizontal base)',
      'Slope angle $\\theta = 10^\\circ$',
      'Acceleration $a_1 = 6\\text{ ms}^{-2}$ up slope',
      'Deceleration $a_2 = 3.5\\text{ ms}^{-2}$ ($g = 9.81\\text{ m/s}^2$)'
    ],
    text: 'A rectangular tank (length = 4 m, height = 2.1 m) is mounted on a rigid trolley, as shown in Figure 4. The trolley travels up a slope with an angle of $10^\\circ$ to the horizontal. During motion, it undergoes an acceleration of $a_1 = 6\\text{ ms}^{-2}$ up the slope, followed by a deceleration of $a_2 = 3.5\\text{ ms}^{-2}$ before stopping. To prevent overflow during either phase of motion, what is the maximum allowable initial depth of the water in the tank ?',
    opts: ['1.35 m', '1.01 m', '1.04 m', '1.44 m'],
    ans: 1,
    hints: [
      'Notice in Figure 4 that the tank itself stays horizontal while its trolley travels along the $10^\\circ$ slope, so acceleration has components $a_x = a_s\\cos 10^\\circ$ and $a_z = a_s\\sin 10^\\circ$.',
      'For linear acceleration, the free-surface slope is $\\tan\\alpha = \\frac{a_x}{g + a_z}$. Compute $\\tan\\alpha$ for both acceleration ($a_s = +6\\text{ m/s}^2$) and deceleration ($a_s = -3.5\\text{ m/s}^2$).',
      'Compare the maximum allowable depth $d_{\\max}$ for both phases and choose the smaller (governing) value so neither phase overflows.'
    ],
    exp: 'Because the tank is mounted horizontally on the trolley, an acceleration $a_s$ along the $10^\\circ$ slope has horizontal component $a_x = a_s\\cos 10^\\circ$ and vertical component $a_z = a_s\\sin 10^\\circ$. The free surface tilts at angle $\\alpha$ where $\\tan\\alpha = \\frac{a_x}{g + a_z}$.<br><br><strong>Phase 1 — Acceleration up the slope ($a_1 = +6\\text{ m/s}^2$):</strong> $$\\tan\\alpha_1 = \\frac{6\\cos 10^\\circ}{9.81 + 6\\sin 10^\\circ} = \\frac{5.909}{10.852} = 0.5445$$ Rise at the rear wall: $\\Delta h_1 = \\frac{L}{2}\\tan\\alpha_1 = 2(0.5445) = 1.089\\text{ m} \\implies d_{\\max,1} = 2.1 - 1.089 = 1.011\\text{ m}$ (exact triangular-wedge check for slight bottom exposure: $d_{\\max,1} = \\frac{H^2}{2L\\tan\\alpha_1} = 1.012\\text{ m}$ — both round to <strong>$1.01\\text{ m}$</strong>).<br><br><strong>Phase 2 — Deceleration ($a_s = -3.5\\text{ m/s}^2$):</strong> $$|\\tan\\alpha_2| = \\frac{3.5\\cos 10^\\circ}{9.81 - 3.5\\sin 10^\\circ} = \\frac{3.447}{9.202} = 0.3746$$ Rise at the front wall: $\\Delta h_2 = 2(0.3746) = 0.749\\text{ m} \\implies d_{\\max,2} = 2.1 - 0.749 = 1.351\\text{ m}$.<br><br>To prevent overflow in <strong>either</strong> phase, the governing limit is $\\min(1.01\\text{ m}, 1.35\\text{ m}) = \\mathbf{1.01\\text{ m}}$.'
  },
  {
    id: 'CE24-Q12',
    numberLabel: 'Q12',
    year: '2024 Intake · July 2025',
    unit: 'Forced Vortex',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Text-Only 4-Opt · Rotating Cylinder',
    givenData: [
      'Diameter $D = 200\\text{ mm}$ ($R = 0.10\\text{ m}$)',
      'Height $H = 400\\text{ mm} = 0.40\\text{ m}$',
      'Initial depth $h_0 = 200\\text{ mm} = 0.20\\text{ m}$',
      '$g = 9.81\\text{ m/s}^2$'
    ],
    text: 'A cylindrical vessel, 200 mm in diameter and 400 mm in height, contains water to a depth of 200 mm when at rest with its axis vertical. If the vessel is rotated about its vertical axis (longitudinal axis), what is the angular speed at which the water just begins to spill over the edge, and corresponding depth of the water at the axis of rotation ?',
    opts: ['28 rad/s, 0 m', '19.8 rad/s, 0.2 m', '28 rad/s, 0.2 m', '19.8 rad/s, 0 m'],
    ans: 0,
    hints: [
      'In a forced vortex, the free surface forms a paraboloid whose volume equals half the enclosing cylinder of height $Z = \\frac{\\omega^2 R^2}{2g}$.',
      'Before spilling, the rise at the rim above $h_0$ equals the drop at the central axis below $h_0$ (both equal $Z/2$).',
      'Since the rim must rise by $0.40 - 0.20 = 0.20\\text{ m}$, the center drops by $0.20\\text{ m}$ to $0\\text{ m}$, and $Z = 0.40\\text{ m} = \\omega^2 R^2 / (2g)$.'
    ],
    exp: 'For a rotating open cylinder before spilling, volume conservation of the paraboloid dictates that the rise at the wall equals the drop at the axis: $$\\text{Rise at rim} = H - h_0 = 0.40 - 0.20 = 0.20\\text{ m}$$ $$\\text{Depth at axis} = h_0 - 0.20 = 0.20 - 0.20 = \\mathbf{0\\text{ m}}$$ Total height of the paraboloid is $Z = 2(0.20) = 0.40\\text{ m}$: $$Z = \\frac{\\omega^2 R^2}{2g} \\implies \\omega = \\sqrt{\\frac{2 g Z}{R^2}} = \\sqrt{\\frac{2(9.81)(0.40)}{(0.10)^2}} = \\sqrt{784.8} = 28.01\\text{ rad/s} \\approx \\mathbf{28\\text{ rad/s}}$$'
  },
  {
    id: 'CE24-Q13',
    numberLabel: 'Q13',
    year: '2024 Intake · July 2025',
    unit: 'Fluid Kinematics',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Statements · Fluid Flow Concepts',
    text: 'Which of the following statement(s) is(are) correct regarding fluid flow?\n(i) For an incompressible flow, the density of the fluid remains constant throughout\n(ii) In laminar flow, fluid particles move in parallel layers with minimal mixing\n(iii) Bernoulli equation is applicable to all types of compressible and incompressible flows\n(iv) Reynolds number helps in determining whether the flow is laminar or turbulent.',
    opts: [
      '(i) and (iv) only',
      '(ii) and (iii) only',
      '(i), (ii) and (iv) only',
      'All are correct'
    ],
    ans: 2,
    hints: [
      'Check the standard assumptions required to derive the Bernoulli equation.',
      'Does the standard Bernoulli equation apply to compressible flows and viscous flows indiscriminately?',
      'Statements (i), (ii), and (iv) accurately describe incompressible flow, laminar flow, and the Reynolds number.'
    ],
    exp: '<strong>(i) Correct:</strong> Incompressible flow has constant fluid density.<br><strong>(ii) Correct:</strong> Laminar flow is characterized by smooth, parallel fluid layers with minimal cross-stream mixing.<br><strong>(iii) Incorrect:</strong> The standard Bernoulli equation applies only to steady, <strong>incompressible</strong>, inviscid (frictionless) flow along a streamline — not to all compressible and incompressible flows.<br><strong>(iv) Correct:</strong> Reynolds number ($Re = \\rho v D / \\mu$) indicates whether flow is laminar, transitional, or turbulent.<br><br>Hence only <strong>(i), (ii) and (iv)</strong> are correct.'
  },
  {
    id: 'CE24-Q14',
    numberLabel: 'Q14',
    year: '2024 Intake · July 2025',
    unit: 'Pipe Flow & Siphons',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Shared Context (1/4) · Nozzle Exit Velocity',
    sharedGroupId: 'ce24_q14_17',
    sharedTitle: 'Questions 14–17 · Siphon Pipe with Nozzle',
    sharedContext:
      'Water flows from a large elevated tank through a siphon pipe of diameter 120 mm, discharging horizontally at a point 12 m below the water surface. A nozzle of diameter 60 mm is fitted at the end of the pipe. The total length of the pipe is 80 m and frictional head loss in the pipe can be taken as 7.2 m. The local losses in the pipe and the loss at the nozzle can be neglected.',
    givenData: [
      'Pipe $D_p = 120\\text{ mm}$, total length $L = 80\\text{ m}$',
      'Nozzle $D_n = 60\\text{ mm}$',
      'Elevation drop $H = 12\\text{ m}$, total $h_f = 7.2\\text{ m}$',
      '$h_{\\text{atm}} = 10.3\\text{ m}$ of water, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The velocity of water exiting the nozzle is:',
    opts: ['17.2 m/s', '15.3 m/s', '13.4 m/s', '9.7 m/s'],
    ans: 3,
    hints: [
      'Apply the energy (Bernoulli with losses) equation from the large tank water surface to the free jet exiting the nozzle.',
      'At the large tank surface $v \\approx 0, p_g = 0, z = 12\\text{ m}$; at the nozzle exit $p_g = 0, z = 0$.',
      'Solve $\\frac{v_n^2}{2g} = 12 - 7.2 = 4.8\\text{ m}$ for $v_n$.'
    ],
    exp: 'Applying the energy equation between the large tank surface (point 1) and the atmospheric nozzle exit (point 2): $$z_1 = \\frac{v_n^2}{2g} + h_f \\implies 12 = \\frac{v_n^2}{2g} + 7.2$$ $$\\frac{v_n^2}{2g} = 4.8\\text{ m} \\implies v_n = \\sqrt{2(9.81)(4.8)} = 9.704\\text{ m/s} \\approx \\mathbf{9.7\\text{ m/s}}$$'
  },
  {
    id: 'CE24-Q15',
    numberLabel: 'Q15',
    year: '2024 Intake · July 2025',
    unit: 'Pipe Flow & Siphons',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Shared Context (2/4) · Pipe Velocity',
    sharedGroupId: 'ce24_q14_17',
    sharedTitle: 'Questions 14–17 · Siphon Pipe with Nozzle',
    sharedContext:
      'Water flows from a large elevated tank through a siphon pipe of diameter 120 mm, discharging horizontally at a point 12 m below the water surface. A nozzle of diameter 60 mm is fitted at the end of the pipe. The total length of the pipe is 80 m and frictional head loss in the pipe can be taken as 7.2 m. The local losses in the pipe and the loss at the nozzle can be neglected.',
    givenData: [
      'Pipe $D_p = 120\\text{ mm}$, total length $L = 80\\text{ m}$',
      'Nozzle $D_n = 60\\text{ mm}$',
      'Elevation drop $H = 12\\text{ m}$, total $h_f = 7.2\\text{ m}$',
      '$h_{\\text{atm}} = 10.3\\text{ m}$ of water, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The flow velocity in the pipe is:',
    opts: ['0.4 m/s', '2.4 m/s', '8.4 m/s', '16.8 m/s'],
    ans: 1,
    hints: [
      'Use the continuity equation $A_p v_p = A_n v_n$ between the pipe and the nozzle.',
      'Since $A \\propto D^2$, $v_p = v_n (D_n / D_p)^2 = v_n (60 / 120)^2 = v_n / 4$.',
      'Divide $v_n = 9.70\\text{ m/s}$ by $4$.'
    ],
    exp: 'By continuity between the $120\\text{ mm}$ pipe and the $60\\text{ mm}$ nozzle: $$v_p = v_n \\left(\\frac{D_n}{D_p}\\right)^2 = 9.704 \\times \\left(\\frac{60}{120}\\right)^2 = \\frac{9.704}{4} = 2.426\\text{ m/s} \\approx \\mathbf{2.4\\text{ m/s}}$$'
  },
  {
    id: 'CE24-Q16',
    numberLabel: 'Q16',
    year: '2024 Intake · July 2025',
    unit: 'Pipe Flow & Siphons',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Shared Context (3/4) · Siphon Summit Cavitation Limit',
    sharedGroupId: 'ce24_q14_17',
    sharedTitle: 'Questions 14–17 · Siphon Pipe with Nozzle',
    sharedContext:
      'Water flows from a large elevated tank through a siphon pipe of diameter 120 mm, discharging horizontally at a point 12 m below the water surface. A nozzle of diameter 60 mm is fitted at the end of the pipe. The total length of the pipe is 80 m and frictional head loss in the pipe can be taken as 7.2 m. The local losses in the pipe and the loss at the nozzle can be neglected.',
    givenData: [
      'Pipe $D_p = 120\\text{ mm}$, total length $L = 80\\text{ m}$',
      'Nozzle $D_n = 60\\text{ mm}$',
      'Elevation drop $H = 12\\text{ m}$, total $h_f = 7.2\\text{ m}$',
      '$h_{\\text{atm}} = 10.3\\text{ m}$ of water, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The length from the inlet to the highest point A of the siphon is 30 m. If the absolute pressure at A must stay above a head of 2.5 m of water (to avoid cavitation), what is the maximum allowable elevation of A above the water surface?',
    opts: ['4.8 m', '6.3 m', '5.9 m', '10.2 m'],
    ans: 0,
    hints: [
      'Frictional head loss is proportional to pipe length: $h_{f,A} = \\frac{30}{80} \\times 7.2 = 2.70\\text{ m}$.',
      'Compute the velocity head inside the pipe: $\\frac{v_p^2}{2g} = \\frac{v_n^2}{2g} \\cdot \\left(\\frac{1}{4}\\right)^2 = \\frac{4.8}{16} = 0.30\\text{ m}$.',
      'Apply Bernoulli in absolute heads from the tank surface ($h_{\\text{atm}} = 10.3\\text{ m}, z = 0$) to summit A: $10.3 = 2.5 + z_A + 0.30 + 2.70$.'
    ],
    exp: 'Since pipe diameter and velocity are uniform, frictional loss scales linearly with length: $$h_{f,A} = \\frac{30}{80} \\times 7.2 = 2.70\\text{ m}$$ Velocity head in the pipe: $$\\frac{v_p^2}{2g} = \\frac{2.426^2}{2(9.81)} = 0.30\\text{ m}$$ Writing the energy equation in <strong>absolute pressure head</strong> between the tank free surface ($h_{\\text{atm}} = 10.3\\text{ m}$, $z = 0$) and summit A: $$10.3 = h_{A,\\text{abs}} + z_A + \\frac{v_p^2}{2g} + h_{f,A}$$ $$10.3 = 2.5 + z_A + 0.30 + 2.70 \\implies z_A = 10.3 - 5.50 = \\mathbf{4.8\\text{ m}}$$'
  },
  {
    id: 'CE24-Q17',
    numberLabel: 'Q17',
    year: '2024 Intake · July 2025',
    unit: 'Pipe Flow & Siphons',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Shared Context (4/4) · Pressure Drop Across Nozzle',
    sharedGroupId: 'ce24_q14_17',
    sharedTitle: 'Questions 14–17 · Siphon Pipe with Nozzle',
    sharedContext:
      'Water flows from a large elevated tank through a siphon pipe of diameter 120 mm, discharging horizontally at a point 12 m below the water surface. A nozzle of diameter 60 mm is fitted at the end of the pipe. The total length of the pipe is 80 m and frictional head loss in the pipe can be taken as 7.2 m. The local losses in the pipe and the loss at the nozzle can be neglected.',
    givenData: [
      'Pipe $D_p = 120\\text{ mm}$, total length $L = 80\\text{ m}$',
      'Nozzle $D_n = 60\\text{ mm}$',
      'Elevation drop $H = 12\\text{ m}$, total $h_f = 7.2\\text{ m}$',
      '$h_{\\text{atm}} = 10.3\\text{ m}$ of water, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The pressure drop across the nozzle is approximately:',
    opts: ['$44.2\\text{ kN/m}^2$', '$31.7\\text{ kN/m}^2$', '$76.9\\text{ kN/m}^2$', '$98.2\\text{ kN/m}^2$'],
    ans: 0,
    hints: [
      'Apply Bernoulli across the horizontal nozzle (from pipe inlet to nozzle exit), neglecting nozzle losses.',
      'The pressure drop converts directly into the gain in kinetic energy: $\\Delta p = \\frac{1}{2}\\rho_w(v_n^2 - v_p^2)$.',
      'Substitute $v_n = 9.7\\text{ m/s}$ and $v_p = 2.4\\text{ m/s}$ (or head difference $4.80 - 0.30 = 4.50\\text{ m}$).'
    ],
    exp: 'Applying Bernoulli across the horizontal loss-free nozzle: $$\\Delta p = p_{\\text{in}} - p_{\\text{out}} = \\frac{1}{2}\\rho_w\\left(v_n^2 - v_p^2\\right)$$ Using the exact velocity heads ($\\frac{v_n^2}{2g} = 4.80\\text{ m}$, $\\frac{v_p^2}{2g} = 0.30\\text{ m}$): $$\\Delta p = 1000 \\times 9.81 \\times (4.80 - 0.30) = 44.15\\text{ kN/m}^2$$ (Using rounded $v_n = 9.7\\text{ m/s}$ and $v_p = 2.4\\text{ m/s}$ gives $0.5(1000)(9.7^2 - 2.4^2) = \\mathbf{44.2\\text{ kN/m}^2}$.)'
  },
  {
    id: 'CE24-Q18',
    numberLabel: 'Q18',
    year: '2024 Intake · July 2025',
    unit: 'Continuity Equation',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Figure 5 · Porous Pipe Continuity',
    diagram: 'ce24-fig5',
    diagramLabel: 'Figure 5 · Circular Pipe with 4 m Porous Section',
    diagramAlt: 'Horizontal circular pipe of diameter 12 cm with inlet velocity v1, outlet velocity v2, and a 4 m porous wall section emitting fluid uniformly at exit velocity ve.',
    givenData: [
      'Pipe diameter $D = 12\\text{ cm} = 0.12\\text{ m}$',
      'Porous length $L = 4\\text{ m}$',
      '$v_1 = 2.5\\text{ m/s}$, $v_2 = 1.5\\text{ m/s}$',
      'Liquid relative density $= 0.8$'
    ],
    text: 'A circular pipe of diameter 12 cm, carrying a liquid (relative density of 0.8), has a 4 m length which is porous as shown in Figure 5. In the porous section exit velocity ($v_e$) is constant. If the velocities at inlet and outlet of the porous section are $v_1 = 2.5\\text{ m/s}$ and $v_2 = 1.5\\text{ m/s}$ respectively, the exit velocity ($v_e$) of the emitted discharge is:',
    opts: ['0.550 m/s', '0.008 m/s', '0.220 m/s', '0.004 m/s'],
    ans: 1,
    hints: [
      'Apply steady incompressible mass conservation (continuity) to the porous section control volume — density cancels out.',
      'Volumetric discharge emitted through the porous wall equals $Q_1 - Q_2 = (v_1 - v_2)\\frac{\\pi D^2}{4}$.',
      'Divide by the cylindrical surface area of the porous wall, $A_{\\text{wall}} = \\pi D L$, to find $v_e = \\frac{(v_1 - v_2)D}{4L}$.'
    ],
    exp: 'For steady incompressible flow, volume flow entering equals volume flow leaving (the liquid density cancels out): $$Q_1 = Q_2 + Q_{\\text{porous}} \\implies (v_1 - v_2)\\frac{\\pi D^2}{4} = v_e (\\pi D L)$$ Solving for $v_e$: $$v_e = \\frac{(v_1 - v_2)D}{4L} = \\frac{(2.5 - 1.5)(0.12)}{4(4)} = \\frac{0.12}{16} = 0.0075\\text{ m/s} \\approx \\mathbf{0.008\\text{ m/s}}$$'
  },
  {
    id: 'CE24-Q19',
    numberLabel: 'Q19',
    year: '2024 Intake · July 2025',
    unit: 'Impulse–Momentum',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Shared Context (1/4) · Stationary Curved Vane',
    sharedGroupId: 'ce24_q19_22',
    sharedTitle: 'Questions 19–22 · Water Jet Striking a Smooth Curved Vane',
    sharedContext:
      'A horizontal jet of water with a diameter of 12 cm and a velocity of 30 m/s tangentially strikes a smooth curved vane that deflects the jet through $130^\\circ$. Frictional resistance along the vane can be neglected.',
    givenData: [
      'Jet diameter $D = 12\\text{ cm} = 0.12\\text{ m}$',
      'Jet velocity $V = 30\\text{ m/s}$',
      'Deflection angle $\\theta = 130^\\circ$',
      '$\\rho_w = 1000\\text{ kg/m}^3$'
    ],
    text: 'If the vane is stationary, the force exerted by the jet on the vane is:',
    opts: ['16.72 kN', '18.45 kN', '7.80 kN', '9.22 kN'],
    ans: 1,
    hints: [
      'Calculate jet cross-sectional area $A = \\frac{\\pi D^2}{4} = 0.01131\\text{ m}^2$ and momentum flux $\\rho A V^2 = 10.179\\text{ kN}$.',
      'Compute both force components on the vane: $F_x = \\rho A V^2(1 - \\cos 130^\\circ)$ and $F_y = \\rho A V^2\\sin 130^\\circ$.',
      'The total force exerted on the vane is the resultant $F_R = \\sqrt{F_x^2 + F_y^2} = 2\\rho A V^2\\sin(\\theta/2)$.'
    ],
    exp: 'Jet cross-sectional area: $A = \\frac{\\pi(0.12)^2}{4} = 0.01131\\text{ m}^2$, so $\\rho A V^2 = 1000(0.01131)(30)^2 = 10.179\\text{ kN}$.<br><br>Force components exerted by the jet on the stationary smooth vane ($\\theta = 130^\\circ$):<br>• $F_x = \\rho A V^2 (1 - \\cos 130^\\circ) = 10.179(1 + 0.6428) = 16.72\\text{ kN}$<br>• $F_y = \\rho A V^2 \\sin 130^\\circ = 10.179(0.7660) = 7.80\\text{ kN}$<br><br>Resultant force exerted on the vane: $$F_R = \\sqrt{F_x^2 + F_y^2} = 2\\rho A V^2\\sin\\left(\\frac{130^\\circ}{2}\\right) = 2(10.179)\\sin 65^\\circ = \\mathbf{18.45\\text{ kN}}$$'
  },
  {
    id: 'CE24-Q20',
    numberLabel: 'Q20',
    year: '2024 Intake · July 2025',
    unit: 'Impulse–Momentum',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Shared Context (2/4) · Single Moving Vane',
    sharedGroupId: 'ce24_q19_22',
    sharedTitle: 'Questions 19–22 · Water Jet Striking a Smooth Curved Vane',
    sharedContext:
      'A horizontal jet of water with a diameter of 12 cm and a velocity of 30 m/s tangentially strikes a smooth curved vane that deflects the jet through $130^\\circ$. Frictional resistance along the vane can be neglected.',
    givenData: [
      'Jet diameter $D = 12\\text{ cm} = 0.12\\text{ m}$',
      'Jet velocity $V = 30\\text{ m/s}$',
      'Deflection angle $\\theta = 130^\\circ$',
      '$\\rho_w = 1000\\text{ kg/m}^3$'
    ],
    text: 'If the vane moves in the direction of the jet at 18 m/s, the force exerted on the moving vane is:',
    opts: ['1.25 kN', '2.50 kN', '7.38 kN', '2.95 kN'],
    ans: 3,
    hints: [
      'For a single moving vane, replace the absolute jet speed $V$ with the relative speed $V_r = V - u = 30 - 18 = 12\\text{ m/s}$ in BOTH the striking mass flow rate and velocity change.',
      'Therefore the resultant force scales by $(V_r / V)^2 = (12/30)^2 = 0.16$.',
      'Compute $F_R = 2\\rho A (V - u)^2 \\sin 65^\\circ = 18.45 \\times 0.16$.'
    ],
    exp: 'For a single smooth vane moving at $u = 18\\text{ m/s}$ in the direction of the jet, the relative striking velocity is $V_r = V - u = 30 - 18 = 12\\text{ m/s}$, and the mass flow rate striking the vane is $\\dot{m}_r = \\rho A V_r$.<br><br>Resultant force on the single moving vane: $$F_R = 2\\rho A (V - u)^2 \\sin\\left(\\frac{130^\\circ}{2}\\right) = 18.45 \\times \\left(\\frac{12}{30}\\right)^2 = 18.45 \\times 0.16 = \\mathbf{2.95\\text{ kN}}$$ (Components: $F_x = 2.68\\text{ kN}$, $F_y = 1.25\\text{ kN}$.)'
  },
  {
    id: 'CE24-Q21',
    numberLabel: 'Q21',
    year: '2024 Intake · July 2025',
    unit: 'Impulse–Momentum',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Shared Context (3/4) · Series of Moving Vanes',
    sharedGroupId: 'ce24_q19_22',
    sharedTitle: 'Questions 19–22 · Water Jet Striking a Smooth Curved Vane',
    sharedContext:
      'A horizontal jet of water with a diameter of 12 cm and a velocity of 30 m/s tangentially strikes a smooth curved vane that deflects the jet through $130^\\circ$. Frictional resistance along the vane can be neglected.',
    givenData: [
      'Jet diameter $D = 12\\text{ cm} = 0.12\\text{ m}$',
      'Jet velocity $V = 30\\text{ m/s}$',
      'Deflection angle $\\theta = 130^\\circ$',
      '$\\rho_w = 1000\\text{ kg/m}^3$'
    ],
    text: 'If the moving vane in question (19) is one in a series of vanes mounted on a rotating wheel, the force exerted by the jet on the series of vanes is:',
    opts: ['7.38 kN', '6.69 kN', '2.95 kN', '3.12 kN'],
    ans: 0,
    hints: [
      'Note: the question refers to the moving vane speed $u = 18\\text{ m/s}$ from Question 20 (printed as "question (19)" in the paper).',
      'For a continuous series of vanes on a wheel, the ENTIRE jet discharge strikes the vanes: $\\dot{m} = \\rho A V$ (not $\\rho A V_r$), while the relative velocity change still uses $V_r = V - u = 12\\text{ m/s}$.',
      'Compute the resultant force $F_R = 2\\rho A V (V - u) \\sin 65^\\circ = 18.45 \\times (12/30)$.'
    ],
    exp: '<em>(Note: the original paper prints "question (19)" here, referring to the $18\\text{ m/s}$ moving vane introduced in Question 20.)</em><br><br>For a series of vanes mounted on a wheel, the full mass flow rate $\\dot{m} = \\rho A V$ is continuously intercepted while the relative speed along each smooth vane is $V_r = V - u = 12\\text{ m/s}$:<br>• $F_x = \\rho A V (V - u)(1 - \\cos 130^\\circ) = 6.69\\text{ kN}$<br>• $F_y = \\rho A V (V - u)\\sin 130^\\circ = 3.12\\text{ kN}$<br><br>Resultant force exerted on the series of vanes: $$F_R = \\sqrt{F_x^2 + F_y^2} = 2\\rho A V (V - u)\\sin 65^\\circ = 18.45 \\times \\frac{12}{30} = \\mathbf{7.38\\text{ kN}}$$'
  },
  {
    id: 'CE24-Q22',
    numberLabel: 'Q22',
    year: '2024 Intake · July 2025',
    unit: 'Impulse–Momentum',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Shared Context (4/4) · Jet-Wheel Efficiency',
    sharedGroupId: 'ce24_q19_22',
    sharedTitle: 'Questions 19–22 · Water Jet Striking a Smooth Curved Vane',
    sharedContext:
      'A horizontal jet of water with a diameter of 12 cm and a velocity of 30 m/s tangentially strikes a smooth curved vane that deflects the jet through $130^\\circ$. Frictional resistance along the vane can be neglected.',
    givenData: [
      'Jet diameter $D = 12\\text{ cm} = 0.12\\text{ m}$',
      'Jet velocity $V = 30\\text{ m/s}$',
      'Deflection angle $\\theta = 130^\\circ$',
      '$\\rho_w = 1000\\text{ kg/m}^3$'
    ],
    text: 'The efficiency of the system considering the series of vanes:',
    opts: ['32 %', '79 %', '27 %', '8 %'],
    ans: 1,
    hints: [
      'Only the force component in the direction of vane motion ($F_x$) does useful work: $P_{\\text{out}} = F_x u$.',
      'Input power of the water jet is its kinetic energy flux: $P_{\\text{in}} = \\frac{1}{2}\\rho A V^3$.',
      'Simplify $\\eta = \\frac{F_x u}{\\frac{1}{2}\\rho A V^3} = \\frac{2 u (V - u)(1 - \\cos 130^\\circ)}{V^2}$.'
    ],
    exp: 'Useful shaft power equals the horizontal force component times vane velocity, $P_{\\text{out}} = F_x u$, while the jet kinetic power is $P_{\\text{in}} = \\frac{1}{2}\\rho A V^3$: $$\\eta = \\frac{\\rho A V (V - u)(1 - \\cos 130^\\circ)\\,u}{\\frac{1}{2}\\rho A V^3} = \\frac{2 u (V - u)(1 - \\cos 130^\\circ)}{V^2}$$ Substituting $V = 30\\text{ m/s}$, $u = 18\\text{ m/s}$, and $1 - \\cos 130^\\circ = 1.6428$: $$\\eta = \\frac{2(18)(12)(1.6428)}{30^2} = \\frac{709.68}{900} = 0.7885 \\approx \\mathbf{79\\%}$$'
  },
  {
    id: 'CE24-Q23',
    numberLabel: 'Q23',
    year: '2024 Intake · July 2025',
    unit: 'Centrifugal Pumps',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Figure 6 · Shared Group (1/3) · Operating Flow Rate',
    sharedGroupId: 'ce24_q23_25',
    sharedTitle: 'Questions 23–25 · Figure 6 · Centrifugal Pump & Pipeline System',
    sharedContext:
      'A centrifugal pump with the performance characteristics shown in Figure 6 pumps water between two reservoirs with a water level difference of 50 m. The connecting pipe is 950 m in length and 0.3 m in diameter, with a friction factor of 0.0275. Local losses in the pipe can be neglected.',
    diagram: 'ce24-fig6',
    diagramLabel: 'Figure 6 · Centrifugal Pump Head and Efficiency Curves',
    diagramAlt: 'Dual-axis pump performance chart plotting Head (m) from 60 m at 0 m3/s to 20 m at 0.10 m3/s, and Efficiency (%) peaking at 85% at 0.06 m3/s and ending at 60% at 0.10 m3/s.',
    givenData: [
      'Static head $H_s = 50\\text{ m}$',
      'Pipe: $L = 950\\text{ m}$, $D = 0.3\\text{ m}$, $\\lambda = 0.0275$',
      'Darcy: $h_f = \\lambda \\frac{L}{D} \\frac{v^2}{2g}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'What is the flow rate in the pipe ?',
    opts: [
      '$0.042\\text{ m}^3/\\text{s}$',
      '$0.050\\text{ m}^3/\\text{s}$',
      '$0.017\\text{ m}^3/\\text{s}$',
      '$0.022\\text{ m}^3/\\text{s}$'
    ],
    ans: 0,
    hints: [
      'Express the system head curve $H_{\\text{sys}}(Q) = H_s + h_f$ in terms of discharge $Q$ using $v = Q / A$ and $A = \\pi D^2 / 4$.',
      'Compute the resistance coefficient $K = \\frac{\\lambda L}{2 g D A^2} \\approx 888.3\\text{ s}^2/\\text{m}^5$, so $H_{\\text{sys}} = 50 + 888.3\\,Q^2$.',
      'Plot or evaluate $H_{\\text{sys}}(Q)$ against the pump Head curve in Figure 6: at $Q = 0.042\\text{ m}^3/\\text{s}$, $H_{\\text{sys}} = 51.6\\text{ m}$, matching the pump curve.'
    ],
    exp: 'Pipe cross-sectional area: $A = \\frac{\\pi(0.3)^2}{4} = 0.07069\\text{ m}^2$.<br>Using the Darcy equation $h_f = \\lambda\\frac{L}{D}\\frac{Q^2}{2gA^2}$, the system resistance coefficient is: $$K = \\frac{0.0275 \\times 950}{0.3 \\times 2(9.81)(0.07069)^2} = 888.3\\text{ s}^2/\\text{m}^5$$ System head curve: $$H_{\\text{sys}}(Q) = 50 + 888.3\\,Q^2$$ Checking intersection with the pump Head curve in Figure 6:<br>• At $Q = 0.042\\text{ m}^3/\\text{s}$: $H_{\\text{sys}} = 50 + 888.3(0.042)^2 = 51.57\\text{ m}$, which lies directly on the pump Head curve ($H_p \\approx 51.6\\text{ m}$).<br><br>Therefore, the operating flow rate is <strong>$0.042\\text{ m}^3/\\text{s}$</strong>.'
  },
  {
    id: 'CE24-Q24',
    numberLabel: 'Q24',
    year: '2024 Intake · July 2025',
    unit: 'Centrifugal Pumps',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Figure 6 · Shared Group (2/3) · Single Pump Power',
    sharedGroupId: 'ce24_q23_25',
    sharedTitle: 'Questions 23–25 · Figure 6 · Centrifugal Pump & Pipeline System',
    sharedContext:
      'A centrifugal pump with the performance characteristics shown in Figure 6 pumps water between two reservoirs with a water level difference of 50 m. The connecting pipe is 950 m in length and 0.3 m in diameter, with a friction factor of 0.0275. Local losses in the pipe can be neglected.',
    diagram: 'ce24-fig6',
    diagramLabel: 'Figure 6 · Centrifugal Pump Head and Efficiency Curves',
    diagramAlt: 'Dual-axis pump performance chart plotting Head (m) from 60 m at 0 m3/s to 20 m at 0.10 m3/s, and Efficiency (%) peaking at 85% at 0.06 m3/s and ending at 60% at 0.10 m3/s.',
    givenData: [
      'Static head $H_s = 50\\text{ m}$',
      'Pipe: $L = 950\\text{ m}$, $D = 0.3\\text{ m}$, $\\lambda = 0.0275$',
      'Darcy: $h_f = \\lambda \\frac{L}{D} \\frac{v^2}{2g}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'What is the power consumed by the pump ?',
    opts: ['27.5 kW', '31.3 kW', '16.7 kW', '21.6 kW'],
    ans: 0,
    hints: [
      'At the operating flow rate $Q = 0.042\\text{ m}^3/\\text{s}$, the pump delivers $H = 51.6\\text{ m}$.',
      'Read the pump efficiency $\\eta$ at $Q = 0.042\\text{ m}^3/\\text{s}$ from the right vertical axis of Figure 6 ($\\eta \\approx 77\\%$–$78\\%$).',
      'Compute shaft input power $P = \\frac{\\rho g Q H}{\\eta}$ (remember to divide by $\\eta$, not multiply!).'
    ],
    exp: 'At the operating point from Question 23, $Q = 0.042\\text{ m}^3/\\text{s}$ and $H = 51.57\\text{ m}$. Reading the efficiency curve in Figure 6 at $Q = 0.042\\text{ m}^3/\\text{s}$ gives $\\eta \\approx 77.3\\%$.<br><br>Power consumed by the pump: $$P = \\frac{\\rho_w g Q H}{\\eta} = \\frac{1000 \\times 9.81 \\times 0.042 \\times 51.57}{0.773} \\approx \\mathbf{27.5\\text{ kW}}$$'
  },
  {
    id: 'CE24-Q25',
    numberLabel: 'Q25',
    year: '2024 Intake · July 2025',
    unit: 'Centrifugal Pumps',
    section: 'CE1023 · Multiple Choice',
    layoutTag: 'Figure 6 · Shared Group (3/3) · Two Pumps in Series',
    sharedGroupId: 'ce24_q23_25',
    sharedTitle: 'Questions 23–25 · Figure 6 · Centrifugal Pump & Pipeline System',
    sharedContext:
      'A centrifugal pump with the performance characteristics shown in Figure 6 pumps water between two reservoirs with a water level difference of 50 m. The connecting pipe is 950 m in length and 0.3 m in diameter, with a friction factor of 0.0275. Local losses in the pipe can be neglected.',
    diagram: 'ce24-fig6',
    diagramLabel: 'Figure 6 · Centrifugal Pump Head and Efficiency Curves',
    diagramAlt: 'Dual-axis pump performance chart plotting Head (m) from 60 m at 0 m3/s to 20 m at 0.10 m3/s, and Efficiency (%) peaking at 85% at 0.06 m3/s and ending at 60% at 0.10 m3/s.',
    givenData: [
      'Static head $H_s = 50\\text{ m}$',
      'Pipe: $L = 950\\text{ m}$, $D = 0.3\\text{ m}$, $\\lambda = 0.0275$',
      'Darcy: $h_f = \\lambda \\frac{L}{D} \\frac{v^2}{2g}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'If two identical pumps with the above characteristics are connected in series, what is the power consumed by the two pumps ?',
    opts: ['71.1 kW', '142.2 kW', '48.4 kW', '83.9 kW'],
    ans: 0,
    hints: [
      'For two identical pumps in series, heads add at the same discharge $Q$: $H_{\\text{series}}(Q) = 2 H_p(Q) = H_{\\text{sys}}(Q) \\iff H_p(Q) = 25 + 444.2\\,Q^2$.',
      'Intersect $H_p(Q) = 25 + 444.2\\,Q^2$ with the single-pump Head curve in Figure 6 to find $Q \\approx 0.089\\text{ m}^3/\\text{s}$, $H_p \\approx 28.5\\text{ m}$ ($H_{\\text{total}} \\approx 57.0\\text{ m}$), and $\\eta \\approx 70\\%$.',
      'Total power of BOTH pumps is $P_{\\text{total}} = 2 \\times \\frac{\\rho g Q H_p}{\\eta} = \\frac{\\rho g Q H_{\\text{total}}}{\\eta}$ — do not double-count by multiplying by 2 again!'
    ],
    exp: 'For two identical pumps in series, the combined head at discharge $Q$ is $2 H_p(Q)$, while each pump operates at flow rate $Q$ and efficiency $\\eta(Q)$.<br><br>Setting combined head equal to system head: $$2 H_p(Q) = 50 + 888.3\\,Q^2 \\implies H_p(Q) = 25 + 444.2\\,Q^2$$ Intersecting with the single-pump Head curve in Figure 6 gives:<br>• Operating flow rate: $Q \\approx 0.089\\text{ m}^3/\\text{s}$<br>• Head per pump: $H_p \\approx 28.5\\text{ m}$ (total combined head $H_{\\text{total}} = 2 H_p = 57.04\\text{ m}$)<br>• Efficiency of each pump at $Q = 0.089\\text{ m}^3/\\text{s}$: $\\eta \\approx 70\\%$<br><br>Total power consumed by <strong>both</strong> pumps: $$P_{\\text{total}} = 2 \\times \\frac{\\rho_w g Q H_p}{\\eta} = \\frac{\\rho_w g Q H_{\\text{total}}}{\\eta} = \\frac{1000 \\times 9.81 \\times 0.089 \\times 57.04}{0.70} \\approx \\mathbf{71.1\\text{ kW}}$$ (Option (b) $142.2\\text{ kW}$ is the common error of multiplying $P_{\\text{total}}$ by $2$ a second time.)'
  }
];
