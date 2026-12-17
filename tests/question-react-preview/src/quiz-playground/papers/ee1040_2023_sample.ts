import type { PlaygroundQuestion } from '../types';

export const EE1040_2023_SAMPLE_QUESTIONS: PlaygroundQuestion[] = [
  {
    id: 'EE23S-Q1',
    numberLabel: 'Q1',
    year: '2023 Intake · Sample',
    unit: 'Power Generation',
    section: 'Part A · Multiple Choice',
    layoutTag: 'Hydro Power Elements (5-Opt)',
    text: 'Energy of water stored in a high elevation is used to generate electricity in a hydro power station. Which of the following is not an element in a hydro power station?',
    opts: [
      'Main inlet valve',
      'Penstock',
      'Condenser',
      'Surge tank',
      'Kaplan turbine'
    ],
    ans: 2,
    hints: [
      'List the components used along the water passage from reservoir to tailrace in a hydroelectric plant.',
      'Penstock, surge tank, main inlet valve, and Kaplan turbine are all hydraulic components.',
      'A condenser converts exhaust steam back into water — that belongs in a thermal (steam) power station.'
    ],
    exp: 'A <strong>condenser</strong> is used in steam/thermal power stations to condense exhaust steam from a steam turbine back into water. Main inlet valves, penstocks, surge tanks, and Kaplan turbines are all standard hydro power station components.'
  },
  {
    id: 'EE23S-Q2',
    numberLabel: 'Q2',
    year: '2023 Intake · Sample',
    unit: 'Transmission & Distribution',
    section: 'Part A · Multiple Choice',
    layoutTag: 'Statements · SL Voltage Levels',
    text: '132 kV, 33 kV, 11 kV and 230 V are different voltage levels used in electricity transmission and distribution in Sri Lanka. Three statements regarding these voltage levels are given below.\n(i) The given values are voltages between two phases.\n(ii) 132 kV is the only transmission voltage level used in Sri Lanka.\n(iii) Voltage levels below 33 kV represent the distribution network.\nWhich of the above statements are true?',
    opts: [
      '(i) only',
      '(iii) only',
      '(i) and (ii) only',
      '(i) and (iii) only',
      '(ii) and (iii) only'
    ],
    ans: 1,
    hints: [
      'Check whether 230 V in Sri Lanka is a line-to-line (phase-to-phase) voltage or a phase-to-neutral voltage.',
      'Check Sri Lanka’s national transmission grid: both 220 kV and 132 kV lines are operated by CEB.',
      'Only statement (iii) holds: voltages below 33 kV (11 kV, 400 V / 230 V) belong to the distribution network.'
    ],
    exp: '<strong>(i) False:</strong> 230 V is the single-phase (phase-to-neutral) voltage; the three-phase line-to-line voltage is 400 V.<br><strong>(ii) False:</strong> Sri Lanka uses both <strong>220 kV</strong> and <strong>132 kV</strong> for transmission.<br><strong>(iii) True:</strong> Voltage levels below 33 kV (such as 11 kV and 400 V / 230 V) form part of the distribution network.<br><br>Therefore, only <strong>(iii)</strong> is true.'
  },
  {
    id: 'EE23S-Q3',
    numberLabel: 'Q3',
    year: '2023 Intake · Sample',
    unit: 'Energy & Electricity Sector',
    section: 'Part A · Multiple Choice',
    layoutTag: 'Statements · SL Electricity Sector',
    text: 'Consider the three statements given below.\n(i) Coal and liquefied natural gas are two primary energy sources used to generate electricity in Sri Lanka.\n(ii) An effective electricity tariff scheme should be able to generate a profit for the utility.\n(iii) Public utilities commission is the regulator for electricity sector in Sri Lanka.\nWhich of the above statements are true?',
    opts: [
      '(iii) only',
      '(i) and (ii) only',
      '(i) and (iii) only',
      '(ii) and (iii) only',
      'All statements are true.'
    ],
    ans: 3,
    hints: [
      'Check whether liquefied natural gas (LNG) is actually used as a generation fuel in Sri Lanka’s grid.',
      'Recall the desirable characteristics of an electricity tariff: cost recovery, fairness, simplicity, and a reasonable profit for the utility.',
      'PUCSL (Public Utilities Commission of Sri Lanka) regulates the electricity sector, so (ii) and (iii) are true.'
    ],
    exp: '<strong>(i) False:</strong> Coal is used in Sri Lanka (Lakvijaya / Norochcholai), but LNG is not yet in use as a primary power-generation fuel.<br><strong>(ii) True:</strong> A sound electricity tariff must recover generation/supply costs and generate a reasonable profit for the utility.<br><strong>(iii) True:</strong> The Public Utilities Commission of Sri Lanka (PUCSL) is the electricity sector regulator.'
  },
  {
    id: 'EE23S-Q4',
    numberLabel: 'Q4',
    year: '2023 Intake · Sample',
    unit: 'Electrostatics & Capacitance',
    section: 'Part A · Multiple Choice',
    layoutTag: 'Long Options · Parallel-Plate Capacitor',
    text: 'Which of the following statement is true with respect to the capacitance of a parallel plate capacitor?',
    opts: [
      'Capacitance increases with increase in cross sectional area of plates and increase in separation between them.',
      'Capacitance increases with decrease in cross sectional area of plates and increase in separation between them.',
      'Capacitance decreases with increase in cross sectional area of plates and decrease in separation between them.',
      'Capacitance decreases with decrease in cross sectional area of plates and increase in separation between them.',
      'None of the above statements are true.'
    ],
    ans: 3,
    hints: [
      'Write the parallel-plate capacitance formula $C = \\varepsilon A / d$.',
      '$C$ is directly proportional to plate area $A$ and inversely proportional to plate separation $d$.',
      'Decreasing $A$ and increasing $d$ both cause $C$ to decrease.'
    ],
    exp: 'For a parallel-plate capacitor, $$C = \\frac{\\varepsilon_0 \\varepsilon_r A}{d}$$ Capacitance decreases when the plate cross-sectional area $A$ decreases and when the plate separation $d$ increases.'
  },
  {
    id: 'EE23S-Q5',
    numberLabel: 'Q5',
    year: '2023 Intake · Sample',
    unit: 'Electrical Safety',
    section: 'Part A · Multiple Choice',
    layoutTag: 'Text-Only 5-Opt · Lab Safety',
    text: 'Which of the following actions is not recommended when dealing with an electric fire in the Electrical Engineering laboratory?',
    opts: [
      'Use a fire extinguisher suitable for electrical fires.',
      'Pour water on the fire to extinguish it.',
      'Turn off the power source if safe to do so.',
      'Ask the technical officer of the laboratory to handle it.',
      'Evacuate the area and call for help.'
    ],
    ans: 1,
    hints: [
      'Think about electrical conductivity and shock hazard during an energized fire.',
      'Ordinary water conducts electricity and can electrocute the responder or worsen short circuits.',
      'Use a CO₂ or dry-powder Class C/electrical extinguisher instead of water.'
    ],
    exp: '<strong>Never pour water on an electrical fire</strong> because water is electrically conductive and creates a severe electrocution and short-circuit hazard. Use a CO₂ or dry-powder extinguisher suitable for electrical fires.'
  },
  {
    id: 'EE23S-Q6',
    numberLabel: 'Q6',
    year: '2023 Intake · Sample',
    unit: 'Inductance Networks',
    section: 'Part A · Multiple Choice',
    layoutTag: 'Fig. 1 · Equivalent Inductance',
    diagram: 'ee23s-fig1',
    diagramLabel: 'Figure 1 · Circuit Diagram for Question 6',
    diagramAlt: 'Series inductor L connected from node A to three parallel branches to node B: two series inductors L+L, a single inductor L, and a single inductor L.',
    givenData: ['$L_{AB} = 7\\text{ mH}$', 'All inductors have value $L$'],
    text: 'Equivalent inductance across the nodes A and B in the circuit shown in Fig. 1 is 7 mH. The value of the unknown inductance $L$ is given by;',
    opts: ['5 mH', '17.5 mH', '1.4 mH', '9.8 mH', '2 mH'],
    ans: 0,
    hints: [
      'Combine the two inductors in series in the first vertical branch: $L + L = 2L$.',
      'Now combine the three parallel branches ($2L \\parallel L \\parallel L$): $\\frac{1}{L_p} = \\frac{1}{2L} + \\frac{1}{L} + \\frac{1}{L} = \\frac{5}{2L}$, so $L_p = 0.4L$.',
      'Add the series inductor $L$ from node A: $L_{AB} = L + 0.4L = 1.4L = 7\\text{ mH} \\Rightarrow L = 5\\text{ mH}$.'
    ],
    exp: 'The three parallel branches have inductances $2L$, $L$, and $L$: $$\\frac{1}{L_p} = \\frac{1}{2L} + \\frac{1}{L} + \\frac{1}{L} = \\frac{5}{2L} \\implies L_p = 0.4L$$ Adding the series inductor $L$ at node A: $$L_{AB} = L + 0.4L = 1.4L = 7\\text{ mH} \\implies L = \\frac{7}{1.4} = \\mathbf{5\\text{ mH}}$$'
  },
  {
    id: 'EE23S-Q7',
    numberLabel: 'Q7',
    year: '2023 Intake · Sample',
    unit: 'DC Circuits',
    section: 'Part A · Multiple Choice',
    layoutTag: 'Statements · Series Resistors',
    text: 'Few unequal resistors are connected in series across a constant voltage source. Three statements regarding this circuit are given below.\n(i) Current passing through the larger resistor is smaller than that across other resistors.\n(ii) Power dissipation across the larger resistor is larger than that across other resistors.\n(iii) Voltage drops across all resistors are equal.\nWhich of the above statements are true?',
    opts: [
      '(i) only',
      '(ii) only',
      '(ii) and (iii) only',
      '(i), (ii) and (iii)',
      'None of the above'
    ],
    ans: 1,
    hints: [
      'In a series circuit, the exact same current $I$ flows through every resistor.',
      'Since $P = I^2 R$ and $I$ is identical, a larger resistance $R$ dissipates more power.',
      'Voltage drop $V = IR$ differs for unequal resistors, so only (ii) is true.'
    ],
    exp: '<strong>(i) False:</strong> All series-connected elements carry the exact same current $I$.<br><strong>(ii) True:</strong> Power is $P = I^2 R$, so with equal $I$, the larger resistor dissipates greater power.<br><strong>(iii) False:</strong> Voltage drop $V = IR$ is proportional to each resistor’s value, so unequal resistors have unequal drops.'
  },
  {
    id: 'EE23S-Q8',
    numberLabel: 'Q8',
    year: '2023 Intake · Sample',
    unit: 'Network Theorems',
    section: 'Part A · Multiple Choice',
    layoutTag: 'Fig. 2 · Short-Circuit Current',
    diagram: 'ee23s-fig2',
    diagramLabel: 'Figure 2 · Circuit Diagram for Question 8',
    diagramAlt: '10 V DC voltage source in series with 10 ohm resistor connected to node A, with a 5 ohm resistor and a 1 A upward current source in parallel between nodes A and B.',
    givenData: ['$V_s = 10\\text{ V}$', '$R_1 = 10\\,\\Omega$', '$R_2 = 5\\,\\Omega$', '$I_s = 1\\text{ A}$'],
    text: 'Short circuit current from node A to node B of the circuit shown in Fig. 2 is given by;',
    opts: ['2 A', '1 A', '0.66 A', '0 A', 'None of the above'],
    ans: 0,
    hints: [
      'Place an ideal short-circuit wire directly between node A and node B so $V_{AB} = 0\\text{ V}$.',
      'With $V_{AB} = 0$, zero current flows through the $5\\,\\Omega$ resistor.',
      'Sum the two currents entering node A: $10\\text{ V} / 10\\,\\Omega = 1\\text{ A}$ from the voltage branch plus $1\\text{ A}$ from the current source.'
    ],
    exp: 'Shorting node A to node B sets $V_{AB} = 0\\text{ V}$, so no current flows through the $5\\,\\Omega$ resistor. By KCL at node A: $$I_{sc} = \\frac{10\\text{ V}}{10\\,\\Omega} + 1\\text{ A} = 1\\text{ A} + 1\\text{ A} = \\mathbf{2\\text{ A}}$$'
  },
  {
    id: 'EE23S-Q9',
    numberLabel: 'Q9',
    year: '2023 Intake · Sample',
    unit: 'DC Resistor Networks',
    section: 'Part A · Multiple Choice',
    layoutTag: 'Fig. 3 · Four Resistor Networks',
    diagram: 'ee23s-fig3',
    diagramLabel: 'Figure 3 · Circuit Diagrams for Question 9',
    diagramAlt: 'Four DC circuits powered by constant source E with four equal resistors R: Case (a) four in series; Case (b) four in parallel; Case (c) R parallel (R+R) parallel R; Case (d) R parallel ((R parallel R) + R).',
    givenData: ['Constant voltage $E$', 'Four equal resistors $R$ in each case'],
    text: 'Four equal resistors are connected across a constant DC voltage source as given in Case (a), Case (b), Case (c) and Case (d) in Fig. 3. The currents passing through the source in each case are $I_1, I_2, I_3$ and $I_4$ respectively as shown in the figure. The correct relationship between $I_1, I_2, I_3$ and $I_4$ is given by;',
    opts: [
      '$I_1 < I_2 < I_3 < I_4$',
      '$I_1 < I_3 < I_4 < I_2$',
      '$I_1 < I_4 < I_3 < I_2$',
      '$I_2 < I_4 < I_3 < I_1$',
      '$I_2 < I_3 < I_4 < I_1$'
    ],
    ans: 2,
    hints: [
      'Compute the equivalent conductance $G_{eq} = I/E$ for each case in units of $1/R$: Case (a) is all series ($0.25/R$) and Case (b) is all parallel ($4/R$).',
      'For Case (c), three branches are in parallel: $R$, $2R$, and $R$, giving $I_3 = (1 + 0.5 + 1)\\,E/R = 2.5\\,E/R$.',
      'For Case (d), $R$ is in parallel with $(R\\parallel R) + R = 1.5R$, giving $I_4 = (1 + \\frac{2}{3})\\,E/R \\approx 1.67\\,E/R$.'
    ],
    exp: 'Compute source current $I = E / R_{eq}$ for each topology:<br>• <strong>Case (a):</strong> $R_{eq} = 4R \\implies I_1 = 0.25\\,\\frac{E}{R}$<br>• <strong>Case (b):</strong> $R_{eq} = R/4 \\implies I_2 = 4.00\\,\\frac{E}{R}$<br>• <strong>Case (c):</strong> $R \\parallel 2R \\parallel R \\implies I_3 = \\left(1 + \\tfrac{1}{2} + 1\\right)\\frac{E}{R} = 2.50\\,\\frac{E}{R}$<br>• <strong>Case (d):</strong> $R \\parallel (0.5R + R) = R \\parallel 1.5R \\implies I_4 = \\left(1 + \\tfrac{2}{3}\\right)\\frac{E}{R} \\approx 1.67\\,\\frac{E}{R}$<br><br>Ordering from smallest to largest: <strong>$I_1 < I_4 < I_3 < I_2$</strong>.'
  },
  {
    id: 'EE23S-Q10',
    numberLabel: 'Q10',
    year: '2023 Intake · Sample',
    unit: 'Nodal Analysis',
    section: 'Part A · Multiple Choice',
    layoutTag: 'Fig. 4 · Node Voltages V1 & V2',
    diagram: 'ee23s-fig4',
    diagramLabel: 'Figure 4 · Circuit Diagram for Question 10',
    diagramAlt: '4 A upward current source feeding node V1 with 3 ohm resistor to ground, 1 ohm between V1 and V2, 2 ohm from V2 to ground, and a series pair of 1 ohm + 1 ohm from V2 to ground.',
    givenData: ['$I_s = 4\\text{ A}$', 'Bottom node grounded ($0\\text{ V}$)'],
    text: 'The node voltages $V_1$ and $V_2$ with respect to the reference node of the circuit shown in Fig. 4 are given by;',
    opts: [
      '$V_1 = 12\\text{ V},\\; V_2 = 6\\text{ V}$',
      '$V_1 = 4.8\\text{ V},\\; V_2 = 2.4\\text{ V}$',
      '$V_1 = -2.2\\text{ V},\\; V_2 = -1.1\\text{ V}$',
      '$V_1 = 4.28\\text{ V},\\; V_2 = 1.71\\text{ V}$',
      '$V_1 = -2.4\\text{ V},\\; V_2 = -4.8\\text{ V}$'
    ],
    ans: 1,
    hints: [
      'Reduce the rightmost branch first: the two $1\\,\\Omega$ resistors on the right are in series ($2\\,\\Omega$), in parallel with the vertical $2\\,\\Omega$ resistor at $V_2$.',
      'That gives $R_{V2\\to\\text{gnd}} = 2\\,\\Omega \\parallel 2\\,\\Omega = 1\\,\\Omega$. Together with the $1\\,\\Omega$ resistor between $V_1$ and $V_2$, the right side draws $1 + 1 = 2\\,\\Omega$ from $V_1$.',
      'Total resistance seen by the $4\\text{ A}$ source is $3\\,\\Omega \\parallel 2\\,\\Omega = 1.2\\,\\Omega$, so $V_1 = 4 \\times 1.2 = 4.8\\text{ V}$ and $V_2 = V_1 / 2 = 2.4\\text{ V}$.'
    ],
    exp: 'Reduce from right to left:<br>1. Rightmost series branch: $1\\,\\Omega + 1\\,\\Omega = 2\\,\\Omega$.<br>2. Parallel at node $V_2$: $2\\,\\Omega \\parallel 2\\,\\Omega = 1\\,\\Omega$.<br>3. Series with the $1\\,\\Omega$ resistor between $V_1$ and $V_2$: $1 + 1 = 2\\,\\Omega$.<br>4. Equivalent resistance at node $V_1$: $3\\,\\Omega \\parallel 2\\,\\Omega = \\frac{6}{5} = 1.2\\,\\Omega$.<br><br>Hence $V_1 = 4\\text{ A} \\times 1.2\\,\\Omega = \\mathbf{4.8\\text{ V}}$, and by voltage division $V_2 = 4.8 \\times \\frac{1}{1 + 1} = \\mathbf{2.4\\text{ V}}$.'
  },
  {
    id: 'EE23S-Q11',
    numberLabel: 'Q11',
    year: '2023 Intake · Sample',
    unit: 'Three-Phase AC Systems',
    section: 'Part B · Structured',
    layoutTag: 'Structured · 3-Phase Unbalanced Loads (25 Marks)',
    kind: 'structured',
    marks: '25 Marks',
    dataTable: {
      caption: 'Table 2: Data for Question 11',
      headers: [
        'Motor label',
        'Connection',
        'Power consumption [kW]',
        'Power factor capacitor',
        'Power factor (lagging)'
      ],
      rows: [
        ['A', 'Phase A', '5.5', 'Yes', '0.96'],
        ['B', 'Phase B', '5.5', 'Yes', '0.96'],
        ['C', 'Phase C', '5.5', 'No', '0.78']
      ]
    },
    givenData: ['$V_L = 400\\text{ V}$ (50 Hz)', '3-phase, 4-wire balanced source', '$V_{\\text{ph}} = 400/\\sqrt{3} \\approx 230.94\\text{ V}$'],
    text: 'A 400 V, 50 Hz, balanced AC sinusoidal source in a 3-phase, 4-wire system, supplies three single-phase induction motor loads. The motor loads are distributed among the 3 phases as shown in Table 2. Calculate the currents in three phases and the neutral current under the operating conditions given below.',
    subParts: [
      {
        label: '(a)',
        marks: '4 Marks',
        text: 'Only Motor-A is in operation.'
      },
      {
        label: '(b)',
        marks: '10 Marks',
        text: 'All 3 motors are in operation.'
      },
      {
        label: '(c)',
        marks: '6 Marks',
        text: 'All 3 motors are in operation with Motor-C power factor also improved to 0.96.'
      },
      {
        label: '(d)',
        marks: '5 Marks',
        text: 'Draw a circuit diagram showing wattmeter connections to measure the total three-phase active power in the source side under the case (b) above. (Printed as second "(a)" in original sample paper.)'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'Each single-phase motor connects between one phase and neutral, so use $V_{\\text{ph}} = 400/\\sqrt{3} \\approx 230.94\\text{ V}$ and $I = P / (V_{\\text{ph}} \\cos\\phi)$.',
      'Take $\\mathbf{V}_A = 230.94\\angle 0^\\circ$, $\\mathbf{V}_B = 230.94\\angle -120^\\circ$, $\\mathbf{V}_C = 230.94\\angle +120^\\circ$, and remember lagging current lags its own phase voltage by $\\phi = \\arccos(\\text{pf})$.',
      'For the unbalanced 4-wire system in part (b), neutral current $\\mathbf{I}_N = \\mathbf{I}_A + \\mathbf{I}_B + \\mathbf{I}_C \\neq 0$, so three wattmeters (one per phase referenced to neutral) are required.'
    ],
    exp: '<strong>Phase Voltages (RYB / ABC sequence):</strong><br>$V_{\\text{ph}} = \\frac{400}{\\sqrt{3}} = 230.94\\text{ V}$, with $\\mathbf{V}_A = 230.94\\angle 0^\\circ\\text{ V}$, $\\mathbf{V}_B = 230.94\\angle -120^\\circ\\text{ V}$, $\\mathbf{V}_C = 230.94\\angle +120^\\circ\\text{ V}$.<br><br><strong>(a) Only Motor-A operating [4 Marks]:</strong><br>$\\phi_A = \\arccos(0.96) = 16.26^\\circ$ lagging.<br>$I_A = \\frac{5500}{230.94 \\times 0.96} = 24.81\\text{ A} \\implies \\mathbf{I}_A = 24.81\\angle -16.26^\\circ\\text{ A}$, $\\mathbf{I}_B = 0$, $\\mathbf{I}_C = 0$, and $\\mathbf{I}_N = \\mathbf{I}_A = \\mathbf{24.81\\angle -16.26^\\circ\\text{ A}}$.<br><br><strong>(b) All 3 motors operating [10 Marks]:</strong><br>• $\\mathbf{I}_A = 24.81\\angle -16.26^\\circ\\text{ A} = (23.818 - j6.947)\\text{ A}$<br>• $\\mathbf{I}_B = 24.81\\angle (-120^\\circ - 16.26^\\circ) = 24.81\\angle -136.26^\\circ\\text{ A} = (-17.924 - j17.152)\\text{ A}$<br>• $\\phi_C = \\arccos(0.78) = 38.74^\\circ$, $I_C = \\frac{5500}{230.94 \\times 0.78} = 30.53\\text{ A} \\implies \\mathbf{I}_C = 30.53\\angle (120^\\circ - 38.74^\\circ) = 30.53\\angle 81.26^\\circ\\text{ A} = (4.639 + j30.176)\\text{ A}$<br>• Neutral current: $\\mathbf{I}_N = \\mathbf{I}_A + \\mathbf{I}_B + \\mathbf{I}_C = 10.53 + j6.08 = \\mathbf{12.16\\angle 30.0^\\circ\\text{ A}}$.<br><br><strong>(c) Motor-C power factor improved to 0.96 lagging [6 Marks]:</strong><br>All three phases now carry identical magnitude $24.81\\text{ A}$ separated by $120^\\circ$: $\\mathbf{I}_A = 24.81\\angle -16.26^\\circ\\text{ A}$, $\\mathbf{I}_B = 24.81\\angle -136.26^\\circ\\text{ A}$, $\\mathbf{I}_C = 24.81\\angle 103.74^\\circ\\text{ A}$. Since the load is balanced, $\\mathbf{I}_N = \\mathbf{0\\text{ A}}$.<br><br><strong>(d) Wattmeter connection for case (b) [5 Marks]:</strong><br>Because case (b) is an <strong>unbalanced 3-phase 4-wire</strong> load ($I_N \\neq 0$), Blondel’s theorem requires the <strong>three-wattmeter method</strong> ($N - 1 = 3$ wattmeters): place current coils of $W_A, W_B, W_C$ in lines A, B, and C respectively, connect all three potential coils between each line and the neutral wire N, and sum $P_{\\text{total}} = W_A + W_B + W_C$.'
  }
];
