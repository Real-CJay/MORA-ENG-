import type { PlaygroundQuestion } from '../types';

export const EE1040_2019_QUESTIONS: PlaygroundQuestion[] = [
  {
    id: 'ee19-q1',
    numberLabel: 'Q1',
    year: '18 Batch · 2019',
    unit: 'Electrical Fundamentals & Power Systems',
    section: 'Structured Questions',
    layoutTag: 'Structured · 4 Sub-Parts · Electricity, AC/DC & Generation',
    kind: 'structured',
    text: 'Answer the following questions on fundamental electrical concepts and power systems.',
    subParts: [
      {
        label: '(i)',
        text: 'Explain in your own words, what is electricity?'
      },
      {
        label: '(ii)',
        text: 'What is the difference between DC and AC?'
      },
      {
        label: '(iii)',
        text: 'Explain why high voltages are used in power transmission and low voltages are used at the end-user electrical equipment.'
      },
      {
        label: '(iv)',
        text: 'Give four examples of different types of electrical generation technology available in Sri Lanka and state the power conversion sequence for each.'
      }
    ],
    opts: [],
    ans: -1,
    exp:
      '<strong>(i) What is electricity?</strong><br/>' +
      'Electricity is a form of energy resulting from the existence and movement of electric charges (electrons or ions). Electric current is the rate of flow of charge ($I = dq/dt$), driven by an electric potential difference (voltage).<br/><br/>' +
      '<strong>(ii) DC vs AC:</strong><br/>' +
      '• <strong>Direct Current (DC):</strong> Electric charge flows continuously in only one direction; its magnitude is typically constant over time (e.g., batteries, solar PV panels).<br/>' +
      '• <strong>Alternating Current (AC):</strong> Electric charge periodically reverses direction and its magnitude varies sinusoidally with time (e.g., $50\\text{ Hz}$ grid supply). AC voltage can be easily stepped up or down using transformers.<br/><br/>' +
      '<strong>(iii) High-voltage transmission vs low-voltage utilization:</strong><br/>' +
      '• <strong>Transmission:</strong> For a given transmitted power $P = VI\\cos\\phi$, increasing voltage $V$ reduces current $I$. Line copper losses are $P_{\\text{loss}} = I^2 R$, so high voltage drastically reduces $I^2 R$ losses, voltage drop, and required conductor cross-section.<br/>' +
      '• <strong>End-user equipment:</strong> Low voltage (e.g., $230\\text{ V}$ single-phase / $400\\text{ V}$ three-phase) is used for human safety, reduced insulation cost, and practical, compact appliance design.<br/><br/>' +
      '<strong>(iv) Four generation technologies in Sri Lanka &amp; conversion sequences:</strong><br/>' +
      '1. <strong>Hydropower</strong> (e.g., Victoria, Mahaweli): Gravitational potential energy of water $\\rightarrow$ Kinetic energy $\\rightarrow$ Mechanical rotational energy (turbine) $\\rightarrow$ Electrical energy (generator).<br/>' +
      '2. <strong>Coal / Thermal power</strong> (e.g., Norochcholai): Chemical energy of coal $\\rightarrow$ Thermal energy (steam) $\\rightarrow$ Mechanical rotational energy (steam turbine) $\\rightarrow$ Electrical energy.<br/>' +
      '3. <strong>Wind power</strong> (e.g., Mannar, Puttalam): Kinetic energy of wind $\\rightarrow$ Mechanical rotational energy (rotor blades) $\\rightarrow$ Electrical energy.<br/>' +
      '4. <strong>Solar Photovoltaic (PV):</strong> Solar radiant (light) energy $\\rightarrow$ Direct electrical energy (DC via photovoltaic effect) $\\rightarrow$ AC electrical energy (via inverter).'
  },
  {
    id: 'ee19-q2',
    numberLabel: 'Q2',
    year: '18 Batch · 2019',
    unit: 'Units & Measurements',
    section: 'Structured Questions',
    layoutTag: 'Structured · SI Base Units',
    kind: 'structured',
    text: 'Write down the seven basic base SI units with their names and standard symbols.',
    opts: [],
    ans: -1,
    exp:
      'The seven SI base quantities, unit names, and standard symbols are:<br/>' +
      '1. <strong>Length:</strong> metre ($\\text{m}$)<br/>' +
      '2. <strong>Mass:</strong> kilogram ($\\text{kg}$)<br/>' +
      '3. <strong>Time:</strong> second ($\\text{s}$)<br/>' +
      '4. <strong>Electric current:</strong> ampere ($\\text{A}$)<br/>' +
      '5. <strong>Thermodynamic temperature:</strong> kelvin ($\\text{K}$)<br/>' +
      '6. <strong>Amount of substance:</strong> mole ($\\text{mol}$)<br/>' +
      '7. <strong>Luminous intensity:</strong> candela ($\\text{cd}$)'
  },
  {
    id: 'ee19-q3',
    numberLabel: 'Q3',
    year: '18 Batch · 2019',
    unit: 'Units & Measurements',
    section: 'Structured Questions',
    layoutTag: 'Structured · Data Table · Derived SI Units',
    kind: 'structured',
    text: 'Complete the following table by filling in the physical quantity and the SI base/derived units for each named unit.',
    dataTable: {
      headers: ['Name', 'Quantity', 'Units'],
      rows: [
        ['Gray', '', ''],
        ['Pascal', '', ''],
        ['Ohm-metre', '', '']
      ]
    },
    opts: [],
    ans: -1,
    exp:
      '• <strong>Gray ($\\text{Gy}$):</strong><br/>' +
      '  – Quantity: <strong>Absorbed dose</strong> (of ionizing radiation)<br/>' +
      '  – Units: $\\text{J/kg} = \\text{m}^2\\cdot\\text{s}^{-2}$<br/><br/>' +
      '• <strong>Pascal ($\\text{Pa}$):</strong><br/>' +
      '  – Quantity: <strong>Pressure</strong> (or mechanical stress)<br/>' +
      '  – Units: $\\text{N/m}^2 = \\text{kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-2}$<br/><br/>' +
      '• <strong>Ohm-metre ($\\Omega\\cdot\\text{m}$):</strong><br/>' +
      '  – Quantity: <strong>Electrical resistivity</strong> ($\\rho$)<br/>' +
      '  – Units: $\\Omega\\cdot\\text{m} = \\text{kg}\\cdot\\text{m}^3\\cdot\\text{s}^{-3}\\cdot\\text{A}^{-2}$'
  },
  {
    id: 'ee19-q4',
    numberLabel: 'Q4',
    year: '18 Batch · 2019',
    unit: 'Fields & Circuit Elements',
    section: 'Structured Questions',
    layoutTag: 'Structured · Nested Sub-Parts · Laplace/Poisson & Non-Linear Resistor',
    kind: 'structured',
    text: 'Answer the following questions on electrostatic equations, passive component formulas, and a non-linear resistor.',
    subParts: [
      {
        label: '(i)',
        text: 'What is the difference between Laplace’s equation and Poisson’s equation?'
      },
      {
        label: '(ii)',
        text: 'Give equations for capacitance and inductance in terms of their physical quantities. Define all symbols.'
      },
      {
        label: '(iii)',
        text: 'A resistor $R$ has a non-linear relationship with current $I$ given by $R = kI^3$, where $k$ is a constant.',
        children: [
          {
            label: '(a)',
            text: 'Write down the power dissipated in the resistor in terms of $k$ and $I$.'
          },
          {
            label: '(b)',
            text: 'If the current is doubled, what is the factor by which the power increases?'
          },
          {
            label: '(c)',
            text: 'If the current changes according to $I = ct$ (where $c$ is a constant), what is the rate of change of power?'
          }
        ]
      }
    ],
    opts: [],
    ans: -1,
    exp:
      '<strong>(i) Laplace’s vs Poisson’s equation:</strong><br/>' +
      '• <strong>Poisson’s equation:</strong> $\\nabla^2 V = -\\dfrac{\\rho_v}{\\varepsilon}$ — applies in a region containing free volume charge density $\\rho_v \\neq 0$.<br/>' +
      '• <strong>Laplace’s equation:</strong> $\\nabla^2 V = 0$ — is the special case of Poisson’s equation in a charge-free region ($\\rho_v = 0$).<br/><br/>' +
      '<strong>(ii) Physical equations for capacitance and inductance:</strong><br/>' +
      '• <strong>Parallel-plate capacitance:</strong> $C = \\dfrac{\\varepsilon_0 \\varepsilon_r A}{d}$, where $\\varepsilon_0$ is permittivity of free space, $\\varepsilon_r$ is relative permittivity of the dielectric, $A$ is overlapping plate area, and $d$ is plate separation.<br/>' +
      '• <strong>Solenoid inductance:</strong> $L = \\dfrac{\\mu_0 \\mu_r N^2 A}{l}$, where $\\mu_0$ is permeability of free space, $\\mu_r$ is relative permeability of the core, $N$ is number of turns, $A$ is cross-sectional area of the core, and $l$ is mean magnetic path length.<br/><br/>' +
      '<strong>(iii) Non-linear resistor $R = kI^3$:</strong><br/>' +
      '• <strong>(a)</strong> Power dissipated: $P = I^2 R = I^2 (kI^3) = kI^5$.<br/>' +
      '• <strong>(b)</strong> If $I_{\\text{new}} = 2I$: $P_{\\text{new}} = k(2I)^5 = 32 kI^5 = 32P$. The power increases by a factor of <strong>$32$</strong>.<br/>' +
      '• <strong>(c)</strong> With $I = ct$: $P(t) = k(ct)^5 = kc^5 t^5$. Differentiating with respect to $t$:<br/>' +
      '$$\\frac{dP}{dt} = 5kc^5 t^4 = 5kcI^4$$'
  },
  {
    id: 'ee19-q5',
    numberLabel: 'Q5',
    year: '18 Batch · 2019',
    unit: 'AC Fundamentals',
    section: 'Structured Questions',
    layoutTag: 'Structured · Waveform Diagram · 8 Sub-Parts',
    kind: 'structured',
    text: 'Consider the three sinusoidal voltage waveforms $A$, $B$, and $C$ shown in the figure below.',
    diagram: 'ee19-q5-waves',
    diagramLabel: 'Three sinusoidal voltage waveforms A, B, and C',
    subParts: [
      { label: '(1)', text: 'Are these waves alternating?' },
      { label: '(2)', text: 'What is the period of the wave?' },
      { label: '(3)', text: 'What is the frequency of the wave?' },
      { label: '(4)', text: 'What is the angular frequency of the wave?' },
      { label: '(5)', text: 'What is the peak value of the wave?' },
      { label: '(6)', text: 'What is the mean value of the wave?' },
      { label: '(7)', text: 'Which wave is leading with respect to $B$?' },
      { label: '(8)', text: 'Which wave is lagging with respect to $B$?' }
    ],
    opts: [],
    ans: -1,
    exp:
      '<strong>(1)</strong> <strong>Yes</strong>, they are alternating waveforms because they periodically reverse polarity (positive and negative half-cycles) with zero DC offset.<br/>' +
      '<strong>(2)</strong> Period: $T = 0.02\\text{ s}$ ($20\\text{ ms}$), since one full cycle of wave $B$ spans from $t = 0$ to $t = 0.02\\text{ s}$.<br/>' +
      '<strong>(3)</strong> Frequency: $f = \\dfrac{1}{T} = \\dfrac{1}{0.02} = 50\\text{ Hz}$.<br/>' +
      '<strong>(4)</strong> Angular frequency: $\\omega = 2\\pi f = 2\\pi(50) = 100\\pi \\approx 314.16\\text{ rad/s}$.<br/>' +
      '<strong>(5)</strong> Peak value: $V_m = 10\\text{ V}$.<br/>' +
      '<strong>(6)</strong> Mean (average) value over a full cycle is <strong>$0\\text{ V}$</strong>. (If taken over a half-cycle, $V_{\\text{avg,half}} = \\dfrac{2V_m}{\\pi} = \\dfrac{20}{\\pi} \\approx 6.37\\text{ V}$.)<br/>' +
      '<strong>(7)</strong> Wave <strong>$A$</strong> reaches its peaks and zero crossings earlier in time than $B$, so <strong>$A$ leads $B$</strong>.<br/>' +
      '<strong>(8)</strong> Wave <strong>$C$</strong> reaches its peaks and zero crossings later in time than $B$, so <strong>$C$ lags $B$</strong>.'
  },
  {
    id: 'ee19-q8',
    numberLabel: 'Q8',
    year: '18 Batch · 2019',
    unit: 'AC Circuits',
    section: 'Structured Questions',
    layoutTag: 'Structured · Circuit Diagram · Parallel RL Motor Model',
    kind: 'structured',
    text: 'An AC motor is connected to a $240\\text{ V} / 50\\text{ Hz}$ voltage source as shown below. Answer the following questions.',
    diagram: 'ee19-q8-rl',
    diagramLabel: 'Parallel R-L equivalent circuit of AC motor on 240 V, 50 Hz supply',
    subParts: [
      {
        label: '(i)',
        text: 'Express the impedance $Z$ in terms of $R$ and $L$.'
      },
      {
        label: '(ii)',
        text: 'Find the magnitude of $Z$ in terms of $R$ and $L$.'
      },
      {
        label: '(iii)',
        text: 'Find the magnitude of impedance $|Z|$ using the given data.'
      },
      {
        label: '(iv)',
        text: 'If $R = 10\\ \\Omega$, find the inductance $L$.'
      }
    ],
    opts: [],
    ans: -1,
    exp:
      '<strong>(i) Complex impedance $Z$:</strong><br/>' +
      'For $R$ and $L$ in parallel, with $Z_R = R$ and $Z_L = j\\omega L$:<br/>' +
      '$$Z = \\frac{R \\cdot j\\omega L}{R + j\\omega L} = \\frac{R\\omega^2 L^2 + j\\omega L R^2}{R^2 + \\omega^2 L^2}$$<br/>' +
      '<strong>(ii) Magnitude $|Z|$ in terms of $R$ and $L$:</strong><br/>' +
      '$$|Z| = \\frac{|j\\omega L R|}{|R + j\\omega L|} = \\frac{\\omega L R}{\\sqrt{R^2 + \\omega^2 L^2}}$$<br/>' +
      '<strong>(iii) Magnitude $|Z|$ using given data:</strong><br/>' +
      'With $f = 50\\text{ Hz}$, $\\omega = 2\\pi(50) = 100\\pi\\text{ rad/s}$.<br/>' +
      '<em>Note:</em> In the handwritten copy of the exam paper, the supply current $I$ was omitted. When supply current $I$ is given, $|Z| = \\dfrac{V}{I} = \\dfrac{240}{I}\\ \\Omega$.<br/><br/>' +
      '<strong>(iv) Inductance $L$ for $R = 10\\ \\Omega$:</strong><br/>' +
      'Squaring $|Z| = \\dfrac{\\omega L R}{\\sqrt{R^2 + \\omega^2 L^2}}$ and solving for $L$ gives:<br/>' +
      '$$L = \\frac{R\\,|Z|}{\\omega\\sqrt{R^2 - |Z|^2}} = \\frac{10\\,|Z|}{100\\pi\\sqrt{100 - |Z|^2}}$$' +
      'Substituting the numerical value of $|Z| = 240/I$ (with $|Z| < 10\\ \\Omega$) yields $L$ in henries.'
  },
  {
    id: 'ee19-q10',
    numberLabel: 'Q10',
    year: '18 Batch · 2019',
    unit: 'AC Circuits & Power Factor Correction',
    section: 'Structured Questions',
    layoutTag: 'Structured · Circuit Diagram · Nested Sub-Parts · Parallel RL + PF Correction',
    kind: 'structured',
    text: 'The parallel circuit shown below ($L = 9\\text{ mH}$ and $R = 4\\ \\Omega$) is connected to a $240\\angle 50^\\circ\\text{ V}$, $50\\text{ Hz}$ supply.',
    diagram: 'ee19-q10-rl',
    diagramLabel: 'Parallel 9 mH inductor and 4 Ω resistor network',
    subParts: [
      {
        label: '(i)',
        text: 'What is the inductive reactance ($X_L$) of the inductor?'
      },
      {
        label: '(ii)',
        text: 'Find the total impedance of the circuit.'
      },
      {
        label: '(iii)',
        text: 'What is the current in the circuit?'
      },
      {
        label: '(iv)',
        text: 'Determine the power factor:',
        children: [
          { label: '(a)', text: 'What is the power factor of the circuit?' },
          { label: '(b)', text: 'Is the power factor leading or lagging?' }
        ]
      },
      {
        label: '(v)',
        text: 'A capacitor $C$ is connected in parallel to the above circuit. What is the total impedance of the circuit? ($C$ can be included in your answer.)'
      },
      {
        label: '(vi)',
        text: 'If the power factor is made $0.95$ (lagging):',
        children: [
          { label: '(a)', text: 'Find the capacitance $C$.' },
          { label: '(b)', text: 'What is the resonance frequency?' }
        ]
      }
    ],
    opts: [],
    ans: -1,
    exp:
      '<strong>(i) Inductive reactance:</strong><br/>' +
      '$$\\omega = 2\\pi f = 2\\pi(50) = 100\\pi \\approx 314.16\\text{ rad/s}$$' +
      '$$X_L = \\omega L = 100\\pi \\times 9 \\times 10^{-3} = 0.9\\pi \\approx 2.827\\ \\Omega$$<br/>' +
      '<strong>(ii) Total impedance:</strong><br/>' +
      '$$Z = \\frac{R \\cdot jX_L}{R + jX_L} = \\frac{4 \\times j2.8274}{4 + j2.8274} \\approx 1.333 + j1.885\\ \\Omega = 2.309\\angle 54.75^\\circ\\ \\Omega$$<br/>' +
      '<strong>(iii) Supply current:</strong><br/>' +
      '$$I = \\frac{V}{Z} = \\frac{240\\angle 50^\\circ}{2.3089\\angle 54.75^\\circ} \\approx 103.95\\angle -4.75^\\circ\\text{ A}$$<br/>' +
      '<strong>(iv) Power factor:</strong><br/>' +
      '• <strong>(a)</strong> $\\text{pf} = \\cos(54.75^\\circ) \\approx 0.577$.<br/>' +
      '• <strong>(b)</strong> <strong>Lagging</strong> (inductive circuit; current lags voltage by $54.75^\\circ$).<br/><br/>' +
      '<strong>(v) Total impedance with parallel capacitor $C$:</strong><br/>' +
      'The total admittance is $Y = \\dfrac{1}{R} + j\\left(\\omega C - \\dfrac{1}{\\omega L}\\right)$, so:<br/>' +
      '$$Z_{\\text{new}} = \\frac{1}{\\frac{1}{R} + j\\left(\\omega C - \\frac{1}{\\omega L}\\right)} = \\frac{1}{0.25 + j(100\\pi C - 0.3537)}\\ \\Omega$$<br/>' +
      '<strong>(vi) Power factor corrected to $0.95$ lagging:</strong><br/>' +
      '• <strong>(a)</strong> New phase angle $\\phi_{\\text{new}} = \\cos^{-1}(0.95) = 18.195^\\circ$, so $\\tan\\phi_{\\text{new}} = 0.3287$.<br/>' +
      'Since $\\tan\\phi_{\\text{new}} = \\dfrac{\\frac{1}{X_L} - \\omega C}{1/R} = R\\left(\\dfrac{1}{X_L} - \\omega C\\right)$:<br/>' +
      '$$\\omega C = \\frac{1}{2.8274} - \\frac{0.3287}{4} = 0.35368 - 0.08217 = 0.27151\\text{ S}$$' +
      '$$C = \\frac{0.27151}{100\\pi} \\approx 864.2\\ \\mu\\text{F}$$' +
      '(For $0.95$ leading, $C \\approx 1387.4\\ \\mu\\text{F}$.)<br/>' +
      '• <strong>(b)</strong> Resonance frequency (for $C = 864.2\\ \\mu\\text{F}$):<br/>' +
      '$$f_r = \\frac{1}{2\\pi\\sqrt{LC}} = \\frac{1}{2\\pi\\sqrt{9\\times 10^{-3} \\times 864.23\\times 10^{-6}}} \\approx 57.07\\text{ Hz}$$'
  },
  {
    id: 'ee19-q11',
    numberLabel: 'Q11',
    year: '18 Batch · 2019',
    unit: 'AC Circuits & Admittance',
    section: 'Structured Questions',
    layoutTag: 'Structured · Nested Sub-Parts · Parallel Impedances & Admittance',
    kind: 'structured',
    text: 'Three impedances $Z_1 = (10 + j12)\\ \\Omega$, $Z_2 = (8 - j3)\\ \\Omega$, and $Z_3 = (15 + j10)\\ \\Omega$ are connected in parallel, and this circuit is connected to a voltage source of $20\\angle 30^\\circ\\text{ V}$.',
    subParts: [
      {
        label: '(i)',
        text: 'Calculate the admittance of each branch ($Y_1$, $Y_2$, $Y_3$) in Cartesian form.'
      },
      {
        label: '(ii)',
        text: 'Calculate the total admittance of the circuit in Cartesian form.'
      },
      {
        label: '(iii)',
        text: 'Write the total admittance of the circuit in polar form.'
      },
      {
        label: '(iv)',
        text: 'Express the total current drawn by the circuit in polar form.'
      },
      {
        label: '(v)',
        text: 'In the same phasor diagram, draw the phasors of the source voltage and the total current drawn by the circuit.'
      },
      {
        label: '(vi)',
        text: 'What is the phase angle between the source voltage and the total current drawn by the circuit?'
      },
      {
        label: '(vii)',
        text: 'Determine the power factor of the circuit:',
        children: [
          { label: '(a)', text: 'Calculate the power factor of the circuit.' },
          { label: '(b)', text: 'Is the power factor leading or lagging?' }
        ]
      }
    ],
    opts: [],
    ans: -1,
    exp:
      '<strong>(i) Branch admittances in Cartesian form:</strong><br/>' +
      '• $Y_1 = \\dfrac{1}{10 + j12} = \\dfrac{10 - j12}{10^2 + 12^2} = \\dfrac{10 - j12}{244} \\approx 0.04098 - j0.04918\\text{ S}$<br/>' +
      '• $Y_2 = \\dfrac{1}{8 - j3} = \\dfrac{8 + j3}{8^2 + 3^2} = \\dfrac{8 + j3}{73} \\approx 0.10959 + j0.04110\\text{ S}$<br/>' +
      '• $Y_3 = \\dfrac{1}{15 + j10} = \\dfrac{15 - j10}{15^2 + 10^2} = \\dfrac{15 - j10}{325} \\approx 0.04615 - j0.03077\\text{ S}$<br/><br/>' +
      '<strong>(ii) Total admittance in Cartesian form:</strong><br/>' +
      '$$Y_{\\text{total}} = Y_1 + Y_2 + Y_3 = (0.04098 + 0.10959 + 0.04615) + j(-0.04918 + 0.04110 - 0.03077)$$' +
      '$$Y_{\\text{total}} \\approx 0.19673 - j0.03885\\text{ S}$$<br/>' +
      '<strong>(iii) Total admittance in polar form:</strong><br/>' +
      '$$|Y_{\\text{total}}| = \\sqrt{0.19673^2 + (-0.03885)^2} \\approx 0.20053\\text{ S}, \\quad \\theta_Y = \\tan^{-1}\\!\\left(\\frac{-0.03885}{0.19673}\\right) \\approx -11.17^\\circ$$' +
      '$$Y_{\\text{total}} \\approx 0.2005\\angle -11.17^\\circ\\text{ S}$$<br/>' +
      '<strong>(iv) Total current in polar form:</strong><br/>' +
      '$$I_{\\text{total}} = V \\cdot Y_{\\text{total}} = (20\\angle 30^\\circ)(0.20053\\angle -11.17^\\circ) \\approx 4.011\\angle 18.83^\\circ\\text{ A}$$<br/>' +
      '<strong>(v) Phasor diagram:</strong><br/>' +
      'Draw $V = 20\\text{ V}$ at $+30^\\circ$ from the positive real axis, and $I_{\\text{total}} = 4.011\\text{ A}$ at $+18.83^\\circ$ (clockwise by $11.17^\\circ$ behind $V$).<br/><br/>' +
      '<strong>(vi) Phase angle between $V$ and $I_{\\text{total}}$:</strong><br/>' +
      '$$\\phi = 30^\\circ - 18.83^\\circ = 11.17^\\circ$$<br/>' +
      '<strong>(vii) Power factor:</strong><br/>' +
      '• <strong>(a)</strong> $\\text{pf} = \\cos(11.17^\\circ) \\approx 0.981$.<br/>' +
      '• <strong>(b)</strong> <strong>Lagging</strong>, because the total current lags the source voltage by $11.17^\\circ$ (net inductive admittance).'
  },
  {
    id: 'ee19-q12',
    numberLabel: 'Q12',
    year: '18 Batch · 2019',
    unit: 'Transient Analysis',
    section: 'Structured Questions',
    layoutTag: 'Structured · 2 Diagrams + Data Table · Series RLC Transient',
    kind: 'structured',
    text: 'In order to test the transient behavior of a series $R, L, C$ circuit, a DC voltage source $V_s$ is applied to the circuit by suddenly closing a switch at $t = 0$ as shown below. The capacitor is uncharged before the closure of the switch.',
    diagram: 'ee19-q12-rlc',
    diagramLabel: 'Series RLC circuit with DC source Vs and switch closing at t = 0',
    subParts: [
      {
        label: '(1)',
        text: 'Write the differential equation governing the capacitor voltage $V_c(t)$ (show that $V_s u(t) = LC\\dfrac{d^2 V_c(t)}{dt^2} + RC\\dfrac{dV_c(t)}{dt} + V_c(t)$, where $u(t)$ is the unit step function).'
      },
      {
        label: '(2)',
        text: 'Give the characteristic (complementary function) equation in the form $s^2 + 2\\zeta\\omega_0 s + \\omega_0^2 = 0$, where $\\zeta$ and $\\omega_0$ respectively are the damping factor and the undamped natural frequency, and express $\\zeta$ and $\\omega_0$ in terms of $R$, $L$, and $C$.'
      },
      {
        label: '(3)',
        text: 'The test is repeated for different values of $R$ keeping the source voltage and other circuit parameters constant as $V_s = 10\\text{ V}$, $L = 10\\text{ mH}$, $C = 1\\ \\mu\\text{F}$. Complete the following table.',
        dataTable: {
          headers: ['R (Ω)', 'Damping factor (ζ)', 'Response (underdamped / critically damped / overdamped)'],
          rows: [
            ['100', '', ''],
            ['200', '', ''],
            ['300', '', '']
          ]
        }
      },
      {
        label: '(4)',
        text: 'Capacitor voltage $V_c(t)$ versus $t$ for circuit resistance values $R = 100\\ \\Omega, 200\\ \\Omega, 300\\ \\Omega$ are given in the following figure. Identify the resistance $R$ related to each waveform.',
        diagram: 'ee19-q12-curves',
        diagramLabel: 'Capacitor voltage step response curves for R = 100 Ω, 200 Ω, and 300 Ω'
      }
    ],
    opts: [],
    ans: -1,
    exp:
      '<strong>(1) Governing differential equation:</strong><br/>' +
      'By KVL for $t \\ge 0$: $V_s u(t) = L\\dfrac{di}{dt} + Ri + V_c(t)$.<br/>' +
      'Since $i(t) = C\\dfrac{dV_c(t)}{dt}$, substituting gives:<br/>' +
      '$$LC\\frac{d^2 V_c(t)}{dt^2} + RC\\frac{dV_c(t)}{dt} + V_c(t) = V_s u(t)$$<br/>' +
      '<strong>(2) Characteristic equation:</strong><br/>' +
      'Dividing by $LC$: $\\dfrac{d^2 V_c}{dt^2} + \\dfrac{R}{L}\\dfrac{dV_c}{dt} + \\dfrac{1}{LC}V_c = \\dfrac{V_s}{LC}u(t)$.<br/>' +
      'The complementary characteristic equation is $s^2 + \\dfrac{R}{L}s + \\dfrac{1}{LC} = 0$, matching $s^2 + 2\\zeta\\omega_0 s + \\omega_0^2 = 0$ with:<br/>' +
      '$$\\omega_0 = \\frac{1}{\\sqrt{LC}}, \\qquad \\zeta = \\frac{R}{2}\\sqrt{\\frac{C}{L}}$$<br/>' +
      '<strong>(3) Damping table for $L = 10\\text{ mH}$, $C = 1\\ \\mu\\text{F}$:</strong><br/>' +
      'First, $\\omega_0 = \\dfrac{1}{\\sqrt{10^{-2} \\times 10^{-6}}} = 10{,}000\\text{ rad/s}$ and $\\sqrt{\\dfrac{C}{L}} = \\sqrt{\\dfrac{10^{-6}}{10^{-2}}} = 0.01\\ \\Omega^{-1}$, so $\\zeta = \\dfrac{R}{200}$.<br/>' +
      '• $R = 100\\ \\Omega$: $\\zeta = 0.50 < 1$ $\\rightarrow$ <strong>Underdamped</strong><br/>' +
      '• $R = 200\\ \\Omega$: $\\zeta = 1.00$ $\\rightarrow$ <strong>Critically damped</strong><br/>' +
      '• $R = 300\\ \\Omega$: $\\zeta = 1.50 > 1$ $\\rightarrow$ <strong>Overdamped</strong><br/><br/>' +
      '<strong>(4) Waveform identification:</strong><br/>' +
      '• <strong>Dashed curve</strong> (overshoots $10\\text{ V}$ and oscillates): <strong>$R = 100\\ \\Omega$</strong> (underdamped)<br/>' +
      '• <strong>Solid curve</strong> (fastest rise without overshoot): <strong>$R = 200\\ \\Omega$</strong> (critically damped)<br/>' +
      '• <strong>Dotted curve</strong> (slowest, sluggish rise without overshoot): <strong>$R = 300\\ \\Omega$</strong> (overdamped)'
  },
  {
    id: 'ee19-q13',
    numberLabel: 'Q13',
    year: '18 Batch · 2019',
    unit: 'Electrical Measurements & Instrumentation',
    section: 'Structured Questions',
    layoutTag: 'Structured · 2 Diagrams · Nested Sub-Parts · AC Bridge & Wattmeter',
    kind: 'structured',
    text: 'Consider the AC bridge circuit diagram shown below, followed by questions on electrical measuring instruments.',
    diagram: 'ee19-q13-bridge',
    diagramLabel: 'AC bridge circuit with impedances Z1, Z2, Z3, Z4 and null detector D',
    subParts: [
      {
        label: '(1)',
        text: 'Why is this measuring method known as the null-deflection method?'
      },
      {
        label: '(2)',
        text: 'Write down the relationship between $Z_1$, $Z_2$, $Z_3$, and $Z_4$ at the balance condition.'
      },
      {
        label: '(3)',
        text: 'Take $Z_1 = R_1 + j\\omega L_1$, $Z_2 = R_2$, $Z_3 = R_3$, and $Z_4 = R_4 + \\dfrac{1}{j\\omega C_4}$, where $\\omega = 2\\pi f$ and $f$ is the frequency of the AC supply. Assume that $R_2, R_3, R_4$ are known resistors and $C_4$ is a known capacitor.',
        children: [
          {
            label: '(a)',
            text: 'Write down the necessary equations to solve the above bridge circuit assuming the balance condition.'
          },
          {
            label: '(b)',
            text: 'Using part (a) above, derive an expression for the unknown resistor $R_1$ and the unknown inductor $L_1$.'
          }
        ]
      },
      {
        label: '(4)',
        text: 'What is the role of the deflecting torque and the controlling torque of an indicating instrument?'
      },
      {
        label: '(5)',
        text: 'List two main differences between a permanent magnet moving coil (PMMC) meter and a dynamometer type measuring instrument.'
      },
      {
        label: '(6)',
        text: 'State why an induction type measuring instrument is suitable for measuring only alternating quantities.'
      },
      {
        label: '(7)',
        text: 'Consider the wattmeter connection shown below. Give an expression for the error associated with the wattmeter reading. All symbols have their usual meaning.',
        diagram: 'ee19-q13-wattmeter',
        diagramLabel: 'Wattmeter connection with current coil resistance rc and pressure coil resistance Rp'
      },
      {
        label: '(8)',
        text: 'Suppose that a wattmeter has been connected across the load as shown in the above figure. Determine the wattmeter reading if the supply voltage is $v = 200\\cos(1000t)\\text{ V}$ and the load current is $i = 40\\cos(1000t - \\pi/3)\\text{ A}$.'
      },
      {
        label: '(9)',
        text: 'Assume that a single-phase AC energy meter has a meter constant of $400\\text{ rev/kWh}$. What is the meaning of this?'
      }
    ],
    opts: [],
    ans: -1,
    exp:
      '<strong>(1) Null-deflection method:</strong><br/>' +
      'The bridge arms are adjusted until the detector $D$ reads <strong>zero</strong> (null deflection), meaning zero current flows through $D$ and the two nodes are at equal potential. Because no current is drawn by the detector at balance, loading error is eliminated.<br/><br/>' +
      '<strong>(2) Balance condition:</strong><br/>' +
      '$$Z_1 Z_4 = Z_2 Z_3$$<br/>' +
      '<strong>(3) Hay bridge derivation:</strong><br/>' +
      '• <strong>(a)</strong> Substituting into $Z_1 Z_4 = Z_2 Z_3$:<br/>' +
      '$$(R_1 + j\\omega L_1)\\left(R_4 - \\frac{j}{\\omega C_4}\\right) = R_2 R_3$$' +
      '$$\\left(R_1 R_4 + \\frac{L_1}{C_4}\\right) + j\\left(\\omega L_1 R_4 - \\frac{R_1}{\\omega C_4}\\right) = R_2 R_3$$' +
      'Equating real and imaginary parts gives the two balance equations:<br/>' +
      '1) $R_1 R_4 + \\dfrac{L_1}{C_4} = R_2 R_3$ &nbsp; and &nbsp; 2) $\\omega L_1 R_4 - \\dfrac{R_1}{\\omega C_4} = 0$.<br/>' +
      '• <strong>(b)</strong> From (2), $R_1 = \\omega^2 C_4 R_4 L_1$. Substituting into (1):<br/>' +
      '$$L_1\\left(\\omega^2 C_4 R_4^2 + \\frac{1}{C_4}\\right) = R_2 R_3 \\implies L_1 = \\frac{R_2 R_3 C_4}{1 + \\omega^2 C_4^2 R_4^2}$$' +
      '$$R_1 = \\frac{\\omega^2 C_4^2 R_2 R_3 R_4}{1 + \\omega^2 C_4^2 R_4^2}$$<br/>' +
      '<strong>(4) Deflecting &amp; controlling torque:</strong><br/>' +
      '• <strong>Deflecting torque ($T_d$):</strong> Moves the pointer away from zero in proportion to the electrical quantity being measured.<br/>' +
      '• <strong>Controlling torque ($T_c$):</strong> Opposes $T_d$ and increases with deflection so the pointer settles at a definite steady reading ($T_d = T_c$), and returns the pointer to zero when the supply is removed.<br/><br/>' +
      '<strong>(5) PMMC vs Dynamometer:</strong><br/>' +
      '1. PMMC uses a permanent magnet (measures <strong>DC only</strong>, linear scale); dynamometer uses fixed air-core coils (measures <strong>both AC and DC</strong>, square-law scale for ammeters/voltmeters).<br/>' +
      '2. PMMC has higher sensitivity and lower power consumption; dynamometer has lower torque-to-weight ratio and higher power consumption.<br/><br/>' +
      '<strong>(6) Induction-type instruments:</strong><br/>' +
      'They operate by electromagnetic induction (eddy currents induced in a rotating disc by alternating magnetic fluxes). A constant DC flux produces no time-varying magnetic field ($d\\Phi/dt = 0$), hence no induced eddy currents and no deflecting torque.<br/><br/>' +
      '<strong>(7) Wattmeter connection error:</strong><br/>' +
      'The pressure coil is connected on the supply side (across $V = V_{\\text{load}} + I r_c$), while the current coil carries the exact load current $I$. Thus the wattmeter measures $P_{\\text{load}} + I^2 r_c$, giving an error of <strong>$+I^2 r_c$</strong>.<br/><br/>' +
      '<strong>(8) Wattmeter reading:</strong><br/>' +
      'With $V_m = 200\\text{ V}$, $I_m = 40\\text{ A}$, and phase angle $\\phi = \\pi/3 = 60^\\circ$:<br/>' +
      '$$P = \\frac{1}{2} V_m I_m \\cos\\phi = \\frac{1}{2}(200)(40)\\cos(60^\\circ) = 2000\\text{ W} = 2\\text{ kW}$$<br/>' +
      '<strong>(9) Meter constant $400\\text{ rev/kWh}$:</strong><br/>' +
      'It means the rotating aluminium disc of the energy meter completes <strong>$400$ full revolutions</strong> for every <strong>$1\\text{ kWh}$</strong> ($3.6\\text{ MJ}$) of electrical energy consumed.'
  },
  {
    id: 'ee19-q14',
    numberLabel: 'Q14',
    year: '18 Batch · 2019',
    unit: 'Domestic Installations & Electrical Safety',
    section: 'Structured Questions',
    layoutTag: 'Structured · 6 Sub-Parts · Protection & TT Earthing',
    kind: 'structured',
    text: 'Answer the following questions on domestic electrical installations, protection devices, and earthing arrangements.',
    subParts: [
      {
        label: '(i)',
        text: 'What is the meaning of overloading in a domestic installation? What is the impact of overloading on the system?'
      },
      {
        label: '(ii)',
        text: 'Why is it preferable to use a miniature circuit breaker (MCB) rather than a re-wireable fuse in an installation?'
      },
      {
        label: '(iii)',
        text: 'Explain briefly how an RCCB (Residual Current Circuit Breaker) works.'
      },
      {
        label: '(iv)',
        text: 'Sketch a schematic diagram including all the components involved between the service cables and the distribution box in a single-phase domestic installation. Clearly indicate which components belong to the utility and which belong to the consumer.'
      },
      {
        label: '(v)',
        text: 'What do you mean by the two letters in a “TT” earthing arrangement?'
      },
      {
        label: '(vi)',
        text: 'Draw a schematic diagram to show the TT earthing system of a three-phase system.'
      }
    ],
    opts: [],
    ans: -1,
    exp:
      '<strong>(i) Overloading &amp; its impact:</strong><br/>' +
      'Overloading occurs when the total current drawn by connected appliances exceeds the rated current-carrying capacity of the cables or protective device. Impacts include excessive $I^2 R$ heating, insulation degradation/melting, voltage drop, nuisance tripping, and fire hazards.<br/><br/>' +
      '<strong>(ii) MCB vs re-wireable fuse:</strong><br/>' +
      'An MCB can be quickly reset by flipping a switch (no fuse wire replacement), provides accurate and repeatable thermal/magnetic tripping characteristics, cannot be tampered with using oversized wire, and clearly indicates a tripped state.<br/><br/>' +
      '<strong>(iii) How an RCCB works:</strong><br/>' +
      'Both the live (L) and neutral (N) conductors pass through a toroidal core balance current transformer (CBCT). Under healthy conditions $I_L = I_N$, so net magnetic flux is zero. During an earth-leakage fault, $I_L \\neq I_N$; the residual current ($I_\\Delta = I_L - I_N$, typically $\\ge 30\\text{ mA}$) creates a net flux that induces a voltage in the sensing coil, energizing a trip relay to disconnect the supply rapidly.<br/><br/>' +
      '<strong>(iv) Single-phase service entry schematic:</strong><br/>' +
      '• <strong>Utility side:</strong> Service cable (L &amp; N) $\\rightarrow$ Service cut-out (main fuse) $\\rightarrow$ Energy meter (kWh meter).<br/>' +
      '• <strong>Consumer side:</strong> Main isolator switch (DP) $\\rightarrow$ RCCB (earth-leakage protection) $\\rightarrow$ Distribution box (busbar + branch MCBs for lighting, sockets, etc.) + Earth bar connected to consumer’s earth electrode.<br/><br/>' +
      '<strong>(v) Meaning of “TT” earthing:</strong><br/>' +
      '• First <strong>T</strong> (<em>Terre</em>): The supply transformer neutral (star point) is directly connected to earth.<br/>' +
      '• Second <strong>T</strong> (<em>Terre</em>): The exposed conductive parts of the consumer’s installation are connected to a separate, independent local earth electrode.<br/><br/>' +
      '<strong>(vi) Three-phase TT earthing schematic:</strong><br/>' +
      'Show the 3-phase star-connected supply transformer with its neutral point N earthed directly at the source, feeding L1, L2, L3, and N lines to the consumer’s 3-phase load/equipment, whose metallic enclosures are bonded to a separate local earth electrode via the protective earth (PE) conductor.'
  }
];
