import type { PlaygroundQuestion } from '../types';

export const MA1014_2014_QUESTIONS: PlaygroundQuestion[] = [
  // ============================================================================
  // SECTION A · LOGIC AND SET THEORY (Q1–Q3 · 100 MARKS EACH)
  // ============================================================================
  {
    id: 'MA13-Q1',
    numberLabel: 'Q1',
    year: '13 Batch · August 2014',
    unit: 'Logic & Set Theory',
    section: 'Section A · Logic & Set Theory',
    layoutTag: 'Structured · Rules of Inference, Truth Tables & Predicate Quantifiers (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(c) on propositional rules of inference, symbolizing and validating an argument by deduction and truth table, and quantifier laws for predicates.',
    subParts: [
      {
        label: '(a)',
        marks: '30 Marks',
        text: 'Show that the following is a valid conclusion from the given premises.'
      },
      {
        label: '(a)(i)',
        text: '$s \\Rightarrow \\sim t,\\; p \\Rightarrow (s \\wedge t),\\; p \\vee q$ then $q$'
      },
      {
        label: '(a)(ii)',
        text: '$s \\Rightarrow p,\\; t \\Rightarrow s$ then $\\sim((\\sim p) \\wedge t)$'
      },
      {
        label: '(b)',
        marks: '40 Marks',
        text: 'Let<br>$P$ – The light is on.<br>$Q$ – The switch is down.<br>$R$ – The door is open.<br><br>If the switch is down then the light is on.<br>If the switch is not down then the door is open.<br>If the door is open then the light is on.<br>Therefore<br>The light is on.'
      },
      {
        label: '(b)(i)',
        text: 'Symbolize the arguments using the notations given.'
      },
      {
        label: '(b)(ii)',
        text: 'Prove or disprove the argument using:<br>i. rule of inference.<br>ii. truth table.'
      },
      {
        label: '(c)',
        marks: '30 Marks',
        text: 'For any non-empty set $S$, and for any two predicates $p$ and $q$ defined on $S^2$ and $S$ respectively, Prove or disprove the following,'
      },
      {
        label: '(c)(i)',
        text: '$\\forall x\\,\\forall y\\,p(x, y) \\Leftrightarrow \\forall y\\,\\forall x\\,p(x, y)$'
      },
      {
        label: '(c)(ii)',
        text: '$\\exists y \\in S\\;\\forall x \\in S\\;p(x, y) \\Rightarrow \\forall x \\in S\\;\\exists y \\in S\\;p(x, y)$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a)(i), rewrite $s \\Rightarrow \\sim t$ as $\\sim s \\vee \\sim t = \\sim(s \\wedge t)$, apply Modus Tollens to get $\\sim p$, then Disjunctive Syllogism with $p \\vee q$. In (a)(ii), chain $t \\Rightarrow s \\Rightarrow p$ via Hypothetical Syllogism.',
      'In (b), the premises are $Q \\Rightarrow P$, $\\sim Q \\Rightarrow R$, and $R \\Rightarrow P$. Chain the last two to get $\\sim Q \\Rightarrow P$, then combine with $Q \\Rightarrow P$ via Constructive Dilemma (or check all 8 truth-table rows).',
      'In (c), both statements are TRUE: prove (i) by instantiating arbitrary $x_0, y_0 \\in S$ and generalizing in reverse order; prove (ii) by Existential Instantiation to a fixed witness $y_0 \\in S$ that works for every $x_0 \\in S$.'
    ],
    exp:
      '<strong>(a)(i) Formal deduction of $q$ [30 Marks total for (a)]:</strong><br>' +
      'Premises: (1) $s \\Rightarrow \\sim t$, (2) $p \\Rightarrow (s \\wedge t)$, (3) $p \\vee q$.<br>' +
      '1. $\\sim s \\vee \\sim t$ — Material Implication from (1)<br>' +
      '2. $\\sim(s \\wedge t)$ — De Morgan\'s law from Step 1<br>' +
      '3. $\\sim p$ — Modus Tollens from (2) and Step 2<br>' +
      '4. <strong>$q$</strong> — Disjunctive Syllogism from (3) and Step 3.<br>' +
      'Hence <strong>$q$ is a valid conclusion</strong>.<br><br>' +
      '<strong>(a)(ii) Formal deduction of $\\sim((\\sim p) \\wedge t)$:</strong><br>' +
      'Premises: (1) $s \\Rightarrow p$, (2) $t \\Rightarrow s$.<br>' +
      '1. $t \\Rightarrow p$ — Hypothetical Syllogism from (2) and (1)<br>' +
      '2. $\\sim t \\vee p$ — Material Implication from Step 1<br>' +
      '3. $p \\vee \\sim t$ — Commutative law from Step 2<br>' +
      '4. $\\sim(\\sim p) \\vee \\sim t$ — Double Negation from Step 3<br>' +
      '5. <strong>$\\sim((\\sim p) \\wedge t)$</strong> — De Morgan\'s law from Step 4.<br>' +
      'Hence <strong>$\\sim((\\sim p) \\wedge t)$ is a valid conclusion</strong>.<br><br>' +
      '<strong>(b)(i) Symbolization [40 Marks total for (b)]:</strong><br>' +
      '• Premise 1 ("If the switch is down then the light is on"): <strong>$Q \\Rightarrow P$</strong><br>' +
      '• Premise 2 ("If the switch is not down then the door is open"): <strong>$\\sim Q \\Rightarrow R$</strong><br>' +
      '• Premise 3 ("If the door is open then the light is on"): <strong>$R \\Rightarrow P$</strong><br>' +
      '• Conclusion ("The light is on"): <strong>$\\therefore\\; P$</strong>.<br><br>' +
      '<strong>(b)(ii) Proof that the argument is VALID:</strong><br>' +
      '<em>i. Using rules of inference:</em><br>' +
      '1. $\\sim Q \\Rightarrow R$ — Premise 2<br>' +
      '2. $R \\Rightarrow P$ — Premise 3<br>' +
      '3. $\\sim Q \\Rightarrow P$ — Hypothetical Syllogism from Steps 1 and 2<br>' +
      '4. $Q \\Rightarrow P$ — Premise 1<br>' +
      '5. $Q \\vee \\sim Q$ — Law of Excluded Middle (tautology)<br>' +
      '6. $P \\vee P$ — Constructive Dilemma from Steps 4, 3, and 5<br>' +
      '7. <strong>$P$</strong> — Idempotent law from Step 6.<br>' +
      '(<em>Alternative check:</em> Rewrite $Q \\Rightarrow P$ as $\\sim Q \\vee P$ and $\\sim Q \\Rightarrow P$ as $Q \\vee P$; their conjunction is $(\\sim Q \\wedge Q) \\vee P \\equiv F \\vee P \\equiv P$.)<br><br>' +
      '<em>ii. Using a truth table:</em> ' +
      '$$\\begin{array}{ccc|ccc|c} P & Q & R & Q \\Rightarrow P & \\sim Q \\Rightarrow R & R \\Rightarrow P & \\text{All Premises True?} \\\\ \\hline T & T & T & T & T & T & \\text{Yes } (P = T) \\\\ T & T & F & T & T & T & \\text{Yes } (P = T) \\\\ T & F & T & T & T & T & \\text{Yes } (P = T) \\\\ T & F & F & T & F & T & \\text{No} \\\\ F & T & T & F & T & F & \\text{No} \\\\ F & T & F & F & T & T & \\text{No} \\\\ F & F & T & T & T & F & \\text{No} \\\\ F & F & F & T & F & T & \\text{No} \\end{array}$$' +
      'In every critical row where all three premises are simultaneously true — rows 1, 2, and 3 — the conclusion $P$ is <strong>True</strong>. Therefore the argument is <strong>VALID</strong>.<br><br>' +
      '<strong>(c) Quantifier proofs [30 Marks]:</strong><br>' +
      '(<em>Note:</em> Predicate $q$ on $S$ is declared in the question stem but not used in either sub-part.)<br>' +
      '• <strong>(i) $\\forall x\\,\\forall y\\,p(x, y) \\Leftrightarrow \\forall y\\,\\forall x\\,p(x, y)$ — TRUE (Proved):</strong><br>' +
      '($\\Rightarrow$) Assume $\\forall x\\,\\forall y\\,p(x, y)$. Let $y_0 \\in S$ be arbitrary, and let $x_0 \\in S$ be arbitrary. Applying Universal Instantiation to $x = x_0$ gives $\\forall y\\,p(x_0, y)$, and applying Universal Instantiation again to $y = y_0$ gives $p(x_0, y_0)$. Because $x_0 \\in S$ was arbitrary, Universal Generalization yields $\\forall x\\,p(x, y_0)$; because $y_0 \\in S$ was arbitrary, Universal Generalization yields $\\forall y\\,\\forall x\\,p(x, y)$.<br>' +
      '($\\Leftarrow$) By the exact symmetric argument starting from $\\forall y\\,\\forall x\\,p(x, y)$, instantiating $y = y_0$ then $x = x_0$ gives $p(x_0, y_0)$ for arbitrary $x_0, y_0 \\in S$, and generalizing over $y_0$ then $x_0$ gives $\\forall x\\,\\forall y\\,p(x, y)$.<br>' +
      'Hence <strong>$\\forall x\\,\\forall y\\,p(x, y) \\Leftrightarrow \\forall y\\,\\forall x\\,p(x, y)$ is TRUE</strong>.<br><br>' +
      '• <strong>(ii) $\\exists y \\in S\\;\\forall x \\in S\\;p(x, y) \\Rightarrow \\forall x \\in S\\;\\exists y \\in S\\;p(x, y)$ — TRUE (Proved):</strong><br>' +
      'Assume $\\exists y \\in S\\;\\forall x \\in S\\;p(x, y)$. By Existential Instantiation, there exists a fixed element $y_0 \\in S$ such that $\\forall x \\in S\\;p(x, y_0)$. Now let $x_0 \\in S$ be arbitrary. By Universal Instantiation with $x = x_0$, we obtain $p(x_0, y_0)$. Since $y_0 \\in S$, Existential Generalization gives $\\exists y \\in S\\;p(x_0, y)$. Since $x_0 \\in S$ was arbitrary, Universal Generalization yields $\\forall x \\in S\\;\\exists y \\in S\\;p(x, y)$.<br>' +
      'Hence <strong>the implication is TRUE</strong>. (Note that the converse fails in general, e.g. $p(x, y): y > x$ on $S = \\mathbb{R}$.)'
  },
  {
    id: 'MA13-Q2',
    numberLabel: 'Q2',
    year: '13 Batch · August 2014',
    unit: 'Logic & Set Theory',
    section: 'Section A · Logic & Set Theory',
    layoutTag: 'Structured · Boolean Functions, Axioms, Equivalence Relations & Karnaugh Maps (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(d) on truth tables and minterms of Boolean functions, proving De Morgan\'s laws from Boolean algebra axioms, equivalence relations, and Karnaugh map simplification.',
    subParts: [
      {
        label: '(a)',
        marks: '30 Marks',
        text: 'Let consider Boolean function $$f(a, b, c) = ((a \\cdot b \\cdot c + a \\cdot b + b \\cdot c) \\cdot a + b) \\cdot c + a \\cdot b \\cdot c$$'
      },
      {
        label: '(a)(i)',
        text: 'Construct truth table for $f(a, b, c)$.'
      },
      {
        label: '(a)(ii)',
        text: 'Write $f(a, b, c)$ as sum of minterms.'
      },
      {
        label: '(a)(iii)',
        text: 'Simplify it.'
      },
      {
        label: '(b)',
        marks: '20 Marks',
        text: 'State axioms of Boolean algebra.<br>Using axioms only prove the following theorems:'
      },
      {
        label: '(b)(i)',
        text: '$(x \\cdot y)\' = x\' + y\'$'
      },
      {
        label: '(b)(ii)',
        text: '$(x + y)\' = x\' \\cdot y\'$'
      },
      {
        label: '(c)',
        marks: '30 Marks',
        text: 'Determine whether or not the following relations are equivalence relations on the given set.'
      },
      {
        label: '(c)(i)',
        text: '${}_m R_n$ in $\\mathbb{Z}$ if $mn > 0$.'
      },
      {
        label: '(c)(ii)',
        text: '${}_x R_y$ in $\\mathbb{R}$ if $|x - y| \\le 4$.'
      },
      {
        label: '(d)',
        marks: '20 Marks',
        text: 'Using Karnaugh maps simplify the following expressions.'
      },
      {
        label: '(d)(i)',
        text: '$f(X, Y, Z, W) = X\'Y\'ZW + X\'Y\'ZW\' + XY\'Z\'W\' + XY\'ZW\'$'
      },
      {
        label: '(d)(ii)',
        text: '$f(X, Y, Z) = X\'Y\'Z\' + X\'Y\'Z + X\'YZ + XZ$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), evaluate $f(a, b, c)$ across all $8$ binary triples: it equals $1$ only when $b = 1$ and $c = 1$, i.e. minterms $m_3$ and $m_7$, simplifying directly to $bc$.',
      'In (b), prove Uniqueness of Complements and Boundedness ($x + 1 = 1$, $x \\cdot 0 = 0$) from the axioms first, then verify $u + v = 1$ and $u \\cdot v = 0$ for each De Morgan pair.',
      'In (c), neither relation is an equivalence relation: check $0 \\in \\mathbb{Z}$ for reflexivity in (i) and $0, 4, 8 \\in \\mathbb{R}$ for transitivity in (ii). In (d), expand $XZ = XY\'Z + XYZ$ before plotting the 3-variable K-map.'
    ],
    exp:
      '<strong>(a) Truth table, minterms, and simplification of $f(a, b, c)$ [30 Marks]:</strong><br>' +
      'Let $t_1 = abc + ab + bc$ and $t_2 = t_1 \\cdot a + b$, so $f(a, b, c) = t_2 \\cdot c + abc$.<br>' +
      '• <strong>(i) Truth table:</strong> ' +
      '$$\\begin{array}{ccc|cc|c|c} a & b & c & t_1 & t_2 & f(a, b, c) & \\text{Minterm} \\\\ \\hline 0 & 0 & 0 & 0 & 0 & 0 & m_0 \\\\ 0 & 0 & 1 & 0 & 0 & 0 & m_1 \\\\ 0 & 1 & 0 & 0 & 1 & 0 & m_2 \\\\ 0 & 1 & 1 & 1 & 1 & 1 & m_3 = a\'bc \\\\ 1 & 0 & 0 & 0 & 0 & 0 & m_4 \\\\ 1 & 0 & 1 & 0 & 0 & 0 & m_5 \\\\ 1 & 1 & 0 & 1 & 1 & 0 & m_6 \\\\ 1 & 1 & 1 & 1 & 1 & 1 & m_7 = abc \\end{array}$$' +
      '• <strong>(ii) Sum of minterms:</strong> Selecting rows where $f = 1$ gives <strong>$f(a, b, c) = a\'bc + abc = \\Sigma m(3, 7)$</strong>.<br>' +
      '• <strong>(iii) Simplification:</strong> ' +
      '$$f(a, b, c) = a\'bc + abc = (a\' + a)bc = 1 \\cdot bc = \\mathbf{bc}.$$<br>' +
      '<strong>(b) Axioms of Boolean algebra and axiom-only proof of De Morgan\'s laws [20 Marks]:</strong><br>' +
      '<em>Axioms:</em> A Boolean algebra $(B, +, \\cdot, \', 0, 1)$ is a set $B$ with distinct elements $0, 1 \\in B$, binary operations $+, \\cdot$, and unary complement $\'$ satisfying for all $x, y, z \\in B$:<br>' +
      '1. <em>Closure:</em> $x + y \\in B$, $x \\cdot y \\in B$, $x\' \\in B$.<br>' +
      '2. <em>Commutative laws:</em> $x + y = y + x$ and $x \\cdot y = y \\cdot x$.<br>' +
      '3. <em>Associative laws:</em> $(x + y) + z = x + (y + z)$ and $(x \\cdot y) \\cdot z = x \\cdot (y \\cdot z)$.<br>' +
      '4. <em>Distributive laws:</em> $x \\cdot (y + z) = (x \\cdot y) + (x \\cdot z)$ and $x + (y \\cdot z) = (x + y) \\cdot (x + z)$.<br>' +
      '5. <em>Identity laws:</em> $x + 0 = x$ and $x \\cdot 1 = x$.<br>' +
      '6. <em>Complement laws:</em> $x + x\' = 1$ and $x \\cdot x\' = 0$.<br><br>' +
      '<em>Two helper lemmas proved strictly from the axioms:</em><br>' +
      '• <strong>Lemma 1 (Uniqueness of complements):</strong> If $u + v = 1$ and $u \\cdot v = 0$, then $v = u\'$.<br>' +
      '<em>Proof:</em> $v = v \\cdot 1 = v \\cdot (u + u\') = (v \\cdot u) + (v \\cdot u\') = 0 + (v \\cdot u\') = (u \\cdot u\') + (v \\cdot u\') = (u + v) \\cdot u\' = 1 \\cdot u\' = u\'$.<br>' +
      '• <strong>Lemma 2 (Boundedness):</strong> $x + 1 = 1$ and $x \\cdot 0 = 0$.<br>' +
      '<em>Proof:</em> $x + 1 = (x + 1) \\cdot 1 = (x + 1) \\cdot (x + x\') = x + (1 \\cdot x\') = x + x\' = 1$; similarly $x \\cdot 0 = (x \\cdot 0) + 0 = (x \\cdot 0) + (x \\cdot x\') = x \\cdot (0 + x\') = x \\cdot x\' = 0$.<br><br>' +
      '• <strong>(i) Proof of $(x \\cdot y)\' = x\' + y\'$:</strong> By Lemma 1, verify both complement conditions for $u = x \\cdot y$ and $v = x\' + y\'$: ' +
      '$$\\begin{aligned} (x \\cdot y) + (x\' + y\') &= (x + (x\' + y\')) \\cdot (y + (x\' + y\')) && \\text{(Distributive, Comm.)} \\\\ &= ((x + x\') + y\') \\cdot ((y + y\') + x\') && \\text{(Assoc., Comm.)} \\\\ &= (1 + y\') \\cdot (1 + x\') = 1 \\cdot 1 = 1 && \\text{(Complement, Lemma 2, Identity)}, \\end{aligned}$$ ' +
      '$$\\begin{aligned} (x \\cdot y) \\cdot (x\' + y\') &= ((x \\cdot y) \\cdot x\') + ((x \\cdot y) \\cdot y\') && \\text{(Distributive)} \\\\ &= ((x \\cdot x\') \\cdot y) + (x \\cdot (y \\cdot y\')) && \\text{(Assoc., Comm.)} \\\\ &= (0 \\cdot y) + (x \\cdot 0) = 0 + 0 = 0 && \\text{(Complement, Lemma 2, Identity)}. \\end{aligned}$$ ' +
      'Therefore by Lemma 1, <strong>$(x \\cdot y)\' = x\' + y\'$</strong>.<br><br>' +
      '• <strong>(ii) Proof of $(x + y)\' = x\' \\cdot y\'$:</strong> Verify both complement conditions for $u = x + y$ and $v = x\' \\cdot y\'$: ' +
      '$$\\begin{aligned} (x + y) + (x\' \\cdot y\') &= ((x + y) + x\') \\cdot ((x + y) + y\') && \\text{(Distributive)} \\\\ &= ((x + x\') + y) \\cdot (x + (y + y\')) && \\text{(Assoc., Comm.)} \\\\ &= (1 + y) \\cdot (x + 1) = 1 \\cdot 1 = 1 && \\text{(Complement, Lemma 2, Identity)}, \\end{aligned}$$ ' +
      '$$\\begin{aligned} (x + y) \\cdot (x\' \\cdot y\') &= (x \\cdot (x\' \\cdot y\')) + (y \\cdot (x\' \\cdot y\')) && \\text{(Distributive)} \\\\ &= ((x \\cdot x\') \\cdot y\') + ((y \\cdot y\') \\cdot x\') && \\text{(Assoc., Comm.)} \\\\ &= (0 \\cdot y\') + (0 \\cdot x\') = 0 + 0 = 0 && \\text{(Complement, Lemma 2, Identity)}. \\end{aligned}$$ ' +
      'Therefore by Lemma 1, <strong>$(x + y)\' = x\' \\cdot y\'$</strong>.<br><br>' +
      '<strong>(c) Equivalence relation checks [30 Marks]:</strong><br>' +
      '• <strong>(i) ${}_m R_n$ in $\\mathbb{Z}$ iff $mn > 0$:</strong><br>' +
      '1. <em>Reflexive?</em> <strong>NO.</strong> Take $m = 0 \\in \\mathbb{Z}$: then $m \\cdot m = 0 \\cdot 0 = 0 \\ngtr 0$, so $0$ is not related to $0$.<br>' +
      '2. <em>Symmetric?</em> Yes: $mn > 0 \\implies nm > 0$.<br>' +
      '3. <em>Transitive?</em> Yes: $mn > 0$ and $np > 0$ imply $m, n, p$ all have the same non-zero sign, so $mp > 0$.<br>' +
      'Since reflexivity fails at $0 \\in \\mathbb{Z}$, $R$ is <strong>NOT an equivalence relation</strong> on $\\mathbb{Z}$.<br><br>' +
      '• <strong>(ii) ${}_x R_y$ in $\\mathbb{R}$ iff $|x - y| \\le 4$:</strong><br>' +
      '1. <em>Reflexive?</em> Yes: $|x - x| = 0 \\le 4$ for all $x \\in \\mathbb{R}$.<br>' +
      '2. <em>Symmetric?</em> Yes: $|x - y| = |y - x| \\le 4$.<br>' +
      '3. <em>Transitive?</em> <strong>NO.</strong> Take $x = 0$, $y = 4$, $z = 8 \\in \\mathbb{R}$. Then $|0 - 4| = 4 \\le 4$ (so ${}_0 R_4$) and $|4 - 8| = 4 \\le 4$ (so ${}_4 R_8$), yet $|0 - 8| = 8 > 4$ (so $0$ is not related to $8$).<br>' +
      'Since transitivity fails, $R$ is <strong>NOT an equivalence relation</strong> on $\\mathbb{R}$.<br><br>' +
      '<strong>(d) Karnaugh map simplifications [20 Marks]:</strong><br>' +
      '• <strong>(i) $f(X, Y, Z, W) = X\'Y\'ZW + X\'Y\'ZW\' + XY\'Z\'W\' + XY\'ZW\'$:</strong><br>' +
      'The four minterms are $m_3\\,(0011)$, $m_2\\,(0010)$, $m_8\\,(1000)$, and $m_{10}\\,(1010)$.<br>' +
      '4-variable K-map (rows $XY$, columns $ZW$ in Gray code): ' +
      '$$\\begin{array}{c|cccc} XY \\backslash ZW & 00\\,(Z\'W\') & 01\\,(Z\'W) & 11\\,(ZW) & 10\\,(ZW\') \\\\ \\hline 00\\,(X\'Y\') & 0 & 0 & 1 & 1 \\\\ 01\\,(X\'Y) & 0 & 0 & 0 & 0 \\\\ 11\\,(XY) & 0 & 0 & 0 & 0 \\\\ 10\\,(XY\') & 1 & 0 & 0 & 1 \\end{array}$$' +
      'Essential prime implicants:<br>' +
      '1. Pair $\\{m_3, m_2\\}$ in row $00$ (cols $11, 10$): $X\'Y\'Z$ (essential, uniquely covers $m_3$).<br>' +
      '2. Wrap-around pair $\\{m_8, m_{10}\\}$ in row $10$ (cols $00, 10$): $XY\'W\'$ (essential, uniquely covers $m_8$).<br>' +
      '(The vertical wrap-around pair $\\{m_2, m_{10}\\} = Y\'ZW\'$ is redundant.)<br>' +
      'Minimized SOP: <strong>$f(X, Y, Z, W) = X\'Y\'Z + XY\'W\'$</strong> (equivalently $Y\'(X\'Z + XW\')$).<br><br>' +
      '• <strong>(ii) $f(X, Y, Z) = X\'Y\'Z\' + X\'Y\'Z + X\'YZ + XZ$:</strong><br>' +
      'Expand $XZ = XY\'Z + XYZ$, giving the five minterms $m_0\\,(000), m_1\\,(001), m_3\\,(011), m_5\\,(101), m_7\\,(111)$.<br>' +
      '3-variable K-map (rows $X$, columns $YZ$ in Gray code): ' +
      '$$\\begin{array}{c|cccc} X \\backslash YZ & 00\\,(Y\'Z\') & 01\\,(Y\'Z) & 11\\,(YZ) & 10\\,(YZ\') \\\\ \\hline 0\\,(X\') & 1 & 1 & 1 & 0 \\\\ 1\\,(X) & 0 & 1 & 1 & 0 \\end{array}$$' +
      'Essential prime implicants:<br>' +
      '1. Quad $\\{m_1, m_3, m_5, m_7\\}$ (middle two columns where $Z = 1$): $Z$.<br>' +
      '2. Pair $\\{m_0, m_1\\}$ (row $X = 0$, cols $00, 01$): $X\'Y\'$ (essential, uniquely covers $m_0$).<br>' +
      'Minimized SOP: <strong>$f(X, Y, Z) = X\'Y\' + Z$</strong>.'
  },
  {
    id: 'MA13-Q3',
    numberLabel: 'Q3',
    year: '13 Batch · August 2014',
    unit: 'Logic & Set Theory',
    section: 'Section A · Logic & Set Theory',
    layoutTag: 'Structured · Strong Induction, Nested Radicals, Pigeonhole Principle & Set Identities (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(d) on the Tribonacci inequality by strong induction, a nested square-root bound by induction, the pigeonhole principle on prime factorizations, and algebraic set proofs.',
    subParts: [
      {
        label: '(a)',
        marks: '30 Marks',
        text: 'Let the "Tribonacci sequence" be defined by $$T_1 = T_2 = T_3 = 1 \\quad \\text{and} \\quad T_n = T_{n-1} + T_{n-2} + T_{n-3} \\text{ for } n \\ge 4.$$ Prove that $T_n < 2^n$ for all $n \\in \\mathbb{N}$.'
      },
      {
        label: '(b)',
        marks: '30 Marks',
        text: 'Let $a > 0$, use mathematical induction to prove that $$\\sqrt{a + \\sqrt{a + \\sqrt{a + \\cdots + \\sqrt{a}}}} < \\frac{1 + \\sqrt{4a + 1}}{2}$$ (The square root sign appears $n$ times on the left hand side).'
      },
      {
        label: '(c)',
        marks: '20 Marks',
        text: 'Given any nine integers whose prime factors lie in the set $\\{3, 7, 11\\}$. Prove that there must be two whose product is a square.'
      },
      {
        label: '(d)',
        marks: '20 Marks',
        text: 'Show that without using Venn diagrams,'
      },
      {
        label: '(d)(i)',
        text: '$(A \\cap B) \\cup (A \\cap B\') \\cup (A\' \\cap B) = A \\cup B$'
      },
      {
        label: '(d)(ii)',
        text: '$(A \\cup B)\' = A\' \\cap B\'$'
      },
      {
        label: '(d)(iii)',
        text: '$A \\cup (A\' \\cap B) = A \\cup B$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), use Strong Induction with three base cases $n = 1, 2, 3$ and take $k \\ge 3$: then $T_{k+1} < 2^k + 2^{k-1} + 2^{k-2} = 7 \\cdot 2^{k-2} < 8 \\cdot 2^{k-2} = 2^{k+1}$.',
      'In (b), denote $L = \\frac{1 + \\sqrt{4a + 1}}{2} > 0$ and verify the key identity $L^2 = a + L$. That gives both the base case $\\sqrt{a} < \\sqrt{a + L} = L$ and the step $\\sqrt{a + x_k} < \\sqrt{a + L} = L$.',
      'In (c), write each integer as $3^{x_i} 7^{y_i} 11^{z_i}$ with $x_i, y_i, z_i \\in \\mathbb{Z}_{\\ge 0}$ and classify by the $2^3 = 8$ parity triples mod $2$. In (d), use set distributive/complement laws and element chasing.'
    ],
    exp:
      '<strong>(a) Strong Induction for the Tribonacci inequality $T_n < 2^n$ [30 Marks]:</strong><br>' +
      'Let $P(n)$ be the statement $T_n < 2^n$ for $n \\in \\mathbb{N} = \\{1, 2, 3, \\dots\\}$.<br>' +
      '• <em>Base cases ($n = 1, 2, 3$):</em><br>' +
      '– $n = 1$: $T_1 = 1 < 2 = 2^1$, so $P(1)$ holds.<br>' +
      '– $n = 2$: $T_2 = 1 < 4 = 2^2$, so $P(2)$ holds.<br>' +
      '– $n = 3$: $T_3 = 1 < 8 = 2^3$, so $P(3)$ holds.<br>' +
      '• <em>Strong inductive hypothesis:</em> Let $k \\ge 3$ be an integer and assume $P(m)$ holds for all integers $1 \\le m \\le k$. In particular (since $k - 2 \\ge 1$), $T_k < 2^k$, $T_{k-1} < 2^{k-1}$, and $T_{k-2} < 2^{k-2}$.<br>' +
      '• <em>Inductive step ($n = k + 1 \\ge 4$):</em> Using the recurrence and the strong inductive hypothesis: ' +
      '$$T_{k+1} = T_k + T_{k-1} + T_{k-2} < 2^k + 2^{k-1} + 2^{k-2} = 2^{k-2}(4 + 2 + 1) = 7 \\cdot 2^{k-2} < 8 \\cdot 2^{k-2} = 2^{k+1}.$$' +
      'Thus $P(k + 1)$ holds. By the Second Principle of Mathematical Induction, <strong>$T_n < 2^n$ for all $n \\in \\mathbb{N}$</strong>.<br><br>' +
      '<strong>(b) Induction for the nested radical bound [30 Marks]:</strong><br>' +
      'For $a > 0$, define $x_1 = \\sqrt{a}$ and $x_{n+1} = \\sqrt{a + x_n}$ for $n \\ge 1$, so $x_n$ is the left-hand side with $n$ square-root signs. Let $L = \\dfrac{1 + \\sqrt{4a + 1}}{2}$. Since $a > 0$, $L > 1 > 0$, and $L$ satisfies the quadratic identity: ' +
      '$$L^2 = \\frac{1 + 2\\sqrt{4a + 1} + (4a + 1)}{4} = \\frac{4a + 2 + 2\\sqrt{4a + 1}}{4} = a + \\frac{1 + \\sqrt{4a + 1}}{2} = a + L.$$' +
      '• <em>Base case ($n = 1$):</em> Since $L > 0$, we have $a < a + L = L^2$. Taking positive square roots gives $x_1 = \\sqrt{a} < L$, so the inequality holds for $n = 1$.<br>' +
      '• <em>Inductive step:</em> Assume $x_k < L$ for some integer $k \\ge 1$. Adding $a$ to both sides gives $a + x_k < a + L = L^2$. Since $\\sqrt{\\cdot}$ is strictly increasing on $(0, \\infty)$ and $L > 0$: ' +
      '$$x_{k+1} = \\sqrt{a + x_k} < \\sqrt{a + L} = \\sqrt{L^2} = L.$$' +
      'By mathematical induction, <strong>$x_n < \\dfrac{1 + \\sqrt{4a + 1}}{2}$ for all $n \\in \\mathbb{N}$</strong>.<br><br>' +
      '<strong>(c) Pigeonhole Principle proof [20 Marks]:</strong><br>' +
      'Let the nine positive integers be $n_1, n_2, \\dots, n_9$. Since every prime factor of each $n_i$ lies in $\\{3, 7, 11\\}$, by the Fundamental Theorem of Arithmetic each integer can be written uniquely as: ' +
      '$$n_i = 3^{x_i} \\cdot 7^{y_i} \\cdot 11^{z_i}, \\qquad x_i, y_i, z_i \\in \\mathbb{Z}_{\\ge 0}.$$' +
      'Assign to each $n_i$ its exponent parity triple $(x_i \\bmod 2,\\; y_i \\bmod 2,\\; z_i \\bmod 2) \\in \\{0, 1\\}^3$.<br>' +
      'Each of the three coordinates has $2$ possible parities (even $= 0$ or odd $= 1$), giving $2^3 = 8$ possible parity triples (pigeonholes). Since there are $9$ integers (pigeons) and $9 > 8$, by the <strong>Pigeonhole Principle</strong> at least two distinct integers $n_i$ and $n_j$ ($i \\neq j$) have the exact same parity triple.<br>' +
      'Consequently $x_i + x_j = 2u$, $y_i + y_j = 2v$, and $z_i + z_j = 2w$ for integers $u, v, w \\ge 0$, so: ' +
      '$$n_i n_j = 3^{2u} \\cdot 7^{2v} \\cdot 11^{2w} = \\left(3^u \\cdot 7^v \\cdot 11^w\\right)^2,$$' +
      'which is a <strong>perfect square</strong>.<br><br>' +
      '<strong>(d) Set-identity proofs without Venn diagrams [20 Marks]:</strong><br>' +
      'Let $U$ denote the universal set.<br>' +
      '• <strong>(i) $(A \\cap B) \\cup (A \\cap B\') \\cup (A\' \\cap B) = A \\cup B$:</strong> ' +
      '$$\\begin{aligned} (A \\cap B) \\cup (A \\cap B\') \\cup (A\' \\cap B) &= \\bigl(A \\cap (B \\cup B\')\\bigr) \\cup (A\' \\cap B) && \\text{(Distributive law)} \\\\ &= (A \\cap U) \\cup (A\' \\cap B) && \\text{(Complement law)} \\\\ &= A \\cup (A\' \\cap B) && \\text{(Identity law)} \\\\ &= (A \\cup A\') \\cap (A \\cup B) && \\text{(Distributive law)} \\\\ &= U \\cap (A \\cup B) = \\mathbf{A \\cup B} && \\text{(Complement, Identity)}. \\end{aligned}$$' +
      '• <strong>(ii) $(A \\cup B)\' = A\' \\cap B\'$:</strong> For any element $x \\in U$: ' +
      '$$\\begin{aligned} x \\in (A \\cup B)\' &\\iff x \\notin (A \\cup B) \\iff \\sim(x \\in A \\vee x \\in B) \\\\ &\\iff (\\sim(x \\in A)) \\wedge (\\sim(x \\in B)) && \\text{(Propositional De Morgan)} \\\\ &\\iff (x \\notin A) \\wedge (x \\notin B) \\iff x \\in A\' \\wedge x \\in B\' \\iff x \\in A\' \\cap B\'. \\end{aligned}$$' +
      'Since both sets contain the exact same elements, <strong>$(A \\cup B)\' = A\' \\cap B\'$</strong>.<br><br>' +
      '• <strong>(iii) $A \\cup (A\' \\cap B) = A \\cup B$:</strong> ' +
      '$$A \\cup (A\' \\cap B) = (A \\cup A\') \\cap (A \\cup B) = U \\cap (A \\cup B) = \\mathbf{A \\cup B}$$ ' +
      'using the Distributive, Complement, and Identity laws.'
  },

  // ============================================================================
  // SECTION B · REAL ANALYSIS (Q4–Q6 · 100 MARKS EACH)
  // ============================================================================
  {
    id: 'MA13-Q4',
    numberLabel: 'Q4',
    year: '13 Batch · August 2014',
    unit: 'Real Analysis',
    section: 'Section B · Real Analysis',
    layoutTag: 'Structured · Multiplicative Functions, One-Sided Limits & Limit of Absolute Value (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(c) on multiplicative functions on $\\mathbb{R}$, the $\\varepsilon$–$\\delta$ equivalence between a two-sided limit and matching one-sided limits, and continuity of the absolute value under limits.',
    subParts: [
      {
        label: '(a)',
        marks: '30 Marks',
        text: 'A function $f : \\mathbb{R} \\to \\mathbb{R}$ is said to be a multiplicative function if $$f(xy) = f(x) \\cdot f(y) \\qquad \\forall x, y \\in \\mathbb{R}.$$ For such a function $f$, prove that exactly one of the following two possibilities will occur:<br>i) $f$ is the zero function. That means $f(x) = 0 \\;\\; \\forall x \\in \\mathbb{R}$<br>ii) $f(1) = 1$'
      },
      {
        label: '(b)',
        marks: '50 Marks',
        text: 'Let $f$ be a real valued function. Prove that $\\displaystyle \\lim_{x \\to a} f(x)$ exists and $\\displaystyle \\lim_{x \\to a} f(x) = L$ if and only if both $\\displaystyle \\lim_{x \\to a^+} f(x)$ & $\\displaystyle \\lim_{x \\to a^-} f(x)$ exist and $$\\lim_{x \\to a^+} f(x) = L = \\lim_{x \\to a^-} f(x).$$'
      },
      {
        label: '(c)',
        marks: '20 Marks',
        text: 'Prove that $\\displaystyle \\lim_{x \\to a} f(x) = L \\Rightarrow \\lim_{x \\to a} |f(x)| = |L|$.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), substitute $x = y = 1$ to get $f(1) = (f(1))^2$, so $f(1) \\in \\{0, 1\\}$. If $f(1) = 0$, compute $f(x) = f(x \\cdot 1)$; do not forget to prove the two cases are mutually exclusive!',
      'In (b), split the punctured neighborhood $0 < |x - a| < \\delta$ into $(a - \\delta, a) \\cup (a, a + \\delta)$. For ($\\Leftarrow$), take $\\delta = \\min(\\delta_1, \\delta_2)$ from the two one-sided definitions.',
      'In (c), apply the reverse triangle inequality $\\bigl||f(x)| - |L|\\bigr| \\le |f(x) - L|$ so the exact same $\\delta > 0$ from $\\lim_{x \\to a} f(x) = L$ works.'
    ],
    exp:
      '<strong>(a) Dichotomy for multiplicative functions [30 Marks]:</strong><br>' +
      'Substitute $x = 1$ and $y = 1$ into $f(xy) = f(x) \\cdot f(y)$: ' +
      '$$f(1) = f(1 \\cdot 1) = f(1) \\cdot f(1) = (f(1))^2 \\implies f(1)\\bigl(f(1) - 1\\bigr) = 0.$$' +
      'Since $f(1) \\in \\mathbb{R}$, either $f(1) = 0$ or $f(1) = 1$.<br>' +
      '• <em>Case 1 ($f(1) = 0$):</em> For every $x \\in \\mathbb{R}$, ' +
      '$$f(x) = f(x \\cdot 1) = f(x) \\cdot f(1) = f(x) \\cdot 0 = 0.$$' +
      'Thus $f$ is the zero function, so possibility (i) occurs.<br>' +
      '• <em>Case 2 ($f(1) = 1$):</em> Possibility (ii) occurs directly.<br>' +
      '• <em>Mutual exclusivity:</em> Both (i) and (ii) cannot hold simultaneously, because if (i) holds then $f(1) = 0$, which contradicts $f(1) = 1$.<br>' +
      'Therefore <strong>exactly one of (i) $f(x) = 0\\;\\forall x \\in \\mathbb{R}$ or (ii) $f(1) = 1$ occurs</strong>.<br><br>' +
      '<strong>(b) Two-sided limit iff matching one-sided limits [50 Marks]:</strong><br>' +
      '• <strong>($\\Rightarrow$) Assume $\\lim_{x \\to a} f(x) = L$:</strong><br>' +
      'Let $\\varepsilon > 0$ be given. By definition of the two-sided limit, there exists $\\delta > 0$ such that: ' +
      '$$0 < |x - a| < \\delta \\implies |f(x) - L| < \\varepsilon.$$' +
      '1. For any $x$ with $a < x < a + \\delta$, we have $0 < x - a < \\delta$, hence $0 < |x - a| < \\delta$, and therefore $|f(x) - L| < \\varepsilon$. Thus $\\lim_{x \\to a^+} f(x)$ exists and equals $L$.<br>' +
      '2. For any $x$ with $a - \\delta < x < a$, we have $-\\delta < x - a < 0$, hence $0 < |x - a| < \\delta$, and therefore $|f(x) - L| < \\varepsilon$. Thus $\\lim_{x \\to a^-} f(x)$ exists and equals $L$.<br>' +
      'Hence both one-sided limits exist and $\\lim_{x \\to a^+} f(x) = L = \\lim_{x \\to a^-} f(x)$.<br><br>' +
      '• <strong>($\\Leftarrow$) Assume $\\lim_{x \\to a^+} f(x) = L$ and $\\lim_{x \\to a^-} f(x) = L$:</strong><br>' +
      'Let $\\varepsilon > 0$ be given.<br>' +
      '– From $\\lim_{x \\to a^+} f(x) = L$, there exists $\\delta_1 > 0$ such that $a < x < a + \\delta_1 \\implies |f(x) - L| < \\varepsilon$.<br>' +
      '– From $\\lim_{x \\to a^-} f(x) = L$, there exists $\\delta_2 > 0$ such that $a - \\delta_2 < x < a \\implies |f(x) - L| < \\varepsilon$.<br>' +
      'Set $\\delta = \\min(\\delta_1, \\delta_2) > 0$. Suppose $0 < |x - a| < \\delta$. Then either:<br>' +
      '– $x > a$, so $a < x < a + \\delta \\le a + \\delta_1 \\implies |f(x) - L| < \\varepsilon$, or<br>' +
      '– $x < a$, so $a - \\delta_2 \\le a - \\delta < x < a \\implies |f(x) - L| < \\varepsilon$.<br>' +
      'In both cases $|f(x) - L| < \\varepsilon$, so <strong>$\\lim_{x \\to a} f(x)$ exists and equals $L$</strong>.<br><br>' +
      '<strong>(c) Proof that $\\lim_{x \\to a} f(x) = L \\Rightarrow \\lim_{x \\to a} |f(x)| = |L|$ [20 Marks]:</strong><br>' +
      'Recall the reverse triangle inequality: for all $u, v \\in \\mathbb{R}$, $\\bigl||u| - |v|\\bigr| \\le |u - v|$.<br>' +
      '(<em>Quick check:</em> $|u| = |(u - v) + v| \\le |u - v| + |v| \\implies |u| - |v| \\le |u - v|$, and symmetrically $|v| - |u| \\le |u - v|$.)<br>' +
      'Let $\\varepsilon > 0$ be given. Since $\\lim_{x \\to a} f(x) = L$, there exists $\\delta > 0$ such that for all $x$ with $0 < |x - a| < \\delta$, $|f(x) - L| < \\varepsilon$.<br>' +
      'For the same $\\delta > 0$, whenever $0 < |x - a| < \\delta$: ' +
      '$$\\bigl||f(x)| - |L|\\bigr| \\le |f(x) - L| < \\varepsilon.$$' +
      'Therefore <strong>$\\lim_{x \\to a} |f(x)| = |L|$</strong>.'
  },
  {
    id: 'MA13-Q5',
    numberLabel: 'Q5',
    year: '13 Batch · August 2014',
    unit: 'Real Analysis',
    section: 'Section B · Real Analysis',
    layoutTag: 'Structured · Scaling Continuity & Carathéodory Differentiability Theorem (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a) and (b) on continuity under argument scaling at the origin and Carathéodory\'s characterization of differentiability at a point.',
    subParts: [
      {
        label: '(a)',
        marks: '40 Marks',
        text: 'Let $f : \\mathbb{R} \\to \\mathbb{R}$ be such that $f$ is continuous at $x = 0$. For any $r \\in \\mathbb{R}$, define $$g(x) = f(rx) \\qquad \\forall x \\in \\mathbb{R}.$$ Prove that $g$ is also continuous at $x = 0$.'
      },
      {
        label: '(b)',
        marks: '60 Marks',
        text: 'Let $f$ be defined on an open interval $I$ and let $a \\in I$. Prove that $f$ is differentiable at $x = a$ if and only if there is a function $g$ defined on $I$ such that $g$ is continuous at $x = a$ and $$f(x) - f(a) = (x - a)g(x) \\qquad \\forall x \\in I.$$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), split into $r = 0$ (where $g(x) = f(0)$ is constant!) and $r \\neq 0$ (where given $\\delta_1 > 0$ for $f$ at $0$, choose $\\delta = \\delta_1 / |r| > 0$). Do not divide by $|r|$ without handling $r = 0$!',
      'In (b) ($\\Rightarrow$), define $g(x) = \\frac{f(x) - f(a)}{x - a}$ for $x \\neq a$ and $g(a) = f\'(a)$, then check both the factorization at $x = a$ and $\\lim_{x \\to a} g(x) = g(a)$.',
      'In (b) ($\\Leftarrow$), divide $f(x) - f(a) = (x - a)g(x)$ by $x - a \\neq 0$ for $x \\in I \\setminus \\{a\\}$ and take $\\lim_{x \\to a}$ using continuity of $g$ at $a$ to obtain $f\'(a) = g(a)$.'
    ],
    exp:
      '<strong>(a) Continuity of $g(x) = f(rx)$ at $x = 0$ [40 Marks]:</strong><br>' +
      'Note that $g(0) = f(r \\cdot 0) = f(0)$. Let $\\varepsilon > 0$ be given.<br>' +
      '• <em>Case 1 ($r = 0$):</em> Then $g(x) = f(0)$ for all $x \\in \\mathbb{R}$. Choosing any $\\delta > 0$ (e.g. $\\delta = 1$), whenever $|x - 0| < \\delta$ we have: ' +
      '$$|g(x) - g(0)| = |f(0) - f(0)| = 0 < \\varepsilon.$$' +
      '• <em>Case 2 ($r \\neq 0$):</em> Since $f$ is continuous at $0$, there exists $\\delta_1 > 0$ such that for all $u \\in \\mathbb{R}$, ' +
      '$$|u - 0| < \\delta_1 \\implies |f(u) - f(0)| < \\varepsilon.$$' +
      'Now define $\\delta = \\dfrac{\\delta_1}{|r|} > 0$. For every $x \\in \\mathbb{R}$ with $|x - 0| < \\delta$, we have $|rx| = |r|\\,|x| < |r| \\cdot \\dfrac{\\delta_1}{|r|} = \\delta_1$, and therefore: ' +
      '$$|g(x) - g(0)| = |f(rx) - f(0)| < \\varepsilon.$$' +
      'In both cases, <strong>$g$ is continuous at $x = 0$</strong>.<br><br>' +
      '<strong>(b) Carathéodory\'s characterization of differentiability [60 Marks]:</strong><br>' +
      '• <strong>($\\Rightarrow$) Assume $f$ is differentiable at $x = a$:</strong><br>' +
      'Then $f\'(a) = \\displaystyle \\lim_{x \\to a} \\frac{f(x) - f(a)}{x - a}$ exists as a finite real number. Define $g : I \\to \\mathbb{R}$ by: ' +
      '$$g(x) = \\begin{cases} \\dfrac{f(x) - f(a)}{x - a}, & x \\in I \\setminus \\{a\\} \\\\[6pt] f\'(a), & x = a \\end{cases}.$$' +
      '1. <em>Identity check on $I$:</em> For $x \\in I \\setminus \\{a\\}$, $(x - a)g(x) = (x - a)\\cdot\\dfrac{f(x) - f(a)}{x - a} = f(x) - f(a)$. For $x = a$, $(a - a)g(a) = 0 = f(a) - f(a)$. Hence $f(x) - f(a) = (x - a)g(x)$ for all $x \\in I$.<br>' +
      '2. <em>Continuity of $g$ at $x = a$:</em> Because $g(x) = \\dfrac{f(x) - f(a)}{x - a}$ for all $x \\in I \\setminus \\{a\\}$, ' +
      '$$\\lim_{x \\to a} g(x) = \\lim_{x \\to a} \\frac{f(x) - f(a)}{x - a} = f\'(a) = g(a).$$' +
      'Thus $g$ is defined on $I$, continuous at $x = a$, and satisfies $f(x) - f(a) = (x - a)g(x)$ on $I$.<br><br>' +
      '• <strong>($\\Leftarrow$) Assume there exists $g : I \\to \\mathbb{R}$ continuous at $x = a$ with $f(x) - f(a) = (x - a)g(x)\\;\\forall x \\in I$:</strong><br>' +
      'For every $x \\in I$ with $x \\neq a$, divide both sides by $x - a \\neq 0$: ' +
      '$$\\frac{f(x) - f(a)}{x - a} = g(x).$$' +
      'Taking the limit as $x \\to a$ (since $a$ is an interior point of the open interval $I$) and using the continuity of $g$ at $x = a$: ' +
      '$$\\lim_{x \\to a} \\frac{f(x) - f(a)}{x - a} = \\lim_{x \\to a} g(x) = g(a) \\in \\mathbb{R}.$$' +
      'Because this limit exists and is finite, <strong>$f$ is differentiable at $x = a$</strong> (with $f\'(a) = g(a)$).'
  },
  {
    id: 'MA13-Q6',
    numberLabel: 'Q6',
    year: '13 Batch · August 2014',
    unit: 'Real Analysis',
    section: 'Section B · Real Analysis',
    layoutTag: 'Structured · Divergent p-Series, Series Counterexamples & Taylor Series of cos(4x) (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(c) on divergence of $p$-series for $q \\le 1$, proving or disproving series implications, and computing the Maclaurin/Taylor expansion of $\\cos 4x$ up to $x^6$.',
    subParts: [
      {
        label: '(a)',
        marks: '35 Marks',
        text: 'Let $q \\in \\mathbb{Q} \\cap (-\\infty, 1]$,<br>Prove that $\\displaystyle \\sum_{n=1}^{\\infty} \\frac{1}{n^q}$ is divergent.'
      },
      {
        label: '(b)',
        text: 'Prove or disprove the following claims.'
      },
      {
        label: '(b)(i)',
        marks: '20 Marks',
        text: '$\\sum a_n$ is convergent $\\Rightarrow \\sum a_n^2$ is convergent'
      },
      {
        label: '(b)(ii)',
        marks: '20 Marks',
        text: '$\\sum a_n$ is convergent with $a_n > 0 \\;\\; \\forall n \\Rightarrow \\sum \\sqrt{a_n}$ is convergent'
      },
      {
        label: '(c)',
        marks: '25 Marks',
        text: 'Obtain the Taylor series of $\\cos 4x$ about $x = 0$ up to the term in $x^6$. You can assume that $\\cos 4x$ is infinitely many times differentiable.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), split into $q \\le 0$ (where $1/n^q \\ge 1 \\not\\to 0$, so the $n$-th Term Divergence Test applies immediately) and $0 < q \\le 1$ (where $1/n^q \\ge 1/n$, so compare with the divergent harmonic series $\\sum 1/n$).',
      'In (b), BOTH claims are FALSE! For (i), use a conditionally convergent alternating series $a_n = (-1)^{n-1}/\\sqrt{n}$ whose squares give $\\sum 1/n$. For (ii), use $a_n = 1/n^2 > 0$.',
      'In (c), differentiate $f(x) = \\cos 4x$ up to $f^{(6)}(x)$ (each differentiation multiplies by $4$, odd derivatives vanish at $0$), then substitute into $\\sum_{k=0}^{6} \\frac{f^{(k)}(0)}{k!}x^k$.'
    ],
    exp:
      '<strong>(a) Divergence of $\\sum_{n=1}^{\\infty} \\frac{1}{n^q}$ for $q \\in \\mathbb{Q} \\cap (-\\infty, 1]$ [35 Marks]:</strong><br>' +
      'Split into two exhaustive cases:<br>' +
      '• <em>Case 1 ($q \\le 0$):</em> Since $-q \\ge 0$, for every integer $n \\ge 1$ we have $\\dfrac{1}{n^q} = n^{-q} \\ge 1$. Hence $\\displaystyle \\lim_{n \\to \\infty} \\frac{1}{n^q} \\neq 0$ (it equals $1$ when $q = 0$ and $+\\infty$ when $q < 0$). By the <strong>$n$-th Term Divergence Test</strong>, $\\sum_{n=1}^{\\infty} \\frac{1}{n^q}$ diverges.<br>' +
      '• <em>Case 2 ($0 < q \\le 1$):</em> First note that the harmonic series $\\sum_{n=1}^{\\infty} \\frac{1}{n}$ diverges. (<em>Proof by dyadic grouping:</em> For each $k \\ge 1$, the partial sum $S_{2^k}$ satisfies ' +
      '$$S_{2^k} = 1 + \\frac{1}{2} + \\left(\\frac{1}{3} + \\frac{1}{4}\\right) + \\cdots + \\left(\\frac{1}{2^{k-1}+1} + \\cdots + \\frac{1}{2^k}\\right) \\ge 1 + \\frac{1}{2} + \\frac{2}{4} + \\cdots + \\frac{2^{k-1}}{2^k} = 1 + \\frac{k}{2} \\to \\infty,$$' +
      'or equivalently by the Integral Test on $f(x) = 1/x$ over $[1, \\infty)$.)<br>' +
      'Now for $0 < q \\le 1$ and every $n \\ge 1$, $n^q \\le n^1 = n$, so $\\dfrac{1}{n^q} \\ge \\dfrac{1}{n} > 0$. By the <strong>Direct Comparison Test</strong>, $\\sum_{n=1}^{\\infty} \\frac{1}{n^q}$ diverges.<br>' +
      '(<em>Note:</em> One cannot apply the Integral Test directly to $q \\le 0$ because $x^{-q}$ is not decreasing for $q \\le 0$; splitting $q \\le 0$ and $0 < q \\le 1$ makes the proof completely rigorous.)<br>' +
      'Hence <strong>$\\sum_{n=1}^{\\infty} \\frac{1}{n^q}$ is divergent for all $q \\in \\mathbb{Q} \\cap (-\\infty, 1]$</strong>.<br><br>' +
      '<strong>(b)(i) Claim: $\\sum a_n$ convergent $\\Rightarrow \\sum a_n^2$ convergent [20 Marks]:</strong><br>' +
      '<strong>FALSE (Disproved).</strong><br>' +
      '<em>Counterexample:</em> Let $a_n = \\dfrac{(-1)^{n-1}}{\\sqrt{n}}$ for $n \\ge 1$.<br>' +
      '– The sequence $b_n = \\dfrac{1}{\\sqrt{n}} > 0$ is strictly decreasing and $\\lim_{n \\to \\infty} \\dfrac{1}{\\sqrt{n}} = 0$, so $\\sum_{n=1}^{\\infty} a_n$ converges by the Alternating Series (Leibniz) Test.<br>' +
      '– However, $a_n^2 = \\dfrac{1}{n}$, and $\\sum_{n=1}^{\\infty} \\dfrac{1}{n}$ is the harmonic series, which diverges.<br>' +
      'Therefore the implication is <strong>false</strong>.<br><br>' +
      '<strong>(b)(ii) Claim: $\\sum a_n$ convergent with $a_n > 0\\;\\forall n \\Rightarrow \\sum \\sqrt{a_n}$ convergent [20 Marks]:</strong><br>' +
      '<strong>FALSE (Disproved).</strong><br>' +
      '<em>Counterexample:</em> Let $a_n = \\dfrac{1}{n^2} > 0$ for $n \\ge 1$.<br>' +
      '– $\\sum_{n=1}^{\\infty} \\dfrac{1}{n^2}$ is a convergent $p$-series ($p = 2 > 1$).<br>' +
      '– However, $\\sqrt{a_n} = \\dfrac{1}{n}$, and $\\sum_{n=1}^{\\infty} \\dfrac{1}{n}$ diverges.<br>' +
      'Therefore the implication is <strong>false</strong>.<br><br>' +
      '<strong>(c) Taylor series of $f(x) = \\cos 4x$ about $x = 0$ up to $x^6$ [25 Marks]:</strong><br>' +
      'Compute derivatives of $f(x) = \\cos 4x$ and evaluate at $x = 0$:<br>' +
      '• $f(x) = \\cos 4x \\implies f(0) = 1$<br>' +
      '• $f\'(x) = -4\\sin 4x \\implies f\'(0) = 0$<br>' +
      '• $f\'\'(x) = -16\\cos 4x \\implies f\'\'(0) = -16$<br>' +
      '• $f^{(3)}(x) = 64\\sin 4x \\implies f^{(3)}(0) = 0$<br>' +
      '• $f^{(4)}(x) = 256\\cos 4x \\implies f^{(4)}(0) = 256$<br>' +
      '• $f^{(5)}(x) = -1024\\sin 4x \\implies f^{(5)}(0) = 0$<br>' +
      '• $f^{(6)}(x) = -4096\\cos 4x \\implies f^{(6)}(0) = -4096$.<br>' +
      'Substitute into the Taylor (Maclaurin) expansion $\\sum_{k=0}^{6} \\dfrac{f^{(k)}(0)}{k!} x^k$: ' +
      '$$\\cos 4x = 1 + 0\\cdot x - \\frac{16}{2!}x^2 + 0\\cdot x^3 + \\frac{256}{4!}x^4 + 0\\cdot x^5 - \\frac{4096}{6!}x^6 + \\cdots$$' +
      'Simplifying $2! = 2$, $4! = 24$, and $6! = 720$: ' +
      '$$\\cos 4x = \\mathbf{1 - 8x^2 + \\frac{32}{3}x^4 - \\frac{256}{45}x^6} + \\cdots.$$'
  },

  // ============================================================================
  // SECTION C · VECTORS AND MATRICES (Q7–Q9 · 100 MARKS EACH)
  // ============================================================================
  {
    id: 'MA13-Q7',
    numberLabel: 'Q7',
    year: '13 Batch · August 2014',
    unit: 'Vectors',
    section: 'Section C · Vectors & Matrices',
    layoutTag: 'Structured · Orthogonal Vectors, Section Formula, Non-Collinearity & Plane Equation (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(c) on perpendicular vectors via the dot product, internal division of a diagonal and collinearity testing in 3D, and finding the equation of a plane containing a line and a point.',
    subParts: [
      {
        label: '(a)',
        marks: '25 Marks',
        text: 'Two vectors are defined as $V_1 = 3\\underline{i} + \\underline{j} + 8\\underline{k}$ and $V_2 = 4\\underline{i} + 10\\underline{j} + 3a\\underline{k}$ where $a$ is a constant. Calculate $a$ given that the two vectors are perpendicular.'
      },
      {
        label: '(b)',
        text: 'Quadrilateral $PQRS$ has vertices $P \\equiv (0, 1, 4),\\; Q \\equiv (3, 6, 1),\\; R \\equiv (9, -5, -1),\\; S \\equiv (7, -6, -3)$. $T$ is a point on the diagonal $PR$. Given that $PT : TR = 2 : 1$,'
      },
      {
        label: '(b)(i)',
        marks: '25 Marks',
        text: 'Obtain the position vector of $T$.'
      },
      {
        label: '(b)(ii)',
        marks: '25 Marks',
        text: 'Prove that $Q, T$ and $S$ do not lie on a straight line.'
      },
      {
        label: '(c)',
        marks: '25 Marks',
        text: 'Let $L$ be the line in space with symmetric equation: $$\\frac{x + 4}{2} = \\frac{y - 6}{-1} = \\frac{z - 7}{2}$$ and $A$ be the point $(0, 4, 1)$ in space. Find the equation of the plane containing $L$ and $A$.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), perpendicular vectors satisfy $V_1 \\cdot V_2 = 0$: expand $3(4) + 1(10) + 8(3a) = 0$ and solve for $a$.',
      'In (b)(i), apply the internal section formula $\\overrightarrow{OT} = \\frac{1\\cdot\\overrightarrow{OP} + 2\\cdot\\overrightarrow{OR}}{2 + 1}$. In (b)(ii), compare component ratios of $\\overrightarrow{QT}$ and $\\overrightarrow{QS}$ (or check $\\overrightarrow{QT} \\times \\overrightarrow{QS} \\neq \\underline{0}$).',
      'In (c), read a point $B(-4, 6, 7)$ and direction vector $\\underline{d} = (2, -1, 2)$ directly from $L$, form $\\overrightarrow{BA} = (4, -2, -6)$, and take $\\underline{n} = \\underline{d} \\times \\overrightarrow{BA}$.'
    ],
    exp:
      '<strong>(a) Value of $a$ for perpendicular vectors [25 Marks]:</strong><br>' +
      'Since $V_1 \\perp V_2$, their scalar (dot) product is zero: ' +
      '$$V_1 \\cdot V_2 = (3)(4) + (1)(10) + (8)(3a) = 12 + 10 + 24a = 22 + 24a = 0.$$' +
      'Solving gives $24a = -22$, so <strong>$a = -\\dfrac{11}{12}$</strong>.<br><br>' +
      '<strong>(b)(i) Position vector of $T$ [25 Marks]:</strong><br>' +
      'Since $T$ divides the segment $PR$ internally in the ratio $PT : TR = 2 : 1$, the section formula gives: ' +
      '$$\\overrightarrow{OT} = \\frac{1\\cdot\\overrightarrow{OP} + 2\\cdot\\overrightarrow{OR}}{2 + 1} = \\frac{(0, 1, 4) + 2(9, -5, -1)}{3} = \\frac{(18, -9, 2)}{3} = \\left(6, -3, \\frac{2}{3}\\right).$$' +
      'Hence the position vector of $T$ is <strong>$\\overrightarrow{OT} = 6\\underline{i} - 3\\underline{j} + \\dfrac{2}{3}\\underline{k}$</strong>.<br><br>' +
      '<strong>(b)(ii) Proof that $Q, T,$ and $S$ are not collinear [25 Marks]:</strong><br>' +
      'Compute the displacement vectors $\\overrightarrow{QT}$ and $\\overrightarrow{QS}$: ' +
      '$$\\overrightarrow{QT} = \\overrightarrow{OT} - \\overrightarrow{OQ} = \\left(6 - 3,\\; -3 - 6,\\; \\frac{2}{3} - 1\\right) = \\left(3, -9, -\\frac{1}{3}\\right),$$' +
      '$$\\overrightarrow{QS} = \\overrightarrow{OS} - \\overrightarrow{OQ} = (7 - 3,\\; -6 - 6,\\; -3 - 1) = (4, -12, -4).$$' +
      'If $Q, T,$ and $S$ lay on a straight line, there would exist a scalar $\\lambda \\in \\mathbb{R}$ with $\\overrightarrow{QS} = \\lambda\\overrightarrow{QT}$. Comparing components:<br>' +
      '• $x$-component: $\\lambda = \\dfrac{4}{3}$,<br>' +
      '• $y$-component: $\\lambda = \\dfrac{-12}{-9} = \\dfrac{4}{3}$,<br>' +
      '• $z$-component: $\\lambda = \\dfrac{-4}{-1/3} = 12 \\neq \\dfrac{4}{3}$.<br>' +
      '(Equivalently, $\\overrightarrow{QT} \\times \\overrightarrow{QS} = 32\\underline{i} + \\dfrac{32}{3}\\underline{j} \\neq \\underline{0}$.)<br>' +
      'Since no single scalar $\\lambda$ satisfies all three components, $\\overrightarrow{QT}$ and $\\overrightarrow{QS}$ are not parallel, so <strong>$Q, T,$ and $S$ do not lie on a straight line</strong>.<br><br>' +
      '<strong>(c) Equation of the plane containing $L$ and $A$ [25 Marks]:</strong><br>' +
      'From the symmetric equation $\\dfrac{x + 4}{2} = \\dfrac{y - 6}{-1} = \\dfrac{z - 7}{2}$, the line $L$ passes through $B(-4, 6, 7)$ with direction vector $\\underline{d} = 2\\underline{i} - \\underline{j} + 2\\underline{k}$.<br>' +
      'The vector from $B$ to $A(0, 4, 1)$ lies in the plane: ' +
      '$$\\overrightarrow{BA} = (0 - (-4),\\; 4 - 6,\\; 1 - 7) = 4\\underline{i} - 2\\underline{j} - 6\\underline{k}.$$' +
      'A normal vector to the plane is: ' +
      '$$\\underline{n} = \\underline{d} \\times \\overrightarrow{BA} = \\begin{vmatrix} \\underline{i} & \\underline{j} & \\underline{k} \\\\ 2 & -1 & 2 \\\\ 4 & -2 & -6 \\end{vmatrix} = (6 + 4)\\underline{i} - (-12 - 8)\\underline{j} + (-4 + 4)\\underline{k} = 10\\underline{i} + 20\\underline{j} + 0\\underline{k}.$$' +
      'Scaling out $10$ gives the simplified normal $\\underline{n}_0 = (1, 2, 0)$. Using point $A(0, 4, 1)$: ' +
      '$$1(x - 0) + 2(y - 4) + 0(z - 1) = 0 \\implies \\mathbf{x + 2y = 8}.$$' +
      '(<em>Verification:</em> $A(0, 4, 1)$ gives $0 + 8 = 8$; any point $(-4 + 2t,\\; 6 - t,\\; 7 + 2t)$ on $L$ gives $(-4 + 2t) + 2(6 - t) = 8$ identically.)'
  },
  {
    id: 'MA13-Q8',
    numberLabel: 'Q8',
    year: '13 Batch · August 2014',
    unit: 'Matrices',
    section: 'Section C · Vectors & Matrices',
    layoutTag: 'Structured · Adjoint, Matrix Inverse & Kirchhoff Circuit Linear System (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a) and (b) on finding the adjoint and inverse of a symmetric $3 \\times 3$ matrix $D$ and applying $D^{-1}$ to solve Kirchhoff\'s voltage equations for loop currents $I_1, I_2, I_3$.',
    subParts: [
      {
        label: '(a)',
        text: 'For the matrix $$D = \\begin{pmatrix} 3 & -1 & -1 \\\\ -1 & 3 & -1 \\\\ -1 & -1 & 3 \\end{pmatrix}$$ Find:'
      },
      {
        label: '(a)(i)',
        marks: '45 Marks',
        text: 'Adjoint of $D$'
      },
      {
        label: '(a)(ii)',
        marks: '25 Marks',
        text: 'Inverse of $D$'
      },
      {
        label: '(b)',
        marks: '30 Marks',
        text: 'A network of resistors and batteries is described by the Kirchhoff voltage equations in Matrix form as given below. $$\\begin{pmatrix} 3 & -1 & -1 \\\\ -1 & 3 & -1 \\\\ -1 & -1 & 3 \\end{pmatrix}\\begin{pmatrix} I_1 \\\\ I_2 \\\\ I_3 \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ 4 \\\\ -2 \\end{pmatrix}$$ Using above results solve the system for $I_1, I_2, I_3$.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a)(i), because $D$ is symmetric with identical diagonal entries $3$ and off-diagonal entries $-1$, every diagonal cofactor equals $3(3) - (-1)(-1) = 8$ and every off-diagonal cofactor equals $+4$!',
      'In (a)(ii), compute $\\det D = 3(8) - (-1)(-4) + (-1)(4) = 16$ (or multiply $D \\cdot \\operatorname{adj}(D) = 16I$), then divide $\\operatorname{adj}(D)$ by $\\det D = 16$.',
      'In (b), multiply $(I_1, I_2, I_3)^T = D^{-1}(5, 4, -2)^T$ using $D^{-1} = \\frac{1}{4}\\begin{pmatrix} 2 & 1 & 1 \\\\ 1 & 2 & 1 \\\\ 1 & 1 & 2 \\end{pmatrix}$, and substitute back to verify.'
    ],
    exp:
      '<strong>(a)(i) Adjoint of $D$ [45 Marks]:</strong><br>' +
      'Compute all nine cofactors $C_{ij} = (-1)^{i+j} M_{ij}$ of $D = \\begin{pmatrix} 3 & -1 & -1 \\\\ -1 & 3 & -1 \\\\ -1 & -1 & 3 \\end{pmatrix}$:<br>' +
      '• $C_{11} = +\\begin{vmatrix} 3 & -1 \\\\ -1 & 3 \\end{vmatrix} = 9 - 1 = 8$, $\\quad C_{12} = -\\begin{vmatrix} -1 & -1 \\\\ -1 & 3 \\end{vmatrix} = -(-3 - 1) = 4$, $\\quad C_{13} = +\\begin{vmatrix} -1 & 3 \\\\ -1 & -1 \\end{vmatrix} = 1 + 3 = 4$.<br>' +
      '• $C_{21} = -\\begin{vmatrix} -1 & -1 \\\\ -1 & 3 \\end{vmatrix} = -(-3 - 1) = 4$, $\\quad C_{22} = +\\begin{vmatrix} 3 & -1 \\\\ -1 & 3 \\end{vmatrix} = 9 - 1 = 8$, $\\quad C_{23} = -\\begin{vmatrix} 3 & -1 \\\\ -1 & -1 \\end{vmatrix} = -(-3 - 1) = 4$.<br>' +
      '• $C_{31} = +\\begin{vmatrix} -1 & -1 \\\\ 3 & -1 \\end{vmatrix} = 1 + 3 = 4$, $\\quad C_{32} = -\\begin{vmatrix} 3 & -1 \\\\ -1 & -1 \\end{vmatrix} = -(-3 - 1) = 4$, $\\quad C_{33} = +\\begin{vmatrix} 3 & -1 \\\\ -1 & 3 \\end{vmatrix} = 9 - 1 = 8$.<br>' +
      'Taking the transpose of the cofactor matrix $C$ (which is symmetric): ' +
      '$$\\mathbf{\\operatorname{adj}(D) = C^T = \\begin{pmatrix} 8 & 4 & 4 \\\\ 4 & 8 & 4 \\\\ 4 & 4 & 8 \\end{pmatrix}}.$$' +
      '<strong>(a)(ii) Inverse of $D$ [25 Marks]:</strong><br>' +
      'Compute the determinant along the first row using the cofactors already found: ' +
      '$$\\det(D) = 3 C_{11} + (-1) C_{12} + (-1) C_{13} = 3(8) - 4 - 4 = 24 - 8 = 16 \\neq 0.$$' +
      'Hence $D$ is invertible and: ' +
      '$$\\mathbf{D^{-1} = \\frac{1}{\\det(D)}\\operatorname{adj}(D) = \\frac{1}{16}\\begin{pmatrix} 8 & 4 & 4 \\\\ 4 & 8 & 4 \\\\ 4 & 4 & 8 \\end{pmatrix} = \\frac{1}{4}\\begin{pmatrix} 2 & 1 & 1 \\\\ 1 & 2 & 1 \\\\ 1 & 1 & 2 \\end{pmatrix}}.$$' +
      '<strong>(b) Solution of Kirchhoff\'s voltage equations [30 Marks]:</strong><br>' +
      'Since $D\\mathbf{I} = \\mathbf{b}$ with $\\mathbf{b} = (5, 4, -2)^T$, pre-multiplying by $D^{-1}$ yields: ' +
      '$$\\begin{pmatrix} I_1 \\\\ I_2 \\\\ I_3 \\end{pmatrix} = D^{-1}\\begin{pmatrix} 5 \\\\ 4 \\\\ -2 \\end{pmatrix} = \\frac{1}{4}\\begin{pmatrix} 2 & 1 & 1 \\\\ 1 & 2 & 1 \\\\ 1 & 1 & 2 \\end{pmatrix}\\begin{pmatrix} 5 \\\\ 4 \\\\ -2 \\end{pmatrix} = \\frac{1}{4}\\begin{pmatrix} 10 + 4 - 2 \\\\ 5 + 8 - 2 \\\\ 5 + 4 - 4 \\end{pmatrix} = \\frac{1}{4}\\begin{pmatrix} 12 \\\\ 11 \\\\ 5 \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ 11/4 \\\\ 5/4 \\end{pmatrix}.$$' +
      'Therefore <strong>$I_1 = 3,\\; I_2 = \\dfrac{11}{4}\\;(2.75),\\; I_3 = \\dfrac{5}{4}\\;(1.25)$</strong>.<br>' +
      '(<em>Check:</em> $3(3) - \\frac{11}{4} - \\frac{5}{4} = 9 - 4 = 5$; $-3 + \\frac{33}{4} - \\frac{5}{4} = -3 + 7 = 4$; $-3 - \\frac{11}{4} + \\frac{15}{4} = -3 + 1 = -2$.)'
  },
  {
    id: 'MA13-Q9',
    numberLabel: 'Q9',
    year: '13 Batch · August 2014',
    unit: 'Matrices',
    section: 'Section C · Vectors & Matrices',
    layoutTag: 'Structured · Row Echelon Form, Consistency & Parametric Linear System (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(c) on reducing a $3 \\times 4$ matrix to row echelon form, testing consistency of the corresponding linear system, and finding the singular parameter $k$ and general solution set.',
    subParts: [
      {
        label: '(a)',
        marks: '30 Marks',
        text: 'Obtain the row echelon form of the matrix $$\\begin{pmatrix} 3 & 5 & 5 & 0 \\\\ 2 & 6 & -2 & -4 \\\\ 3 & 7 & 1 & -2 \\end{pmatrix}$$'
      },
      {
        label: '(b)',
        marks: '25 Marks',
        text: 'Determine whether the following system is consistent or inconsistent. $$\\begin{aligned} 3x + 5y + 5z &= 0 \\\\ 2x + 6y - 2z &= -4 \\\\ 3x + 7y + z &= -2 \\end{aligned}$$'
      },
      {
        label: '(c)',
        marks: '45 Marks',
        text: 'Find the value of $k$ such that the system, $$\\begin{aligned} 2x - y - z &= 3 \\\\ -4x + 7y + 3z &= -5 \\\\ kx + y - z &= 5 \\end{aligned}$$ does not have a uniquely defined solution and find the set of solutions in that case.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), simplify first with $R_3 \\leftarrow R_3 - R_1$ and $R_2 \\leftarrow \\frac{1}{2}R_2$, then swap rows to get clean integer pivots: the last row reduces to $(0,\\; 0,\\; 0,\\; 1)$.',
      'In (b), notice that the system\'s augmented matrix $[A \\mid \\mathbf{b}]$ is the exact matrix from part (a)! The last row reads $0x + 0y + 0z = 1$, which gives $\\operatorname{rank}(A) = 2 < 3 = \\operatorname{rank}([A \\mid \\mathbf{b}])$.',
      'In (c), a $3 \\times 3$ system fails to have a unique solution iff $\\det A = 0$; expand to get $4k - 12 = 0 \\implies k = 3$, then row-reduce $[A \\mid \\mathbf{b}]$ with $k = 3$ and set $z = t \\in \\mathbb{R}$.'
    ],
    exp:
      '<strong>(a) Row echelon form [30 Marks]:</strong><br>' +
      'Apply elementary row operations (choosing steps that keep clean integers): ' +
      '$$\\begin{pmatrix} 3 & 5 & 5 & 0 \\\\ 2 & 6 & -2 & -4 \\\\ 3 & 7 & 1 & -2 \\end{pmatrix} \\xrightarrow{\\substack{R_2 \\leftarrow \\frac{1}{2}R_2 \\\\ R_3 \\leftarrow R_3 - R_1}} \\begin{pmatrix} 3 & 5 & 5 & 0 \\\\ 1 & 3 & -1 & -2 \\\\ 0 & 2 & -4 & -2 \\end{pmatrix} \\xrightarrow{\\substack{R_1 \\leftrightarrow R_2 \\\\ R_3 \\leftarrow \\frac{1}{2}R_3}} \\begin{pmatrix} 1 & 3 & -1 & -2 \\\\ 3 & 5 & 5 & 0 \\\\ 0 & 1 & -2 & -1 \\end{pmatrix}$$ ' +
      '$$\\xrightarrow{R_2 \\leftarrow R_2 - 3R_1} \\begin{pmatrix} 1 & 3 & -1 & -2 \\\\ 0 & -4 & 8 & 6 \\\\ 0 & 1 & -2 & -1 \\end{pmatrix} \\xrightarrow{R_2 \\leftrightarrow R_3} \\begin{pmatrix} 1 & 3 & -1 & -2 \\\\ 0 & 1 & -2 & -1 \\\\ 0 & -4 & 8 & 6 \\end{pmatrix} \\xrightarrow{R_3 \\leftarrow R_3 + 4R_2} \\begin{pmatrix} 1 & 3 & -1 & -2 \\\\ 0 & 1 & -2 & -1 \\\\ 0 & 0 & 0 & 2 \\end{pmatrix} \\xrightarrow{R_3 \\leftarrow \\frac{1}{2}R_3} \\mathbf{\\begin{pmatrix} 1 & 3 & -1 & -2 \\\\ 0 & 1 & -2 & -1 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}}.$$' +
      '(<em>Note:</em> Row echelon form is not unique; e.g. starting with $R_1 \\leftarrow R_1 - R_2$ produces the equivalent REF $\\begin{pmatrix} 1 & -1 & 7 & 4 \\\\ 0 & 1 & -2 & -3/2 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}$, and both share pivots in columns $1, 2, 4$ and unique RREF $\\begin{pmatrix} 1 & 0 & 5 & 0 \\\\ 0 & 1 & -2 & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}$.)<br><br>' +
      '<strong>(b) Consistency test [25 Marks]:</strong><br>' +
      'The augmented matrix $[A \\mid \\mathbf{b}]$ of the given linear system is precisely the matrix reduced in part (a): ' +
      '$$\\left(\\begin{array}{ccc|c} 3 & 5 & 5 & 0 \\\\ 2 & 6 & -2 & -4 \\\\ 3 & 7 & 1 & -2 \\end{array}\\right) \\sim \\left(\\begin{array}{ccc|c} 1 & 3 & -1 & -2 \\\\ 0 & 1 & -2 & -1 \\\\ 0 & 0 & 0 & 1 \\end{array}\\right).$$' +
      'The last row corresponds to the contradiction $0x + 0y + 0z = 1$, i.e. $\\operatorname{rank}(A) = 2 \\neq 3 = \\operatorname{rank}([A \\mid \\mathbf{b}])$.<br>' +
      'Therefore the system is <strong>inconsistent</strong> (it has no solution).<br><br>' +
      '<strong>(c) Singular value of $k$ and solution set [45 Marks]:</strong><br>' +
      'The square system $A\\mathbf{x} = \\mathbf{b}$ fails to have a uniquely defined solution if and only if $\\det(A) = 0$: ' +
      '$$\\det(A) = \\begin{vmatrix} 2 & -1 & -1 \\\\ -4 & 7 & 3 \\\\ k & 1 & -1 \\end{vmatrix} = 2(-7 - 3) - (-1)(4 - 3k) + (-1)(-4 - 7k) = -20 + 4 - 3k + 4 + 7k = 4k - 12.$$' +
      'Setting $4k - 12 = 0$ gives <strong>$k = 3$</strong>.<br><br>' +
      'Now substitute $k = 3$ into the augmented matrix and row-reduce: ' +
      '$$\\left(\\begin{array}{ccc|c} 2 & -1 & -1 & 3 \\\\ -4 & 7 & 3 & -5 \\\\ 3 & 1 & -1 & 5 \\end{array}\\right) \\xrightarrow{\\substack{R_2 \\leftarrow R_2 + 2R_1 \\\\ R_3 \\leftarrow 2R_3 - 3R_1}} \\left(\\begin{array}{ccc|c} 2 & -1 & -1 & 3 \\\\ 0 & 5 & 1 & 1 \\\\ 0 & 5 & 1 & 1 \\end{array}\\right) \\xrightarrow{R_3 \\leftarrow R_3 - R_2} \\left(\\begin{array}{ccc|c} 2 & -1 & -1 & 3 \\\\ 0 & 5 & 1 & 1 \\\\ 0 & 0 & 0 & 0 \\end{array}\\right).$$' +
      'Since $\\operatorname{rank}(A) = \\operatorname{rank}([A \\mid \\mathbf{b}]) = 2 < 3$, the system is consistent with infinitely many solutions (one free variable). Let $z = t \\in \\mathbb{R}$:<br>' +
      '• From Row 2: $5y + t = 1 \\implies y = \\dfrac{1 - t}{5}$.<br>' +
      '• From Row 1: $2x = 3 + y + z = 3 + \\dfrac{1 - t}{5} + t = \\dfrac{16 + 4t}{5} \\implies x = \\dfrac{8 + 2t}{5} = \\dfrac{2}{5}(4 + t)$.<br>' +
      'Hence for <strong>$k = 3$</strong>, the solution set is: ' +
      '$$\\mathbf{\\left\\{\\left(\\frac{8 + 2t}{5},\\; \\frac{1 - t}{5},\\; t\\right) : t \\in \\mathbb{R}\\right\\}}.$$'
  }
];
