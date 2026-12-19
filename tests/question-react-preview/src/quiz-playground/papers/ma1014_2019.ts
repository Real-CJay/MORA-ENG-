import type { PlaygroundQuestion } from '../types';

export const MA1014_2019_QUESTIONS: PlaygroundQuestion[] = [
  // ============================================================================
  // SECTION A · LOGIC AND SET THEORY (Q1–Q3 · 100 MARKS EACH)
  // ============================================================================
  {
    id: 'MA18-Q1',
    numberLabel: 'Q1',
    year: '18 Batch · June 2019',
    unit: 'Logic & Set Theory',
    section: 'Section A · Logic & Set Theory',
    layoutTag: 'Structured · Propositional Deduction, Predicate Quantifiers & Validity (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(d) on propositional rules of inference, predicate quantification, logical validity, and formal deduction.',
    subParts: [
      {
        label: '(a)',
        marks: '30 Marks',
        text: 'Show that $p$ is a valid conclusion from the premises $(\\sim p \\vee q) \\Rightarrow r$, $r \\Rightarrow (s \\vee t)$, $\\sim s \\wedge \\sim u$ and $\\sim u \\Rightarrow \\sim t$.'
      },
      {
        label: '(b)',
        marks: '20 Marks',
        text: 'Suppose $P(a, b)$ is the predicate "$a$ understands $b$" the universe of discourse for $a$ is the set of intake 18 students follow logic and set theory section and the universe of discourse for $b$ is the set of examples in the section lecture notes. Write down the following using predicate form.'
      },
      {
        label: '(b)(i)',
        text: 'There is at least one student in this class who understands every example in the lecture notes.'
      },
      {
        label: '(b)(ii)',
        text: 'For every example in the lecture notes there is a student in the class who understands that example.'
      },
      {
        label: '(b)(iii)',
        text: 'Every student in this class understands at least one example in the notes.'
      },
      {
        label: '(b)(iv)',
        text: 'There is an example in the notes that every student in this class understands.'
      },
      {
        label: '(c)',
        marks: '20 Marks',
        text: 'Check the validity of the following statement (you have to give reasons for your answer).<br>"If today is Sunday then yesterday was Saturday. Yesterday was Saturday. Therefore Today is Sunday".'
      },
      {
        label: '(d)',
        marks: '30 Marks',
        text: 'Taking universe of discourse as set of all animals, find a deduction from the premises to the conclusion in the following inference:<br>"Every snake is poisonous. Every poisonous snake is dangerous. $X$ is a snake. Therefore $X$ is dangerous".'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), start from $\\sim s \\wedge \\sim u$ by Simplification, derive $\\sim t$ via Modus Ponens, form $\\sim(s \\vee t)$ via De Morgan\'s law, and chain Modus Tollens twice to reach $p$.',
      'In (b), pay close attention to quantifier order: "there is a student ... every example" is $\\exists a\\,\\forall b\\,P(a, b)$, whereas "for every example ... a student" is $\\forall b\\,\\exists a\\,P(a, b)$.',
      'In (c), symbolize the form as $P \\Rightarrow Q,\\; Q \\vdash P$ — that is affirming the consequent (invalid formally). In (d), apply Universal Instantiation to $X$ and Modus Ponens twice.'
    ],
    exp:
      '<strong>(a) Formal deduction of $p$ [30 Marks]:</strong><br>' +
      'Given premises: (1) $(\\sim p \\vee q) \\Rightarrow r$, (2) $r \\Rightarrow (s \\vee t)$, (3) $\\sim s \\wedge \\sim u$, (4) $\\sim u \\Rightarrow \\sim t$.<br>' +
      '1. $\\sim s$ — Simplification from (3)<br>' +
      '2. $\\sim u$ — Simplification from (3)<br>' +
      '3. $\\sim t$ — Modus Ponens from Step 2 and (4)<br>' +
      '4. $\\sim s \\wedge \\sim t$ — Conjunction from Step 1 and Step 3<br>' +
      '5. $\\sim(s \\vee t)$ — De Morgan\'s law from Step 4<br>' +
      '6. $\\sim r$ — Modus Tollens from (2) and Step 5<br>' +
      '7. $\\sim(\\sim p \\vee q)$ — Modus Tollens from (1) and Step 6<br>' +
      '8. $\\sim(\\sim p) \\wedge \\sim q$ — De Morgan\'s law from Step 7<br>' +
      '9. $\\sim(\\sim p)$ — Simplification from Step 8<br>' +
      '10. <strong>$p$</strong> — Double Negation from Step 9.<br>' +
      'Hence <strong>$p$ is a valid conclusion</strong>.<br><br>' +
      '<strong>(b) Predicate-logic translations [20 Marks]:</strong><br>' +
      '• <strong>(i)</strong> <strong>$\\exists a\\,\\forall b\\,P(a, b)$</strong> (one fixed student understands all examples).<br>' +
      '• <strong>(ii)</strong> <strong>$\\forall b\\,\\exists a\\,P(a, b)$</strong> (each example is understood by some student, possibly different per example).<br>' +
      '• <strong>(iii)</strong> <strong>$\\forall a\\,\\exists b\\,P(a, b)$</strong> (each student understands at least one example).<br>' +
      '• <strong>(iv)</strong> <strong>$\\exists b\\,\\forall a\\,P(a, b)$</strong> (one fixed example is understood by all students).<br><br>' +
      '<strong>(c) Validity check [20 Marks]:</strong><br>' +
      'Let $P$: "Today is Sunday" and $Q$: "Yesterday was Saturday". The argument has the formal structure: $$P \\Rightarrow Q, \\quad Q \\quad \\therefore\\; P.$$ ' +
      'This argument form is <strong>invalid</strong> (it commits the <strong>fallacy of affirming the consequent</strong>).<br>' +
      '<em>Proof via counterexample assignment:</em> Assign truth values $P = \\text{F}$ and $Q = \\text{T}$. Then $P \\Rightarrow Q$ evaluates to $\\text{F} \\Rightarrow \\text{T} \\equiv \\text{T}$ and $Q$ is $\\text{T}$, so both premises are true while the conclusion $P$ is false. ' +
      '(<em>Note:</em> Although in everyday calendar semantics $P$ and $Q$ happen to be biconditionally equivalent, formal validity depends solely on the stated logical form $P \\Rightarrow Q, Q \\vdash P$, which is not a tautology.)<br><br>' +
      '<strong>(d) Predicate-logic deduction [30 Marks]:</strong><br>' +
      'Universe of discourse: all animals. Define predicates $S(x)$: "$x$ is a snake", $P(x)$: "$x$ is poisonous", $D(x)$: "$x$ is dangerous".<br>' +
      'Premises:<br>' +
      '(1) $\\forall x\\,(S(x) \\Rightarrow P(x))$<br>' +
      '(2) $\\forall x\\,((S(x) \\wedge P(x)) \\Rightarrow D(x))$<br>' +
      '(3) $S(X)$<br>' +
      'Deduction:<br>' +
      '4. $S(X) \\Rightarrow P(X)$ — Universal Instantiation from (1) with $x = X$<br>' +
      '5. $P(X)$ — Modus Ponens from (3) and Step 4<br>' +
      '6. $S(X) \\wedge P(X)$ — Conjunction from (3) and Step 5<br>' +
      '7. $(S(X) \\wedge P(X)) \\Rightarrow D(X)$ — Universal Instantiation from (2) with $x = X$<br>' +
      '8. <strong>$D(X)$</strong> — Modus Ponens from Step 6 and Step 7.<br>' +
      'Thus "$X$ is dangerous" is validly deduced.'
  },
  {
    id: 'MA18-Q2',
    numberLabel: 'Q2',
    year: '18 Batch · June 2019',
    unit: 'Logic & Set Theory',
    section: 'Section A · Logic & Set Theory',
    layoutTag: 'Structured · Pigeonhole Principle, Strong Induction, Parity & Set Identities (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(d) on the pigeonhole principle, the second principle of mathematical induction, proof/disproof, and set identities.',
    subParts: [
      {
        label: '(a)',
        marks: '25 Marks',
        text: 'Using pigeonhole principal show that among any $n + 1$ positive integers one can find two numbers so that their difference is divisible by $n$.'
      },
      {
        label: '(b)',
        marks: '25 Marks',
        text: 'Let $p_0 = 1$, $p_1 = \\cos\\theta$ (for some fixed constant $\\theta$) and $p_{n+1} = 2p_1 p_n - p_{n-1}$ for $n \\ge 1$. Use Second Principle of Mathematical Induction to prove that $p_n = \\cos(n\\theta)$ for $n \\ge 0$.'
      },
      {
        label: '(c)',
        marks: '25 Marks',
        text: 'Prove or disprove: There is an integer $n$ such that $n^4 + n^3 + n^2 + n$ is odd.'
      },
      {
        label: '(d)',
        marks: '25 Marks',
        text: 'Let $A, B,$ and $C$ be sets. Prove that $(A - B) \\cup (A - C) = A - (B \\cap C)$.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), divide each of the $n + 1$ integers by $n$: there are only $n$ possible remainders $\\{0, 1, \\dots, n - 1\\}$, so two integers share the same remainder.',
      'In (b), verify two base cases $n = 0$ and $n = 1$, assume $p_m = \\cos(m\\theta)$ for all $0 \\le m \\le k$, and use $2\\cos\\theta\\cos(k\\theta) = \\cos((k+1)\\theta) + \\cos((k-1)\\theta)$.',
      'In (c), factor $n^4 + n^3 + n^2 + n = n(n + 1)(n^2 + 1)$ — one of two consecutive integers is always even. In (d), chase an arbitrary element $x$ using De Morgan\'s law.'
    ],
    exp:
      '<strong>(a) Pigeonhole Principle proof [25 Marks]:</strong><br>' +
      'Let $a_1, a_2, \\dots, a_{n+1}$ be any $n + 1$ positive integers (for $n \\in \\mathbb{Z}_+$). By the Division Algorithm, when each $a_i$ is divided by $n$, its remainder $r_i$ lies in the set $\\{0, 1, 2, \\dots, n - 1\\}$, which contains exactly $n$ elements.<br>' +
      'Treat the $n + 1$ integers as <em>pigeons</em> and the $n$ possible remainders as <em>pigeonholes</em>. By the <strong>Pigeonhole Principle</strong>, at least two distinct integers $a_i$ and $a_j$ ($i \\neq j$) must map to the same remainder $r$:<br>' +
      '$$a_i = q_i n + r, \\qquad a_j = q_j n + r \\qquad (q_i, q_j \\in \\mathbb{Z}).$$' +
      'Subtracting gives $a_i - a_j = (q_i - q_j)n$, which is an integer multiple of $n$. Hence <strong>their difference $a_i - a_j$ is divisible by $n$</strong>.<br><br>' +
      '<strong>(b) Strong Induction for $p_n = \\cos(n\\theta)$ [25 Marks]:</strong><br>' +
      'Let $P(n)$ be the proposition $p_n = \\cos(n\\theta)$ for integer $n \\ge 0$.<br>' +
      '• <em>Base cases:</em> For $n = 0$, $p_0 = 1 = \\cos(0\\cdot\\theta)$, so $P(0)$ is true. For $n = 1$, $p_1 = \\cos\\theta = \\cos(1\\cdot\\theta)$, so $P(1)$ is true.<br>' +
      '• <em>Strong inductive hypothesis:</em> Let $k \\ge 1$ be an integer and assume $P(m)$ holds for every integer $0 \\le m \\le k$. In particular, $p_k = \\cos(k\\theta)$ and $p_{k-1} = \\cos((k - 1)\\theta)$.<br>' +
      '• <em>Inductive step:</em> Using the recurrence and the trigonometric identity $2\\cos A\\cos B = \\cos(A + B) + \\cos(A - B)$: ' +
      '$$\\begin{aligned} p_{k+1} &= 2p_1 p_k - p_{k-1} = 2\\cos\\theta\\cos(k\\theta) - \\cos((k - 1)\\theta) \\\\ &= \\bigl[\\cos((k + 1)\\theta) + \\cos((k - 1)\\theta)\\bigr] - \\cos((k - 1)\\theta) = \\cos((k + 1)\\theta). \\end{aligned}$$' +
      'Thus $P(k + 1)$ holds. By the Second Principle of Mathematical Induction, <strong>$p_n = \\cos(n\\theta)$ for all $n \\ge 0$</strong>.<br><br>' +
      '<strong>(c) Disproof of odd value of $n^4 + n^3 + n^2 + n$ [25 Marks]:</strong><br>' +
      'The statement is <strong>FALSE (disproved)</strong>.<br>' +
      'Factor the polynomial over $\\mathbb{Z}$: ' +
      '$$n^4 + n^3 + n^2 + n = n^3(n + 1) + n(n + 1) = n(n + 1)(n^2 + 1).$$' +
      'For every integer $n \\in \\mathbb{Z}$, $n$ and $n + 1$ are consecutive integers, so one of them is even and thus $2 \\mid n(n + 1)$. Consequently $2 \\mid n(n + 1)(n^2 + 1)$, meaning $n^4 + n^3 + n^2 + n$ is <strong>always even</strong> for all $n \\in \\mathbb{Z}$.<br>' +
      '(<em>Alternative parity check:</em> If $n$ is even, all four terms are even so their sum is even; if $n$ is odd, all four terms are odd and the sum of four odd integers is even.) Therefore <strong>no integer $n$ makes $n^4 + n^3 + n^2 + n$ odd</strong>.<br><br>' +
      '<strong>(d) Proof of $(A - B) \\cup (A - C) = A - (B \\cap C)$ [25 Marks]:</strong><br>' +
      'For any element $x$: ' +
      '$$\\begin{aligned} x \\in (A - B) \\cup (A - C) &\\iff (x \\in A - B) \\vee (x \\in A - C) \\\\ &\\iff (x \\in A \\wedge x \\notin B) \\vee (x \\in A \\wedge x \\notin C) \\\\ &\\iff x \\in A \\wedge (x \\notin B \\vee x \\notin C) && \\text{(Distributive law)} \\\\ &\\iff x \\in A \\wedge \\sim(x \\in B \\wedge x \\in C) && \\text{(De Morgan\'s law)} \\\\ &\\iff x \\in A \\wedge x \\notin (B \\cap C) \\\\ &\\iff x \\in A - (B \\cap C). \\end{aligned}$$' +
      'Since both sets contain exactly the same elements, <strong>$(A - B) \\cup (A - C) = A - (B \\cap C)$</strong>.'
  },
  {
    id: 'MA18-Q3',
    numberLabel: 'Q3',
    year: '18 Batch · June 2019',
    unit: 'Logic & Set Theory',
    section: 'Section A · Logic & Set Theory',
    layoutTag: 'Structured · Equivalence Relations, Boolean Algebra & Karnaugh Map (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(e) on equivalence relations, Boolean algebra axioms and De Morgan\'s laws, algebraic simplification, and Karnaugh map minimization.',
    subParts: [
      {
        label: '(a)',
        marks: '20 Marks',
        text: 'Let $A = \\mathbb{N} \\times \\mathbb{N}$. Define the binary relation $R$ on $A$ as follows: $${}_{(a,b)}R_{(c,d)} \\Leftrightarrow a + d = b + c.$$'
      },
      {
        label: '(a)(i)',
        text: 'Show that $R$ is an equivalence relation.'
      },
      {
        label: '(a)(ii)',
        text: 'List five elements in $[(1, 1)]$.'
      },
      {
        label: '(b)',
        marks: '10 Marks',
        text: 'State axioms of Boolean algebra with usual notations.'
      },
      {
        label: '(c)',
        marks: '20 Marks',
        text: 'State and prove De-Morgan\'s laws of Boolean algebra by stating relevant Boolean axioms and theorems.'
      },
      {
        label: '(d)',
        marks: '30 Marks',
        text: 'Simplify to the smallest form the following Boolean expressions by stating relevant Boolean axioms and theorems.'
      },
      {
        label: '(d)(i)',
        text: '$(x * y)\' * (x\' + y) * (y\' + y)$'
      },
      {
        label: '(d)(ii)',
        text: '$(x + y) * (x * z + x * z\') + x * y + y$'
      },
      {
        label: '(d)(iii)',
        text: '$x\' * (x + y) + (y + x * x) * (x + y\')$'
      },
      {
        label: '(e)',
        marks: '20 Marks',
        text: 'Use a Karnaugh map to minimize the following sum of product expression: $$B\'C\'D\' + A\'BC\'D\' + ABC\'D\' + A\'B\'CD + AB\'CD + A\'B\'CD\' + A\'BCD\' + ABCD\'$$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), verify reflexive ($a+b=b+a$), symmetric, and transitive (add $a+d=b+c$ and $c+f=d+e$, then cancel $c+d$). Notice $(a,b) \\in [(1,1)] \\iff a = b$.',
      'In (c), prove $(x + y)\' = x\' * y\'$ by verifying $(x + y) + (x\' * y\') = 1$ and $(x + y) * (x\' * y\') = 0$, then invoke uniqueness of complements (and duality for $(x * y)\'$).',
      'In (e), expand $B\'C\'D\' = A\'B\'C\'D\' + AB\'C\'D\'$ first to get 9 minterms $\\Sigma m(0, 2, 3, 4, 6, 8, 11, 12, 14)$, then form three 4-cell quads and one wrap-around pair.'
    ],
    exp:
      '<strong>(a)(i) $R$ is an equivalence relation [20 Marks total for (a)]:</strong><br>' +
      '1. <em>Reflexive:</em> For all $(a, b) \\in \\mathbb{N} \\times \\mathbb{N}$, $a + b = b + a$ (commutativity in $\\mathbb{N}$), so ${}_{(a,b)}R_{(a,b)}$.<br>' +
      '2. <em>Symmetric:</em> If ${}_{(a,b)}R_{(c,d)}$, then $a + d = b + c \\implies c + b = d + a$, so ${}_{(c,d)}R_{(a,b)}$.<br>' +
      '3. <em>Transitive:</em> If ${}_{(a,b)}R_{(c,d)}$ and ${}_{(c,d)}R_{(e,f)}$, then $a + d = b + c$ and $c + f = d + e$. Adding both gives $(a + f) + (c + d) = (b + e) + (c + d)$. By cancellation, $a + f = b + e$, so ${}_{(a,b)}R_{(e,f)}$.<br>' +
      'Hence <strong>$R$ is an equivalence relation</strong>.<br>' +
      '<strong>(a)(ii) Five elements in $[(1, 1)]$:</strong><br>' +
      '$(a, b) \\in [(1, 1)] \\iff a + 1 = b + 1 \\iff a = b$. Five elements are <strong>$(1, 1),\\; (2, 2),\\; (3, 3),\\; (4, 4),\\; (5, 5)$</strong>.<br><br>' +
      '<strong>(b) Axioms of Boolean algebra [10 Marks]:</strong><br>' +
      'A Boolean algebra $(B, +, *, \', 0, 1)$ consists of a set $B$ with distinct elements $0, 1 \\in B$, binary operations $+$ and $*$, and unary complement $\'$, satisfying for all $a, b, c \\in B$:<br>' +
      '1. <em>Closure:</em> $a + b \\in B$, $a * b \\in B$, and $a\' \\in B$.<br>' +
      '2. <em>Commutative laws:</em> $a + b = b + a$ and $a * b = b * a$.<br>' +
      '3. <em>Associative laws:</em> $(a + b) + c = a + (b + c)$ and $(a * b) * c = a * (b * c)$.<br>' +
      '4. <em>Distributive laws:</em> $a * (b + c) = (a * b) + (a * c)$ and $a + (b * c) = (a + b) * (a + c)$.<br>' +
      '5. <em>Identity laws:</em> $a + 0 = a$ and $a * 1 = a$.<br>' +
      '6. <em>Complement laws:</em> $a + a\' = 1$ and $a * a\' = 0$.<br><br>' +
      '<strong>(c) De Morgan\'s laws [20 Marks]:</strong><br>' +
      '<em>Statement:</em> For all $x, y \\in B$: (1) <strong>$(x + y)\' = x\' * y\'$</strong> and (2) <strong>$(x * y)\' = x\' + y\'$</strong>.<br>' +
      '<em>Proof of (1):</em> By the uniqueness of complements theorem (if $u + v = 1$ and $u * v = 0$, then $v = u\'$), check both conditions for $u = x + y$ and $v = x\' * y\'$: ' +
      '$$\\begin{aligned} (x + y) + (x\' * y\') &= ((x + y) + x\') * ((x + y) + y\') && \\text{(Distributive)} \\\\ &= ((x + x\') + y) * (x + (y + y\')) && \\text{(Comm., Assoc.)} \\\\ &= (1 + y) * (x + 1) = 1 * 1 = 1 && \\text{(Complement, Boundedness, Identity)} \\end{aligned}$$ ' +
      '$$\\begin{aligned} (x + y) * (x\' * y\') &= (x * (x\' * y\')) + (y * (x\' * y\')) && \\text{(Distributive)} \\\\ &= ((x * x\') * y\') + ((y * y\') * x\') && \\text{(Assoc., Comm.)} \\\\ &= (0 * y\') + (0 * x\') = 0 + 0 = 0 && \\text{(Complement, Boundedness, Identity)} \\end{aligned}$$ ' +
      'Hence $(x + y)\' = x\' * y\'$.<br>' +
      '<em>Proof of (2):</em> By the Principle of Duality (interchanging $+$ with $*$ and $0$ with $1$), $(x * y)\' = x\' + y\'$ immediately follows (or symmetrically by checking $(x * y) + (x\' + y\') = 1$ and $(x * y) * (x\' + y\') = 0$).<br><br>' +
      '<strong>(d) Simplification of Boolean expressions [30 Marks]:</strong><br>' +
      '• <strong>(i)</strong> ' +
      '$$\\begin{aligned} (x * y)\' * (x\' + y) * (y\' + y) &= (x * y)\' * (x\' + y) * 1 && \\text{(Complement: } y\' + y = 1\\text{)} \\\\ &= (x\' + y\') * (x\' + y) && \\text{(Identity, De Morgan\'s law)} \\\\ &= x\' + (y\' * y) && \\text{(Distributive law)} \\\\ &= x\' + 0 = \\mathbf{x\'} && \\text{(Complement, Identity)}. \\end{aligned}$$' +
      '• <strong>(ii)</strong> ' +
      '$$\\begin{aligned} (x + y) * (x * z + x * z\') + x * y + y &= (x + y) * (x * (z + z\')) + y && \\text{(Distributive, Absorption: } x*y + y = y\\text{)} \\\\ &= (x + y) * (x * 1) + y && \\text{(Complement)} \\\\ &= (x + y) * x + y = \\mathbf{x + y} && \\text{(Identity, Absorption: } (x+y)*x = x\\text{)}. \\end{aligned}$$' +
      '• <strong>(iii)</strong> ' +
      '$$\\begin{aligned} x\' * (x + y) + (y + x * x) * (x + y\') &= (x\' * x + x\' * y) + (x + y) * (x + y\') && \\text{(Distributive, Idempotent, Comm.)} \\\\ &= (0 + x\' * y) + (x + y * y\') && \\text{(Complement, Distributive)} \\\\ &= x\' * y + x && \\text{(Identity, Complement)} \\\\ &= (x + x\') * (x + y) = 1 * (x + y) = \\mathbf{x + y} && \\text{(Distributive, Complement, Identity)}. \\end{aligned}$$<br>' +
      '<strong>(e) Karnaugh map minimization [20 Marks]:</strong><br>' +
      'Expand $B\'C\'D\' = A\'B\'C\'D\' + AB\'C\'D\'$ ($m_0, m_8$). The complete minterm list is $F = \\Sigma m(0, 2, 3, 4, 6, 8, 11, 12, 14)$.<br>' +
      '4-variable K-map (rows $AB$, columns $CD$ in Gray code): ' +
      '$$\\begin{array}{c|cccc} AB \\backslash CD & 00\\,(C\'D\') & 01\\,(C\'D) & 11\\,(CD) & 10\\,(CD\') \\\\ \\hline 00\\,(A\'B\') & 1 & 0 & 1 & 1 \\\\ 01\\,(A\'B) & 1 & 0 & 0 & 1 \\\\ 11\\,(AB) & 1 & 0 & 0 & 1 \\\\ 10\\,(AB\') & 1 & 0 & 1 & 0 \\end{array}$$' +
      'Prime implicant groupings covering all nine 1s:<br>' +
      '1. Quad $\\{m_0, m_4, m_8, m_{12}\\}$ (column $CD = 00$): $C\'D\'$ (essential, uniquely covers $m_8$).<br>' +
      '2. Quad $\\{m_4, m_6, m_{12}, m_{14}\\}$ ($B = 1, D = 0$): $BD\'$ (essential, uniquely covers $m_{14}$).<br>' +
      '3. Quad $\\{m_0, m_2, m_4, m_6\\}$ ($A = 0, D = 0$): $A\'D\'$ (covers $m_2$ with only 2 literals).<br>' +
      '4. Wrap-around pair $\\{m_3, m_{11}\\}$ ($B = 0, CD = 11$): $B\'CD$ (essential, uniquely covers $m_{11}$).<br>' +
      'Unique minimized SOP expression: <strong>$F = C\'D\' + A\'D\' + BD\' + B\'CD$</strong>.'
  },

  // ============================================================================
  // SECTION B · REAL ANALYSIS (Q4–Q6 · 100 MARKS EACH)
  // ============================================================================
  {
    id: 'MA18-Q4',
    numberLabel: 'Q4',
    year: '18 Batch · June 2019',
    unit: 'Real Analysis',
    section: 'Section B · Real Analysis',
    layoutTag: 'Structured · Suprema/Infima, Injectivity & Product Limit Proof (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(c) on suprema and infima of subsets, characterizing one-to-one functions via set intersections, and the $\\varepsilon$–$\\delta$ proof of the product rule for limits.',
    subParts: [
      {
        label: '(a)',
        text: 'Let $A$ and $B$ be two non-empty bounded subsets of $\\mathbb{R}$ with the property $A \\subseteq B$. Prove the followings,'
      },
      {
        label: '(a)(i)',
        marks: '10 Marks',
        text: '$\\sup A \\le \\sup B$'
      },
      {
        label: '(a)(ii)',
        marks: '10 Marks',
        text: '$\\inf B \\le \\inf A$'
      },
      {
        label: '(b)',
        marks: '30 Marks',
        text: 'Let $f : \\mathbb{R} \\to \\mathbb{R}$ be a function. Prove that $f$ is one to one if and only if $$f(A \\cap B) = f(A) \\cap f(B) \\qquad \\forall A, B \\subseteq \\mathbb{R}$$'
      },
      {
        label: '(c)',
        marks: '50 Marks',
        text: 'Let $f$ and $g$ be real valued functions defined on $\\mathbb{R}$.<br>Suppose $\\displaystyle \\lim_{x \\to a} f(x) = L$ and $\\displaystyle \\lim_{x \\to a} g(x) = M$ with $a, L, M \\in \\mathbb{R}$.<br>Prove $\\displaystyle \\lim_{x \\to a} f(x)g(x) = LM$.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), use that $\\sup B$ is an upper bound for $B$ (hence also for $A \\subseteq B$), while $\\sup A$ is the least upper bound of $A$; argue symmetrically for $\\inf$.',
      'In (b), $f(A \\cap B) \\subseteq f(A) \\cap f(B)$ always holds. For the converse ($\\Leftarrow$), test singletons $A = \\{x_1\\}$ and $B = \\{x_2\\}$ assuming $f(x_1) = f(x_2)$.',
      'In (c), write $|f(x)g(x) - LM| \\le |f(x)|\\,|g(x) - M| + |M|\\,|f(x) - L|$; first bound $|f(x)| < |L| + 1$ on $0 < |x - a| < \\delta_0$, then bound each term below $\\varepsilon/2$.'
    ],
    exp:
      '<strong>(a) Suprema and infima of subsets [10 + 10 Marks]:</strong><br>' +
      'Since $A$ and $B$ are non-empty bounded subsets of $\\mathbb{R}$, $\\sup A, \\sup B, \\inf A, \\inf B \\in \\mathbb{R}$ exist by the Completeness Axiom.<br>' +
      '• <strong>(i) Proof that $\\sup A \\le \\sup B$:</strong> Let $x \\in A$ be arbitrary. Because $A \\subseteq B$, we have $x \\in B$, and by definition of supremum $x \\le \\sup B$. Thus $\\sup B$ is an upper bound of $A$. Since $\\sup A$ is the <em>least</em> upper bound of $A$, <strong>$\\sup A \\le \\sup B$</strong>.<br>' +
      '• <strong>(ii) Proof that $\\inf B \\le \\inf A$:</strong> For every $x \\in A$, $x \\in B$ implies $\\inf B \\le x$. Thus $\\inf B$ is a lower bound of $A$. Since $\\inf A$ is the <em>greatest</em> lower bound of $A$, <strong>$\\inf B \\le \\inf A$</strong>.<br><br>' +
      '<strong>(b) Characterization of injectivity [30 Marks]:</strong><br>' +
      'First note that for any function $f$ and any $A, B \\subseteq \\mathbb{R}$, $f(A \\cap B) \\subseteq f(A) \\cap f(B)$ always holds: if $y \\in f(A \\cap B)$, then $y = f(x)$ for some $x \\in A \\cap B$, so $y \\in f(A)$ and $y \\in f(B)$.<br>' +
      '• <strong>($\\Rightarrow$) Assume $f$ is one-to-one:</strong> Let $A, B \\subseteq \\mathbb{R}$ and take any $y \\in f(A) \\cap f(B)$. Then $\\exists x_1 \\in A$ and $\\exists x_2 \\in B$ with $f(x_1) = y = f(x_2)$. Because $f$ is one-to-one, $x_1 = x_2$, so $x_1 \\in A \\cap B$ and hence $y = f(x_1) \\in f(A \\cap B)$. Thus $f(A) \\cap f(B) \\subseteq f(A \\cap B)$, giving <strong>$f(A \\cap B) = f(A) \\cap f(B)$</strong>.<br>' +
      '• <strong>($\\Leftarrow$) Assume $f(A \\cap B) = f(A) \\cap f(B)$ for all $A, B \\subseteq \\mathbb{R}$:</strong> Suppose $x_1, x_2 \\in \\mathbb{R}$ satisfy $f(x_1) = f(x_2) = y$. Set $A = \\{x_1\\}$ and $B = \\{x_2\\}$. Then: ' +
      '$$f(\\{x_1\\} \\cap \\{x_2\\}) = f(\\{x_1\\}) \\cap f(\\{x_2\\}) = \\{y\\} \\cap \\{y\\} = \\{y\\} \\neq \\emptyset.$$' +
      'Hence $\\{x_1\\} \\cap \\{x_2\\} \\neq \\emptyset$, which forces $x_1 = x_2$. Therefore <strong>$f$ is one-to-one</strong>.<br><br>' +
      '<strong>(c) $\\varepsilon$–$\\delta$ proof of the product limit rule [50 Marks]:</strong><br>' +
      'Let $\\varepsilon > 0$ be given.<br>' +
      '1. <em>Local boundedness of $f$:</em> Since $\\lim_{x \\to a} f(x) = L$, choosing tolerance $1 > 0$ gives $\\delta_0 > 0$ such that for all $x$ with $0 < |x - a| < \\delta_0$, ' +
      '$$|f(x) - L| < 1 \\implies |f(x)| = |(f(x) - L) + L| \\le |f(x) - L| + |L| < |L| + 1.$$' +
      '2. <em>Controlling $|f(x) - L|$ and $|g(x) - M|$:</em> Set $\\varepsilon_1 = \\dfrac{\\varepsilon}{2(|M| + 1)} > 0$ and $\\varepsilon_2 = \\dfrac{\\varepsilon}{2(|L| + 1)} > 0$. By the definitions of $\\lim_{x \\to a} f(x) = L$ and $\\lim_{x \\to a} g(x) = M$, there exist $\\delta_1 > 0$ and $\\delta_2 > 0$ such that:<br>' +
      '• $0 < |x - a| < \\delta_1 \\implies |f(x) - L| < \\varepsilon_1$,<br>' +
      '• $0 < |x - a| < \\delta_2 \\implies |g(x) - M| < \\varepsilon_2$.<br>' +
      '3. <em>Combine estimates:</em> Let $\\delta = \\min(\\delta_0, \\delta_1, \\delta_2) > 0$. For all $x \\in \\mathbb{R}$ with $0 < |x - a| < \\delta$: ' +
      '$$\\begin{aligned} |f(x)g(x) - LM| &= |f(x)(g(x) - M) + M(f(x) - L)| \\\\ &\\le |f(x)|\\,|g(x) - M| + |M|\\,|f(x) - L| \\\\ &< (|L| + 1)\\cdot\\frac{\\varepsilon}{2(|L| + 1)} + |M|\\cdot\\frac{\\varepsilon}{2(|M| + 1)} \\\\ &< \\frac{\\varepsilon}{2} + \\frac{\\varepsilon}{2} = \\varepsilon. \\end{aligned}$$' +
      'Therefore <strong>$\\lim_{x \\to a} f(x)g(x) = LM$</strong>.'
  },
  {
    id: 'MA18-Q5',
    numberLabel: 'Q5',
    year: '18 Batch · June 2019',
    unit: 'Real Analysis',
    section: 'Section B · Real Analysis',
    layoutTag: 'Structured · Continuity, Non-Differentiability & Mean Value Theorem (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(c) on continuity of sums, continuity and non-differentiability of a piecewise function (without one-sided derivatives), and the Mean Value Theorem.',
    subParts: [
      {
        label: '(a)',
        marks: '10 Marks',
        text: 'Let $f : \\mathbb{R} \\to \\mathbb{R}$ and $g : \\mathbb{R} \\to \\mathbb{R}$ be two functions. Suppose $a \\in \\mathbb{R}$. Prove following claim. $$f \\text{ is continuous at } x = a \\text{ and } g \\text{ is continuous at } x = a \\Rightarrow f + g \\text{ is continuous at } x = a.$$'
      },
      {
        label: '(b)',
        text: 'Let $$f(x) = \\begin{cases} 2x + 3, & x \\le 1 \\\\ x^2 - 2x + 6, & x > 1 \\end{cases}$$'
      },
      {
        label: '(b)(i)',
        marks: '20 Marks',
        text: 'Prove that $f$ is continuous at $x = 1$.'
      },
      {
        label: '(b)(ii)',
        marks: '35 Marks',
        text: 'Prove that $f$ is not differentiable at $x = 1$.<br>As one sided derivatives were not discussed this semester, using such derivatives are not allowed.'
      },
      {
        label: '(c)',
        marks: '35 Marks',
        text: 'Suppose $f$ is a function with the following properties.<br>i. $f$ is continuous on $[-1, 1]$.<br>ii. $f$ is differentiable on $(-1, 1)$.<br>iii. $f(-1) = -1$, $f(1) = 1$<br>iv. $f\'(x) \\le 1 \\quad \\forall x \\in (-1, 1)$<br>Prove that $f(0) = 0$.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), given $\\varepsilon > 0$, choose $\\delta_1, \\delta_2 > 0$ so $|f(x) - f(a)| < \\varepsilon/2$ and $|g(x) - g(a)| < \\varepsilon/2$, then set $\\delta = \\min(\\delta_1, \\delta_2)$ and apply the triangle inequality.',
      'In (b), notice $f(1) = 5$ and $x^2 - 2x + 6 = (x - 1)^2 + 5$. For (b)(ii), DO NOT use one-sided derivatives — instead use the difference quotient $q(x) = \\frac{f(x)-f(1)}{x-1}$ on two sequences $1 - 1/n$ and $1 + 1/n$ converging to $1$.',
      'In (c), apply the Mean Value Theorem separately on $[-1, 0]$ to get $f(0) \\le 0$ and on $[0, 1]$ to get $f(0) \\ge 0$.'
    ],
    exp:
      '<strong>(a) Continuity of $f + g$ at $x = a$ [10 Marks]:</strong><br>' +
      'Let $\\varepsilon > 0$ be given. Since $f$ and $g$ are continuous at $x = a$, there exist $\\delta_1 > 0$ and $\\delta_2 > 0$ such that:<br>' +
      '• $|x - a| < \\delta_1 \\implies |f(x) - f(a)| < \\varepsilon/2$,<br>' +
      '• $|x - a| < \\delta_2 \\implies |g(x) - g(a)| < \\varepsilon/2$.<br>' +
      'Set $\\delta = \\min(\\delta_1, \\delta_2) > 0$. Then for all $x \\in \\mathbb{R}$ with $|x - a| < \\delta$: ' +
      '$$|(f + g)(x) - (f + g)(a)| = |(f(x) - f(a)) + (g(x) - g(a))| \\le |f(x) - f(a)| + |g(x) - g(a)| < \\frac{\\varepsilon}{2} + \\frac{\\varepsilon}{2} = \\varepsilon.$$' +
      'Hence <strong>$f + g$ is continuous at $x = a$</strong>.<br><br>' +
      '<strong>(b)(i) Continuity of $f$ at $x = 1$ [20 Marks]:</strong><br>' +
      'We have $f(1) = 2(1) + 3 = 5$, and for $x > 1$, $f(x) - 5 = x^2 - 2x + 1 = (x - 1)^2$.<br>' +
      'Let $\\varepsilon > 0$ be given and choose $\\delta = \\min\\!\\left(1,\\, \\dfrac{\\varepsilon}{2}\\right) > 0$. Suppose $|x - 1| < \\delta$:<br>' +
      '• If $x \\le 1$: $|f(x) - f(1)| = |(2x + 3) - 5| = 2|x - 1| < 2\\cdot\\dfrac{\\varepsilon}{2} = \\varepsilon$.<br>' +
      '• If $x > 1$: since $|x - 1| < \\delta \\le 1$, $|f(x) - f(1)| = |x - 1|^2 < |x - 1| < \\dfrac{\\varepsilon}{2} < \\varepsilon$.<br>' +
      'In both cases $|f(x) - f(1)| < \\varepsilon$, so <strong>$f$ is continuous at $x = 1$</strong>.<br><br>' +
      '<strong>(b)(ii) Non-differentiability at $x = 1$ (without one-sided derivatives) [35 Marks]:</strong><br>' +
      'By definition, $f$ is differentiable at $x = 1$ iff $\\lim_{x \\to 1} q(x)$ exists as a finite real number, where: ' +
      '$$q(x) = \\frac{f(x) - f(1)}{x - 1} = \\begin{cases} \\dfrac{(2x + 3) - 5}{x - 1} = 2, & x < 1 \\\\ \\dfrac{(x^2 - 2x + 6) - 5}{x - 1} = x - 1, & x > 1 \\end{cases}.$$' +
      'Consider two sequences converging to $1$ with terms distinct from $1$:<br>' +
      '• $x_n = 1 - \\dfrac{1}{n} < 1$: $\\lim_{n \\to \\infty} x_n = 1$ and $\\lim_{n \\to \\infty} q(x_n) = \\lim_{n \\to \\infty} 2 = 2$.<br>' +
      '• $y_n = 1 + \\dfrac{1}{n} > 1$: $\\lim_{n \\to \\infty} y_n = 1$ and $\\lim_{n \\to \\infty} q(y_n) = \\lim_{n \\to \\infty} \\dfrac{1}{n} = 0$.<br>' +
      'Since $2 \\neq 0$, by the sequential criterion for limits, $\\lim_{x \\to 1} \\frac{f(x) - f(1)}{x - 1}$ does not exist. ' +
      '(<em>Equivalent $\\varepsilon$–$\\delta$ contradiction:</em> if $L = \\lim_{x \\to 1} q(x)$ existed, taking $\\varepsilon = \\frac{1}{2}$ yields $\\delta > 0$; choosing $x_1 = 1 - \\min(\\frac{\\delta}{2}, \\frac{1}{2})$ and $x_2 = 1 + \\min(\\frac{\\delta}{2}, \\frac{1}{2})$ gives $|2 - L| < \\frac{1}{2}$ and $|(x_2 - 1) - L| < \\frac{1}{2}$, forcing $2 - (x_2 - 1) < 1 \\implies x_2 - 1 > 1$, contradicting $x_2 - 1 \\le \\frac{1}{2}$.)<br>' +
      'Therefore <strong>$f$ is not differentiable at $x = 1$</strong>.<br><br>' +
      '<strong>(c) Proof that $f(0) = 0$ via the Mean Value Theorem [35 Marks]:</strong><br>' +
      '1. On $[-1, 0]$, $f$ is continuous on $[-1, 0]$ and differentiable on $(-1, 0)$. By the Mean Value Theorem, there exists $c_1 \\in (-1, 0)$ such that: ' +
      '$$f\'(c_1) = \\frac{f(0) - f(-1)}{0 - (-1)} = f(0) + 1.$$' +
      'Since $f\'(x) \\le 1$ on $(-1, 1)$, we have $f(0) + 1 \\le 1 \\implies f(0) \\le 0$.<br>' +
      '2. On $[0, 1]$, $f$ is continuous on $[0, 1]$ and differentiable on $(0, 1)$. By the Mean Value Theorem, there exists $c_2 \\in (0, 1)$ such that: ' +
      '$$f\'(c_2) = \\frac{f(1) - f(0)}{1 - 0} = 1 - f(0).$$' +
      'Since $f\'(c_2) \\le 1$, we have $1 - f(0) \\le 1 \\implies f(0) \\ge 0$.<br>' +
      'Combining $f(0) \\le 0$ and $f(0) \\ge 0$ gives <strong>$f(0) = 0$</strong>.'
  },
  {
    id: 'MA18-Q6',
    numberLabel: 'Q6',
    year: '18 Batch · June 2019',
    unit: 'Real Analysis',
    section: 'Section B · Real Analysis',
    layoutTag: 'Structured · Exponential-Dominance Limit, Monotone Sequences & Series Tests (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(c) on exponential growth limits, boundedness and convergence of partial sums of $\\sum 1/n^2$, and convergence tests for infinite series.',
    subParts: [
      {
        label: '(a)',
        marks: '35 Marks',
        text: 'Evaluate $\\displaystyle \\lim_{x \\to \\infty} \\frac{x^h}{e^{ax}}$ where $h \\in \\mathbb{Z}_+$ and $a \\in (0, \\infty)$.'
      },
      {
        label: '(b)',
        marks: '25 Marks',
        text: 'Let $a_n = \\dfrac{1}{1^2} + \\dfrac{1}{2^2} + \\cdots + \\dfrac{1}{n^2} \\;\\; \\forall n \\in \\mathbb{Z}_+$. Prove that $a_n \\le 2 - \\dfrac{1}{n} \\;\\; \\forall n \\in \\mathbb{Z}_+$.<br>Deduce the convergence of $\\{a_n\\}$.'
      },
      {
        label: '(c)',
        text: 'Discuss the convergence of the following series.'
      },
      {
        label: '(c)(i)',
        marks: '15 Marks',
        text: '$\\displaystyle \\sum_{n=2}^{\\infty} \\frac{1}{n^l - n^m} \\qquad \\text{where } l, m \\in \\mathbb{Q} \\text{ and } l > m > 1.$'
      },
      {
        label: '(c)(ii)',
        marks: '25 Marks',
        text: '$\\displaystyle \\sum_{n=1}^{\\infty} \\frac{n!}{n^n}$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), prove $\\lim_{x \\to \\infty} x^h / e^{ax} = 0$ by induction on $h \\in \\mathbb{Z}_+$ using L\'Hôpital\'s rule (or squeeze with $e^{ax} > (ax)^{h+1}/(h+1)!$).',
      'In (b), bound $\\frac{1}{k^2} < \\frac{1}{k(k-1)} = \\frac{1}{k-1} - \\frac{1}{k}$ for $k \\ge 2$ (telescoping sum) or prove by induction, then invoke the Monotone Convergence Theorem.',
      'In (c)(i), use the Limit Comparison Test with the convergent $p$-series $\\sum 1/n^l$ ($l > 1$). In (c)(ii), apply the Ratio Test and use $\\lim_{n \\to \\infty}(1 + 1/n)^n = e$.'
    ],
    exp:
      '<strong>(a) Evaluate $\\lim_{x \\to \\infty} \\frac{x^h}{e^{ax}}$ ($h \\in \\mathbb{Z}_+,\\; a > 0$) [35 Marks]:</strong><br>' +
      'We prove by mathematical induction on $h \\in \\mathbb{Z}_+$ that $\\lim_{x \\to \\infty} \\frac{x^h}{e^{ax}} = 0$.<br>' +
      '• <em>Base case ($h = 1$):</em> Both $x \\to \\infty$ and $e^{ax} \\to \\infty$ (since $a > 0$), giving an $\\infty/\\infty$ form. By L\'Hôpital\'s rule: ' +
      '$$\\lim_{x \\to \\infty} \\frac{x}{e^{ax}} = \\lim_{x \\to \\infty} \\frac{1}{a e^{ax}} = 0.$$' +
      '• <em>Inductive step:</em> Assume $\\lim_{x \\to \\infty} \\frac{x^k}{e^{ax}} = 0$ for some $k \\in \\mathbb{Z}_+$. For $h = k + 1$, $\\frac{x^{k+1}}{e^{ax}}$ is again of type $\\infty/\\infty$, and by L\'Hôpital\'s rule: ' +
      '$$\\lim_{x \\to \\infty} \\frac{x^{k+1}}{e^{ax}} = \\lim_{x \\to \\infty} \\frac{(k + 1)x^k}{a e^{ax}} = \\frac{k + 1}{a} \\lim_{x \\to \\infty} \\frac{x^k}{e^{ax}} = \\frac{k + 1}{a}\\cdot 0 = 0.$$' +
      'By induction, <strong>$\\lim_{x \\to \\infty} \\dfrac{x^h}{e^{ax}} = 0$</strong> for all $h \\in \\mathbb{Z}_+$ and $a > 0$. ' +
      '(<em>Alternative Squeeze proof:</em> For $x > 0$, $e^{ax} > \\frac{(ax)^{h+1}}{(h+1)!}$, so $0 < \\frac{x^h}{e^{ax}} < \\frac{(h+1)!}{a^{h+1}x} \\to 0$.)<br><br>' +
      '<strong>(b) Upper bound and convergence of $a_n = \\sum_{k=1}^n \\frac{1}{k^2}$ [25 Marks]:</strong><br>' +
      '<em>Proof of $a_n \\le 2 - \\frac{1}{n}$:</em> For $n = 1$, $a_1 = 1 = 2 - \\frac{1}{1}$. For $n \\ge 2$, note that for every integer $k \\ge 2$, $\\frac{1}{k^2} < \\frac{1}{k(k - 1)} = \\frac{1}{k - 1} - \\frac{1}{k}$. Summing from $k = 2$ to $n$ telescopes: ' +
      '$$a_n = 1 + \\sum_{k=2}^n \\frac{1}{k^2} < 1 + \\sum_{k=2}^n \\left(\\frac{1}{k - 1} - \\frac{1}{k}\\right) = 1 + \\left(1 - \\frac{1}{n}\\right) = 2 - \\frac{1}{n}.$$' +
      'Hence $a_n \\le 2 - \\frac{1}{n}$ for all $n \\in \\mathbb{Z}_+$.<br>' +
      '<em>Deduction of convergence:</em><br>' +
      '1. $\\{a_n\\}$ is monotonically increasing since $a_{n+1} - a_n = \\frac{1}{(n + 1)^2} > 0$ for all $n \\ge 1$.<br>' +
      '2. $\\{a_n\\}$ is bounded above since $a_n \\le 2 - \\frac{1}{n} < 2$ for all $n \\ge 1$.<br>' +
      'By the <strong>Monotone Convergence Theorem</strong>, <strong>$\\{a_n\\}$ converges</strong>.<br><br>' +
      '<strong>(c)(i) Convergence of $\\sum_{n=2}^{\\infty} \\frac{1}{n^l - n^m}$ ($l, m \\in \\mathbb{Q},\\; l > m > 1$) [15 Marks]:</strong><br>' +
      'For all $n \\ge 2$, $l > m \\implies n^l > n^m > 0$, so $u_n = \\frac{1}{n^l - n^m} > 0$. Compare with $v_n = \\frac{1}{n^l} > 0$ via the Limit Comparison Test: ' +
      '$$\\lim_{n \\to \\infty} \\frac{u_n}{v_n} = \\lim_{n \\to \\infty} \\frac{n^l}{n^l - n^m} = \\lim_{n \\to \\infty} \\frac{1}{1 - n^{m - l}} = \\frac{1}{1 - 0} = 1 \\in (0, \\infty)$$ ' +
      '(since $m - l < 0 \\implies n^{m-l} \\to 0$). Because $l > 1$, the $p$-series $\\sum_{n=2}^{\\infty} \\frac{1}{n^l}$ converges. Hence by the Limit Comparison Test, the series <strong>converges</strong>.<br><br>' +
      '<strong>(c)(ii) Convergence of $\\sum_{n=1}^{\\infty} \\frac{n!}{n^n}$ [25 Marks]:</strong><br>' +
      'Let $u_n = \\frac{n!}{n^n} > 0$ and apply the Ratio Test: ' +
      '$$\\lim_{n \\to \\infty} \\frac{u_{n+1}}{u_n} = \\lim_{n \\to \\infty} \\frac{(n + 1)!}{(n + 1)^{n+1}} \\cdot \\frac{n^n}{n!} = \\lim_{n \\to \\infty} \\left(\\frac{n}{n + 1}\\right)^n = \\lim_{n \\to \\infty} \\frac{1}{\\left(1 + \\dfrac{1}{n}\\right)^n} = \\frac{1}{e} < 1.$$' +
      'Since $\\frac{1}{e} \\approx 0.3679 < 1$, the series <strong>converges</strong> by the Ratio Test.'
  },

  // ============================================================================
  // SECTION C · VECTORS AND MATRICES (Q7–Q9 · 100 MARKS EACH)
  // ============================================================================
  {
    id: 'MA18-Q7',
    numberLabel: 'Q7',
    year: '18 Batch · June 2019',
    unit: 'Matrices',
    section: 'Section C · Vectors & Matrices',
    layoutTag: 'Structured · Elementary Row Operations, Matrix Inverse, Linear System & Nilpotent Matrix (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(d) on elementary row operations, Gauss–Jordan matrix inversion, solving a linear system, and powers of a nilpotent matrix.',
    subParts: [
      {
        label: '(a)',
        marks: '20 Marks',
        text: 'Define elementary row operations of a matrix.'
      },
      {
        label: '(b)',
        marks: '30 Marks',
        text: 'Using only elementary row operations, defined in part (a) find inverse of matrix $A$, if $$A = \\begin{pmatrix} 3 & 2 & 2 \\\\ 2 & 5 & 3 \\\\ 1 & 2 & 1 \\end{pmatrix}$$'
      },
      {
        label: '(c)',
        marks: '30 Marks',
        text: 'Solve the following System of equations, if it is consistent: $$\\begin{aligned} 3x + 2y + 2z &= 3 \\\\ 2x + 5y + 3z &= 0 \\\\ x + 2y + z &= 6 \\end{aligned}$$'
      },
      {
        label: '(d)',
        marks: '20 Marks',
        text: 'If $N = \\begin{pmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 0 \\end{pmatrix}$ Find $N^2$ and $N^3$.<br>Hence show that $(I + N)(I - N + N^2) = I$. where $I$ is identity matrix of order $3 \\times 3$.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), list all three types: row swapping ($R_i \\leftrightarrow R_j$), multiplying a row by a non-zero scalar ($R_i \\leftarrow cR_i$, $c \\neq 0$), and adding a scalar multiple of one row to another ($R_i \\leftarrow R_i + cR_j$, $i \\neq j$).',
      'In (b), start by swapping $R_1 \\leftrightarrow R_3$ to get a leading pivot of $1$ without introducing fractions until the final step (where $R_3$ has pivot $3$).',
      'In (c), notice the coefficient matrix is $A$ from part (b), so $\\mathbf{x} = A^{-1}\\mathbf{b}$. In (d), $N^3 = 0$, so expanding $(I + N)(I - N + N^2) = I + N^3 = I$.'
    ],
    exp:
      '<strong>(a) Elementary row operations [20 Marks]:</strong><br>' +
      'The three elementary row operations on a matrix are:<br>' +
      '1. <strong>Row interchange (swapping):</strong> Interchange any two rows $i$ and $j$ ($R_i \\leftrightarrow R_j$).<br>' +
      '2. <strong>Row scaling:</strong> Multiply all entries of a row $i$ by a non-zero scalar $c \\neq 0$ ($R_i \\leftarrow cR_i$).<br>' +
      '3. <strong>Row replacement (addition):</strong> Add a scalar multiple of one row $j$ to a different row $i$ ($R_i \\leftarrow R_i + cR_j$, $i \\neq j$).<br><br>' +
      '<strong>(b) Inverse of $A$ by elementary row operations [30 Marks]:</strong><br>' +
      'Form the augmented matrix $[A \\mid I]$ and reduce to $[I \\mid A^{-1}]$: ' +
      '$$\\left(\\begin{array}{ccc|ccc} 3 & 2 & 2 & 1 & 0 & 0 \\\\ 2 & 5 & 3 & 0 & 1 & 0 \\\\ 1 & 2 & 1 & 0 & 0 & 1 \\end{array}\\right) \\xrightarrow{R_1 \\leftrightarrow R_3} \\left(\\begin{array}{ccc|ccc} 1 & 2 & 1 & 0 & 0 & 1 \\\\ 2 & 5 & 3 & 0 & 1 & 0 \\\\ 3 & 2 & 2 & 1 & 0 & 0 \\end{array}\\right)$$ ' +
      '$$\\xrightarrow{\\substack{R_2 \\leftarrow R_2 - 2R_1 \\\\ R_3 \\leftarrow R_3 - 3R_1}} \\left(\\begin{array}{ccc|ccc} 1 & 2 & 1 & 0 & 0 & 1 \\\\ 0 & 1 & 1 & 0 & 1 & -2 \\\\ 0 & -4 & -1 & 1 & 0 & -3 \\end{array}\\right) \\xrightarrow{\\substack{R_1 \\leftarrow R_1 - 2R_2 \\\\ R_3 \\leftarrow R_3 + 4R_2}} \\left(\\begin{array}{ccc|ccc} 1 & 0 & -1 & 0 & -2 & 5 \\\\ 0 & 1 & 1 & 0 & 1 & -2 \\\\ 0 & 0 & 3 & 1 & 4 & -11 \\end{array}\\right)$$ ' +
      '$$\\xrightarrow{R_3 \\leftarrow \\frac{1}{3}R_3} \\left(\\begin{array}{ccc|ccc} 1 & 0 & -1 & 0 & -2 & 5 \\\\ 0 & 1 & 1 & 0 & 1 & -2 \\\\ 0 & 0 & 1 & \\frac{1}{3} & \\frac{4}{3} & -\\frac{11}{3} \\end{array}\\right) \\xrightarrow{\\substack{R_1 \\leftarrow R_1 + R_3 \\\\ R_2 \\leftarrow R_2 - R_3}} \\left(\\begin{array}{ccc|ccc} 1 & 0 & 0 & \\frac{1}{3} & -\\frac{2}{3} & \\frac{4}{3} \\\\ 0 & 1 & 0 & -\\frac{1}{3} & -\\frac{1}{3} & \\frac{5}{3} \\\\ 0 & 0 & 1 & \\frac{1}{3} & \\frac{4}{3} & -\\frac{11}{3} \\end{array}\\right).$$' +
      'Hence: $$\\mathbf{A^{-1} = \\frac{1}{3}\\begin{pmatrix} 1 & -2 & 4 \\\\ -1 & -1 & 5 \\\\ 1 & 4 & -11 \\end{pmatrix}}.$$' +
      '<strong>(c) Solution of the linear system [30 Marks]:</strong><br>' +
      'The system is $A\\mathbf{x} = \\mathbf{b}$ with $\\mathbf{b} = (3, 0, 6)^T$ and the same invertible matrix $A$ from part (b) ($\\det A = -3 \\neq 0$). Hence the system is <strong>consistent</strong> with unique solution: ' +
      '$$\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} = A^{-1}\\mathbf{b} = \\frac{1}{3}\\begin{pmatrix} 1 & -2 & 4 \\\\ -1 & -1 & 5 \\\\ 1 & 4 & -11 \\end{pmatrix}\\begin{pmatrix} 3 \\\\ 0 \\\\ 6 \\end{pmatrix} = \\frac{1}{3}\\begin{pmatrix} 27 \\\\ 27 \\\\ -63 \\end{pmatrix} = \\begin{pmatrix} 9 \\\\ 9 \\\\ -21 \\end{pmatrix}.$$' +
      'Thus <strong>$x = 9,\\; y = 9,\\; z = -21$</strong>.<br><br>' +
      '<strong>(d) Powers of $N$ and matrix identity [20 Marks]:</strong><br>' +
      '$$\\mathbf{N^2} = \\begin{pmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 0 \\end{pmatrix}\\begin{pmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 0 \\end{pmatrix} = \\mathbf{\\begin{pmatrix} 0 & 0 & 1 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix}}, \\qquad \\mathbf{N^3} = N^2 N = \\mathbf{\\begin{pmatrix} 0 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix}} = 0.$$' +
      'Expanding $(I + N)(I - N + N^2)$ using distributivity and $I N = N I = N$: ' +
      '$$(I + N)(I - N + N^2) = I - N + N^2 + N - N^2 + N^3 = I + N^3 = I + 0 = \\mathbf{I}.$$'
  },
  {
    id: 'MA18-Q8',
    numberLabel: 'Q8',
    year: '18 Batch · June 2019',
    unit: 'Vectors',
    section: 'Section C · Vectors & Matrices',
    layoutTag: 'Structured · Coplanar Points, Parallel & Intersecting 3D Lines, Planes & Angles (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a) and (b) on 3D position vectors, coplanarity, parallel and intersecting lines, planes, normal lines, and the angle between two lines.',
    subParts: [
      {
        label: '(a)',
        marks: '50 Marks',
        text: 'The position vectors measured relative to the origin $O$, of four points $A, B, C,$ and $D$ are given by $4\\underline{i} + 5\\underline{j} + \\underline{k}$, $-3\\underline{i} + \\underline{k}$, $3\\underline{i} + 9\\underline{j} + 4\\underline{k}$, $-4\\underline{i} + 4\\underline{j} + 4\\underline{k}$, respectively.'
      },
      {
        label: '(a)(i)',
        text: 'Write down the vectors $\\overrightarrow{AB},\\; \\overrightarrow{AC},\\; \\overrightarrow{AD}$ in terms of $\\underline{i}, \\underline{j}, \\underline{k}$.'
      },
      {
        label: '(a)(ii)',
        text: 'Prove that the points $A, B, C,$ and $D$ lie in the same plane.'
      },
      {
        label: '(a)(iii)',
        text: 'Find an equation of the plane passes through lines $AB$ and $CD$.'
      },
      {
        label: '(a)(iv)',
        text: 'Find also the shortest distance between two lines $AB$ and $CD$.'
      },
      {
        label: '(b)',
        marks: '50 Marks',
        text: 'Answer sub-parts (i)–(iv) on intersecting 3D lines, planes, normal lines, and angles between lines.'
      },
      {
        label: '(b)(i)',
        text: 'Prove that the lines $\\dfrac{x+1}{-3} = \\dfrac{y-3}{2} = \\dfrac{z+2}{1}$ and $\\dfrac{x}{1} = \\dfrac{y-7}{-3} = \\dfrac{z+7}{2}$ intersect.'
      },
      {
        label: '(b)(ii)',
        text: 'Find the coordinates of the point of intersection and the equation of plane containing them.'
      },
      {
        label: '(b)(iii)',
        text: 'Find equation of line passes through the point of intersection found in (ii) which is normal to the above plane.'
      },
      {
        label: '(b)(iv)',
        text: 'Find the angle between the lines $\\dfrac{x+1}{2} = \\dfrac{2y-1}{3} = \\dfrac{4-z}{-1}$ and $\\dfrac{3x-5}{3} = \\dfrac{y+2}{0} = \\dfrac{4z-1}{3}$.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), compute $\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}$ and notice $\\overrightarrow{AD} = \\overrightarrow{AB} + \\overrightarrow{AC}$ (and $\\overrightarrow{CD} = \\overrightarrow{AB}$), so lines $AB$ and $CD$ are parallel in the same plane.',
      'For (a)(iv), since $AB \\parallel CD$, the shortest distance between the parallel lines is $d = \\frac{|\\overrightarrow{AC} \\times \\overrightarrow{AB}|}{|\\overrightarrow{AB}|}$.',
      'In (b)(i)–(ii), write parametric forms $t$ and $s$ to find $t = -1, s = 2$. In (b)(iv), normalize every coordinate coefficient to $+1$ carefully (watch $\\frac{4 - z}{-1} = \\frac{z - 4}{+1}$!).'
    ],
    exp:
      '<strong>(a) Coplanar points $A, B, C, D$ and parallel lines $AB, CD$ [50 Marks]:</strong><br>' +
      '• <strong>(i)</strong> Subtracting position vectors:<br>' +
      '<strong>$\\overrightarrow{AB} = \\overrightarrow{OB} - \\overrightarrow{OA} = -7\\underline{i} - 5\\underline{j}$</strong>,<br>' +
      '<strong>$\\overrightarrow{AC} = \\overrightarrow{OC} - \\overrightarrow{OA} = -\\underline{i} + 4\\underline{j} + 3\\underline{k}$</strong>,<br>' +
      '<strong>$\\overrightarrow{AD} = \\overrightarrow{OD} - \\overrightarrow{OA} = -8\\underline{i} - \\underline{j} + 3\\underline{k}$</strong>.<br><br>' +
      '• <strong>(ii) Coplanarity:</strong> Compute the scalar triple product: ' +
      '$$\\overrightarrow{AB} \\cdot (\\overrightarrow{AC} \\times \\overrightarrow{AD}) = \\begin{vmatrix} -7 & -5 & 0 \\\\ -1 & 4 & 3 \\\\ -8 & -1 & 3 \\end{vmatrix} = -7(12 + 3) + 5(-3 + 24) = -105 + 105 = 0.$$' +
      '(Indeed $\\overrightarrow{AD} = \\overrightarrow{AB} + \\overrightarrow{AC}$.) Since the scalar triple product is $0$, <strong>$A, B, C,$ and $D$ lie in the same plane</strong>.<br><br>' +
      '• <strong>(iii) Equation of the plane:</strong> A normal vector is: ' +
      '$$\\overrightarrow{AB} \\times \\overrightarrow{AC} = \\begin{vmatrix} \\underline{i} & \\underline{j} & \\underline{k} \\\\ -7 & -5 & 0 \\\\ -1 & 4 & 3 \\end{vmatrix} = -15\\underline{i} + 21\\underline{j} - 33\\underline{k} = -3(5\\underline{i} - 7\\underline{j} + 11\\underline{k}).$$' +
      'Taking $\\underline{n} = (5, -7, 11)$ through $A(4, 5, 1)$ gives $5(x - 4) - 7(y - 5) + 11(z - 1) = 0$, i.e. <strong>$5x - 7y + 11z + 4 = 0$</strong> (check: $B, C, D$ all satisfy $5x - 7y + 11z = -4$).<br><br>' +
      '• <strong>(iv) Shortest distance between lines $AB$ and $CD$:</strong> Observe $\\overrightarrow{CD} = (-4 - 3)\\underline{i} + (4 - 9)\\underline{j} + (4 - 4)\\underline{k} = -7\\underline{i} - 5\\underline{j} = \\overrightarrow{AB}$, so lines $AB$ and $CD$ are <strong>parallel</strong> and distinct. The perpendicular distance between them is: ' +
      '$$d = \\frac{|\\overrightarrow{AC} \\times \\overrightarrow{AB}|}{|\\overrightarrow{AB}|} = \\frac{3\\sqrt{5^2 + (-7)^2 + 11^2}}{\\sqrt{(-7)^2 + (-5)^2}} = \\mathbf{\\frac{3\\sqrt{195}}{\\sqrt{74}} = \\sqrt{\\frac{1755}{74}} \\approx 4.87}.$$' +
      '<strong>(b) Intersecting lines, plane, normal line, and angle [50 Marks]:</strong><br>' +
      '• <strong>(i) Proof of intersection:</strong> Parametric forms are $L_1: (-1 - 3t,\\; 3 + 2t,\\; -2 + t)$ and $L_2: (s,\\; 7 - 3s,\\; -7 + 2s)$.<br>' +
      'Equating $x$ and $y$: $s = -1 - 3t$ and $3 + 2t = 7 - 3(-1 - 3t) = 10 + 9t \\implies -7t = 7 \\implies t = -1$, giving $s = 2$.<br>' +
      'Checking the $z$-coordinate: $-2 + (-1) = -3$ on $L_1$ and $-7 + 2(2) = -3$ on $L_2$. Since all three coordinates match, <strong>the two lines intersect</strong>.<br><br>' +
      '• <strong>(ii) Point of intersection & plane:</strong> Substituting $t = -1$ into $L_1$ gives the point of intersection <strong>$(2, 1, -3)$</strong>.<br>' +
      'Plane normal: $\\underline{d}_1 \\times \\underline{d}_2 = (-3, 2, 1) \\times (1, -3, 2) = (7, 7, 7) \\parallel (1, 1, 1)$.<br>' +
      'Plane through $(2, 1, -3)$: $1(x - 2) + 1(y - 1) + 1(z + 3) = 0$, i.e. <strong>$x + y + z = 0$</strong>.<br><br>' +
      '• <strong>(iii) Normal line through $(2, 1, -3)$:</strong> Direction vector is $(1, 1, 1)$, so its symmetric equation is <strong>$\\dfrac{x - 2}{1} = \\dfrac{y - 1}{1} = \\dfrac{z + 3}{1}$</strong> (or $\\underline{r} = (2, 1, -3) + \\lambda(1, 1, 1)$).<br><br>' +
      '• <strong>(iv) Angle between the two lines:</strong> Rewrite both lines in standard symmetric form with $+1$ coefficients on $x, y, z$: ' +
      '$$\\frac{x + 1}{2} = \\frac{y - 1/2}{3/2} = \\frac{z - 4}{1}, \\qquad \\frac{x - 5/3}{1} = \\frac{y + 2}{0} = \\frac{z - 1/4}{3/4}.$$' +
      'Scaled direction vectors are $\\underline{v}_1 = (4, 3, 2)$ and $\\underline{v}_2 = (4, 0, 3)$, with $\\underline{v}_1 \\cdot \\underline{v}_2 = 16 + 0 + 6 = 22$, $|\\underline{v}_1| = \\sqrt{29}$, and $|\\underline{v}_2| = 5$.<br>' +
      'Therefore the acute angle $\\theta$ satisfies: ' +
      '$$\\cos\\theta = \\frac{22}{5\\sqrt{29}} \\implies \\mathbf{\\theta = \\arccos\\!\\left(\\frac{22}{5\\sqrt{29}}\\right) \\approx 35.21^\\circ}.$$'
  },
  {
    id: 'MA18-Q9',
    numberLabel: 'Q9',
    year: '18 Batch · June 2019',
    unit: 'Matrices',
    section: 'Section C · Vectors & Matrices',
    layoutTag: 'Structured · Newton Power Sums & Determinant Identities (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a) and (b) on symmetric power sums of roots of a depressed cubic and proving a $4 \\times 4$ determinant identity.',
    subParts: [
      {
        label: '(a)',
        marks: '50 Marks',
        text: 'Suppose $\\alpha, \\beta$ and $\\gamma$ are the roots of the cubic equation $x^3 + px + q = 0$ and $S_k = \\alpha^k + \\beta^k + \\gamma^k$. Find $S_1, S_2$ and $S_3$ in terms of $p$ and $q$ and show that $$\\begin{vmatrix} S_1 & S_2 & S_3 \\\\ S_2 & S_3 & S_1 \\\\ S_3 & S_1 & S_2 \\end{vmatrix} = 8p^3 + 27q^3$$'
      },
      {
        label: '(b)',
        marks: '50 Marks',
        text: 'Show that $$\\begin{vmatrix} x^2 + 1 & xy & xz & xu \\\\ xy & y^2 + 1 & yz & yu \\\\ zx & zy & z^2 + 1 & zu \\\\ ux & uy & uz & u^2 + 1 \\end{vmatrix} = x^2 + y^2 + z^2 + u^2 + 1.$$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), use Vieta\'s formulas for $x^3 + 0x^2 + px + q = 0$: $\\alpha + \\beta + \\gamma = 0$, $\\alpha\\beta + \\beta\\gamma + \\gamma\\alpha = p$, $\\alpha\\beta\\gamma = -q$. Then compute $S_2 = S_1^2 - 2p$ and sum $r^3 = -pr - q$ over the three roots for $S_3$.',
      'Once $S_1 = 0, S_2 = -2p, S_3 = -3q$ are substituted into the $3 \\times 3$ circulant determinant, expand directly along the first row.',
      'In (b), border the $4 \\times 4$ matrix into a $5 \\times 5$ determinant with first column $(1, 0, 0, 0, 0)^T$ and first row $(1, -x, -y, -z, -u)$, then clear the off-diagonal terms in one sweep of row operations (works even if any variable is $0$!).'
    ],
    exp:
      '<strong>(a) Power sums $S_1, S_2, S_3$ and circulant determinant [50 Marks]:</strong><br>' +
      'For $x^3 + 0x^2 + px + q = 0$, Vieta\'s formulas give:<br>' +
      '• $\\alpha + \\beta + \\gamma = 0$,<br>' +
      '• $\\alpha\\beta + \\beta\\gamma + \\gamma\\alpha = p$,<br>' +
      '• $\\alpha\\beta\\gamma = -q$.<br>' +
      'Computing the power sums:<br>' +
      '• <strong>$S_1 = \\alpha + \\beta + \\gamma = 0$</strong>.<br>' +
      '• <strong>$S_2 = (\\alpha + \\beta + \\gamma)^2 - 2(\\alpha\\beta + \\beta\\gamma + \\gamma\\alpha) = 0^2 - 2p = -2p$</strong>.<br>' +
      '• Since each root $r \\in \\{\\alpha, \\beta, \\gamma\\}$ satisfies $r^3 = -pr - q$, summing over all three roots gives: ' +
      '$$S_3 = \\alpha^3 + \\beta^3 + \\gamma^3 = -p(\\alpha + \\beta + \\gamma) - 3q = -p(0) - 3q = \\mathbf{-3q}.$$' +
      'Now substitute $S_1 = 0,\\; S_2 = -2p,\\; S_3 = -3q$ into the determinant and expand along the first row: ' +
      '$$\\begin{aligned} \\begin{vmatrix} S_1 & S_2 & S_3 \\\\ S_2 & S_3 & S_1 \\\\ S_3 & S_1 & S_2 \\end{vmatrix} &= \\begin{vmatrix} 0 & -2p & -3q \\\\ -2p & -3q & 0 \\\\ -3q & 0 & -2p \\end{vmatrix} \\\\ &= 0 - (-2p)\\bigl((-2p)(-2p) - 0\\bigr) + (-3q)\\bigl(0 - (-3q)(-3q)\\bigr) \\\\ &= 2p(4p^2) + (-3q)(-9q^2) = \\mathbf{8p^3 + 27q^3}. \\end{aligned}$$<br>' +
      '<strong>(b) Proof of the $4 \\times 4$ determinant identity [50 Marks]:</strong><br>' +
      'Let $\\Delta$ denote the given $4 \\times 4$ determinant. Border $\\Delta$ into a $5 \\times 5$ determinant (expanding along column 1 verifies equality for all $x, y, z, u \\in \\mathbb{R}$, without dividing by zero): ' +
      '$$\\Delta = \\begin{vmatrix} 1 & -x & -y & -z & -u \\\\ 0 & x^2 + 1 & xy & xz & xu \\\\ 0 & xy & y^2 + 1 & yz & yu \\\\ 0 & zx & zy & z^2 + 1 & zu \\\\ 0 & ux & uy & uz & u^2 + 1 \\end{vmatrix}.$$' +
      'Apply row operations $R_2 \\leftarrow R_2 + x R_1$, $R_3 \\leftarrow R_3 + y R_1$, $R_4 \\leftarrow R_4 + z R_1$, and $R_5 \\leftarrow R_5 + u R_1$: ' +
      '$$\\Delta = \\begin{vmatrix} 1 & -x & -y & -z & -u \\\\ x & 1 & 0 & 0 & 0 \\\\ y & 0 & 1 & 0 & 0 \\\\ z & 0 & 0 & 1 & 0 \\\\ u & 0 & 0 & 0 & 1 \\end{vmatrix}.$$' +
      'Now apply $R_1 \\leftarrow R_1 + x R_2 + y R_3 + z R_4 + u R_5$: ' +
      '$$\\Delta = \\begin{vmatrix} 1 + x^2 + y^2 + z^2 + u^2 & 0 & 0 & 0 & 0 \\\\ x & 1 & 0 & 0 & 0 \\\\ y & 0 & 1 & 0 & 0 \\\\ z & 0 & 0 & 1 & 0 \\\\ u & 0 & 0 & 0 & 1 \\end{vmatrix}.$$' +
      'Since the matrix is lower triangular, its determinant equals the product of its diagonal entries: ' +
      '$$\\Delta = (1 + x^2 + y^2 + z^2 + u^2) \\cdot 1 \\cdot 1 \\cdot 1 \\cdot 1 = \\mathbf{x^2 + y^2 + z^2 + u^2 + 1}.$$'
  }
];
