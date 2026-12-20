import type { PlaygroundQuestion } from '../types';

export const ME1032_2018_QUESTIONS: PlaygroundQuestion[] = [
  // ===========================================================================
  // DYNAMICS — 2018 (17 Batch) · Structured Questions (Q1–Q3)
  // ===========================================================================
  {
    id: 'ME17-Q1',
    numberLabel: 'Q1',
    year: '2018 · 17 Batch',
    unit: 'Instantaneous Centres',
    section: 'Dynamics · Structured',
    layoutTag: 'Structured · Annular & Planet Wheel Epicyclic Kinematics',
    kind: 'structured',
    diagram: 'me17-q1',
    diagramLabel: 'Figure Q1 · Annular Wheel & Planet Wheel Mechanism',
    diagramAlt:
      'Epicyclic mechanism with an annular wheel of radius r_A = 4r rotating clockwise at omega_A, a planet wheel P of radius r_p = r rolling inside its upper rim at clockwise angular velocity omega_p, and a radial carrier link rotating clockwise at omega_L.',
    givenData: [
      'Annular wheel radius: $r_A = 4r$, angular velocity $\\omega_A$ (CW)',
      'Planet wheel $P$ radius: $r_p = r$, angular velocity $\\omega_p$ (CW)',
      'Carrier link angular velocity: $\\omega_L$ (CW)',
      'No-slip rolling contact between planet wheel and annular wheel'
    ],
    text: '$\\omega_p$ is the angular velocity of $P$. Refer to the annular wheel and planet wheel mechanism shown in Figure Q1 and answer parts (i)–(iii).',
    subParts: [
      {
        label: '(i)',
        text: 'Show, $$\\omega_p = 4\\omega_A - 3\\omega_L$$'
      },
      {
        label: '(ii)',
        text: 'Show that, instantaneous center of planet wheel is situated $\\dfrac{3\\omega_L \\cdot r}{4\\omega_A - 3\\omega_L}$ away from its center.'
      },
      {
        label: '(iii)',
        text: 'When $\\omega_A = 0.75\\omega_L$, what is the movement?'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'Find the carrier link length $r_L = r_A - r_p = 3r$ from the center $O$ of the annular wheel to the planet center $G$, then write horizontal velocities of $G$ and the top contact point $D$ (all clockwise rotations move top points to the right).',
      'For part (ii), since both $\\mathbf{v}_G$ and $\\mathbf{v}_D$ are horizontal, the instantaneous center $I$ lies on the vertical line $OD$ at distance $l$ below $G$ such that $v_G = l\\omega_p$ (or use similar triangles $v_D / v_G = (l+r)/l$).',
      'For part (iii), substitute $\\omega_A = 0.75\\omega_L$ into $\\omega_p$ and $l$: $\\omega_p = 0$ and $l \\to \\infty$, meaning the planet wheel has zero spin about its own axis while its center revolves about $O$ (circular/curvilinear translation).'
    ],
    exp: 'Let $O$ be the fixed centre of the annular wheel, $G$ be the centre of the planet wheel $P$, $D$ be the point on the planet wheel instantaneously touching the annular wheel, and $D\'$ be the coincident point on the inner rim of the annular wheel. Since all three angular velocities ($\\omega_A, \\omega_L, \\omega_p$) are shown <strong>clockwise</strong>, take clockwise rotation and rightward horizontal velocity at the top dead-centre position as positive.<br><br><strong>(i) Angular velocity $\\omega_p$ of the planet wheel:</strong><br>• Carrier link radius from $O$ to planet centre $G$: $$r_L = r_A - r_p = 4r - r = 3r$$<br>• Linear velocity of planet centre $G$ (carried by link $L$): $$v_G = r_L\\omega_L = 3r\\omega_L \\quad (\\rightarrow)$$<br>• Linear velocity of contact point $D$ on the planet wheel (rigid-body motion relative to $G$): $$v_D = v_G + r_p\\omega_p = 3r\\omega_L + r\\omega_p \\quad (\\rightarrow)$$<br>• Linear velocity of coincident point $D\'$ on the annular wheel rim: $$v_{D\'} = r_A\\omega_A = 4r\\omega_A \\quad (\\rightarrow)$$<br>• Applying the no-slip rolling contact condition $v_D = v_{D\'}$: $$3r\\omega_L + r\\omega_p = 4r\\omega_A \\implies \\mathbf{\\omega_p = 4\\omega_A - 3\\omega_L}$$<br><br><strong>(ii) Distance of the instantaneous centre $I$ from the planet centre $G$:</strong><br>Because both $\\mathbf{v}_G$ and $\\mathbf{v}_D$ are horizontal (perpendicular to the vertical line $OD$), the instantaneous centre $I$ of zero velocity of the planet wheel lies on the vertical line $OD$. Let $I$ lie at signed distance $l$ below $G$ (toward $O$).<br>• For instantaneous clockwise rotation of the planet wheel about $I$ with angular velocity $\\omega_p$: $$v_G = l\\omega_p = 3r\\omega_L \\qquad \\text{and} \\qquad v_D = (l + r)\\omega_p = 4r\\omega_A$$<br>• Dividing directly (or substituting $\\omega_p = 4\\omega_A - 3\\omega_L$ into $l = v_G/\\omega_p$): $$\\frac{l + r}{l} = \\frac{4\\omega_A}{3\\omega_L} \\implies 1 + \\frac{r}{l} = \\frac{4\\omega_A}{3\\omega_L} \\implies \\frac{r}{l} = \\frac{4\\omega_A - 3\\omega_L}{3\\omega_L}$$ $$\\therefore\\; l = \\mathbf{\\frac{3\\omega_L \\cdot r}{4\\omega_A - 3\\omega_L}}$$ measured vertically below $G$ toward $O$ when $4\\omega_A > 3\\omega_L$ (and above $G$ when $4\\omega_A < 3\\omega_L$; for instance, if $\\omega_A = 0$, $l = -r$ places $I$ directly at the stationary contact point $D$).<br><br><strong>(iii) Motion when $\\omega_A = 0.75\\omega_L$:</strong><br>Substituting $\\omega_A = 0.75\\omega_L = \\tfrac{3}{4}\\omega_L$ into (i) and (ii): $$\\omega_p = 4(0.75\\omega_L) - 3\\omega_L = \\mathbf{0}, \\qquad l = \\frac{3\\omega_L r}{0} \\to \\infty$$<br>• Because $\\omega_p = 0$ (and the instantaneous centre lies at infinity), the planet wheel <strong>does not rotate (spin) about its own axis $G$</strong> — every line fixed on the planet wheel maintains a constant orientation in space.<br>• Instead, every point on the planet wheel shares the exact same velocity $\\mathbf{v} = \\mathbf{v}_G$ (magnitude $3r\\omega_L$), so the planet wheel undergoes <strong>pure curvilinear (circular) translation</strong> — revolving in a circular path of radius $3r$ about the annular centre $O$ with the carrier link at $\\omega_L$ (like a Ferris-wheel cabin).<br><em>(Answer-sheet note: Page 4 of the handwritten answer key wrote “no rotation or revolution; pure translation motion”, while the revised sheet on Page 5 corrected this to “does not rotate about its own axis; it only has the revolution motion about point $O$”. Technically, both describe <strong>circular/curvilinear translation</strong>: zero self-rotation about $G$, pure revolution about $O$.)</em>'
  },
  {
    id: 'ME17-Q2',
    numberLabel: 'Q2',
    year: '2018 · 17 Batch',
    unit: 'Velocity & Acceleration Diagrams',
    section: 'Dynamics · Structured',
    layoutTag: 'Structured · Geneva Indexing Wheel, Gruebler DOF & Coriolis',
    kind: 'structured',
    diagram: 'me17-q2',
    diagramLabel: 'Figure Q2 · Six-Slot Geneva Indexing Wheel Mechanism',
    diagramAlt:
      'Six-slot Geneva indexing wheel mechanism showing fixed frame (1), driving pinion (2), driver wheel B (3) pivoted at O rotating anticlockwise at 10 rad/s, fixed pin Q on B sliding inside the upper-left slot of indexing wheel A (4) pivoted at C, with angles QOC = 30 degrees, QCO = 30 degrees, and OQ = CQ = 0.2 m.',
    givenData: [
      'Links: (1) Frame, (2) Driving pinion, (3) Driver wheel $B$, (4) Indexing wheel $A$',
      '$\\omega_B = 10\\text{ rad s}^{-1}$ (constant, anticlockwise)',
      '$OQ = CQ = 0.2\\text{ m}$',
      '$\\angle QOC = 30^\\circ$, $\\angle QCO = 30^\\circ$',
      'Pin $Q$ fixed on $B$ slides in slot of $A$'
    ],
    text: 'Refer to the indexing wheel mechanism shown in Figure Q2 and answer parts (i)–(iv).',
    subParts: [
      {
        label: '(i)',
        text: "Use Gruebler's equation and show, $\\text{DOF} = 1$ of the mechanism. Why $\\text{DOF} = 0$, and $\\text{DOF} = 2$ is not suitable for a working mechanism."
      },
      {
        label: '(ii)',
        givenData: [
          '$A$: Indexing wheel',
          'Wheel $B$: $\\omega = 10\\text{ rad s}^{-1}$ (constant, CCW)',
          '$OQ = CQ = 0.2\\text{ m}$'
        ],
        text: '$A$: Indexing wheel. Wheel $B$ is rotating at $\\omega = 10\\text{ rad s}^{-1}$ constant speed. $Q$ is a fixed point on $B$ wheel that can slide through slots in indexing wheel. At the given moment, $OQ = CQ = 0.2\\text{ m}$. Draw a velocity diagram and find the angular velocity of the indexing wheel.'
      },
      {
        label: '(iii)',
        text: 'Draw an acceleration diagram and find the angular acceleration of indexing wheel. Is it accelerating or decelerating.'
      },
      {
        label: '(iv)',
        text: 'What is the reaction on Indexing wheel by $Q$?'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'For (i), count $N = 4$ links: (1) fixed frame, (2) driving pinion, (3) driver wheel $B$, (4) indexing wheel $A$, with $L = 3$ revolute lower pairs and $H = 2$ higher pairs (gear/rim contact $(2,3)$ and pin-in-slot $(3,4)$).',
      'For (ii), let $Q\'$ be the point on indexing wheel $A$ coincident with pin $Q$: $v_Q = \\omega_B \\cdot OQ = 2.0\\text{ m/s}$ perpendicular to $OQ$ (at $120^\\circ$). Close the right-angled velocity triangle $\\mathbf{v}_Q = \\mathbf{v}_{Q\'} + \\mathbf{v}_{Q/Q\'}$ with $\\mathbf{v}_{Q\'} \\perp CQ$ and $\\mathbf{v}_{Q/Q\'} \\parallel CQ$.',
      'For (iii) & (iv), include the Coriolis acceleration $a_c = 2\\omega_A v_{Q\'/Q} = 10\\sqrt{3} \\approx 17.32\\text{ m/s}^2$ (rotate $\\mathbf{v}_{Q\'/Q}$ by $90^\\circ$ in the CW sense of $\\omega_A$), compare the senses of $\\omega_A$ and $\\alpha_A$, and take moments $\\tau_C = I_C \\alpha_A$ about $C$.'
    ],
    exp: '<strong>(i) Gruebler’s Equation &amp; Mobility ($\\text{DOF} = 1$):</strong><br>• <strong>Number of links ($N = 4$):</strong> (1) Fixed frame/ground, (2) Small driving pinion/wheel at bottom-left, (3) Driver wheel $B$ carrying fixed pin $Q$, and (4) Six-slot indexing wheel $A$.<br>• <strong>Lower pairs ($L = 3$):</strong> Three revolute (turning) pairs — $(1, 2)$ pinion on frame, $(3, 1)$ driver wheel $B$ at pivot $O$, and $(4, 1)$ indexing wheel $A$ at pivot $C$.<br>• <strong>Higher pairs ($H = 2$):</strong> $(2, 3)$ meshing/rolling contact between driving pinion (2) and wheel $B$ (3), and $(3, 4)$ pin-in-slot joint between pin $Q$ on (3) and the radial slot of wheel $A$ (4) (permits both sliding along the slot and relative rotation, removing only 1 DOF).<br>• <strong>Gruebler–Kutzbach equation:</strong> $$\\text{DOF} = F = 3(N - 1) - 2L - H = 3(4 - 1) - 2(3) - 2 = 9 - 6 - 2 = \\mathbf{1}$$<br>• <strong>Why $\\text{DOF} = 0$ and $\\text{DOF} = 2$ are unsuitable for a single-input working mechanism:</strong><br>&nbsp;&nbsp;– <strong>$\\text{DOF} = 0$:</strong> The links form a rigid <em>structure</em> (locked frame) with zero mobility — no relative movement can occur, so the assembly is stuck in one position.<br>&nbsp;&nbsp;– <strong>$\\text{DOF} = 2$:</strong> The mechanism is <em>under-constrained</em> for a single input — two independent inputs are needed to fix all link positions, so one input cannot produce a single definite, predictable output motion.<br><br><strong>(ii) Velocity Diagram &amp; Angular Velocity of Indexing Wheel $A$:</strong><br>Take $+x$ along $O \\to C$ (rightward) and $+y$ upward. Then $OQ$ lies at $30^\\circ$ and $CQ$ lies at $150^\\circ$ ($30^\\circ$ above $-x$). Let $Q$ be the pin fixed on $B$, and $Q\'$ be the coincident point instantaneously on indexing wheel $A$.<br>• <strong>Velocity of pin $Q$ (vector $\\vec{oq}$):</strong> $$v_Q = \\omega_B \\cdot OQ = 10 \\times 0.2 = 2.0\\text{ m/s}$$ directed perpendicular to $OQ$ in the anticlockwise sense of $\\omega_B$, i.e., up-left at $120^\\circ$ ($60^\\circ$ above $-x$).<br>• <strong>Velocity of coincident point $Q\'$ on $A$ (vector $\\vec{oq\'}$):</strong> $v_{Q\'} = \\omega_A \\cdot CQ = 0.2\\,\\omega_A$, perpendicular to slot $CQ$ (along the $60^\\circ / 240^\\circ$ line).<br>• <strong>Relative sliding velocity $\\mathbf{v}_{Q/Q\'}$ (vector $\\vec{q\'q}$):</strong> parallel to slot $CQ$ (along the $150^\\circ / 330^\\circ$ line).<br>• <strong>Velocity polygon ($\\mathbf{v}_Q = \\mathbf{v}_{Q\'} + \\mathbf{v}_{Q/Q\'}$):</strong> From pole $o$, draw $\\vec{oq} = 2.0\\text{ m/s}$ at $120^\\circ$, a line through $o$ along $60^\\circ$, and a line through $q$ parallel to slot $CQ$ ($150^\\circ / 330^\\circ$) meeting at $q\'$. Because $60^\\circ$ and $150^\\circ$ are orthogonal, $\\triangle oq\'q$ is a $30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$ right triangle with $\\angle oq\'q = 90^\\circ$ and $\\angle qoq\' = 60^\\circ$:<br>$$v_{Q\'} = oq\' = oq\\cos 60^\\circ = 2.0 \\times 0.5 = 1.0\\text{ m/s} \\quad (\\text{up-right at } 60^\\circ)$$<br>$$v_{Q/Q\'} = q\'q = oq\\sin 60^\\circ = 2.0 \\times \\frac{\\sqrt{3}}{2} = \\sqrt{3} \\approx 1.732\\text{ m/s} \\quad (\\text{outward along } C \\to Q,\\; 150^\\circ)$$<br>Since $Q\'$ moves up-right ($60^\\circ$) perpendicular to $CQ$, indexing wheel $A$ rotates <strong>clockwise</strong> about $C$:<br>$$0.2\\,\\omega_A = 1.0 \\implies \\omega_A = \\mathbf{5.0\\text{ rad/s}\\text{ (clockwise)}}$$<br><br><strong>(iii) Acceleration Diagram, Angular Acceleration $\\alpha_A$ &amp; Deceleration Check:</strong><br>Write the vector acceleration polygon from pole $o_1$ using $\\mathbf{a}_{Q\'} = \\mathbf{a}_{Q\'}^n + \\mathbf{a}_{Q\'}^t = \\mathbf{a}_Q + 2\\boldsymbol{\\omega}_A \\times \\mathbf{v}_{Q\'/Q} + \\mathbf{a}_{Q\'/Q}^{\\text{slide}}$:<br>1. <strong>Acceleration of pin $Q$ ($\\vec{o_1 q_1}$):</strong> Constant $\\omega_B = 10\\text{ rad/s}$ ($\\alpha_B = 0$), so purely centripetal toward $O$ (down-left at $210^\\circ$, $30^\\circ$ below $-x$): $$a_Q = \\omega_B^2 \\cdot OQ = 10^2(0.2) = 20.0\\text{ m/s}^2$$<br>2. <strong>Centripetal acceleration of $Q\'$ ($\\vec{o_1 x_1}$):</strong> Directed toward pivot $C$ along $Q \\to C$ (down-right at $330^\\circ$, $30^\\circ$ below $+x$): $$a_{Q\'}^n = \\omega_A^2 \\cdot CQ = 5^2(0.2) = 5.0\\text{ m/s}^2$$<br>3. <strong>Tangential acceleration of $Q\'$ ($\\vec{x_1 q_1\'}$):</strong> Magnitude $a_{Q\'}^t = 0.2\\,\\alpha_A$, perpendicular to $CQ$ (along $60^\\circ / 240^\\circ$).<br>4. <strong>Coriolis acceleration of $Q\'$ relative to $Q$ ($\\vec{q_1 y_1} = 2\\boldsymbol{\\omega}_A \\times \\mathbf{v}_{Q\'/Q}$):</strong><br>&nbsp;&nbsp;• Velocity $\\mathbf{v}_{Q\'/Q} = \\vec{qq\'}$ has magnitude $\\sqrt{3} \\approx 1.73205\\text{ m/s}$ directed down-right along $Q \\to C$ ($330^\\circ$).<br>&nbsp;&nbsp;• Magnitude: $a_c = 2\\omega_A |\\mathbf{v}_{Q\'/Q}| = 2(5)(\\sqrt{3}) = 10\\sqrt{3} \\approx 17.3205\\text{ m/s}^2$.<br>&nbsp;&nbsp;• Direction: rotate $\\mathbf{v}_{Q\'/Q}$ ($330^\\circ$) by $90^\\circ$ in the <strong>clockwise</strong> sense of $\\boldsymbol{\\omega}_A$ $\\implies 330^\\circ - 90^\\circ = 240^\\circ$ (<strong>down-left</strong>, $60^\\circ$ below $-x$, parallel to $\\vec{x_1 q_1\'}$).<br>5. <strong>Relative sliding acceleration ($\\vec{y_1 q_1\'}$):</strong> Parallel to slot $CQ$ ($150^\\circ / 330^\\circ$, perpendicular to $\\vec{q_1 y_1}$ and $\\vec{x_1 q_1\'}$).<br><br>Closing the polygon (projecting onto the $240^\\circ$ direction perpendicular to slot $CQ$ eliminates both $\\vec{o_1 x_1}$ and $\\vec{y_1 q_1\'}$):<br>$$x_1 q_1\' = q_1 y_1 + (o_1 q_1)\\cos(240^\\circ - 210^\\circ) = 10\\sqrt{3} + 20\\cos 30^\\circ = 10\\sqrt{3} + 10\\sqrt{3} = 20\\sqrt{3} \\approx 34.641\\text{ m/s}^2$$ directed <strong>down-left at $240^\\circ$</strong> (which produces an <strong>anticlockwise</strong> rotation about $C$).<br>$$0.2\\,\\alpha_A = 20\\sqrt{3} \\implies \\alpha_A = 100\\sqrt{3} \\approx \\mathbf{173.21\\text{ rad/s}^2\\text{ (anticlockwise)}}$$<br><em>(Cross-check along $Q \\to C$ ($330^\\circ$): $y_1 q_1\' = 5 - 20\\cos 120^\\circ = 15\\text{ m/s}^2$, so pin outward sliding acceleration is $\\ddot{r} = +15\\text{ m/s}^2$.)</em><br>• <strong>Accelerating or decelerating?</strong> Because $\\omega_A = 5\\text{ rad/s}$ is <strong>clockwise</strong> while $\\alpha_A = 173.21\\text{ rad/s}^2$ is <strong>anticlockwise</strong> (opposite directions), the indexing wheel $A$ is <strong>decelerating</strong>.<br><br><strong>(iv) Reaction Force $R$ on Indexing Wheel $A$ by Pin $Q$:</strong><br>Since the mass and inertia of indexing wheel $A$ are not given numerically, express $R$ symbolically using the standard assumptions:<br>• Pivot $C$ is the centre of gravity (COG) of the symmetrical indexing wheel $A$.<br>• Friction between pin $Q$ and the slot walls is negligible, so the contact reaction $R$ acts <strong>normal (perpendicular)</strong> to slot $CQ$.<br>• Let indexing wheel $A$ have mass $m$ and centroidal radius of gyration $k_G$ about $C$ (so $I_C = m k_G^2$).<br><br>Taking moments about fixed pivot $C$ (the weight $mg$ and pivot support reaction at $C$ pass through $C$ and exert zero moment), the net torque must be <strong>anticlockwise</strong> to match $\\alpha_A$:<br>$$\\sum \\tau_C = I_C \\alpha_A \\quad (\\text{CCW +}): \\qquad R \\times 0.2 = (m k_G^2)(100\\sqrt{3})$$ $$R = \\frac{100\\sqrt{3}}{0.2}\\,m k_G^2 = 500\\sqrt{3}\\,m k_G^2 \\approx \\mathbf{866.03\\,m k_G^2\\text{ N}}$$ (equivalently $R = 500\\sqrt{3}\\,I_C \\approx 866.03\\,I_C\\text{ N}$), acting perpendicular to slot $CQ$ directed <strong>down-left at $60^\\circ$ below the negative horizontal ($240^\\circ$)</strong>.'
  },
  {
    id: 'ME17-Q3',
    numberLabel: 'Q3',
    year: '2018 · 17 Batch',
    unit: 'Mechanical Vibrations',
    section: 'Dynamics · Structured',
    layoutTag: 'Structured · Robot Arm Torsional Critical Damping',
    kind: 'structured',
    diagram: 'me17-q3',
    diagramLabel: 'Figure Q3 · Robot Arm with Torsional Suspension Unit & 3 kg Load',
    diagramAlt:
      'Horizontal robot arm of length L = 1.4 m mounted on a fixed torsional suspension unit comprising a spring and damper, holding a 3 kg load in its gripper, with small angular oscillation theta shown below the horizontal centerline.',
    givenData: [
      'Load mass: $M = 3\\text{ kg}$',
      'Load radius of gyration: $k_G = 100\\text{ mm} = 0.1\\text{ m}$',
      'Pivot-to-load distance: $L = 1.4\\text{ m}$',
      'Arm moment of inertia (without load): $I_0 = 3\\text{ kg}\\cdot\\text{m}^2$',
      'Spring torsional stiffness: $k_t = 5\\text{ kNm/rad} = 5000\\text{ N}\\cdot\\text{m/rad}$',
      'Condition: Critically damped ($\\zeta = 1$)'
    ],
    text: 'Robot arm holds a 3 kg load as shown in Figure Q3. Arm is supported by a torsional suspension unit comprising of a spring and a damper. Spring torsional stiffness $= 5\\text{ kNm/rad}$. Arm without the load has a moment of inertia, $I_0 = 3\\text{ kgm}^2$. Radius of gyration of the load $= 100\\text{ mm}$ and mass $= 3\\text{ kg}$. If system is critically damped find $C_t$ (damping constant).',
    opts: [],
    ans: -1,
    hints: [
      'Compute the total mass moment of inertia $I$ of the arm + load about the pivot $O$ using the parallel axis theorem for the load: $I = I_0 + M k_G^2 + M L^2$ (remember to convert $k_G = 100\\text{ mm} = 0.1\\text{ m}$).',
      'For small angular oscillations $\\theta$ about the horizontal static equilibrium position, the linearized equation of motion is $I\\ddot{\\theta} + C_t\\dot{\\theta} + k_t\\theta = 0$ (gravity torque varies as $\\cos\\theta \\approx 1$, giving zero first-order restoring stiffness).',
      'Set the damping ratio $\\zeta = \\dfrac{C_t}{2I\\omega_n} = \\dfrac{C_t}{2\\sqrt{I k_t}} = 1$ and solve for $C_t = 2\\sqrt{I k_t}$ with $k_t = 5000\\text{ N}\\cdot\\text{m/rad}$.'
    ],
    exp: '<strong>Step 1 — Total Mass Moment of Inertia $I$ about the Pivot $O$:</strong><br>Convert all quantities to SI units: $M = 3\\text{ kg}$, $k_G = 100\\text{ mm} = 0.1\\text{ m}$, $L = 1.4\\text{ m}$, $I_0 = 3\\text{ kg}\\cdot\\text{m}^2$, $k_t = 5\\text{ kNm/rad} = 5 \\times 10^3\\text{ N}\\cdot\\text{m/rad}$.<br>By the parallel axis theorem, the moment of inertia of the gripped load about pivot $O$ is $I_{\\text{load}} = M k_G^2 + M L^2$. Adding the arm’s inertia $I_0$: $$\\begin{aligned} I &= I_0 + M k_G^2 + M L^2 \\\\ &= 3 + 3(0.1)^2 + 3(1.4)^2 \\\\ &= 3 + 0.03 + 5.88 = \\mathbf{8.91\\text{ kg}\\cdot\\text{m}^2} \\end{aligned}$$<br><br><strong>Step 2 — Equation of Motion &amp; Critical Damping Condition:</strong><br>At the horizontal static equilibrium position ($\\theta = 0$), the gravitational weight torque is balanced by the static pre-twist of the torsional spring. For small angular oscillations $\\theta$ about horizontal, $\\cos\\theta = 1 - \\mathcal{O}(\\theta^2)$ contributes zero first-order restoring stiffness, so the linearized torsional equation of motion is: $$I\\ddot{\\theta} + C_t\\dot{\\theta} + k_t\\theta = 0$$<br>The undamped natural angular frequency is: $$\\omega_n = \\sqrt{\\frac{k_t}{I}} = \\sqrt{\\frac{5000}{8.91}} \\approx 23.689\\text{ rad/s}$$<br>The damping ratio $\\zeta$ (also denoted $\\beta$) is: $$\\zeta = \\frac{C_t}{2 I \\omega_n} = \\frac{C_t}{2 I \\sqrt{k_t / I}} = \\frac{C_t}{2\\sqrt{I k_t}}$$<br><br><strong>Step 3 — Solve for Critical Damping Constant $C_t$:</strong><br>For a critically damped system, $\\zeta = 1$: $$\\begin{aligned} C_t &= 2\\sqrt{I k_t} \\\\ &= 2\\sqrt{8.91 \\times 5 \\times 10^3} \\\\ &= 2\\sqrt{44{,}550} \\\\ &= \\mathbf{422.137\\text{ N}\\cdot\\text{m}\\cdot\\text{s/rad}} \\quad (\\text{or } 422.14\\text{ N}\\cdot\\text{m per rad/s}) \\end{aligned}$$'
  }
];
