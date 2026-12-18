import type { PlaygroundQuestion } from '../types';

export const CE1023_2022_QUESTIONS: PlaygroundQuestion[] = [
  {
    id: 'CE21-Q1',
    numberLabel: 'Q1',
    year: '2021 Intake · December 2022',
    unit: 'Fluid Properties',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Statements · Fluid Properties',
    text: 'Among which of the following statement(s) is(are) correct about properties/measuring units related to fluids?\n(i) A Newtonian fluid is one which has a linear relationship between the shear stress and the velocity gradient.\n(ii) Fluid continuum is a concept in which fluid is non-homogeneous.\n(iii) Weight of liquid in a capillary tube is supported by the friction between the tube wall and liquid.\n(iv) An Ideal fluid is one which is non-viscous and incompressible.',
    opts: [
      '(i) & (iii) only',
      '(ii) & (iv) only',
      '(ii) & (iii) only',
      '(i) & (iv) only'
    ],
    ans: 3,
    hints: [
      'Check Newton’s law of viscosity ($\\tau = \\mu\\,du/dy$) and the textbook definition of an ideal fluid.',
      'Does the continuum hypothesis treat a fluid as continuous and smoothly distributed, or as non-homogeneous?',
      'In a capillary tube, the liquid column is held up by surface tension along the contact line, not wall friction.'
    ],
    exp: '<strong>(i) Correct:</strong> A Newtonian fluid obeys $\\tau = \\mu\\frac{du}{dy}$, giving a linear relationship between shear stress and velocity gradient.<br><strong>(ii) Incorrect:</strong> The continuum hypothesis treats a fluid as a continuous, smoothly distributed medium rather than discrete molecules — not as non-homogeneous.<br><strong>(iii) Incorrect:</strong> The weight of the liquid column in a capillary tube is supported by <strong>surface tension</strong> acting around the meniscus perimeter, not wall friction.<br><strong>(iv) Correct:</strong> An ideal fluid is defined as inviscid (non-viscous, $\\mu = 0$) and incompressible ($\\rho = \\text{const}$).<br><br>Therefore, only <strong>(i) &amp; (iv)</strong> are correct.'
  },
  {
    id: 'CE21-Q2',
    numberLabel: 'Q2',
    year: '2021 Intake · December 2022',
    unit: 'Hydrostatics',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Text-Only 4-Opt · Multi-Layer Tank Pressure',
    givenData: [
      'Mercury: $h_{\\text{Hg}} = 0.5\\text{ m}$, $S_{\\text{Hg}} = 13.6$',
      'Water: $h_w = 2\\text{ m}$, $\\rho_w = 1000\\text{ kg/m}^3$',
      'Oil: $h_{\\text{oil}} = 3\\text{ m}$, $S_{\\text{oil}} = 0.6$',
      '$p_{\\text{bottom}} = 196.2\\text{ kPa}$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'A closed tank contains mercury to a depth of 0.5 m, water to a depth of 2 m, oil to a depth of 3 m (specific gravity of 0.6) and an air space above all. If the gauge pressure at the bottom of the tank is 196.2 kPa, the pressure in the air space inside the tank would be;',
    opts: ['87.4 kPa', '196.2 kPa', '92.2 kPa', '125.5 kPa'],
    ans: 2,
    hints: [
      'Apply the hydrostatic pressure relation downward from the air space through oil, water, and mercury to the tank bottom.',
      'Convert all three liquid layers into an equivalent water head: $h_{\\text{eq}} = S_{\\text{oil}}h_{\\text{oil}} + h_w + S_{\\text{Hg}}h_{\\text{Hg}}$.',
      'Compute $p_{\\text{liquids}} = \\rho_w g h_{\\text{eq}} = 1000 \\times 9.81 \\times 10.6 = 103.99\\text{ kPa}$ and subtract it from $196.2\\text{ kPa}$.'
    ],
    exp: 'Applying hydrostatics from the air space down to the bottom of the tank: $$p_{\\text{bottom}} = p_{\\text{air}} + \\rho_w g\\left(S_{\\text{oil}} h_{\\text{oil}} + S_w h_w + S_{\\text{Hg}} h_{\\text{Hg}}\\right)$$ Computing the equivalent water head of the three liquid layers: $$h_{\\text{eq}} = (0.6)(3) + (1.0)(2) + (13.6)(0.5) = 1.8 + 2.0 + 6.8 = 10.6\\text{ m}$$ Pressure contributed by the liquids: $$\\Delta p_{\\text{liquids}} = 1000 \\times 9.81 \\times 10.6 = 103\\,986\\text{ Pa} = 103.99\\text{ kPa}$$ Therefore, the gauge pressure in the air space is: $$p_{\\text{air}} = 196.2 - 103.99 = 92.21\\text{ kPa} \\approx \\mathbf{92.2\\text{ kPa}}$$'
  },
  {
    id: 'CE21-Q3',
    numberLabel: 'Q3',
    year: '2021 Intake · December 2022',
    unit: 'Manometry',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 1 · Well-Type Manometer Error',
    diagram: 'ce21-fig1',
    diagramLabel: 'Figure 1 · Single-Column (Well-Type) U-Tube Manometer',
    diagramAlt: 'Asymmetric U-tube manometer with a wide left reservoir and a narrow right vertical limb, showing depression delta h below the datum in the left reservoir and rise h above the datum in the right limb.',
    givenData: [
      'Limb area ratio $A / a = 500$',
      'Measured reading: height $h$ on narrow limb'
    ],
    text: 'The cross-sectional area of one limb of a U-tube manometer (Figure 1) is made 500 times larger than the other so that the pressure difference between the two limbs can be determined by measuring $h$ height on one limb of the manometer. The percentage error involved here would be;',
    opts: ['0.2%', '0.1%', '1%', '0.5%'],
    ans: 0,
    hints: [
      'By volume conservation of the manometer liquid, the volume displaced down in the wide limb ($A\\,\\Delta h$) equals the volume rising in the narrow limb ($a\\,h$).',
      'Therefore $\\Delta h = \\frac{a}{A}h = \\frac{h}{500}$, while the true height difference between menisci is $H_{\\text{true}} = h + \\Delta h$.',
      'Compute the percentage error $\\frac{H_{\\text{true}} - h}{H_{\\text{true}}} \\times 100\\% = \\frac{\\Delta h}{h + \\Delta h} \\times 100\\% = \\frac{1}{501} \\times 100\\%$.'
    ],
    exp: 'Let the cross-sectional area of the wide reservoir be $A$ and the narrow limb be $a$, with $A / a = 500$. By conservation of manometer liquid volume: $$A\\,\\Delta h = a\\,h \\implies \\Delta h = \\frac{a}{A}h = \\frac{h}{500} = 0.002\\,h$$ The true difference in liquid levels between the two limbs is: $$H_{\\text{true}} = h + \\Delta h = h\\left(1 + \\frac{1}{500}\\right) = 1.002\\,h$$ When $\\Delta h$ is neglected and only $h$ is measured, the percentage error is: $$\\text{\\% Error} = \\frac{H_{\\text{true}} - h}{H_{\\text{true}}} \\times 100\\% = \\frac{0.002\\,h}{1.002\\,h} \\times 100\\% = 0.1996\\% \\approx \\mathbf{0.2\\%}$$'
  },
  {
    id: 'CE21-Q4',
    numberLabel: 'Q4',
    year: '2021 Intake · December 2022',
    unit: 'Buoyancy & Stability',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Text-Only 4-Opt · Floating Iceberg Fraction',
    givenData: [
      'Iceberg specific weight $\\gamma_{\\text{ice}} = 8976\\text{ N/m}^3$',
      'Sea water specific weight $\\gamma_{\\text{sw}} = 10104\\text{ N/m}^3$'
    ],
    text: 'An iceberg of specific weight $8976\\text{ N/m}^3$ extends above the surface of sea water of specific weight $10104\\text{ N/m}^3$. The percentage of the total volume of the iceberg which can be visible to an observer is;',
    opts: ['10.1%', '10.5%', '11.2%', '9.0%'],
    ans: 2,
    hints: [
      'For a freely floating body, weight equals the buoyant force: $\\gamma_{\\text{ice}} V = \\gamma_{\\text{sw}} V_{\\text{sub}}$.',
      'Find the submerged volume fraction $V_{\\text{sub}} / V = \\gamma_{\\text{ice}} / \\gamma_{\\text{sw}}$.',
      'The visible fraction above the surface is $1 - V_{\\text{sub}}/V = \\frac{10104 - 8976}{10104}$; multiply by $100\\%$.'
    ],
    exp: 'For vertical equilibrium of the floating iceberg, its weight equals the buoyant force of displaced sea water: $$\\gamma_{\\text{ice}} V = \\gamma_{\\text{sw}} V_{\\text{sub}} \\implies \\frac{V_{\\text{sub}}}{V} = \\frac{8976}{10104} = 0.8884$$ Hence, the percentage of the iceberg volume visible above the sea surface is: $$\\frac{V_{\\text{vis}}}{V} \\times 100\\% = \\left(1 - \\frac{8976}{10104}\\right) \\times 100\\% = \\frac{1128}{10104} \\times 100\\% = 11.16\\% \\approx \\mathbf{11.2\\%}$$'
  },
  {
    id: 'CE21-Q5',
    numberLabel: 'Q5',
    year: '2021 Intake · December 2022',
    unit: 'Curved Surfaces',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Text-Only 4-Opt · Oil-Filled Spherical Container',
    givenData: [
      'Sphere diameter $D = 2\\text{ m}$ ($R = 1\\text{ m}$)',
      'Oil specific gravity $S_{\\text{oil}} = 0.7$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'A spherical container with diameter of 2 m is made up of two hemispheres, one resting on the other with interface horizontal. The sphere is completely filled with oil of specific gravity 0.7, through a small hole on the top. The minimum weight of the upper hemisphere to prevent it from lifting is;',
    opts: ['7.5 kN', '7.2 kN', '6.9 kN', '6.6 kN'],
    ans: 1,
    hints: [
      'With a small vent hole at the top, gauge pressure at the crown is zero, and gauge pressure at the horizontal equator (depth $R = 1\\text{ m}$) is $p_{\\text{eq}} = \\gamma_{\\text{oil}} R$.',
      'The upward hydrostatic force on the upper hemisphere equals the weight of the imaginary oil volume between the dome and the top horizontal tangent plane: $V_{\\text{imag}} = \\pi R^3 - \\frac{2}{3}\\pi R^3 = \\frac{1}{3}\\pi R^3$.',
      'Evaluate $W_{\\min} = F_V = \\gamma_{\\text{oil}} \\left(\\frac{1}{3}\\pi R^3\\right)$ with $\\gamma_{\\text{oil}} = 0.7 \\times 1000 \\times 9.81\\text{ N/m}^3$.'
    ],
    exp: 'With the sphere filled to the top vent ($R = 1\\text{ m}$), consider vertical equilibrium of the oil inside the upper hemisphere:<br>• Upward hydrostatic force exerted by the lower oil across the horizontal equatorial circle ($h = R$): $$F_{\\text{eq}} = (\\gamma_{\\text{oil}} R)(\\pi R^2) = \\gamma_{\\text{oil}} \\pi R^3$$ • Downward weight of oil contained inside the upper hemisphere: $$W_{\\text{oil,upper}} = \\gamma_{\\text{oil}}\\left(\\frac{2}{3}\\pi R^3\\right)$$ Therefore, the net upward hydrostatic thrust exerted by the oil on the upper hemispherical shell is: $$F_V = F_{\\text{eq}} - W_{\\text{oil,upper}} = \\frac{1}{3}\\gamma_{\\text{oil}}\\pi R^3$$ Substituting $\\gamma_{\\text{oil}} = 0.7 \\times 1000 \\times 9.81 = 6867\\text{ N/m}^3$ and $R = 1\\text{ m}$: $$W_{\\min} = F_V = \\frac{1}{3}(6867)(\\pi)(1)^3 = 7191\\text{ N} = 7.19\\text{ kN} \\approx \\mathbf{7.2\\text{ kN}}$$'
  },
  {
    id: 'CE21-Q6',
    numberLabel: 'Q6',
    year: '2021 Intake · December 2022',
    unit: 'Hydrostatic Thrust',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Text-Only 4-Opt · Submerged Sliding Gate',
    givenData: [
      'Gate: $b = 3\\text{ m}$, $h = 1.5\\text{ m}$',
      'Upper edge depth $= 9\\text{ m}$',
      'Gate weight $W = 18\\text{ kN}$, friction $\\mu = 0.20$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'A sliding gate which is 3 m wide and 1.5 m high, vertically immersed in water and has a coefficient of friction of 0.20 between itself and guides. If the gate weighs 18 KN and its upper edge is at a depth of 9 m, the vertical force required to raise the gate would be;',
    opts: ['97.4 kN', '86.1 kN', '104.1 kN', '114.5 kN'],
    ans: 2,
    hints: [
      'First find the depth of the gate centroid: $\\bar{h} = 9 + \\frac{1.5}{2} = 9.75\\text{ m}$, and area $A = 3 \\times 1.5 = 4.5\\text{ m}^2$.',
      'Compute the horizontal hydrostatic normal force pressing the gate against its guides: $F_H = \\rho_w g \\bar{h} A$.',
      'The lifting force must overcome both the gate weight ($18\\text{ kN}$) and guide friction ($F_f = \\mu F_H$): $F_{\\text{lift}} = W + \\mu F_H$.'
    ],
    exp: 'Area of the rectangular gate: $A = 3 \\times 1.5 = 4.5\\text{ m}^2$.<br>Centroid depth below the free water surface: $\\bar{h} = 9 + \\frac{1.5}{2} = 9.75\\text{ m}$.<br><br>Horizontal hydrostatic thrust pressing the gate against the guides: $$F_H = \\rho_w g \\bar{h} A = (1000)(9.81)(9.75)(4.5) = 430\\,414\\text{ N} = 430.41\\text{ kN}$$ Frictional resistance opposing upward motion: $$F_f = \\mu F_H = 0.20 \\times 430.41 = 86.08\\text{ kN}$$ Total vertical force required to raise the gate: $$F_{\\text{lift}} = W + F_f = 18 + 86.08 = 104.08\\text{ kN} \\approx \\mathbf{104.1\\text{ kN}}$$'
  },
  {
    id: 'CE21-Q7',
    numberLabel: 'Q7',
    year: '2021 Intake · December 2022',
    unit: 'Hydrostatic Thrust',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 2 · Shared Group (1/2) · Top Support Beam Depth',
    sharedGroupId: 'ce21_q7_8',
    sharedTitle: 'Questions 7–8 · Figure 2 · Vertical Gate Supported by Three Horizontal Beams',
    sharedContext:
      'A vertical gate supports water on one side to a depth of 7.2 m (Figure 2). Horizontal load on the gate is taken by three beams placed parallel to the water surface. If each beam carries one-third of the total load;',
    diagram: 'ce21-fig2',
    diagramLabel: 'Figure 2 · Vertical Gate Retaining 7.2 m of Water',
    diagramAlt: 'Vertical gate retaining water to a depth of 7.2 m above a horizontal hatched floor.',
    givenData: [
      'Water depth $H = 7.2\\text{ m}$',
      '3 horizontal beams, each carrying $\\frac{1}{3}$ of total hydrostatic load'
    ],
    text: 'Location of the top beam from the water surface will be,',
    opts: ['3.15 m', '2.76 m', '2.48 m', '3.25 m'],
    ans: 1,
    hints: [
      'Divide the triangular hydrostatic pressure diagram ($0$ to $H = 7.2\\text{ m}$) into three horizontal zones of equal area, each representing $\\frac{1}{3}$ of the total load.',
      'For the top triangular zone of depth $h_1$, area scales as $h_1^2$: $\\frac{h_1^2}{H^2} = \\frac{1}{3} \\implies h_1 = \\frac{H}{\\sqrt{3}}$.',
      'Place the top beam at the center of pressure (centroid) of this top triangular pressure zone: $y_1 = \\frac{2}{3}h_1$.'
    ],
    exp: 'Hydrostatic pressure increases linearly with depth, so the hydrostatic load from the surface to depth $h$ is proportional to $h^2$. Splitting the total triangular pressure prism into three horizontal strips of equal load ($\\frac{1}{3}F$ each):<br><br>For the top strip ($0 \\le y \\le h_1$): $$\\frac{h_1^2}{H^2} = \\frac{1}{3} \\implies h_1 = \\frac{7.2}{\\sqrt{3}} = 4.157\\text{ m}$$ The resultant of this top triangular pressure strip acts at $\\frac{2}{3}$ of its depth from the free surface: $$y_1 = \\frac{2}{3} h_1 = \\frac{2}{3}(4.157) = 2.771\\text{ m}$$ Matching the closest option (obtained directly when rounding $h_1 \\approx 4.15\\text{ m}$ or $2/(3\\sqrt{3}) \\approx 0.384$), the top beam is located at <strong>2.76 m</strong> below the water surface.'
  },
  {
    id: 'CE21-Q8',
    numberLabel: 'Q8',
    year: '2021 Intake · December 2022',
    unit: 'Hydrostatic Thrust',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 2 · Shared Group (2/2) · Bottom Support Beam Depth',
    sharedGroupId: 'ce21_q7_8',
    sharedTitle: 'Questions 7–8 · Figure 2 · Vertical Gate Supported by Three Horizontal Beams',
    sharedContext:
      'A vertical gate supports water on one side to a depth of 7.2 m (Figure 2). Horizontal load on the gate is taken by three beams placed parallel to the water surface. If each beam carries one-third of the total load;',
    diagram: 'ce21-fig2',
    diagramLabel: 'Figure 2 · Vertical Gate Retaining 7.2 m of Water',
    diagramAlt: 'Vertical gate retaining water to a depth of 7.2 m above a horizontal hatched floor.',
    givenData: [
      'Water depth $H = 7.2\\text{ m}$',
      '3 horizontal beams, each carrying $\\frac{1}{3}$ of total hydrostatic load'
    ],
    text: 'Location of the bottom beam from the water surface will be,',
    opts: ['6.15 m', '5.76 m', '5.48 m', '6.57 m'],
    ans: 3,
    hints: [
      'The top two strips together carry $\\frac{2}{3}$ of the total load, so the boundary depth $h_2$ satisfies $h_2^2 / H^2 = 2/3 \\implies h_2 = H\\sqrt{2/3} \\approx 5.88\\text{ m}$.',
      'The bottom strip ($h_2$ to $H$) has a trapezoidal pressure diagram; its centroid depth is $y_3 = \\frac{2}{3}\\frac{H^3 - h_2^3}{H^2 - h_2^2}$.',
      'Alternatively check total moment equilibrium: $\\frac{1}{3}(y_1 + y_2 + y_3) = \\frac{2}{3}H = 4.80\\text{ m}$, so $y_3 = 14.40 - y_1 - y_2$.'
    ],
    exp: 'The boundary $h_2$ separating the middle and bottom equal-load strips carries $\\frac{2}{3}$ of the total pressure area above it: $$\\frac{h_2^2}{H^2} = \\frac{2}{3} \\implies h_2 = 7.2\\sqrt{\\frac{2}{3}} = 5.879\\text{ m}$$ The bottom beam lies at the centroid (center of pressure) of the trapezoidal pressure diagram between $h_2 = 5.879\\text{ m}$ and $H = 7.2\\text{ m}$: $$y_3 = \\frac{\\int_{h_2}^{H} y^2\\,dy}{\\int_{h_2}^{H} y\\,dy} = \\frac{2}{3}\\frac{H^3 - h_2^3}{H^2 - h_2^2} = \\frac{2}{3}\\frac{7.2^3 - 5.879^3}{7.2^2 - 5.879^2} = 6.562\\text{ m}$$ <em>(Equivalently, by overall moment balance $y_1 + y_2 + y_3 = 2H = 14.40\\text{ m}$, using rounded $y_1 = 2.76\\text{ m}$ and $y_2 = 5.07\\text{ m}$ gives $y_3 = 14.40 - 2.76 - 5.07 = \\mathbf{6.57\\text{ m}}$.)</em>'
  },
  {
    id: 'CE21-Q9',
    numberLabel: 'Q9',
    year: '2021 Intake · December 2022',
    unit: 'Curved Surfaces',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 3 · Shared Group (1/2) · Cylindrical Gate Resultant Force',
    sharedGroupId: 'ce21_q9_10',
    sharedTitle: 'Questions 9–10 · Figure 3 · Cylindrical Gate with Water on Both Sides',
    sharedContext:
      'A cylindrical gate is 3 m long and has water on the both sides as shown in Figure 3.',
    diagram: 'ce21-fig3',
    diagramLabel: 'Figure 3 · Cylindrical Gate with 2 m Water Depth on Left and 1 m on Right',
    diagramAlt: 'Circular cylindrical gate of diameter 2 m resting on a horizontal floor, with 2 m of water reaching its crest on the left and 1 m of water reaching its mid-height on the right.',
    givenData: [
      'Cylinder length $L = 3\\text{ m}$, diameter $D = 2\\text{ m}$ ($R = 1\\text{ m}$)',
      'Left water depth $H_1 = 2\\text{ m}$',
      'Right water depth $H_2 = 1\\text{ m}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The magnitude of the resultant hydrostatic force exerted on the gate is;',
    opts: ['82.1 kN', '44.1 kN', '58.8 kN', '46.2 kN'],
    ans: 0,
    hints: [
      'From Figure 3, the left water reaches the top of the cylinder ($2\\text{ m}$), so cylinder diameter is $D = 2\\text{ m}$ ($R = 1\\text{ m}$).',
      'Compute net horizontal thrust from the vertical projections on both sides: $F_H = F_{H1} - F_{H2} = \\frac{1}{2}\\rho g L(2^2 - 1^2)$.',
      'Compute net upward vertical thrust (buoyancy of the submerged three-quarters of the cylinder): $F_V = \\rho g L\\left(\\frac{\\pi R^2}{2} + \\frac{\\pi R^2}{4}\\right)$, then $F_R = \\sqrt{F_H^2 + F_V^2}$.'
    ],
    exp: 'From Figure 3, the cylinder diameter equals the left water depth $D = 2\\text{ m}$ ($R = 1\\text{ m}$), with length $L = 3\\text{ m}$.<br><br><strong>1. Net horizontal force $F_H$:</strong><br>• Left side ($H_1 = 2\\text{ m}$): $F_{H1} = \\frac{1}{2}\\rho_w g H_1^2 L = \\frac{1}{2}(1000)(9.81)(2)^2(3) = 58.86\\text{ kN}$ (right)<br>• Right side ($H_2 = 1\\text{ m}$): $F_{H2} = \\frac{1}{2}\\rho_w g H_2^2 L = \\frac{1}{2}(1000)(9.81)(1)^2(3) = 14.72\\text{ kN}$ (left)<br>$$F_H = F_{H1} - F_{H2} = 58.86 - 14.72 = 44.15\\text{ kN}$$ <strong>2. Net vertical force $F_V$ (upward):</strong><br>• Left semicircle (net buoyancy of half-cylinder): $F_{V1} = \\rho_w g L \\left(\\frac{\\pi R^2}{2}\\right) = 46.23\\text{ kN}$ (up)<br>• Right lower quadrant (buoyancy of quarter-cylinder): $F_{V2} = \\rho_w g L \\left(\\frac{\\pi R^2}{4}\\right) = 23.11\\text{ kN}$ (up)<br>$$F_V = F_{V1} + F_{V2} = \\frac{3}{4}\\pi R^2 L \\rho_w g = 69.34\\text{ kN}$$ <strong>3. Resultant hydrostatic force:</strong> $$F_R = \\sqrt{F_H^2 + F_V^2} = \\sqrt{44.15^2 + 69.34^2} = 82.20\\text{ kN}$$ <em>(Using $g = 9.8\\text{ m/s}^2$, $F_H = 44.10\\text{ kN}$, $F_V = 69.27\\text{ kN}$, and $F_R = \\mathbf{82.1\\text{ kN}}$, matching option <strong>(a)</strong>.)</em>'
  },
  {
    id: 'CE21-Q10',
    numberLabel: 'Q10',
    year: '2021 Intake · December 2022',
    unit: 'Curved Surfaces',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 3 · Shared Group (2/2) · Minimum Gate Weight',
    sharedGroupId: 'ce21_q9_10',
    sharedTitle: 'Questions 9–10 · Figure 3 · Cylindrical Gate with Water on Both Sides',
    sharedContext:
      'A cylindrical gate is 3 m long and has water on the both sides as shown in Figure 3.',
    diagram: 'ce21-fig3',
    diagramLabel: 'Figure 3 · Cylindrical Gate with 2 m Water Depth on Left and 1 m on Right',
    diagramAlt: 'Circular cylindrical gate of diameter 2 m resting on a horizontal floor, with 2 m of water reaching its crest on the left and 1 m of water reaching its mid-height on the right.',
    givenData: [
      'Cylinder length $L = 3\\text{ m}$, diameter $D = 2\\text{ m}$ ($R = 1\\text{ m}$)',
      'Left water depth $H_1 = 2\\text{ m}$',
      'Right water depth $H_2 = 1\\text{ m}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The minimum weight of the gate so that it will not move away from the floor is;',
    opts: ['33.5 kN', '14.7 kN', '23.1 kN', '69.2 kN'],
    ans: 3,
    hints: [
      'For the cylindrical gate to stay in contact with the floor (not lift off), its downward weight $W$ must balance the net upward vertical hydrostatic force $F_V$.',
      'Add the upward vertical thrusts from both sides found in Question 9: left semicircle $F_{V1} = \\frac{1}{2}\\pi R^2 L \\gamma_w$ plus right lower quadrant $F_{V2} = \\frac{1}{4}\\pi R^2 L \\gamma_w$.',
      'Evaluate $W_{\\min} = F_V = \\frac{3}{4}\\pi (1)^2 (3)(9.81) \\approx 69.3\\text{ kN}$ (or $69.2\\text{ kN}$ with $g = 9.8\\text{ m/s}^2$).'
    ],
    exp: 'To prevent the cylindrical gate from lifting away from the floor, its weight must be at least equal to the net upward vertical hydrostatic force $F_V$ exerted by the water on both sides:<br>• From left semicircle: $F_{V1} = \\rho_w g L \\left(\\frac{\\pi R^2}{2}\\right) = 46.23\\text{ kN}$ (upward)<br>• From right lower quadrant: $F_{V2} = \\rho_w g L \\left(\\frac{\\pi R^2}{4}\\right) = 23.11\\text{ kN}$ (upward)<br><br>Total upward thrust: $$W_{\\min} = F_V = F_{V1} + F_{V2} = \\frac{3}{4}\\pi(1)^2(3)(9.81) = 69.34\\text{ kN}$$ <em>(With $g = 9.8\\text{ m/s}^2$ and $\\pi \\approx 3.14$, $W_{\\min} = \\mathbf{69.2\\text{ kN}}$, matching option <strong>(d)</strong>.)</em>'
  },
  {
    id: 'CE21-Q11',
    numberLabel: 'Q11',
    year: '2021 Intake · December 2022',
    unit: 'Hydrostatic Thrust',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Text-Only 4-Opt · Submerged Triangular Plate',
    givenData: [
      'Triangular plate: base $b = 4\\text{ m}$ at surface, height $h = 4\\text{ m}$',
      'Fluid specific gravity $S = 0.9$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'A triangular plate with two equal sides with base of 4 m and height of 4 m is immersed vertically in a fluid with specific gravity of 0.9. If the base of the triangle is at the free surface of the liquid, the hydrostatic thrust on one side of the plate will be;',
    opts: ['7.9 kN', '9.6 kN', '9.2 kN', '8.6 kN'],
    ans: 1,
    hints: [
      'Compute the triangle area $A = \\frac{1}{2} b h = \\frac{1}{2}(4)(4) = 8\\text{ m}^2$ and centroid depth below the base at the free surface: $\\bar{h} = \\frac{h}{3} = \\frac{4}{3}\\text{ m}$.',
      'In SI units, hydrostatic thrust is $F = S \\rho_w g A \\bar{h} = (0.9)(1000)(9.81)(8)(4/3) = 94.18\\text{ kN}$.',
      'Exam-paper erratum check: notice all printed options are ~10× smaller because the exam paper omitted $g = 9.81\\text{ m/s}^2$ (keeping MKS $9600\\text{ kgf} = 9.6\\text{ t-f}$ as kN), giving exactly $9.6$.'
    ],
    exp: 'Area of the triangular plate: $A = \\frac{1}{2} b h = \\frac{1}{2}(4)(4) = 8\\text{ m}^2$.<br>Since the base lies at the free surface and the apex points downward, the centroid depth is $\\bar{h} = \\frac{h}{3} = \\frac{4}{3}\\text{ m}$.<br><br><strong>Exact SI hydrostatic thrust:</strong> $$F = S\\rho_w g A \\bar{h} = (0.9)(1000)(9.81)(8)\\left(\\frac{4}{3}\\right) = 94\\,176\\text{ N} = 94.18\\text{ kN}$$ <strong>Exam Paper Erratum Note:</strong> None of the printed options is near $94.2\\text{ kN}$. Computing without the gravitational factor $g$ (equivalently, the classic MKS textbook value in tonnes-force mislabeled as kN) yields: $$\\frac{F}{g} = S\\rho_w A \\bar{h} = (0.9)(1000)(8)\\left(\\frac{4}{3}\\right) = 9600\\text{ kgf} \\longrightarrow \\mathbf{9.6\\text{ kN}}$$ Hence option <strong>(b) 9.6 kN</strong> is the intended answer key on the printed paper, while the physically correct SI thrust is $94.18\\text{ kN}$.'
  },
  {
    id: 'CE21-Q12',
    numberLabel: 'Q12',
    year: '2021 Intake · December 2022',
    unit: 'Hydrostatics',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Text-Only 4-Opt · Fluid Statics Principles',
    text: 'Among which of the following statements is correct about the fluids in static condition?',
    opts: [
      'Absolute pressure in a fluid flow can only be above or equal to the local atmospheric pressure.',
      'For a body fully submerged in a liquid, the stability is ensured if the centre of buoyancy is below the centre of gravity of the body.',
      'The metacentric height of a floating body depends on its moment of inertia.',
      'For a plane surface submerged vertically, location of centre of pressure always lies below the centroid of the plane.'
    ],
    ans: 3,
    hints: [
      'Check (a) against vacuum/siphon pressures, and check (b) against the stability condition for a fully submerged body ($B$ must lie ABOVE $G$).',
      'In (c), metacentric radius $BM = I / V$ uses the second moment of area of the waterplane section, not the body’s mass moment of inertia.',
      'For a vertical plane surface, verify the sign of the shift $h_p - \\bar{h} = \\frac{I_G}{A\\bar{h}}$ in statement (d).'
    ],
    exp: '<strong>(a) Incorrect:</strong> Absolute pressure can be below local atmospheric pressure (vacuum / sub-atmospheric gauge pressure, as in a siphon); it only needs to be $\\ge 0$.<br><strong>(b) Incorrect:</strong> A fully submerged body is stable when the centre of buoyancy $B$ lies <strong>above</strong> the centre of gravity $G$ (not below).<br><strong>(c) Incorrect:</strong> Metacentric height $GM = \\frac{I_{\\text{wp}}}{V} - BG$ depends on the <strong>second moment of area of the waterplane</strong>, not the body’s own mass moment of inertia.<br><strong>(d) Correct:</strong> For any vertically submerged plane surface, $$h_p = \\bar{h} + \\frac{I_G}{A\\bar{h}}$$ Since $I_G > 0$, $A > 0$, and $\\bar{h} > 0$, $h_p > \\bar{h}$ strictly — the centre of pressure <strong>always lies below</strong> the centroid.'
  },
  {
    id: 'CE21-Q13',
    numberLabel: 'Q13',
    year: '2021 Intake · December 2022',
    unit: 'Vortex Flow',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (1/2) · Forced Vortex Spilling Speed',
    sharedGroupId: 'ce21_q13_14',
    sharedTitle: 'Questions 13–14 · Rotating Open Cylindrical Vessel (Forced Vortex)',
    sharedContext:
      'A cylindrical vessel of radius 60 mm, height 250 mm and open at the top, contains water to a depth of 200 mm. It is rotated about its vertical axis.',
    givenData: [
      'Radius $R = 60\\text{ mm} = 0.06\\text{ m}$',
      'Height $H = 250\\text{ mm} = 0.25\\text{ m}$',
      'Initial depth $h_0 = 200\\text{ mm} = 0.20\\text{ m}$',
      '$g = 9.81\\text{ m/s}^2$'
    ],
    text: 'What would be the angular velocity at which water starts spilling ?',
    opts: ['29.3 Radians/s', '23.3 Radians/s', '16.6 Radians/s', '11.4 Radians/s'],
    ans: 1,
    hints: [
      'Before spilling, volume conservation of the forced-vortex paraboloid means the rise at the rim equals the drop at the axis, each equal to $Z / 2$.',
      'To just reach the rim, the rise must equal $H - h_0 = 250 - 200 = 50\\text{ mm}$, giving total paraboloid height $Z = 2(50) = 100\\text{ mm} = 0.10\\text{ m}$.',
      'Solve $Z = \\frac{\\omega^2 R^2}{2g}$ for $\\omega$ with $R = 0.06\\text{ m}$ and $Z = 0.10\\text{ m}$.'
    ],
    exp: 'Before any water spills, the free-surface paraboloid rises at the wall by $\\frac{Z}{2}$ and drops at the center by $\\frac{Z}{2}$ (note that center depth $= 200 - 50 = 150\\text{ mm} > 0$, so the base is not exposed).<br><br>At the onset of spilling, the rim rises by $H - h_0 = 250 - 200 = 50\\text{ mm}$, so the total paraboloid height is: $$Z = 2(0.05) = 0.10\\text{ m}$$ Using $Z = \\frac{\\omega^2 R^2}{2g}$: $$\\omega = \\sqrt{\\frac{2 g Z}{R^2}} = \\sqrt{\\frac{2(9.81)(0.10)}{(0.06)^2}} = \\sqrt{545} = 23.35\\text{ rad/s} \\approx \\mathbf{23.3\\text{ Radians/s}}$$'
  },
  {
    id: 'CE21-Q14',
    numberLabel: 'Q14',
    year: '2021 Intake · December 2022',
    unit: 'Vortex Flow',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (2/2) · Remaining Water Volume',
    sharedGroupId: 'ce21_q13_14',
    sharedTitle: 'Questions 13–14 · Rotating Open Cylindrical Vessel (Forced Vortex)',
    sharedContext:
      'A cylindrical vessel of radius 60 mm, height 250 mm and open at the top, contains water to a depth of 200 mm. It is rotated about its vertical axis.',
    givenData: [
      'Radius $R = 60\\text{ mm} = 6\\text{ cm}$',
      'Height $H = 250\\text{ mm} = 25\\text{ cm}$',
      'Max speed $\\omega = 30\\text{ rad/s}$',
      '$g = 9.81\\text{ m/s}^2$'
    ],
    text: 'If the angular velocity is gradually increased up to 30 Radians/s before it is reduced to zero (i.e., before the rotation is stopped), what would be the volume of water remaining in the vessel?',
    opts: ['$2662\\text{ cm}^3$', '$2262\\text{ cm}^3$', '$1894\\text{ cm}^3$', '$984\\text{ cm}^3$'],
    ans: 2,
    hints: [
      'Compute the paraboloid height at $\\omega = 30\\text{ rad/s}$: $Z = \\frac{\\omega^2 R^2}{2g} = \\frac{30^2(0.06)^2}{2(9.81)} \\approx 0.1651\\text{ m} = 16.51\\text{ cm}$.',
      'Since $Z = 16.51\\text{ cm} < H = 25\\text{ cm}$, the bottom is not exposed; the air paraboloid fills volume $V_{\\text{air}} = \\frac{1}{2}\\pi R^2 Z$ from the rim downward.',
      'Subtract $V_{\\text{air}}$ from the full vessel volume: $V_{\\text{rem}} = \\pi R^2\\left(H - \\frac{Z}{2}\\right)$.'
    ],
    exp: 'At $\\omega = 30\\text{ rad/s}$, the paraboloid height is: $$Z = \\frac{\\omega^2 R^2}{2g} = \\frac{(30)^2(0.06)^2}{2(9.81)} = 0.16514\\text{ m} = 16.514\\text{ cm}$$ Since $Z < H = 25\\text{ cm}$, the vertex sits $25 - 16.51 = 8.49\\text{ cm}$ above the bottom (base not exposed) while the outer edge touches the top rim. The volume of the empty air paraboloid is $\\frac{1}{2}\\pi R^2 Z$, so the remaining water volume is: $$V_{\\text{rem}} = \\pi R^2 H - \\frac{1}{2}\\pi R^2 Z = \\pi R^2\\left(H - \\frac{Z}{2}\\right)$$ $$V_{\\text{rem}} = \\pi (6)^2\\left(25 - \\frac{16.514}{2}\\right) = 36\\pi(16.743) = 1893.6\\text{ cm}^3 \\approx \\mathbf{1894\\text{ cm}^3}$$'
  },
  {
    id: 'CE21-Q15',
    numberLabel: 'Q15',
    year: '2021 Intake · December 2022',
    unit: 'Flow Kinematics',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Statements · Flow Classification & Shear',
    text: 'Which of the following statement(s) is(are) correct?\n(i) In steady pipe flow, the flow velocity varies with time.\n(ii) In turbulent flow, fluid particles move in orderly manner with no significant mixing between layers.\n(iii) The viscous shear stress in fluid flow is proportional to the velocity gradient perpendicular to the direction of flow.\n(iv) The line tangential to the flow velocity is known as a path line.',
    opts: [
      '(iii) only',
      '(iii) and (iv) only',
      'All (i), (ii), (iii) and (iv)',
      'None of (i), (ii), (iii) and (iv)'
    ],
    ans: 0,
    hints: [
      'Steady flow means flow parameters at a fixed point do NOT change with time ($\\partial v / \\partial t = 0$).',
      'Orderly motion without significant cross-layer mixing describes laminar flow, not turbulent flow.',
      'Distinguish a streamline (everywhere tangent to the instantaneous velocity vector) from a path line (the trajectory followed by a single fluid particle over time).'
    ],
    exp: '<strong>(i) Incorrect:</strong> In <strong>steady</strong> flow, velocity at any fixed point does not vary with time ($\\partial v / \\partial t = 0$).<br><strong>(ii) Incorrect:</strong> Orderly motion with minimal mixing between adjacent layers describes <strong>laminar</strong> flow; turbulent flow is chaotic with vigorous mixing.<br><strong>(iii) Correct:</strong> By Newton’s law of viscosity, $\\tau = \\mu\\frac{du}{dy}$, viscous shear stress is proportional to the velocity gradient perpendicular to the flow direction.<br><strong>(iv) Incorrect:</strong> A curve everywhere tangent to the instantaneous velocity vector is a <strong>streamline</strong>, whereas a path line is the actual trajectory traced by a single fluid particle over time.<br><br>Therefore, only <strong>(iii)</strong> is correct.'
  },
  {
    id: 'CE21-Q16',
    numberLabel: 'Q16',
    year: '2021 Intake · December 2022',
    unit: 'Siphon & Pipeline',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (1/4) · Nozzle Jet Velocity',
    sharedGroupId: 'ce21_q16_19',
    sharedTitle: 'Questions 16–19 · Reservoir Siphon Pipeline with Exit Nozzle',
    sharedContext:
      'Water from a large reservoir is taken through a siphon formed by a pipe of diameter 100 mm and discharged horizontally at an elevation 10 m below the water surface in the reservoir, through a nozzle of diameter 50 mm fitted to the end of the pipe. The length of the pipe is 75 m and the frictional head loss in the pipe can be taken as 6.5 m. The local head losses in the pipe and the head loss in the nozzle can be neglected.',
    givenData: [
      'Pipe $D_p = 100\\text{ mm}$, length $L = 75\\text{ m}$',
      'Nozzle $D_n = 50\\text{ mm}$',
      'Elevation drop $H = 10\\text{ m}$, total $h_f = 6.5\\text{ m}$',
      '$h_{\\text{atm}} = 10.3\\text{ m}$ of water, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The velocity of the jet of water emerging from the nozzle is:',
    opts: ['18.0 m/s', '14.0 m/s', '11.3 m/s', '8.3 m/s'],
    ans: 3,
    hints: [
      'Apply the energy (Bernoulli with friction loss) equation from the large reservoir surface to the free jet exiting the nozzle.',
      'At the reservoir surface $p_g = 0, v \\approx 0, z = 10\\text{ m}$; at the nozzle exit $p_g = 0, z = 0$.',
      'Solve $\\frac{v_n^2}{2g} = H - h_f = 10 - 6.5 = 3.5\\text{ m}$ for $v_n$.'
    ],
    exp: 'Applying the energy equation between the large reservoir free surface (datum at nozzle exit, $z_1 = 10\\text{ m}$, $v_1 \\approx 0$, $p_{1,g} = 0$) and the free atmospheric jet leaving the nozzle ($z_2 = 0$, $p_{2,g} = 0$): $$z_1 = \\frac{v_n^2}{2g} + h_f \\implies 10 = \\frac{v_n^2}{2g} + 6.5$$ $$\\frac{v_n^2}{2g} = 3.5\\text{ m} \\implies v_n = \\sqrt{2(9.81)(3.5)} = \\sqrt{68.67} = 8.29\\text{ m/s} \\approx \\mathbf{8.3\\text{ m/s}}$$'
  },
  {
    id: 'CE21-Q17',
    numberLabel: 'Q17',
    year: '2021 Intake · December 2022',
    unit: 'Siphon & Pipeline',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (2/4) · Pipe Flow Velocity',
    sharedGroupId: 'ce21_q16_19',
    sharedTitle: 'Questions 16–19 · Reservoir Siphon Pipeline with Exit Nozzle',
    sharedContext:
      'Water from a large reservoir is taken through a siphon formed by a pipe of diameter 100 mm and discharged horizontally at an elevation 10 m below the water surface in the reservoir, through a nozzle of diameter 50 mm fitted to the end of the pipe. The length of the pipe is 75 m and the frictional head loss in the pipe can be taken as 6.5 m. The local head losses in the pipe and the head loss in the nozzle can be neglected.',
    givenData: [
      'Pipe $D_p = 100\\text{ mm}$, length $L = 75\\text{ m}$',
      'Nozzle $D_n = 50\\text{ mm}$',
      'Elevation drop $H = 10\\text{ m}$, total $h_f = 6.5\\text{ m}$',
      '$h_{\\text{atm}} = 10.3\\text{ m}$ of water, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The flow velocity in the pipe is:',
    opts: ['2.1 m/s', '4.2 m/s', '16.6 m/s', '33.2 m/s'],
    ans: 0,
    hints: [
      'Apply steady incompressible continuity between the pipe and nozzle: $A_p v_p = A_n v_n$.',
      'Since circular area scales with $D^2$, $v_p = v_n (D_n / D_p)^2 = v_n (50 / 100)^2 = v_n / 4$.',
      'Divide $v_n = 8.29\\text{ m/s}$ from Question 16 by $4$.'
    ],
    exp: 'By the continuity equation between the $100\\text{ mm}$ pipe and the $50\\text{ mm}$ nozzle: $$A_p v_p = A_n v_n \\implies v_p = v_n\\left(\\frac{D_n}{D_p}\\right)^2 = 8.287\\left(\\frac{50}{100}\\right)^2 = \\frac{8.287}{4} = 2.07\\text{ m/s} \\approx \\mathbf{2.1\\text{ m/s}}$$'
  },
  {
    id: 'CE21-Q18',
    numberLabel: 'Q18',
    year: '2021 Intake · December 2022',
    unit: 'Siphon & Pipeline',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (3/4) · Siphon Summit Elevation Limit',
    sharedGroupId: 'ce21_q16_19',
    sharedTitle: 'Questions 16–19 · Reservoir Siphon Pipeline with Exit Nozzle',
    sharedContext:
      'Water from a large reservoir is taken through a siphon formed by a pipe of diameter 100 mm and discharged horizontally at an elevation 10 m below the water surface in the reservoir, through a nozzle of diameter 50 mm fitted to the end of the pipe. The length of the pipe is 75 m and the frictional head loss in the pipe can be taken as 6.5 m. The local head losses in the pipe and the head loss in the nozzle can be neglected.',
    givenData: [
      'Pipe $D_p = 100\\text{ mm}$, $L = 75\\text{ m}$, $L_{\\text{inlet} \\to A} = 25\\text{ m}$',
      'Nozzle $D_n = 50\\text{ mm}$, drop $H = 10\\text{ m}$',
      'Minimum $h_{A,\\text{abs}} = 3\\text{ m}$ of water, total $h_f = 6.5\\text{ m}$',
      '$h_{\\text{atm}} = 10.3\\text{ m}$ of water, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The pipe length between the inlet and the highest point A of the siphon is 25 m. If the absolute pressure at A is to be maintained above 3 m of water, the maximum elevation of A above the water surface level would be:',
    opts: ['3.8 m', '6.5 m', '4.9 m', '16.5 m'],
    ans: 2,
    hints: [
      'For a uniform-diameter pipe, frictional head loss is proportional to length: $h_{f,A} = \\frac{25}{75} \\times 6.5 = 2.167\\text{ m}$.',
      'Find the pipe velocity head: $\\frac{v_p^2}{2g} = \\frac{v_n^2}{2g}\\left(\\frac{1}{4}\\right)^2 = \\frac{3.5}{16} = 0.219\\text{ m}$.',
      'Apply the energy equation in absolute head from the reservoir surface ($h_{\\text{atm}} = 10.3\\text{ m}$, $z = 0$) to summit A: $10.3 = 3.0 + z_A + \\frac{v_p^2}{2g} + h_{f,A}$.'
    ],
    exp: 'Frictional head loss along the $25\\text{ m}$ upstream leg from inlet to summit A: $$h_{f,A} = \\frac{25}{75} \\times 6.5 = 2.167\\text{ m}$$ Velocity head inside the pipe: $$\\frac{v_p^2}{2g} = \\frac{(2.072)^2}{2(9.81)} = 0.219\\text{ m}$$ Applying the energy equation in <strong>absolute pressure heads</strong> from the reservoir surface ($h_{\\text{atm}} = 10.3\\text{ m}$, $z = 0$, $v \\approx 0$) to summit A ($h_{A,\\text{abs}} = 3.0\\text{ m}$): $$10.3 = 3.0 + z_A + 0.219 + 2.167$$ $$z_A = 10.3 - 5.386 = 4.914\\text{ m} \\approx \\mathbf{4.9\\text{ m}}$$'
  },
  {
    id: 'CE21-Q19',
    numberLabel: 'Q19',
    year: '2021 Intake · December 2022',
    unit: 'Siphon & Pipeline',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (4/4) · Pressure Drop Across Nozzle',
    sharedGroupId: 'ce21_q16_19',
    sharedTitle: 'Questions 16–19 · Reservoir Siphon Pipeline with Exit Nozzle',
    sharedContext:
      'Water from a large reservoir is taken through a siphon formed by a pipe of diameter 100 mm and discharged horizontally at an elevation 10 m below the water surface in the reservoir, through a nozzle of diameter 50 mm fitted to the end of the pipe. The length of the pipe is 75 m and the frictional head loss in the pipe can be taken as 6.5 m. The local head losses in the pipe and the head loss in the nozzle can be neglected.',
    givenData: [
      'Pipe $D_p = 100\\text{ mm}$, length $L = 75\\text{ m}$',
      'Nozzle $D_n = 50\\text{ mm}$ (nozzle loss neglected)',
      'Elevation drop $H = 10\\text{ m}$, total $h_f = 6.5\\text{ m}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The pressure drop in the flow across the nozzle would be:',
    opts: [
      '$32.2\\text{ kN/m}^2$',
      '$64.4\\text{ kN/m}^2$',
      '$102.4\\text{ kN/m}^2$',
      '$124.6\\text{ kN/m}^2$'
    ],
    ans: 0,
    hints: [
      'Apply Bernoulli’s equation across the horizontal loss-free nozzle between the pipe end and the nozzle exit.',
      'The static pressure drop converts directly into the increase in kinetic energy: $\\Delta p = \\frac{1}{2}\\rho_w(v_n^2 - v_p^2)$.',
      'Equivalently use velocity heads: $\\Delta p = \\rho_w g\\left(\\frac{v_n^2}{2g} - \\frac{v_p^2}{2g}\\right) = 1000 \\times 9.81 \\times (3.50 - 0.219)$.'
    ],
    exp: 'Applying Bernoulli’s equation across the horizontal nozzle (neglecting nozzle head loss): $$\\frac{p_{\\text{in}} - p_{\\text{out}}}{\\rho_w g} = \\frac{v_n^2}{2g} - \\frac{v_p^2}{2g} = 3.50 - 0.21875 = 3.28125\\text{ m}$$ Converting pressure head drop to pressure: $$\\Delta p = \\rho_w g (3.28125) = 1000 \\times 9.81 \\times 3.28125 = 32\\,189\\text{ N/m}^2 \\approx \\mathbf{32.2\\text{ kN/m}^2}$$'
  },
  {
    id: 'CE21-Q20',
    numberLabel: 'Q20',
    year: '2021 Intake · December 2022',
    unit: 'Impulse & Momentum',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (1/3) · Stationary Curved Vane',
    sharedGroupId: 'ce21_q20_22',
    sharedTitle: 'Questions 20–22 · Horizontal Water Jet Deflected by a 60° Smooth Vane',
    sharedContext:
      'A horizontal jet of water emerges from a nozzle of diameter 25 mm at a velocity of 10 m/s. The jet is deflected by a vane, by $60^\\circ$ in a horizontal plane. The jet enters the vane tangentially (i.e. without an impact) and the frictional resistance on the flow along the vane can be neglected.',
    givenData: [
      'Jet diameter $D = 25\\text{ mm} = 0.025\\text{ m}$',
      'Jet velocity $V = 10\\text{ m/s}$',
      'Deflection angle $\\theta = 60^\\circ$',
      '$\\rho_w = 1000\\text{ kg/m}^3$'
    ],
    text: 'What is the force exerted on the vane by the jet of water, if the vane is stationary ?',
    opts: ['16 N', '21 N', '41 N', '49 N'],
    ans: 3,
    hints: [
      'Find the jet cross-sectional area $A = \\frac{\\pi D^2}{4} = 4.909 \\times 10^{-4}\\text{ m}^2$ and momentum flux $\\rho A V^2$.',
      'Compute force components on the stationary vane: $F_x = \\rho A V^2(1 - \\cos 60^\\circ)$ and $F_y = \\rho A V^2\\sin 60^\\circ$.',
      'The magnitude of the resultant force is $F_R = \\sqrt{F_x^2 + F_y^2} = 2\\rho A V^2\\sin(\\theta/2) = 2\\rho A V^2\\sin 30^\\circ = \\rho A V^2$.'
    ],
    exp: 'Cross-sectional area of the $25\\text{ mm}$ jet: $$A = \\frac{\\pi (0.025)^2}{4} = 4.909 \\times 10^{-4}\\text{ m}^2$$ Momentum flux of the jet: $$\\rho_w A V^2 = 1000(4.909 \\times 10^{-4})(10)^2 = 49.09\\text{ N}$$ Force components exerted by the jet on the smooth stationary vane ($\\theta = 60^\\circ$):<br>• $F_x = \\rho_w A V^2(1 - \\cos 60^\\circ) = 49.09(0.5) = 24.54\\text{ N}$<br>• $F_y = \\rho_w A V^2\\sin 60^\\circ = 49.09(0.866) = 42.51\\text{ N}$<br><br>Resultant force on the stationary vane: $$F_R = \\sqrt{F_x^2 + F_y^2} = 2\\rho_w A V^2\\sin\\left(\\frac{60^\\circ}{2}\\right) = 49.09\\text{ N} \\approx \\mathbf{49\\text{ N}}$$'
  },
  {
    id: 'CE21-Q21',
    numberLabel: 'Q21',
    year: '2021 Intake · December 2022',
    unit: 'Moving Vanes',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (2/3) · Single Moving Vane',
    sharedGroupId: 'ce21_q20_22',
    sharedTitle: 'Questions 20–22 · Horizontal Water Jet Deflected by a 60° Smooth Vane',
    sharedContext:
      'A horizontal jet of water emerges from a nozzle of diameter 25 mm at a velocity of 10 m/s. The jet is deflected by a vane, by $60^\\circ$ in a horizontal plane. The jet enters the vane tangentially (i.e. without an impact) and the frictional resistance on the flow along the vane can be neglected.',
    givenData: [
      'Jet diameter $D = 25\\text{ mm}$, jet velocity $V = 10\\text{ m/s}$',
      'Vane velocity $u = 4\\text{ m/s}$ (same direction)',
      'Deflection angle $\\theta = 60^\\circ$',
      '$\\rho_w = 1000\\text{ kg/m}^3$'
    ],
    text: 'What is the force exerted on the vane by the jet of water, when the vane moves in the direction of the jet at a velocity of 4 m/s ?',
    opts: ['9 N', '18 N', '41 N', '48 N'],
    ans: 1,
    hints: [
      'For a single moving vane, replace the absolute velocity $V$ with the relative striking velocity $V_r = V - u = 10 - 4 = 6\\text{ m/s}$ in both mass flow rate and momentum change.',
      'Thus the resultant force scales with $(V_r / V)^2 = (6/10)^2 = 0.36$.',
      'Evaluate $F_R = 2\\rho A (V - u)^2\\sin 30^\\circ = 49.09 \\times 0.36 \\approx 17.7\\text{ N}$.'
    ],
    exp: 'For a single vane moving in the direction of the jet at $u = 4\\text{ m/s}$, the relative velocity is $V_r = V - u = 10 - 4 = 6\\text{ m/s}$, and the mass flow rate striking the single vane is $\\dot{m}_r = \\rho_w A V_r$.<br><br>Resultant force exerted on the moving vane: $$F_R = 2\\rho_w A (V - u)^2\\sin\\left(\\frac{60^\\circ}{2}\\right) = \\rho_w A (V - u)^2$$ Using $F_{R,\\text{stat}} = 49.09\\text{ N}$ from Question 20: $$F_R = 49.09 \\times \\left(\\frac{6}{10}\\right)^2 = 49.09 \\times 0.36 = 17.67\\text{ N} \\approx \\mathbf{18\\text{ N}}$$ (Note: $9\\text{ N}$ is only the $x$-component $F_x = 17.67(1 - \\cos 60^\\circ) = 8.84\\text{ N}$, not the total force.)'
  },
  {
    id: 'CE21-Q22',
    numberLabel: 'Q22',
    year: '2021 Intake · December 2022',
    unit: 'Impulse & Momentum',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Shared Context (3/3) · Maximum Allowable Jet Velocity',
    sharedGroupId: 'ce21_q20_22',
    sharedTitle: 'Questions 20–22 · Horizontal Water Jet Deflected by a 60° Smooth Vane',
    sharedContext:
      'A horizontal jet of water emerges from a nozzle of diameter 25 mm at a velocity of 10 m/s. The jet is deflected by a vane, by $60^\\circ$ in a horizontal plane. The jet enters the vane tangentially (i.e. without an impact) and the frictional resistance on the flow along the vane can be neglected.',
    givenData: [
      'Jet diameter $D = 25\\text{ mm} = 0.025\\text{ m}$',
      'Deflection angle $\\theta = 60^\\circ$ (stationary vane)',
      'Force limit $F_{\\max} = 200\\text{ N}$',
      '$\\rho_w = 1000\\text{ kg/m}^3$'
    ],
    text: 'If the maximum force exerted on the stationary vane by the jet of water is to be limited to 200 N, what would be the maximum velocity of the jet of water that can be allowed?',
    opts: ['15 m/s', '20 m/s', '25 m/s', '30 m/s'],
    ans: 1,
    hints: [
      'For the stationary $60^\\circ$ vane, Question 20 showed $F_R = 2\\rho A V^2\\sin 30^\\circ = \\rho A V^2$, so force is proportional to $V^2$.',
      'Since $V = 10\\text{ m/s}$ produces $F_R = 49.09\\text{ N}$, doubling $V$ quadruples the force to nearly $200\\text{ N}$.',
      'Solve $V_{\\max} = \\sqrt{\\frac{F_{\\max}}{\\rho A}} = \\sqrt{\\frac{200}{1000 \\times 4.909 \\times 10^{-4}}}$.'
    ],
    exp: 'For the stationary $60^\\circ$ vane, the resultant force is $F_R = 2\\rho_w A V^2\\sin 30^\\circ = \\rho_w A V^2$. Setting $F_R = 200\\text{ N}$: $$V_{\\max} = \\sqrt{\\frac{F_{\\max}}{\\rho_w A}} = \\sqrt{\\frac{200}{1000 \\times 4.909 \\times 10^{-4}}} = \\sqrt{407.44} = 20.19\\text{ m/s} \\approx \\mathbf{20\\text{ m/s}}$$'
  },
  {
    id: 'CE21-Q23',
    numberLabel: 'Q23',
    year: '2021 Intake · December 2022',
    unit: 'Centrifugal Pumps',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 4 · Shared Group (1/2) · Best-Efficiency Flow Rate',
    sharedGroupId: 'ce21_q23_24',
    sharedTitle: 'Questions 23–24 · Figure 4 · Centrifugal Pump Operating at Maximum Efficiency',
    sharedContext:
      'A centrifugal pump has the performance characteristics shown in Figure 4. When it is installed in a pipeline system connecting two reservoirs with a water level difference of 75 m, the pump operates at its maximum efficiency.',
    diagram: 'ce21-fig4',
    diagramLabel: 'Figure 4 · Pump Characteristic Curves (Head & Efficiency vs Flow Rate)',
    diagramAlt: 'Dual-axis pump performance chart plotting Head (m) from 110 m at 0 m3/s down to 68 m at 0.20 m3/s, and Efficiency (%) peaking at about 82% near 0.12 m3/s.',
    givenData: [
      'Static lift between reservoirs $H_s = 75\\text{ m}$',
      'Operating condition: maximum efficiency (BEP)',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The (approximate) flow rate in the pipe is',
    opts: [
      '$0.008\\text{ m}^3/\\text{s}$',
      '$0.04\\text{ m}^3/\\text{s}$',
      '$0.12\\text{ m}^3/\\text{s}$',
      'Information given is not adequate to find the flow rate'
    ],
    ans: 2,
    hints: [
      'Read the stem carefully: even though pipe length and friction factor are not given, the problem explicitly specifies that the pump operates at its maximum efficiency.',
      'Locate the peak (Best Efficiency Point) of the Efficiency curve in Figure 4.',
      'Drop vertically from the efficiency peak (~$82\\%$) to the horizontal Flow Rate axis.'
    ],
    exp: 'Although pipeline friction parameters ($L, D, \\lambda$) are not stated, the problem directly specifies that the pump operates at its <strong>maximum efficiency (Best Efficiency Point, BEP)</strong>.<br><br>Reading Figure 4, the efficiency curve reaches its peak ($\\eta_{\\max} \\approx 82\\%$) directly above the flow rate: $$Q \\approx \\mathbf{0.12\\text{ m}^3/\\text{s}}$$'
  },
  {
    id: 'CE21-Q24',
    numberLabel: 'Q24',
    year: '2021 Intake · December 2022',
    unit: 'Centrifugal Pumps',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Figure 4 · Shared Group (2/2) · Pump Power Consumption',
    sharedGroupId: 'ce21_q23_24',
    sharedTitle: 'Questions 23–24 · Figure 4 · Centrifugal Pump Operating at Maximum Efficiency',
    sharedContext:
      'A centrifugal pump has the performance characteristics shown in Figure 4. When it is installed in a pipeline system connecting two reservoirs with a water level difference of 75 m, the pump operates at its maximum efficiency.',
    diagram: 'ce21-fig4',
    diagramLabel: 'Figure 4 · Pump Characteristic Curves (Head & Efficiency vs Flow Rate)',
    diagramAlt: 'Dual-axis pump performance chart plotting Head (m) from 110 m at 0 m3/s down to 68 m at 0.20 m3/s, and Efficiency (%) peaking at about 82% near 0.12 m3/s.',
    givenData: [
      'Static lift between reservoirs $H_s = 75\\text{ m}$',
      'Operating condition: maximum efficiency (BEP)',
      '$\\rho_w = 1000\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$'
    ],
    text: 'The (approximate) power consumption of the pump is',
    opts: [
      '136 kW',
      '112 kW',
      '83 kW',
      'Information given is not adequate to find the power consumption'
    ],
    ans: 0,
    hints: [
      'At the operating flow rate $Q = 0.12\\text{ m}^3/\\text{s}$, read BOTH the pump head $H_p$ (left axis) and efficiency $\\eta$ (right axis) from Figure 4.',
      'Be sure to use the total pump head $H_p \\approx 95\\text{ m}$ from the pump curve (which includes $75\\text{ m}$ static head plus ~$20\\text{ m}$ pipeline friction), not just $75\\text{ m}$.',
      'Compute shaft input power $P = \\frac{\\rho_w g Q H_p}{\\eta}$ using $Q = 0.12\\text{ m}^3/\\text{s}$, $H_p \\approx 95\\text{ m}$, and $\\eta \\approx 0.82$.'
    ],
    exp: 'At the Best Efficiency Point ($Q \\approx 0.12\\text{ m}^3/\\text{s}$), reading both curves in Figure 4 gives:<br>• Pump head supplied: $H_p \\approx 95\\text{ m}$ (this equals the $75\\text{ m}$ static lift plus $20\\text{ m}$ of pipeline friction head loss)<br>• Maximum efficiency: $\\eta_{\\max} \\approx 82\\%$ ($0.82$)<br><br>Water power delivered by the pump: $$P_{\\text{water}} = \\rho_w g Q H_p = 1000 \\times 9.81 \\times 0.12 \\times 95 = 111.8\\text{ kW}$$ Shaft power consumed by the pump: $$P_{\\text{in}} = \\frac{\\rho_w g Q H_p}{\\eta} = \\frac{111.83}{0.822} \\approx \\mathbf{136\\text{ kW}}$$ (Note: $112\\text{ kW}$ is the hydraulic water power before dividing by pump efficiency $\\eta$.)'
  },
  {
    id: 'CE21-Q25',
    numberLabel: 'Q25',
    year: '2021 Intake · December 2022',
    unit: 'Turbines',
    section: 'CE1022 · Multiple Choice',
    layoutTag: 'Statements · Hydraulic Turbine Fundamentals',
    text: 'Identify the correct statement(s).\n(i) An impulse turbine could be considered as an axial flow pump working in the reverse direction.\n(ii) A reaction turbine consists of a wheel, on which a series of buckets are mounted to deflect the incoming jet of water.\n(iii) In a turbine, energy transfer takes place from the operating parts of the turbine to the fluid.\n(iv) In turbines, the rotating element through which the energy transfer takes place is known as the impeller.',
    opts: [
      '(iii) only',
      '(iii) and iv only',
      'All (i), (ii), (iii) and (iv)',
      'None of (i), (ii), (iii) and (iv)'
    ],
    ans: 3,
    hints: [
      'Check whether an axial-flow pump working in reverse is a reaction turbine (Kaplan/propeller) or an impulse turbine.',
      'A wheel carrying buckets that deflect a free high-velocity jet describes a Pelton (impulse) turbine, not a reaction turbine.',
      'Check the direction of energy transfer in a turbine (fluid → shaft, opposite to a pump) and the name of its rotating element (runner, not impeller).'
    ],
    exp: '<strong>(i) Incorrect:</strong> An axial-flow pump working in reverse corresponds to a propeller/Kaplan <strong>reaction</strong> turbine, not an impulse turbine.<br><strong>(ii) Incorrect:</strong> A wheel fitted with buckets that deflect a free jet of water describes an <strong>impulse</strong> turbine (Pelton wheel), not a reaction turbine.<br><strong>(iii) Incorrect:</strong> In a <strong>turbine</strong>, energy is transferred from the <strong>fluid to the rotating mechanical parts</strong>; transfer from operating parts to fluid occurs in a <strong>pump</strong>.<br><strong>(iv) Incorrect:</strong> In turbines, the rotating energy-extracting element is called the <strong>runner</strong>, whereas <em>impeller</em> refers to the rotating element of a centrifugal pump.<br><br>Since all four statements are false, the correct option is <strong>None of (i), (ii), (iii) and (iv)</strong>.'
  }
];
