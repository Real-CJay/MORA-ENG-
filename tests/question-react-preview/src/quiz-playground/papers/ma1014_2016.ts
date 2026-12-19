import type { PlaygroundQuestion } from '../types';

export const MA1014_2016_QUESTIONS: PlaygroundQuestion[] = [
  // ============================================================================
  // SECTION A · LOGIC & SET THEORY (Q1–Q3)
  // ============================================================================
  {
    id: 'MA15-Q1',
    numberLabel: 'Q1',
    year: '15 Batch · June 2016',
    unit: 'Logic & Set Theory',
    section: 'Section A · Logic & Set Theory',
    layoutTag: 'Structured · Propositional & Predicate Logic Proofs (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(e) on logical equivalences, tautologies, quantifier inference, propositional deduction, and predicate logic validity.',
    subParts: [
      {
        label: '(a)',
        marks: '30 Marks',
        text: 'Show the following logical equivalences without using truth tables.'
      },
      {
        label: '(a)(i)',
        text: '$(p \\Rightarrow r) \\lor (q \\Rightarrow r) \\equiv (p \\land q) \\Rightarrow r$'
      },
      {
        label: '(a)(ii)',
        text: '${\\sim}(p \\Leftrightarrow q) \\equiv p \\Leftrightarrow {\\sim}q$'
      },
      {
        label: '(a)(iii)',
        text: '${\\sim}(p \\Rightarrow q) \\equiv (p \\land {\\sim}q)$'
      },
      {
        label: '(b)',
        marks: '10 Marks',
        text: 'Show that $(p \\land q) \\Rightarrow (p \\lor q)$ is a tautology without using truth tables.'
      },
      {
        label: '(c)',
        marks: '20 Marks',
        text: 'Given the premises $(\\exists x)P(x)$ and $(\\forall x)[P(x) \\Rightarrow Q(x)]$ give a series of steps concluding that $(\\exists x)Q(x)$.'
      },
      {
        label: '(d)',
        marks: '10 Marks',
        text: 'Show that $t$ is a valid conclusion from the premises $p \\Rightarrow q,\\; q \\Rightarrow r,\\; r \\Rightarrow s,\\; {\\sim}s$ and $p \\lor t$.'
      },
      {
        label: '(e)',
        marks: '30 Marks',
        text: 'Using predicate logic prove the validity of the following argument: "All those who eat apples have strong teeth. All those who do not eat apples are unhealthy. Rama has not strong teeth. Therefore Rama is unhealthy."'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a) and (b), eliminate implications using $u \\Rightarrow v \\equiv {\\sim}u \\lor v$ and biconditionals via $p \\Leftrightarrow q \\equiv (p \\Rightarrow q) \\land (q \\Rightarrow p)$, then apply De Morgan\'s, Distributive, and Complement laws.',
      'In (c), apply Existential Instantiation BEFORE Universal Instantiation so both quantifiers bind to the same witness $c$, then use Modus Ponens and Existential Generalization.',
      'In (d), chain Modus Tollens backwards from ${\\sim}s$ to obtain ${\\sim}p$, then use Disjunctive Syllogism on $p \\lor t$. In (e), instantiate both universal premises at $x = \\text{Rama}$.'
    ],
    exp:
      '<strong>(a) Logical equivalences without truth tables [30 Marks]:</strong><br>' +
      '• <strong>(i) $(p \\Rightarrow r) \\lor (q \\Rightarrow r) \\equiv (p \\land q) \\Rightarrow r$:</strong>' +
      '$$\\begin{aligned} (p \\Rightarrow r) \\lor (q \\Rightarrow r) &\\equiv ({\\sim}p \\lor r) \\lor ({\\sim}q \\lor r) && \\text{(Implication law)} \\\\ &\\equiv ({\\sim}p \\lor {\\sim}q) \\lor (r \\lor r) && \\text{(Associative \\& Commutative laws)} \\\\ &\\equiv ({\\sim}p \\lor {\\sim}q) \\lor r && \\text{(Idempotent law)} \\\\ &\\equiv {\\sim}(p \\land q) \\lor r && \\text{(De Morgan\'s law)} \\\\ &\\equiv (p \\land q) \\Rightarrow r && \\text{(Implication law)}. \\end{aligned}$$' +
      '• <strong>(ii) ${\\sim}(p \\Leftrightarrow q) \\equiv p \\Leftrightarrow {\\sim}q$:</strong>' +
      '$$\\begin{aligned} {\\sim}(p \\Leftrightarrow q) &\\equiv {\\sim}\\bigl((p \\Rightarrow q) \\land (q \\Rightarrow p)\\bigr) && \\text{(Biconditional definition)} \\\\ &\\equiv {\\sim}(p \\Rightarrow q) \\lor {\\sim}(q \\Rightarrow p) && \\text{(De Morgan\'s law)} \\\\ &\\equiv (p \\land {\\sim}q) \\lor (q \\land {\\sim}p) && \\text{(by part (iii))} \\\\ &\\equiv \\bigl((p \\land {\\sim}q) \\lor q\\bigr) \\land \\bigl((p \\land {\\sim}q) \\lor {\\sim}p\\bigr) && \\text{(Distributive law)} \\\\ &\\equiv \\bigl((p \\lor q) \\land ({\\sim}q \\lor q)\\bigr) \\land \\bigl((p \\lor {\\sim}p) \\land ({\\sim}q \\lor {\\sim}p)\\bigr) && \\text{(Distributive law)} \\\\ &\\equiv \\bigl((p \\lor q) \\land T\\bigr) \\land \\bigl(T \\land ({\\sim}p \\lor {\\sim}q)\\bigr) && \\text{(Complement \\& Commutative laws)} \\\\ &\\equiv ({\\sim}({\\sim}q) \\lor p) \\land ({\\sim}p \\lor {\\sim}q) && \\text{(Identity, Commutative, Double Negation)} \\\\ &\\equiv ({\\sim}q \\Rightarrow p) \\land (p \\Rightarrow {\\sim}q) && \\text{(Implication law)} \\\\ &\\equiv p \\Leftrightarrow {\\sim}q && \\text{(Commutative \\& Biconditional definition)}. \\end{aligned}$$' +
      '• <strong>(iii) ${\\sim}(p \\Rightarrow q) \\equiv p \\land {\\sim}q$:</strong>' +
      '$$\\begin{aligned} {\\sim}(p \\Rightarrow q) &\\equiv {\\sim}({\\sim}p \\lor q) && \\text{(Implication law)} \\\\ &\\equiv {\\sim}({\\sim}p) \\land {\\sim}q && \\text{(De Morgan\'s law)} \\\\ &\\equiv p \\land {\\sim}q && \\text{(Double Negation law)}. \\end{aligned}$$' +
      '<strong>(b) Tautology proof without truth tables [10 Marks]:</strong><br>' +
      '$$\\begin{aligned} (p \\land q) \\Rightarrow (p \\lor q) &\\equiv {\\sim}(p \\land q) \\lor (p \\lor q) && \\text{(Implication law)} \\\\ &\\equiv ({\\sim}p \\lor {\\sim}q) \\lor (p \\lor q) && \\text{(De Morgan\'s law)} \\\\ &\\equiv ({\\sim}p \\lor p) \\lor ({\\sim}q \\lor q) && \\text{(Associative \\& Commutative laws)} \\\\ &\\equiv T \\lor T && \\text{(Complement law)} \\\\ &\\equiv T && \\text{(Idempotent law)}. \\end{aligned}$$' +
      'Since the expression reduces to $T$, <strong>$(p \\land q) \\Rightarrow (p \\lor q)$ is a tautology</strong>.<br><br>' +
      '<strong>(c) Quantifier deduction [20 Marks]:</strong><br>' +
      '1. $(\\exists x)P(x)$ — Premise 1.<br>' +
      '2. $P(c)$ for some constant $c$ in the domain — Existential Instantiation (from 1).<br>' +
      '3. $(\\forall x)[P(x) \\Rightarrow Q(x)]$ — Premise 2.<br>' +
      '4. $P(c) \\Rightarrow Q(c)$ — Universal Instantiation at $c$ (from 3).<br>' +
      '5. $Q(c)$ — Modus Ponens (from 2 and 4).<br>' +
      '6. <strong>$(\\exists x)Q(x)$</strong> — Existential Generalization (from 5).<br><br>' +
      '<strong>(d) Validity of conclusion $t$ [10 Marks]:</strong><br>' +
      '1. $r \\Rightarrow s$ and ${\\sim}s$ $\\implies {\\sim}r$ (Modus Tollens).<br>' +
      '2. $q \\Rightarrow r$ and ${\\sim}r$ $\\implies {\\sim}q$ (Modus Tollens).<br>' +
      '3. $p \\Rightarrow q$ and ${\\sim}q$ $\\implies {\\sim}p$ (Modus Tollens).<br>' +
      '4. $p \\lor t$ and ${\\sim}p$ $\\implies$ <strong>$t$</strong> (Disjunctive Syllogism).<br>' +
      'Hence $t$ is a valid conclusion.<br><br>' +
      '<strong>(e) Predicate logic proof [30 Marks]:</strong><br>' +
      'Let the universe of discourse be all people, let $r$ denote Rama, and define predicates $A(x)$: "$x$ eats apples", $S(x)$: "$x$ has strong teeth", and $U(x)$: "$x$ is unhealthy".<br>' +
      'Premises: (1) $(\\forall x)[A(x) \\Rightarrow S(x)]$, (2) $(\\forall x)[{\\sim}A(x) \\Rightarrow U(x)]$, (3) ${\\sim}S(r)$. Goal: $U(r)$.<br>' +
      '• Step 1: $A(r) \\Rightarrow S(r)$ — Universal Instantiation of (1) at $x = r$.<br>' +
      '• Step 2: ${\\sim}A(r)$ — Modus Tollens from Step 1 and Premise (3) ${\\sim}S(r)$.<br>' +
      '• Step 3: ${\\sim}A(r) \\Rightarrow U(r)$ — Universal Instantiation of (2) at $x = r$.<br>' +
      '• Step 4: <strong>$U(r)$</strong> — Modus Ponens from Step 2 and Step 3.<br>' +
      'Thus "Rama is unhealthy" follows validly, so <strong>the argument is valid</strong>.'
  },
  {
    id: 'MA15-Q2',
    numberLabel: 'Q2',
    year: '15 Batch · June 2016',
    unit: 'Logic & Set Theory',
    section: 'Section A · Logic & Set Theory',
    layoutTag: 'Structured · Relations, Partitions, Sets, Strong Induction & Divisibility (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(e) on properties of binary relations, equivalence class partitions, set inclusion, mathematical induction, and integer divisibility.',
    subParts: [
      {
        label: '(a)',
        marks: '20 Marks',
        text: 'For $a, b \\in \\mathbb{R}$ define ${}_a R_b$ to mean that $|a - b| < 5$. Prove or disprove each of the statements below:'
      },
      {
        label: '(a)(i)',
        text: '$R$ is reflexive.'
      },
      {
        label: '(a)(ii)',
        text: '$R$ is symmetric.'
      },
      {
        label: '(a)(iii)',
        text: '$R$ is transitive.'
      },
      {
        label: '(a)(iv)',
        text: '$R$ is anti-symmetric.'
      },
      {
        label: '(b)',
        marks: '20 Marks',
        text: 'Let $R$ be an equivalence relation on a non-empty set $A$. Prove that the family of distinct $R$-equivalence classes is a partition of $A$.'
      },
      {
        label: '(c)',
        marks: '10 Marks',
        text: 'Prove that $\\{9^n \\mid n \\in \\mathbb{Z}\\} \\subseteq \\{3^n \\mid n \\in \\mathbb{Z}\\}$, but $\\{9^n \\mid n \\in \\mathbb{Z}\\} \\neq \\{3^n \\mid n \\in \\mathbb{Z}\\}$.'
      },
      {
        label: '(d)',
        marks: '30 Marks',
        text: 'Let $x \\in \\mathbb{R}$ (with $x \\neq 0$).'
      },
      {
        label: '(d)(i)',
        text: 'Show that $\\left(x + \\dfrac{1}{x}\\right)\\left(x^n + \\dfrac{1}{x^n}\\right) = x^{n+1} + \\dfrac{1}{x^{n+1}} + x^{n-1} + \\dfrac{1}{x^{n-1}}$ for all $n \\in \\mathbb{N}$.'
      },
      {
        label: '(d)(ii)',
        text: 'Show that if $x + \\dfrac{1}{x}$ is an integer then $x^n + \\dfrac{1}{x^n}$ is an integer for all $n \\in \\mathbb{N}$.'
      },
      {
        label: '(e)',
        marks: '20 Marks',
        text: 'Prove that if $a, b \\in \\mathbb{Z}$ and $a \\ge 2$, then $a$ does not divide $b$ or $a$ does not divide $b + 1$.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), check $|a - a| = 0 < 5$ and $|b - a| = |a - b|$ for (i)–(ii); build concrete counterexamples like $(0, 3, 6)$ for transitivity and $(1, 2)$ for anti-symmetry.',
      'In (b), verify all three partition criteria: every class $[a]$ is non-empty, $\\bigcup_{a \\in A} [a] = A$, and overlapping classes $[a] \\cap [b] \\neq \\emptyset$ must coincide ($[a] = [b]$).',
      'In (d)(ii), apply strong (2-step) induction using part (i) rearranged as $x^{k+1} + x^{-(k+1)} = (x + x^{-1})(x^k + x^{-k}) - (x^{k-1} + x^{-(k-1)})$. In (e), argue by contradiction assuming $a \\mid b$ and $a \\mid (b + 1)$.'
    ],
    exp:
      '<strong>(a) Properties of ${}_a R_b \\iff |a - b| < 5$ on $\\mathbb{R}$ [20 Marks]:</strong><br>' +
      '• <strong>(i) Reflexive — True:</strong> For every $a \\in \\mathbb{R}$, $|a - a| = 0 < 5$, so ${}_a R_a$. Hence <strong>$R$ is reflexive</strong>.<br>' +
      '• <strong>(ii) Symmetric — True:</strong> Suppose ${}_a R_b$, so $|a - b| < 5$. Then $|b - a| = |-(a - b)| = |a - b| < 5$, so ${}_b R_a$. Hence <strong>$R$ is symmetric</strong>.<br>' +
      '• <strong>(iii) Transitive — False:</strong> Take $a = 0,\\; b = 3,\\; c = 6$. Then $|0 - 3| = 3 < 5$ (${}_0 R_3$) and $|3 - 6| = 3 < 5$ (${}_3 R_6$), yet $|0 - 6| = 6 \\not< 5$, so ${}_0 R_6$ fails. Hence <strong>$R$ is not transitive</strong>.<br>' +
      '• <strong>(iv) Anti-symmetric — False:</strong> Take $a = 1,\\; b = 2$. Then $|1 - 2| = 1 < 5$ (${}_1 R_2$) and $|2 - 1| = 1 < 5$ (${}_2 R_1$), yet $1 \\neq 2$. Hence <strong>$R$ is not anti-symmetric</strong>.<br><br>' +
      '<strong>(b) Distinct $R$-equivalence classes partition $A$ [20 Marks]:</strong><br>' +
      'For each $a \\in A$, let $[a] = \\{x \\in A \\mid {}_a R_x\\}$. To show $\\mathcal{P} = \\{[a] \\mid a \\in A\\}$ partitions $A$, we check the three partition axioms:<br>' +
      '1. <em>Non-empty blocks:</em> For every $a \\in A$, ${}_a R_a$ by reflexivity, so $a \\in [a]$ and therefore $[a] \\neq \\emptyset$.<br>' +
      '2. <em>Covering of $A$:</em> Each $[a] \\subseteq A$, so $\\bigcup_{a \\in A} [a] \\subseteq A$. Conversely, every $a \\in A$ lies in $[a]$, so $A \\subseteq \\bigcup_{a \\in A} [a]$. Hence $\\bigcup_{a \\in A} [a] = A$.<br>' +
      '3. <em>Pairwise disjointness of distinct classes:</em> Suppose $[a] \\cap [b] \\neq \\emptyset$, and pick $c \\in [a] \\cap [b]$. Then ${}_a R_c$ and ${}_b R_c$. By symmetry ${}_c R_b$, and by transitivity ${}_a R_b$. Now let $x \\in [a]$: then ${}_a R_x$; by symmetry ${}_x R_a$, and by transitivity with ${}_a R_b$ we get ${}_x R_b$, so ${}_b R_x$ (symmetry), meaning $x \\in [b]$. Thus $[a] \\subseteq [b]$. By the identical argument $[b] \\subseteq [a]$, so $[a] = [b]$. Contrapositively, whenever $[a] \\neq [b]$, $[a] \\cap [b] = \\emptyset$.<br>' +
      'Therefore <strong>the family of distinct $R$-equivalence classes is a partition of $A$</strong>.<br><br>' +
      '<strong>(c) Proper subset proof [10 Marks]:</strong><br>' +
      'Let $S = \\{9^n \\mid n \\in \\mathbb{Z}\\}$ and $T = \\{3^n \\mid n \\in \\mathbb{Z}\\}$.<br>' +
      '• <em>Inclusion $S \\subseteq T$:</em> Let $x \\in S$. Then $x = 9^n = (3^2)^n = 3^{2n}$ for some $n \\in \\mathbb{Z}$. Because $2n \\in \\mathbb{Z}$, $x \\in T$. Thus <strong>$S \\subseteq T$</strong>.<br>' +
      '• <em>Inequality $S \\neq T$:</em> Observe $3 = 3^1 \\in T$. If $3 \\in S$, then $3 = 9^k = 3^{2k}$ for some $k \\in \\mathbb{Z}$, implying $2k = 1$, i.e. $k = \\frac{1}{2} \\notin \\mathbb{Z}$, a contradiction. Hence $3 \\notin S$, so <strong>$S \\neq T$</strong>.<br><br>' +
      '<strong>(d) Algebraic identity and strong induction [30 Marks]:</strong><br>' +
      '<em>(Note: the printed paper writes $x \\in \\mathbb{R}$; implicitly $x \\neq 0$ so $\\frac{1}{x}$ is defined.)</em><br>' +
      '• <strong>(i) Direct expansion:</strong> For every $n \\in \\mathbb{N}$,' +
      '$$\\begin{aligned} \\left(x + \\frac{1}{x}\\right)\\left(x^n + \\frac{1}{x^n}\\right) &= x \\cdot x^n + x \\cdot \\frac{1}{x^n} + \\frac{1}{x} \\cdot x^n + \\frac{1}{x} \\cdot \\frac{1}{x^n} \\\\ &= x^{n+1} + \\frac{1}{x^{n-1}} + x^{n-1} + \\frac{1}{x^{n+1}} \\\\ &= x^{n+1} + \\frac{1}{x^{n+1}} + x^{n-1} + \\frac{1}{x^{n-1}}. \\end{aligned}$$' +
      '• <strong>(ii) Strong induction on $n \\in \\mathbb{N}$:</strong> Let $S_n = x^n + \\frac{1}{x^n}$, given $S_1 = x + \\frac{1}{x} \\in \\mathbb{Z}$.<br>' +
      '<em>Base cases:</em> For $n = 1$, $S_1 = x + \\frac{1}{x} \\in \\mathbb{Z}$ by hypothesis (and if $0 \\in \\mathbb{N}$, $S_0 = 1 + 1 = 2 \\in \\mathbb{Z}$). For $n = 2$, setting $n = 1$ in part (i) yields $S_1^2 = S_2 + S_0 = S_2 + 2$, so $S_2 = S_1^2 - 2 \\in \\mathbb{Z}$.<br>' +
      '<em>Inductive hypothesis:</em> Assume for some $k \\ge 2$ that $S_m \\in \\mathbb{Z}$ for all $1 \\le m \\le k$ (in particular $S_k, S_{k-1} \\in \\mathbb{Z}$).<br>' +
      '<em>Inductive step ($n = k + 1$):</em> Rearranging part (i) at $n = k$ gives:' +
      '$$S_{k+1} = x^{k+1} + \\frac{1}{x^{k+1}} = \\left(x + \\frac{1}{x}\\right)\\left(x^k + \\frac{1}{x^k}\\right) - \\left(x^{k-1} + \\frac{1}{x^{k-1}}\\right) = S_1 S_k - S_{k-1}.$$' +
      'Since $S_1, S_k, S_{k-1} \\in \\mathbb{Z}$ and $\\mathbb{Z}$ is closed under multiplication and subtraction, $S_{k+1} \\in \\mathbb{Z}$. By the Strong Principle of Mathematical Induction, <strong>$x^n + \\frac{1}{x^n} \\in \\mathbb{Z}$ for all $n \\in \\mathbb{N}$</strong>.<br><br>' +
      '<strong>(e) Divisibility proof by contradiction [20 Marks]:</strong><br>' +
      'Suppose for contradiction that $a \\mid b$ AND $a \\mid (b + 1)$ for some $a, b \\in \\mathbb{Z}$ with $a \\ge 2$. Then there exist $k, m \\in \\mathbb{Z}$ such that $b = ak$ and $b + 1 = am$. Subtracting gives:' +
      '$$1 = (b + 1) - b = am - ak = a(m - k).$$' +
      'Since $a > 0$ and $a(m - k) = 1 > 0$, the integer $m - k$ satisfies $m - k \\ge 1$, giving $1 = a(m - k) \\ge 2 \\cdot 1 = 2$, a contradiction. Therefore <strong>$a \\nmid b$ or $a \\nmid (b + 1)$</strong>.'
  },
  {
    id: 'MA15-Q3',
    numberLabel: 'Q3',
    year: '15 Batch · June 2016',
    unit: 'Logic & Set Theory',
    section: 'Section A · Logic & Set Theory',
    layoutTag: 'Structured · Boolean Algebra, Logic Circuits & Pigeonhole Principle (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(e) on Boolean algebra axioms, De Morgan\'s laws, algebraic simplification, sum-of-minterms truth-table synthesis, and the Pigeonhole Principle.',
    subParts: [
      {
        label: '(a)',
        marks: '10 Marks',
        text: 'State axioms of Boolean algebra with usual notations.'
      },
      {
        label: '(b)',
        marks: '20 Marks',
        text: 'State and prove De-Morgan\'s laws of Boolean algebra by stating relevant Boolean axioms and theorems.'
      },
      {
        label: '(c)',
        marks: '30 Marks',
        text: 'Simplify the following Boolean expressions by stating relevant Boolean axioms and theorems.'
      },
      {
        label: '(c)(i)',
        text: '$(x * y)\' * (x\' + y) * (y\' + y)$'
      },
      {
        label: '(c)(ii)',
        text: '$(x + y) * (x * z + x * z\') + x * y + y$'
      },
      {
        label: '(c)(iii)',
        text: '$x\' * (x + y) + (y + x * x) * (x + y\')$'
      },
      {
        label: '(d)',
        marks: '25 Marks',
        text: 'Consider the following truth table.',
        dataTable: {
          caption: 'Truth Table · Inputs X, Y, Z and Output',
          headers: ['Input $X$', 'Input $Y$', 'Input $Z$', 'Output'],
          rows: [
            ['0', '0', '0', '0'],
            ['0', '0', '1', '1'],
            ['0', '1', '0', '0'],
            ['0', '1', '1', '0'],
            ['1', '0', '0', '1'],
            ['1', '0', '1', '1'],
            ['1', '1', '0', '1'],
            ['1', '1', '1', '1']
          ]
        }
      },
      {
        label: '(d)(i)',
        text: 'Find out corresponding Boolean expression in term of sum of minterms.'
      },
      {
        label: '(d)(ii)',
        text: 'Draw the circuit diagram of the Boolean expression.'
      },
      {
        label: '(d)(iii)',
        text: 'Simplify the Boolean expression and draw the circuit diagram.'
      },
      {
        label: '(e)',
        marks: '15 Marks',
        text: 'In a round-robin cricket tournament of ten teams, every team plays each of the other teams once and ties are not permitted. Prove that if no team loses every one of its matches, then at least two teams end the tournament with the same number of wins.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), state Huntington\'s axioms on $(B, +, *, \', 0, 1)$: closure, commutativity, distributivity of both $+$ and $*$, identity ($0, 1$), and complements. In (b), prove $(x + y)\' = x\' * y\'$ via uniqueness of the complement.',
      'In (c), use Complement ($y\' + y = 1$), De Morgan\'s, Distributive, Idempotent ($x * x = x$), and Absorption laws; parts (i)–(iii) collapse to $x\'$, $x + y$, and $x + y$.',
      'In (d), collect the 5 rows with output $1$ and factor to get $X + Y\'Z$. In (e), each of the $10$ teams plays $9$ matches and wins at least $1$, leaving only $9$ possible win counts $\\{1, \\dots, 9\\}$.'
    ],
    exp:
      '<strong>(a) Axioms of Boolean algebra [10 Marks]:</strong><br>' +
      'A Boolean algebra $(B, +, *, \', 0, 1)$ consists of a non-empty set $B$ with at least two distinct elements $0 \\neq 1$, two binary operations $+$ and $*$ (closed on $B$), and a unary complement operation $\'$ satisfying for all $x, y, z \\in B$:<br>' +
      '1. <strong>Commutative laws:</strong> $x + y = y + x$ and $x * y = y * x$.<br>' +
      '2. <strong>Distributive laws:</strong> $x * (y + z) = (x * y) + (x * z)$ and $x + (y * z) = (x + y) * (x + z)$.<br>' +
      '3. <strong>Identity laws:</strong> $x + 0 = x$ and $x * 1 = x$.<br>' +
      '4. <strong>Complement laws:</strong> For each $x \\in B$, there exists $x\' \\in B$ such that $x + x\' = 1$ and $x * x\' = 0$.<br>' +
      '<em>(Associativity, Idempotence, Boundedness/Domination, Absorption, Involution, and Uniqueness of Complement follow as theorems; some syllabus formulations list Associative laws alongside the axioms.)</em><br><br>' +
      '<strong>(b) De Morgan\'s laws — Statement and proof [20 Marks]:</strong><br>' +
      'For all $x, y \\in B$: <strong>$(x + y)\' = x\' * y\'$</strong> and <strong>$(x * y)\' = x\' + y\'$</strong>.<br>' +
      '<em>Proof of $(x + y)\' = x\' * y\'$:</em> By uniqueness of the complement, it suffices to show $(x + y) + (x\' * y\') = 1$ and $(x + y) * (x\' * y\') = 0$.<br>' +
      '• Sum equals $1$:' +
      '$$\\begin{aligned} (x + y) + (x\' * y\') &= \\bigl((x + y) + x\'\\bigr) * \\bigl((x + y) + y\'\\bigr) && \\text{(Distributive law)} \\\\ &= \\bigl((x + x\') + y\\bigr) * \\bigl(x + (y + y\')\\bigr) && \\text{(Associative \\& Commutative laws)} \\\\ &= (1 + y) * (x + 1) && \\text{(Complement law)} \\\\ &= 1 * 1 = 1 && \\text{(Boundedness \\& Identity laws)}. \\end{aligned}$$' +
      '• Product equals $0$:' +
      '$$\\begin{aligned} (x + y) * (x\' * y\') &= \\bigl(x * (x\' * y\')\\bigr) + \\bigl(y * (x\' * y\')\\bigr) && \\text{(Distributive law)} \\\\ &= \\bigl((x * x\') * y\'\\bigr) + \\bigl(x\' * (y * y\')\\bigr) && \\text{(Associative \\& Commutative laws)} \\\\ &= (0 * y\') + (x\' * 0) && \\text{(Complement law)} \\\\ &= 0 + 0 = 0 && \\text{(Boundedness \\& Identity laws)}. \\end{aligned}$$' +
      'Hence by uniqueness of the complement, <strong>$(x + y)\' = x\' * y\'$</strong>. By the Principle of Duality (interchanging $+$ with $*$ and $0$ with $1$), <strong>$(x * y)\' = x\' + y\'$</strong>.<br><br>' +
      '<strong>(c) Algebraic simplification [30 Marks]:</strong><br>' +
      '• <strong>(i)</strong>' +
      '$$\\begin{aligned} (x * y)\' * (x\' + y) * (y\' + y) &= (x * y)\' * (x\' + y) * 1 && \\text{(Complement law)} \\\\ &= (x * y)\' * (x\' + y) && \\text{(Identity law)} \\\\ &= (x\' + y\') * (x\' + y) && \\text{(De Morgan\'s law)} \\\\ &= x\' + (y\' * y) && \\text{(Distributive law)} \\\\ &= x\' + 0 = \\mathbf{x\'} && \\text{(Complement \\& Identity laws)}. \\end{aligned}$$' +
      '• <strong>(ii)</strong>' +
      '$$\\begin{aligned} (x + y) * (x * z + x * z\') + x * y + y &= (x + y) * \\bigl(x * (z + z\')\\bigr) + y && \\text{(Distributive \\& Absorption: } x*y + y = y\\text{)} \\\\ &= (x + y) * (x * 1) + y && \\text{(Complement law)} \\\\ &= (x + y) * x + y && \\text{(Identity law)} \\\\ &= x + y && \\text{(Absorption: } x * (x + y) = x\\text{)}. \\end{aligned}$$' +
      'Final result: <strong>$x + y$</strong>.<br>' +
      '• <strong>(iii)</strong>' +
      '$$\\begin{aligned} x\' * (x + y) + (y + x * x) * (x + y\') &= (x\' * x + x\' * y) + (y + x) * (x + y\') && \\text{(Distributive \\& Idempotent laws)} \\\\ &= (0 + x\' * y) + (x + y) * (x + y\') && \\text{(Complement \\& Commutative laws)} \\\\ &= x\' * y + x + (y * y\') && \\text{(Identity \\& Distributive laws)} \\\\ &= x\' * y + x + 0 && \\text{(Complement law)} \\\\ &= (x + x\') * (x + y) && \\text{(Identity, Commutative, Distributive)} \\\\ &= 1 * (x + y) = \\mathbf{x + y} && \\text{(Complement \\& Identity laws)}. \\end{aligned}$$' +
      '<strong>(d) Truth table synthesis and simplification [25 Marks]:</strong><br>' +
      '• <strong>(i) Sum of minterms:</strong> Output equals $1$ on rows $m_1(0,0,1),\\; m_4(1,0,0),\\; m_5(1,0,1),\\; m_6(1,1,0),\\; m_7(1,1,1)$:' +
      '$$\\mathbf{F(X, Y, Z) = X\'Y\'Z + XY\'Z\' + XY\'Z + XYZ\' + XYZ}.$$' +
      '• <strong>(ii) Unsimplified circuit diagram:</strong> Feed $X, Y, Z$ through three NOT gates to form $X\', Y\', Z\'$. Use <strong>five 3-input AND gates</strong> computing $X\'Y\'Z$, $XY\'Z\'$, $XY\'Z$, $XYZ\'$, and $XYZ$, then feed all five AND outputs into one <strong>5-input OR gate</strong> producing $F$.<br>' +
      '• <strong>(iii) Simplification and reduced circuit:</strong>' +
      '$$\\begin{aligned} F &= X\'Y\'Z + XY\'(Z\' + Z) + XY(Z\' + Z) && \\text{(Distributive law)} \\\\ &= X\'Y\'Z + XY\' \\cdot 1 + XY \\cdot 1 && \\text{(Complement law)} \\\\ &= X\'Y\'Z + X(Y\' + Y) && \\text{(Identity \\& Distributive laws)} \\\\ &= X\'Y\'Z + X = (X + X\')(X + Y\'Z) = 1 \\cdot (X + Y\'Z) = \\mathbf{X + Y\'Z}. \\end{aligned}$$' +
      '<em>Reduced circuit diagram:</em> Invert $Y$ with <strong>one NOT gate</strong> to obtain $Y\'$; combine $Y\'$ and $Z$ in <strong>one 2-input AND gate</strong> to form $Y\'Z$; feed $X$ and $Y\'Z$ into <strong>one 2-input OR gate</strong> to output $X + Y\'Z$.<br><br>' +
      '<strong>(e) Round-robin cricket tournament (Pigeonhole Principle) [15 Marks]:</strong><br>' +
      'There are $10$ teams, and every team plays each of the remaining $9$ teams exactly once with no ties, so each team\'s number of wins is an integer in $\\{0, 1, 2, \\dots, 9\\}$.<br>' +
      'Because no team loses all of its matches, every team wins at least $1$ match; hence the win count of every team must belong to the set $\\{1, 2, 3, 4, 5, 6, 7, 8, 9\\}$, which contains only <strong>$9$ possible values</strong> (pigeonholes).<br>' +
      'Assigning the <strong>$10$ teams</strong> (pigeons) to these <strong>$9$ possible win totals</strong> (pigeonholes), the Pigeonhole Principle guarantees that <strong>at least two teams must finish with the same number of wins</strong>.'
  },

  // ============================================================================
  // SECTION B · REAL ANALYSIS (Q4–Q6)
  // ============================================================================
  {
    id: 'MA15-Q4',
    numberLabel: 'Q4',
    year: '15 Batch · June 2016',
    unit: 'Real Analysis',
    section: 'Section B · Real Analysis',
    layoutTag: 'Structured · Supremum Characterization, Sup of {x^2 < 2} & Injectivity (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(c) on the $\\varepsilon$-characterization of the supremum, proving $\\operatorname{Sup}(A) = \\sqrt{2}$, and testing injectivity of a quadratic function on $[3, \\infty)$.',
    subParts: [
      {
        label: '(a)',
        marks: '35 Marks',
        text: 'Let $A \\subseteq \\mathbb{R}$. Prove that $u_0 = \\operatorname{Sup}(A)$ if and only if:'
      },
      {
        label: '(a)(i)',
        text: '$u_0$ is an upper bound of $A$.'
      },
      {
        label: '(a)(ii)',
        text: 'For any $\\varepsilon > 0$, there exists $a_0 \\in A$ such that $a_0 > u_0 - \\varepsilon$.'
      },
      {
        label: '(b)',
        marks: '35 Marks',
        text: 'Let $A = \\{x \\in \\mathbb{R} : x^2 < 2\\}$. Prove that $\\operatorname{Sup}(A) = \\sqrt{2}$.'
      },
      {
        label: '(c)',
        marks: '30 Marks',
        text: 'Let $f : [3, \\infty) \\to \\mathbb{R}$ be defined by $f(x) = x^2 - 5x$. Prove or disprove whether $f$ is one to one.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), recall $u_0 = \\operatorname{Sup}(A)$ means $u_0$ is an upper bound of $A$ and $u_0 \\le u$ for every upper bound $u$ of $A$. Prove both directions by contradiction (using $\\varepsilon = u_0 - u > 0$ for the reverse implication).',
      'In (b), apply part (a): show $x^2 < 2 \\implies x < \\sqrt{2}$ for the upper bound, and for any $\\varepsilon > 0$ pick the midpoint $a_0 = \\frac{m + \\sqrt{2}}{2}$ where $m = \\max(0, \\sqrt{2} - \\varepsilon)$.',
      'In (c), set $f(x_1) = f(x_2)$ and factor into $(x_1 - x_2)(x_1 + x_2 - 5) = 0$; use the domain restriction $x_1, x_2 \\ge 3$ to rule out $x_1 + x_2 = 5$.'
    ],
    exp:
      '<strong>(a) Equivalent $\\varepsilon$-characterization of $\\operatorname{Sup}(A)$ [35 Marks]:</strong><br>' +
      'Recall that $u_0 = \\operatorname{Sup}(A)$ (for a non-empty bounded-above set $A \\subseteq \\mathbb{R}$) means: (1) $u_0$ is an upper bound of $A$, and (2) $u_0 \\le u$ for every upper bound $u$ of $A$.<br>' +
      '• <strong>($\\Rightarrow$)</strong> Assume $u_0 = \\operatorname{Sup}(A)$. Condition (i) holds immediately by definition. For condition (ii), suppose for contradiction that there exists $\\varepsilon > 0$ such that no $a_0 \\in A$ satisfies $a_0 > u_0 - \\varepsilon$. Then $a \\le u_0 - \\varepsilon$ for all $a \\in A$, making $u_0 - \\varepsilon$ an upper bound of $A$. Because $u_0$ is the least upper bound, $u_0 \\le u_0 - \\varepsilon \\implies \\varepsilon \\le 0$, contradicting $\\varepsilon > 0$. Hence for every $\\varepsilon > 0$, there exists $a_0 \\in A$ with $a_0 > u_0 - \\varepsilon$.<br>' +
      '• <strong>($\\Leftarrow$)</strong> Assume conditions (i) and (ii) hold. By (i), $u_0$ is an upper bound of $A$. Let $u$ be any upper bound of $A$, and suppose for contradiction that $u < u_0$. Set $\\varepsilon = u_0 - u > 0$. By (ii), there exists $a_0 \\in A$ such that $a_0 > u_0 - \\varepsilon = u_0 - (u_0 - u) = u$, contradicting the fact that $u$ is an upper bound of $A$. Therefore $u_0 \\le u$ for every upper bound $u$ of $A$, proving <strong>$u_0 = \\operatorname{Sup}(A)$</strong>.<br><br>' +
      '<strong>(b) Proof that $\\operatorname{Sup}(\\{x \\in \\mathbb{R} : x^2 < 2\\}) = \\sqrt{2}$ [35 Marks]:</strong><br>' +
      'We verify conditions (i) and (ii) of part (a) with $u_0 = \\sqrt{2}$:<br>' +
      '• <em>Condition (i) (upper bound):</em> Let $x \\in A$, so $x^2 < 2 = (\\sqrt{2})^2$. Then $x^2 - 2 = (x - \\sqrt{2})(x + \\sqrt{2}) < 0$, which forces $-\\sqrt{2} < x < \\sqrt{2}$. In particular $x \\le \\sqrt{2}$ for all $x \\in A$, so $\\sqrt{2}$ is an upper bound of $A$.<br>' +
      '• <em>Condition (ii) ($\\varepsilon$-criterion):</em> Let $\\varepsilon > 0$ be arbitrary. Define $m = \\max(0,\\; \\sqrt{2} - \\varepsilon)$. Since $\\sqrt{2} > 0$ and $\\varepsilon > 0$, we have $0 \\le m < \\sqrt{2}$. Take the midpoint:' +
      '$$a_0 = \\frac{m + \\sqrt{2}}{2}.$$' +
      'Then $0 < \\frac{\\sqrt{2}}{2} \\le a_0 < \\sqrt{2}$, so $a_0^2 < (\\sqrt{2})^2 = 2$, proving $a_0 \\in A$. Moreover,' +
      '$$a_0 = \\frac{m + \\sqrt{2}}{2} > \\frac{m + m}{2} = m = \\max(0,\\; \\sqrt{2} - \\varepsilon) \\ge \\sqrt{2} - \\varepsilon.$$' +
      'By part (a), <strong>$\\operatorname{Sup}(A) = \\sqrt{2}$</strong>.<br><br>' +
      '<strong>(c) Injectivity of $f(x) = x^2 - 5x$ on $[3, \\infty)$ [30 Marks]:</strong><br>' +
      'Suppose $x_1, x_2 \\in [3, \\infty)$ satisfy $f(x_1) = f(x_2)$. Then:' +
      '$$\\begin{aligned} x_1^2 - 5x_1 &= x_2^2 - 5x_2 \\\\ (x_1^2 - x_2^2) - 5(x_1 - x_2) &= 0 \\\\ (x_1 - x_2)(x_1 + x_2 - 5) &= 0. \\end{aligned}$$' +
      'Because $x_1, x_2 \\in [3, \\infty)$, we have $x_1 \\ge 3$ and $x_2 \\ge 3$, so $x_1 + x_2 - 5 \\ge 3 + 3 - 5 = 1 > 0$. In particular $x_1 + x_2 - 5 \\neq 0$, which forces $x_1 - x_2 = 0$, i.e. $x_1 = x_2$.<br>' +
      'Hence <strong>$f$ is one-to-one (injective)</strong> on $[3, \\infty)$.'
  },
  {
    id: 'MA15-Q5',
    numberLabel: 'Q5',
    year: '15 Batch · June 2016',
    unit: 'Real Analysis',
    section: 'Section B · Real Analysis',
    layoutTag: 'Structured · Dirichlet Limit Non-Existence & Continuous Unbounded Function (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a) and (b) on non-existence of limits of a Dirichlet-type function and constructing a continuous yet unbounded function on $(0, 1)$.',
    subParts: [
      {
        label: '(a)',
        marks: '40 Marks',
        text: 'Let $$f(x) = \\begin{cases} 1, & x \\in \\mathbb{Q} \\\\ -1, & x \\notin \\mathbb{Q} \\end{cases}$$ Prove that $\\lim_{x \\to a} f(x)$ does not exist for any $a \\in \\mathbb{R}$.'
      },
      {
        label: '(b)',
        text: 'Find an example of a function $f$ with the following properties. You must rigorously prove what you claim in part (i) and part (ii).'
      },
      {
        label: '(b)(i)',
        marks: '40 Marks',
        text: '$f$ is continuous on $(0, 1)$. This fact should be proven without using a derivative.'
      },
      {
        label: '(b)(ii)',
        marks: '20 Marks',
        text: '$f$ is unbounded on $(0, 1)$.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), assume $\\lim_{x \\to a} f(x) = L$ and choose $\\varepsilon = 1$ (or $\\frac{1}{2}$). Pick a rational $q$ and an irrational $r$ in $(a, a + \\delta)$ and apply the triangle inequality to $|1 - (-1)| = 2$.',
      'In (b), choose $f(x) = \\frac{1}{x}$ on $(0, 1)$. For $\\varepsilon$–$\\delta$ continuity at $a \\in (0, 1)$, first bound $x$ away from $0$ by taking $\\delta \\le \\frac{a}{2}$ so $x > \\frac{a}{2}$.',
      'With $|x - a| < \\frac{a}{2}$, you get $\\left|\\frac{1}{x} - \\frac{1}{a}\\right| = \\frac{|x - a|}{xa} < \\frac{2}{a^2}|x - a|$, so set $\\delta = \\min\\!\\left(\\frac{a}{2}, \\frac{a^2\\varepsilon}{2}\\right)$. For (b)(ii), take $x = \\frac{1}{\\max(M, 1) + 1} \\in (0, 1)$.'
    ],
    exp:
      '<strong>(a) Non-existence of $\\lim_{x \\to a} f(x)$ for every $a \\in \\mathbb{R}$ [40 Marks]:</strong><br>' +
      'Fix an arbitrary $a \\in \\mathbb{R}$ and suppose for contradiction that $\\lim_{x \\to a} f(x) = L$ for some $L \\in \\mathbb{R}$.<br>' +
      'Taking $\\varepsilon = 1 > 0$ in the $\\varepsilon$–$\\delta$ definition of a limit, there exists $\\delta > 0$ such that:' +
      '$$0 < |x - a| < \\delta \\implies |f(x) - L| < 1.$$' +
      'By the density of $\\mathbb{Q}$ and $\\mathbb{R} \\setminus \\mathbb{Q}$ in $\\mathbb{R}$, the non-empty open interval $(a, a + \\delta)$ contains both a rational number $q \\in \\mathbb{Q}$ and an irrational number $r \\notin \\mathbb{Q}$. Both satisfy $0 < |q - a| < \\delta$ and $0 < |r - a| < \\delta$, with $f(q) = 1$ and $f(r) = -1$. Hence:' +
      '$$|1 - L| < 1 \\qquad \\text{and} \\qquad |-1 - L| = |L + 1| < 1.$$' +
      'Applying the triangle inequality gives:' +
      '$$2 = |1 - (-1)| = |(1 - L) + (L + 1)| \\le |1 - L| + |L + 1| < 1 + 1 = 2,$$' +
      'which yields the contradiction $2 < 2$. Therefore <strong>$\\lim_{x \\to a} f(x)$ does not exist for any $a \\in \\mathbb{R}$</strong>.<br><br>' +
      '<strong>(b) Continuous yet unbounded function on $(0, 1)$ [40 + 20 = 60 Marks]:</strong><br>' +
      'Take the function <strong>$f(x) = \\dfrac{1}{x}$</strong> for $x \\in (0, 1)$.<br><br>' +
      '• <strong>(i) Proof of continuity on $(0, 1)$ without derivatives [40 Marks]:</strong><br>' +
      'Fix an arbitrary $a \\in (0, 1)$ and any $\\varepsilon > 0$. Define:' +
      '$$\\delta = \\min\\!\\left(\\frac{a}{2},\\; \\frac{a^2 \\varepsilon}{2}\\right) > 0.$$' +
      'Suppose $x \\in (0, 1)$ satisfies $|x - a| < \\delta$. Then:<br>' +
      '1. Since $|x - a| < \\frac{a}{2}$, we have $x > a - \\frac{a}{2} = \\frac{a}{2} > 0$, so $\\frac{1}{x} < \\frac{2}{a}$.<br>' +
      '2. Since $|x - a| < \\frac{a^2 \\varepsilon}{2}$ and $x, a > 0$, we obtain:' +
      '$$|f(x) - f(a)| = \\left|\\frac{1}{x} - \\frac{1}{a}\\right| = \\frac{|x - a|}{xa} < \\frac{|x - a|}{(a/2) \\cdot a} = \\frac{2}{a^2}|x - a| < \\frac{2}{a^2} \\cdot \\frac{a^2 \\varepsilon}{2} = \\varepsilon.$$' +
      'Thus $\\lim_{x \\to a} f(x) = f(a)$ for every $a \\in (0, 1)$, proving <strong>$f(x) = \\frac{1}{x}$ is continuous on $(0, 1)$</strong>.<br><br>' +
      '• <strong>(ii) Proof that $f$ is unbounded on $(0, 1)$ [20 Marks]:</strong><br>' +
      'Let $M \\in \\mathbb{R}$ be arbitrary. Set $K = \\max(M, 1) + 1$, so $K \\ge 2$ and $K > M$. Now choose:' +
      '$$x_0 = \\frac{1}{K} = \\frac{1}{\\max(M, 1) + 1}.$$' +
      'Because $K \\ge 2$, we have $0 < x_0 \\le \\frac{1}{2} < 1$, so $x_0 \\in (0, 1)$. Evaluating $f$ at $x_0$ gives:' +
      '$$|f(x_0)| = \\frac{1}{x_0} = K = \\max(M, 1) + 1 > M.$$' +
      'Since for every real $M$ there exists $x_0 \\in (0, 1)$ with $|f(x_0)| > M$, <strong>$f(x) = \\frac{1}{x}$ is unbounded on $(0, 1)$</strong>.'
  },
  {
    id: 'MA15-Q6',
    numberLabel: 'Q6',
    year: '15 Batch · June 2016',
    unit: 'Real Analysis',
    section: 'Section B · Real Analysis',
    layoutTag: 'Structured · Infinite Series Convergence & Taylor Series (100 Marks · Page 7 Reconstructed)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(c) on convergence of infinite series, divergent series with convergent difference, and Taylor series expansion. <em>(Scan note: Printed Page 7 of 9 is omitted from the scanned question PDF; parts (a)(i)–(a)(ii) [30 Marks] are verbatim from Page 6 of 9, while parts (a)(iii), (b), and (c) [remaining 70 Marks, individual mark splits unprinted] are reconstructed from the companion 15 Batch Answers PDF.)</em>',
    subParts: [
      {
        label: '(a)',
        text: 'Discuss the convergence of the following series.'
      },
      {
        label: '(a)(i)',
        marks: '15 Marks',
        text: '$$\\sum_{n=1}^{\\infty} \\frac{(n!)^2}{(2n)!}$$'
      },
      {
        label: '(a)(ii)',
        marks: '15 Marks',
        text: '$$\\sum_{n=1}^{\\infty} \\frac{1}{n^{1/3} + 4}$$'
      },
      {
        label: '(a)(iii)',
        text: '<em>[Reconstructed from Answers PDF — Page 7 of 9 missing from question scan]</em> $$\\sum_{\\substack{n=1 \\\\ n \\neq 64}}^{\\infty} \\frac{1}{n^{1/3} - 4}$$'
      },
      {
        label: '(b)',
        text: '<em>[Reconstructed from Answers PDF — Page 7 of 9 missing from question scan]</em> Find an example of two divergent series $\\sum a_n$ and $\\sum b_n$ such that (i) $a_n \\neq b_n$ for all $n$, and (ii) $\\sum (a_n - b_n)$ converges. Prove your claim.'
      },
      {
        label: '(c)',
        text: '<em>[Reconstructed from Answers PDF — Page 7 of 9 missing from question scan]</em> Find the Taylor (Maclaurin) series of $f(x) = \\sin(6x)$ about $x = 0$ and determine where it converges.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a)(i), apply the Ratio Test: $\\frac{a_{n+1}}{a_n} = \\frac{(n+1)^2}{(2n+2)(2n+1)} = \\frac{n+1}{4n+2} \\to \\frac{1}{4} < 1$. In (a)(ii), use the Limit Comparison Test with the divergent $p$-series $\\sum n^{-1/3}$.',
      'In (a)(iii), exclude the singular index $n = 64$ ($64^{1/3} = 4$); for $n \\ge 65$, $0 < n^{1/3} - 4 < n^{1/3}$ gives $\\frac{1}{n^{1/3} - 4} > \\frac{1}{n^{1/3}}$ (Direct Comparison Test).',
      'In (b), choose $a_n = \\frac{1}{n} + \\frac{1}{n^2}$ and $b_n = \\frac{1}{n}$. In (c), evaluate $f^{(k)}(0)$ for $\\sin(6x)$ and apply the Ratio Test to verify convergence for all $x \\in \\mathbb{R}$.'
    ],
    exp:
      '<em>Note on missing Page 7 of 9:</em> Printed Page 6 of 9 ends after Q6(a)(i) [15 Marks] and Q6(a)(ii) [15 Marks], and the scan resumes on Page 8 of 9 (Section C). Both independent handwritten solution sets in the 15 Batch Answers PDF confirm the remaining 70-mark parts (a)(iii), (b), and (c) solved below.<br><br>' +
      '<strong>(a)(i) Convergence of $\\sum_{n=1}^{\\infty} \\frac{(n!)^2}{(2n)!}$ [15 Marks]:</strong><br>' +
      'Let $a_n = \\frac{(n!)^2}{(2n)!} > 0$. Apply the Ratio Test:' +
      '$$\\frac{a_{n+1}}{a_n} = \\frac{((n+1)!)^2}{(2n+2)!} \\cdot \\frac{(2n)!}{(n!)^2} = \\frac{(n+1)^2}{(2n+2)(2n+1)} = \\frac{(n+1)^2}{2(n+1)(2n+1)} = \\frac{n+1}{4n+2}.$$' +
      'Taking the limit as $n \\to \\infty$:' +
      '$$L = \\lim_{n \\to \\infty} \\frac{a_{n+1}}{a_n} = \\lim_{n \\to \\infty} \\frac{1 + 1/n}{4 + 2/n} = \\frac{1}{4} < 1.$$' +
      'By the Ratio Test, the series <strong>converges</strong>.<br><br>' +
      '<strong>(a)(ii) Convergence of $\\sum_{n=1}^{\\infty} \\frac{1}{n^{1/3} + 4}$ [15 Marks]:</strong><br>' +
      'Let $a_n = \\frac{1}{n^{1/3} + 4} > 0$ and compare with $b_n = \\frac{1}{n^{1/3}} > 0$. By the Limit Comparison Test:' +
      '$$\\lim_{n \\to \\infty} \\frac{a_n}{b_n} = \\lim_{n \\to \\infty} \\frac{n^{1/3}}{n^{1/3} + 4} = \\lim_{n \\to \\infty} \\frac{1}{1 + 4n^{-1/3}} = 1 \\in (0, \\infty).$$' +
      'Since $\\sum_{n=1}^{\\infty} \\frac{1}{n^{1/3}}$ is a divergent $p$-series ($p = \\frac{1}{3} \\le 1$), by the Limit Comparison Test $\\sum_{n=1}^{\\infty} \\frac{1}{n^{1/3} + 4}$ <strong>diverges</strong>.<br><br>' +
      '<strong>(a)(iii) Convergence of $\\sum_{n \\ge 1,\\; n \\neq 64} \\frac{1}{n^{1/3} - 4}$ [Reconstructed]:</strong><br>' +
      'At $n = 64$, $n^{1/3} - 4 = 0$, so the $n = 64$ term is undefined and excluded (split into the finite sum $\\sum_{n=1}^{63} u_n$ plus the tail $\\sum_{n=65}^{\\infty} u_n$). For every $n \\ge 65$, $0 < n^{1/3} - 4 < n^{1/3}$, so:' +
      '$$0 < \\frac{1}{n^{1/3}} < \\frac{1}{n^{1/3} - 4}.$$' +
      'Since the tail $\\sum_{n=65}^{\\infty} \\frac{1}{n^{1/3}}$ diverges ($p = \\frac{1}{3} \\le 1$), the Direct Comparison Test shows $\\sum_{n=65}^{\\infty} \\frac{1}{n^{1/3} - 4}$ diverges. Adding the finite sum of the first 63 terms does not change divergence; hence the series <strong>diverges</strong>.<br><br>' +
      '<strong>(b) Two divergent series with $a_n \\neq b_n$ and convergent difference [Reconstructed]:</strong><br>' +
      'Take <strong>$a_n = \\dfrac{1}{n} + \\dfrac{1}{n^2}$</strong> and <strong>$b_n = \\dfrac{1}{n}$</strong> for $n \\ge 1$.<br>' +
      '• $\\sum_{n=1}^{\\infty} b_n = \\sum_{n=1}^{\\infty} \\frac{1}{n}$ is the harmonic series ($p = 1$), which <strong>diverges</strong>.<br>' +
      '• Since $a_n > b_n > 0$ for all $n \\ge 1$ (equivalently $\\lim_{n \\to \\infty} \\frac{a_n}{b_n} = \\lim_{n \\to \\infty} (1 + \\frac{1}{n}) = 1 > 0$), $\\sum_{n=1}^{\\infty} a_n$ also <strong>diverges</strong> by the Comparison (or Limit Comparison) Test.<br>' +
      '• <em>Condition (i):</em> For every $n \\ge 1$, $a_n - b_n = \\frac{1}{n^2} > 0$, so $a_n \\neq b_n$.<br>' +
      '• <em>Condition (ii):</em> $\\sum_{n=1}^{\\infty} (a_n - b_n) = \\sum_{n=1}^{\\infty} \\frac{1}{n^2}$ is a $p$-series with $p = 2 > 1$, which <strong>converges</strong>.<br><br>' +
      '<strong>(c) Taylor (Maclaurin) series of $f(x) = \\sin(6x)$ about $x = 0$ [Reconstructed]:</strong><br>' +
      'Compute successive derivatives at $x = 0$: $f(0) = \\sin 0 = 0$, $f\'(x) = 6\\cos(6x) \\implies f\'(0) = 6$, $f\'\'(x) = -6^2\\sin(6x) \\implies f\'\'(0) = 0$, $f^{(3)}(x) = -6^3\\cos(6x) \\implies f^{(3)}(0) = -6^3$, $f^{(4)}(x) = 6^4\\sin(6x) \\implies f^{(4)}(0) = 0$, $f^{(5)}(x) = 6^5\\cos(6x) \\implies f^{(5)}(0) = 6^5$. In general, $f^{(2n)}(0) = 0$ and $f^{(2n+1)}(0) = (-1)^n 6^{2n+1}$.<br>' +
      'Therefore the Maclaurin series is:' +
      '$$\\mathbf{\\sin(6x) = \\sum_{n=0}^{\\infty} \\frac{(-1)^n 6^{2n+1} x^{2n+1}}{(2n+1)!} = 6x - \\frac{6^3 x^3}{3!} + \\frac{6^5 x^5}{5!} - \\cdots}.$$' +
      '<em>Convergence (Ratio Test):</em> For $x = 0$ every term is $0$ (converges). For $x \\neq 0$, let $u_n = \\frac{(-1)^n (6x)^{2n+1}}{(2n+1)!}$:' +
      '$$\\lim_{n \\to \\infty} \\left|\\frac{u_{n+1}}{u_n}\\right| = \\lim_{n \\to \\infty} \\frac{36x^2}{(2n+3)(2n+2)} = 0 < 1.$$' +
      'Hence the series <strong>converges absolutely for all $x \\in \\mathbb{R}$</strong> (interval of convergence $(-\\infty, \\infty)$).'
  },

  // ============================================================================
  // SECTION C · VECTORS & MATRICES (Q7–Q9)
  // ============================================================================
  {
    id: 'MA15-Q7',
    numberLabel: 'Q7',
    year: '15 Batch · June 2016',
    unit: 'Vectors',
    section: 'Section C · Vectors & Matrices',
    layoutTag: 'Structured · Perpendicular 3D Line, Point on Line & Skew-Line Distance (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a) and (b) on 3D lines meeting at right angles, parametric line coordinates, and the shortest distance between skew lines.',
    subParts: [
      {
        label: '(a)',
        text: 'Answer sub-parts (i) and (ii) on 3D straight lines.'
      },
      {
        label: '(a)(i)',
        marks: '30 Marks',
        text: 'Find the equation of the line through the point $(4, 1, 1)$ that meets the line $$\\frac{x - 1}{3} = \\frac{y + 8}{-1} = \\frac{z - 4}{1}$$ at right angles.'
      },
      {
        label: '(a)(ii)',
        marks: '20 Marks',
        text: 'The point $A$ with coordinates $(0, a, b)$ lies on the line $L$ which has the equation $$\\underline{r} = \\langle 6, 19, -1 \\rangle + \\lambda \\langle 1, 4, -2 \\rangle.$$ Find the values of $a$ and $b$.'
      },
      {
        label: '(b)',
        marks: '50 Marks',
        text: 'The straight lines $L_1$ and $L_2$ have the following equations respectively: $$\\underline{r} = \\langle 2, -1, 1 \\rangle + \\lambda \\langle 0, 1, 3 \\rangle \\quad \\text{and} \\quad \\underline{r} = \\langle 1, 2, 3 \\rangle + \\mu \\langle 1, 0, 2 \\rangle.$$ Explaining using the relevant diagram, find the shortest distance between $L_1$ and $L_2$.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a)(i), write a general point on the given line as $Q(t) = (1 + 3t,\\; -8 - t,\\; 4 + t)$ and impose $\\overrightarrow{PQ} \\cdot \\langle 3, -1, 1 \\rangle = 0$ with $P(4, 1, 1)$ to find $t = -\\frac{3}{11}$, then compute $Q - P$ carefully for all three coordinates.',
      'In (a)(ii), equate the $x$-coordinate $6 + \\lambda = 0$ to find $\\lambda = -6$, then substitute into the $y$- and $z$-components.',
      'In (b), the shortest segment $PQ$ is perpendicular to both $\\underline{d}_1 = \\langle 0, 1, 3 \\rangle$ and $\\underline{d}_2 = \\langle 1, 0, 2 \\rangle$, so its direction is $\\underline{n} = \\underline{d}_1 \\times \\underline{d}_2 = \\langle 2, 3, -1 \\rangle$ and $d = \\frac{|(\\underline{a}_1 - \\underline{a}_2) \\cdot \\underline{n}|}{|\\underline{n}|}$.'
    ],
    exp:
      '<strong>(a)(i) Line through $P(4, 1, 1)$ perpendicular to and meeting the given line [30 Marks]:</strong><br>' +
      'Parametrize the given line with parameter $t \\in \\mathbb{R}$ and direction vector $\\underline{d} = \\langle 3, -1, 1 \\rangle$:' +
      '$$Q(t) = (1 + 3t,\\; -8 - t,\\; 4 + t).$$' +
      'The vector from $P(4, 1, 1)$ to $Q(t)$ is:' +
      '$$\\overrightarrow{PQ} = \\langle (1 + 3t) - 4,\\; (-8 - t) - 1,\\; (4 + t) - 1 \\rangle = \\langle 3t - 3,\\; -t - 9,\\; t + 3 \\rangle.$$' +
      'For the line $PQ$ to meet the given line at right angles, $\\overrightarrow{PQ} \\cdot \\underline{d} = 0$:' +
      '$$3(3t - 3) + (-1)(-t - 9) + 1(t + 3) = 9t - 9 + t + 9 + t + 3 = 11t + 3 = 0 \\implies t = -\\frac{3}{11}.$$' +
      'Substituting $t = -\\frac{3}{11}$ yields the foot of the perpendicular $Q\\!\\left(\\frac{2}{11},\\; -\\frac{85}{11},\\; \\frac{41}{11}\\right)$ and direction vector:' +
      '$$\\overrightarrow{PQ} = \\left\\langle -\\frac{9}{11} - 3,\\; \\frac{3}{11} - 9,\\; -\\frac{3}{11} + 3 \\right\\rangle = \\left\\langle -\\frac{42}{11},\\; -\\frac{96}{11},\\; \\frac{30}{11} \\right\\rangle = -\\frac{6}{11}\\langle 7, 16, -5 \\rangle.$$' +
      'Scaling to the integer direction vector $\\langle 7, 16, -5 \\rangle$ (check: $7(3) + 16(-1) + (-5)(1) = 21 - 16 - 5 = 0$, and at $s = -\\frac{6}{11}$ the line hits $Q$), the required line has equation:' +
      '$$\\mathbf{\\frac{x - 4}{7} = \\frac{y - 1}{16} = \\frac{z - 1}{-5}} \\qquad \\text{or} \\qquad \\mathbf{\\underline{r} = \\langle 4, 1, 1 \\rangle + s\\langle 7, 16, -5 \\rangle}.$$' +
      '<em>(Verification note: both handwritten solution sets in the companion Answers PDF slip here — one substitutes $Q$ instead of $Q - P$ for the $y, z$ components, giving a non-intersecting line, while the other flips the projection sign, giving a non-orthogonal direction.)</em><br><br>' +
      '<strong>(a)(ii) Coordinates of $A(0, a, b)$ on $L$ [20 Marks]:</strong><br>' +
      'Since $(0, a, b)$ lies on $\\underline{r} = \\langle 6 + \\lambda,\\; 19 + 4\\lambda,\\; -1 - 2\\lambda \\rangle$:<br>' +
      '• $x$-component: $6 + \\lambda = 0 \\implies \\lambda = -6$.<br>' +
      '• $y$-component: $a = 19 + 4(-6) = 19 - 24 = -5$.<br>' +
      '• $z$-component: $b = -1 - 2(-6) = -1 + 12 = 11$.<br>' +
      'Hence <strong>$a = -5$ and $b = 11$</strong>.<br><br>' +
      '<strong>(b) Shortest distance between skew lines $L_1$ and $L_2$ [50 Marks]:</strong><br>' +
      '<em>Diagram & geometric explanation:</em> Place $L_1$ (passing through $A_1(2, -1, 1)$ with direction $\\underline{d}_1 = \\langle 0, 1, 3 \\rangle$) and $L_2$ (passing through $A_2(1, 2, 3)$ with direction $\\underline{d}_2 = \\langle 1, 0, 2 \\rangle$) in two parallel planes $\\Pi_1 \\parallel \\Pi_2$ whose common normal is $\\underline{n} = \\underline{d}_1 \\times \\underline{d}_2$. The shortest segment $PQ$ joining $L_1$ to $L_2$ is perpendicular to both lines and therefore parallel to $\\underline{n}$; its length $d = |PQ|$ equals the perpendicular distance between $\\Pi_1$ and $\\Pi_2$, i.e. the magnitude of the orthogonal projection of $\\overrightarrow{A_2 A_1}$ onto the unit normal $\\hat{\\underline{n}} = \\frac{\\underline{n}}{|\\underline{n}|}$ ($d = |\\overrightarrow{A_2 A_1}|\\,|\\cos\\theta| = |\\overrightarrow{A_2 A_1} \\cdot \\hat{\\underline{n}}|$).<br>' +
      '1. Common normal vector:' +
      '$$\\underline{n} = \\underline{d}_1 \\times \\underline{d}_2 = \\begin{vmatrix} \\underline{i} & \\underline{j} & \\underline{k} \\\\ 0 & 1 & 3 \\\\ 1 & 0 & 2 \\end{vmatrix} = (2 - 0)\\underline{i} - (0 - 3)\\underline{j} + (0 - 1)\\underline{k} = \\langle 2, 3, -1 \\rangle,$$' +
      'with magnitude $|\\underline{n}| = \\sqrt{2^2 + 3^2 + (-1)^2} = \\sqrt{14}$.<br>' +
      '2. Connecting vector between known points on $L_1$ and $L_2$:' +
      '$$\\overrightarrow{A_2 A_1} = \\underline{a}_1 - \\underline{a}_2 = \\langle 2 - 1,\\; -1 - 2,\\; 1 - 3 \\rangle = \\langle 1, -3, -2 \\rangle.$$' +
      '3. Shortest distance:' +
      '$$d = \\frac{|(\\underline{a}_1 - \\underline{a}_2) \\cdot \\underline{n}|}{|\\underline{n}|} = \\frac{|1(2) + (-3)(3) + (-2)(-1)|}{\\sqrt{14}} = \\frac{|2 - 9 + 2|}{\\sqrt{14}} = \\frac{|-5|}{\\sqrt{14}} = \\mathbf{\\frac{5}{\\sqrt{14}}} = \\mathbf{\\frac{5\\sqrt{14}}{14}} \\approx 1.336.$$'
  },
  {
    id: 'MA15-Q8',
    numberLabel: 'Q8',
    year: '15 Batch · June 2016',
    unit: 'Vectors',
    section: 'Section C · Vectors & Matrices',
    layoutTag: 'Structured · Plane Equations & Line of Intersection of Two Planes (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'The plane $\\pi_1$ passes through the points $A, B, C$ with position vectors $\\langle 1, -1, 2 \\rangle$, $\\langle 6, -1, 1 \\rangle$, and $\\langle 3, -2, 2 \\rangle$ respectively.',
    subParts: [
      {
        label: '(a)',
        marks: '40 Marks',
        text: 'Find the equation of $\\pi_1$ in the form $\\underline{r} \\cdot \\underline{n} = c$ where $\\underline{n}$ is the normal to $\\pi_1$ and $c$ is a constant.'
      },
      {
        label: '(b)',
        marks: '30 Marks',
        text: 'The plane $\\pi_2$ passes through the point $A$ and has normal $\\langle 5, -2, 7 \\rangle$. Find the Cartesian equation of $\\pi_2$.'
      },
      {
        label: '(c)',
        marks: '30 Marks',
        text: 'Obtain the vector equation of the line of intersection of $\\pi_1$ and $\\pi_2$.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), compute $\\overrightarrow{AB} = \\langle 5, 0, -1 \\rangle$ and $\\overrightarrow{AC} = \\langle 2, -1, 0 \\rangle$, take their cross product $\\overrightarrow{AB} \\times \\overrightarrow{AC} = \\langle -1, -2, -5 \\rangle \\parallel \\langle 1, 2, 5 \\rangle$, and find $c = \\overrightarrow{OA} \\cdot \\underline{n}$.',
      'In (b), expand $(\\underline{r} - \\overrightarrow{OA}) \\cdot \\langle 5, -2, 7 \\rangle = 0$ with $A(1, -1, 2)$.',
      'In (c), notice that point $A(1, -1, 2)$ already lies on BOTH $\\pi_1$ and $\\pi_2$, so you only need the direction vector $\\underline{n}_1 \\times \\underline{n}_2 = \\langle 1, 2, 5 \\rangle \\times \\langle 5, -2, 7 \\rangle$!'
    ],
    exp:
      '<strong>(a) Equation of plane $\\pi_1$ in the form $\\underline{r} \\cdot \\underline{n} = c$ [40 Marks]:</strong><br>' +
      'Form two non-parallel vectors lying in $\\pi_1$:' +
      '$$\\overrightarrow{AB} = \\langle 6 - 1,\\; -1 - (-1),\\; 1 - 2 \\rangle = \\langle 5, 0, -1 \\rangle, \\qquad \\overrightarrow{AC} = \\langle 3 - 1,\\; -2 - (-1),\\; 2 - 2 \\rangle = \\langle 2, -1, 0 \\rangle.$$' +
      'A normal vector to $\\pi_1$ is their cross product:' +
      '$$\\overrightarrow{AB} \\times \\overrightarrow{AC} = \\begin{vmatrix} \\underline{i} & \\underline{j} & \\underline{k} \\\\ 5 & 0 & -1 \\\\ 2 & -1 & 0 \\end{vmatrix} = (0 - 1)\\underline{i} - (0 - (-2))\\underline{j} + (-5 - 0)\\underline{k} = \\langle -1, -2, -5 \\rangle.$$' +
      'Choosing the positive normal $\\underline{n}_1 = \\langle 1, 2, 5 \\rangle$, compute $c = \\overrightarrow{OA} \\cdot \\underline{n}_1$:' +
      '$$c = \\langle 1, -1, 2 \\rangle \\cdot \\langle 1, 2, 5 \\rangle = 1(1) + (-1)(2) + 2(5) = 9.$$' +
      '<em>Check:</em> $B(6, -1, 1) \\Rightarrow 6 - 2 + 5 = 9$ and $C(3, -2, 2) \\Rightarrow 3 - 4 + 10 = 9$.<br>' +
      'Hence the equation of $\\pi_1$ is <strong>$\\underline{r} \\cdot \\langle 1, 2, 5 \\rangle = 9$</strong> (equivalently $\\underline{r} \\cdot \\langle -1, -2, -5 \\rangle = -9$).<br><br>' +
      '<strong>(b) Cartesian equation of plane $\\pi_2$ [30 Marks]:</strong><br>' +
      'Plane $\\pi_2$ passes through $A(1, -1, 2)$ with normal $\\underline{n}_2 = \\langle 5, -2, 7 \\rangle$:' +
      '$$5(x - 1) - 2(y + 1) + 7(z - 2) = 0 \\implies 5x - 2y + 7z - 5 - 2 - 14 = 0.$$' +
      'Therefore the Cartesian equation of $\\pi_2$ is <strong>$5x - 2y + 7z = 21$</strong>.<br><br>' +
      '<strong>(c) Vector equation of the line of intersection of $\\pi_1$ and $\\pi_2$ [30 Marks]:</strong><br>' +
      'Since both $\\pi_1$ and $\\pi_2$ pass through $A(1, -1, 2)$, the point $A$ lies on their line of intersection. The direction vector of the line is orthogonal to both normals:' +
      '$$\\underline{d} = \\underline{n}_1 \\times \\underline{n}_2 = \\begin{vmatrix} \\underline{i} & \\underline{j} & \\underline{k} \\\\ 1 & 2 & 5 \\\\ 5 & -2 & 7 \\end{vmatrix} = (14 + 10)\\underline{i} - (7 - 25)\\underline{j} + (-2 - 10)\\underline{k} = \\langle 24, 18, -12 \\rangle = 6\\langle 4, 3, -2 \\rangle.$$' +
      'Using the simplified direction vector $\\langle 4, 3, -2 \\rangle$ and the common point $A(1, -1, 2)$, the vector equation of the line of intersection is:' +
      '$$\\mathbf{\\underline{r} = \\langle 1, -1, 2 \\rangle + t\\langle 4, 3, -2 \\rangle} \\qquad (t \\in \\mathbb{R}).$$' +
      '<em>(Equivalently, setting $x = 0$ corresponds to $t = -\\frac{1}{4}$, yielding $\\underline{r} = \\langle 0, -\\frac{7}{4}, \\frac{5}{2} \\rangle + s\\langle 1, \\frac{3}{4}, -\\frac{1}{2} \\rangle$. Direct check: $(1 + 4t) + 2(-1 + 3t) + 5(2 - 2t) = 9$ and $5(1 + 4t) - 2(-1 + 3t) + 7(2 - 2t) = 21$ for all $t$.)</em>'
  },
  {
    id: 'MA15-Q9',
    numberLabel: 'Q9',
    year: '15 Batch · June 2016',
    unit: 'Matrices',
    section: 'Section C · Vectors & Matrices',
    layoutTag: 'Structured · Determinant Divisibility & Augmented-Matrix Linear Systems (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(c) on determinant factorization using row/column properties, Gaussian elimination of a $3 \\times 3$ linear system, and parameter conditions for infinitely many solutions.',
    subParts: [
      {
        label: '(a)',
        marks: '40 Marks',
        text: 'Using properties of determinants show that $$\\begin{vmatrix} a^2 + x & ab & ca \\\\ ab & b^2 + x & bc \\\\ ac & bc & c^2 + x \\end{vmatrix}$$ is divisible by $x^2$.'
      },
      {
        label: '(b)',
        marks: '30 Marks',
        text: 'Using augmented matrix or otherwise solve the following system of equations: $$\\begin{aligned} x + y + z &= 2 \\\\ 2x - 2y - z &= 2 \\\\ 3x + y - 2z &= -2 \\end{aligned}$$'
      },
      {
        label: '(c)',
        marks: '30 Marks',
        text: 'Determine the values of $\\lambda$ and $\\mu$ for which the following equations have infinite number of solutions: $$\\begin{aligned} x + y + z &= 6 \\\\ x + 2y + 3z &= 10 \\\\ x + 2y + \\lambda z &= \\mu \\end{aligned}$$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), for $abc \\neq 0$, multiply rows $1, 2, 3$ by $a, b, c$ (dividing outside by $abc$), factor $a, b, c$ out of columns $1, 2, 3$, replace $R_1$ with $R_1 + R_2 + R_3$, then subtract $C_1$ from $C_2$ and $C_3$ to reach $x^2(x + a^2 + b^2 + c^2)$ (and check $abc = 0$ directly).',
      'In (b), reduce the augmented matrix using $R_2 \\leftarrow R_2 - 2R_1$, $R_3 \\leftarrow R_3 - 3R_1$, and $R_3 \\leftarrow 2R_3 - R_2$ to obtain $-7z = -14$, then back-substitute.',
      'In (c), row-reduce the augmented matrix to upper triangular form; the bottom row becomes $[0,\\; 0,\\; \\lambda - 3 \\mid \\mu - 10]$, so infinitely many solutions require both entries to vanish.'
    ],
    exp:
      '<strong>(a) Determinant divisibility by $x^2$ [40 Marks]:</strong><br>' +
      'Let $\\Delta = \\begin{vmatrix} a^2 + x & ab & ca \\\\ ab & b^2 + x & bc \\\\ ac & bc & c^2 + x \\end{vmatrix}$.<br>' +
      '• <em>Case 1 ($abc \\neq 0$):</em> Multiply $R_1, R_2, R_3$ by $a, b, c$ respectively (compensating by $\\frac{1}{abc}$ outside), then factor $a, b, c$ out of $C_1, C_2, C_3$:' +
      '$$\\Delta = \\frac{1}{abc}\\begin{vmatrix} a(a^2 + x) & a^2 b & a^2 c \\\\ a b^2 & b(b^2 + x) & b^2 c \\\\ a c^2 & b c^2 & c(c^2 + x) \\end{vmatrix} = \\frac{abc}{abc}\\begin{vmatrix} a^2 + x & a^2 & a^2 \\\\ b^2 & b^2 + x & b^2 \\\\ c^2 & c^2 & c^2 + x \\end{vmatrix}.$$' +
      'Apply $R_1 \\leftarrow R_1 + R_2 + R_3$, factor out $(a^2 + b^2 + c^2 + x)$ from $R_1$, then apply $C_2 \\leftarrow C_2 - C_1$ and $C_3 \\leftarrow C_3 - C_1$:' +
      '$$\\begin{aligned} \\Delta &= \\begin{vmatrix} a^2 + b^2 + c^2 + x & a^2 + b^2 + c^2 + x & a^2 + b^2 + c^2 + x \\\\ b^2 & b^2 + x & b^2 \\\\ c^2 & c^2 & c^2 + x \\end{vmatrix} \\\\ &= (a^2 + b^2 + c^2 + x)\\begin{vmatrix} 1 & 1 & 1 \\\\ b^2 & b^2 + x & b^2 \\\\ c^2 & c^2 & c^2 + x \\end{vmatrix} \\\\ &= (a^2 + b^2 + c^2 + x)\\begin{vmatrix} 1 & 0 & 0 \\\\ b^2 & x & 0 \\\\ c^2 & 0 & x \\end{vmatrix} = \\mathbf{x^2(a^2 + b^2 + c^2 + x)}. \\end{aligned}$$' +
      '• <em>Case 2 ($abc = 0$):</em> If $a = 0$, expanding along $R_1 = (x, 0, 0)$ gives $\\Delta = x\\bigl((b^2 + x)(c^2 + x) - b^2 c^2\\bigr) = x\\bigl(x^2 + (b^2 + c^2)x\\bigr) = x^2(b^2 + c^2 + x)$; the same formula holds by symmetry if $b = 0$ or $c = 0$.<br>' +
      'In all cases $\\Delta = x^2(a^2 + b^2 + c^2 + x)$, so the determinant is <strong>divisible by $x^2$</strong>.<br><br>' +
      '<strong>(b) Solving the linear system by augmented matrix [30 Marks]:</strong><br>' +
      'Reduce the augmented matrix to row-echelon form:' +
      '$$\\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 2 \\\\ 2 & -2 & -1 & 2 \\\\ 3 & 1 & -2 & -2 \\end{array}\\right) \\xrightarrow{\\substack{R_2 \\leftarrow R_2 - 2R_1 \\\\ R_3 \\leftarrow R_3 - 3R_1}} \\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 2 \\\\ 0 & -4 & -3 & -2 \\\\ 0 & -2 & -5 & -8 \\end{array}\\right) \\xrightarrow{R_3 \\leftarrow 2R_3 - R_2} \\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 2 \\\\ 0 & -4 & -3 & -2 \\\\ 0 & 0 & -7 & -14 \\end{array}\\right).$$' +
      'Back-substituting from the triangular system:<br>' +
      '• Row 3: $-7z = -14 \\implies z = 2$.<br>' +
      '• Row 2: $-4y - 3(2) = -2 \\implies -4y = 4 \\implies y = -1$.<br>' +
      '• Row 1: $x + (-1) + 2 = 2 \\implies x = 1$.<br>' +
      '<em>Check:</em> $1 - 1 + 2 = 2$, $2(1) - 2(-1) - 2 = 2$, $3(1) + (-1) - 2(2) = -2$.<br>' +
      'Hence the unique solution is <strong>$x = 1,\\; y = -1,\\; z = 2$</strong>.<br><br>' +
      '<strong>(c) Conditions on $\\lambda$ and $\\mu$ for infinitely many solutions [30 Marks]:</strong><br>' +
      'Form the augmented matrix $[A \\mid \\mathbf{b}]$ and row-reduce:' +
      '$$\\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 1 & 2 & 3 & 10 \\\\ 1 & 2 & \\lambda & \\mu \\end{array}\\right) \\xrightarrow{\\substack{R_2 \\leftarrow R_2 - R_1 \\\\ R_3 \\leftarrow R_3 - R_1}} \\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 0 & 1 & 2 & 4 \\\\ 0 & 1 & \\lambda - 1 & \\mu - 6 \\end{array}\\right) \\xrightarrow{R_3 \\leftarrow R_3 - R_2} \\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 0 & 1 & 2 & 4 \\\\ 0 & 0 & \\lambda - 3 & \\mu - 10 \\end{array}\\right).$$' +
      'For the system to have infinitely many solutions, it must be consistent with fewer pivots than unknowns, i.e. $\\operatorname{rank}(A) = \\operatorname{rank}([A \\mid \\mathbf{b}]) = 2 < 3$. This requires the entire third row to be zero:' +
      '$$\\lambda - 3 = 0 \\quad \\text{and} \\quad \\mu - 10 = 0 \\implies \\mathbf{\\lambda = 3,\\; \\mu = 10}.$$' +
      '<em>(When $\\lambda = 3$ and $\\mu = 10$, letting $z = t \\in \\mathbb{R}$ gives the infinite family $x = 2 + t,\\; y = 4 - 2t,\\; z = t$.)</em>'
  }
];
