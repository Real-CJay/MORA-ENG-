import type { PlaygroundQuestion } from '../types';

export const EE1040_2016_QUESTIONS: PlaygroundQuestion[] = [
  {
    id: 'ee16-q1',
    numberLabel: 'Q1',
    year: '15 Batch · 2016',
    unit: 'Units & Dimensions',
    section: 'Structured Questions',
    layoutTag: 'Structured · SI Units Table',
    kind: 'structured',
    text: 'Complete the following table by giving the SI unit name and symbol for each physical quantity.',
    dataTable: {
      headers: ['Quantity', 'Unit name', 'Symbol'],
      rows: [
        ['Torque', '—', '—'],
        ['Luminous efficacy', '—', '—'],
        ['Resistivity', '—', '—']
      ]
    },
    opts: [],
    ans: -1,
    hints: [
      'Torque is force multiplied by perpendicular distance ($\\tau = F \\cdot r$).',
      'Luminous efficacy is luminous flux (lumen) per unit power (watt).',
      'Resistivity is defined from $R = \\rho l / A$.'
    ],
    exp: [
      '<strong>Torque:</strong> Newton metre — $\\text{N}\\cdot\\text{m}$',
      '<strong>Luminous efficacy:</strong> Lumen per watt — $\\text{lm/W}$',
      '<strong>Resistivity:</strong> Ohm metre — $\\Omega\\cdot\\text{m}$'
    ].join('<br/>')
  },
  {
    id: 'ee16-q2',
    numberLabel: 'Q2',
    year: '15 Batch · 2016',
    unit: 'Units & Dimensions',
    section: 'Structured Questions',
    layoutTag: 'Structured · SI Units Table',
    kind: 'structured',
    text: 'Complete the following table by giving the SI unit name and symbol for each electrical quantity.',
    dataTable: {
      headers: ['Quantity', 'Unit Name', 'Symbol'],
      rows: [
        ['Capacitance', '—', '—'],
        ['Reactance', '—', '—'],
        ['Apparent Power', '—', '—']
      ]
    },
    opts: [],
    ans: -1,
    hints: [
      'Capacitance is charge per unit voltage ($C = Q/V$).',
      'Reactance ($X_L$ or $X_C$) opposes AC current just like resistance.',
      'Apparent power $S = V_{\\text{rms}} I_{\\text{rms}}$ is distinguished from active power (W) and reactive power (var).'
    ],
    exp: [
      '<strong>Capacitance:</strong> Farad — $\\text{F}$',
      '<strong>Reactance:</strong> Ohm — $\\Omega$',
      '<strong>Apparent Power:</strong> Volt-ampere — $\\text{VA}$'
    ].join('<br/>')
  },
  {
    id: 'ee16-q3',
    numberLabel: 'Q3',
    year: '15 Batch · 2016',
    unit: 'AC Circuits & Phasors',
    section: 'Structured Questions',
    layoutTag: 'Structured · RL Phasor Diagrams',
    kind: 'structured',
    text: 'Draw the phasor diagrams for the following circuits.',
    diagram: 'ee16-q3-rl',
    diagramLabel: 'Series RL and parallel RL circuits',
    diagramAlt: 'Series RL circuit with V_R, V_L, I, V and parallel RL circuit with I, i_R, i_L',
    opts: [],
    ans: -1,
    hints: [
      'In a series circuit, take the common current $\\underline{I}$ as the reference phasor.',
      'In a parallel circuit, take the common voltage $\\underline{V}$ as the reference phasor.',
      'In an inductor, voltage leads current by $90^\\circ$ (current lags voltage by $90^\\circ$).'
    ],
    exp: [
      '<strong>Series RL circuit:</strong> Take current $\\underline{I}$ along the horizontal reference axis ($0^\\circ$). Then $\\underline{V}_R$ is in phase with $\\underline{I}$ ($0^\\circ$), $\\underline{V}_L$ leads $\\underline{I}$ by $90^\\circ$ (vertically upward), and the supply voltage $\\underline{V} = \\underline{V}_R + \\underline{V}_L$ leads $\\underline{I}$ by $\\phi = \\tan^{-1}(V_L/V_R)$.',
      '<strong>Parallel RL circuit:</strong> Take voltage $\\underline{V}$ along the horizontal reference axis ($0^\\circ$). Then $\\underline{i}_R$ is in phase with $\\underline{V}$ ($0^\\circ$), $\\underline{i}_L$ lags $\\underline{V}$ by $90^\\circ$ (vertically downward), and the total current $\\underline{I} = \\underline{i}_R + \\underline{i}_L$ lags $\\underline{V}$ by $\\phi = \\tan^{-1}(I_L/I_R)$.'
    ].join('<br/>')
  },
  {
    id: 'ee16-q4',
    numberLabel: 'Q4',
    year: '15 Batch · 2016',
    unit: 'AC Circuits & Power',
    section: 'Structured Questions',
    layoutTag: 'Structured · Phasor Impedance & Power',
    kind: 'structured',
    text: 'Given $\\underline{V} = 16 \\angle 50^\\circ\\text{ V}$ and $\\underline{I} = 4 \\angle 30^\\circ\\text{ A}$, answer the following:',
    subParts: [
      { label: '(i)', text: 'Find the impedance of the circuit in polar form.' },
      { label: '(ii)', text: 'Find the admittance of the circuit in polar form.' },
      { label: '(iii)', text: 'Draw the phasors of $\\underline{V}$ and $\\underline{I}$.' },
      { label: '(iv)', text: 'What is the angle the current lags?' },
      { label: '(v)', text: 'Active power?' },
      { label: '(vi)', text: 'Apparent power?' },
      { label: '(vii)', text: 'Reactive power?' }
    ],
    opts: [],
    ans: -1,
    hints: [
      'Use $\\underline{Z} = \\underline{V}/\\underline{I}$ and $\\underline{Y} = 1/\\underline{Z}$ in polar form.',
      'Phase difference $\\phi = \\theta_V - \\theta_I = 50^\\circ - 30^\\circ = 20^\\circ$.',
      'Use $S = VI$, $P = VI\\cos\\phi$, and $Q = VI\\sin\\phi$.'
    ],
    exp: [
      '(i) $\\underline{Z} = \\dfrac{\\underline{V}}{\\underline{I}} = \\dfrac{16\\angle 50^\\circ}{4\\angle 30^\\circ} = 4 \\angle 20^\\circ\\ \\Omega$.',
      '(ii) $\\underline{Y} = \\dfrac{1}{\\underline{Z}} = 0.25 \\angle {-20^\\circ}\\text{ S}$.',
      '(iii) Draw $\\underline{V}$ of length $16$ at $+50^\\circ$ and $\\underline{I}$ of length $4$ at $+30^\\circ$ from the horizontal reference axis; $\\underline{I}$ lags $\\underline{V}$ by $20^\\circ$.',
      '(iv) Current lag angle: $\\phi = 50^\\circ - 30^\\circ = 20^\\circ$.',
      '(v) Active power: $P = VI\\cos\\phi = 16 \\times 4 \\times \\cos 20^\\circ \\approx 60.14\\text{ W}$.',
      '(vi) Apparent power: $S = VI = 16 \\times 4 = 64\\text{ VA}$.',
      '(vii) Reactive power: $Q = VI\\sin\\phi = 16 \\times 4 \\times \\sin 20^\\circ \\approx 21.89\\text{ var}$ (inductive).'
    ].join('<br/>')
  },
  {
    id: 'ee16-q5',
    numberLabel: 'Q5',
    year: '15 Batch · 2016',
    unit: 'DC Transients',
    section: 'Structured Questions',
    layoutTag: 'Structured · RC Transient Response',
    kind: 'structured',
    text: 'Consider the series RC circuit shown below driven by a DC step voltage $e(t) = E$ applied at $t = 0$.',
    diagram: 'ee16-q5-rc',
    diagramLabel: 'Series RC transient circuit',
    diagramAlt: 'DC source e(t) connected in series with capacitor C and resistor R',
    subParts: [
      { label: '(I)', text: 'If the initial charge of the capacitor is zero, <strong>derive</strong> an equation for $i(t)$.' },
      { label: '(II)', text: 'If the initial voltage across the capacitor is $V_0$, <strong>write</strong> an expression for $i(t)$.' },
      { label: '(III)', text: 'Sketch the graphs of $i(t) \\sim t$ for both cases (i) and (ii).' }
    ],
    opts: [],
    ans: -1,
    hints: [
      'Apply KVL: $E = v_C(t) + v_R(t) = \\frac{1}{C}\\int i\\,dt + R i(t)$.',
      'Differentiate KVL with respect to $t$: $R\\frac{di}{dt} + \\frac{1}{C}i = 0$.',
      'Use the initial condition $i(0^+) = (E - v_C(0^+))/R$.'
    ],
    exp: [
      '<em>Note:</em> Part (I) in the printed paper reads "$i(i)$", which is an apparent print typo for $i(t)$.',
      '(I) By KVL for $t \\ge 0$: $E = \\dfrac{1}{C}\\int_0^t i(\\tau)\\,d\\tau + R i(t)$. Differentiating gives $R\\dfrac{di}{dt} + \\dfrac{1}{C}i = 0 \\implies \\dfrac{di}{i} = -\\dfrac{dt}{RC}$. Integrating yields $i(t) = A e^{-t/(RC)}$. With zero initial charge, $v_C(0^+) = 0$, so $i(0^+) = E/R$, giving: $$i(t) = \\frac{E}{R} e^{-t/(RC)}$$',
      '(II) With initial capacitor voltage $v_C(0^+) = V_0$, $i(0^+) = (E - V_0)/R$, so: $$i(t) = \\frac{E - V_0}{R} e^{-t/(RC)}$$',
      '(III) Both graphs are exponential decays with time constant $\\tau = RC$ approaching $0$ as $t \\to \\infty$: case (i) starts at $E/R$ at $t=0$; case (ii) starts at $(E - V_0)/R$ (lower than $E/R$ if $0 < V_0 < E$, or negative if $V_0 > E$).'
    ].join('<br/>')
  },
  {
    id: 'ee16-q6',
    numberLabel: 'Q6',
    year: '15 Batch · 2016',
    unit: 'Resonance',
    section: 'Structured Questions',
    layoutTag: 'Structured · Series RLC Resonance',
    kind: 'structured',
    text: 'In an RCL series circuit, $R = 8\\ \\Omega$, $L = 70\\text{ mH}$, $C = 30\\ \\mu\\text{F}$. Find the angular frequency when series resonance occurs.',
    opts: [],
    ans: -1,
    hints: [
      'Series resonance occurs when $X_L = X_C$, i.e. $\\omega_0 L = 1/(\\omega_0 C)$.',
      'Solve for $\\omega_0 = 1/\\sqrt{LC}$.',
      'Convert $L = 70 \\times 10^{-3}\\text{ H}$ and $C = 30 \\times 10^{-6}\\text{ F}$.'
    ],
    exp: 'At series resonance, $X_L = X_C \\implies \\omega_0 = \\dfrac{1}{\\sqrt{LC}}$: $$\\omega_0 = \\frac{1}{\\sqrt{(70 \\times 10^{-3})(30 \\times 10^{-6})}} = \\frac{1}{\\sqrt{2.1 \\times 10^{-6}}} \\approx 690.07\\text{ rad/s}$$ (Corresponding resonant frequency $f_0 = \\omega_0/(2\\pi) \\approx 109.83\\text{ Hz}$.)'
  },
  {
    id: 'ee16-q7',
    numberLabel: 'Q7',
    year: '15 Batch · 2016',
    unit: 'AC Waveforms',
    section: 'Structured Questions',
    layoutTag: 'Structured · Sinusoidal Waveform Parameters',
    kind: 'structured',
    text: 'Current in wave form is given by $10\\sin(300t + 5)\\text{ A}$. Find the following:',
    subParts: [
      { label: '(I)', text: 'Peak value?' },
      { label: '(II)', text: 'rms value?' },
      { label: '(III)', text: 'Average value of current?' },
      { label: '(IV)', text: 'Angular frequency?' },
      { label: '(V)', text: 'Frequency of the supply?' }
    ],
    opts: [],
    ans: -1,
    hints: [
      'Compare with $i(t) = I_m\\sin(\\omega t + \\phi)$.',
      'For a sinusoid, $I_{\\text{rms}} = I_m/\\sqrt{2}$ and half-cycle (rectified) average $I_{\\text{avg}} = 2I_m/\\pi$.',
      'Frequency $f = \\omega/(2\\pi)$.'
    ],
    exp: [
      '(I) Peak value: $I_m = 10\\text{ A}$.',
      '(II) rms value: $I_{\\text{rms}} = \\dfrac{I_m}{\\sqrt{2}} = \\dfrac{10}{\\sqrt{2}} \\approx 7.07\\text{ A}$.',
      '(III) Average value (half-cycle / rectified): $I_{\\text{avg}} = \\dfrac{2I_m}{\\pi} = \\dfrac{20}{\\pi} \\approx 6.37\\text{ A}$ (full-cycle average is $0\\text{ A}$).',
      '(IV) Angular frequency: $\\omega = 300\\text{ rad/s}$.',
      '(V) Frequency of supply: $f = \\dfrac{\\omega}{2\\pi} = \\dfrac{300}{2\\pi} \\approx 47.75\\text{ Hz}$.'
    ].join('<br/>')
  },
  {
    id: 'ee16-q8',
    numberLabel: 'Q8',
    year: '15 Batch · 2016',
    unit: 'Power Generation & Distribution',
    section: 'Structured Questions',
    layoutTag: 'Structured · Power Systems & Lighting Theory',
    kind: 'structured',
    text: 'Answer the following short questions on power generation, transmission, distribution, and lighting:',
    subParts: [
      { label: '(i)', text: 'What voltages are used in medium level power distribution?' },
      { label: '(ii)', text: 'Why is low line current used in long distance power transmission?' },
      { label: '(iii)', text: 'What are the renewable energy sources for rural electrification?' },
      { label: '(iv)', text: 'Disadvantages of using thermal power for generating electricity.' },
      { label: '(v)', text: 'Advantages of using solar cells for generating electricity.' },
      { label: '(vi)', text: 'What kind of turbine is used when generating electricity from biomass?' },
      { label: '(vii)', text: 'What are the (OTEC) sites in Sri Lanka?' },
      { label: '(viii)', text: 'Disadvantages of incandescent bulbs over fluorescent bulbs.' }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In Sri Lanka, medium-voltage distribution uses $33\\text{ kV}$ and $11\\text{ kV}$.',
      'Transmission line copper loss is $P_{\\text{loss}} = I^2 R$.',
      'OTEC (Ocean Thermal Energy Conversion) requires deep cold ocean water close to shore (e.g., Trincomalee, Galle/southern coast).'
    ],
    exp: [
      '(i) Medium-voltage distribution in Sri Lanka uses <strong>$33\\text{ kV}$ and $11\\text{ kV}$</strong>.',
      '(ii) Line copper losses are $P_{\\text{loss}} = I^2 R$ and voltage drop is $IR$; using low current (via high transmission voltage) drastically reduces $I^2R$ power loss, voltage drop, and required conductor cross-section.',
      '(iii) Solar PV (rooftop/off-grid), mini/micro-hydro, biomass (dendro/biogas), and small wind turbines.',
      '(iv) High greenhouse gas and pollutant emissions ($\\text{CO}_2$, $\\text{SO}_x$, $\\text{NO}_x$), reliance on costly imported fossil fuels, low overall thermal efficiency (~30–40%), and high running/maintenance costs.',
      '(v) Clean and renewable energy source, no moving parts (low maintenance and silent operation), modular/scalable for remote off-grid areas, and zero fuel cost.',
      '(vi) <strong>Steam turbine</strong> (biomass is burned in a boiler to produce high-pressure steam, or gas turbine in biomass gasification plants).',
      '(vii) Deep-water coastal sites near <strong>Trincomalee</strong> (east coast) and the <strong>southern coast (e.g., Galle / Matara / Hambantota)</strong> where the continental shelf is narrow.',
      '(viii) Much lower luminous efficacy (most energy wasted as heat), shorter lifespan (~1000 h vs ~8000–15000 h), and higher electricity cost for the same light output.'
    ].join('<br/>')
  },
  {
    id: 'ee16-q9',
    numberLabel: 'Q9',
    year: '15 Batch · 2016',
    unit: 'AC Circuits',
    section: 'Structured Questions',
    layoutTag: 'Structured · Impedance & Admittance Components',
    kind: 'structured',
    text: 'Given $\\underline{V} = (60 + j35)\\text{ V}$ and $\\underline{I} = (7.5 - j3)\\text{ A}$, find:',
    subParts: [
      { label: '(I)', text: 'Resistance of the series?' },
      { label: '(II)', text: 'Reactance of the series?' },
      { label: '(III)', text: 'Conductance of the series?' },
      { label: '(IV)', text: 'Susceptance of the series?' }
    ],
    opts: [],
    ans: -1,
    hints: [
      'Compute $\\underline{Z} = \\underline{V}/\\underline{I} = R + jX$.',
      'Compute $\\underline{Y} = \\underline{I}/\\underline{V} = G + jB$.',
      'Rationalize the denominator by multiplying by the complex conjugate.'
    ],
    exp: [
      'Impedance: $$\\underline{Z} = \\frac{60 + j35}{7.5 - j3} = \\frac{(60 + j35)(7.5 + j3)}{7.5^2 + 3^2} = \\frac{345 + j442.5}{65.25} \\approx 5.29 + j6.78\\ \\Omega$$',
      '(I) Resistance: $R \\approx 5.29\\ \\Omega$.',
      '(II) Reactance: $X \\approx +6.78\\ \\Omega$ (inductive).',
      'Admittance: $$\\underline{Y} = \\frac{7.5 - j3}{60 + j35} = \\frac{(7.5 - j3)(60 - j35)}{60^2 + 35^2} = \\frac{345 - j442.5}{4825} \\approx 0.0715 - j0.0917\\text{ S}$$',
      '(III) Conductance: $G \\approx 0.0715\\text{ S}$.',
      '(IV) Susceptance: $B \\approx -0.0917\\text{ S}$ (inductive).'
    ].join('<br/>')
  },
  {
    id: 'ee16-q10',
    numberLabel: 'Q10',
    year: '15 Batch · 2016',
    unit: 'AC Circuits & Power',
    section: 'Structured Questions',
    layoutTag: 'Structured · Series RL Analysis',
    kind: 'structured',
    text: 'In an R-L series circuit, $\\underline{V} = 48 \\angle 30^\\circ\\text{ V}$, $50\\text{ Hz}$. An ideal ammeter is connected to the circuit in series. Its reading is $3\\text{ A}$.',
    subParts: [
      { label: '(I)', text: 'Find the impedance.' },
      { label: '(II)', text: 'Sketch the phasor diagram and state whether it is inductive or capacitive.' },
      { label: '(III)', text: 'Find the resistance.' },
      { label: '(IV)', text: 'Find the reactance.' },
      { label: '(V)', text: 'Supply current.' },
      { label: '(VI)', text: 'Is it leading or lagging?' },
      { label: '(VII)', text: 'Power factor.' },
      { label: '(VIII)', text: 'Active power.' },
      { label: '(IX)', text: 'Reactive power.' },
      { label: '(X)', text: 'Apparent power.' }
    ],
    opts: [],
    ans: -1,
    hints: [
      'The magnitude of impedance is $|\\underline{Z}| = |\\underline{V}| / |\\underline{I}| = 48 / 3 = 16\\ \\Omega$.',
      'An R-L series circuit is inductive, so current lags voltage by $\\theta = \\tan^{-1}(X_L/R)$.',
      'Check whether the phase angle of current (or $R$ or $L$) is given in the problem statement.'
    ],
    exp: [
      '<em>Note on printed data:</em> The question specifies $|\\underline{I}| = 3\\text{ A}$ (ammeter reading) and $\\underline{V} = 48\\angle 30^\\circ\\text{ V}$, but omits the phase angle of $\\underline{I}$ (or a value for $R$ or $L$). Letting $\\theta$ be the impedance phase angle ($0^\\circ < \\theta < 90^\\circ$):',
      '(I) Impedance magnitude: $|\\underline{Z}| = \\dfrac{48}{3} = 16\\ \\Omega$ (in polar form, $\\underline{Z} = 16\\angle\\theta\\ \\Omega$).',
      '(II) The circuit is <strong>inductive</strong> (R-L series). In the phasor diagram, $\\underline{V}$ is at $+30^\\circ$ and $\\underline{I}$ lags $\\underline{V}$ by $\\theta$ (at $30^\\circ - \\theta$).',
      '(III) Resistance: $R = 16\\cos\\theta\\ \\Omega$ (requires $\\theta$ for a unique numerical value).',
      '(IV) Reactance: $X_L = 16\\sin\\theta\\ \\Omega$ (requires $\\theta$ for a unique numerical value).',
      '(V) Supply current: $|\\underline{I}| = 3\\text{ A}$, $\\underline{I} = 3\\angle(30^\\circ - \\theta)\\text{ A}$.',
      '(VI) <strong>Lagging</strong> (inductive load).',
      '(VII) Power factor: $\\text{pf} = \\cos\\theta$ lagging.',
      '(VIII) Active power: $P = VI\\cos\\theta = 144\\cos\\theta\\text{ W}$.',
      '(IX) Reactive power: $Q = VI\\sin\\theta = 144\\sin\\theta\\text{ var}$.',
      '(X) Apparent power: $S = VI = 48 \\times 3 = 144\\text{ VA}$.'
    ].join('<br/>')
  },
  {
    id: 'ee16-q11',
    numberLabel: 'Q11',
    year: '15 Batch · 2016',
    unit: 'Electrical Measurements',
    section: 'Structured Questions',
    layoutTag: 'Structured · Indicating Instruments',
    kind: 'structured',
    text: 'Answer the following questions on electrical measuring instruments:',
    subParts: [
      { label: '(I)', text: 'What is the purpose of having a controlling torque and damping torque in an indicating instrument?' },
      { label: '(II)', text: 'State two differences between a permanent magnet moving coil (PMMC) meter and a dynamometer type moving coil meter.' },
      { label: '(III)', text: 'Why are induction type measuring instruments suitable only for measuring alternating quantities?' }
    ],
    opts: [],
    ans: -1,
    hints: [
      'Controlling torque opposes deflecting torque and returns the pointer to zero.',
      'Damping torque eliminates pointer oscillation around the steady reading.',
      'Induction instruments rely on Faraday’s law of electromagnetic induction.'
    ],
    exp: [
      '(I) <strong>Controlling torque:</strong> Opposes the deflecting torque so the pointer comes to rest at a definite deflection proportional to the measured quantity, and brings the pointer back to zero when the supply is removed. <strong>Damping torque:</strong> Prevents oscillations of the moving system about its final steady-state position so the pointer settles quickly.',
      '(II) <strong>PMMC vs Dynamometer:</strong> (1) PMMC uses a permanent magnet to produce the magnetic field and works only on <strong>DC</strong>, whereas a dynamometer uses fixed air-cored field coils and works on both <strong>AC and DC</strong>. (2) PMMC has a <strong>uniform (linear)</strong> scale ($\\theta \\propto I$), whereas a dynamometer ammeter/voltmeter has a <strong>non-uniform (square-law)</strong> scale ($\\theta \\propto I^2$).',
      '(III) Induction instruments operate by inducing eddy currents in a metallic disc/drum via a time-varying (alternating) magnetic flux. A steady DC flux produces no rate of change of flux ($d\\Phi/dt = 0$), hence no induced eddy currents and no deflecting torque.'
    ].join('<br/>')
  },
  {
    id: 'ee16-q12',
    numberLabel: 'Q12',
    year: '15 Batch · 2016',
    unit: 'AC Circuits & Power',
    section: 'Structured Questions',
    layoutTag: 'Structured · Parallel Impedance & Admittance',
    kind: 'structured',
    text: 'Two impedances $\\underline{Z}_1 = 15 + j20\\ \\Omega$ and $\\underline{Z}_2 = 17.32 + j10\\ \\Omega$ are connected in parallel across a supply voltage $\\underline{V} = 48.68 + j17.36\\text{ V}$, as shown below.',
    diagram: 'ee16-q12-parallel',
    diagramLabel: 'Parallel impedances Z1 and Z2',
    diagramAlt: 'Parallel network of Z1 = 15 + j20 and Z2 = 17.32 + j10 across V = 48.68 + j17.36',
    subParts: [
      { label: '(I)', text: 'Admittances in Cartesian form.' },
      { label: '(II)', text: 'Total admittance.' },
      { label: '(III)', text: 'Current in Cartesian and polar forms.' },
      { label: '(IV)', text: '$\\underline{V}$ in polar form.' },
      { label: '(V)', text: 'Draw the phasor diagram.' },
      { label: '(VI)', text: 'Is the current leading or lagging?' },
      { label: '(VII)', text: 'Active power.' },
      { label: '(VIII)', text: 'Reactive power.' },
      { label: '(IX)', text: 'Apparent power.' },
      { label: '(X)', text: 'Power factor.' },
      { label: '(XI)', text: 'What are the elements in this circuit?' }
    ],
    opts: [],
    ans: -1,
    hints: [
      'Compute $\\underline{Y}_1 = 1/\\underline{Z}_1$, $\\underline{Y}_2 = 1/\\underline{Z}_2$, and $\\underline{Y}_T = \\underline{Y}_1 + \\underline{Y}_2$.',
      'Total current $\\underline{I} = \\underline{V}\\underline{Y}_T$.',
      'Complex power $\\underline{S} = \\underline{V}\\underline{I}^* = P + jQ$.'
    ],
    exp: [
      '(I) $\\underline{Y}_1 = \\dfrac{1}{15 + j20} = 0.024 - j0.032\\text{ S}$; $\\underline{Y}_2 = \\dfrac{1}{17.32 + j10} \\approx 0.0433 - j0.0250\\text{ S}$.',
      '(II) $\\underline{Y}_T = \\underline{Y}_1 + \\underline{Y}_2 \\approx 0.0673 - j0.0570\\text{ S} \\approx 0.0882 \\angle {-40.26^\\circ}\\text{ S}$.',
      '(III) $\\underline{I} = \\underline{V}\\underline{Y}_T = (48.68 + j17.36)(0.06730 - j0.05700) \\approx 4.266 - j1.606\\text{ A} \\approx 4.558 \\angle {-20.64^\\circ}\\text{ A}$.',
      '(IV) $\\underline{V} = 48.68 + j17.36 \\approx 51.68 \\angle 19.63^\\circ\\text{ V}$.',
      '(V) Phasor diagram: $\\underline{V}$ at $+19.63^\\circ$ and $\\underline{I}$ at $-20.64^\\circ$ (lagging $\\underline{V}$ by $40.26^\\circ$).',
      '(VI) <strong>Lagging</strong> (current lags voltage by $40.26^\\circ$).',
      '(VII) Active power: $P = \\operatorname{Re}(\\underline{V}\\underline{I}^*) \\approx 179.77\\text{ W}$.',
      '(VIII) Reactive power: $Q = \\operatorname{Im}(\\underline{V}\\underline{I}^*) \\approx 152.26\\text{ var}$ (inductive).',
      '(IX) Apparent power: $S = |\\underline{V}||\\underline{I}| \\approx 235.58\\text{ VA}$.',
      '(X) Power factor: $\\text{pf} = \\cos(40.26^\\circ) \\approx 0.763$ lagging.',
      '(XI) Both branches have positive resistance and positive reactance, so each branch consists of a <strong>resistor and an inductor in series</strong> (R-L branches in parallel).'
    ].join('<br/>')
  },
  {
    id: 'ee16-q13',
    numberLabel: 'Q13',
    year: '15 Batch · 2016',
    unit: 'AC Bridges',
    section: 'Structured Questions',
    layoutTag: 'Structured · AC Impedance Bridge',
    kind: 'structured',
    text: 'An AC bridge is shown below with $\\underline{Z}_1 = R_1 + j\\omega L_1$, $\\underline{Z}_2 = R_2$, $\\underline{Z}_3 = R_3$, and $\\underline{Z}_4 = R_4 + \\dfrac{1}{j\\omega C_4}$.',
    diagram: 'ee16-q13-bridge',
    diagramLabel: 'AC bridge circuit with detector D',
    diagramAlt: 'Four-arm AC bridge with Z1, Z2, Z3, Z4, null detector D, and AC supply',
    subParts: [
      { label: '(I)', text: 'Why is this method called the null deflection method?' },
      { label: '(II)', text: 'What is the relationship between $\\underline{Z}_1, \\underline{Z}_2, \\underline{Z}_3, \\underline{Z}_4$?' },
      { label: '(III)', text: 'Find $R_4$ and $C_4$ using $R_1, R_2, R_3, L_1$ (and $\\omega$).' }
    ],
    opts: [],
    ans: -1,
    hints: [
      'At balance, no current flows through the detector D.',
      'Balance condition: $\\underline{Z}_1 \\underline{Z}_4 = \\underline{Z}_2 \\underline{Z}_3$.',
      'Equate real and imaginary parts separately to solve for $R_4$ and $C_4$.'
    ],
    exp: [
      '(I) The bridge is adjusted until the detector $D$ reads <strong>zero (null) deflection</strong>, meaning the potential difference across $D$ is zero and no current flows through it.',
      '(II) At balance: $\\underline{Z}_1 \\underline{Z}_4 = \\underline{Z}_2 \\underline{Z}_3$.',
      '(III) Substituting the given impedances: $(R_1 + j\\omega L_1)\\left(R_4 - j\\dfrac{1}{\\omega C_4}\\right) = R_2 R_3$. Expanding gives $\\left(R_1 R_4 + \\dfrac{L_1}{C_4}\\right) + j\\left(\\omega L_1 R_4 - \\dfrac{R_1}{\\omega C_4}\\right) = R_2 R_3$. Equating imaginary parts gives $\\dfrac{1}{C_4} = \\dfrac{\\omega^2 L_1 R_4}{R_1}$; substituting into the real part yields: $$R_4 = \\frac{R_1 R_2 R_3}{R_1^2 + \\omega^2 L_1^2}, \\qquad C_4 = \\frac{R_1^2 + \\omega^2 L_1^2}{\\omega^2 L_1 R_2 R_3}$$'
    ].join('<br/>')
  },
  {
    id: 'ee16-q14',
    numberLabel: 'Q14',
    year: '15 Batch · 2016',
    unit: 'AC Circuits & Power',
    section: 'Structured Questions',
    layoutTag: 'Structured · 3-Branch Parallel AC Circuit',
    kind: 'structured',
    text: 'Three branches are connected in parallel across a $48\\angle 10^\\circ\\text{ V}$ AC supply as shown in the diagram.',
    diagram: 'ee16-q14-parallel3',
    diagramLabel: 'Three parallel branches across 48∠10° V',
    diagramAlt: 'Branch 1: 8 ohm resistor and 4 ohm capacitor; Branch 2: 10 ohm inductor and 5 ohm capacitor; Branch 3: 8 ohm inductor and 6 ohm resistor',
    subParts: [
      { label: '(i)', text: 'Find $\\underline{Z}_1, \\underline{Z}_2, \\underline{Z}_3$ in Cartesian form and polar form.' },
      { label: '(ii)', text: 'Find $\\underline{I}_1, \\underline{I}_2, \\underline{I}_3$ in Cartesian form and polar form.' },
      { label: '(iii)', text: '$\\underline{V}$ in Cartesian form.' },
      { label: '(iv)', text: 'Total current in Cartesian form.' },
      { label: '(v)', text: 'Draw the phasor diagram.' },
      { label: '(vi)', text: '$\\underline{I}$, lagging or leading?' },
      { label: '(vii)', text: 'Power factor.' },
      { label: '(viii)', text: 'Active power.' },
      { label: '(ix)', text: 'Reactive power.' },
      { label: '(x)', text: 'Apparent power.' }
    ],
    opts: [],
    ans: -1,
    hints: [
      'Branch 1: $8 - j4\\ \\Omega$; Branch 2: $j10 - j5 = j5\\ \\Omega$; Branch 3: $6 + j8\\ \\Omega$.',
      'Compute each branch current $\\underline{I}_k = \\underline{V}/\\underline{Z}_k$ and sum them for $\\underline{I}$.',
      'Compute $\\underline{S} = \\underline{V}\\underline{I}^* = P + jQ$.'
    ],
    exp: [
      '(i) $\\underline{Z}_1 = 8 - j4\\ \\Omega = 8.944\\angle{-26.57^\\circ}\\ \\Omega$; $\\underline{Z}_2 = j10 - j5 = j5\\ \\Omega = 5\\angle 90^\\circ\\ \\Omega$; $\\underline{Z}_3 = 6 + j8\\ \\Omega = 10\\angle 53.13^\\circ\\ \\Omega$.',
      '(ii) $\\underline{I}_1 = 5.367\\angle 36.57^\\circ\\text{ A} = 4.310 + j3.197\\text{ A}$; $\\underline{I}_2 = 9.600\\angle{-80^\\circ}\\text{ A} = 1.667 - j9.454\\text{ A}$; $\\underline{I}_3 = 4.800\\angle{-43.13^\\circ}\\text{ A} = 3.503 - j3.282\\text{ A}$.',
      '(iii) $\\underline{V} = 48\\angle 10^\\circ = 47.271 + j8.335\\text{ V}$.',
      '(iv) $\\underline{I} = \\underline{I}_1 + \\underline{I}_2 + \\underline{I}_3 = 9.480 - j9.539\\text{ A} \\approx 13.449\\angle{-45.18^\\circ}\\text{ A}$.',
      '(v) Draw $\\underline{V}$ at $+10^\\circ$, $\\underline{I}_1$ at $+36.57^\\circ$, $\\underline{I}_2$ at $-80^\\circ$, $\\underline{I}_3$ at $-43.13^\\circ$, and total $\\underline{I}$ at $-45.18^\\circ$.',
      '(vi) <strong>Lagging</strong> (total current lags voltage by $10^\\circ - (-45.18^\\circ) = 55.18^\\circ$).',
      '(vii) Power factor: $\\text{pf} = \\cos(55.18^\\circ) \\approx 0.571$ lagging.',
      '(viii) Active power: $P = 368.64\\text{ W}$.',
      '(ix) Reactive power: $Q = 529.92\\text{ var}$ (inductive).',
      '(x) Apparent power: $S = 48 \\times 13.449 \\approx 645.53\\text{ VA}$.'
    ].join('<br/>')
  },
  {
    id: 'ee16-q15',
    numberLabel: 'Q15',
    year: '15 Batch · 2016',
    unit: 'Power & Energy Measurement',
    section: 'Structured Questions',
    layoutTag: 'Structured · Wattmeter & Energy Meter',
    kind: 'structured',
    text: 'The following diagram shows a wattmeter connected across a load. Circuit elements are given with usual notations.',
    diagram: 'ee16-q15-wattmeter',
    diagramLabel: 'Wattmeter connection across load L',
    diagramAlt: 'Wattmeter with current coil r_c in series with load L and pressure coil R_L on the supply side',
    subParts: [
      { label: '(i)', text: 'What is the error in the wattmeter shown above?' },
      { label: '(ii)', text: 'Reading of the voltage coil is $\\underline{V} = 100\\cos(t)\\text{ V}$ and $\\underline{I} = 800\\cos(100t - \\frac{\\pi}{3})$. Calculate the reading of the wattmeter.' },
      { label: '(iii)', text: 'In an integrating type meter, it is mentioned that $400\\text{ rev/kWh}$. What is meant by this?' }
    ],
    opts: [],
    ans: -1,
    hints: [
      'Check whether the pressure coil is connected on the supply side or the load side of the current coil.',
      'For sinusoids of the same frequency, $P = \\frac{1}{2} V_m I_m \\cos\\phi$.',
      'The meter constant ($\\text{rev/kWh}$) links disc revolutions to energy consumed.'
    ],
    exp: [
      '(i) Because the pressure (voltage) coil is connected on the <strong>supply side</strong> of the current coil, it measures the load voltage plus the voltage drop across the current coil. Thus the wattmeter reads $P_{\\text{load}} + I^2 r_c$; the <strong>error is the power loss in the current coil, $I^2 r_c$</strong>.',
      '(ii) <em>Note on printed values:</em> Strictly as printed, $v(t) = 100\\cos(t)\\text{ V}$ ($\\omega = 1\\text{ rad/s}$) and $i(t) = 800\\cos(100t - \\pi/3)$ ($\\omega = 100\\text{ rad/s}$) have different frequencies, for which the time-averaged active power is $0\\text{ W}$. Assuming the apparent print typo was $v(t) = 100\\cos(100t)\\text{ V}$ (same frequency $\\omega = 100\\text{ rad/s}$): $$P = \\frac{1}{2} V_m I_m \\cos\\left(\\frac{\\pi}{3}\\right) = \\frac{1}{2}(100)(800)(0.5) = 20\\,000\\text{ W} = 20\\text{ kW}$$ (If $800$ was intended as $800\\text{ mA} = 0.8\\text{ A}$, then $P = 20\\text{ W}$.)',
      '(iii) It is the <strong>meter constant</strong>: the rotating aluminium disc makes <strong>400 complete revolutions</strong> for every <strong>1 kilowatt-hour ($1\\text{ kWh}$)</strong> of electrical energy consumed by the load.'
    ].join('<br/>')
  },
  {
    id: 'ee16-q16',
    numberLabel: 'Q16',
    year: '15 Batch · 2016',
    unit: 'Domestic Wiring & Protection',
    section: 'Structured Questions',
    layoutTag: 'Structured · Protection & Earthing',
    kind: 'structured',
    text: 'Answer the following questions on domestic electrical protection and earthing:',
    subParts: [
      { label: '(i)', text: 'What is meant by current overloading and why is it important to prevent current overloading?' },
      { label: '(ii)', text: 'Why are MCBs preferred to re-wirable fuses?' },
      { label: '(iii)', text: 'Briefly explain the principle of an RCCB.' },
      { label: '(iv)', text: 'Why is an RCCB preferred to an ELCB?' },
      { label: '(v)', text: 'In Sri Lanka, a TT earthing system is used. What do you mean by these two letters?' },
      { label: '(vi)', text: 'Draw a schematic diagram for a TT earthing system.' },
      { label: '(vii)', text: 'Draw the schematic diagram including all the components from the service center to the domestic installation clearly, identifying utility components and the consumer unit.' }
    ],
    opts: [],
    ans: -1,
    hints: [
      'Overloading occurs when current exceeds the rated ampacity of conductors/equipment.',
      'RCCB detects the vector sum (imbalance) between live and neutral currents using a toroidal core.',
      'In TT earthing, both letters stand for Terre (Earth): source neutral earthed, exposed conductive parts independently earthed.'
    ],
    exp: [
      '(i) <strong>Current overloading</strong> occurs when the current drawn by connected loads exceeds the rated current-carrying capacity of the circuit/conductors. Preventing it avoids excessive $I^2R$ heating, insulation breakdown, equipment damage, and electrical fires.',
      '(ii) MCBs can be quickly reset without replacing fuse wire, provide more accurate and consistent tripping characteristics (thermal + magnetic), cannot be tampered with using wrong-gauge wire, and offer safer fault indication.',
      '(iii) An <strong>RCCB</strong> passes both live and neutral conductors through a toroidal current transformer. Under normal conditions $I_L = I_N$, so net flux is zero. During an earth-leakage fault, $I_L \\ne I_N$; the residual flux induces a current in a sensing coil that trips the breaker (typically at $30\\text{ mA}$).',
      '(iv) A voltage-operated ELCB depends on an earth-return path and can fail to trip if the earth wire breaks or if a person touches live directly; an RCCB directly senses current imbalance ($I_L - I_N$) and operates reliably without needing a separate earth-fault path through the device.',
      '(v) <strong>T (Terre):</strong> The transformer neutral at the utility supply is directly connected to earth. <strong>T (Terre):</strong> The exposed conductive parts of the consumer installation are connected to an independent local earth electrode.',
      '(vi) <strong>TT schematic:</strong> Utility transformer secondary with neutral earthed at the substation; L and N conductors run to the consumer; metallic frames of consumer equipment connect via the protective earth (PE) conductor to a separate local earth rod.',
      '(vii) <strong>Service-to-consumer schematic:</strong> <em>Utility components:</em> Service drop/pole → Service fuse (cut-out) → kWh energy meter (sealed by utility). <em>Consumer unit:</em> Main isolator switch → RCCB (30 mA) → Distribution busbar with MCBs for lighting/socket/appliance final circuits + Neutral bar and Earth bar connected to the local earth electrode.'
    ].join('<br/>')
  }
];
