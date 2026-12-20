import type { PlaygroundQuestion } from '../types';

export const ME1032_2017_QUESTIONS: PlaygroundQuestion[] = [
  // ===========================================================================
  // SECTION B — DYNAMICS (Q21–Q22, Structured · Pages 11–12 of 13)
  // Note: Source archive PDF contains Dynamics Section B (Q21–Q22) only.
  // ===========================================================================
  {
    id: 'ME16-Q21',
    numberLabel: 'Q21',
    year: '2017 · 16 Batch',
    unit: 'Instantaneous Centres',
    section: 'Section B · Dynamics (Structured)',
    layoutTag: 'Structured · Curved Rod & Rollers IC (14 Marks)',
    kind: 'structured',
    marks: '14 Marks',
    diagram: 'me16-q21',
    diagramLabel: 'Figure Q21 · Rigid Curved Rod with Rollers A and B',
    diagramAlt:
      'Rigid curved rod AB pivoted at end A to a roller of radius 0.2 m on a fixed convex cylindrical surface of radius 1.2 m (line OA at 45 degrees from vertical) and at end B to a roller of radius 0.3 m rotating clockwise at 5 rad/s on a fixed horizontal surface aligned with centre O at horizontal distance 2 m.',
    givenData: [
      'Roller $A$ radius $r_A = 0.2\\text{ m}$ (no slip on cylinder)',
      'Roller $B$ radius $r_B = 0.3\\text{ m}$ (no slip on horizontal surface)',
      'Fixed convex cylindrical surface radius $R = 1.2\\text{ m}$ (centre $O$)',
      '$OA$ at $45^\\circ$ from vertical; horizontal distance $O$ to $B$ $= 2\\text{ m}$',
      '$\\omega_B = 5\\text{ rad/s}$ (clockwise)'
    ],
    text: 'Two rollers of radii 0.2 m and 0.3 m are pivoted at two ends A and B of a rigid curved rod respectively as shown in Figure Q21. Roller at A is in contact with a fixed convex cylindrical surface of radius 1.2 m and roller at B is in contact with a fixed horizontal surface as shown. At the instant shown, roller at B has an angular velocity of 5 rad/s in clockwise. Assume both rollers do not slip over their contact surfaces.\nFor questions 21 and 22 you may assume the following expressions, with usual notation, for the radial and transverse components of velocity and acceleration of a particle in plane-polar coordinates: $v_r = \\dot{r},\\; v_\\theta = (\\dot{\\theta} \\times r),\\; a_r = (\\ddot{r} + \\dot{\\theta} \\times (\\dot{\\theta} \\times r)),\\; a_\\theta = ((\\ddot{\\theta} \\times r) + (2\\dot{\\theta} \\times \\dot{r}))$.',
    subParts: [
      {
        label: '(a)',
        marks: '06 Marks',
        text: 'Find the position of the instantaneous centre of rotation of the rod.'
      },
      {
        label: '(b)',
        marks: '04 Marks',
        text: 'Determine the angular velocity of the rod for the instant shown.'
      },
      {
        label: '(c)',
        marks: '04 Marks',
        text: 'Find the absolute velocity of point A and the angular velocity of the roller at A.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'Since roller A rolls on a fixed cylinder centered at O, point A moves along a circle of radius $OA = 1.2 + 0.2 = 1.4\\text{ m}$ ($\\mathbf{v}_A \\perp OA$). Point B moves horizontally on the ground, so $\\mathbf{v}_B$ is horizontal.',
      'Locate instantaneous centre $I$ where radial line $OA$ extended (at $45^\\circ$) meets the vertical line through $B$ ($x = 2\\text{ m}$). Watch the elevation of pin $B$: $B$ sits $r_B = 0.3\\text{ m}$ above the horizontal line through $O$!',
      'Compute $v_B = \\omega_B r_B = 1.5\\text{ m/s}$ (right), then $\\omega_{AB} = v_B / IB$ with $IB = 2.0 - 0.3 = 1.7\\text{ m}$, $v_A = \\omega_{AB} \\cdot IA$ with $IA = 2\\sqrt{2} - 1.4$, and $\\omega_A = v_A / r_A$.'
    ],
    exp: '<strong>Coordinate Setup:</strong> Take origin $O(0, 0)$ at the centre of the fixed convex cylindrical surface, with $+x$ horizontal to the right along the fixed horizontal ground surface and $+y$ vertically upward.<br>• Centre of roller $A$ lies at distance $OA = R + r_A = 1.2 + 0.2 = 1.4\\text{ m}$ from $O$ along the $45^\\circ$ ray: $A = (1.4\\sin 45^\\circ,\\, 1.4\\cos 45^\\circ) = (0.990\\text{ m},\\, 0.990\\text{ m})$.<br>• Centre of roller $B$ rests on the horizontal ground at horizontal offset $2.0\\text{ m}$ from $O$ and height $r_B = 0.3\\text{ m}$ above the ground: $B = (2.0\\text{ m},\\, 0.3\\text{ m})$.<br><br><strong>(a) Position of the Instantaneous Centre $I$ of Rod $AB$ [06 Marks]:</strong><br>• Because roller $A$ stays in contact with the fixed cylindrical surface centered at $O$, pivot $A$ moves along a concentric circular arc of radius $1.4\\text{ m}$, so $\\mathbf{v}_A \\perp OA$. The normal to $\\mathbf{v}_A$ through $A$ is therefore line $OA$ extended ($y = x$, at $45^\\circ$ above horizontal).<br>• Because roller $B$ rolls on the fixed horizontal surface, pivot $B$ moves horizontally ($\\mathbf{v}_B$ along $+x$). The normal to $\\mathbf{v}_B$ through $B$ is therefore the vertical line through $B$ ($x = 2.0\\text{ m}$).<br>• The instantaneous centre $I$ lies at the intersection of these two normals:<br>$$x_I = 2.0\\text{ m}, \\qquad y_I = x_I \\tan 45^\\circ = \\mathbf{2.0\\text{ m}}$$<br>Hence $I$ is located <strong>$2.0\\text{ m}$ vertically above the horizontal ground datum line through $O$ along the vertical line through $B$</strong>, which gives:<br>• Vertical distance from pivot $B$ to $I$: $IB = y_I - r_B = 2.0 - 0.3 = \\mathbf{1.7\\text{ m}}$ vertically above $B$.<br>• Distance along ray $OA$ from $O$ to $I$: $OI = \\sqrt{2.0^2 + 2.0^2} = 2\\sqrt{2} \\approx 2.8284\\text{ m}$.<br>• Distance from pivot $A$ to $I$: $IA = OI - OA = 2\\sqrt{2} - 1.4 \\approx \\mathbf{1.4284\\text{ m}}$ beyond $A$ along $OA$ extended.<br><br><strong>(b) Angular Velocity of the Rod $\\omega_{AB}$ [04 Marks]:</strong><br>Since roller $B$ rolls clockwise without slipping on the fixed horizontal surface (instantaneous zero velocity at the bottom contact point):<br>$$v_B = \\omega_B r_B = 5 \\times 0.3 = 1.5\\text{ m/s}\\quad (\\text{horizontally to the right})$$<br>Using instantaneous centre $I$ located vertically <em>above</em> $B$ at $IB = 1.7\\text{ m}$, rightward motion of $B$ rotates the rod <strong>anticlockwise</strong> about $I$:<br>$$\\omega_{AB} = \\frac{v_B}{IB} = \\frac{1.5}{1.7} = \\frac{15}{17} \\approx \\mathbf{0.882\\text{ rad/s}\\;(\\text{anticlockwise})}$$<br><br><strong>(c) Absolute Velocity of Point $A$ and Angular Velocity of Roller $A$ [04 Marks]:</strong><br>• <strong>Absolute velocity of $A$:</strong><br>$$v_A = \\omega_{AB} \\cdot IA = \\frac{15}{17}\\left(2\\sqrt{2} - 1.4\\right) = 0.882353 \\times 1.428427 = \\mathbf{1.260\\text{ m/s}}$$<br>Since rod $AB$ rotates anticlockwise about $I$ (which lies up-right of $A$ along $OA$), $\\mathbf{v}_A$ is directed perpendicular to $OA$ <strong>downward and to the right</strong> (at $45^\\circ$ below the $+x$-axis, tangent to the convex cylinder moving clockwise around $O$).<br>• <strong>Angular velocity of roller $A$:</strong> Because roller $A$ rolls without slipping on the fixed convex surface, its contact point $C_A$ has zero instantaneous velocity, so $v_A = \\omega_A r_A$:<br>$$\\omega_A = \\frac{v_A}{r_A} = \\frac{1.2604}{0.2} = \\mathbf{6.30\\text{ rad/s}\\;(\\text{clockwise})}$$<br><em>(Answer PDF comparison note: The handwritten Answer PDF initially used $IB = 2\\text{ m}$ and crossed it out to correctly use $IB = 1.7\\text{ m} \\implies \\omega_{AB} = 0.882\\text{ rad/s}$; using rounded $0.882$ gave $v_A = 1.259\\text{ m/s}$ vs exact $1.260\\text{ m/s}$ and $\\omega_A = 6.3\\text{ rad/s}$, and did not state the senses: rod $AB$ anticlockwise, roller $A$ clockwise.)</em>'
  },
  {
    id: 'ME16-Q22',
    numberLabel: 'Q22',
    year: '2017 · 16 Batch',
    unit: 'Velocity & Acceleration Diagrams',
    section: 'Section B · Dynamics (Structured)',
    layoutTag: 'Structured · Gear-Slotted Lever Piston & Kinetics (22 Marks)',
    kind: 'structured',
    marks: '22 Marks',
    diagram: 'me16-q22',
    diagramLabel: 'Figure Q22 · Gear-Driven Slotted Lever and Vertical Piston Mechanism',
    diagramAlt:
      'Gear A (label 2, pivot O) meshes with Gear B (label 3, pivot P) rotating anticlockwise at 10 rad/s, fitted with a rigid slotted lever inclined at 60 degrees to the vertical engaging Pin Q on a 6 kg piston (label 4) moving vertically inside a fixed cylinder (label 1) at horizontal offset 0.866 m against a 200 N downward load.',
    givenData: [
      'Vertical downward load on piston: $F_{\\text{load}} = 200\\text{ N}$',
      'Combined mass (Piston + Pin $Q$): $m = 6\\text{ kg}$ ($g = 9.81\\text{ m/s}^2$)',
      'Gear B speed: $\\omega_B = \\dot{\\theta} = 10\\text{ rad/s}$ anticlockwise (uniform $\\Rightarrow \\ddot{\\theta} = 0$)',
      'Lever inclination: $60^\\circ$ from vertical ($\\theta = 30^\\circ$ above horizontal)',
      'Horizontal offset $P$ to cylinder axis: $d = 0.866\\text{ m} \\;(\\Rightarrow PQ = 1.00\\text{ m})$',
      'Link labels: 1-Fixed members, 2-Gear A, 3-Gear B, 4-Piston and Pin; neglect sliding friction'
    ],
    text: 'Figure Q22 shows a mechanism used to traverse a piston against a vertical load of 200 N, in a fixed vertical cylinder. Pin Q is rigidly attached to the piston and the combination weighs 6 kg. The pin is in contact with a slotted lever rigidly fitted on gear wheel B as shown. Gear wheel B is driven at a uniform angular speed of 10 rad/s anticlockwise by gear wheel A as shown. Gears A and B are rotating about fixed axes O and P respectively.\nFor questions 21 and 22 you may assume the following expressions, with usual notation, for the radial and transverse components of velocity and acceleration of a particle in plane-polar coordinates: $v_r = \\dot{r},\\; v_\\theta = (\\dot{\\theta} \\times r),\\; a_r = (\\ddot{r} + \\dot{\\theta} \\times (\\dot{\\theta} \\times r)),\\; a_\\theta = ((\\ddot{\\theta} \\times r) + (2\\dot{\\theta} \\times \\dot{r}))$.',
    subParts: [
      {
        label: '(a)',
        marks: '04 Marks',
        text: "Identify the types of kinematic pairs and use Gruebler's equation to assess, based on the overall number of degrees of freedom, the mobility of the system as a kinematic link mechanism. Choose the appropriate elements with labels 1-Fixed members, 2-Gear A, 3-Gear B, and 4-Piston and Pin."
      },
      {
        label: '(b)',
        marks: '05 Marks',
        text: "Sketch the velocity diagram for the instant shown and determine the velocity of the piston and the sliding velocity between the pin and the slotted lever. Take the point on the slotted lever as $Q'$ coinciding with the point $Q$ on the pin."
      },
      {
        label: '(c)',
        marks: '08 Marks',
        text: 'Sketch the acceleration diagram for the instant shown and determine the acceleration of the piston.'
      },
      {
        label: '(d)',
        marks: '05 Marks',
        text: 'Considering dynamic equilibrium condition of the piston for the given configuration, determine the reaction on pin Q exerted by the slotted lever. Hence calculate the torque required to drive gear B. Neglect sliding friction.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), count $n = 4$ links and check pair (3–4) carefully: Pin Q (fixed to piston 4) both slides AND rotates inside the slot of link 3, so (3–4) is a higher pair (pin-in-slot) alongside gear mesh (2–3), giving $j_1 = 3$, $j_2 = 2$, and $F = 1$.',
      'In (b) and (c), use $\\theta = 90^\\circ - 60^\\circ = 30^\\circ$ above horizontal and $r = PQ = 0.866 / \\cos 30^\\circ = 1.00\\text{ m}$ to get $v_{Q\'} = 10\\text{ m/s}$, $a_{Q\'}^n = r\\omega^2 = 100\\text{ m/s}^2$ toward $P$, and Coriolis $a_c = 2\\omega v_{Q/Q\'} = 115.47\\text{ m/s}^2$ up-left.',
      'In (d), apply vertical dynamic equilibrium to the 6 kg piston ($R\\cos 30^\\circ - 200 - mg = m a_Q$) because the frictionless slot reaction $R$ acts perpendicular to the lever, then take moments about $P$ for uniform-speed Gear B ($T = R \\cdot PQ$).'
    ],
    exp: '<strong>(a) Kinematic Pairs &amp; Gruebler’s Mobility [04 Marks]:</strong><br>Links ($n = 4$): <strong>1</strong>-Fixed members (frame, pivots $O, P$, fixed cylinder), <strong>2</strong>-Gear A, <strong>3</strong>-Gear B (with rigidly fitted slotted lever), <strong>4</strong>-Piston and Pin $Q$.<br>• <strong>Lower (primary) pairs ($j_1 = 3$):</strong><br>&nbsp;&nbsp;(1–2) turning/revolute pair (Gear A on fixed axis $O$);<br>&nbsp;&nbsp;(1–3) turning/revolute pair (Gear B on fixed axis $P$);<br>&nbsp;&nbsp;(1–4) sliding/prismatic pair (Piston inside fixed vertical cylinder).<br>• <strong>Higher pairs ($j_2 = 2$):</strong><br>&nbsp;&nbsp;(2–3) gear-tooth meshing contact between Gear A and Gear B (rolling + sliding);<br>&nbsp;&nbsp;(3–4) pin-in-slot contact between the slotted lever (3) and rigidly attached Pin $Q$ (4) (line contact permitting both relative sliding along the slot and relative rotation — 2 DOFs, 1 constraint).<br>• <strong>Gruebler–Kutzbach equation:</strong><br>$$F = 3(n - 1) - 2j_1 - j_2 = 3(4 - 1) - 2(3) - 2 = 9 - 6 - 2 = \\mathbf{1}$$<br><strong>Assessment:</strong> Since $F = 1$, the system is a <strong>fully constrained kinematic link mechanism</strong> with 1 degree of freedom (a single input rotation of Gear A uniquely determines the motion of Gear B and the piston). <em>(Note: Modeling an explicit sliding block as Link 5 on Pin Q gives $n = 5,\\; j_1 = 5,\\; j_2 = 1 \\implies F = 3(4) - 2(5) - 1 = 1$, identical mobility.)</em><br><em>(Discrepancy note vs. Answer PDF: The handwritten Answer PDF misclassified pair (3–4) as a lower pair ($L = 4, H = 1$) and computed $F = 3(3) - 8 - 1 = 0$, which would erroneously imply a locked rigid structure rather than a 1-DOF movable mechanism.)</em><br><br><strong>(b) Velocity Diagram, Piston Velocity &amp; Sliding Velocity [05 Marks]:</strong><br>The slotted lever makes $60^\\circ$ with the vertical, i.e., $\\theta = 30^\\circ$ above the $+x$ horizontal. The radial distance from $P$ to Pin $Q$ is:<br>$$r = PQ = PQ\' = \\frac{0.866}{\\cos 30^\\circ} = \\frac{0.866}{\\sqrt{3}/2} \\approx \\mathbf{1.000\\text{ m}}$$<br>Using $\\mathbf{v}_Q = \\mathbf{v}_{Q\'} + \\mathbf{v}_{Q/Q\'}$ from fixed velocity pole $o, p$:<br>1. <strong>Velocity of $Q\'$ on slotted lever:</strong> $v_{Q\'} = \\omega_B r = 10 \\times 1.00 = 10\\text{ m/s}$, perpendicular to $PQ$ in the anticlockwise sense (directed up-left at $120^\\circ$ from $+x$, i.e., $30^\\circ$ left of upward vertical).<br>2. <strong>Direction of $\\mathbf{v}_Q$:</strong> vertically upward along the fixed cylinder axis ($90^\\circ$).<br>3. <strong>Direction of $\\mathbf{v}_{Q/Q\'}$:</strong> parallel to slot $PQ$ ($30^\\circ$ above horizontal).<br>Since $\\mathbf{v}_{Q\'} \\perp \\mathbf{v}_{Q/Q\'}$, the velocity diagram $\\triangle p q\' q$ is a $30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$ right triangle with vertical hypotenuse $pq$ pointing upward:<br>$$v_Q = \\frac{v_{Q\'}}{\\cos 30^\\circ} = \\frac{10}{\\sqrt{3}/2} = \\frac{20}{\\sqrt{3}} \\approx \\mathbf{11.55\\text{ m/s}\\;(\\text{vertically upward})}$$<br>$$v_{\\text{sliding}} = v_{Q/Q\'} = \\dot{r} = v_{Q\'}\\tan 30^\\circ = \\frac{10}{\\sqrt{3}} \\approx \\mathbf{5.77\\text{ m/s}\\;(\\text{radially outward along slot, away from }P\\text{)}}$$<br><em>(Answer PDF note: Magnitudes $11.547\\text{ m/s}$ and $5.7735\\text{ m/s}$ match, though the Answer PDF sketched the triangle inverted downward.)</em><br><br><strong>(c) Acceleration Diagram &amp; Piston Acceleration [08 Marks]:</strong><br>Using $\\mathbf{a}_Q = \\mathbf{a}_{Q\'}^n + \\mathbf{a}_{Q\'}^t + \\mathbf{a}_c + \\mathbf{a}_{Q/Q\'}^r$ from fixed acceleration pole $p$:<br>1. <strong>Centripetal acceleration of $Q\'$:</strong> $a_{Q\'}^n = r\\omega_B^2 = 1.00 \\times 10^2 = 100\\text{ m/s}^2$, directed radially inward from $Q\'$ toward $P$ ($-\\hat{e}_r$, down-left at $210^\\circ$).<br>2. <strong>Tangential acceleration of $Q\'$:</strong> $a_{Q\'}^t = r\\ddot{\\theta} = 0$ (uniform angular speed).<br>3. <strong>Coriolis acceleration of $Q$ relative to $Q\'$:</strong><br>$$a_c = 2\\omega_B v_{Q/Q\'} = 2(10)\\left(\\frac{10}{\\sqrt{3}}\\right) = \\frac{200}{\\sqrt{3}} \\approx 115.47\\text{ m/s}^2$$<br>&nbsp;&nbsp;Direction: rotating $\\mathbf{v}_{Q/Q\'}$ ($+\\hat{e}_r$, outward at $30^\\circ$) by $90^\\circ$ in the anticlockwise sense of $\\boldsymbol{\\omega}_B$ gives $+\\hat{e}_\\theta$ ($120^\\circ$, perpendicular to slot, directed <strong>up-left</strong>).<br>4. <strong>Relative sliding acceleration $\\mathbf{a}_{Q/Q\'}^r = \\ddot{r}\\,\\hat{e}_r$:</strong> parallel to slot $PQ$ ($30^\\circ$), drawn from the tip of $\\mathbf{a}_c$ to intersect the vertical line of piston acceleration through pole $p$ at point $q$.<br><br>Projecting the closed acceleration polygon onto the transverse unit vector $\\hat{e}_\\theta$ (perpendicular to the slot, which eliminates both $a_{Q\'}^n$ and $\\ddot{r}$):<br>$$a_Q \\cos 30^\\circ = a_c = \\frac{200}{\\sqrt{3}} \\implies a_Q = \\frac{200/\\sqrt{3}}{\\sqrt{3}/2} = \\frac{400}{3} \\approx \\mathbf{133.33\\text{ m/s}^2\\;(\\text{vertically upward})}$$<br><em>(Cross-check: radial acceleration $a_r = \\ddot{r} - r\\omega_B^2 = a_Q\\sin 30^\\circ = +66.67\\text{ m/s}^2 \\implies \\ddot{r} = +166.67\\text{ m/s}^2$ outward; and analytically $y_Q = d\\tan\\theta \\implies \\ddot{y}_Q = 2d\\omega_B^2\\sec^2\\theta\\tan\\theta = 133.33\\text{ m/s}^2$. Note: The handwritten Answer PDF had a slip writing $a_r = \\ddot{r} - 0 = \\ddot{r}$, though its diagram included $100\\text{ m/s}^2$ and yielded the same $a_Q = 133.33\\text{ m/s}^2$.)</em><br><br><strong>(d) Reaction on Pin $Q$ &amp; Torque to Drive Gear B [05 Marks]:</strong><br>Isolate the Piston + Pin $Q$ assembly ($m = 6\\text{ kg}$, $g = 9.81\\text{ m/s}^2$). Since sliding friction is neglected, the contact reaction $\\mathbf{R}$ exerted by the slotted lever on Pin $Q$ acts purely perpendicular to the slot ($+\\hat{e}_\\theta$, at $30^\\circ$ left of the upward vertical), and the smooth cylinder wall exerts only a horizontal normal force (no vertical friction).<br>• Vertical dynamic equilibrium ($\\sum F_y = m a_Q$, upward positive):<br>$$R\\cos 30^\\circ - F_{\\text{load}} - mg = m a_Q$$<br>$$R\\cos 30^\\circ = 200 + 6(9.81) + 6\\left(\\frac{400}{3}\\right) = 200 + 58.86 + 800.00 = 1058.86\\text{ N}$$<br>$$R = \\frac{1058.86}{\\cos 30^\\circ} = \\frac{1058.86}{\\sqrt{3}/2} \\approx \\mathbf{1222.67\\text{ N}}$$<br>(directed perpendicular to the slotted lever, up-left at $30^\\circ$ to the upward vertical).<br>• <strong>Torque required to drive Gear B:</strong> Pin $Q$ exerts an equal and opposite force $R = 1222.67\\text{ N}$ perpendicular to the slotted lever at moment arm $PQ = 1.00\\text{ m}$ from fixed pivot $P$. Because Gear B rotates at uniform angular velocity ($\\ddot{\\theta} = 0$, neglecting unstated lever weight):<br>$$T = R \\cdot PQ = 1222.67 \\times 1.00 = \\mathbf{1222.67\\text{ N}\\cdot\\text{m}\\;(\\text{anticlockwise})}$$<br><em>(Power cross-check: $P_{\\text{in}} = T\\omega_B = 12{,}226.7\\text{ W} = (F_{\\text{load}} + mg + m a_Q)v_Q = P_{\\text{out}}$. Answer PDF note: Using rounded $a_Q = 133.33\\text{ m/s}^2$ gave $F_y = 1058.84\\text{ N}$, $R = 1222.64\\text{ N}$, and $T = 1222.64\\text{ N}\\cdot\\text{m}$.)</em>'
  }
];
