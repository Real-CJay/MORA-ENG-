import type { PlaygroundQuestion } from '../types';

export const MA1014_2015_QUESTIONS: PlaygroundQuestion[] = [
  // ============================================================================
  // SECTION A · LOGIC & SET THEORY (Q1–Q3 · 100 MARKS EACH)
  // ============================================================================
  {
    id: 'MA14-Q1',
    numberLabel: 'Q1',
    year: '14 Batch · June 2015',
    unit: 'Logic & Set Theory',
    section: 'Section A · Logic & Set Theory',
    layoutTag: 'Structured · Predicate Truth Values, Propositional Deduction, Conditionals & Quantifiers (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(d) on predicate truth values over restricted integer domains, formal propositional deduction, conditional statements, and quantified syllogisms.',
    subParts: [
      {
        label: '(a)',
        marks: '30 Marks',
        text: 'Let $P(x, y)$ be the predicate $2x + y = xy$, where the domain of discourse for $x$ is $\\{u / u \\in \\mathbb{Z} \\text{ and } u \\neq 1\\}$ and the domain of discourse for $y$ is $\\{u / u \\in \\mathbb{Z} \\text{ and } u \\neq 2\\}$. Determine the truth value of each statement. Show work or briefly explain.'
      },
      {
        label: '(a)(i)',
        text: '$P(-1, -1)$'
      },
      {
        label: '(a)(ii)',
        text: '$\\exists y\\, P(4, y)$'
      },
      {
        label: '(a)(iii)',
        text: '$\\forall x\\,\\exists y\\, P(x, y)$'
      },
      {
        label: '(a)(iv)',
        text: '$\\forall x\\,\\forall y\\, [(P(x, y) \\wedge (x > 0)) \\Rightarrow (y > 1)]$'
      },
      {
        label: '(b)',
        marks: '25 Marks',
        text: 'Show that the following argument form $p \\vee q,\\; q \\Rightarrow r,\\; (p \\wedge s) \\Rightarrow t,\\; \\sim r,\\; \\sim q \\Rightarrow (u \\wedge s)$ therefore $t$ [is valid].'
      },
      {
        label: '(c)',
        marks: '20 Marks',
        text: 'Determine the truth value of the following statements:'
      },
      {
        label: '(c)(i)',
        text: 'If $3 \\times 5 = 15$ then $3 + 5 = 8$'
      },
      {
        label: '(c)(ii)',
        text: 'If $3 \\times 5 = 24$ then $3 + 5 = 10$'
      },
      {
        label: '(d)',
        marks: '25 Marks',
        text: 'State following statements using mathematical quantifiers and prove or disprove the conclusion:<br>"All gamblers are bound for ruin. No one bound to ruin is happy. <strong>Therefore</strong> no gamblers are happy."'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), rewrite $2x + y = xy$ as $(x - 1)(y - 2) = 2$, or $y = 2 + \\frac{2}{x - 1}$. That instantly reveals all integer solutions and shows why $x > 0$ (with $x \\neq 1$) forces $y > 2 > 1$.',
      'In (b), start with $q \\Rightarrow r$ and $\\sim r$ via Modus Tollens to get $\\sim q$, then derive $p$ (Disjunctive Syllogism) and $u \\wedge s$ (Modus Ponens) to build $p \\wedge s$.',
      'In (c), remember a conditional $P \\Rightarrow Q$ is only false when $P$ is true and $Q$ is false. In (d), translate each sentence with $\\forall x$ and combine them by Hypothetical Syllogism.'
    ],
    exp:
      '<strong>(a) Truth values of predicate statements [30 Marks]:</strong><br>' +
      'First rearrange $P(x, y):\\; 2x + y = xy$ over $x \\in \\mathbb{Z} \\setminus \\{1\\}$ and $y \\in \\mathbb{Z} \\setminus \\{2\\}$: ' +
      '$$xy - 2x - y = 0 \\iff (x - 1)(y - 2) = 2 \\iff y = 2 + \\frac{2}{x - 1}.$$' +
      '• <strong>(i) $P(-1, -1)$:</strong> Substitute $x = -1, y = -1$: $\\text{LHS} = 2(-1) + (-1) = -3$, while $\\text{RHS} = (-1)(-1) = 1 \\neq -3$. Truth value: <strong>False</strong>.<br>' +
      '• <strong>(ii) $\\exists y\\, P(4, y)$:</strong> Setting $x = 4$ gives $8 + y = 4y \\implies 3y = 8 \\implies y = \\frac{8}{3} \\notin \\mathbb{Z}$. Since no integer $y$ satisfies $P(4, y)$, the truth value is <strong>False</strong>.<br>' +
      '• <strong>(iii) $\\forall x\\,\\exists y\\, P(x, y)$:</strong> From part (ii), $x = 4$ lies in the domain of $x$ ($4 \\in \\mathbb{Z}, 4 \\neq 1$) yet has no corresponding $y$ in the domain of $y$. Thus $x = 4$ is a counterexample (in fact, integer solutions exist only when $(x - 1) \\mid 2$, i.e. $x \\in \\{-1, 0, 2, 3\\}$). Truth value: <strong>False</strong>.<br>' +
      '• <strong>(iv) $\\forall x\\,\\forall y\\, [(P(x, y) \\wedge (x > 0)) \\Rightarrow (y > 1)]$:</strong> Suppose $P(x, y)$ holds and $x > 0$. Since $x \\in \\mathbb{Z}$ and $x \\neq 1$, we must have $x \\ge 2$, so $x - 1 \\ge 1 > 0$. Then ' +
      '$$y = 2 + \\frac{2}{x - 1} > 2 > 1$$ ' +
      '(specifically, the only integer solutions with $x > 0$ are $(x, y) = (2, 4)$ and $(3, 3)$, both of which satisfy $y > 1$). Truth value: <strong>True</strong>.<br><br>' +
      '<strong>(b) Proof of validity of the argument form [25 Marks]:</strong><br>' +
      'Given premises: (1) $p \\vee q$, (2) $q \\Rightarrow r$, (3) $(p \\wedge s) \\Rightarrow t$, (4) $\\sim r$, (5) $\\sim q \\Rightarrow (u \\wedge s)$.<br>' +
      '1. $\\sim q$ — Modus Tollens from (2) and (4)<br>' +
      '2. $p$ — Disjunctive Syllogism from (1) and Step 1<br>' +
      '3. $u \\wedge s$ — Modus Ponens from (5) and Step 1<br>' +
      '4. $s$ — Simplification from Step 3<br>' +
      '5. $p \\wedge s$ — Conjunction from Step 2 and Step 4<br>' +
      '6. <strong>$t$</strong> — Modus Ponens from (3) and Step 5.<br>' +
      'Hence the argument form is <strong>valid</strong>.<br><br>' +
      '<strong>(c) Truth values of conditional statements [20 Marks]:</strong><br>' +
      '• <strong>(i)</strong> "$3 \\times 5 = 15$" is True (T) and "$3 + 5 = 8$" is True (T). Since $\\text{T} \\Rightarrow \\text{T} \\equiv \\text{T}$, the statement is <strong>True</strong>.<br>' +
      '• <strong>(ii)</strong> "$3 \\times 5 = 24$" is False (F) and "$3 + 5 = 10$" is False (F). Since $\\text{F} \\Rightarrow \\text{F} \\equiv \\text{T}$ (a conditional with a false antecedent is vacuously true), the statement is <strong>True</strong>.<br><br>' +
      '<strong>(d) Quantified translation and proof [25 Marks]:</strong><br>' +
      'Let the universe of discourse be the set of all people, and define predicates:<br>' +
      '• $P(x)$: "$x$ is a gambler",<br>' +
      '• $Q(x)$: "$x$ is bound for ruin",<br>' +
      '• $R(x)$: "$x$ is happy".<br>' +
      'Symbolic form:<br>' +
      '• Premise (1): $\\forall x\\,(P(x) \\Rightarrow Q(x))$ ("All gamblers are bound for ruin")<br>' +
      '• Premise (2): $\\forall x\\,(Q(x) \\Rightarrow \\sim R(x))$ ("No one bound to ruin is happy")<br>' +
      '• Conclusion: $\\forall x\\,(P(x) \\Rightarrow \\sim R(x))$ ("No gamblers are happy").<br>' +
      '<em>Proof:</em> Let $c$ be an arbitrary person in the domain.<br>' +
      '1. $P(c) \\Rightarrow Q(c)$ — Universal Instantiation from (1)<br>' +
      '2. $Q(c) \\Rightarrow \\sim R(c)$ — Universal Instantiation from (2)<br>' +
      '3. $P(c) \\Rightarrow \\sim R(c)$ — Hypothetical Syllogism from Step 1 and Step 2<br>' +
      '4. <strong>$\\forall x\\,(P(x) \\Rightarrow \\sim R(x))$</strong> — Universal Generalization from Step 3 (since $c$ was arbitrary).<br>' +
      'Therefore the conclusion is <strong>valid (proved)</strong>.'
  },
  {
    id: 'MA14-Q2',
    numberLabel: 'Q2',
    year: '14 Batch · June 2015',
    unit: 'Logic & Set Theory',
    section: 'Section A · Logic & Set Theory',
    layoutTag: 'Structured · Mathematical Induction, Equivalence Relations, Classes & Pigeonhole Principle (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(d) on mathematical induction, congruence modulo $n$ as an equivalence relation, properties of equivalence classes, and the pigeonhole principle.<br><em>[Note: Parts (b)–(d) are reconstructed from the 2015 solution scripts because printed pp. 3–4 were omitted from the question paper scan; they share the remaining 75 Marks of Q2.]</em>',
    subParts: [
      {
        label: '(a)',
        marks: '25 Marks',
        text: 'Prove that for any natural number $n$, $$2(\\sqrt{n + 1} - 1) < 1 + \\frac{1}{\\sqrt{2}} + \\frac{1}{\\sqrt{3}} + \\cdots + \\frac{1}{\\sqrt{n}}.$$'
      },
      {
        label: '(b)',
        text: '<em>[Reconstructed]</em> Let $n$ be a fixed positive integer and define a relation $R$ on $\\mathbb{Z}$ by $a R b$ if and only if $a - b$ is a multiple of $n$ (i.e. $a - b = nk$ for some $k \\in \\mathbb{Z}$). Prove that $R$ is an equivalence relation.'
      },
      {
        label: '(c)',
        text: '<em>[Reconstructed]</em> Let $R$ be an equivalence relation on a set $A$, and for each $x \\in A$ let $[x] = \\{a \\in A \\mid a R x\\}$ denote the equivalence class of $x$. Prove that:'
      },
      {
        label: '(c)(i)',
        text: '$[x] = [y] \\iff x R y$.'
      },
      {
        label: '(c)(ii)',
        text: 'For any two equivalence classes $[x]$ and $[y]$, either $[x] \\cap [y] = \\emptyset$ or $[x] = [y]$.'
      },
      {
        label: '(d)',
        text: '<em>[Reconstructed]</em> Using the Pigeonhole Principle, prove that for any $n$ integers $a_1, a_2, \\dots, a_n$, there exists a consecutive block $a_{k+1} + a_{k+2} + \\cdots + a_m$ ($0 \\le k < m \\le n$) whose sum is divisible by $n$.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), use induction on $n$: in the inductive step, rationalize $2(\\sqrt{k+2} - \\sqrt{k+1}) = \\frac{2}{\\sqrt{k+2} + \\sqrt{k+1}} < \\frac{2}{2\\sqrt{k+1}} = \\frac{1}{\\sqrt{k+1}}$.',
      'In (b), check reflexivity ($a - a = 0$), symmetry ($b - a = -(a - b)$), and transitivity ($a - c = (a - b) + (b - c)$). In (c), use reflexivity, symmetry, and transitivity directly.',
      'In (d), consider the $n$ prefix sums $S_1 = a_1,\\; S_2 = a_1 + a_2,\\; \\dots,\\; S_n = a_1 + \\cdots + a_n$ modulo $n$: either one is $0 \\pmod n$, or two share a non-zero remainder in $\\{1, \\dots, n - 1\\}$.'
    ],
    exp:
      '<strong>(a) Proof by mathematical induction [25 Marks]:</strong><br>' +
      'Let $P(n)$ be the inequality $2(\\sqrt{n + 1} - 1) < \\sum_{i=1}^{n} \\frac{1}{\\sqrt{i}}$ for $n \\in \\mathbb{N} = \\{1, 2, 3, \\dots\\}$.<br>' +
      '• <em>Base case ($n = 1$):</em> $\\text{LHS} = 2(\\sqrt{2} - 1) \\approx 0.828 < 1 = \\text{RHS}$ (since $\\sqrt{2} < \\frac{3}{2} \\iff 2 < \\frac{9}{4}$). Thus $P(1)$ holds.<br>' +
      '• <em>Inductive hypothesis:</em> Assume $P(k)$ holds for some integer $k \\ge 1$: ' +
      '$$2(\\sqrt{k + 1} - 1) < 1 + \\frac{1}{\\sqrt{2}} + \\cdots + \\frac{1}{\\sqrt{k}}.$$' +
      '• <em>Inductive step:</em> Add $\\frac{1}{\\sqrt{k + 1}}$ to both sides of the inductive hypothesis: ' +
      '$$2(\\sqrt{k + 1} - 1) + \\frac{1}{\\sqrt{k + 1}} < 1 + \\frac{1}{\\sqrt{2}} + \\cdots + \\frac{1}{\\sqrt{k}} + \\frac{1}{\\sqrt{k + 1}}.$$' +
      'Now compare $2(\\sqrt{k + 2} - 1)$ with $2(\\sqrt{k + 1} - 1) + \\frac{1}{\\sqrt{k + 1}}$ by rationalizing the difference: ' +
      '$$2(\\sqrt{k + 2} - \\sqrt{k + 1}) = \\frac{2\\bigl((k + 2) - (k + 1)\\bigr)}{\\sqrt{k + 2} + \\sqrt{k + 1}} = \\frac{2}{\\sqrt{k + 2} + \\sqrt{k + 1}} < \\frac{2}{\\sqrt{k + 1} + \\sqrt{k + 1}} = \\frac{1}{\\sqrt{k + 1}},$$' +
      'where the strict inequality holds because $\\sqrt{k + 2} > \\sqrt{k + 1} > 0$. Therefore: ' +
      '$$2(\\sqrt{k + 2} - 1) = 2(\\sqrt{k + 1} - 1) + 2(\\sqrt{k + 2} - \\sqrt{k + 1}) < 2(\\sqrt{k + 1} - 1) + \\frac{1}{\\sqrt{k + 1}} < \\sum_{i=1}^{k+1} \\frac{1}{\\sqrt{i}}.$$' +
      'Hence $P(k + 1)$ holds, and by the Principle of Mathematical Induction, <strong>the inequality holds for all $n \\in \\mathbb{N}$</strong>.<br><br>' +
      '<strong>(b) Congruence modulo $n$ is an equivalence relation:</strong><br>' +
      'We verify all three equivalence-relation axioms for all $a, b, c \\in \\mathbb{Z}$:<br>' +
      '1. <em>Reflexive:</em> $a - a = 0 = n \\cdot 0$ with $0 \\in \\mathbb{Z}$, so $a R a$.<br>' +
      '2. <em>Symmetric:</em> Suppose $a R b$, so $a - b = nk$ for some $k \\in \\mathbb{Z}$. Then $b - a = n(-k)$ with $-k \\in \\mathbb{Z}$, so $b R a$.<br>' +
      '3. <em>Transitive:</em> Suppose $a R b$ and $b R c$, so $a - b = nk_1$ and $b - c = nk_2$ for some $k_1, k_2 \\in \\mathbb{Z}$. Adding gives $a - c = (a - b) + (b - c) = n(k_1 + k_2)$ with $k_1 + k_2 \\in \\mathbb{Z}$, so $a R c$.<br>' +
      'Since $R$ is reflexive, symmetric, and transitive, <strong>$R$ is an equivalence relation on $\\mathbb{Z}$</strong>.<br><br>' +
      '<strong>(c) Properties of equivalence classes:</strong><br>' +
      '• <strong>(i) Proof of $[x] = [y] \\iff x R y$:</strong><br>' +
      '($\\Rightarrow$) Assume $[x] = [y]$. By reflexivity of $R$, $x R x$, so $x \\in [x] = [y]$. By definition of $[y]$, this gives $x R y$.<br>' +
      '($\\Leftarrow$) Assume $x R y$. Let $a \\in [x]$ be arbitrary; then $a R x$. Since $a R x$ and $x R y$, transitivity gives $a R y$, so $a \\in [y]$. Hence $[x] \\subseteq [y]$. By symmetry of $R$, $x R y$ implies $y R x$, so by the same argument $[y] \\subseteq [x]$. Thus <strong>$[x] = [y]$</strong>.<br><br>' +
      '• <strong>(ii) Proof that $[x] \\cap [y] = \\emptyset$ or $[x] = [y]$:</strong><br>' +
      'Suppose $[x] \\cap [y] \\neq \\emptyset$. Then there exists some element $z \\in [x] \\cap [y]$, meaning $z R x$ and $z R y$. By symmetry, $z R x \\implies x R z$. Combining $x R z$ and $z R y$ by transitivity yields $x R y$. By part (c)(i), this implies <strong>$[x] = [y]$</strong>. Therefore either $[x] \\cap [y] = \\emptyset$ or $[x] = [y]$.<br><br>' +
      '<strong>(d) Pigeonhole Principle proof for a consecutive sum divisible by $n$:</strong><br>' +
      'Define the $n$ prefix sums: ' +
      '$$S_1 = a_1, \\quad S_2 = a_1 + a_2, \\quad \\dots, \\quad S_n = a_1 + a_2 + \\cdots + a_n.$$' +
      'Consider the remainder $r_j \\in \\{0, 1, 2, \\dots, n - 1\\}$ when each $S_j$ is divided by $n$:<br>' +
      '• <em>Case 1:</em> Some prefix sum $S_m$ ($1 \\le m \\le n$) has remainder $r_m = 0$. Then $n \\mid S_m = a_1 + a_2 + \\cdots + a_m$, which is a consecutive block with $k = 0$ and $m \\ge 1$.<br>' +
      '• <em>Case 2:</em> No $S_j$ has remainder $0$. Then all $n$ prefix sums $S_1, \\dots, S_n$ (the <em>pigeons</em>) take remainders in the set $\\{1, 2, \\dots, n - 1\\}$, which has only $n - 1$ values (the <em>pigeonholes</em>). By the <strong>Pigeonhole Principle</strong>, there exist indices $1 \\le k < m \\le n$ with $S_k \\equiv S_m \\pmod{n}$. Subtracting gives: ' +
      '$$S_m - S_k = a_{k+1} + a_{k+2} + \\cdots + a_m \\equiv 0 \\pmod{n}.$$' +
      'In both cases, <strong>there exists a consecutive block of terms whose sum is divisible by $n$</strong>.'
  },
  {
    id: 'MA14-Q3',
    numberLabel: 'Q3',
    year: '14 Batch · June 2015',
    unit: 'Logic & Set Theory',
    section: 'Section A · Logic & Set Theory',
    layoutTag: 'Structured · Boolean Algebra, DNF & Logic Circuits, Set Proofs & 4-Variable K-Map (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(d) on Boolean algebra axioms and simplification, disjunctive normal form and logic circuit diagrams, set identities, and Karnaugh-map minimization.<br><em>[Note: Part (a) and the stem/truth table of part (b) are reconstructed from the 2015 solution scripts because printed pp. 3–4 were omitted from the question paper scan.]</em>',
    subParts: [
      {
        label: '(a)',
        marks: '25 Marks',
        text: '<em>[Reconstructed; 25 Marks deduced from $100 - (30 + 20 + 25)$]</em> Answer the following on Boolean algebra:'
      },
      {
        label: '(a)(i)',
        text: 'State the axioms (laws) of a Boolean algebra.'
      },
      {
        label: '(a)(ii)',
        text: 'Using the laws of Boolean algebra, simplify $A \\cdot (A + B) + (B + A \\cdot A)(A + B)$.'
      },
      {
        label: '(b)',
        marks: '30 Marks',
        text: '<em>[Stem & truth table reconstructed]</em> Consider the Boolean function $f(x, y, z)$ defined by the truth table below:',
        dataTable: {
          caption: 'Truth Table · Boolean Function f(x, y, z)',
          headers: ['$x$', '$y$', '$z$', '$f(x, y, z)$'],
          rows: [
            ['1', '1', '1', '1'],
            ['1', '1', '0', '1'],
            ['1', '0', '1', '1'],
            ['1', '0', '0', '0'],
            ['0', '1', '1', '0'],
            ['0', '1', '0', '0'],
            ['0', '0', '1', '0'],
            ['0', '0', '0', '0']
          ]
        }
      },
      {
        label: '(b)(i)',
        text: 'Find disjunctive normal form of the function.'
      },
      {
        label: '(b)(ii)',
        text: 'Draw logic circuit diagram for the function.'
      },
      {
        label: '(b)(iii)',
        text: 'Simplify the expression of part (i) using Boolean algebra.'
      },
      {
        label: '(b)(iv)',
        text: 'Redraw the equivalent simplified logic circuit diagram for the function.'
      },
      {
        label: '(c)',
        marks: '20 Marks',
        text: 'For the three sets $A, B, C$ Show that'
      },
      {
        label: '(c)(i)',
        text: '$A - (B \\cup C) = (A - B) \\cap (A - C)$'
      },
      {
        label: '(c)(ii)',
        text: 'If $A \\subseteq B$ then $\\overline{B} \\subseteq \\overline{A}$'
      },
      {
        label: '(d)',
        marks: '25 Marks',
        text: 'Apply the Karnaugh map method and simplify the following Boolean expression $$\\overline{A}\\,\\overline{B}CD + \\overline{A}B\\overline{C}\\,\\overline{D} + AB\\overline{C}D + ABCD + AB\\overline{C}\\,\\overline{D} + \\overline{A}\\,\\overline{B}\\,\\overline{C}D + A\\overline{B}C\\overline{D}.$$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a)(ii), use the idempotent law $A \\cdot A = A$ and $(A + B)(A + B) = A + B$, then factor $(A + 1)(A + B) = A + B$.',
      'In (b), collect the three rows where $f = 1$ for DNF ($xyz + xy\\overline{z} + x\\overline{y}z$), combine $xy(z + \\overline{z}) = xy$, and distribute $y + \\overline{y}z = (y + \\overline{y})(y + z) = y + z$ to reach $x(y + z)$.',
      'In (d), plot the seven minterms $\\Sigma m(1, 3, 4, 10, 12, 13, 15)$ on a $4 \\times 4$ K-map: three essential pairs plus the isolated cell $m_{10}$ cover every $1$, leaving the pair $\\{m_{12}, m_{13}\\}$ redundant.'
    ],
    exp:
      '<strong>(a) Boolean algebra axioms and simplification [25 Marks]:</strong><br>' +
      '• <strong>(i) Axioms of a Boolean algebra $(B, +, \\cdot, \\overline{\\phantom{x}}, 0, 1)$:</strong> For all $a, b, c \\in B$:<br>' +
      '1. <em>Closure:</em> $a + b \\in B$ and $a \\cdot b \\in B$.<br>' +
      '2. <em>Commutative laws:</em> $a + b = b + a$ and $a \\cdot b = b \\cdot a$.<br>' +
      '3. <em>Associative laws:</em> $(a + b) + c = a + (b + c)$ and $(a \\cdot b) \\cdot c = a \\cdot (b \\cdot c)$.<br>' +
      '4. <em>Distributive laws:</em> $a \\cdot (b + c) = (a \\cdot b) + (a \\cdot c)$ and $a + (b \\cdot c) = (a + b) \\cdot (a + c)$.<br>' +
      '5. <em>Identity laws:</em> There exist distinct elements $0, 1 \\in B$ such that $a + 0 = a$ and $a \\cdot 1 = a$.<br>' +
      '6. <em>Complement laws:</em> For each $a \\in B$, there exists $\\overline{a} \\in B$ such that $a + \\overline{a} = 1$ and $a \\cdot \\overline{a} = 0$.<br><br>' +
      '• <strong>(ii) Simplification of $A \\cdot (A + B) + (B + A \\cdot A)(A + B)$:</strong><br>' +
      '$$\\begin{aligned} A \\cdot (A + B) + (B + A \\cdot A)(A + B) &= A \\cdot (A + B) + (B + A)(A + B) && \\text{(Idempotent law: } A \\cdot A = A\\text{)} \\\\ &= A \\cdot (A + B) + (A + B)(A + B) && \\text{(Commutative law)} \\\\ &= A \\cdot (A + B) + (A + B) && \\text{(Idempotent law: } X \\cdot X = X\\text{)} \\\\ &= A \\cdot (A + B) + 1 \\cdot (A + B) && \\text{(Identity law)} \\\\ &= (A + 1) \\cdot (A + B) && \\text{(Distributive law)} \\\\ &= 1 \\cdot (A + B) && \\text{(Domination/Null law: } A + 1 = 1\\text{)} \\\\ &= \\mathbf{A + B} && \\text{(Identity law).} \\end{aligned}$$<br>' +
      '<strong>(b) DNF, logic circuits, and simplification [30 Marks]:</strong><br>' +
      '• <strong>(i) Disjunctive Normal Form (DNF):</strong> Reading the three rows where $f(x, y, z) = 1$ — $(1,1,1)$, $(1,1,0)$, and $(1,0,1)$ — gives: ' +
      '$$\\mathbf{f(x, y, z) = xyz + xy\\overline{z} + x\\overline{y}z}.$$' +
      '• <strong>(ii) Logic circuit diagram for the DNF:</strong> Feed inputs $x, y, z$ into two NOT gates producing $\\overline{y}$ and $\\overline{z}$; feed $(x, y, z)$, $(x, y, \\overline{z})$, and $(x, \\overline{y}, z)$ into three 3-input AND gates producing $xyz$, $xy\\overline{z}$, and $x\\overline{y}z$; connect the three AND-gate outputs to a 3-input OR gate to output $f(x, y, z)$.<br><br>' +
      '• <strong>(iii) Algebraic simplification:</strong> ' +
      '$$\\begin{aligned} f(x, y, z) &= xyz + xy\\overline{z} + x\\overline{y}z \\\\ &= xy(z + \\overline{z}) + x\\overline{y}z && \\text{(Distributive law)} \\\\ &= xy \\cdot 1 + x\\overline{y}z = xy + x\\overline{y}z && \\text{(Complement \\& Identity laws)} \\\\ &= x(y + \\overline{y}z) && \\text{(Distributive law)} \\\\ &= x(y + \\overline{y})(y + z) && \\text{(Distributive law)} \\\\ &= x \\cdot 1 \\cdot (y + z) = \\mathbf{x(y + z)} \\; (= xy + xz) && \\text{(Complement \\& Identity laws).} \\end{aligned}$$' +
      '• <strong>(iv) Simplified logic circuit diagram:</strong> Feed inputs $y$ and $z$ into a single 2-input OR gate to form $(y + z)$, then feed $x$ and $(y + z)$ into a single 2-input AND gate to output <strong>$x(y + z)$</strong> (only 2 gates total; equivalently, for $xy + xz$, use two 2-input AND gates feeding one 2-input OR gate).<br><br>' +
      '<strong>(c) Set-theory proofs [20 Marks]:</strong><br>' +
      '• <strong>(i) Proof of $A - (B \\cup C) = (A - B) \\cap (A - C)$:</strong> For any element $x$: ' +
      '$$\\begin{aligned} x \\in A - (B \\cup C) &\\iff x \\in A \\wedge x \\notin (B \\cup C) \\\\ &\\iff x \\in A \\wedge \\sim(x \\in B \\vee x \\in C) \\\\ &\\iff x \\in A \\wedge (x \\notin B \\wedge x \\notin C) && \\text{(De Morgan\'s law)} \\\\ &\\iff (x \\in A \\wedge x \\notin B) \\wedge (x \\in A \\wedge x \\notin C) && \\text{(Idempotent, Commutative \\& Associative)} \\\\ &\\iff x \\in (A - B) \\cap (A - C). \\end{aligned}$$' +
      'Hence <strong>$A - (B \\cup C) = (A - B) \\cap (A - C)$</strong>.<br><br>' +
      '• <strong>(ii) Proof that $A \\subseteq B \\implies \\overline{B} \\subseteq \\overline{A}$:</strong> Suppose $A \\subseteq B$, and let $x \\in \\overline{B}$ be arbitrary (in universal set $U$). Then $x \\notin B$. If $x$ were in $A$, then $A \\subseteq B$ would imply $x \\in B$, contradicting $x \\notin B$. Hence $x \\notin A$, so $x \\in \\overline{A}$. Since $x \\in \\overline{B}$ was arbitrary, <strong>$\\overline{B} \\subseteq \\overline{A}$</strong>.<br><br>' +
      '<strong>(d) Karnaugh-map minimization [25 Marks]:</strong><br>' +
      'Convert each of the 7 minterms to binary $(A, B, C, D)$:<br>' +
      '• $\\overline{A}\\,\\overline{B}\\,\\overline{C}D = 0001 = m_1$, $\\quad \\overline{A}\\,\\overline{B}CD = 0011 = m_3$,<br>' +
      '• $\\overline{A}B\\overline{C}\\,\\overline{D} = 0100 = m_4$, $\\quad A\\overline{B}C\\overline{D} = 1010 = m_{10}$,<br>' +
      '• $AB\\overline{C}\\,\\overline{D} = 1100 = m_{12}$, $\\quad AB\\overline{C}D = 1101 = m_{13}$, $\\quad ABCD = 1111 = m_{15}$.<br>' +
      'Arrange on a 4-variable K-map (rows $AB \\in \\{00, 01, 11, 10\\}$, columns $CD \\in \\{00, 01, 11, 10\\}$):<br>' +
      '$$\\begin{array}{c|cccc} AB \\setminus CD & 00 & 01 & 11 & 10 \\\\ \\hline 00 & 0 & 1 & 1 & 0 \\\\ 01 & 1 & 0 & 0 & 0 \\\\ 11 & 1 & 1 & 1 & 0 \\\\ 10 & 0 & 0 & 0 & 1 \\end{array}$$' +
      'Form the largest power-of-2 groups (prime implicants):<br>' +
      '1. Pair $\\{m_1, m_3\\}$ (row $00$, cols $01, 11$) $\\to \\overline{A}\\,\\overline{B}D$ — <em>essential</em> (unique cover of $m_1, m_3$).<br>' +
      '2. Pair $\\{m_4, m_{12}\\}$ (rows $01, 11$, col $00$) $\\to B\\overline{C}\\,\\overline{D}$ — <em>essential</em> (unique cover of $m_4$).<br>' +
      '3. Pair $\\{m_{13}, m_{15}\\}$ (row $11$, cols $01, 11$) $\\to ABD$ — <em>essential</em> (unique cover of $m_{15}$).<br>' +
      '4. Isolated cell $\\{m_{10}\\}$ (row $10$, col $10$) $\\to A\\overline{B}C\\overline{D}$ — <em>essential</em> (no adjacent $1$s).<br>' +
      '<em>(Note: the pair $\\{m_{12}, m_{13}\\} \\to AB\\overline{C}$ is redundant because both $m_{12}$ and $m_{13}$ are already covered by essential prime implicants.)</em><br>' +
      'Therefore the unique minimal sum-of-products expression is: ' +
      '$$\\mathbf{\\overline{A}\\,\\overline{B}D + B\\overline{C}\\,\\overline{D} + ABD + A\\overline{B}C\\overline{D}}.$$'
  },

  // ============================================================================
  // SECTION B · REAL ANALYSIS (Q4–Q6 · 100 MARKS EACH)
  // ============================================================================
  {
    id: 'MA14-Q4',
    numberLabel: 'Q4',
    year: '14 Batch · June 2015',
    unit: 'Real Analysis',
    section: 'Section B · Real Analysis',
    layoutTag: 'Structured · Supremum of Sum Sets, Mean Value Theorem & Rolle\'s Theorem Application (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a) and (b) on the completeness property of $\\mathbb{R}$ (supremum of $A + B$), the Mean Value Theorem, and an application of Rolle\'s theorem to a trigonometric equation.',
    subParts: [
      {
        label: '(a)',
        marks: '40 Marks',
        text: 'Let $A$ and $B$ be two non empty subsets of $\\mathbb{R}$ which are bounded above. In standard notation, we denote the set of real numbers $\\{x + y \\mid x \\in A \\text{ and } y \\in B\\}$ by $A + B$. Prove that the set $A + B$ is bounded above and that $\\sup(A + B) = \\sup A + \\sup B$.'
      },
      {
        label: '(b)(i)',
        marks: '20 Marks',
        text: 'State and prove the mean value theorem.'
      },
      {
        label: '(b)(ii)',
        marks: '40 Marks',
        text: 'By applying either Rolle\'s theorem or the mean value theorem on a suitable function, show that there is $\\theta \\in \\left(\\dfrac{13\\pi}{6}, \\dfrac{7\\pi}{2}\\right)$ such that $$\\tan(2\\theta - 5\\pi)\\tan(3\\theta + 4\\pi) = \\frac{2}{3}.$$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), show $\\sup A + \\sup B$ is an upper bound of $A + B$ (giving $\\sup(A + B) \\le \\sup A + \\sup B$), then use $\\varepsilon/2$ witnesses $x \\in A$ and $y \\in B$ to prove no smaller number can be an upper bound.',
      'In (b)(i), subtract the secant line through $(a, f(a))$ and $(b, f(b))$ to define $F(x) = f(x) - f(a) - \\frac{f(b) - f(a)}{b - a}(x - a)$, then apply Rolle\'s theorem to $F$.',
      'In (b)(ii), rewrite the target as $2\\cos(2\\theta - 5\\pi)\\cos(3\\theta + 4\\pi) - 3\\sin(2\\theta - 5\\pi)\\sin(3\\theta + 4\\pi) = 0$, which is $f\'(\\theta) = 0$ for $f(x) = \\sin(2x - 5\\pi)\\cos(3x + 4\\pi)$. Apply Rolle\'s theorem on $\\left[\\frac{13\\pi}{6}, \\frac{5\\pi}{2}\\right]$ to avoid spurious zeros!'
    ],
    exp:
      '<strong>(a) Proof that $A + B$ is bounded above and $\\sup(A + B) = \\sup A + \\sup B$ [40 Marks]:</strong><br>' +
      'Since $A$ and $B$ are non-empty subsets of $\\mathbb{R}$ bounded above, by the Completeness Axiom both $\\alpha = \\sup A$ and $\\beta = \\sup B$ exist in $\\mathbb{R}$, and $A + B$ is non-empty.<br>' +
      '1. <em>Bounded above and $\\sup(A + B) \\le \\alpha + \\beta$:</em> For every $x \\in A$ and $y \\in B$, we have $x \\le \\alpha$ and $y \\le \\beta$, so $x + y \\le \\alpha + \\beta$. Hence $\\alpha + \\beta$ is an upper bound for $A + B$, proving <strong>$A + B$ is bounded above</strong>. By the Completeness Axiom, $\\sup(A + B)$ exists and satisfies: ' +
      '$$\\sup(A + B) \\le \\alpha + \\beta = \\sup A + \\sup B.$$' +
      '2. <em>Reverse inequality $\\sup(A + B) \\ge \\alpha + \\beta$:</em> Let $\\varepsilon > 0$ be arbitrary. By the characterization of supremum, since $\\alpha - \\frac{\\varepsilon}{2} < \\sup A$ and $\\beta - \\frac{\\varepsilon}{2} < \\sup B$, there exist $x_0 \\in A$ and $y_0 \\in B$ such that: ' +
      '$$x_0 > \\alpha - \\frac{\\varepsilon}{2} \\qquad \\text{and} \\qquad y_0 > \\beta - \\frac{\\varepsilon}{2}.$$' +
      'Adding these inequalities gives $x_0 + y_0 \\in A + B$ with ' +
      '$$\\sup(A + B) \\ge x_0 + y_0 > \\alpha + \\beta - \\varepsilon.$$' +
      'Since this holds for every $\\varepsilon > 0$, we must have $\\sup(A + B) \\ge \\alpha + \\beta$. Combining both inequalities proves <strong>$\\sup(A + B) = \\sup A + \\sup B$</strong>.<br><br>' +
      '<strong>(b)(i) Mean Value Theorem — statement and proof [20 Marks]:</strong><br>' +
      '<em>Statement:</em> Let $f : [a, b] \\to \\mathbb{R}$ ($a < b$) be continuous on $[a, b]$ and differentiable on $(a, b)$. Then there exists at least one $c \\in (a, b)$ such that ' +
      '$$f\'(c) = \\frac{f(b) - f(a)}{b - a}.$$' +
      '<em>Proof:</em> Define the auxiliary function $F : [a, b] \\to \\mathbb{R}$ by ' +
      '$$F(x) = f(x) - f(a) - \\frac{f(b) - f(a)}{b - a}(x - a).$$' +
      'Since $f$ and linear polynomials are continuous on $[a, b]$ and differentiable on $(a, b)$, $F$ is continuous on $[a, b]$ and differentiable on $(a, b)$. Moreover: ' +
      '$$F(a) = f(a) - f(a) - 0 = 0, \\qquad F(b) = f(b) - f(a) - (f(b) - f(a)) = 0.$$' +
      'By <strong>Rolle\'s Theorem</strong>, there exists $c \\in (a, b)$ such that $F\'(c) = 0$. Differentiating $F$ gives ' +
      '$$0 = F\'(c) = f\'(c) - \\frac{f(b) - f(a)}{b - a} \\implies \\mathbf{f\'(c) = \\frac{f(b) - f(a)}{b - a}}.$$<br>' +
      '<strong>(b)(ii) Existence of $\\theta \\in \\left(\\frac{13\\pi}{6}, \\frac{7\\pi}{2}\\right)$ [40 Marks]:</strong><br>' +
      'Define the smooth function ' +
      '$$f(x) = \\sin(2x - 5\\pi)\\cos(3x + 4\\pi)$$ ' +
      'on the closed subinterval $\\left[\\frac{13\\pi}{6}, \\frac{5\\pi}{2}\\right] \\subset \\left[\\frac{13\\pi}{6}, \\frac{7\\pi}{2}\\right]$ (note $\\frac{13\\pi}{6} < \\frac{15\\pi}{6} = \\frac{5\\pi}{2} < \\frac{7\\pi}{2}$).<br>' +
      '1. <em>Verify Rolle\'s hypotheses:</em> As a product of trigonometric functions, $f$ is continuous on $\\left[\\frac{13\\pi}{6}, \\frac{5\\pi}{2}\\right]$ and differentiable on $\\left(\\frac{13\\pi}{6}, \\frac{5\\pi}{2}\\right)$. At the endpoints: ' +
      '$$f\\!\\left(\\frac{13\\pi}{6}\\right) = \\sin\\!\\left(-\\frac{2\\pi}{3}\\right)\\cos\\!\\left(\\frac{21\\pi}{2}\\right) = \\left(-\\frac{\\sqrt{3}}{2}\\right)\\cdot 0 = 0,$$' +
      '$$f\\!\\left(\\frac{5\\pi}{2}\\right) = \\sin(0)\\cos\\!\\left(\\frac{23\\pi}{2}\\right) = 0 \\cdot 0 = 0.$$' +
      '2. <em>Apply Rolle\'s theorem:</em> Since $f\\!\\left(\\frac{13\\pi}{6}\\right) = f\\!\\left(\\frac{5\\pi}{2}\\right) = 0$, there exists $\\theta \\in \\left(\\frac{13\\pi}{6}, \\frac{5\\pi}{2}\\right) \\subset \\left(\\frac{13\\pi}{6}, \\frac{7\\pi}{2}\\right)$ with $f\'(\\theta) = 0$, i.e.: ' +
      '$$f\'(\\theta) = 2\\cos(2\\theta - 5\\pi)\\cos(3\\theta + 4\\pi) - 3\\sin(2\\theta - 5\\pi)\\sin(3\\theta + 4\\pi) = 0.$$' +
      '3. <em>Justify dividing by $3\\cos(2\\theta - 5\\pi)\\cos(3\\theta + 4\\pi)$:</em> On $\\theta \\in \\left(\\frac{13\\pi}{6}, \\frac{5\\pi}{2}\\right)$, we have $3\\theta + 4\\pi \\in \\left(\\frac{21\\pi}{2}, \\frac{23\\pi}{2}\\right)$, which lies strictly between consecutive odd multiples of $\\frac{\\pi}{2}$, so $\\cos(3\\theta + 4\\pi) \\neq 0$. Also $2\\theta - 5\\pi \\in \\left(-\\frac{2\\pi}{3}, 0\\right)$, so $\\cos(2\\theta - 5\\pi) = 0$ only at $\\theta = \\frac{9\\pi}{4}$; however at $\\theta = \\frac{9\\pi}{4}$, ' +
      '$$f\'\\!\\left(\\frac{9\\pi}{4}\\right) = 0 - 3\\sin\\!\\left(-\\frac{\\pi}{2}\\right)\\sin\\!\\left(\\frac{43\\pi}{4}\\right) = -3(-1)\\left(\\frac{\\sqrt{2}}{2}\\right) = \\frac{3\\sqrt{2}}{2} \\neq 0.$$' +
      'Thus $\\theta \\neq \\frac{9\\pi}{4}$, guaranteeing $\\cos(2\\theta - 5\\pi)\\cos(3\\theta + 4\\pi) \\neq 0$. Dividing $f\'(\\theta) = 0$ by $3\\cos(2\\theta - 5\\pi)\\cos(3\\theta + 4\\pi)$ gives: ' +
      '$$\\mathbf{\\tan(2\\theta - 5\\pi)\\tan(3\\theta + 4\\pi) = \\frac{2}{3}}$$ ' +
      'for some $\\theta \\in \\left(\\frac{13\\pi}{6}, \\frac{5\\pi}{2}\\right) \\subset \\left(\\frac{13\\pi}{6}, \\frac{7\\pi}{2}\\right)$ (numerically $\\theta \\approx 2.3073\\pi$).<br>' +
      '<em>(Remark: Restricting Rolle\'s theorem to $\\left[\\frac{13\\pi}{6}, \\frac{5\\pi}{2}\\right]$ instead of $\\left[\\frac{13\\pi}{6}, \\frac{7\\pi}{2}\\right]$ is essential so Rolle\'s theorem does not pick the spurious critical point $\\theta = \\frac{5\\pi}{2}$ where $\\cos(3\\theta + 4\\pi) = 0$ and $\\tan(3\\theta + 4\\pi)$ is undefined.)</em>'
  },
  {
    id: 'MA14-Q5',
    numberLabel: 'Q5',
    year: '14 Batch · June 2015',
    unit: 'Real Analysis',
    section: 'Section B · Real Analysis',
    layoutTag: 'Structured · Inverse Functions (Injectivity Equivalence) & Non-Existence of Limits (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a) and (b) on the equivalence between injectivity and the existence of an inverse function, and proving the non-existence of a limit for a Dirichlet-type piecewise function.',
    subParts: [
      {
        label: '(a)',
        marks: '40 Marks',
        text: 'Let $f : A \\to B$ be a function. Prove that $f^{-1}$ is a function if and only if $f$ is one to one.'
      },
      {
        label: '(b)',
        marks: '60 Marks',
        text: 'Let $a \\in \\mathbb{R}$. Define $$f(x) = \\begin{cases} x, & x \\in \\mathbb{Q} \\\\ 2a - x, & x \\notin \\mathbb{Q}. \\end{cases}$$ For any $x_0 > a$, prove that $\\lim_{x \\to x_0} f(x)$ does not exist.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), view the inverse relation $f^{-1} = \\{(f(x), x) \\mid x \\in A\\}$ from the range $f(A) \\subseteq B$ to $A$: each $y \\in f(A)$ already has at least one preimage, so $f^{-1}$ is a function iff every $y \\in f(A)$ has a unique preimage.',
      'In (b), notice that for $x_0 > a$, the rational branch approaches $x_0$ while the irrational branch approaches $2a - x_0$, and $x_0 - (2a - x_0) = 2(x_0 - a) > 0$.',
      'For a crisp $\\varepsilon$–$\\delta$ proof in (b), assume $\\lim_{x \\to x_0} f(x) = L$, set $\\varepsilon = x_0 - a > 0$, and pick $x_1 \\in \\mathbb{Q}$ and $x_2 \\notin \\mathbb{Q}$ inside $(x_0, x_0 + \\delta)$.'
    ],
    exp:
      '<strong>(a) Proof that $f^{-1}$ is a function $\\iff$ $f$ is one-to-one [40 Marks]:</strong><br>' +
      'Consider $f : A \\to B$ with range $\\operatorname{Ran}(f) = f(A) = \\{f(x) \\mid x \\in A\\} \\subseteq B$, and view the inverse relation $f^{-1}$ from $f(A)$ to $A$ as: ' +
      '$$f^{-1} = \\{(y, x) \\in f(A) \\times A \\mid y = f(x)\\}.$$' +
      'Every $y \\in f(A)$ is paired with at least one $x \\in A$ by definition of range. Thus $f^{-1} : f(A) \\to A$ is a function if and only if each $y \\in f(A)$ is paired with a <em>unique</em> $x \\in A$, i.e. whenever $(y, x_1) \\in f^{-1}$ and $(y, x_2) \\in f^{-1}$, we have $x_1 = x_2$.<br>' +
      '• <strong>($\\Rightarrow$) Assume $f^{-1}$ is a function:</strong> Let $x_1, x_2 \\in A$ satisfy $f(x_1) = f(x_2) = y$. Then both $(y, x_1) \\in f^{-1}$ and $(y, x_2) \\in f^{-1}$. Because $f^{-1}$ is a function, each input $y$ has a unique output, so $x_1 = x_2$. Hence <strong>$f$ is one-to-one (injective)</strong>.<br>' +
      '• <strong>($\\Leftarrow$) Assume $f$ is one-to-one:</strong> Suppose $(y, x_1) \\in f^{-1}$ and $(y, x_2) \\in f^{-1}$ for some $y \\in f(A)$ and $x_1, x_2 \\in A$. Then $f(x_1) = y = f(x_2)$. Because $f$ is one-to-one, $x_1 = x_2$. Since every $y \\in f(A)$ has at least one and at most one image under $f^{-1}$, <strong>$f^{-1} : f(A) \\to A$ is a function</strong>.<br>' +
      '<em>(Note: If one requires the domain of $f^{-1}$ to be the entire codomain $B$, then $f$ must also be onto/bijective; in the standard domain-restricted convention $f^{-1} : f(A) \\to A$, injectivity is both necessary and sufficient.)</em><br><br>' +
      '<strong>(b) Proof that $\\lim_{x \\to x_0} f(x)$ does not exist for $x_0 > a$ [60 Marks]:</strong><br>' +
      '<em>Method 1 ($\\varepsilon$–$\\delta$ proof by contradiction):</em> Suppose for contradiction that $\\lim_{x \\to x_0} f(x) = L$ for some $L \\in \\mathbb{R}$. Since $x_0 > a$, we may choose ' +
      '$$\\varepsilon = x_0 - a > 0.$$' +
      'By the definition of limit, there exists $\\delta > 0$ such that whenever $0 < |x - x_0| < \\delta$, we have $|f(x) - L| < \\varepsilon = x_0 - a$.<br>' +
      'By the density of both $\\mathbb{Q}$ and $\\mathbb{R} \\setminus \\mathbb{Q}$ in $\\mathbb{R}$, the non-empty open interval $(x_0, x_0 + \\delta)$ contains at least one rational number $x_1 \\in \\mathbb{Q}$ and at least one irrational number $x_2 \\notin \\mathbb{Q}$. Both satisfy $0 < |x_1 - x_0| < \\delta$ and $0 < |x_2 - x_0| < \\delta$, so by the triangle inequality: ' +
      '$$|f(x_1) - f(x_2)| \\le |f(x_1) - L| + |L - f(x_2)| < \\varepsilon + \\varepsilon = 2(x_0 - a).$$' +
      'On the other hand, since $x_1 > x_0 > a$ ($x_1 \\in \\mathbb{Q}$) and $x_2 > x_0 > a$ ($x_2 \\notin \\mathbb{Q}$): ' +
      '$$f(x_1) - f(x_2) = x_1 - (2a - x_2) = (x_1 - a) + (x_2 - a) > (x_0 - a) + (x_0 - a) = 2(x_0 - a) > 0,$$' +
      'so $|f(x_1) - f(x_2)| > 2(x_0 - a)$, contradicting $|f(x_1) - f(x_2)| < 2(x_0 - a)$.<br>' +
      'Therefore <strong>$\\lim_{x \\to x_0} f(x)$ does not exist for any $x_0 > a$</strong>.<br><br>' +
      '<em>Method 2 (Sequential criterion — quick check):</em> Choose a sequence of rationals $r_n \\to x_0$ ($r_n \\neq x_0$) and a sequence of irrationals $s_n \\to x_0$ ($s_n \\neq x_0$). Then $\\lim_{n \\to \\infty} f(r_n) = \\lim_{n \\to \\infty} r_n = x_0$, whereas $\\lim_{n \\to \\infty} f(s_n) = \\lim_{n \\to \\infty} (2a - s_n) = 2a - x_0$. Since $x_0 > a \\implies x_0 \\neq 2a - x_0$, the two sequential limits differ, so <strong>$\\lim_{x \\to x_0} f(x)$ does not exist</strong>.'
  },
  {
    id: 'MA14-Q6',
    numberLabel: 'Q6',
    year: '14 Batch · June 2015',
    unit: 'Real Analysis',
    section: 'Section B · Real Analysis',
    layoutTag: 'Structured · Order Limit Theorem & Convergence of Infinite Series (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a) and (b) on order properties of convergent sequences and convergence tests for infinite series.',
    subParts: [
      {
        label: '(a)',
        marks: '55 Marks',
        text: 'Let $\\{a_n\\}$ and $\\{b_n\\}$ be two sequences such that $\\lim_{n \\to \\infty} a_n = L$ and $\\lim_{n \\to \\infty} b_n = M$. Prove or disprove the following claims:'
      },
      {
        label: '(a)(i)',
        text: '$\\forall n\\; a_n \\ge b_n \\Rightarrow L \\ge M$'
      },
      {
        label: '(a)(ii)',
        text: '$\\forall n\\; a_n > b_n \\Rightarrow L > M$'
      },
      {
        label: '(b)',
        text: 'Discuss the convergence of the following series:'
      },
      {
        label: '(b)(i)',
        marks: '20 Marks',
        text: '$\\displaystyle \\sum_{n=1}^{\\infty} \\sin\\!\\left(\\frac{1}{n^3}\\right)$'
      },
      {
        label: '(b)(ii)',
        marks: '25 Marks',
        text: '$\\displaystyle \\sum_{n=1}^{\\infty} \\frac{1}{n^{5/2} - 43}$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a)(i), assume for contradiction that $L < M$, set $\\varepsilon = \\frac{M - L}{2} > 0$, and pick $N = \\max(N_1, N_2)$ to force $a_N < \\frac{L + M}{2} < b_N$.',
      'In (a)(ii), strict inequalities do NOT survive taking limits: test $a_n = \\frac{1}{n}$ and $b_n = 0$ (or $b_n = -\\frac{1}{n}$).',
      'In (b), use the Limit Comparison Test with $p$-series $\\sum \\frac{1}{n^3}$ for (i) and $\\sum \\frac{1}{n^{5/2}}$ for (ii) — remember in (ii) to note that terms become strictly positive only from $n = 5$ onward ($5^{5/2} \\approx 55.9 > 43$).'
    ],
    exp:
      '<strong>(a) Order properties of convergent sequences [55 Marks]:</strong><br>' +
      '• <strong>(i) $\\forall n\\; a_n \\ge b_n \\Rightarrow L \\ge M$:</strong> The claim is <strong>TRUE (Proved)</strong>.<br>' +
      '<em>Proof by contradiction:</em> Suppose $L < M$, and let $\\varepsilon = \\frac{M - L}{2} > 0$. Since $\\lim_{n \\to \\infty} a_n = L$ and $\\lim_{n \\to \\infty} b_n = M$, there exist $N_1, N_2 \\in \\mathbb{N}$ such that:<br>' +
      '• for all $n \\ge N_1$: $|a_n - L| < \\varepsilon \\implies a_n < L + \\varepsilon = \\frac{L + M}{2}$,<br>' +
      '• for all $n \\ge N_2$: $|b_n - M| < \\varepsilon \\implies b_n > M - \\varepsilon = \\frac{L + M}{2}$.<br>' +
      'Choose $N = \\max(N_1, N_2)$. Then $a_N < \\frac{L + M}{2} < b_N$, contradicting $a_N \\ge b_N$. Therefore <strong>$L \\ge M$</strong>.<br><br>' +
      '• <strong>(ii) $\\forall n\\; a_n > b_n \\Rightarrow L > M$:</strong> The claim is <strong>FALSE (Disproved)</strong>.<br>' +
      '<em>Counterexample:</em> Let $a_n = \\frac{1}{n}$ and $b_n = 0$ for every $n \\in \\mathbb{N}$. Then $a_n = \\frac{1}{n} > 0 = b_n$ for all $n \\in \\mathbb{N}$, yet ' +
      '$$L = \\lim_{n \\to \\infty} \\frac{1}{n} = 0 = \\lim_{n \\to \\infty} 0 = M,$$' +
      'so $L > M$ fails (strict inequalities become non-strict in the limit).<br><br>' +
      '<strong>(b)(i) Convergence of $\\sum_{n=1}^{\\infty} \\sin\\!\\left(\\frac{1}{n^3}\\right)$ [20 Marks]:</strong><br>' +
      'For every integer $n \\ge 1$, we have $0 < \\frac{1}{n^3} \\le 1 < \\pi$, so $a_n = \\sin\\!\\left(\\frac{1}{n^3}\\right) > 0$. Compare with the positive $p$-series $\\sum_{n=1}^{\\infty} b_n$ where $b_n = \\frac{1}{n^3}$ ($p = 3 > 1$, hence convergent). By the <strong>Limit Comparison Test</strong>: ' +
      '$$\\lim_{n \\to \\infty} \\frac{a_n}{b_n} = \\lim_{n \\to \\infty} \\frac{\\sin(1/n^3)}{1/n^3} = \\lim_{u \\to 0^+} \\frac{\\sin u}{u} = 1 \\in (0, \\infty).$$' +
      '(<em>Alternative — Direct Comparison Test:</em> $0 < \\sin\\!\\left(\\frac{1}{n^3}\\right) < \\frac{1}{n^3}$ for all $n \\ge 1$, and $\\sum_{n=1}^{\\infty} \\frac{1}{n^3}$ converges.)<br>' +
      'Therefore the series <strong>converges</strong>.<br><br>' +
      '<strong>(b)(ii) Convergence of $\\sum_{n=1}^{\\infty} \\frac{1}{n^{5/2} - 43}$ [25 Marks]:</strong><br>' +
      'First check the sign of the denominator $n^{5/2} - 43$: for $n = 1, 2, 3, 4$, we have $n^{5/2} \\le 4^{5/2} = 32 < 43$, so the first four terms are well-defined and negative (no zero denominator occurs for any $n \\in \\mathbb{N}$). For all $n \\ge 5$, $n^{5/2} \\ge 5^{5/2} = 25\\sqrt{5} \\approx 55.90 > 43$, so $a_n = \\frac{1}{n^{5/2} - 43} > 0$.<br>' +
      'Split off the finite sum of the first four terms: ' +
      '$$\\sum_{n=1}^{\\infty} \\frac{1}{n^{5/2} - 43} = \\sum_{n=1}^{4} \\frac{1}{n^{5/2} - 43} + \\sum_{n=5}^{\\infty} \\frac{1}{n^{5/2} - 43}.$$' +
      'The tail $\\sum_{n=5}^{\\infty} a_n$ has strictly positive terms. Apply the <strong>Limit Comparison Test</strong> with $b_n = \\frac{1}{n^{5/2}} > 0$: ' +
      '$$\\lim_{n \\to \\infty} \\frac{a_n}{b_n} = \\lim_{n \\to \\infty} \\frac{n^{5/2}}{n^{5/2} - 43} = \\lim_{n \\to \\infty} \\frac{1}{1 - 43/n^{5/2}} = 1 \\in (0, \\infty).$$' +
      'Since $\\sum_{n=5}^{\\infty} \\frac{1}{n^{5/2}}$ is a $p$-series with $p = \\frac{5}{2} > 1$, it converges. Hence the tail $\\sum_{n=5}^{\\infty} \\frac{1}{n^{5/2} - 43}$ converges, and adding the finite sum of the first four terms implies the entire series <strong>converges</strong> (in fact, converges absolutely).'
  },

  // ============================================================================
  // SECTION C · VECTORS & MATRICES (Q7–Q9 · 100 MARKS EACH)
  // ============================================================================
  {
    id: 'MA14-Q7',
    numberLabel: 'Q7',
    year: '14 Batch · June 2015',
    unit: 'Vectors',
    section: 'Section C · Vectors & Matrices',
    layoutTag: 'Structured · Cross Product, Coplanarity, Vector Plane Equation & Line–Plane Intersection (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a) and (b) on cross products, coplanarity of three vectors, the vector equation of a plane, and finding where a 3D line meets a plane.',
    subParts: [
      {
        label: '(a)',
        text: 'Given the three vectors $\\underline{a} = \\langle 3, 1, 1 \\rangle$, $\\underline{b} = \\langle 2, -1, 1 \\rangle$ and $\\underline{c} = \\langle 0, 1, 2 \\rangle$:'
      },
      {
        label: '(a)(i)',
        marks: '20 Marks',
        text: 'Find the vector perpendicular to the plane containing $\\underline{a}$ and $\\underline{b}$.'
      },
      {
        label: '(a)(ii)',
        marks: '20 Marks',
        text: 'Determine whether the vector $\\underline{c}$ lies on the plane containing $\\underline{a}$ and $\\underline{b}$.'
      },
      {
        label: '(b)(i)',
        marks: '10 Marks',
        text: 'If the vector $\\underline{n}$ is normal to the plane $\\alpha$ and $\\underline{a}$ is the position vector of a point $A$ on $\\alpha$ then show that the vector equation of the plane can be written as $\\underline{r} \\cdot \\underline{n} = p$ where $p$ is a constant.'
      },
      {
        label: '(b)(ii)',
        marks: '15 Marks',
        text: 'Obtain vector equation of the line $l$ given by $\\dfrac{x - 2}{1} = \\dfrac{y - 1}{1} = \\dfrac{z + 1}{2}$.'
      },
      {
        label: '(b)(iii)',
        marks: '35 Marks',
        text: 'Find the point where the plane $\\underline{r} \\cdot \\langle 1, 2, 1 \\rangle = 4$ meets $l$.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), compute the cross product $\\underline{a} \\times \\underline{b}$ for a normal vector to the plane of $\\underline{a}$ and $\\underline{b}$; then $\\underline{c}$ lies in that plane iff the scalar triple product $\\underline{c} \\cdot (\\underline{a} \\times \\underline{b}) = 0$.',
      'In (b)(i), take any point $P$ with position vector $\\underline{r}$ on $\\alpha$: the vector $\\overrightarrow{AP} = \\underline{r} - \\underline{a}$ lies in $\\alpha$, so $(\\underline{r} - \\underline{a}) \\cdot \\underline{n} = 0$.',
      'In (b)(ii)–(iii), set the symmetric equation equal to a parameter $t$ to get $\\underline{r}(t) = \\langle 2 + t, 1 + t, -1 + 2t \\rangle$, and substitute directly into $\\underline{r} \\cdot \\langle 1, 2, 1 \\rangle = 4$.'
    ],
    exp:
      '<strong>(a)(i) Vector perpendicular to the plane of $\\underline{a}$ and $\\underline{b}$ [20 Marks]:</strong><br>' +
      'Compute the cross product $\\underline{a} \\times \\underline{b}$: ' +
      '$$\\underline{a} \\times \\underline{b} = \\begin{vmatrix} \\underline{i} & \\underline{j} & \\underline{k} \\\\ 3 & 1 & 1 \\\\ 2 & -1 & 1 \\end{vmatrix} = (1 - (-1))\\underline{i} - (3 - 2)\\underline{j} + (-3 - 2)\\underline{k} = 2\\underline{i} - \\underline{j} - 5\\underline{k}.$$' +
      'Thus a vector perpendicular to the plane containing $\\underline{a}$ and $\\underline{b}$ is <strong>$\\langle 2, -1, -5 \\rangle$</strong> (or any non-zero scalar multiple such as $\\langle -2, 1, 5 \\rangle$).<br><br>' +
      '<strong>(a)(ii) Coplanarity test for $\\underline{c}$ [20 Marks]:</strong><br>' +
      'The vector $\\underline{c}$ lies in the plane containing $\\underline{a}$ and $\\underline{b}$ if and only if $\\underline{c}$ is perpendicular to the normal $\\underline{a} \\times \\underline{b}$, i.e. $\\underline{c} \\cdot (\\underline{a} \\times \\underline{b}) = 0$. Evaluating: ' +
      '$$\\underline{c} \\cdot (\\underline{a} \\times \\underline{b}) = \\langle 0, 1, 2 \\rangle \\cdot \\langle 2, -1, -5 \\rangle = 0(2) + 1(-1) + 2(-5) = -11 \\neq 0.$$' +
      'Therefore <strong>no, $\\underline{c}$ does not lie on the plane containing $\\underline{a}$ and $\\underline{b}$</strong>.<br><br>' +
      '<strong>(b)(i) Derivation of $\\underline{r} \\cdot \\underline{n} = p$ [10 Marks]:</strong><br>' +
      'Let $P$ be any point on the plane $\\alpha$ with position vector $\\underline{r} = \\overrightarrow{OP}$. Since both $A$ and $P$ lie in $\\alpha$, the displacement vector $\\overrightarrow{AP} = \\underline{r} - \\underline{a}$ lies in $\\alpha$ and is therefore orthogonal to the normal vector $\\underline{n}$: ' +
      '$$(\\underline{r} - \\underline{a}) \\cdot \\underline{n} = 0 \\iff \\underline{r} \\cdot \\underline{n} - \\underline{a} \\cdot \\underline{n} = 0 \\iff \\mathbf{\\underline{r} \\cdot \\underline{n} = p},$$' +
      'where $p = \\underline{a} \\cdot \\underline{n}$ is a fixed scalar constant (depending only on the fixed point $A$ and normal $\\underline{n}$).<br><br>' +
      '<strong>(b)(ii) Vector equation of the line $l$ [15 Marks]:</strong><br>' +
      'Set the symmetric form equal to a real parameter $t \\in \\mathbb{R}$: ' +
      '$$\\frac{x - 2}{1} = \\frac{y - 1}{1} = \\frac{z + 1}{2} = t \\implies x = 2 + t,\\quad y = 1 + t,\\quad z = -1 + 2t.$$' +
      'Hence the vector equation of $l$ is: ' +
      '$$\\mathbf{\\underline{r} = \\langle 2, 1, -1 \\rangle + t\\langle 1, 1, 2 \\rangle, \\qquad t \\in \\mathbb{R}}.$$<br>' +
      '<strong>(b)(iii) Point of intersection of the plane and line $l$ [35 Marks]:</strong><br>' +
      'Substitute $\\underline{r} = \\langle 2 + t,\\; 1 + t,\\; -1 + 2t \\rangle$ into the plane equation $\\underline{r} \\cdot \\langle 1, 2, 1 \\rangle = 4$: ' +
      '$$1(2 + t) + 2(1 + t) + 1(-1 + 2t) = 4 \\implies (2 + 2 - 1) + (1 + 2 + 2)t = 4 \\implies 3 + 5t = 4 \\implies t = \\frac{1}{5}.$$' +
      'Substituting $t = \\frac{1}{5}$ back into $l$ gives: ' +
      '$$x = 2 + \\frac{1}{5} = \\frac{11}{5}, \\qquad y = 1 + \\frac{1}{5} = \\frac{6}{5}, \\qquad z = -1 + \\frac{2}{5} = -\\frac{3}{5}.$$' +
      'Check in the plane equation: $\\frac{11}{5} + 2\\left(\\frac{6}{5}\\right) + \\left(-\\frac{3}{5}\\right) = \\frac{11 + 12 - 3}{5} = \\frac{20}{5} = 4$.<br>' +
      'Hence the point of intersection is <strong>$\\left(\\dfrac{11}{5},\\; \\dfrac{6}{5},\\; -\\dfrac{3}{5}\\right)$</strong>.'
  },
  {
    id: 'MA14-Q8',
    numberLabel: 'Q8',
    year: '14 Batch · June 2015',
    unit: 'Vectors',
    section: 'Section C · Vectors & Matrices',
    layoutTag: 'Structured · Plane Through Three Points, Point–Plane Distance & Line of Intersection (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a) and (b) on finding the Cartesian equation of a plane through three points, computing the perpendicular distance from a point to a plane, and finding the line of intersection of two planes.',
    subParts: [
      {
        label: '(a)(i)',
        marks: '25 Marks',
        text: 'Find the equation of the plane $\\beta$ through the points $(3, 2, 0),\\; (1, 3, -1),\\; (0, -2, 3)$ in Cartesian form.'
      },
      {
        label: '(a)(ii)',
        marks: '35 Marks',
        text: 'Obtain perpendicular distance from the point $(2, -3, 5)$ to the plane $\\beta$ above.'
      },
      {
        label: '(b)',
        marks: '40 Marks',
        text: 'Find the vector equation of the line of intersection of the two planes given by $x + y + z = 5$ and $4x + y + 2z = 15$.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a)(i), form two direction vectors in $\\beta$, e.g. $\\overrightarrow{AB} = \\langle -2, 1, -1 \\rangle$ and $\\overrightarrow{AC} = \\langle -3, -4, 3 \\rangle$, and take their cross product to obtain a normal vector.',
      'In (a)(ii), substitute $(2, -3, 5)$ into the point-to-plane distance formula $d = \\frac{|ax_0 + by_0 + cz_0 + d_0|}{\\sqrt{a^2 + b^2 + c^2}}$ for your Cartesian plane equation.',
      'In (b), the direction of the intersection line is $\\underline{n}_1 \\times \\underline{n}_2 = \\langle 1, 1, 1 \\rangle \\times \\langle 4, 1, 2 \\rangle$, and you can find a particular point on the line by setting one coordinate (e.g. $x = 0$) and solving for the other two.'
    ],
    exp:
      '<strong>(a)(i) Cartesian equation of the plane $\\beta$ [25 Marks]:</strong><br>' +
      'Label the three points $A(3, 2, 0)$, $B(1, 3, -1)$, and $C(0, -2, 3)$. Two vectors parallel to $\\beta$ are: ' +
      '$$\\overrightarrow{AB} = \\langle 1 - 3,\\; 3 - 2,\\; -1 - 0 \\rangle = \\langle -2, 1, -1 \\rangle, \\qquad \\overrightarrow{AC} = \\langle 0 - 3,\\; -2 - 2,\\; 3 - 0 \\rangle = \\langle -3, -4, 3 \\rangle.$$' +
      'A normal vector $\\underline{n}$ to $\\beta$ is their cross product: ' +
      '$$\\underline{n} = \\overrightarrow{AB} \\times \\overrightarrow{AC} = \\begin{vmatrix} \\underline{i} & \\underline{j} & \\underline{k} \\\\ -2 & 1 & -1 \\\\ -3 & -4 & 3 \\end{vmatrix} = (3 - 4)\\underline{i} - (-6 - 3)\\underline{j} + (8 - (-3))\\underline{k} = \\langle -1, 9, 11 \\rangle.$$' +
      'Using $\\underline{n}_0 = -\\underline{n} = \\langle 1, -9, -11 \\rangle$ and the point $A(3, 2, 0)$: ' +
      '$$1(x - 3) - 9(y - 2) - 11(z - 0) = 0 \\implies x - 9y - 11z + 15 = 0.$$' +
      '<em>Verification:</em> $A(3,2,0): 3 - 18 - 0 + 15 = 0$; $B(1,3,-1): 1 - 27 + 11 + 15 = 0$; $C(0,-2,3): 0 + 18 - 33 + 15 = 0$.<br>' +
      'Hence the Cartesian equation of $\\beta$ is <strong>$x - 9y - 11z = -15$</strong> (equivalently <strong>$x - 9y - 11z + 15 = 0$</strong>).<br><br>' +
      '<strong>(a)(ii) Perpendicular distance from $P(2, -3, 5)$ to $\\beta$ [35 Marks]:</strong><br>' +
      'Using $d = \\dfrac{|ax_0 + by_0 + cz_0 + d_0|}{\\sqrt{a^2 + b^2 + c^2}}$ with $x - 9y - 11z + 15 = 0$ and $(x_0, y_0, z_0) = (2, -3, 5)$: ' +
      '$$d = \\frac{|1(2) - 9(-3) - 11(5) + 15|}{\\sqrt{1^2 + (-9)^2 + (-11)^2}} = \\frac{|2 + 27 - 55 + 15|}{\\sqrt{1 + 81 + 121}} = \\frac{|-11|}{\\sqrt{203}} = \\mathbf{\\frac{11}{\\sqrt{203}}} \\approx 0.7720.$$<br>' +
      '<strong>(b) Vector equation of the line of intersection of the two planes [40 Marks]:</strong><br>' +
      'The normals to $P_1: x + y + z = 5$ and $P_2: 4x + y + 2z = 15$ are $\\underline{n}_1 = \\langle 1, 1, 1 \\rangle$ and $\\underline{n}_2 = \\langle 4, 1, 2 \\rangle$.<br>' +
      '1. <em>Direction vector $\\underline{d}$:</em> ' +
      '$$\\underline{d} = \\underline{n}_1 \\times \\underline{n}_2 = \\begin{vmatrix} \\underline{i} & \\underline{j} & \\underline{k} \\\\ 1 & 1 & 1 \\\\ 4 & 1 & 2 \\end{vmatrix} = (2 - 1)\\underline{i} - (2 - 4)\\underline{j} + (1 - 4)\\underline{k} = \\langle 1, 2, -3 \\rangle.$$' +
      '2. <em>A point on both planes:</em> Set $x = 0$ in both equations: ' +
      '$$\\begin{cases} y + z = 5 \\\\ y + 2z = 15 \\end{cases} \\implies z = 10, \\quad y = -5,$$' +
      'giving the point $(0, -5, 10)$ on the intersection line.<br>' +
      '<em>(Alternatively, setting $z = 0$ gives $(10/3, 5/3, 0)$, or subtracting directly with parameter $x = t$ gives $y = -5 + 2t,\\; z = 10 - 3t$.)</em><br>' +
      'Therefore the vector equation of the line of intersection is: ' +
      '$$\\mathbf{\\underline{r} = \\langle 0, -5, 10 \\rangle + t\\langle 1, 2, -3 \\rangle, \\qquad t \\in \\mathbb{R}}.$$'
  },
  {
    id: 'MA14-Q9',
    numberLabel: 'Q9',
    year: '14 Batch · June 2015',
    unit: 'Matrices',
    section: 'Section C · Vectors & Matrices',
    layoutTag: 'Structured · Matrix Inverse, Linear Systems & Row Echelon Form Parameter Analysis (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a) and (b) on computing the inverse of a $3 \\times 3$ matrix, solving a linear system using the inverse, reducing a parametric matrix to echelon form, and determining conditions for infinitely many solutions.',
    subParts: [
      {
        label: '(a)',
        text: 'If $$A = \\begin{pmatrix} 1 & -2 & 1 \\\\ 0 & -1 & 1 \\\\ 2 & 0 & -3 \\end{pmatrix},$$'
      },
      {
        label: '(a)(i)',
        marks: '30 Marks',
        text: 'Find the inverse of $A$.'
      },
      {
        label: '(a)(ii)',
        marks: '30 Marks',
        text: 'Using matrices solve the following system of linear equations: $$\\begin{aligned} x - 2y + z &= 0, \\\\ -y + z &= -2, \\\\ 2x - 3z &= 10. \\end{aligned}$$'
      },
      {
        label: '(b)(i)',
        marks: '20 Marks',
        text: 'Obtain the echelon form of the matrix $$\\begin{pmatrix} 1 & 1 & 1 & 5 \\\\ 1 & 2 & 3 & 10 \\\\ 1 & 2 & p & q \\end{pmatrix}$$ for some constants $p, q$.'
      },
      {
        label: '(b)(ii)',
        marks: '20 Marks',
        text: 'Using the answer in part (i) determine the values of $p, q$ for which the following system has an infinite number of solutions: $$\\begin{aligned} x + y + z &= 5, \\\\ x + 2y + 3z &= 10, \\\\ x + 2y + pz &= q. \\end{aligned}$$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a)(i), compute $\\det(A) = 1$ (so $A^{-1}$ has integer entries!), then use either $A^{-1} = \\frac{1}{\\det A}\\operatorname{adj}(A)$ or Gauss–Jordan reduction on $[A \\mid I]$.',
      'In (a)(ii), notice the coefficient matrix is exactly $A$ from part (a)(i), so the unique solution is simply $X = A^{-1}B$ with $B = (0, -2, 10)^T$.',
      'In (b), subtract $R_1$ from $R_2$ and $R_3$, then subtract the new $R_2$ from $R_3$ so row 3 becomes $(0, 0, p - 3, q - 10)$; infinitely many solutions require both $p - 3 = 0$ and $q - 10 = 0$.'
    ],
    exp:
      '<strong>(a)(i) Inverse of $A$ [30 Marks]:</strong><br>' +
      'First compute the determinant of $A$ along the first row: ' +
      '$$\\det(A) = 1\\bigl((-1)(-3) - 1(0)\\bigr) - (-2)\\bigl(0(-3) - 1(2)\\bigr) + 1\\bigl(0(0) - (-1)(2)\\bigr) = 3 - 4 + 2 = 1 \\neq 0,$$' +
      'so $A$ is invertible. Computing the cofactor matrix $C$:<br>' +
      '• Row 1: $C_{11} = +(3 - 0) = 3$, $\\; C_{12} = -(0 - 2) = 2$, $\\; C_{13} = +(0 - (-2)) = 2$.<br>' +
      '• Row 2: $C_{21} = -(6 - 0) = -6$, $\\; C_{22} = +(-3 - 2) = -5$, $\\; C_{23} = -(0 - (-4)) = -4$.<br>' +
      '• Row 3: $C_{31} = +(-2 - (-1)) = -1$, $\\; C_{32} = -(1 - 0) = -1$, $\\; C_{33} = +(-1 - 0) = -1$.<br>' +
      'Taking the transpose gives the adjugate $\\operatorname{adj}(A) = C^T$, and since $\\det(A) = 1$: ' +
      '$$\\mathbf{A^{-1} = \\frac{1}{\\det(A)}\\operatorname{adj}(A) = \\begin{pmatrix} 3 & -6 & -1 \\\\ 2 & -5 & -1 \\\\ 2 & -4 & -1 \\end{pmatrix}}.$$' +
      '<em>Quick check:</em> $A A^{-1} = I_3$.<br><br>' +
      '<strong>(a)(ii) Matrix solution of the linear system [30 Marks]:</strong><br>' +
      'Write the system in matrix form $AX = B$: ' +
      '$$\\begin{pmatrix} 1 & -2 & 1 \\\\ 0 & -1 & 1 \\\\ 2 & 0 & -3 \\end{pmatrix}\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ -2 \\\\ 10 \\end{pmatrix}.$$' +
      'Multiplying on the left by $A^{-1}$ from part (a)(i): ' +
      '$$\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} = A^{-1}B = \\begin{pmatrix} 3 & -6 & -1 \\\\ 2 & -5 & -1 \\\\ 2 & -4 & -1 \\end{pmatrix}\\begin{pmatrix} 0 \\\\ -2 \\\\ 10 \\end{pmatrix} = \\begin{pmatrix} 0 + 12 - 10 \\\\ 0 + 10 - 10 \\\\ 0 + 8 - 10 \\end{pmatrix} = \\begin{pmatrix} 2 \\\\ 0 \\\\ -2 \\end{pmatrix}.$$' +
      '<em>Check:</em> $2 - 0 - 2 = 0$, $-0 + (-2) = -2$, $2(2) - 3(-2) = 10$.<br>' +
      'Therefore the unique solution is <strong>$x = 2,\\; y = 0,\\; z = -2$</strong>.<br><br>' +
      '<strong>(b)(i) Echelon form of the parametric matrix [20 Marks]:</strong><br>' +
      'Perform elementary row operations: ' +
      '$$\\begin{pmatrix} 1 & 1 & 1 & 5 \\\\ 1 & 2 & 3 & 10 \\\\ 1 & 2 & p & q \\end{pmatrix} \\xrightarrow{\\substack{R_2 \\leftarrow R_2 - R_1 \\\\ R_3 \\leftarrow R_3 - R_1}} \\begin{pmatrix} 1 & 1 & 1 & 5 \\\\ 0 & 1 & 2 & 5 \\\\ 0 & 1 & p - 1 & q - 5 \\end{pmatrix} \\xrightarrow{R_3 \\leftarrow R_3 - R_2} \\mathbf{\\begin{pmatrix} 1 & 1 & 1 & 5 \\\\ 0 & 1 & 2 & 5 \\\\ 0 & 0 & p - 3 & q - 10 \\end{pmatrix}}.$$' +
      '<em>(If normalized leading $1$s are required, row 3 may additionally be scaled by $\\frac{1}{p - 3}$ when $p \\neq 3$, or by $\\frac{1}{q - 10}$ when $p = 3$ and $q \\neq 10$.)</em><br><br>' +
      '<strong>(b)(ii) Values of $p, q$ for infinitely many solutions [20 Marks]:</strong><br>' +
      'The matrix in part (b)(i) is precisely the augmented matrix $[A \\mid B]$ of the system, whose row-echelon form corresponds to: ' +
      '$$\\begin{aligned} x + y + z &= 5, \\\\ y + 2z &= 5, \\\\ (p - 3)z &= q - 10. \\end{aligned}$$' +
      'For the system of 3 equations in 3 unknowns to have <strong>infinitely many solutions</strong>, it must be consistent with at least one free variable, i.e. $\\operatorname{rank}(A) = \\operatorname{rank}([A \\mid B]) < 3$. Looking at the third row:<br>' +
      '• If $p \\neq 3$: $\\operatorname{rank}(A) = \\operatorname{rank}([A \\mid B]) = 3$ (unique solution).<br>' +
      '• If $p = 3$ and $q \\neq 10$: $0 = q - 10 \\neq 0$, so $\\operatorname{rank}(A) = 2 < 3 = \\operatorname{rank}([A \\mid B])$ (inconsistent, no solution).<br>' +
      '• If $p = 3$ and $q = 10$: the third row is all zeros, giving $\\operatorname{rank}(A) = \\operatorname{rank}([A \\mid B]) = 2 < 3$ (one free variable $z = t \\in \\mathbb{R}$, with general solution $x = t,\\; y = 5 - 2t,\\; z = t$).<br>' +
      'Therefore the system has infinitely many solutions if and only if <strong>$p = 3$ and $q = 10$</strong>.'
  }
];
