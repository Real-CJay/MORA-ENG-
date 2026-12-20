import type { PlaygroundQuestion } from '../types';

export const EE1040_2017_QUESTIONS: PlaygroundQuestion[] = [
  {
    id: 'ee17-q1',
    numberLabel: 'Q1',
    year: '16 Batch · May 2017',
    unit: 'SI Units & Fundamentals',
    section: 'Structured Examination · EE1012',
    layoutTag: 'Structured · SI Unit Symbols',
    kind: 'structured',
    marks: '3 marks',
    text: 'Give the SI Unit symbols for the following quantities.',
    subParts: [
      { label: '(i)', text: 'Torque' },
      { label: '(ii)', text: 'Luminous efficacy' },
      { label: '(iii)', text: 'Reactive power' },
    ],
    opts: [],
    ans: -1,
    exp:
      '<strong>(i)</strong> Torque: $\\text{N}\\cdot\\text{m}$ (or $\\text{Nm}$)<br/>' +
      '<strong>(ii)</strong> Luminous efficacy: $\\text{lm/W}$<br/>' +
      '<strong>(iii)</strong> Reactive power: $\\text{var}$ (volt-ampere reactive)',
  },
  {
    id: 'ee17-q2',
    numberLabel: 'Q2',
    year: '16 Batch · May 2017',
    unit: 'SI Units & Fundamentals',
    section: 'Structured Examination · EE1012',
    layoutTag: 'Structured + Table · SI Units',
    kind: 'structured',
    marks: '6 marks',
    text: 'Write the unit name and the symbol of the SI unit used to measure the following quantities.',
    dataTable: {
      headers: ['Quantity', 'Unit Name', 'Symbol'],
      rows: [
        ['Capacitance', '—', '—'],
        ['Capacitive reactance', '—', '—'],
        ['Apparent power', '—', '—'],
      ],
    },
    opts: [],
    ans: -1,
    exp:
      '<strong>Capacitance:</strong> Farad, $\\text{F}$<br/>' +
      '<strong>Capacitive reactance:</strong> Ohm, $\\Omega$<br/>' +
      '<strong>Apparent power:</strong> Volt-ampere, $\\text{VA}$',
  },
  {
    id: 'ee17-q3',
    numberLabel: 'Q3',
    year: '16 Batch · May 2017',
    unit: 'Power Generation & Distribution',
    section: 'Structured Examination · EE1012',
    layoutTag: 'Structured · Power Systems & Renewables',
    kind: 'structured',
    marks: '13 marks',
    text: 'Answer the following questions on power generation, transmission, and distribution.',
    subParts: [
      { label: '(i)', text: 'What are the typical voltages used for medium level power distribution in Sri Lanka?' },
      { label: '(ii)', text: 'Give reasons to have low line current in long distance power transmission.' },
      { label: '(iii)', text: 'Name renewable energy sources that can be used for rural electrification.' },
      { label: '(iv)', text: 'What are the disadvantages of thermal power plants?' },
      { label: '(v)', text: 'State an advantage of using solar cells for electricity generation.' },
      { label: '(vi)', text: 'What kind of turbine is used when generating electricity from biomass?' },
      { label: '(vii)', text: 'What are the potential sites for OTEC in Sri Lanka?' },
    ],
    opts: [],
    ans: -1,
    exp:
      '<strong>(i)</strong> $11\\text{ kV}$ and $33\\text{ kV}$.<br/>' +
      '<strong>(ii)</strong> Transmission line power loss is $P_{\\text{loss}} = I^2 R$ and voltage drop is $IZ$. Keeping line current $I$ low (by transmitting at high voltage) greatly reduces $I^2 R$ losses, minimizes voltage drop, and allows smaller, lighter, and cheaper conductor cross-sections.<br/>' +
      '<strong>(iii)</strong> Solar PV, wind power, mini/micro-hydro, and biomass (biogas/dendro).<br/>' +
      '<strong>(iv)</strong> Environmental pollution (greenhouse gases and particulates), high fuel and operating costs, reliance on finite/imported fossil fuels, and relatively low overall thermal efficiency.<br/>' +
      '<strong>(v)</strong> Clean/pollution-free operation with no moving parts, low maintenance, and abundant renewable sunlight.<br/>' +
      '<strong>(vi)</strong> Steam turbine (direct combustion) or gas turbine (biomass gasification).<br/>' +
      '<strong>(vii)</strong> Deep-water coastal sites with steep continental shelf drops such as Trincomalee, Mannar, and Unawatuna (southern coast).',
  },
  {
    id: 'ee17-q4',
    numberLabel: 'Q4',
    year: '16 Batch · May 2017',
    unit: 'Illumination',
    section: 'Structured Examination · EE1012',
    layoutTag: 'Structured · Lighting Sources',
    kind: 'structured',
    marks: '3 marks',
    text: 'Answer the following questions on electric lamps.',
    subParts: [
      { label: '(i)', text: 'Give two disadvantages of incandescent type light sources compared to the fluorescent type.' },
      { label: '(ii)', text: 'State why sodium lamps are widely used for street lighting.' },
    ],
    opts: [],
    ans: -1,
    exp:
      '<strong>(i)</strong> Compared to fluorescent lamps, incandescent lamps have: (1) much lower luminous efficacy (most electrical energy is wasted as heat), and (2) a significantly shorter operating lifespan.<br/>' +
      '<strong>(ii)</strong> Sodium vapour lamps have very high luminous efficacy (around $100\\text{--}150\\text{ lm/W}$), long life, and emit yellow-orange monochromatic light that penetrates fog and mist effectively with minimal glare.',
  },
  {
    id: 'ee17-q5',
    numberLabel: 'Q5',
    year: '16 Batch · May 2017',
    unit: 'Circuit Elements',
    section: 'Structured Examination · EE1012',
    layoutTag: 'Structured · Active, Passive & Sources',
    kind: 'structured',
    marks: '6 marks',
    text: 'Answer the following questions on electrical circuit elements.',
    subParts: [
      { label: '(i)', text: 'Give three examples for active circuit elements.' },
      { label: '(ii)', text: 'What is the major difference between a constant voltage source and a practical voltage source?' },
      { label: '(iii)', text: 'Give two examples for nonlinear passive circuit elements.' },
    ],
    opts: [],
    ans: -1,
    exp:
      '<strong>(i)</strong> Battery (voltage source), electric generator, current source (or transistors / operational amplifiers).<br/>' +
      '<strong>(ii)</strong> An ideal (constant) voltage source has zero internal resistance and maintains a constant terminal voltage regardless of the load current; a practical voltage source has a finite internal series resistance $r_s$, so its terminal voltage drops as load current increases ($V_t = E - I r_s$).<br/>' +
      '<strong>(iii)</strong> Semiconductor diodes (p-n junction diode), thermistors, varistors, or saturable-core inductors.',
  },
  {
    id: 'ee17-q6',
    numberLabel: 'Q6',
    year: '16 Batch · May 2017',
    unit: 'DC Transients',
    section: 'Structured Examination · EE1012',
    layoutTag: 'Structured · Series RL Transient Analysis',
    kind: 'structured',
    marks: '15 marks',
    text: 'A DC source is suddenly applied to a series RL circuit by closing the switch at $t = 0$. Using the standard notations: $V_s$ source voltage, $R$ resistance, $L$ inductance, $i(t)$ circuit current, $u(t)$ unit step function, answer the following questions.',
    subParts: [
      { label: '(i)', text: "Using Kirchhoff's voltage law, obtain a mathematical model for this circuit relating the input, $V_s$ and the circuit current, $i(t)$." },
      { label: '(ii)', text: 'Clearly showing the major steps, completely solve the above equation in part (i) for $i(t)$.' },
      { label: '(iii)', text: 'Sketch $i(t)$ versus time, $t$. Clearly show the initial and steady state values.' },
      { label: '(iv)', text: 'Sketch voltages across the resistor, $v_R(t)$ and inductor, $v_L(t)$ versus time, $t$ on the same graph. Clearly show the initial and steady state values.' },
      { label: '(v)', text: 'Obtain an expression for the energy dissipated in the resistor during the period, $0 \\le t \\le 5\\text{ s}$. Assume that $R$, $L$ and $V_s$ are in ohm, henry, and volt respectively.' },
    ],
    opts: [],
    ans: -1,
    exp:
      '<strong>(i)</strong> By KVL around the loop:<br/>' +
      '$$V_s u(t) = R i(t) + L\\frac{di(t)}{dt}$$' +
      '<strong>(ii)</strong> For $t \\ge 0$, $u(t) = 1$. Particular (steady-state) solution: $i_p(t) = \\frac{V_s}{R}$. Complementary solution from $Lp + R = 0 \\implies p = -\\frac{R}{L}$: $i_c(t) = A e^{-(R/L)t}$.<br/>' +
      'Total solution: $i(t) = \\frac{V_s}{R} + A e^{-(R/L)t}$. With zero initial inductor current $i(0^+) = 0 \\implies A = -\\frac{V_s}{R}$, giving:<br/>' +
      '$$i(t) = \\frac{V_s}{R}\\left(1 - e^{-\\frac{R}{L}t}\\right) u(t)$$' +
      '<strong>(iii)</strong> $i(t)$ starts at $i(0) = 0$ and rises exponentially with time constant $\\tau = L/R$, asymptotically approaching the steady-state value $i(\\infty) = V_s/R$.<br/>' +
      '<strong>(iv)</strong> $v_R(t) = i(t)R = V_s(1 - e^{-(R/L)t})$ rises exponentially from $0$ to $V_s$. $v_L(t) = L\\frac{di}{dt} = V_s e^{-(R/L)t}$ decays exponentially from $V_s$ at $t = 0^+$ to $0$ as $t \\to \\infty$. Both curves intersect at $v_R = v_L = V_s/2$.<br/>' +
      '<strong>(v)</strong> Energy dissipated in $R$ over $0 \\le t \\le 5\\text{ s}$:<br/>' +
      '$$E_R = \\int_0^5 i^2(t) R\\,dt = \\frac{V_s^2}{R}\\int_0^5 \\left(1 - 2e^{-\\frac{R}{L}t} + e^{-\\frac{2R}{L}t}\\right)dt$$' +
      '$$= \\frac{V_s^2}{R}\\left[t + \\frac{2L}{R}e^{-\\frac{R}{L}t} - \\frac{L}{2R}e^{-\\frac{2R}{L}t}\\right]_0^5 = \\frac{V_s^2}{R}\\left(5 - \\frac{3L}{2R} + \\frac{2L}{R}e^{-\\frac{5R}{L}} - \\frac{L}{2R}e^{-\\frac{10R}{L}}\\right)\\text{ J}$$',
  },
  {
    id: 'ee17-q7',
    numberLabel: 'Q7',
    year: '16 Batch · May 2017',
    unit: 'AC Waveforms',
    section: 'Structured Examination · EE1012',
    layoutTag: 'Structured + 2 Diagrams · Phase & Waveform Mean',
    kind: 'structured',
    marks: '5 marks',
    text: 'Answer both parts (a) and (b) based on the given voltage waveforms.',
    subParts: [
      {
        label: '(a)',
        text: 'Consider the three sinusoidal voltage waveforms A, B, and C shown below.',
        diagram: 'ee17-q7a-waves',
        diagramLabel: 'Three sinusoidal waveforms A (reference), B, and C',
        children: [
          { label: '(i)', text: 'Name the waveform that lags behind the reference waveform.' },
          { label: '(ii)', text: 'If $v(t) = V_m \\sin(\\omega t)$ represent the reference waveform write down the general equation of the waveform that lags behind the reference waveform taking $\\phi$ as the initial phase.' },
        ],
      },
      {
        label: '(b)',
        text: 'Consider the periodic waveform $v(t)$ shown below.',
        diagram: 'ee17-q7b-tri',
        diagramLabel: 'Piecewise triangular waveform v(t) vs t (μs)',
        children: [
          { label: '(i)', text: 'Is the above waveform alternating or non-alternating?' },
          { label: '(ii)', text: 'The peak value of the waveform is …' },
          { label: '(iii)', text: 'The mean value of the waveform is …' },
        ],
      },
    ],
    opts: [],
    ans: -1,
    exp:
      '<strong>(a)(i)</strong> Waveform <strong>C</strong> lags behind the reference waveform A (it reaches its zero crossings and peaks later in time).<br/>' +
      '<strong>(a)(ii)</strong> $v(t) = V_m \\sin(\\omega t - \\phi)$.<br/>' +
      '<strong>(b)(i)</strong> <strong>Alternating</strong> waveform (it reverses polarity between positive and negative values during each cycle).<br/>' +
      '<strong>(b)(ii)</strong> Peak value = $44.5\\text{ V}$ (maximum magnitude $|v(t)|_{\\max} = |-44.5| = 44.5\\text{ V}$).<br/>' +
      '<strong>(b)(iii)</strong> Over one period $T = 5\\,\\mu\\text{s}$:<br/>' +
      '$$V_{\\text{mean}} = \\frac{1}{T}\\int_0^T v(t)\\,dt = \\frac{\\frac{1}{2}(2)(22) - \\frac{1}{2}(1)(44.5)}{5} = \\frac{22 - 22.25}{5} = -0.05\\text{ V}$$',
  },
  {
    id: 'ee17-q8',
    numberLabel: 'Q8',
    year: '16 Batch · May 2017',
    unit: 'Single-Phase AC Circuits',
    section: 'Structured Examination · EE1012',
    layoutTag: 'Structured · Two-Element Series AC Circuit',
    kind: 'structured',
    marks: '14 marks',
    text: 'The source voltage and the circuit current in a two element series circuit are given by $v(t) = 40\\sin(377t + 20^\\circ)\\text{ V}$ and $i(t) = 10\\cos(377t - 38^\\circ)\\text{ A}$ respectively.',
    subParts: [
      { label: '(i)', text: 'Express $i(t)$ in the time domain in sine form.' },
      { label: '(ii)', text: 'The rms value of the voltage, $V$ is …' },
      { label: '(iii)', text: 'The rms value of the current, $I$ is …' },
      { label: '(iv)', text: 'Draw a rough sketch of the phasors of $V$ and $I$ with respect to the reference.' },
      { label: '(v)', text: 'What is the nature of the two circuit elements?' },
      { label: '(vi)', text: 'Give reasons for your answer in (v).' },
      {
        label: '(vii)',
        text: 'Express the circuit impedance in:',
        children: [
          { label: '(a)', text: 'polar form' },
          { label: '(b)', text: 'Cartesian form' },
        ],
      },
      { label: '(viii)', text: 'Find the magnitudes of the two circuit elements.' },
    ],
    opts: [],
    ans: -1,
    exp:
      '<strong>(i)</strong> Using $\\cos\\theta = \\sin(\\theta + 90^\\circ)$:<br/>' +
      '$$i(t) = 10\\sin(377t - 38^\\circ + 90^\\circ) = 10\\sin(377t + 52^\\circ)\\text{ A}$$' +
      '<strong>(ii)</strong> $V = \\frac{40}{\\sqrt{2}} = 28.28\\text{ V}$.<br/>' +
      '<strong>(iii)</strong> $I = \\frac{10}{\\sqrt{2}} = 7.07\\text{ A}$.<br/>' +
      '<strong>(iv)</strong> Phasor $\\underline{V} = 28.28\\angle 20^\\circ\\text{ V}$ lies at $+20^\\circ$ above the reference axis; phasor $\\underline{I} = 7.07\\angle 52^\\circ\\text{ A}$ lies at $+52^\\circ$ (leading $\\underline{V}$ by $32^\\circ$).<br/>' +
      '<strong>(v)</strong> A <strong>resistor ($R$)</strong> and a <strong>capacitor ($C$)</strong> in series (RC / capacitive circuit).<br/>' +
      '<strong>(vi)</strong> The current leads the voltage by $52^\\circ - 20^\\circ = 32^\\circ$, which is between $0^\\circ$ and $90^\\circ$; hence the circuit contains both resistance and capacitance.<br/>' +
      '<strong>(vii)(a)</strong> $\\underline{Z} = \\frac{\\underline{V}}{\\underline{I}} = \\frac{28.28\\angle 20^\\circ}{7.07\\angle 52^\\circ} = 4\\angle -32^\\circ\\,\\Omega$.<br/>' +
      '<strong>(vii)(b)</strong> $\\underline{Z} = 4(\\cos 32^\\circ - j\\sin 32^\\circ) = 3.392 - j2.120\\,\\Omega$.<br/>' +
      '<strong>(viii)</strong> $R = 3.392\\,\\Omega$, and $X_C = \\frac{1}{\\omega C} = 2.120\\,\\Omega \\implies C = \\frac{1}{377 \\times 2.1197} = 1.251\\text{ mF}$ ($1251\\,\\mu\\text{F}$).',
  },
  {
    id: 'ee17-q9',
    numberLabel: 'Q9',
    year: '16 Batch · May 2017',
    unit: 'Single-Phase AC Circuits',
    section: 'Structured Examination · EE1012',
    layoutTag: 'Structured · Series RLC Analysis',
    kind: 'structured',
    marks: '19 marks',
    text: 'An RLC series circuit has an unknown capacitor $C$ and a resistor $R$ connected with an inductor $L$ ($= 50\\text{ mH}$). The combination is fed by a $\\underline{V} = 48\\angle 30^\\circ\\text{ V}$, $50\\text{ Hz}$ supply. An ideal ammeter connected in series with the above circuit reads $3.0\\text{ A}$.',
    subParts: [
      {
        label: '(i)',
        text: 'Express the total impedance of the circuit in:',
        children: [
          { label: '(a)', text: 'polar form' },
          { label: '(b)', text: 'Cartesian form' },
        ],
      },
      { label: '(ii)', text: 'What is the value of $R$?' },
      { label: '(iii)', text: 'What is the value of the capacitance $C$?' },
      { label: '(iv)', text: 'Calculate the magnitude of the voltages across each circuit element: $V_R$, $V_L$, $V_C$.' },
      { label: '(v)', text: 'Draw a rough sketch of the complete phasor diagram taking current as the reference.' },
      { label: '(vi)', text: 'Is the circuit predominantly capacitive or inductive?' },
      { label: '(vii)', text: 'Express the circuit current in the time domain.' },
      { label: '(viii)', text: 'Express the supply voltage in the time domain.' },
      { label: '(ix)', text: 'What is the overall power factor of the circuit?' },
      { label: '(x)', text: 'What is the power consumed by the circuit?' },
      { label: '(xi)', text: 'What is the reactive power of the circuit?' },
    ],
    opts: [],
    ans: -1,
    exp:
      'Taking current as reference ($\\underline{I} = 3.0\\angle 0^\\circ\\text{ A}$) and $\\omega = 2\\pi(50) = 100\\pi \\approx 314.16\\text{ rad/s}$:<br/>' +
      '<strong>(i)(a)</strong> $\\underline{Z} = \\frac{48\\angle 30^\\circ}{3.0\\angle 0^\\circ} = 16\\angle 30^\\circ\\,\\Omega$.<br/>' +
      '<strong>(i)(b)</strong> $\\underline{Z} = 16(\\cos 30^\\circ + j\\sin 30^\\circ) = 13.856 + j8\\,\\Omega$.<br/>' +
      '<strong>(ii)</strong> $R = 13.856\\,\\Omega$.<br/>' +
      '<strong>(iii)</strong> $X_L = \\omega L = 100\\pi(0.05) = 15.708\\,\\Omega$. Since $X_L - X_C = 8\\,\\Omega$, $X_C = 7.708\\,\\Omega \\implies C = \\frac{1}{\\omega X_C} = 413.0\\,\\mu\\text{F}$.<br/>' +
      '<strong>(iv)</strong> $V_R = I R = 3(13.856) = 41.57\\text{ V}$, $V_L = I X_L = 3(15.708) = 47.12\\text{ V}$, $V_C = I X_C = 3(7.708) = 23.12\\text{ V}$.<br/>' +
      '<strong>(v)</strong> With $\\underline{I}$ along $0^\\circ$, $\\underline{V}_R = 41.57\\angle 0^\\circ\\text{ V}$ is in phase with $\\underline{I}$, $\\underline{V}_L = 47.12\\angle 90^\\circ\\text{ V}$ points vertically up, $\\underline{V}_C = 23.12\\angle -90^\\circ\\text{ V}$ points vertically down, and resultant $\\underline{V} = 48\\angle 30^\\circ\\text{ V}$ leads $\\underline{I}$ by $30^\\circ$.<br/>' +
      '<strong>(vi)</strong> Predominantly <strong>inductive</strong> ($X_L > X_C$, positive impedance angle $+30^\\circ$).<br/>' +
      '<strong>(vii)</strong> $i(t) = 3\\sqrt{2}\\sin(314.16t) = 4.24\\sin(314.16t)\\text{ A}$.<br/>' +
      '<strong>(viii)</strong> $v(t) = 48\\sqrt{2}\\sin(314.16t + 30^\\circ) = 67.88\\sin(314.16t + 30^\\circ)\\text{ V}$.<br/>' +
      '<strong>(ix)</strong> $\\text{pf} = \\cos 30^\\circ = 0.866$ lagging.<br/>' +
      '<strong>(x)</strong> $P = VI\\cos\\phi = 48 \\times 3 \\times \\cos 30^\\circ = 124.71\\text{ W}$.<br/>' +
      '<strong>(xi)</strong> $Q = VI\\sin\\phi = 48 \\times 3 \\times \\sin 30^\\circ = 72.0\\text{ var}$.',
  },
  {
    id: 'ee17-q10',
    numberLabel: 'Q10',
    year: '16 Batch · May 2017',
    unit: 'Series Resonance',
    section: 'Structured Examination · EE1012',
    layoutTag: 'Structured · Series RLC Resonance',
    kind: 'structured',
    marks: '10 marks',
    text: 'A series RLC circuit with $R = 3.9\\,\\Omega$, $L = 0.5\\text{ mH}$ and $C = 22\\,\\mu\\text{F}$ is connected to a $10\\text{ V}$ voltage supply of variable frequency. When the circuit is in resonance;',
    subParts: [
      { label: '(i)', text: 'The frequency of the supply is …' },
      { label: '(ii)', text: 'The total impedance of the circuit is …' },
      { label: '(iii)', text: 'The circuit current is …' },
      { label: '(iv)', text: 'The voltages across $R$, $L$ and $C$ are $V_R$, $V_L$, $V_C$.' },
      { label: '(v)', text: 'What is the phase angle between the supply voltage and the circuit current?' },
      { label: '(vi)', text: 'The apparent power of the circuit is …' },
      { label: '(vii)', text: 'The power consumed by the circuit is …' },
      { label: '(viii)', text: 'The reactive power of the circuit is …' },
    ],
    opts: [],
    ans: -1,
    exp:
      '<strong>(i)</strong> $\\omega_0 = \\frac{1}{\\sqrt{LC}} = \\frac{1}{\\sqrt{0.5\\times 10^{-3} \\times 22\\times 10^{-6}}} = 9534.63\\text{ rad/s} \\implies f_0 = \\frac{\\omega_0}{2\\pi} = 1517.48\\text{ Hz}$.<br/>' +
      '<strong>(ii)</strong> At resonance $X_L = X_C$, so $Z = R = 3.9\\,\\Omega$.<br/>' +
      '<strong>(iii)</strong> $I = \\frac{V}{R} = \\frac{10}{3.9} = 2.564\\text{ A}$.<br/>' +
      '<strong>(iv)</strong> $V_R = I R = 10\\text{ V}$; $V_L = I\\omega_0 L = 2.5641 \\times 9534.63 \\times 0.5\\times 10^{-3} = 12.22\\text{ V}$ ($+j12.22\\text{ V}$); $V_C = \\frac{I}{\\omega_0 C} = 12.22\\text{ V}$ ($-j12.22\\text{ V}$).<br/>' +
      '<strong>(v)</strong> $0^\\circ$ (supply voltage and current are in phase).<br/>' +
      '<strong>(vi)</strong> $S = VI = 10 \\times 2.564 = 25.64\\text{ VA}$.<br/>' +
      '<strong>(vii)</strong> $P = VI\\cos 0^\\circ = 25.64\\text{ W}$.<br/>' +
      '<strong>(viii)</strong> $Q = VI\\sin 0^\\circ = 0\\text{ var}$.',
  },
  {
    id: 'ee17-q11',
    numberLabel: 'Q11',
    year: '16 Batch · May 2017',
    unit: 'Parallel AC Circuits',
    section: 'Structured Examination · EE1012',
    layoutTag: 'Structured + Diagram · Three Parallel Branches',
    kind: 'structured',
    marks: '21 marks',
    text: 'Three parallel-connected loads are shown in the figure below. The impedances of branch 1, 2 and 3 are $Z_1$, $Z_2$ and $Z_3$ respectively.',
    diagram: 'ee17-q11-parallel',
    diagramLabel: 'Three parallel-connected AC branches across V = 45∠10° V',
    subParts: [
      { label: '(i)', text: 'Express the three impedances $Z_1$, $Z_2$, $Z_3$ in Cartesian form and in polar form.' },
      { label: '(ii)', text: 'Express branch currents $\\underline{I}_1$, $\\underline{I}_2$, $\\underline{I}_3$ in Cartesian form and in polar form.' },
      {
        label: '(iii)',
        text: 'The line current $I$ in:',
        children: [
          { label: '(a)', text: 'Cartesian form is …' },
          { label: '(b)', text: 'polar form is …' },
        ],
      },
      { label: '(iv)', text: 'Draw a rough sketch of the phasors $V$ and $I$.' },
      { label: '(v)', text: 'Does the circuit have a leading or a lagging power factor?' },
      { label: '(vi)', text: 'What is the overall power factor of the circuit?' },
      { label: '(vii)', text: 'Calculate the following: Power consumed, Reactive power, and Apparent power.' },
    ],
    opts: [],
    ans: -1,
    exp:
      '<strong>(i)</strong> Impedances:<br/>' +
      '• $Z_1 = 3 - j4\\,\\Omega = 5\\angle -53.13^\\circ\\,\\Omega$<br/>' +
      '• $Z_2 = j(10 - 5) = j5\\,\\Omega = 5\\angle 90^\\circ\\,\\Omega$<br/>' +
      '• $Z_3 = 6 + j8\\,\\Omega = 10\\angle 53.13^\\circ\\,\\Omega$<br/>' +
      '<strong>(ii)</strong> Branch currents with $\\underline{V} = 45\\angle 10^\\circ\\text{ V}$:<br/>' +
      '• $\\underline{I}_1 = \\frac{45\\angle 10^\\circ}{5\\angle -53.13^\\circ} = 9\\angle 63.13^\\circ\\text{ A} = 4.068 + j8.028\\text{ A}$<br/>' +
      '• $\\underline{I}_2 = \\frac{45\\angle 10^\\circ}{5\\angle 90^\\circ} = 9\\angle -80^\\circ\\text{ A} = 1.563 - j8.863\\text{ A}$<br/>' +
      '• $\\underline{I}_3 = \\frac{45\\angle 10^\\circ}{10\\angle 53.13^\\circ} = 4.5\\angle -43.13^\\circ\\text{ A} = 3.284 - j3.077\\text{ A}$<br/>' +
      '<strong>(iii)(a)</strong> $\\underline{I} = \\underline{I}_1 + \\underline{I}_2 + \\underline{I}_3 = 8.915 - j3.911\\text{ A}$.<br/>' +
      '<strong>(iii)(b)</strong> $\\underline{I} = 9.735\\angle -23.69^\\circ\\text{ A}$.<br/>' +
      '<strong>(iv)</strong> $\\underline{V} = 45\\angle 10^\\circ\\text{ V}$ lies $10^\\circ$ above the reference axis; $\\underline{I} = 9.735\\angle -23.69^\\circ\\text{ A}$ lies $23.69^\\circ$ below it (phase angle $\\phi = 33.69^\\circ$).<br/>' +
      '<strong>(v)</strong> <strong>Lagging</strong> power factor (current lags voltage by $33.69^\\circ$).<br/>' +
      '<strong>(vi)</strong> $\\text{pf} = \\cos(33.69^\\circ) = 0.832$ lagging.<br/>' +
      '<strong>(vii)</strong> $P = VI\\cos\\phi = 45(9.735)\\cos 33.69^\\circ = 364.5\\text{ W}$; $Q = VI\\sin\\phi = 243.0\\text{ var}$; $S = VI = 438.1\\text{ VA}$.',
  },
  {
    id: 'ee17-q12',
    numberLabel: 'Q12',
    year: '16 Batch · May 2017',
    unit: 'Admittance & Power Factor Correction',
    section: 'Structured Examination · EE1012',
    layoutTag: 'Structured · Admittance & PF Correction',
    kind: 'structured',
    marks: '15 marks',
    text: 'Two impedances $15 + j20\\,\\Omega$ and $17.32 + j10\\,\\Omega$ are connected in parallel across a $60\\text{ Hz}$ voltage supply given by $\\underline{V} = 98.48 + j17.36\\text{ V}$.',
    subParts: [
      {
        label: '(i)',
        text: 'Calculate the admittance of each branch in Cartesian form:',
        children: [
          { label: '(a)', text: 'Branch 1 admittance $Y_1$' },
          { label: '(b)', text: 'Branch 2 admittance $Y_2$' },
        ],
      },
      { label: '(ii)', text: 'The total admittance of the circuit in Cartesian form is …' },
      {
        label: '(iii)',
        text: 'The current drawn from the supply, $I$ in:',
        children: [
          { label: '(a)', text: 'Cartesian form is …' },
          { label: '(b)', text: 'polar form is …' },
        ],
      },
      { label: '(iv)', text: 'The supply voltage in polar form is …' },
      { label: '(v)', text: 'Draw a rough sketch of the two phasors representing $V$ and $I$.' },
      { label: '(vi)', text: 'Is the power factor of the circuit leading or lagging?' },
      { label: '(vii)', text: 'What is the power factor of the circuit?' },
      { label: '(viii)', text: 'What is the power consumed by the circuit?' },
      { label: '(ix)', text: 'The apparent power of the circuit is …' },
      { label: '(x)', text: 'The reactive power of the circuit is …' },
      { label: '(xi)', text: 'Determine the reactance in Cartesian form that will bring the power factor to unity when connected across the supply.' },
      { label: '(xii)', text: 'What is the magnitude of the passive element needed for the above?' },
    ],
    opts: [],
    ans: -1,
    exp:
      '<strong>(i)(a)</strong> $Y_1 = \\frac{1}{15 + j20} = \\frac{15 - j20}{625} = 0.024 - j0.032\\text{ S}$.<br/>' +
      '<strong>(i)(b)</strong> $Y_2 = \\frac{1}{17.32 + j10} = \\frac{17.32 - j10}{400} = 0.0433 - j0.025\\text{ S}$.<br/>' +
      '<strong>(ii)</strong> $Y = Y_1 + Y_2 = 0.0673 - j0.0570\\text{ S}$.<br/>' +
      '<strong>(iii)(a)</strong> $\\underline{I} = Y\\underline{V} = (0.0673 - j0.0570)(98.48 + j17.36) = 7.617 - j4.445\\text{ A}$.<br/>' +
      '<strong>(iii)(b)</strong> $\\underline{I} = 8.819\\angle -30.27^\\circ\\text{ A}$.<br/>' +
      '<strong>(iv)</strong> $\\underline{V} = 100\\angle 10^\\circ\\text{ V}$.<br/>' +
      '<strong>(v)</strong> $\\underline{V} = 100\\angle 10^\\circ\\text{ V}$ is $10^\\circ$ above the reference; $\\underline{I} = 8.819\\angle -30.27^\\circ\\text{ A}$ is $30.27^\\circ$ below it ($\\phi = 40.27^\\circ$).<br/>' +
      '<strong>(vi)</strong> <strong>Lagging</strong>.<br/>' +
      '<strong>(vii)</strong> $\\text{pf} = \\cos(40.27^\\circ) = 0.763$ lagging.<br/>' +
      '<strong>(viii)</strong> $P = VI\\cos\\phi = 100(8.819)\\cos 40.27^\\circ = 673.0\\text{ W}$.<br/>' +
      '<strong>(ix)</strong> $S = VI = 881.9\\text{ VA}$.<br/>' +
      '<strong>(x)</strong> $Q = VI\\sin\\phi = 570.0\\text{ var}$.<br/>' +
      '<strong>(xi)</strong> To cancel $-j0.0570\\text{ S}$, connect susceptance $Y_C = +j0.0570\\text{ S}$ in parallel, whose reactance in Cartesian form is $Z_C = \\frac{1}{j0.0570} = -j17.54\\,\\Omega$.<br/>' +
      '<strong>(xii)</strong> $C = \\frac{B_C}{2\\pi f} = \\frac{0.0570}{2\\pi(60)} = 151.2\\,\\mu\\text{F}$.',
  },
  {
    id: 'ee17-q13',
    numberLabel: 'Q13',
    year: '16 Batch · May 2017',
    unit: 'Electrical Measurements & Bridges',
    section: 'Structured Examination · EE1012',
    layoutTag: 'Structured + Diagram · AC Bridge Balance',
    kind: 'structured',
    marks: '5 marks',
    text: 'Consider the circuit diagram shown below.',
    diagram: 'ee17-q13-bridge',
    diagramLabel: 'AC impedance bridge with Z₁, Z₂, Z₃, Z₄ and null detector D',
    subParts: [
      { label: '(i)', text: 'Why is this measuring method known as a null-deflecting method?' },
      { label: '(ii)', text: 'Write down the relationship between $Z_1, Z_2, Z_3$ and $Z_4$ at the balance condition.' },
      {
        label: '(iii)',
        text: 'Take $Z_1 = R_1 + j\\omega L_1$, $Z_2 = R_2$, $Z_3 = R_3$ and $Z_4 = R_4 + \\frac{1}{j\\omega C_4}$ where $\\omega = 2\\pi f$ and $f$ is the frequency of the ac supply. Assume that $R_2, R_3, R_4$ are known resistors and $C_4$ is a known capacitor.',
        children: [
          { label: '(a)', text: 'Write down the necessary equations to solve the above bridge circuit assuming the balance condition.' },
          { label: '(b)', text: 'Using the part (a) above, derive an expression for the unknown resistor $R_1$ and the unknown inductor $L_1$.' },
        ],
      },
    ],
    opts: [],
    ans: -1,
    exp:
      '<strong>(i)</strong> At balance, the potential difference across the detector $D$ is zero, so zero current flows through $D$ and the indicator shows zero (null) deflection.<br/>' +
      '<strong>(ii)</strong> $Z_1 Z_4 = Z_2 Z_3$ (or $\\frac{Z_1}{Z_2} = \\frac{Z_3}{Z_4}$).<br/>' +
      '<strong>(iii)(a)</strong> Substituting into $Z_1 Z_4 = Z_2 Z_3$:<br/>' +
      '$$(R_1 + j\\omega L_1)\\left(R_4 - \\frac{j}{\\omega C_4}\\right) = R_2 R_3$$' +
      'Expanding and equating real and imaginary parts:<br/>' +
      '$$\\text{Real: } R_1 R_4 + \\frac{L_1}{C_4} = R_2 R_3 \\qquad \\text{Imaginary: } \\omega L_1 R_4 - \\frac{R_1}{\\omega C_4} = 0$$' +
      '<strong>(iii)(b)</strong> From the imaginary equation, $R_1 = \\omega^2 L_1 R_4 C_4$. Substituting into the real equation:<br/>' +
      '$$L_1\\left(\\omega^2 R_4^2 C_4 + \\frac{1}{C_4}\\right) = R_2 R_3 \\implies L_1 = \\frac{R_2 R_3 C_4}{1 + \\omega^2 R_4^2 C_4^2}$$' +
      '$$R_1 = \\frac{\\omega^2 C_4^2 R_2 R_3 R_4}{1 + \\omega^2 R_4^2 C_4^2}$$',
  },
  {
    id: 'ee17-q14',
    numberLabel: 'Q14',
    year: '16 Batch · May 2017',
    unit: 'Measuring Instruments',
    section: 'Structured Examination · EE1012',
    layoutTag: 'Structured · Indicating Instruments',
    kind: 'structured',
    marks: '5 marks',
    text: 'Answer the following questions on electrical measuring instruments.',
    subParts: [
      { label: '(i)', text: 'What is the role of the deflecting torque and the controlling torque of an indicating instrument?' },
      { label: '(ii)', text: 'List two main differences between a permanent magnet moving coil meter and a dynamometer type measuring instrument?' },
      { label: '(iii)', text: 'State why an induction type measuring instrument is suitable for measuring only alternating quantities?' },
    ],
    opts: [],
    ans: -1,
    exp:
      '<strong>(i)</strong> <strong>Deflecting torque ($T_d$):</strong> produced by the electrical quantity being measured; moves the pointer away from zero. <strong>Controlling torque ($T_c$):</strong> opposes $T_d$ (typically via hairsprings), increases with deflection so the pointer settles at a definite steady position where $T_d = T_c$, and returns the pointer to zero when de-energized.<br/>' +
      '<strong>(ii)</strong> (1) PMMC uses a permanent magnet to create the magnetic field, whereas a dynamometer uses air-cored fixed coils. (2) PMMC measures only DC (average value) with a uniform linear scale, whereas a dynamometer measures both AC (rms value) and DC.<br/>' +
      '<strong>(iii)</strong> Its operating torque depends on electromagnetic induction (eddy currents induced in a rotor disc by time-varying alternating magnetic fluxes). A steady DC flux cannot induce eddy currents, so no deflecting torque is produced.',
  },
  {
    id: 'ee17-q15',
    numberLabel: 'Q15',
    year: '16 Batch · May 2017',
    unit: 'Power & Energy Measurement',
    section: 'Structured Examination · EE1012',
    layoutTag: 'Structured + Diagram · Wattmeter & Energy Meter',
    kind: 'structured',
    marks: '5 marks',
    text: 'Answer the following questions on wattmeters and energy meters.',
    subParts: [
      {
        label: '(i)',
        text: 'Consider the wattmeter connection shown below. Give an expression for the error associated with the wattmeter reading? All symbols have their usual meanings.',
        diagram: 'ee17-q15-wattmeter',
        diagramLabel: 'Wattmeter connection with pressure coil on supply side',
      },
      { label: '(ii)', text: 'Suppose that a wattmeter has been connected across the load as shown in the above figure. Determine the wattmeter reading if the supply voltage, $V = 100\\cos(100\\pi t)$ and the load current, $I = 80\\cos(100\\pi t - 60^\\circ)$.' },
      { label: '(iii)', text: 'Assume that a single-phase ac energy meter has a meter constant of $400\\text{ rev/kWh}$. If this meter disk rotates $10\\text{ rev/min}$, what is the power consumption?' },
    ],
    opts: [],
    ans: -1,
    exp:
      '<strong>(i)</strong> With the pressure coil connected on the supply side, the current coil carries only load current $I$ while the pressure coil senses the sum of the load voltage and the drop across the current coil resistance $r_c$. Thus the wattmeter reads $P_{\\text{load}} + I^2 r_c$, giving an error of:<br/>' +
      '$$\\text{Error} = I^2 r_c$$' +
      '<strong>(ii)</strong> $V_{\\text{rms}} = \\frac{100}{\\sqrt{2}}\\text{ V}$, $I_{\\text{rms}} = \\frac{80}{\\sqrt{2}}\\text{ A}$, $\\phi = 60^\\circ$:<br/>' +
      '$$P = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi = \\frac{100}{\\sqrt{2}} \\cdot \\frac{80}{\\sqrt{2}} \\cos 60^\\circ = 4000 \\times 0.5 = 2000\\text{ W} = 2\\text{ kW}$$' +
      '<strong>(iii)</strong> Revolutions per hour $= 10 \\times 60 = 600\\text{ rev/h}$:<br/>' +
      '$$P = \\frac{600\\text{ rev/h}}{400\\text{ rev/kWh}} = 1.5\\text{ kW}$$',
  },
  {
    id: 'ee17-q16',
    numberLabel: 'Q16',
    year: '16 Batch · May 2017',
    unit: 'Domestic Installations & Protection',
    section: 'Structured Examination · EE1012',
    layoutTag: 'Structured · Earthing & Domestic Wiring',
    kind: 'structured',
    marks: '15 marks',
    text: 'Answer the following questions on domestic electrical installations and earthing.',
    subParts: [
      { label: '(i)', text: 'What do you mean by over-loading in a domestic installation?' },
      { label: '(ii)', text: 'What is the impact of over-loading on the safety of the system?' },
      { label: '(iii)', text: 'Why is it preferable to use a miniature circuit breaker (MCB) than a re-wireable fuse in an installation?' },
      { label: '(iv)', text: 'What is the wiring regulation used in Sri Lanka?' },
      { label: '(v)', text: 'What do you mean by the two letters in "TT" earthing arrangement?' },
      { label: '(vi)', text: 'Draw a schematic diagram to show the TT earthing system.' },
      { label: '(vii)', text: 'Sketch a schematic diagram including all the components involved between the service cables and the distribution box in a single-phase domestic installation. Clearly indicate which components belong to the utility and the consumer.' },
    ],
    opts: [],
    ans: -1,
    exp:
      '<strong>(i)</strong> Drawing a current greater than the rated current-carrying capacity of the circuit conductors or equipment (typically by connecting too many appliances simultaneously).<br/>' +
      '<strong>(ii)</strong> Excessive $I^2 R$ heating of cables, which accelerates insulation deterioration and can lead to insulation breakdown, short circuits, electric shock hazards, and electrical fires.<br/>' +
      '<strong>(iii)</strong> MCBs are easily resettable (no fuse wire replacement needed), have accurate and consistent tripping characteristics, trip faster, provide clear visual indication of the tripped circuit, and cannot be improperly re-wired with oversized wire.<br/>' +
      '<strong>(iv)</strong> IEE / IET Wiring Regulations (BS 7671).<br/>' +
      '<strong>(v)</strong> First <strong>T</strong> (Terre): the supply transformer neutral is directly connected to earth. Second <strong>T</strong> (Terre): the exposed conductive parts of the consumer installation are connected to an independent local earth electrode.<br/>' +
      '<strong>(vi)</strong> Schematic shows the three-phase/single-phase supply ($L_1, L_2, L_3, N$) with the source neutral earthed at the supply earth electrode, and the consumer installation exposed conductive parts connected to a separate local installation earth electrode.<br/>' +
      '<strong>(vii)</strong> <strong>Utility (CEB/LECO) side:</strong> Service cables ($L, N$) $\\to$ Service cutout / service fuse box $\\to$ Energy meter (kWh meter). <strong>Consumer side:</strong> Consumer main switch (isolator) $\\to$ Trip switch / RCCB (ELCB) $\\to$ Consumer unit / distribution box with MCBs for final circuits ($L_1, L_2, \\dots$), neutral bar, and earth bar connected to the consumer earth electrode.',
  },
];
