import type { PlaygroundQuestion } from '../types';

export const CE1023_2017_QUESTIONS: PlaygroundQuestion[] = [
  {
    id: 'CE16-Q1',
    numberLabel: 'Q1',
    year: '2016 Intake · May 2017',
    unit: 'Viscosity',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Text-Only 4-Opt · Kinematic Viscosity',
    givenData: [
      '$\\mu = 90 \\times 10^{-3}\\text{ Ns/m}^2$',
      '$\\rho = 900\\text{ kg/m}^3$'
    ],
    text: 'The coefficient of dynamic viscosity of a liquid is $90 \\times 10^{-3}\\text{ Ns/m}^2$. The density of the liquid is $900\\text{ kg/m}^3$. The coefficient of kinematic viscosity of that liquid is:',
    opts: [
      '$1 \\times 10^{-4}\\text{ Ns/m}^2$',
      '$81\\text{ Ns/m}^2$',
      '$1 \\times 10^{-4}\\text{ m}^2/\\text{s}$',
      '$81\\text{ m}^2/\\text{s}$'
    ],
    ans: 2,
    hints: [
      'Kinematic viscosity $\\nu$ is defined as dynamic viscosity $\\mu$ divided by density $\\rho$.',
      'Compute the magnitude: $(90 \\times 10^{-3}) / 900 = 1 \\times 10^{-4}$.',
      'Verify SI units: $(\\text{N}\\cdot\\text{s/m}^2) / (\\text{kg/m}^3) = (\\text{kg}\\cdot\\text{m/s}^2 \\cdot \\text{s/m}^2) / (\\text{kg/m}^3) = \\text{m}^2/\\text{s}$.'
    ],
    exp: 'Kinematic viscosity is the ratio of dynamic viscosity to density: $$\\nu = \\frac{\\mu}{\\rho} = \\frac{90 \\times 10^{-3}\\text{ Ns/m}^2}{900\\text{ kg/m}^3} = \\mathbf{1 \\times 10^{-4}\\text{ m}^2/\\text{s}}$$ Option (a) has the wrong unit ($\\text{Ns/m}^2$ is dynamic viscosity, not kinematic viscosity).'
  },
  {
    id: 'CE16-Q2',
    numberLabel: 'Q2',
    year: '2016 Intake · May 2017',
    unit: 'Manometry',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 1 · Shared Group (1/2) · Gauge vs Manometer',
    sharedGroupId: 'ce16_q2_3',
    sharedTitle: 'Questions 2–3 · Figure 1 · Pipe A Bourdon Gauge & Mercury Manometer',
    sharedContext:
      'A Bourdon pressure gauge connected to a pipe carrying water indicated a pressure of $31.0\\text{ KN/m}^2$. A manometer connected to the same point A of the pipe indicated a mercury level difference of 25 cm as shown in Figure 1.',
    diagram: 'ce16-fig1',
    diagramLabel: 'Figure 1 · U-Tube Mercury Manometer Connected to Pipe A',
    diagramAlt:
      'Open U-tube mercury manometer attached to water pipe A, with left mercury meniscus 10 cm below pipe centerline and right mercury meniscus 25 cm above the left meniscus.',
    givenData: [
      'Bourdon gauge reading $= 31.0\\text{ kN/m}^2$',
      '$h_w = 10\\text{ cm} = 0.10\\text{ m}$',
      '$h_{\\text{Hg}} = 25\\text{ cm} = 0.25\\text{ m}$',
      '$S_{\\text{Hg}} = 13.6$, $\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The pressure indicated by the Bourdon pressure gauge is',
    opts: [
      '$1.4\\text{ KN/m}^2$ higher than the actual pressure at A',
      '$1.4\\text{ KN/m}^2$ less than the actual pressure at A',
      '$2.4\\text{ KN/m}^2$ higher than the actual pressure at A',
      '$2.4\\text{ KN/m}^2$ less than the actual pressure at A'
    ],
    ans: 1,
    hints: [
      'Write the hydrostatic balance across the horizontal datum passing through the left water–mercury interface.',
      'Left limb pressure $= p_A + \\rho_w g (0.10)$; right limb pressure $= \\rho_{\\text{Hg}} g (0.25)$ (gauge, since the right end is open to atmosphere).',
      'Compute $p_A = (0.25 \\times 13.6 - 0.10)(1000)(9.81) = 32.37\\text{ kN/m}^2$ and compare with the Bourdon gauge reading of $31.0\\text{ kN/m}^2$.'
    ],
    exp: 'Equating gauge pressures at the level of the left water–mercury meniscus: $$p_A + \\rho_w g (0.10) = \\rho_{\\text{Hg}} g (0.25)$$ $$p_A = \\big(0.25 \\times 13.6 - 0.10\\big) \\times 1000 \\times 9.81 = 3.30 \\times 9810 = 32\\,373\\text{ N/m}^2 = 32.373\\text{ kN/m}^2$$ Comparing the Bourdon gauge reading ($31.0\\text{ kN/m}^2$) with the actual pressure ($32.373\\text{ kN/m}^2$): $$\\Delta p = 32.373 - 31.0 = 1.373\\text{ kN/m}^2 \\approx \\mathbf{1.4\\text{ kN/m}^2}$$ Thus, the Bourdon pressure gauge indicates <strong>$1.4\\text{ KN/m}^2$ less than the actual pressure at A</strong>.'
  },
  {
    id: 'CE16-Q3',
    numberLabel: 'Q3',
    year: '2016 Intake · May 2017',
    unit: 'Manometry',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 1 · Shared Group (2/2) · Piezometer Water Column',
    sharedGroupId: 'ce16_q2_3',
    sharedTitle: 'Questions 2–3 · Figure 1 · Pipe A Bourdon Gauge & Mercury Manometer',
    sharedContext:
      'A Bourdon pressure gauge connected to a pipe carrying water indicated a pressure of $31.0\\text{ KN/m}^2$. A manometer connected to the same point A of the pipe indicated a mercury level difference of 25 cm as shown in Figure 1.',
    diagram: 'ce16-fig1',
    diagramLabel: 'Figure 1 · U-Tube Mercury Manometer Connected to Pipe A',
    diagramAlt:
      'Open U-tube mercury manometer attached to water pipe A, with left mercury meniscus 10 cm below pipe centerline and right mercury meniscus 25 cm above the left meniscus.',
    givenData: [
      '$h_w = 0.10\\text{ m}$, $h_{\\text{Hg}} = 0.25\\text{ m}$',
      '$S_{\\text{Hg}} = 13.6$, $\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'If a piezometer is connected at A, the height of water column in it (above A) would be',
    opts: ['3.0 m', '3.3 m', '0.4 m', '6.2 m'],
    ans: 1,
    hints: [
      'A piezometer connected to a water pipe directly reads the actual gauge pressure head $h = p_A / (\\rho_w g)$ in metres of water.',
      'Use the actual pressure at A found from the mercury manometer in Question 2 ($p_A = 32.373\\text{ kN/m}^2$).',
      'Directly in head units: $h = 0.25(13.6) - 0.10 = 3.40 - 0.10 = 3.3\\text{ m}$.'
    ],
    exp: 'The height of the water column in a piezometer equals the actual gauge pressure head of water at point A: $$h = \\frac{p_A}{\\rho_w g} = \\frac{32.373 \\times 10^3}{1000 \\times 9.81} = 0.25(13.6) - 0.10 = \\mathbf{3.3\\text{ m}}$$'
  },
  {
    id: 'CE16-Q4',
    numberLabel: 'Q4',
    year: '2016 Intake · May 2017',
    unit: 'Hydrostatic Thrust',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 2 · Shared Group (1/3) · Hinged Gate Thrust',
    sharedGroupId: 'ce16_q4_6',
    sharedTitle: 'Questions 4–6 · Figure 2 · Hinged Rectangular Dam Gate & Counterweight',
    sharedContext:
      'A rectangular opening in the vertical side of the dam of a reservoir containing water is 0.3 m x 0.6 m, with the 0.6 m side vertical. It is closed by means of a gate as shown in Figure 2. The gate is hinged along its top edge and kept closed by a counterweight on a lever arm attached to the gate. The weight of the level arm can be neglected. The water level in the reservoir is \'h\' (in m) above the hinge of the gate, as shown in Figure 2.',
    diagram: 'ce16-fig2',
    diagramLabel: 'Figure 2 · Top-Hinged Rectangular Dam Gate with 1.0 m Counterweight Lever Arm',
    diagramAlt:
      'Vertical dam wall with a 0.6 m tall gate hinged at its top edge, water at height h above the hinge on the right, and a 1.0 m horizontal lever arm carrying a counterweight on the left.',
    givenData: [
      'Gate: width $b = 0.3\\text{ m}$, vertical height $d = 0.6\\text{ m}$',
      'Lever arm length $L = 1.0\\text{ m}$',
      'Water surface $= h\\text{ m}$ above top hinge',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The hydrostatic thrust on the gate is',
    opts: [
      '$1471.5(h + 0.6)^2\\text{ N}$',
      '$1471.5(h + 0.3)^2\\text{ N}$',
      '$(529.74 + 1765.8h)\\text{ N}$',
      '$(1765.8h + 529.74)\\text{ N}$'
    ],
    ans: 3,
    hints: [
      'For a submerged vertical plane surface, hydrostatic thrust is $F = \\rho_w g \\bar{y} A$, where $\\bar{y}$ is the depth of the centroid below the free surface.',
      'Find the gate area $A = 0.3 \\times 0.6 = 0.18\\text{ m}^2$ and centroid depth $\\bar{y} = h + 0.6/2 = h + 0.3\\text{ m}$.',
      'Multiply $(1000)(9.81)(0.18)(h + 0.3) = 1765.8(h + 0.3) = 1765.8h + 529.74\\text{ N}$ (note: the original exam printed (c) and (d) as equivalent sums; standard $ah + b$ form matches (d)).'
    ],
    exp: 'Gate area $A = 0.3 \\times 0.6 = 0.18\\text{ m}^2$, and depth of its centroid below the water free surface is $\\bar{y} = h + \\frac{0.6}{2} = (h + 0.3)\\text{ m}$.<br><br>Hydrostatic thrust on the gate: $$F = \\rho_w g \\bar{y} A = (1000)(9.81)(h + 0.3)(0.18) = 1765.8(h + 0.3) = \\mathbf{(1765.8h + 529.74)\\text{ N}}$$ <em>Exam paper note:</em> In the original 2017 printed paper, options (c) $(529.74 + 1765.8h)\\text{ N}$ and (d) $(1765.8h + 529.74)\\text{ N}$ are algebraically identical due to a typesetting error (one was likely intended to swap the coefficients on $h$). Option <strong>(d)</strong> matches the standard $1765.8h + 529.74\\text{ N}$ form in the official solution.'
  },
  {
    id: 'CE16-Q5',
    numberLabel: 'Q5',
    year: '2016 Intake · May 2017',
    unit: 'Hydrostatic Thrust',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 2 · Shared Group (2/3) · Center of Pressure from Hinge',
    sharedGroupId: 'ce16_q4_6',
    sharedTitle: 'Questions 4–6 · Figure 2 · Hinged Rectangular Dam Gate & Counterweight',
    sharedContext:
      'A rectangular opening in the vertical side of the dam of a reservoir containing water is 0.3 m x 0.6 m, with the 0.6 m side vertical. It is closed by means of a gate as shown in Figure 2. The gate is hinged along its top edge and kept closed by a counterweight on a lever arm attached to the gate. The weight of the level arm can be neglected. The water level in the reservoir is \'h\' (in m) above the hinge of the gate, as shown in Figure 2.',
    diagram: 'ce16-fig2',
    diagramLabel: 'Figure 2 · Top-Hinged Rectangular Dam Gate with 1.0 m Counterweight Lever Arm',
    diagramAlt:
      'Vertical dam wall with a 0.6 m tall gate hinged at its top edge, water at height h above the hinge on the right, and a 1.0 m horizontal lever arm carrying a counterweight on the left.',
    givenData: [
      'Gate: $b = 0.3\\text{ m}$, $d = 0.6\\text{ m}$, $I_G = \\frac{1}{12}bd^3$',
      'Centroid depth $\\bar{y} = h + 0.3\\text{ m}$ below free surface'
    ],
    text: 'The distance to the center of pressure, from the hinge of the gate is',
    opts: [
      '$(0.12 + 0.6h + h^2)/(h + 0.3)\\text{ m}$',
      '$(0.12 + 0.3h)/(h + 0.3)\\text{ m}$',
      '$(h + 0.4)\\text{ m}$',
      '$(0.67h + 0.4)\\text{ m}$'
    ],
    ans: 1,
    hints: [
      'First compute the depth of the center of pressure $y_p$ measured from the water free surface: $y_p = \\bar{y} + \\frac{I_G}{A\\bar{y}}$, where $\\frac{I_G}{A} = \\frac{d^2}{12} = \\frac{0.6^2}{12} = 0.03\\text{ m}^2$.',
      'Careful! The question asks for the distance from the HINGE (not from the water surface), so subtract $h$: $x_p = y_p - h$.',
      'Combine over a common denominator: $x_p = 0.3 + \\frac{0.03}{h + 0.3} = \\frac{0.3(h + 0.3) + 0.03}{h + 0.3} = \\frac{0.12 + 0.3h}{h + 0.3}\\text{ m}$.'
    ],
    exp: 'Depth of the center of pressure measured from the water free surface: $$y_p = \\bar{y} + \\frac{I_G}{A\\bar{y}} = (h + 0.3) + \\frac{\\frac{1}{12}(0.3)(0.6)^3}{(0.3 \\times 0.6)(h + 0.3)} = (h + 0.3) + \\frac{0.03}{h + 0.3}$$ Because the hinge lies at depth $h$ below the free surface, the distance of the center of pressure <strong>from the hinge</strong> is: $$x_p = y_p - h = 0.3 + \\frac{0.03}{h + 0.3} = \\frac{0.3(h + 0.3) + 0.03}{h + 0.3} = \\mathbf{\\frac{0.12 + 0.3h}{h + 0.3}\\text{ m}}$$ (Note: option (a) equals $y_p$, the depth from the free surface rather than from the hinge.)'
  },
  {
    id: 'CE16-Q6',
    numberLabel: 'Q6',
    year: '2016 Intake · May 2017',
    unit: 'Hydrostatic Thrust',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 2 · Shared Group (3/3) · Counterweight Mass',
    sharedGroupId: 'ce16_q4_6',
    sharedTitle: 'Questions 4–6 · Figure 2 · Hinged Rectangular Dam Gate & Counterweight',
    sharedContext:
      'A rectangular opening in the vertical side of the dam of a reservoir containing water is 0.3 m x 0.6 m, with the 0.6 m side vertical. It is closed by means of a gate as shown in Figure 2. The gate is hinged along its top edge and kept closed by a counterweight on a lever arm attached to the gate. The weight of the level arm can be neglected. The water level in the reservoir is \'h\' (in m) above the hinge of the gate, as shown in Figure 2.',
    diagram: 'ce16-fig2',
    diagramLabel: 'Figure 2 · Top-Hinged Rectangular Dam Gate with 1.0 m Counterweight Lever Arm',
    diagramAlt:
      'Vertical dam wall with a 0.6 m tall gate hinged at its top edge, water at height h above the hinge on the right, and a 1.0 m horizontal lever arm carrying a counterweight on the left.',
    givenData: [
      '$h = 0.3\\text{ m}$ above hinge',
      'Lever arm length $L = 1.0\\text{ m}$',
      '$g = 9.81\\text{ m/s}^2$'
    ],
    text: 'If the gate is about to open when the water level \'h\' above the hinge of the gate is 0.3 m, the mass of the counterweight is',
    opts: ['38 kg', '138 kg', '76 kg', '176 kg'],
    ans: 0,
    hints: [
      'Evaluate the hydrostatic thrust $F$ (from Q4) and its lever arm $x_p$ below the hinge (from Q5) at $h = 0.3\\text{ m}$.',
      'At $h = 0.3\\text{ m}$: $F = 1765.8(0.3) + 529.74 = 1059.48\\text{ N}$ and $x_p = \\frac{0.12 + 0.09}{0.6} = 0.35\\text{ m}$.',
      'Take moments about the hinge when the sill reaction drops to zero: $M g (1.0) = F \\cdot x_p$, and solve for $M$.'
    ],
    exp: 'Substituting $h = 0.3\\text{ m}$ into the results of Questions 4 and 5:<br>• Hydrostatic thrust: $F = 1765.8(0.3) + 529.74 = 1059.48\\text{ N}$<br>• Distance from hinge to center of pressure: $x_p = \\frac{0.12 + 0.3(0.3)}{0.3 + 0.3} = \\frac{0.21}{0.60} = 0.35\\text{ m}$<br><br>When the gate is just about to open, the sill contact force vanishes. Taking moments about the hinge: $$M g \\times 1.0 = F \\times x_p \\implies M = \\frac{1059.48 \\times 0.35}{9.81 \\times 1.0} = 37.8\\text{ kg} \\approx \\mathbf{38\\text{ kg}}$$'
  },
  {
    id: 'CE16-Q7',
    numberLabel: 'Q7',
    year: '2016 Intake · May 2017',
    unit: 'Hydrostatics',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Data Table · Thin-Walled Pipe Selection',
    dataTable: {
      caption: 'Candidate Pipe Dimensions',
      headers: ['Pipe', 'A', 'B', 'C', 'D'],
      rows: [
        ['Internal diameter (mm)', '75', '75', '100', '100'],
        ['Thickness (mm)', '1.5', '2.0', '2.5', '3.0']
      ]
    },
    givenData: [
      'Internal fluid pressure $p = 400\\text{ kN/m}^2$',
      'Allowable tensile stress $\\sigma_{\\text{allow}} = 7\\,000\\text{ kN/m}^2$'
    ],
    text: 'A pipe is to be selected to convey a fluid under a pressure of $400\\text{ KN/m}^2$, from 4 pipes A, B, C and D of the same material of allowable tensile stress of $7,000\\text{ KN/m}^2$. The internal diameter and thickness of the pipes are as given below:\n\nThe suitable pipe is',
    opts: ['A', 'B', 'C', 'D'],
    ans: 3,
    hints: [
      'The governing tensile stress in a pressurized cylindrical pipe is the circumferential (hoop) stress $\\sigma = \\frac{p d}{2t}$.',
      'Set $\\frac{p d}{2t} \\le \\sigma_{\\text{allow}}$ to find the maximum permissible diameter-to-thickness ratio: $\\frac{d}{t} \\le \\frac{2(7000)}{400} = 35$.',
      'Compute $d/t$ for each pipe: A $= 50$, B $= 37.5$, C $= 40$, D $= 33.33$ — only one satisfies $d/t \\le 35$.'
    ],
    exp: 'For a thin-walled cylindrical pipe under internal pressure $p$, equilibrium of a unit-length half-cylinder gives the hoop tensile stress: $$\\sigma = \\frac{p d}{2 t} \\le \\sigma_{\\text{allow}}$$ Substituting $p = 400\\text{ kN/m}^2$ and $\\sigma_{\\text{allow}} = 7000\\text{ kN/m}^2$: $$\\frac{d}{t} \\le \\frac{2 \\times 7000}{400} = 35$$ Checking each candidate pipe:<br>• Pipe A: $d/t = 75 / 1.5 = 50.0 > 35$ ($\\sigma = 10\\,000\\text{ kN/m}^2$ — unsafe)<br>• Pipe B: $d/t = 75 / 2.0 = 37.5 > 35$ ($\\sigma = 7\\,500\\text{ kN/m}^2$ — unsafe)<br>• Pipe C: $d/t = 100 / 2.5 = 40.0 > 35$ ($\\sigma = 8\\,000\\text{ kN/m}^2$ — unsafe)<br>• Pipe D: $d/t = 100 / 3.0 = 33.33 \\le 35$ ($\\sigma = 6\\,667\\text{ kN/m}^2$ — <strong>safe</strong>)<br><br>Therefore, the suitable pipe is <strong>D</strong>.'
  },
  {
    id: 'CE16-Q8',
    numberLabel: 'Q8',
    year: '2016 Intake · May 2017',
    unit: 'Curved Surfaces',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 3 · Shared Group (1/2) · Horizontal Thrust on Cylinder',
    sharedGroupId: 'ce16_q8_9',
    sharedTitle: 'Questions 8–9 · Figure 3 · Horizontal Cylindrical Barrier',
    sharedContext:
      'A horizontal cylindrical barrier of diameter 2.5 m retains water up to its top level on one side, as shown in Figure 3.',
    diagram: 'ce16-fig3',
    diagramLabel: 'Figure 3 · Horizontal Cylindrical Barrier Retaining Water',
    diagramAlt:
      'Horizontal cylinder of diameter 2.5 m resting on a flat base with water on its left side reaching the top of the cylinder.',
    givenData: [
      'Cylinder diameter $D = 2.5\\text{ m}$ ($R = 1.25\\text{ m}$)',
      'Per unit length ($L = 1\\text{ m}$)',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The horizontal component of the hydrostatic thrust per unit length of the cylinder is',
    opts: ['61.3 KN', '30.7 KN', '15.3 KN', '7.7 KN'],
    ans: 1,
    hints: [
      'The horizontal hydrostatic force on any curved surface equals the force on its vertical projection.',
      'Project the wetted left half of the cylinder onto a vertical plane: a rectangle of height $D = 2.5\\text{ m}$ and width $L = 1\\text{ m}$, with centroid at depth $D/2 = 1.25\\text{ m}$.',
      'Compute $F_H = \\rho_w g (D/2)(D \\times 1) = \\frac{1}{2}(1000)(9.81)(2.5)^2$.'
    ],
    exp: 'The horizontal component equals the hydrostatic force on the vertical projection of the wetted semicircle (height $D = 2.5\\text{ m}$, unit length $L = 1\\text{ m}$): $$F_H = \\rho_w g \\bar{h} A_v = (1000)(9.81)\\left(\\frac{2.5}{2}\\right)(2.5 \\times 1) = 30\\,656\\text{ N/m} \\approx \\mathbf{30.7\\text{ kN/m}}$$'
  },
  {
    id: 'CE16-Q9',
    numberLabel: 'Q9',
    year: '2016 Intake · May 2017',
    unit: 'Curved Surfaces',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 3 · Shared Group (2/2) · Vertical Thrust on Cylinder',
    sharedGroupId: 'ce16_q8_9',
    sharedTitle: 'Questions 8–9 · Figure 3 · Horizontal Cylindrical Barrier',
    sharedContext:
      'A horizontal cylindrical barrier of diameter 2.5 m retains water up to its top level on one side, as shown in Figure 3.',
    diagram: 'ce16-fig3',
    diagramLabel: 'Figure 3 · Horizontal Cylindrical Barrier Retaining Water',
    diagramAlt:
      'Horizontal cylinder of diameter 2.5 m resting on a flat base with water on its left side reaching the top of the cylinder.',
    givenData: [
      'Cylinder diameter $D = 2.5\\text{ m}$ ($R = 1.25\\text{ m}$)',
      'Per unit length ($L = 1\\text{ m}$)',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The vertical component of the hydrostatic thrust per unit length of the cylinder is',
    opts: ['48.2 KN', '27.4 KN', '24.1 KN', '15.3 KN'],
    ans: 2,
    hints: [
      'Split the wetted left face into its upper quadrant (downward water weight above it) and lower quadrant (upward buoyancy of the imaginary water column above it).',
      'Subtracting the downward component from the upward component leaves the weight of water displaced by the wetted semicircle of radius $R = 1.25\\text{ m}$.',
      'Compute $F_V = \\rho_w g \\left(\\frac{1}{2}\\pi R^2 \\times 1\\right) = (1000)(9.81)\\left(\\frac{1}{2}\\pi \\times 1.25^2\\right)$.'
    ],
    exp: 'On the upper-left quadrant water pushes downward, while on the lower-left quadrant water pushes upward. The net vertical hydrostatic thrust (upward) equals the weight of the water volume displaced by the wetted semicircular half of the cylinder: $$F_V = \\rho_w g \\left(\\frac{1}{2}\\pi R^2 \\times 1\\right) = (1000)(9.81)\\left(\\frac{1}{2}\\pi (1.25)^2\\right) = 24\\,077\\text{ N/m} \\approx \\mathbf{24.1\\text{ kN/m}}$$'
  },
  {
    id: 'CE16-Q10',
    numberLabel: 'Q10',
    year: '2016 Intake · May 2017',
    unit: 'Buoyancy & Stability',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Symbolic · Floating Vertical Cylinder Stability',
    givenData: [
      'Relative density $S$ ($S < 1$)',
      'Diameter $D$, height $H$',
      'Circle $I = \\frac{\\pi r^4}{4}$ about a diameter'
    ],
    text: 'A homogeneous cylinder of relative density (specific gravity) $S$ ($S < 1$), diameter $D$ and height $H$ floats in water with its axis vertical. Show that the condition for stable equilibrium is:\n\n(Note: The second moment of area of a circle of radius $r$, about a diameter is $\\frac{\\pi r^4}{4}$)',
    opts: [
      '$D > H\\sqrt{8S(1 - S)}$',
      '$D > S\\sqrt{2H(1 - H)}$',
      '$D > S\\sqrt{8H(1 - S)}$',
      '$D > H\\sqrt{4S(1 - S)}$'
    ],
    ans: 0,
    hints: [
      'First use buoyancy equilibrium to find the submerged depth: $h = S H$, giving $KB = \\frac{SH}{2}$, $KG = \\frac{H}{2}$, and $BG = \\frac{H}{2}(1 - S)$.',
      'Compute the metacentric radius $BM = \\frac{I}{V} = \\frac{\\pi (D/2)^4 / 4}{(\\pi D^2 / 4)(S H)} = \\frac{D^2}{16 S H}$.',
      'For stable equilibrium require $GM = BM - BG > 0$, i.e., $\\frac{D^2}{16 S H} > \\frac{H}{2}(1 - S)$, and solve for $D$.'
    ],
    exp: 'By Archimedes\' principle for a vertical homogeneous cylinder of relative density $S$:<br>• Submerged depth: $h = S H$<br>• Displaced volume: $V = \\frac{\\pi D^2}{4} S H$<br>• Distance between buoyancy center $B$ and gravity center $G$: $$BG = KG - KB = \\frac{H}{2} - \\frac{S H}{2} = \\frac{H}{2}(1 - S)$$ • Waterplane second moment of area ($r = D/2$): $I = \\frac{\\pi r^4}{4} = \\frac{\\pi D^4}{64}$<br>• Metacentric radius: $$BM = \\frac{I}{V} = \\frac{\\pi D^4 / 64}{(\\pi D^2 / 4) S H} = \\frac{D^2}{16 S H}$$ For stable equilibrium, $GM = BM - BG > 0$: $$\\frac{D^2}{16 S H} > \\frac{H}{2}(1 - S) \\implies D^2 > 8 H^2 S(1 - S) \\implies \\mathbf{D > H\\sqrt{8S(1 - S)}}$$'
  },
  {
    id: 'CE16-Q11',
    numberLabel: 'Q11',
    year: '2016 Intake · May 2017',
    unit: 'Buoyancy & Stability',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 4 · Shared Group (1/3) · Metacentric Height',
    sharedGroupId: 'ce16_q11_13',
    sharedTitle: 'Questions 11–13 · Figure 4 · Floating Elliptical Vessel Stability',
    sharedContext:
      'A floating vessel has the plan view (horizontal cross section) shown in the Figure 4. It floats in water with its sides vertical and has a submerged depth of 1.5 m. Its centre of gravity is at a height of 2.1 m above the flat bottom. The second moments of area of the plan view about the axes X-X and Y-Y are $I_{XX} = \\pi a b^3 / 4$ and $I_{YY} = \\pi a^3 b / 4$ respectively. The area of the plan is $\\pi a b$.',
    diagram: 'ce16-fig4',
    diagramLabel: 'Figure 4 · Elliptical Plan View of Floating Vessel',
    diagramAlt:
      'Elliptical plan view centered at O with semi-major axis a = 10 m along X-X, semi-minor axis b = 3 m along Y-Y, point A 2 m above O on Y-Y, and point B 6 m right of O on X-X.',
    givenData: [
      '$a = 10\\text{ m}$, $b = 3\\text{ m}$',
      'Submerged depth $d = 1.5\\text{ m}$, $KG = 2.1\\text{ m}$',
      '$I_{XX} = \\pi ab^3/4$, $I_{YY} = \\pi a^3b/4$, $A = \\pi ab$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The metacentric height for rolling is',
    opts: ['3.00 m', '2.25 m', '1.65 m', '0.15 m'],
    ans: 3,
    hints: [
      'Rolling occurs about the longitudinal axis X-X, which has the smaller second moment of area $I_{XX} = \\pi a b^3 / 4$.',
      'Calculate $BM_{\\text{roll}} = \\frac{I_{XX}}{V} = \\frac{\\pi a b^3 / 4}{\\pi a b d} = \\frac{b^2}{4d} = \\frac{3^2}{4(1.5)} = 1.50\\text{ m}$.',
      'Find $BG = KG - KB = 2.1 - (1.5/2) = 1.35\\text{ m}$, then $GM_{\\text{roll}} = BM_{\\text{roll}} - BG$.'
    ],
    exp: 'Rolling occurs about the longitudinal axis X-X (minimum second moment of area $I_{XX}$):<br>• Displaced volume: $V = \\pi a b d$<br>• Metacentric radius: $$BM_{\\text{roll}} = \\frac{I_{XX}}{V} = \\frac{\\pi a b^3 / 4}{\\pi a b d} = \\frac{b^2}{4d} = \\frac{3^2}{4(1.5)} = 1.50\\text{ m}$$ • Center of buoyancy height: $KB = \\frac{d}{2} = \\frac{1.5}{2} = 0.75\\text{ m}$<br>• Distance $BG = KG - KB = 2.10 - 0.75 = 1.35\\text{ m}$<br><br>Metacentric height for rolling: $$GM_{\\text{roll}} = BM_{\\text{roll}} - BG = 1.50 - 1.35 = \\mathbf{0.15\\text{ m}}$$'
  },
  {
    id: 'CE16-Q12',
    numberLabel: 'Q12',
    year: '2016 Intake · May 2017',
    unit: 'Buoyancy & Stability',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 4 · Shared Group (2/3) · Rolling Tilt Angle',
    sharedGroupId: 'ce16_q11_13',
    sharedTitle: 'Questions 11–13 · Figure 4 · Floating Elliptical Vessel Stability',
    sharedContext:
      'A floating vessel has the plan view (horizontal cross section) shown in the Figure 4. It floats in water with its sides vertical and has a submerged depth of 1.5 m. Its centre of gravity is at a height of 2.1 m above the flat bottom. The second moments of area of the plan view about the axes X-X and Y-Y are $I_{XX} = \\pi a b^3 / 4$ and $I_{YY} = \\pi a^3 b / 4$ respectively. The area of the plan is $\\pi a b$.',
    diagram: 'ce16-fig4',
    diagramLabel: 'Figure 4 · Elliptical Plan View of Floating Vessel',
    diagramAlt:
      'Elliptical plan view centered at O with semi-major axis a = 10 m along X-X, semi-minor axis b = 3 m along Y-Y, point A 2 m above O on Y-Y, and point B 6 m right of O on X-X.',
    givenData: [
      '$a = 10\\text{ m}$, $b = 3\\text{ m}$, $d = 1.5\\text{ m}$',
      'Moved load $P = 30\\text{ kN}$, shift $O \\to A = 2\\text{ m}$',
      '$GM_{\\text{roll}} = 0.15\\text{ m}$ (from Q11)'
    ],
    text: 'The angle of tilt when a load of 30 kN is moved from O to A is,',
    opts: ['$9^\\circ$', '$7.5^\\circ$', '$16.5^\\circ$', '$1.5^\\circ$'],
    ans: 2,
    hints: [
      'Shifting a load $2\\text{ m}$ from O to A along Y-Y induces a rolling moment about axis X-X, so use $GM_{\\text{roll}} = 0.15\\text{ m}$.',
      'Find total weight of the vessel from buoyancy: $W = \\rho_w g (\\pi a b d) = 1000 \\times 9.81 \\times \\pi(10)(3)(1.5) = 1386.9\\text{ kN}$.',
      'Apply $GM = \\frac{P x}{W \\theta}$ to get $\\theta = \\frac{30 \\times 2}{1386.9 \\times 0.15} = 0.2884\\text{ rad}$ and convert to degrees.'
    ],
    exp: 'Shifting the $30\\text{ kN}$ load $2\\text{ m}$ from O to A tilts the vessel about axis X-X (rolling, $GM_{\\text{roll}} = 0.15\\text{ m}$).<br><br>Total weight of the floating vessel equals the weight of displaced water: $$W = \\rho_w g (\\pi a b d) = (1000)(9.81)\\pi(10)(3)(1.5) = 1386.86\\text{ kN}$$ Equating the heeling moment to the righting moment: $$\\theta \\approx \\frac{P x_A}{W \\cdot GM_{\\text{roll}}} = \\frac{30 \\times 2}{1386.86 \\times 0.15} = 0.2884\\text{ rad}$$ Converting to degrees: $$\\theta = 0.2884 \\times \\frac{180^\\circ}{\\pi} = 16.53^\\circ \\approx \\mathbf{16.5^\\circ}$$ (Note: using $\\arctan(0.2884)$ gives $16.09^\\circ$; the standard small-angle formula $GM = Px/(W\\theta)$ matches option <strong>(c) $16.5^\\circ$</strong> directly.)'
  },
  {
    id: 'CE16-Q13',
    numberLabel: 'Q13',
    year: '2016 Intake · May 2017',
    unit: 'Buoyancy & Stability',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 4 · Shared Group (3/3) · Pitching Tilt Angle',
    sharedGroupId: 'ce16_q11_13',
    sharedTitle: 'Questions 11–13 · Figure 4 · Floating Elliptical Vessel Stability',
    sharedContext:
      'A floating vessel has the plan view (horizontal cross section) shown in the Figure 4. It floats in water with its sides vertical and has a submerged depth of 1.5 m. Its centre of gravity is at a height of 2.1 m above the flat bottom. The second moments of area of the plan view about the axes X-X and Y-Y are $I_{XX} = \\pi a b^3 / 4$ and $I_{YY} = \\pi a^3 b / 4$ respectively. The area of the plan is $\\pi a b$.',
    diagram: 'ce16-fig4',
    diagramLabel: 'Figure 4 · Elliptical Plan View of Floating Vessel',
    diagramAlt:
      'Elliptical plan view centered at O with semi-major axis a = 10 m along X-X, semi-minor axis b = 3 m along Y-Y, point A 2 m above O on Y-Y, and point B 6 m right of O on X-X.',
    givenData: [
      '$a = 10\\text{ m}$, $b = 3\\text{ m}$, $d = 1.5\\text{ m}$',
      'Moved load $P = 30\\text{ kN}$, shift $O \\to B = 6\\text{ m}$',
      '$I_{YY} = \\pi a^3 b / 4$, $BG = 1.35\\text{ m}$'
    ],
    text: 'The angle of tilt when a load of 30 kN is moved from O to B is,',
    opts: ['$3.5^\\circ$', '$3.0^\\circ$', '$1.5^\\circ$', 'None of (a), (b) or (c)'],
    ans: 3,
    hints: [
      'Moving a load from O to B ($6\\text{ m}$ along X-X) causes pitching about the transverse axis Y-Y, so $GM$ changes and you must use $I_{YY}$.',
      'Compute $BM_{\\text{pitch}} = \\frac{I_{YY}}{V} = \\frac{a^2}{4d} = \\frac{100}{6} = 16.67\\text{ m}$, giving $GM_{\\text{pitch}} = 16.67 - 1.35 = 15.32\\text{ m}$.',
      'Calculate $\\theta = \\frac{30 \\times 6}{1386.86 \\times 15.32}\\text{ rad} \\approx 0.49^\\circ$ — check whether this value appears among (a), (b), or (c).'
    ],
    exp: 'Shifting the $30\\text{ kN}$ load $6\\text{ m}$ along X-X causes pitching about axis Y-Y:<br>$$BM_{\\text{pitch}} = \\frac{I_{YY}}{V} = \\frac{\\pi a^3 b / 4}{\\pi a b d} = \\frac{a^2}{4d} = \\frac{10^2}{4(1.5)} = 16.667\\text{ m}$$ $$GM_{\\text{pitch}} = BM_{\\text{pitch}} - BG = 16.667 - 1.35 = 15.317\\text{ m}$$ Therefore: $$\\theta = \\frac{P x_B}{W \\cdot GM_{\\text{pitch}}} = \\frac{30 \\times 6}{1386.86 \\times 15.317} = 8.474 \\times 10^{-3}\\text{ rad} = \\mathbf{0.49^\\circ}$$ Because $0.49^\\circ$ is not listed in (a), (b), or (c), the correct answer is <strong>None of (a), (b) or (c)</strong>.'
  },
  {
    id: 'CE16-Q14',
    numberLabel: 'Q14',
    year: '2016 Intake · May 2017',
    unit: 'Flow Kinematics',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Statements · Fluid Flow Definitions',
    text: 'Which of the following statement(s) is(are) correct ?\n(i) In steady flow, the velocity varies with time\n(ii) In turbulent flow, fluid particles move in orderly manner in layers\n(iii) The viscous shear stress in a fluid flow is proportional to the pressure gradient across the flow\n(iv) The path traced by an individual fluid particle is known as a streamline',
    opts: [
      'iii only',
      'iii and iv only',
      'All i, ii, iii and iv',
      'None of i, ii, iii and iv'
    ],
    ans: 3,
    hints: [
      'Check definitions of steady vs. unsteady flow and laminar vs. turbulent flow — statements (i) and (ii) each describe the opposite regime.',
      'By Newton\'s law of viscosity ($\\tau = \\mu \\frac{du}{dy}$), what gradient is viscous shear stress proportional to?',
      'Distinguish a pathline (trajectory of one fluid particle over time) from a streamline (instantaneous curve tangent to velocity vectors).'
    ],
    exp: '<strong>(i) Incorrect:</strong> In <em>steady</em> flow, fluid velocity and properties at any fixed point do <strong>not</strong> vary with time ($\\partial \\mathbf{v}/\\partial t = 0$).<br><strong>(ii) Incorrect:</strong> Orderly layered motion occurs in <em>laminar</em> flow; turbulent flow is chaotic with eddying and cross-stream mixing.<br><strong>(iii) Incorrect:</strong> By Newton\'s law of viscosity ($\\tau = \\mu \\frac{du}{dy}$), viscous shear stress is proportional to the <strong>velocity gradient</strong> across the flow, not the pressure gradient.<br><strong>(iv) Incorrect:</strong> The path traced by an individual fluid particle is a <strong>pathline</strong>; a streamline is a curve everywhere tangent to the instantaneous velocity field.<br><br>Hence, <strong>None of i, ii, iii and iv</strong> are correct.'
  },
  {
    id: 'CE16-Q15',
    numberLabel: 'Q15',
    year: '2016 Intake · May 2017',
    unit: 'Continuity',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Text-Only 4-Opt · Velocity Ratio in Stepped Pipe',
    givenData: ['Diameter ratio $D_1 : D_2 : D_3 = 1 : 2 : 3$'],
    text: 'The diameter of a horizontally mounted pipe line is increased in ratio of 1 : 2 : 3 at three consecutive sections. The corresponding flow velocity ratio in the pipe line will be',
    opts: ['9 : 4 : 1', '3 : 2 : 1', '1 : 1/2 : 1/3', '1 : 1/4 : 1/9'],
    ans: 3,
    hints: [
      'For steady incompressible pipe flow, discharge $Q = A V = \\frac{\\pi}{4} D^2 V$ is constant across all three sections.',
      'Therefore velocity is inversely proportional to the square of diameter: $V \\propto 1 / D^2$.',
      'Evaluate $1/1^2 : 1/2^2 : 1/3^2$ carefully (note that $1 : 1/4 : 1/9$ is equivalent to $36 : 9 : 4$, NOT $9 : 4 : 1$).'
    ],
    exp: 'By the continuity equation for steady incompressible flow, $Q = A V = \\frac{\\pi}{4} D^2 V = \\text{constant}$, so $V \\propto \\frac{1}{D^2}$.<br><br>With $D_1 : D_2 : D_3 = 1 : 2 : 3$: $$V_1 : V_2 : V_3 = \\frac{1}{1^2} : \\frac{1}{2^2} : \\frac{1}{3^2} = \\mathbf{1 : \\tfrac{1}{4} : \\tfrac{1}{9}}$$ (Watch out for distractor (a): clearing fractions gives $36 : 9 : 4$, not $9 : 4 : 1$.)'
  },
  {
    id: 'CE16-Q16',
    numberLabel: 'Q16',
    year: '2016 Intake · May 2017',
    unit: 'Continuity',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Text-Only 4-Opt · Porous Pipe Discharge',
    givenData: [
      'Pipe diameter $D = 10\\text{ cm} = 0.10\\text{ m}$',
      'Porous length $L = 2\\text{ m}$',
      '$V_1 = 2.0\\text{ m/s}$, $V_2 = 1.2\\text{ m/s}$'
    ],
    text: 'A circular pipe 10 cm in diameter has a 2 m length which is porous. Along the porous length, the exit velocity is known to be constant. If the velocities at the inlet and the outlet of the porous length are 2.0 m/s and 1.2 m/s respectively, what is the discharge emitted out through the walls of the porous pipe ?',
    opts: [
      '$0.0063\\text{ m}^3/\\text{s}$',
      '$0.0051\\text{ m}^3/\\text{s}$',
      '$0.0082\\text{ m}^3/\\text{s}$',
      '$0.0035\\text{ m}^3/\\text{s}$'
    ],
    ans: 0,
    hints: [
      'Apply volumetric continuity to the 2 m porous section: discharge leaving through the porous walls equals inlet discharge minus outlet discharge.',
      'Notice the question asks for total emitted discharge $\\Delta Q$ (in $\\text{m}^3/\\text{s}$), not wall exit velocity — the 2 m length is not even needed!',
      'Calculate $\\Delta Q = A(V_1 - V_2) = \\frac{\\pi(0.10)^2}{4}(2.0 - 1.2)$.'
    ],
    exp: 'By steady incompressible continuity across the porous section, the discharge emitted through the porous walls equals the reduction in axial pipe discharge: $$\\Delta Q = Q_1 - Q_2 = A(V_1 - V_2) = \\frac{\\pi (0.10)^2}{4}(2.0 - 1.2) = 0.006283\\text{ m}^3/\\text{s} \\approx \\mathbf{0.0063\\text{ m}^3/\\text{s}}$$'
  },
  {
    id: 'CE16-Q17',
    numberLabel: 'Q17',
    year: '2016 Intake · May 2017',
    unit: 'Bernoulli & Energy',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (1/2) · Tapering Inclined Pipe Velocity',
    sharedGroupId: 'ce16_q17_18',
    sharedTitle: 'Questions 17–18 · Lossless Tapering Pipe (Section A to Section B)',
    sharedContext:
      'The diameter of a pipe carrying water varies from 120 mm at Section A to 80 mm at Section B. The pressure head of flow at Section A is 3 m. The Section B is located 12 m below Section A and the pressure head at Section B is 13 m. The head loss between Section A and B can be neglected.',
    givenData: [
      '$D_A = 120\\text{ mm}$, $D_B = 80\\text{ mm}$',
      'Pressure heads: $h_A = 3\\text{ m}$, $h_B = 13\\text{ m}$',
      'Elevation: $z_A - z_B = 12\\text{ m}$ ($h_L = 0$)',
      '$g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The flow velocity at Section B is',
    opts: ['3 m/s', '5 m/s', '7 m/s', '9 m/s'],
    ans: 2,
    hints: [
      'Relate $V_A$ to $V_B$ by continuity: $V_A = V_B (D_B / D_A)^2 = V_B (80/120)^2 = \\frac{4}{9} V_B$.',
      'Apply Bernoulli\'s equation with datum at Section B ($z_B = 0$, $z_A = 12\\text{ m}$): $3 + 12 + \\frac{V_A^2}{2g} = 13 + 0 + \\frac{V_B^2}{2g}$.',
      'Solve $\\frac{V_B^2}{2g}\\left(1 - \\frac{16}{81}\\right) = 2\\text{ m}$ for $V_B$.'
    ],
    exp: 'From continuity between Sections A and B: $$V_A = V_B \\left(\\frac{D_B}{D_A}\\right)^2 = V_B \\left(\\frac{80}{120}\\right)^2 = \\frac{4}{9} V_B$$ Applying Bernoulli\'s equation between A ($z_A = 12\\text{ m}$) and B ($z_B = 0$): $$h_A + z_A + \\frac{V_A^2}{2g} = h_B + z_B + \\frac{V_B^2}{2g}$$ $$3 + 12 + \\frac{V_A^2}{2g} = 13 + 0 + \\frac{V_B^2}{2g} \\implies \\frac{V_B^2 - V_A^2}{2g} = 2\\text{ m}$$ Substituting $V_A = \\frac{4}{9}V_B$: $$V_B^2\\left(1 - \\frac{16}{81}\\right) = 4(9.81) = 39.24 \\implies V_B = \\sqrt{\\frac{39.24 \\times 81}{65}} = 6.993\\text{ m/s} \\approx \\mathbf{7\\text{ m/s}}$$'
  },
  {
    id: 'CE16-Q18',
    numberLabel: 'Q18',
    year: '2016 Intake · May 2017',
    unit: 'Bernoulli & Energy',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (2/2) · Pipe Flow Rate',
    sharedGroupId: 'ce16_q17_18',
    sharedTitle: 'Questions 17–18 · Lossless Tapering Pipe (Section A to Section B)',
    sharedContext:
      'The diameter of a pipe carrying water varies from 120 mm at Section A to 80 mm at Section B. The pressure head of flow at Section A is 3 m. The Section B is located 12 m below Section A and the pressure head at Section B is 13 m. The head loss between Section A and B can be neglected.',
    givenData: [
      '$D_B = 80\\text{ mm} = 0.08\\text{ m}$',
      '$V_B \\approx 7\\text{ m/s}$ (from Q17)'
    ],
    text: 'The flow rate in the pipe is',
    opts: [
      '$0.025\\text{ m}^3/\\text{s}$',
      '$0.035\\text{ m}^3/\\text{s}$',
      '$0.045\\text{ m}^3/\\text{s}$',
      '$0.055\\text{ m}^3/\\text{s}$'
    ],
    ans: 1,
    hints: [
      'Compute the discharge using $Q = A_B V_B$ at Section B.',
      'Convert diameter to metres: $D_B = 0.08\\text{ m}$, giving $A_B = \\frac{\\pi(0.08)^2}{4} = 5.027 \\times 10^{-3}\\text{ m}^2$.',
      'Multiply $A_B$ by $V_B = 7\\text{ m/s}$ (or exact $6.993\\text{ m/s}$).'
    ],
    exp: 'Using Section B ($D_B = 0.08\\text{ m}$, $V_B = 6.993\\text{ m/s}$ from Question 17): $$Q = A_B V_B = \\frac{\\pi (0.08)^2}{4} \\times 6.993 = 0.03515\\text{ m}^3/\\text{s} \\approx \\mathbf{0.035\\text{ m}^3/\\text{s}}$$'
  },
  {
    id: 'CE16-Q19',
    numberLabel: 'Q19',
    year: '2016 Intake · May 2017',
    unit: 'Siphon & Pipeline',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (1/2) · Siphon Flow Rate',
    sharedGroupId: 'ce16_q19_20',
    sharedTitle: 'Questions 19–20 · Siphon Pipe Connecting Two Large Tanks',
    sharedContext:
      'Water flows between two large tanks through a siphon formed by a pipe of diameter 30 mm and length 11 m. The Darcy friction factor ($f$) for the pipe can be taken as 0.006. The loss coefficients at the inlet and exit are 0.6 and 1.0, respectively. The water level difference between the two tanks is 6 m and the highest point of the siphon is located 2 m above the water level of the upper tank. The pipe length from the inlet to the highest point is 3 m.',
    givenData: [
      '$D = 30\\text{ mm} = 0.03\\text{ m}$, $L = 11\\text{ m}$',
      'Darcy $h_f = 4f\\frac{L}{D}\\frac{V^2}{2g}$, $f = 0.006$',
      '$K_{\\text{in}} = 0.6$, $K_{\\text{exit}} = 1.0$',
      '$H = 6\\text{ m}$, $z_{\\text{top}} = 2\\text{ m}$, $L_1 = 3\\text{ m}$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The flow rate in the pipe is',
    opts: ['2.378 l/s', '1.789 l/s', '3.548 l/s', '4.237 l/s'],
    ans: 0,
    hints: [
      'Apply the energy equation between the free surfaces of the two large tanks ($V \\approx 0$, $p_g = 0$ at both surfaces): $H = \\left(K_{\\text{in}} + 4f\\frac{L}{D} + K_{\\text{exit}}\\right)\\frac{V^2}{2g}$.',
      'Note the cover-sheet Darcy formula uses $4f$ (Fanning convention): $4f\\frac{L}{D} = 4(0.006)(11/0.03) = 8.80$, so total loss factor $= 0.6 + 8.80 + 1.0 = 10.40$.',
      'Find $V = \\sqrt{\\frac{2(9.81)(6)}{10.40}} = 3.364\\text{ m/s}$, then multiply by pipe area $A = \\frac{\\pi(0.03)^2}{4}$ and convert $\\text{m}^3/\\text{s}$ to $\\text{l/s}$ ($\\times 1000$).'
    ],
    exp: 'Applying the energy equation between the water surfaces of the upper and lower tanks (using the cover-page Darcy formula $h_f = 4f\\frac{L}{D}\\frac{V^2}{2g}$): $$H = \\left(K_{\\text{in}} + 4f\\frac{L}{D} + K_{\\text{exit}}\\right)\\frac{V^2}{2g}$$ $$4f\\frac{L}{D} = 4(0.006)\\frac{11}{0.030} = 8.80 \\implies K_{\\text{total}} = 0.6 + 8.80 + 1.0 = 10.40$$ Velocity head and pipe velocity: $$\\frac{V^2}{2g} = \\frac{6}{10.40} = 0.5769\\text{ m} \\implies V = \\sqrt{2(9.81)(0.5769)} = 3.3644\\text{ m/s}$$ Flow rate in the siphon pipe: $$Q = \\frac{\\pi (0.030)^2}{4} \\times 3.3644 = 0.0023782\\text{ m}^3/\\text{s} = \\mathbf{2.378\\text{ l/s}}$$'
  },
  {
    id: 'CE16-Q20',
    numberLabel: 'Q20',
    year: '2016 Intake · May 2017',
    unit: 'Siphon & Pipeline',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (2/2) · Pressure Head at Siphon Summit',
    sharedGroupId: 'ce16_q19_20',
    sharedTitle: 'Questions 19–20 · Siphon Pipe Connecting Two Large Tanks',
    sharedContext:
      'Water flows between two large tanks through a siphon formed by a pipe of diameter 30 mm and length 11 m. The Darcy friction factor ($f$) for the pipe can be taken as 0.006. The loss coefficients at the inlet and exit are 0.6 and 1.0, respectively. The water level difference between the two tanks is 6 m and the highest point of the siphon is located 2 m above the water level of the upper tank. The pipe length from the inlet to the highest point is 3 m.',
    givenData: [
      '$D = 0.03\\text{ m}$, $L_1 = 3\\text{ m}$, $z_{\\text{top}} = +2\\text{ m}$',
      '$K_{\\text{in}} = 0.6$, $f = 0.006$',
      '$\\frac{V^2}{2g} = 0.5769\\text{ m}$ (from Q19)'
    ],
    text: 'The pressure at the highest point in the pipe is',
    opts: ['-2.35 m', '-2.81 m', '-3.36 m', '-4.31 m'],
    ans: 3,
    hints: [
      'Write the energy equation (in gauge head) from the upper tank free surface ($z = 0$, $p_g = 0$, $V \\approx 0$) to the siphon summit S ($z_S = +2\\text{ m}$).',
      'Include ALL three kinetic/loss terms up to the summit: velocity head ($1$), inlet loss ($K_{\\text{in}} = 0.6$), and friction over $L_1 = 3\\text{ m}$ ($4f L_1 / D = 2.40$).',
      'Solve $\\frac{p_S}{\\rho_w g} = -\\left[2 + (1 + 0.6 + 2.40)\\frac{V^2}{2g}\\right] = -(2 + 4.0 \\times 0.5769)$.'
    ],
    exp: 'Applying the energy equation in gauge pressure head from the upper tank surface (datum $z_1 = 0$) to the highest point S ($z_S = 2\\text{ m}$, $L_1 = 3\\text{ m}$): $$0 = \\frac{p_S}{\\rho_w g} + z_S + \\left(1 + K_{\\text{in}} + 4f\\frac{L_1}{D}\\right)\\frac{V^2}{2g}$$ Computing the friction factor to the summit: $$4f\\frac{L_1}{D} = 4(0.006)\\frac{3}{0.030} = 2.40$$ Substituting $\\frac{V^2}{2g} = 0.5769\\text{ m}$ from Question 19: $$\\frac{p_S}{\\rho_w g} = -\\big[2.0 + (1 + 0.6 + 2.40)(0.5769)\\big] = -(2.0 + 2.308) = \\mathbf{-4.31\\text{ m}}$$'
  },
  {
    id: 'CE16-Q21',
    numberLabel: 'Q21',
    year: '2016 Intake · May 2017',
    unit: 'Impulse & Momentum',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 5 · Shared Group (1/2) · Force on 45° Reducing Bend',
    sharedGroupId: 'ce16_q21_22',
    sharedTitle: 'Questions 21–22 · Figure 5 · 45° Horizontal Reducing Bend',
    sharedContext:
      'A $45^\\circ$ reducing bend, with a 0.6 m diameter at the inlet and a 0.3 m diameter at the outlet, has water flowing through it at the rate of $0.45\\text{ m}^3/\\text{s}$ under a pressure of 1.45 bar at the inlet. The frictional head along the bend can be neglected.',
    diagram: 'ce16-fig5',
    diagramLabel: 'Figure 5 · 45° Horizontal Reducing Bend',
    diagramAlt:
      'Horizontal reducing pipe bend tapering from 0.6 m inlet (p1, u1, A1) in the +x direction to 0.3 m outlet (p2, u2, A2) deflected upward at angle theta = 45 degrees.',
    givenData: [
      'Bend angle $\\theta = 45^\\circ$',
      '$D_1 = 0.6\\text{ m}$, $D_2 = 0.3\\text{ m}$, $Q = 0.45\\text{ m}^3/\\text{s}$',
      '$p_1 = 1.45\\text{ bar} = 1.45 \\times 10^5\\text{ Pa}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$'
    ],
    text: 'The resultant force exerted by the water on the bend is',
    opts: ['21.8 kN', '27.8 kN', '34.4 kN', '38.7 kN'],
    ans: 2,
    hints: [
      'First compute $u_1 = Q/A_1 = 1.592\\text{ m/s}$ and $u_2 = Q/A_2 = 6.366\\text{ m/s}$, then apply Bernoulli to find outlet pressure $p_2 = p_1 + \\frac{1}{2}\\rho(u_1^2 - u_2^2) = 1.26\\text{ bar}$.',
      'Compute inlet and outlet pressure forces $F_1 = p_1 A_1 = 41.00\\text{ kN}$ and $F_2 = p_2 A_2 = 8.91\\text{ kN}$, then apply steady-flow momentum in both $x$ and $y$ directions.',
      'Combine the force components exerted by water on the bend: $F_x = 33.39\\text{ kN}$ (right) and $F_y = 8.32\\text{ kN}$ (downward) via $F_R = \\sqrt{F_x^2 + F_y^2}$.'
    ],
    exp: '<strong>1. Velocities and outlet pressure:</strong><br>• $A_1 = \\frac{\\pi(0.6)^2}{4} = 0.2827\\text{ m}^2 \\implies u_1 = \\frac{0.45}{0.2827} = 1.592\\text{ m/s}$<br>• $A_2 = \\frac{\\pi(0.3)^2}{4} = 0.07069\\text{ m}^2 \\implies u_2 = \\frac{0.45}{0.07069} = 6.366\\text{ m/s}$<br>Applying Bernoulli\'s equation horizontally (neglecting friction): $$p_2 = p_1 + \\frac{1}{2}\\rho_w(u_1^2 - u_2^2) = 1.45 \\times 10^5 + 500(1.592^2 - 6.366^2) = 1.260 \\times 10^5\\text{ Pa}$$ <strong>2. Pressure forces:</strong><br>• $F_1 = p_1 A_1 = (1.45 \\times 10^5)(0.2827) = 41.00\\text{ kN}$<br>• $F_2 = p_2 A_2 = (1.260 \\times 10^5)(0.07069) = 8.907\\text{ kN}$<br><br><strong>3. Steady-flow momentum equation</strong> (force components exerted <em>by water on bend</em>):<br>• $x$-direction: $$F_{bx} = F_1 - F_2\\cos 45^\\circ - \\rho_w Q(u_2\\cos 45^\\circ - u_1) = 41.00 - 6.30 - 0.45(4.502 - 1.592) = 33.39\\text{ kN}\\ (\\to)$$ • $y$-direction: $$F_{by} = -(F_2\\sin 45^\\circ + \\rho_w Q u_2\\sin 45^\\circ) = -(6.30 + 2.026) = -8.324\\text{ kN}\\ (\\downarrow)$$ <strong>Resultant force on the bend:</strong> $$F_R = \\sqrt{33.39^2 + (-8.324)^2} = \\mathbf{34.4\\text{ kN}}$$'
  },
  {
    id: 'CE16-Q22',
    numberLabel: 'Q22',
    year: '2016 Intake · May 2017',
    unit: 'Impulse & Momentum',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 5 · Shared Group (2/2) · Direction of Bend Force',
    sharedGroupId: 'ce16_q21_22',
    sharedTitle: 'Questions 21–22 · Figure 5 · 45° Horizontal Reducing Bend',
    sharedContext:
      'A $45^\\circ$ reducing bend, with a 0.6 m diameter at the inlet and a 0.3 m diameter at the outlet, has water flowing through it at the rate of $0.45\\text{ m}^3/\\text{s}$ under a pressure of 1.45 bar at the inlet. The frictional head along the bend can be neglected.',
    diagram: 'ce16-fig5',
    diagramLabel: 'Figure 5 · 45° Horizontal Reducing Bend',
    diagramAlt:
      'Horizontal reducing pipe bend tapering from 0.6 m inlet (p1, u1, A1) in the +x direction to 0.3 m outlet (p2, u2, A2) deflected upward at angle theta = 45 degrees.',
    givenData: [
      '$F_{bx} = 33.39\\text{ kN}$ (in $+x$)',
      '$F_{by} = -8.324\\text{ kN}$ (in $-y$)'
    ],
    text: 'The direction (angle) of the above force with the x direction is',
    opts: ['$14^\\circ$', '$20^\\circ$', '$24^\\circ$', '$28^\\circ$'],
    ans: 0,
    hints: [
      'Use the $x$ and $y$ components of the force on the bend found in Question 21.',
      'The acute angle $\\alpha$ with the $x$-axis satisfies $\\tan\\alpha = \\frac{|F_{by}|}{F_{bx}}$.',
      'Compute $\\arctan(8.324 / 33.39) = \\arctan(0.2493)$.'
    ],
    exp: 'From Question 21, the force exerted by water on the bend has components $F_{bx} = 33.39\\text{ kN}$ (in $+x$) and $F_{by} = -8.324\\text{ kN}$ (in $-y$).<br><br>Angle with the $x$-direction: $$\\alpha = \\arctan\\left(\\frac{|F_{by}|}{F_{bx}}\\right) = \\arctan\\left(\\frac{8.324}{33.39}\\right) = \\mathbf{14^\\circ}$$ (acting $14^\\circ$ clockwise below the $+x$ axis).'
  },
  {
    id: 'CE16-Q23',
    numberLabel: 'Q23',
    year: '2016 Intake · May 2017',
    unit: 'Vortex Flow',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (1/3) · Forced Vortex Axial Depth',
    sharedGroupId: 'ce16_q23_25',
    sharedTitle: 'Questions 23–25 · Rotating Open Cylinder Filled with Water',
    sharedContext:
      'An open circular cylinder 1.0 m in diameter and 2.0 m in height is completely filled with water and rotated about its central vertical axis at an angular velocity of 45 rpm. The profile of the free surface is given by $Z = \\frac{\\omega^2 r^2}{2g} + Z_0$ (the symbols represent their usual notation and assume that the volume of the paraboloid of revolution equals half the volume of the circumscribed cylinder).',
    givenData: [
      'Cylinder: $D = 1.0\\text{ m}$ ($R = 0.5\\text{ m}$), $H = 2.0\\text{ m}$ (completely full)',
      'Angular speed $N = 45\\text{ rpm}$',
      'Free surface: $Z = \\frac{\\omega^2 r^2}{2g} + Z_0$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The minimum depth of water at the axis is',
    opts: ['1.358 m', '1.717 m', '1.834 m', '1.916 m'],
    ans: 1,
    hints: [
      'Convert angular speed from rpm to rad/s: $\\omega = \\frac{2\\pi N}{60} = \\frac{2\\pi(45)}{60} = \\frac{3\\pi}{2} \\approx 4.712\\text{ rad/s}$.',
      'Because the cylinder is completely filled initially, water spills over the top rim so the water surface at the outer wall ($r = R = 0.5\\text{ m}$) stays at $Z = 2.0\\text{ m}$.',
      'Substitute $Z = 2.0\\text{ m}$ and $r = 0.5\\text{ m}$ into $Z = \\frac{\\omega^2 r^2}{2g} + Z_0$ and solve for $Z_0$.'
    ],
    exp: 'Converting the angular velocity to $\\text{rad/s}$: $$\\omega = \\frac{2\\pi (45)}{60} = \\frac{3\\pi}{2} = 4.7124\\text{ rad/s}$$ Since the open cylinder starts completely filled ($H = 2.0\\text{ m}$), excess water spills over the rim and the free surface at the cylinder wall ($r = R = 0.5\\text{ m}$) remains at $Z = 2.0\\text{ m}$: $$2.0 = \\frac{\\omega^2 R^2}{2g} + Z_0 = \\frac{(4.7124)^2 (0.5)^2}{2(9.81)} + Z_0 = 0.2830 + Z_0$$ $$Z_0 = 2.0 - 0.2830 = \\mathbf{1.717\\text{ m}}$$'
  },
  {
    id: 'CE16-Q24',
    numberLabel: 'Q24',
    year: '2016 Intake · May 2017',
    unit: 'Vortex Flow',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (2/3) · Volume of Water Spilled',
    sharedGroupId: 'ce16_q23_25',
    sharedTitle: 'Questions 23–25 · Rotating Open Cylinder Filled with Water',
    sharedContext:
      'An open circular cylinder 1.0 m in diameter and 2.0 m in height is completely filled with water and rotated about its central vertical axis at an angular velocity of 45 rpm. The profile of the free surface is given by $Z = \\frac{\\omega^2 r^2}{2g} + Z_0$ (the symbols represent their usual notation and assume that the volume of the paraboloid of revolution equals half the volume of the circumscribed cylinder).',
    givenData: [
      'Diameter $D = 1.0\\text{ m}$ ($R = 0.5\\text{ m}$), $H = 2.0\\text{ m}$',
      'Paraboloid depth $h_p = H - Z_0 = 0.283\\text{ m}$ (from Q23)'
    ],
    text: 'The amount of water spilled from the tank is',
    opts: [
      '$0.111\\text{ m}^3$',
      '$0.154\\text{ m}^3$',
      '$0.162\\text{ m}^3$',
      '$0.178\\text{ m}^3$'
    ],
    ans: 0,
    hints: [
      'Because the cylinder was completely full before rotation, the volume of water spilled equals the volume of the air-filled paraboloid cavity formed inside the top of the tank.',
      'Use the given rule: volume of a paraboloid of revolution equals half the volume of its circumscribed cylinder, $V = \\frac{1}{2}\\left(\\frac{\\pi D^2}{4}\\right)h_p$.',
      'Substitute $D = 1.0\\text{ m}$ and $h_p = 2.0 - 1.717 = 0.283\\text{ m}$.'
    ],
    exp: 'Because the cylinder began completely full, the spilled water volume equals the empty paraboloid of height $h_p = H - Z_0 = 2.0 - 1.717 = 0.2830\\text{ m}$: $$V_{\\text{spilled}} = \\frac{1}{2} \\left(\\frac{\\pi D^2}{4}\\right) h_p = \\frac{1}{2} \\times \\frac{\\pi (1.0)^2}{4} \\times 0.2830 = \\mathbf{0.111\\text{ m}^3}$$'
  },
  {
    id: 'CE16-Q25',
    numberLabel: 'Q25',
    year: '2016 Intake · May 2017',
    unit: 'Vortex Flow',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (3/3) · Speed for Zero Axial Depth',
    sharedGroupId: 'ce16_q23_25',
    sharedTitle: 'Questions 23–25 · Rotating Open Cylinder Filled with Water',
    sharedContext:
      'An open circular cylinder 1.0 m in diameter and 2.0 m in height is completely filled with water and rotated about its central vertical axis at an angular velocity of 45 rpm. The profile of the free surface is given by $Z = \\frac{\\omega^2 r^2}{2g} + Z_0$ (the symbols represent their usual notation and assume that the volume of the paraboloid of revolution equals half the volume of the circumscribed cylinder).',
    givenData: [
      'Radius $R = 0.5\\text{ m}$, height $H = 2.0\\text{ m}$',
      'Target axial depth $Z_0 = 0\\text{ m}$',
      '$g = 9.81\\text{ m/s}^2$'
    ],
    text: 'If the speed is increased, the speed of rotation at which the central axial depth becomes zero is',
    opts: ['110 rpm', '120 rpm', '130 rpm', '140 rpm'],
    ans: 1,
    hints: [
      'When the central axial depth just touches the bottom of the tank, $Z_0 = 0$ while the rim stays at $Z = H = 2.0\\text{ m}$ at $r = R = 0.5\\text{ m}$.',
      'Solve $2.0 = \\frac{\\omega^2 (0.5)^2}{2(9.81)}$ to obtain $\\omega = 12.53\\text{ rad/s}$.',
      'Convert angular velocity back to rpm: $N = \\frac{60\\,\\omega}{2\\pi}$.'
    ],
    exp: 'Setting $Z_0 = 0$ while the free surface touches the top rim ($Z = 2.0\\text{ m}$ at $r = 0.5\\text{ m}$): $$2.0 = \\frac{\\omega^2 (0.5)^2}{2(9.81)} \\implies \\omega = \\sqrt{\\frac{4 \\times 9.81}{0.25}} = \\sqrt{156.96} = 12.528\\text{ rad/s}$$ Converting to revolutions per minute: $$N = \\frac{60\\,\\omega}{2\\pi} = \\frac{60 \\times 12.528}{2\\pi} = 119.64\\text{ rpm} \\approx \\mathbf{120\\text{ rpm}}$$'
  }
];
