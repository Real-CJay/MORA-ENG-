import type { PlaygroundQuestion } from '../types';

export const CE1023_2016_QUESTIONS: PlaygroundQuestion[] = [
  {
    id: 'CE15-Q1',
    numberLabel: 'Q1',
    year: '2015 Intake · June 2016',
    unit: 'Hydrostatic Thrust',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Text-Only 5-Opt · Hydrostatic Forces',
    text: 'Underline the incorrect statement:',
    opts: [
      'The horizontal component of the hydrostatic force on any surface is equal to the normal force on the vertical projection of the surface',
      'The horizontal component of the hydrostatic force acts through the center of pressure of the vertical projection',
      'The vertical component of the hydrostatic force on any surface is equal to the weight of the volume of liquid above the surface',
      'The vertical component of the hydrostatic force passes through the center of pressure of the volume',
      'The center of pressure of a submerged plane surface is at a greater depth than the centroid'
    ],
    ans: 3,
    hints: [
      'Recall the line of action of both the horizontal component ($F_H$) and the vertical component ($F_V$) of hydrostatic thrust on a curved surface.',
      '$F_H$ acts through the center of pressure of the vertical projection, whereas $F_V$ equals the weight of the fluid volume vertically above the surface.',
      'Gravity acts through the center of gravity (centroid) of a homogeneous fluid volume — not through a "center of pressure of the volume".'
    ],
    exp: 'Let us verify each statement:<br>• <strong>(a) True:</strong> $F_H$ equals the hydrostatic force on the vertical projection of the submerged surface.<br>• <strong>(b) True:</strong> $F_H$ acts horizontally through the center of pressure of that vertical projection.<br>• <strong>(c) True:</strong> $F_V$ equals the weight of the real (or imaginary) volume of liquid extending vertically from the surface to the free surface.<br>• <strong>(d) Incorrect:</strong> Because $F_V$ is the weight of that fluid column, its line of action passes through the <strong>centroid (center of gravity)</strong> of the volume — not the "center of pressure of the volume".<br>• <strong>(e) True:</strong> For any submerged plane surface (other than horizontal), $y_p = \\bar{y} + \\frac{I_G}{A\\bar{y}} > \\bar{y}$, so the center of pressure lies deeper than the centroid.'
  },
  {
    id: 'CE15-Q2',
    numberLabel: 'Q2',
    year: '2015 Intake · June 2016',
    unit: 'Hydrostatic Thrust',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Text-Only 4-Opt · Center of Pressure Comparison',
    givenData: [
      'Square gate: $1\\text{ m} \\times 1\\text{ m}$ (vertical)',
      'Circular gate: diameter $D$ (vertical)',
      'Same centroid depth $\\bar{h}$',
      'Same offset $h_p - \\bar{h}$'
    ],
    text: 'A square gate measuring $1\\text{ m} \\times 1\\text{ m}$ is immersed vertically in water. A circular gate is also immersed similarly, the centroids of both gates being at the same depth. Given that in both cases the distances between the center of pressure and the centroid are equal, the diameter of the circular gate is:',
    opts: ['1 m', '0.85 m', '1.5 m', '1.15 m'],
    ans: 3,
    hints: [
      'For a vertically immersed plane surface, the distance between the center of pressure and the centroid is $h_p - \\bar{h} = \\frac{I_G}{A\\bar{h}}$.',
      'Since both gates share the same centroid depth $\\bar{h}$, equal $(h_p - \\bar{h})$ requires equal $I_G / A$ (squared radius of gyration $k_G^2$).',
      'Compare $\\frac{I_G}{A} = \\frac{a^2}{12}$ for a square of side $a = 1\\text{ m}$ with $\\frac{I_G}{A} = \\frac{D^2}{16}$ for a circle of diameter $D$.'
    ],
    exp: 'For any vertical plane surface, the distance between the center of pressure and the centroid is: $$h_p - \\bar{h} = \\frac{I_G}{A\\bar{h}}$$ Since both gates have the same centroid depth $\\bar{h}$ and equal $(h_p - \\bar{h})$, their ratios $I_G / A$ must be equal:<br>• Square ($a = 1\\text{ m}$): $\\frac{I_G}{A} = \\frac{a^4/12}{a^2} = \\frac{a^2}{12} = \\frac{1}{12}\\text{ m}^2$<br>• Circle (diameter $D$): $\\frac{I_G}{A} = \\frac{\\pi D^4 / 64}{\\pi D^2 / 4} = \\frac{D^2}{16}$<br><br>Equating the two: $$\\frac{D^2}{16} = \\frac{1}{12} \\implies D = \\sqrt{\\frac{16}{12}} = \\sqrt{1.3333} = 1.1547\\text{ m} \\approx \\mathbf{1.15\\text{ m}}$$'
  },
  {
    id: 'CE15-Q3',
    numberLabel: 'Q3',
    year: '2015 Intake · June 2016',
    unit: 'Curved Surfaces',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 1 · Radial Spillway Gate',
    diagram: 'ce15-fig1',
    diagramLabel: 'Figure 1 · Radial Spillway Gate (Option 1 vs Option 2)',
    diagramAlt: 'Radial gate holding back 6 m of water (3 m above and 3 m below centerline), comparing Option 1 solid 60 degree circular arc of radius 6 m with Option 2 dashed 90 degree circular arc.',
    givenData: [
      'Water depth $H = 3 + 3 = 6\\text{ m}$',
      'Option 1: $R_1 = 6\\text{ m}$, $\\theta_1 = 60^\\circ$ ($\\pm 30^\\circ$)',
      'Option 2: $\\theta_2 = 90^\\circ$ ($\\pm 45^\\circ$), same height $6\\text{ m}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'A radial gate in the form of a circular arc of radius 6 m which regulates the flow of flood water over a spillway (Figure 1) is in need of repair. Due to certain practical reasons, a decision has to be made whether to repair the existing gate (Option 1) or to replace it by a completely new radial gate (shown by dashed lines in Figure 1) with an angle of $90^\\circ$ at the center (Option 2). The forces acting on the gate have to be calculated during the design process. Select the correct answer by comparing options (1) and (2). As the angle at the center is increased from $60^\\circ$ to $90^\\circ$:',
    opts: [
      'The horizontal component of the resultant hydrostatic thrust remains unchanged, but the vertical component increases by 36.5%',
      'The vertical component of the resultant hydrostatic thrust is 32 kN and the horizontal thrust increases',
      'The horizontal component of the resultant hydrostatic thrust remains unchanged, while the vertical component increases by approximately 60 %',
      'The vertical component of the resultant hydrostatic thrust is 50.4 kN, while the horizontal thrust decreases'
    ],
    ans: 2,
    hints: [
      'Both gates span the exact same vertical water depth $H = 6\\text{ m}$, so compare their vertical projections to determine what happens to $F_H$.',
      'Because each arc is symmetric about mid-depth, the net vertical hydrostatic force per unit width equals $\\rho_w g$ times the area of the circular segment protruding left of the vertical chord: $A_{\\text{seg}} = \\frac{1}{2}R^2(\\theta - \\sin\\theta)$.',
      'Compute $R_2 = \\frac{3}{\\sin 45^\\circ} = 3\\sqrt{2}\\text{ m}$ for Option 2, evaluate $F_{V1}$ and $F_{V2}$ per meter width, and find the percentage increase.'
    ],
    exp: '<strong>Horizontal component ($F_H$):</strong> Both Option 1 and Option 2 have the exact same vertical projection height $H = 3 + 3 = 6\\text{ m}$ from the water surface to the spillway crest: $$F_H = \\frac{1}{2}\\rho_w g H^2 = \\frac{1}{2}(1000)(9.81)(6)^2 = 176.58\\text{ kN/m}$$ Thus $F_H$ <strong>remains unchanged</strong>.<br><br><strong>Vertical component ($F_V$, per unit width):</strong> On the upper half of the convex arc, water presses downward; on the lower half, water presses upward. The net upward vertical force equals the weight of water displaced by the circular segment between the arc and the vertical chord: $$A_{\\text{seg}} = \\frac{1}{2}R^2(\\theta - \\sin\\theta)$$ • <strong>Option 1</strong> ($R_1 = 6\\text{ m}$, $\\theta_1 = 60^\\circ = \\frac{\\pi}{3}\\text{ rad}$): $$A_{\\text{seg},1} = \\frac{1}{2}(6)^2\\left(\\frac{\\pi}{3} - \\sin 60^\\circ\\right) = 18(1.0472 - 0.8660) = 3.261\\text{ m}^2$$ $$F_{V1} = 1000(9.81)(3.261) = 31.99\\text{ kN/m} \\approx 32.0\\text{ kN/m}$$ • <strong>Option 2</strong> ($\\theta_2 = 90^\\circ = \\frac{\\pi}{2}\\text{ rad}$, vertical chord $2 R_2 \\sin 45^\\circ = 6\\text{ m} \\implies R_2 = 3\\sqrt{2} = 4.243\\text{ m}$): $$A_{\\text{seg},2} = \\frac{1}{2}(18)\\left(\\frac{\\pi}{2} - 1\\right) = 9(0.5708) = 5.137\\text{ m}^2$$ $$F_{V2} = 1000(9.81)(5.137) = 50.40\\text{ kN/m}$$<br><strong>Percentage increase in $F_V$:</strong> $$\\frac{50.40 - 31.99}{31.99} \\times 100\\% = 57.5\\% \\approx \\mathbf{60\\%}$$ Therefore, $F_H$ remains unchanged while $F_V$ increases by approximately <strong>$60\\%$</strong>.'
  },
  {
    id: 'CE15-Q4',
    numberLabel: 'Q4',
    year: '2015 Intake · June 2016',
    unit: 'Venturimeter & Orifice',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 2 · Inclined Venturimeter & Manometer',
    diagram: 'ce15-fig2',
    diagramLabel: 'Figure 2 · Inclined Venturimeter with Differential Mercury Manometer',
    diagramAlt: 'Upward-sloping Venturimeter carrying oil from inlet section 1 to throat section 2 with pressure gauges P1 and P2 above and a differential mercury U-tube manometer showing reading h below.',
    givenData: [
      'Oil specific gravity $S_o = 0.8$',
      'Elevation rise $z_2 - z_1 = 350\\text{ mm} = 0.35\\text{ m}$',
      'Mercury reading $h = 50\\text{ cm} = 0.50\\text{ m}$ ($S_{\\text{Hg}} = 13.6$)',
      'Gauge difference $\\Delta P_{\\text{gauge}} = 90\\text{ kN/m}^2$'
    ],
    text: 'An industrial plant uses an inclined Venturimeter, shown in Figure 2, to measure the flow of oil of specific gravity 0.8 during its operations. The flow is in an upward direction and the elevation of the throat section is 350 mm above the inlet. Pressure tappings are available at the inlet (1) and at the throat (2) for pressure measurement using pressure gauges and a differential mercury manometer. At a particular discharge, the manometer reading \'h\' was 50 cm and the difference in pressure gauge readings at (1) and (2) \'$\\Delta P$\' was $90\\text{ kN/m}^2$. If the difference between $\\Delta P$ and that calculated using the differential manometer differs by more than 20 %, the pressure gauges are to be calibrated. Select the best answer.',
    opts: [
      'The actual pressure difference is $70\\text{ kN/m}^2$, the error is 25% and the pressure gauges need calibration',
      'The actual pressure difference is $6.68\\text{ kN/m}^2$, the error is 15% and no calibration of pressure gauges is required',
      'The actual pressure difference is $65.5\\text{ kN/m}^2$, the error is approximately 40% and the pressure gauges need calibration',
      'The actual pressure difference is $80\\text{ kN/m}^2$, the error is 30% and calibration of pressure gauges is required'
    ],
    ans: 2,
    hints: [
      'Write hydrostatic equilibrium across the horizontal plane through the lower mercury meniscus (left limb, connected to inlet 1).',
      'Include BOTH the differential mercury column and the $350\\text{ mm}$ elevation difference: $P_1 - P_2 = \\rho_o g (z_2 - z_1) + (\\rho_{\\text{Hg}} - \\rho_o) g h$.',
      'Compare the true $\\Delta P_{\\text{actual}} = 65.53\\text{ kN/m}^2$ with the gauge difference $90\\text{ kN/m}^2$ using $\\text{Error} = \\frac{|90 - 65.53|}{65.53} \\times 100\\%$.'
    ],
    exp: 'Let $y$ be the vertical distance from the lower mercury meniscus (left limb, connected to 1) up to section 1. Equating pressures in both limbs at the level of the lower mercury meniscus: $$P_1 + \\rho_o g y = P_2 + \\rho_o g (y + (z_2 - z_1) - h) + \\rho_{\\text{Hg}} g h$$ Canceling $\\rho_o g y$ gives the true static pressure difference: $$\\Delta P_{\\text{actual}} = P_1 - P_2 = \\rho_o g (z_2 - z_1) + (\\rho_{\\text{Hg}} - \\rho_o) g h$$ Substituting $\\rho_o = 800\\text{ kg/m}^3$, $\\rho_{\\text{Hg}} = 13600\\text{ kg/m}^3$, $z_2 - z_1 = 0.35\\text{ m}$, and $h = 0.50\\text{ m}$: $$\\Delta P_{\\text{actual}} = 800(9.81)(0.35) + (13600 - 800)(9.81)(0.50)$$ $$\\Delta P_{\\text{actual}} = 2.747 + 62.784 = 65.53\\text{ kN/m}^2 \\approx \\mathbf{65.5\\text{ kN/m}^2}$$ Percentage error of the gauge reading ($90\\text{ kN/m}^2$) relative to the actual pressure difference: $$\\text{Error} = \\frac{90 - 65.53}{65.53} \\times 100\\% = 37.3\\% \\approx \\mathbf{40\\%}$$ Since $37.3\\% > 20\\%$, the pressure gauges <strong>need calibration</strong>.'
  },
  {
    id: 'CE15-Q5',
    numberLabel: 'Q5',
    year: '2015 Intake · June 2016',
    unit: 'Pipe Flow & Friction',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Text-Only 4-Opt · SLS 147:1983 Pipe Selection',
    givenData: [
      'Required pressure head $H = 52\\text{ m}$ of water',
      'Standard: SLS 147:1983 (uPVC pipes)',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'A pipe needs to withstand a pressure head of 52 m of water at its center. For the selected diameter, all pipe types are available according to SLS 147:1983. Select the best statement.',
    opts: [
      'Type 1000 – Pressure rating is superior and is the most economical',
      'Type 600 – Pressure rating is just adequate but uneconomical',
      'Type 400 – Ideal pressure rating and is also economical',
      'Type 600 – Is the best choice considering pressure rating and economy'
    ],
    ans: 3,
    hints: [
      'Convert the required $52\\text{ m}$ water pressure head to pressure in kPa (or bar): $P = \\rho_w g H$.',
      'Under Sri Lanka Standard SLS 147:1983 for uPVC pipes, the Type number (400, 600, 1000) denotes the maximum working pressure in kPa (i.e., $4\\text{ bar} \\approx 40.8\\text{ m}$, $6\\text{ bar} \\approx 61.2\\text{ m}$, $10\\text{ bar} \\approx 102\\text{ m}$ head).',
      'Choose the lowest pressure class that safely exceeds $510\\text{ kPa}$ ($52\\text{ m}$ head) to achieve both safety and economy.'
    ],
    exp: 'Converting the required pressure head of $52\\text{ m}$ of water into pressure: $$P = \\rho_w g H = 1000 \\times 9.81 \\times 52 = 510.1\\text{ kPa} \\approx 5.10\\text{ bar}$$ Under <strong>SLS 147:1983</strong> (Sri Lanka Standard for uPVC pressure pipes), the Type designation corresponds to the maximum working pressure in kPa (roughly $10\\times$ the allowable water head in meters):<br>• <strong>Type 400:</strong> $400\\text{ kPa}$ ($4\\text{ bar} \\approx 40.8\\text{ m}$ head) — <em>inadequate</em> for $52\\text{ m}$.<br>• <strong>Type 600:</strong> $600\\text{ kPa}$ ($6\\text{ bar} \\approx 61.2\\text{ m}$ head) — <em>safely exceeds</em> $52\\text{ m}$ while avoiding unnecessary wall thickness.<br>• <strong>Type 1000:</strong> $1000\\text{ kPa}$ ($10\\text{ bar} \\approx 102\\text{ m}$ head) — over-designed and more expensive.<br><br>Therefore, <strong>Type 600</strong> is the best choice considering both pressure rating and economy.'
  },
  {
    id: 'CE15-Q6',
    numberLabel: 'Q6',
    year: '2015 Intake · June 2016',
    unit: 'Hydrostatics',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (1/2) · Accelerating Tank Slope',
    sharedGroupId: 'ce15_q6_7',
    sharedTitle: 'Questions 6–7 · Accelerating Fuel Bowser Tank',
    sharedContext:
      'An open rectangular tank 3.0 m long, 2.0 m wide and 2.5 m deep and fixed to a fuel bowser is filled with a light fuel oil of specific gravity 0.8 to a depth of 1.5 m.',
    givenData: [
      'Tank: $L = 3.0\\text{ m}$, $W = 2.0\\text{ m}$, $D = 2.5\\text{ m}$',
      'Fuel oil: $S = 0.8$, initial depth $d_0 = 1.5\\text{ m}$',
      'Uphill acceleration $a = 5.0\\text{ m/s}^2$ at $\\alpha = 30^\\circ$',
      '$g = 9.81\\text{ m/s}^2$'
    ],
    text: 'Determine the slope of the fuel oil surface when the bowser moves uphill with an acceleration of $5.0\\text{ m/s}^2$ along a road inclined at $30^\\circ$ to the horizontal.',
    opts: ['18.26°', '19.38°', '20.05°', '20.64°'],
    ans: 1,
    hints: [
      'Resolve the uphill acceleration $a = 5.0\\text{ m/s}^2$ along the $30^\\circ$ incline into horizontal ($a_x$) and upward vertical ($a_z$) components.',
      'For rigid-body linear acceleration, the free surface tilts at angle $\\theta$ to the horizontal where $\\tan\\theta = \\frac{a_x}{g + a_z}$.',
      'Substitute $a_x = 5.0\\cos 30^\\circ = 4.330\\text{ m/s}^2$ and $a_z = 5.0\\sin 30^\\circ = 2.50\\text{ m/s}^2$, then take $\\arctan$.'
    ],
    exp: 'Resolving the uphill acceleration $a = 5.0\\text{ m/s}^2$ along a $30^\\circ$ slope into horizontal and vertical components:<br>• $a_x = a\\cos 30^\\circ = 5.0 \\times 0.8660 = 4.330\\text{ m/s}^2$<br>• $a_z = +a\\sin 30^\\circ = 5.0 \\times 0.50 = 2.500\\text{ m/s}^2$ (upward)<br><br>The angle $\\theta$ of the free surface to the horizontal is given by: $$\\tan\\theta = \\frac{a_x}{g + a_z} = \\frac{4.3301}{9.81 + 2.50} = \\frac{4.3301}{12.31} = 0.35176$$ $$\\theta = \\arctan(0.35176) = \\mathbf{19.38^\\circ}$$'
  },
  {
    id: 'CE15-Q7',
    numberLabel: 'Q7',
    year: '2015 Intake · June 2016',
    unit: 'Hydrostatics',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (2/2) · Min & Max Bottom Pressures',
    sharedGroupId: 'ce15_q6_7',
    sharedTitle: 'Questions 6–7 · Accelerating Fuel Bowser Tank',
    sharedContext:
      'An open rectangular tank 3.0 m long, 2.0 m wide and 2.5 m deep and fixed to a fuel bowser is filled with a light fuel oil of specific gravity 0.8 to a depth of 1.5 m.',
    givenData: [
      'Tank: $L = 3.0\\text{ m}$, $W = 2.0\\text{ m}$, $D = 2.5\\text{ m}$',
      'Fuel oil: $\\rho_o = 800\\text{ kg/m}^3$, $d_0 = 1.5\\text{ m}$',
      '$a_z = 2.50\\text{ m/s}^2$, $\\theta = 19.38^\\circ$',
      '$g = 9.81\\text{ m/s}^2$'
    ],
    text: 'What are the minimum and maximum pressure intensities on the bottom at front and rear ends of the tank ?',
    opts: [
      '$8.34\\text{ kN/m}^2$ and $18.56\\text{ kN/m}^2$',
      '$9.55\\text{ kN/m}^2$ and $19.99\\text{ kN/m}^2$',
      '$9.86\\text{ kN/m}^2$ and $20.37\\text{ kN/m}^2$',
      '$9.92\\text{ kN/m}^2$ and $20.72\\text{ kN/m}^2$'
    ],
    ans: 1,
    hints: [
      'Find the liquid depths at the front (minimum) and rear (maximum) ends of the $3.0\\text{ m}$ horizontal tank: $d_{\\min,\\max} = d_0 \\mp \\frac{L}{2}\\tan\\theta$.',
      'Verify no spilling occurs ($d_{\\max} \\approx 2.03\\text{ m} < 2.5\\text{ m}$) and the front floor remains covered ($d_{\\min} \\approx 0.97\\text{ m} > 0$).',
      'Because there is an upward acceleration $a_z = 2.50\\text{ m/s}^2$, use effective gravity $(g + a_z)$ in $P = \\rho_o (g + a_z) d$.'
    ],
    exp: 'Since the tank is mounted horizontally with length $L = 3.0\\text{ m}$ and the free surface tilts at $\\tan\\theta = 0.3518$:<br>• Depth change from center to either end: $\\Delta h = \\frac{L}{2}\\tan\\theta = 1.5 \\times 0.3518 = 0.528\\text{ m}$<br>• Front depth (minimum): $d_{\\min} = 1.5 - 0.528 = 0.972\\text{ m} \\approx 0.97\\text{ m}$<br>• Rear depth (maximum): $d_{\\max} = 1.5 + 0.528 = 2.028\\text{ m} \\approx 2.03\\text{ m}$ ($< 2.5\\text{ m}$, so no oil spills)<br><br>Under upward acceleration $a_z = 2.50\\text{ m/s}^2$, hydrostatic pressure varies vertically as $P = \\rho_o (g + a_z) d$ with $\\rho_o = 800\\text{ kg/m}^3$ and $g + a_z = 12.31\\text{ m/s}^2$:<br>• <strong>Front (minimum):</strong> $P_{\\min} = 800(12.31)(0.9724) = 9.58\\text{ kN/m}^2$ (using rounded $d_{\\min} = 0.97\\text{ m}$ gives <strong>$9.55\\text{ kN/m}^2$</strong>)<br>• <strong>Rear (maximum):</strong> $P_{\\max} = 800(12.31)(2.0276) = 19.97\\text{ kN/m}^2$ (using rounded $d_{\\max} = 2.03\\text{ m}$ gives <strong>$19.99\\text{ kN/m}^2$</strong>)<br><br>Hence option <strong>(b) $9.55\\text{ kN/m}^2$ and $19.99\\text{ kN/m}^2$</strong>.'
  },
  {
    id: 'CE15-Q8',
    numberLabel: 'Q8',
    year: '2015 Intake · June 2016',
    unit: 'Vortex Flow',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Text-Only 4-Opt · Forced Vortex Spillage',
    givenData: [
      'Cylinder: $D = 1.0\\text{ m}$ ($R = 0.5\\text{ m}$), $H = 2.0\\text{ m}$',
      'Initially completely full of water',
      'Speed $N = 45\\text{ rpm}$',
      '$Z = \\frac{\\omega^2 r^2}{2g} + Z_0$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'An open circular cylinder of diameter 1.0 m and depth 2.0 m is completely filled with water and rotated about its vertical axis at a rotational speed of 45 rpm. Assuming that the profile of the free surface is given by $Z = \\frac{\\omega^2 r^2}{2g} + Z_0$ (with the symbols representing their usual notation), determine the depth at the axis and amount of water spilled.',
    opts: [
      '$1.717\\text{ m}$ and $0.111\\text{ m}^3$',
      '$1.834\\text{ m}$ and $0.095\\text{ m}^3$',
      '$1.856\\text{ m}$ and $0.084\\text{ m}^3$',
      '$1.912\\text{ m}$ and $0.075\\text{ m}^3$'
    ],
    ans: 0,
    hints: [
      'Convert $N = 45\\text{ rpm}$ to angular velocity: $\\omega = \\frac{2\\pi N}{60} = 4.712\\text{ rad/s}$.',
      'Because the cylinder starts completely full, water spills until the free surface touches the top rim ($Z = 2.0\\text{ m}$ at $r = R = 0.5\\text{ m}$). Solve for $Z_0 = 2.0 - \\frac{\\omega^2 R^2}{2g}$.',
      'The volume spilled equals the air-filled paraboloid cavity at the top: $V_{\\text{spilled}} = \\frac{1}{2}\\pi R^2 (2.0 - Z_0)$.'
    ],
    exp: 'Angular velocity: $$\\omega = \\frac{2\\pi N}{60} = \\frac{2\\pi(45)}{60} = 1.5\\pi = 4.7124\\text{ rad/s}$$ Since the cylinder is initially full to the brim ($H = 2.0\\text{ m}$), water spills over the rim so that at equilibrium $Z(R) = 2.0\\text{ m}$ at $R = 0.5\\text{ m}$.<br><br>Height of the paraboloid: $$h_p = \\frac{\\omega^2 R^2}{2g} = \\frac{(4.7124)^2 (0.5)^2}{2(9.81)} = \\frac{5.5517}{19.62} = 0.2830\\text{ m}$$ Depth at the central axis ($r = 0$): $$Z_0 = H - h_p = 2.0 - 0.2830 = \\mathbf{1.717\\text{ m}}$$<br>Volume of water spilled equals the volume of the empty paraboloid cavity (half the circumscribing cylinder of height $h_p$): $$V_{\\text{spilled}} = \\frac{1}{2}\\pi R^2 h_p = \\frac{1}{2}\\pi (0.5)^2 (0.2830) = \\mathbf{0.111\\text{ m}^3}$$'
  },
  {
    id: 'CE15-Q9',
    numberLabel: 'Q9',
    year: '2015 Intake · June 2016',
    unit: 'Buoyancy & Stability',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (1/3) · Submerged Depth',
    sharedGroupId: 'ce15_q9_11',
    sharedTitle: 'Questions 9–11 · Floating Solid Cylinder',
    sharedContext:
      'A uniform solid cylinder of diameter 1.6 m, length 1.3 m and weight 5 kN floats in water with its axis vertical.',
    givenData: [
      'Cylinder: $D = 1.6\\text{ m}$, $L = 1.3\\text{ m}$',
      'Weight $W = 5\\text{ kN} = 5000\\text{ N}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The submerged depth of the cylinder is:',
    opts: ['0.13 m', '0.25 m', '0.65 m', '0.8 m'],
    ans: 1,
    hints: [
      'Apply Archimedes\' principle: for a floating body, weight equals the buoyant force (weight of displaced water).',
      'Write $W = \\rho_w g A h$ where $A = \\frac{\\pi D^2}{4}$ is the circular cross-sectional area of the cylinder.',
      'Solve $h = \\frac{5000}{1000 \\times 9.81 \\times \\frac{\\pi}{4}(1.6)^2}$.'
    ],
    exp: 'Cross-sectional area of the cylinder: $$A = \\frac{\\pi D^2}{4} = \\frac{\\pi (1.6)^2}{4} = 2.0106\\text{ m}^2$$ By vertical equilibrium (Weight $=$ Buoyant force): $$W = \\rho_w g A h \\implies h = \\frac{5000}{1000 \\times 9.81 \\times 2.0106} = 0.2535\\text{ m} \\approx \\mathbf{0.25\\text{ m}}$$'
  },
  {
    id: 'CE15-Q10',
    numberLabel: 'Q10',
    year: '2015 Intake · June 2016',
    unit: 'Buoyancy & Stability',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (2/3) · Metacentric Height',
    sharedGroupId: 'ce15_q9_11',
    sharedTitle: 'Questions 9–11 · Floating Solid Cylinder',
    sharedContext:
      'A uniform solid cylinder of diameter 1.6 m, length 1.3 m and weight 5 kN floats in water with its axis vertical.',
    givenData: [
      'Cylinder: $D = 1.6\\text{ m}$, $L = 1.3\\text{ m}$, $W = 5\\text{ kN}$',
      'Submerged depth $h = 0.2535\\text{ m}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The metacentric height of the floating cylinder is:',
    opts: ['1.62 m', '0.74 m', '0.63 m', '0.11 m'],
    ans: 3,
    hints: [
      'Metacentric height is $GM = BM - BG$, where $BM = \\frac{I}{V_{\\text{sub}}}$.',
      'For a vertical circular cylinder of diameter $D$ and draft $h$, $BM = \\frac{\\pi D^4/64}{(\\pi D^2/4)h} = \\frac{D^2}{16h}$.',
      'Locate $OG = L/2 = 0.65\\text{ m}$ and $OB = h/2 = 0.127\\text{ m}$ from the bottom, find $BG = OG - OB$, and compute $GM = BM - BG$.'
    ],
    exp: 'Using the exact draft $h = 0.2535\\text{ m}$ from Question 9:<br>• Center of gravity above base: $OG = \\frac{L}{2} = \\frac{1.3}{2} = 0.650\\text{ m}$<br>• Center of buoyancy above base: $OB = \\frac{h}{2} = \\frac{0.2535}{2} = 0.1268\\text{ m}$<br>• Distance $BG = OG - OB = 0.650 - 0.1268 = 0.5232\\text{ m}$<br>• Metacentric radius: $$BM = \\frac{I}{V_{\\text{sub}}} = \\frac{\\pi D^4/64}{(\\pi D^2/4)h} = \\frac{D^2}{16 h} = \\frac{1.6^2}{16(0.2535)} = 0.6312\\text{ m}$$<br>Metacentric height: $$GM = BM - BG = 0.6312 - 0.5232 = 0.1079\\text{ m} \\approx \\mathbf{0.11\\text{ m}}$$ (Using rounded $h = 0.25\\text{ m}$ yields $BM = 0.640\\text{ m}$, $BG = 0.525\\text{ m}$, $GM = 0.115\\text{ m} \\approx 0.11\\text{ m}$.)'
  },
  {
    id: 'CE15-Q11',
    numberLabel: 'Q11',
    year: '2015 Intake · June 2016',
    unit: 'Buoyancy & Stability',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (3/3) · Top Load Stability Limit',
    sharedGroupId: 'ce15_q9_11',
    sharedTitle: 'Questions 9–11 · Floating Solid Cylinder',
    sharedContext:
      'A uniform solid cylinder of diameter 1.6 m, length 1.3 m and weight 5 kN floats in water with its axis vertical.',
    givenData: [
      'Cylinder: $D = 1.6\\text{ m}$, $L = 1.3\\text{ m}$, $W_c = 5\\text{ kN}$',
      'Added top load $W_L = 0.5\\text{ kN}$',
      'Stability limit: $OG_{\\text{comb}} \\le OM_{\\text{new}}$'
    ],
    text: 'A load of 0.5 kN is placed at the center on the top surface of the cylinder. If the cylinder is to float with its axis vertical, the maximum height to the center of gravity of the load, from the bottom of the cylinder is:',
    opts: ['3.25 m', '2.45 m', '1.35 m', '1.05 m'],
    ans: 2,
    hints: [
      'Adding the $0.5\\text{ kN}$ load increases the total weight to $5.5\\text{ kN}$, which increases the submerged depth $h_2$ and shifts both $B$ and $M$.',
      'Compute the new draft $h_2 = 0.2535 \\times \\frac{5.5}{5.0} = 0.2789\\text{ m}$, then find the new metacenter height above the bottom: $OM_2 = \\frac{h_2}{2} + \\frac{D^2}{16 h_2}$.',
      'At the stability limit ($GM_2 = 0$), the combined center of gravity equals $OM_2$: $\\frac{5.0(0.65) + 0.5\\,y_{\\max}}{5.5} = OM_2$.'
    ],
    exp: 'With the added $0.5\\text{ kN}$ load, total weight becomes $W_{\\text{tot}} = 5.0 + 0.5 = 5.5\\text{ kN}$, so the new submerged depth is: $$h_2 = h_1 \\times \\frac{5.5}{5.0} = 0.2535 \\times 1.1 = 0.2789\\text{ m}$$ New height of the metacenter above the bottom of the cylinder: $$OM_2 = OB_2 + BM_2 = \\frac{h_2}{2} + \\frac{D^2}{16 h_2} = \\frac{0.2789}{2} + \\frac{1.6^2}{16(0.2789)} = 0.1394 + 0.5738 = 0.7132\\text{ m}$$ For the cylinder to remain stable with its axis vertical, the combined center of gravity $OG_{\\text{comb}}$ must not rise above $M_2$ ($OG_{\\text{comb}} \\le OM_2$): $$\\frac{W_c(OG_c) + W_L\\,y_{\\max}}{W_c + W_L} = OM_2$$ $$\\frac{5.0(0.65) + 0.5\\,y_{\\max}}{5.5} = 0.7132 \\implies 3.25 + 0.5\\,y_{\\max} = 3.9227$$ $$y_{\\max} = \\frac{0.6727}{0.5} = 1.345\\text{ m} \\approx \\mathbf{1.35\\text{ m}}$$'
  },
  {
    id: 'CE15-Q12',
    numberLabel: 'Q12',
    year: '2015 Intake · June 2016',
    unit: 'Flow Kinematics',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Statements · Flow Definitions',
    text: 'Which of the following statement(s) is(are) correct ?\n(i) In uniform pipe flow, the flow velocity varies along the pipe\n(ii) In laminar flow, fluid particles move in disorderly manner with a high level of mixing between different layers of flow\n(iii) The viscous shear stress in a fluid flow is proportional to the pressure gradient across the flow\n(iv) The path traced by an individual fluid particle is known as a streamline',
    opts: ['iii only', 'iii and iv only', 'All the above', 'None of the above'],
    ans: 3,
    hints: [
      'Check each textbook definition carefully — look for classic swapped terms (uniform vs non-uniform, laminar vs turbulent, pathline vs streamline).',
      'Recall Newton\'s law of viscosity: $\\tau = \\mu \\frac{du}{dy}$ — what is viscous shear stress proportional to?',
      'Verify statement (iv): the trajectory traced by a single fluid particle over time is a pathline, not a streamline.'
    ],
    exp: 'Checking all four statements:<br>• <strong>(i) Incorrect:</strong> In <em>uniform</em> pipe flow, the velocity does <strong>not</strong> vary with distance along the pipe ($\\partial v/\\partial s = 0$).<br>• <strong>(ii) Incorrect:</strong> Disorderly motion with strong cross-layer mixing describes <strong>turbulent</strong> flow; in laminar flow, fluid moves in smooth, orderly layers.<br>• <strong>(iii) Incorrect:</strong> By Newton\'s law of viscosity, viscous shear stress $\\tau = \\mu \\frac{du}{dy}$ is proportional to the <strong>velocity gradient</strong> (rate of shear strain), not the pressure gradient.<br>• <strong>(iv) Incorrect:</strong> The path traced by an individual fluid particle over time is a <strong>pathline</strong>; a streamline is an instantaneous curve everywhere tangent to the velocity field.<br><br>Hence <strong>None of the above</strong> are correct.'
  },
  {
    id: 'CE15-Q13',
    numberLabel: 'Q13',
    year: '2015 Intake · June 2016',
    unit: 'Bernoulli & Energy',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (1/4) · Nozzle Exit Velocity',
    sharedGroupId: 'ce15_q13_16',
    sharedTitle: 'Questions 13–16 · Reservoir Pipe and Horizontal Nozzle',
    sharedContext:
      'Water from a large reservoir is taken through a pipe of diameter 100 mm and length 75 m and discharged horizontally at an elevation 10 m below the water surface of the reservoir, through a nozzle of diameter 50 mm fitted to the end of the pipe. The frictional head loss in the pipe can be taken as 3.5 m. The local head losses and the head loss at the nozzle can be neglected.',
    givenData: [
      'Pipe: $D_p = 100\\text{ mm}$, $L = 75\\text{ m}$, $h_f = 3.5\\text{ m}$',
      'Nozzle: $D_n = 50\\text{ mm}$, elevation drop $H = 10\\text{ m}$',
      '$h_{\\text{atm}} = 10.3\\text{ m}$ of water, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The velocity the jet of water emerging from the nozzle is:',
    opts: ['11.3 m/s', '14.0 m/s', '8.3 m/s', '26.3 m/s'],
    ans: 0,
    hints: [
      'Apply the energy equation (Bernoulli with friction loss) from the large reservoir surface to the atmospheric jet emerging from the nozzle.',
      'Set datum at the nozzle axis: at the reservoir surface $p_g = 0, v \\approx 0, z = 10\\text{ m}$; at the nozzle exit $p_g = 0, z = 0$.',
      'Solve $\\frac{v_n^2}{2g} = 10 - 3.5 = 6.5\\text{ m}$ for $v_n$.'
    ],
    exp: 'Applying the energy equation between the large reservoir surface ($z_1 = 10\\text{ m}$, $p_{1,g} = 0$, $v_1 \\approx 0$) and the atmospheric jet exiting the nozzle ($z_2 = 0$, $p_{2,g} = 0$): $$z_1 = \\frac{v_n^2}{2g} + h_f \\implies 10 = \\frac{v_n^2}{2g} + 3.5$$ $$\\frac{v_n^2}{2g} = 6.5\\text{ m} \\implies v_n = \\sqrt{2(9.81)(6.5)} = 11.293\\text{ m/s} \\approx \\mathbf{11.3\\text{ m/s}}$$'
  },
  {
    id: 'CE15-Q14',
    numberLabel: 'Q14',
    year: '2015 Intake · June 2016',
    unit: 'Continuity',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (2/4) · Pipe Velocity',
    sharedGroupId: 'ce15_q13_16',
    sharedTitle: 'Questions 13–16 · Reservoir Pipe and Horizontal Nozzle',
    sharedContext:
      'Water from a large reservoir is taken through a pipe of diameter 100 mm and length 75 m and discharged horizontally at an elevation 10 m below the water surface of the reservoir, through a nozzle of diameter 50 mm fitted to the end of the pipe. The frictional head loss in the pipe can be taken as 3.5 m. The local head losses and the head loss at the nozzle can be neglected.',
    givenData: [
      'Pipe $D_p = 100\\text{ mm}$, Nozzle $D_n = 50\\text{ mm}$',
      'Nozzle jet velocity $v_n = 11.29\\text{ m/s}$'
    ],
    text: 'The flow velocity in the pipe is:',
    opts: ['5.7 m/s', '2.8 m/s', '11.3 m/s', '0.7 m/s'],
    ans: 1,
    hints: [
      'Apply steady incompressible continuity between the pipe and the nozzle: $A_p v_p = A_n v_n$.',
      'Since circular area scales as $D^2$, $v_p = v_n \\left(\\frac{D_n}{D_p}\\right)^2 = v_n \\left(\\frac{50}{100}\\right)^2 = \\frac{v_n}{4}$.',
      'Divide $v_n = 11.29\\text{ m/s}$ by $4$.'
    ],
    exp: 'By continuity ($Q = A_p v_p = A_n v_n$) between the $100\\text{ mm}$ pipe and the $50\\text{ mm}$ nozzle: $$v_p = v_n \\left(\\frac{D_n}{D_p}\\right)^2 = 11.293 \\times \\left(\\frac{50}{100}\\right)^2 = \\frac{11.293}{4} = 2.823\\text{ m/s} \\approx \\mathbf{2.8\\text{ m/s}}$$'
  },
  {
    id: 'CE15-Q15',
    numberLabel: 'Q15',
    year: '2015 Intake · June 2016',
    unit: 'Bernoulli & Energy',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (3/4) · Absolute Pressure at Point X',
    sharedGroupId: 'ce15_q13_16',
    sharedTitle: 'Questions 13–16 · Reservoir Pipe and Horizontal Nozzle',
    sharedContext:
      'Water from a large reservoir is taken through a pipe of diameter 100 mm and length 75 m and discharged horizontally at an elevation 10 m below the water surface of the reservoir, through a nozzle of diameter 50 mm fitted to the end of the pipe. The frictional head loss in the pipe can be taken as 3.5 m. The local head losses and the head loss at the nozzle can be neglected.',
    givenData: [
      'Pipe $L = 75\\text{ m}$, total $h_f = 3.5\\text{ m}$',
      'Point X: $15\\text{ m}$ below reservoir surface, $15\\text{ m}$ from pipe end',
      '$v_p = 2.823\\text{ m/s}$, $h_{\\text{atm}} = 10.3\\text{ m}$ of water'
    ],
    text: 'A point X in the pipe is located 15 m below the water surface of the reservoir and the distance between point X and the end of the pipe is 15 m. The pressure at point X is:',
    opts: [
      '$214\\text{ kN/m}^2$',
      '$201\\text{ kN/m}^2$',
      '$181\\text{ kN/m}^2$',
      '$67\\text{ kN/m}^2$'
    ],
    ans: 0,
    hints: [
      'First determine the pipe length from the reservoir inlet to point X: $L_X = 75 - 15 = 60\\text{ m}$, so friction loss up to X is $h_{f,X} = \\frac{60}{75} \\times 3.5 = 2.8\\text{ m}$.',
      'Apply Bernoulli from the reservoir surface to point X ($z_X = -15\\text{ m}$): gauge pressure head is $h_{X,g} = 15 - \\frac{v_p^2}{2g} - h_{f,X}$.',
      'None of the choices match the gauge pressure ($\\approx 115.7\\text{ kN/m}^2$), so convert to <strong>absolute pressure</strong> by adding atmospheric pressure head ($h_{\\text{atm}}$) and select the nearest choice.'
    ],
    exp: 'Distance from the reservoir inlet to point X is $L_X = 75 - 15 = 60\\text{ m}$. Because pipe diameter and velocity are uniform, friction head loss scales linearly with length: $$h_{f,X} = \\frac{60}{75} \\times 3.5 = 2.80\\text{ m}$$ Pipe velocity head: $$\\frac{v_p^2}{2g} = \\frac{2.823^2}{2(9.81)} = 0.406\\text{ m}$$ Applying Bernoulli from the reservoir surface ($z = 0$) to point X ($z_X = -15\\text{ m}$) in gauge head: $$\\frac{p_{X,\\text{gauge}}}{\\rho_w g} = 15 - 0.406 - 2.80 = 11.794\\text{ m} \\implies p_{X,\\text{gauge}} = 115.7\\text{ kN/m}^2$$ Converting to <strong>absolute pressure</strong>:<br>• With the cover-sheet atmospheric head $h_{\\text{atm}} = 10.3\\text{ m}$: $$p_{X,\\text{abs}} = (11.794 + 10.3)(9.81) = 216.7\\text{ kN/m}^2$$ • (Using the common $10.0\\text{ m}$ approximation for $h_{\\text{atm}}$ yields $(11.794 + 10.0)(9.81) = 213.8 \\approx 214\\text{ kN/m}^2$.)<br><br>Hence the intended closest choice is <strong>(a) $214\\text{ kN/m}^2$</strong>.'
  },
  {
    id: 'CE15-Q16',
    numberLabel: 'Q16',
    year: '2015 Intake · June 2016',
    unit: 'Bernoulli & Energy',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (4/4) · Pressure Drop Across Nozzle',
    sharedGroupId: 'ce15_q13_16',
    sharedTitle: 'Questions 13–16 · Reservoir Pipe and Horizontal Nozzle',
    sharedContext:
      'Water from a large reservoir is taken through a pipe of diameter 100 mm and length 75 m and discharged horizontally at an elevation 10 m below the water surface of the reservoir, through a nozzle of diameter 50 mm fitted to the end of the pipe. The frictional head loss in the pipe can be taken as 3.5 m. The local head losses and the head loss at the nozzle can be neglected.',
    givenData: [
      'Horizontal loss-free nozzle',
      '$v_n = 11.293\\text{ m/s}$, $v_p = 2.823\\text{ m/s}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$'
    ],
    text: 'The pressure drop across the nozzle is:',
    opts: [
      '$120\\text{ kN/m}^2$',
      '$100\\text{ kN/m}^2$',
      '$80\\text{ kN/m}^2$',
      '$60\\text{ kN/m}^2$'
    ],
    ans: 3,
    hints: [
      'Apply Bernoulli between the pipe just upstream of the horizontal nozzle and the atmospheric nozzle exit, neglecting nozzle losses.',
      'Since elevation is constant, the static pressure drop converts directly into kinetic energy gain: $\\Delta p = \\frac{1}{2}\\rho_w (v_n^2 - v_p^2)$.',
      'Equivalently, $\\Delta p = \\rho_w g \\left(6.50 - 0.406\\right)$.'
    ],
    exp: 'Applying Bernoulli across the horizontal, loss-free nozzle (from pipe inlet to free jet exit): $$p_{\\text{in}} + \\frac{1}{2}\\rho_w v_p^2 = p_{\\text{out}} + \\frac{1}{2}\\rho_w v_n^2$$ $$\\Delta p = p_{\\text{in}} - p_{\\text{out}} = \\frac{1}{2}\\rho_w \\left(v_n^2 - v_p^2\\right)$$ Substituting $v_n = 11.293\\text{ m/s}$ and $v_p = 2.823\\text{ m/s}$: $$\\Delta p = \\frac{1}{2}(1000)\\left(11.293^2 - 2.823^2\\right) = 500(127.53 - 7.97) = 59.78\\text{ kN/m}^2 \\approx \\mathbf{60\\text{ kN/m}^2}$$'
  },
  {
    id: 'CE15-Q17',
    numberLabel: 'Q17',
    year: '2015 Intake · June 2016',
    unit: 'Impulse & Momentum',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (1/4) · Stationary Curved Vane',
    sharedGroupId: 'ce15_q17_20',
    sharedTitle: 'Questions 17–20 · Water Jet Striking a Curved Vane',
    sharedContext:
      'A horizontal jet of water, 10 cm in diameter and having a velocity of 25 m/s flows tangentially onto a curved vane which deflects it by $120^\\circ$. The frictional resistance is along the vane is negligible.',
    givenData: [
      'Jet diameter $D = 10\\text{ cm} = 0.10\\text{ m}$',
      'Jet velocity $V = 25\\text{ m/s}$',
      'Deflection angle $\\theta = 120^\\circ$',
      '$\\rho_w = 1000\\text{ kg/m}^3$'
    ],
    text: 'If the vane is stationary, the force exerted by the jet on the vane is:',
    opts: ['11.7 kN', '4.3 kN', '7.4 kN', '8.5 kN'],
    ans: 3,
    hints: [
      'Compute jet area $A = \\frac{\\pi (0.10)^2}{4} = 7.854 \\times 10^{-3}\\text{ m}^2$ and momentum flux $\\rho A V^2 = 4.909\\text{ kN}$.',
      'For a smooth stationary vane deflecting the jet by $\\theta = 120^\\circ$, $F_x = \\rho A V^2(1 - \\cos 120^\\circ)$ and $F_y = \\rho A V^2 \\sin 120^\\circ$.',
      'Find the resultant force magnitude $F_R = \\sqrt{F_x^2 + F_y^2} = 2\\rho A V^2 \\sin(\\theta/2)$.'
    ],
    exp: 'Jet cross-sectional area and incoming momentum flux: $$A = \\frac{\\pi(0.10)^2}{4} = 7.854 \\times 10^{-3}\\text{ m}^2$$ $$\\rho_w A V^2 = 1000(7.854 \\times 10^{-3})(25)^2 = 4.909\\text{ kN}$$ Since friction along the vane is negligible, the exit speed equals the entry speed ($V = 25\\text{ m/s}$). Force components exerted by the jet on the stationary vane ($\\theta = 120^\\circ$):<br>• $F_x = \\rho_w A V^2 (1 - \\cos 120^\\circ) = 4.909(1 + 0.5) = 7.36\\text{ kN}$<br>• $F_y = \\rho_w A V^2 \\sin 120^\\circ = 4.909(0.8660) = 4.25\\text{ kN}$<br><br>Resultant force on the vane: $$F_R = \\sqrt{F_x^2 + F_y^2} = 2\\rho_w A V^2 \\sin\\left(\\frac{120^\\circ}{2}\\right) = 2(4.909)\\sin 60^\\circ = \\mathbf{8.50\\text{ kN}}$$'
  },
  {
    id: 'CE15-Q18',
    numberLabel: 'Q18',
    year: '2015 Intake · June 2016',
    unit: 'Moving Vanes',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (2/4) · Single Moving Vane',
    sharedGroupId: 'ce15_q17_20',
    sharedTitle: 'Questions 17–20 · Water Jet Striking a Curved Vane',
    sharedContext:
      'A horizontal jet of water, 10 cm in diameter and having a velocity of 25 m/s flows tangentially onto a curved vane which deflects it by $120^\\circ$. The frictional resistance is along the vane is negligible.',
    givenData: [
      'Jet: $D = 0.10\\text{ m}$, $V = 25\\text{ m/s}$, $\\theta = 120^\\circ$',
      'Single vane velocity $u = 15\\text{ m/s}$',
      'Relative velocity $V_r = V - u = 10\\text{ m/s}$'
    ],
    text: 'If the vane moves in the direction of the jet at a velocity of 15 m/s, the force exerted by the jet on the vane is:',
    opts: ['1.4 kN', '2.7 kN', '3.1 kN', '4.6 kN'],
    ans: 0,
    hints: [
      'For a single moving vane, the relative jet velocity is $V_r = V - u = 25 - 15 = 10\\text{ m/s}$.',
      'Both the mass flow rate striking the single vane ($\\dot{m}_r = \\rho A V_r$) AND the velocity change depend on $V_r$.',
      'Therefore the resultant force scales by $(V_r / V)^2 = (10/25)^2 = 0.16$: multiply $8.50\\text{ kN}$ by $0.16$.'
    ],
    exp: 'For a single smooth vane moving at $u = 15\\text{ m/s}$ in the direction of the jet, the relative striking velocity is $V_r = V - u = 25 - 15 = 10\\text{ m/s}$, and the mass flow rate striking the vane is $\\dot{m}_r = \\rho_w A V_r$.<br><br>Resultant force exerted by the jet on the single moving vane: $$F_R = 2\\rho_w A (V - u)^2 \\sin 60^\\circ = 8.502 \\times \\left(\\frac{10}{25}\\right)^2 = 8.502 \\times 0.16 = 1.36\\text{ kN} \\approx \\mathbf{1.4\\text{ kN}}$$ (Components: $F_x = 1.18\\text{ kN}$, $F_y = 0.68\\text{ kN}$.)'
  },
  {
    id: 'CE15-Q19',
    numberLabel: 'Q19',
    year: '2015 Intake · June 2016',
    unit: 'Moving Vanes',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (3/4) · Series of Moving Vanes',
    sharedGroupId: 'ce15_q17_20',
    sharedTitle: 'Questions 17–20 · Water Jet Striking a Curved Vane',
    sharedContext:
      'A horizontal jet of water, 10 cm in diameter and having a velocity of 25 m/s flows tangentially onto a curved vane which deflects it by $120^\\circ$. The frictional resistance is along the vane is negligible.',
    givenData: [
      'Jet: $D = 0.10\\text{ m}$, $V = 25\\text{ m/s}$, $\\theta = 120^\\circ$',
      'Series of vanes moving at $u = 15\\text{ m/s}$',
      'Intercepted mass flow $\\dot{m} = \\rho_w A V$'
    ],
    text: 'If the moving vane in question (18) is one in a series of vanes mounted on a rotating wheel, the force exerted by the jet on the series of vanes is:',
    opts: ['5.1 kN', '4.4 kN', '3.4 kN', '1.7 kN'],
    ans: 2,
    hints: [
      'For a continuous series of vanes on a wheel, every drop of water issuing from the nozzle strikes a vane, so $\\dot{m} = \\rho_w A V$ (not $\\rho_w A V_r$).',
      'The relative velocity change across each smooth vane still uses $V_r = V - u = 10\\text{ m/s}$.',
      'Compute $F_R = 2\\rho_w A V (V - u)\\sin 60^\\circ = 8.502 \\times \\frac{10}{25}$.'
    ],
    exp: 'For a series of smooth vanes mounted around a rotating wheel, the <strong>entire</strong> jet mass flow rate $\\dot{m} = \\rho_w A V$ is continuously intercepted, while the velocity deflected relative to each vane has magnitude $V_r = V - u = 25 - 15 = 10\\text{ m/s}$:<br>• $F_x = \\rho_w A V (V - u)(1 - \\cos 120^\\circ) = 2.95\\text{ kN}$<br>• $F_y = \\rho_w A V (V - u)\\sin 120^\\circ = 1.70\\text{ kN}$<br><br>Resultant force on the series of vanes: $$F_R = \\sqrt{F_x^2 + F_y^2} = 2\\rho_w A V (V - u)\\sin 60^\\circ = 8.502 \\times \\frac{10}{25} = \\mathbf{3.40\\text{ kN}}$$'
  },
  {
    id: 'CE15-Q20',
    numberLabel: 'Q20',
    year: '2015 Intake · June 2016',
    unit: 'Impulse & Momentum',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (4/4) · Jet Kinetic Power',
    sharedGroupId: 'ce15_q17_20',
    sharedTitle: 'Questions 17–20 · Water Jet Striking a Curved Vane',
    sharedContext:
      'A horizontal jet of water, 10 cm in diameter and having a velocity of 25 m/s flows tangentially onto a curved vane which deflects it by $120^\\circ$. The frictional resistance is along the vane is negligible.',
    givenData: [
      'Jet diameter $D = 0.10\\text{ m}$ ($A = 7.854 \\times 10^{-3}\\text{ m}^2$)',
      'Jet velocity $V = 25\\text{ m/s}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$'
    ],
    text: 'The power of the jet of water is:',
    opts: ['1.5 kW', '19.6 kW', '37.8 kW', '61.4 kW'],
    ans: 3,
    hints: [
      'The power of a free water jet is its kinetic energy flux: $P_{\\text{jet}} = \\frac{1}{2}\\dot{m} V^2$.',
      'Since $\\dot{m} = \\rho_w A V$, write $P_{\\text{jet}} = \\frac{1}{2}\\rho_w A V^3$.',
      'Substitute $\\rho_w = 1000\\text{ kg/m}^3$, $A = 7.854 \\times 10^{-3}\\text{ m}^2$, and $V = 25\\text{ m/s}$.'
    ],
    exp: 'The kinetic power carried by the free water jet is: $$P_{\\text{jet}} = \\frac{1}{2}\\dot{m}V^2 = \\frac{1}{2}\\rho_w A V^3$$ Substituting $\\rho_w = 1000\\text{ kg/m}^3$, $A = \\frac{\\pi(0.10)^2}{4} = 7.854 \\times 10^{-3}\\text{ m}^2$, and $V = 25\\text{ m/s}$: $$P_{\\text{jet}} = \\frac{1}{2}(1000)(7.854 \\times 10^{-3})(25)^3 = 61{,}359\\text{ W} \\approx \\mathbf{61.4\\text{ kW}}$$'
  },
  {
    id: 'CE15-Q21',
    numberLabel: 'Q21',
    year: '2015 Intake · June 2016',
    unit: 'Centrifugal Pumps',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 3 · Shared Group (1/4) · Operating Flow Rate',
    sharedGroupId: 'ce15_q21_24',
    sharedTitle: 'Questions 21–24 · Figure 3 · Centrifugal Pump & Pipeline System',
    sharedContext:
      'A centrifugal pump having the characteristics shown in Figure 3 is used to pump water between two reservoirs with a water level difference of 25 m. The pipe connecting the reservoirs, in which the pump is installed, is 300 mm in diameter and 5000 m in length. A constant Darcy Friction Factor $\\lambda$ of 0.028 may be assumed for the flow in the pipe and the local head losses can be neglected.',
    diagram: 'ce15-fig3',
    diagramLabel: 'Figure 3 · Pump Characteristic Curves',
    diagramAlt: 'Dual-axis pump characteristic chart plotting Head (m) from 110 m at 0 m3/s to 63 m at 0.20 m3/s, and Efficiency (%) peaking near 83% at 0.12 m3/s and ending at 58% at 0.20 m3/s.',
    givenData: [
      'Static head $H_s = 25\\text{ m}$',
      'Pipe: $D = 300\\text{ mm} = 0.3\\text{ m}$, $L = 5000\\text{ m}$, $\\lambda = 0.028$',
      'Darcy: $h_f = \\lambda \\frac{L}{D} \\frac{v^2}{2g}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The flow rate in the pipe is:',
    opts: [
      '$0.008\\text{ m}^3/\\text{s}$',
      '$0.04\\text{ m}^3/\\text{s}$',
      '$0.12\\text{ m}^3/\\text{s}$',
      '$0.18\\text{ m}^3/\\text{s}$'
    ],
    ans: 2,
    hints: [
      'Write the system head curve $H_{\\text{sys}}(Q) = H_s + h_f$ in terms of discharge $Q$ using $v = Q/A$ and $A = \\frac{\\pi D^2}{4} = 0.07069\\text{ m}^2$.',
      'Evaluate the resistance coefficient $K = \\frac{\\lambda L}{2 g D A^2} \\approx 4760\\text{ s}^2/\\text{m}^5$, giving $H_{\\text{sys}} = 25 + 4760\\,Q^2$.',
      'Test the choices against the pump Head curve in Figure 3: at $Q = 0.12\\text{ m}^3/\\text{s}$, $H_{\\text{sys}} = 93.6\\text{ m}$, matching the pump curve.'
    ],
    exp: 'Pipe cross-sectional area: $A = \\frac{\\pi(0.3)^2}{4} = 0.07069\\text{ m}^2$.<br>Expressing the Darcy frictional loss in terms of flow rate $Q$: $$h_f = \\lambda\\frac{L}{D}\\frac{Q^2}{2gA^2} = \\frac{0.028 \\times 5000}{0.3 \\times 2(9.81)(0.07069)^2}\\,Q^2 = 4760.4\\,Q^2$$ System head curve: $$H_{\\text{sys}}(Q) = 25 + 4760.4\\,Q^2$$ Checking against the pump Head curve in Figure 3:<br>• At $Q = 0.04\\text{ m}^3/\\text{s}$: $H_{\\text{sys}} = 32.6\\text{ m} \\ll H_p \\approx 110\\text{ m}$<br>• At $Q = 0.12\\text{ m}^3/\\text{s}$: $H_{\\text{sys}} = 25 + 4760.4(0.12)^2 = 93.55\\text{ m}$, matching $H_p \\approx 93.6\\text{ m}$ directly on the Head curve!<br>• At $Q = 0.18\\text{ m}^3/\\text{s}$: $H_{\\text{sys}} = 179.2\\text{ m} \\gg H_p \\approx 72\\text{ m}$<br><br>Therefore, the operating flow rate is <strong>$0.12\\text{ m}^3/\\text{s}$</strong>.'
  },
  {
    id: 'CE15-Q22',
    numberLabel: 'Q22',
    year: '2015 Intake · June 2016',
    unit: 'Centrifugal Pumps',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 3 · Shared Group (2/4) · Pump Power Consumption',
    sharedGroupId: 'ce15_q21_24',
    sharedTitle: 'Questions 21–24 · Figure 3 · Centrifugal Pump & Pipeline System',
    sharedContext:
      'A centrifugal pump having the characteristics shown in Figure 3 is used to pump water between two reservoirs with a water level difference of 25 m. The pipe connecting the reservoirs, in which the pump is installed, is 300 mm in diameter and 5000 m in length. A constant Darcy Friction Factor $\\lambda$ of 0.028 may be assumed for the flow in the pipe and the local head losses can be neglected.',
    diagram: 'ce15-fig3',
    diagramLabel: 'Figure 3 · Pump Characteristic Curves',
    diagramAlt: 'Dual-axis pump characteristic chart plotting Head (m) from 110 m at 0 m3/s to 63 m at 0.20 m3/s, and Efficiency (%) peaking near 83% at 0.12 m3/s and ending at 58% at 0.20 m3/s.',
    givenData: [
      'Operating point: $Q = 0.12\\text{ m}^3/\\text{s}$, $H = 93.6\\text{ m}$',
      'Read $\\eta$ at $Q = 0.12\\text{ m}^3/\\text{s}$ from Figure 3',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The power consumed by the pump is:',
    opts: ['221 kW', '177 kW', '133 kW', '98 kW'],
    ans: 2,
    hints: [
      'Use the operating point from Question 21: $Q = 0.12\\text{ m}^3/\\text{s}$ and $H = 93.55\\text{ m}$.',
      'From the right axis of Figure 3 at $Q = 0.12\\text{ m}^3/\\text{s}$, the pump efficiency is at its peak: $\\eta \\approx 83\\%$.',
      'Compute shaft power consumed using $P = \\frac{\\rho_w g Q H}{\\eta}$ (dividing by $\\eta$).'
    ],
    exp: 'At the operating point from Question 21, $Q = 0.12\\text{ m}^3/\\text{s}$ and $H = 93.55\\text{ m}$. Reading the efficiency curve on the right axis of Figure 3 at $Q = 0.12\\text{ m}^3/\\text{s}$ gives $\\eta \\approx 82.8\\%$–$83\\%$.<br><br>Power consumed by the pump: $$P = \\frac{\\rho_w g Q H}{\\eta} = \\frac{1000 \\times 9.81 \\times 0.12 \\times 93.55}{0.83} = 132.7\\text{ kW} \\approx \\mathbf{133\\text{ kW}}$$'
  },
  {
    id: 'CE15-Q23',
    numberLabel: 'Q23',
    year: '2015 Intake · June 2016',
    unit: 'Centrifugal Pumps',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 3 · Shared Group (3/4) · Specific Pumping Energy',
    sharedGroupId: 'ce15_q21_24',
    sharedTitle: 'Questions 21–24 · Figure 3 · Centrifugal Pump & Pipeline System',
    sharedContext:
      'A centrifugal pump having the characteristics shown in Figure 3 is used to pump water between two reservoirs with a water level difference of 25 m. The pipe connecting the reservoirs, in which the pump is installed, is 300 mm in diameter and 5000 m in length. A constant Darcy Friction Factor $\\lambda$ of 0.028 may be assumed for the flow in the pipe and the local head losses can be neglected.',
    diagram: 'ce15-fig3',
    diagramLabel: 'Figure 3 · Pump Characteristic Curves',
    diagramAlt: 'Dual-axis pump characteristic chart plotting Head (m) from 110 m at 0 m3/s to 63 m at 0.20 m3/s, and Efficiency (%) peaking near 83% at 0.12 m3/s and ending at 58% at 0.20 m3/s.',
    givenData: [
      'Power consumed $P = 133\\text{ kW} = 133 \\times 10^3\\text{ J/s}$',
      'Flow rate $Q = 0.12\\text{ m}^3/\\text{s}$'
    ],
    text: 'The energy used per unit volume of water pumped is:',
    opts: [
      '$1110 \\times 10^3\\text{ J/m}^3$',
      '$554 \\times 10^3\\text{ J/m}^3$',
      '$135 \\times 10^3\\text{ J/m}^3$',
      '$98 \\times 10^3\\text{ J/m}^3$'
    ],
    ans: 0,
    hints: [
      'Power $P$ is energy used per second ($\\text{J/s}$), and flow rate $Q$ is volume pumped per second ($\\text{m}^3/\\text{s}$).',
      'Divide $P$ by $Q$ to obtain energy per unit volume: $\\frac{E}{V} = \\frac{P}{Q} = \\frac{\\rho_w g H}{\\eta}$.',
      'Evaluate $\\frac{133 \\times 10^3\\text{ J/s}}{0.12\\text{ m}^3/\\text{s}}$.'
    ],
    exp: 'Energy consumed per unit volume of water pumped equals the ratio of input power to volumetric flow rate: $$\\frac{E}{V} = \\frac{P}{Q} = \\frac{\\rho_w g H}{\\eta}$$ Using $P = 133 \\times 10^3\\text{ J/s}$ and $Q = 0.12\\text{ m}^3/\\text{s}$: $$\\frac{E}{V} = \\frac{133 \\times 10^3}{0.12} = 1108.3 \\times 10^3\\text{ J/m}^3 \\approx \\mathbf{1110 \\times 10^3\\text{ J/m}^3}$$'
  },
  {
    id: 'CE15-Q24',
    numberLabel: 'Q24',
    year: '2015 Intake · June 2016',
    unit: 'Centrifugal Pumps',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 3 · Shared Group (4/4) · Two Pumps in Series',
    sharedGroupId: 'ce15_q21_24',
    sharedTitle: 'Questions 21–24 · Figure 3 · Centrifugal Pump & Pipeline System',
    sharedContext:
      'A centrifugal pump having the characteristics shown in Figure 3 is used to pump water between two reservoirs with a water level difference of 25 m. The pipe connecting the reservoirs, in which the pump is installed, is 300 mm in diameter and 5000 m in length. A constant Darcy Friction Factor $\\lambda$ of 0.028 may be assumed for the flow in the pipe and the local head losses can be neglected.',
    diagram: 'ce15-fig3',
    diagramLabel: 'Figure 3 · Pump Characteristic Curves',
    diagramAlt: 'Dual-axis pump characteristic chart plotting Head (m) from 110 m at 0 m3/s to 63 m at 0.20 m3/s, and Efficiency (%) peaking near 83% at 0.12 m3/s and ending at 58% at 0.20 m3/s.',
    givenData: [
      'Two identical pumps in series: $H_{\\text{series}}(Q) = 2 H_p(Q)$',
      'System curve: $H_{\\text{sys}}(Q) = 25 + 4760.4\\,Q^2$'
    ],
    text: 'If two identical pumps with the above characteristics are connected in series, the flow rate in the pipe is:',
    opts: [
      '$0.06\\text{ m}^3/\\text{s}$',
      '$0.08\\text{ m}^3/\\text{s}$',
      '$0.10\\text{ m}^3/\\text{s}$',
      '$0.17\\text{ m}^3/\\text{s}$'
    ],
    ans: 3,
    hints: [
      'For two identical pumps connected in series, the flow rate $Q$ is the same through both pumps while their heads ADD: $H_{\\text{series}}(Q) = 2 H_p(Q)$.',
      'Equate $2 H_p(Q) = H_{\\text{sys}}(Q)$, or equivalently intersect $H_p(Q) = \\frac{1}{2}H_{\\text{sys}}(Q) = 12.5 + 2380.2\\,Q^2$ with the single-pump Head curve.',
      'Since adding a second pump in series must INCREASE discharge above the single-pump flow of $0.12\\text{ m}^3/\\text{s}$, verify the intersection near $Q \\approx 0.17\\text{ m}^3/\\text{s}$.'
    ],
    exp: 'For two identical pumps in series, the combined head at any flow rate $Q$ is $H_{\\text{series}}(Q) = 2 H_p(Q)$. Setting combined head equal to the system head curve: $$2 H_p(Q) = 25 + 4760.4\\,Q^2 \\implies H_p(Q) = 12.5 + 2380.2\\,Q^2$$ Checking values against the single-pump Head curve in Figure 3:<br>• At $Q = 0.16\\text{ m}^3/\\text{s}$: $\\frac{1}{2}H_{\\text{sys}} = 73.4\\text{ m} < H_p \\approx 80\\text{ m}$ ($2H_p = 160\\text{ m} > H_{\\text{sys}} = 146.9\\text{ m}$)<br>• At $Q = 0.166\\text{ m}^3/\\text{s}$: $\\frac{1}{2}H_{\\text{sys}} = 78.1\\text{ m} \\approx H_p \\approx 77.7\\text{ m}$ ($2H_p \\approx 155.5\\text{ m} \\approx H_{\\text{sys}} = 156.2\\text{ m}$)<br><br>Rounding to two decimal places (and noting that adding a second pump in series must deliver strictly more than the single-pump rate of $0.12\\text{ m}^3/\\text{s}$) gives <strong>$0.17\\text{ m}^3/\\text{s}$</strong>.'
  },
  {
    id: 'CE15-Q25',
    numberLabel: 'Q25',
    year: '2015 Intake · June 2016',
    unit: 'Turbines',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Statements · Pumps & Turbines',
    text: 'Identify the correct statement(s).\n(i) An impulse turbine could be considered as a centrifugal pump working in the reverse direction.\n(ii) A reaction turbine consists of a wheel, on which a series of buckets are mounted to deflect the incoming jet of water.\n(iii) In a pump, energy transfer takes place from the operating parts of the pump to the fluid.\n(iv) In pumps, the rotating element through which the energy transfer takes place is known as the impeller.',
    opts: ['iii only', 'iii and iv only', 'All the above', 'None of the above'],
    ans: 1,
    hints: [
      'Compare how a centrifugal pump operates (full, pressurized casing with radial/mixed flow) against a reaction turbine vs an impulse (Pelton) turbine.',
      'Statements (i) and (ii) have "impulse turbine" and "reaction turbine" swapped!',
      'Verify statements (iii) and (iv): pumps transfer mechanical energy to the fluid via a rotating impeller.'
    ],
    exp: 'Evaluating each statement:<br>• <strong>(i) Incorrect:</strong> A <strong>reaction turbine</strong> (such as a Francis turbine running full under pressure), not an impulse turbine, can be considered a centrifugal pump working in reverse.<br>• <strong>(ii) Incorrect:</strong> A wheel fitted with buckets that deflect a free high-velocity jet of water describes an <strong>impulse turbine</strong> (Pelton wheel), not a reaction turbine.<br>• <strong>(iii) Correct:</strong> A pump adds mechanical energy from its moving parts to the fluid.<br>• <strong>(iv) Correct:</strong> In rotodynamic/centrifugal pumps, the rotating element that transfers energy to the fluid is called the <strong>impeller</strong>.<br><br>Hence only <strong>(iii) and (iv)</strong> are correct.'
  }
];
