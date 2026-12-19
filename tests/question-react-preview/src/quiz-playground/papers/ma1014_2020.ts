import type { PlaygroundQuestion } from '../types';

export const MA1014_2020_QUESTIONS: PlaygroundQuestion[] = [
  // ============================================================================
  // SECTION A · LOGIC AND SET THEORY (Q1–Q3 · 100 MARKS EACH)
  // ============================================================================
  {
    id: 'MA19-Q1',
    numberLabel: 'Q1',
    year: '19 Batch · Sept 2020',
    unit: 'Logic & Set Theory',
    section: 'Section A · Logic and Set Theory',
    layoutTag: 'Structured · Propositional Logic, Predicates & Proof (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(c) on rules of inference in propositional logic, predicate-logic translation, and formal quantifier proofs.',
    subParts: [
      {
        label: '(a)',
        marks: '40 Marks',
        text: 'Prove the following valid conclusions from the given premises:'
      },
      {
        label: '(a)(i)',
        text: 'Show that $\\sim q$ is a valid conclusion from the premises $(\\sim p \\vee q) \\Rightarrow r$, $(s \\vee \\sim q)$, $(\\sim t)$, $(p \\Rightarrow t)$ and $(\\sim p \\wedge r) \\Rightarrow \\sim s$.'
      },
      {
        label: '(a)(ii)',
        text: 'Show that $\\sim t \\vee w$ is a valid conclusion from the premises $\\sim p \\Rightarrow (r \\wedge (\\sim s))$, $(t \\Rightarrow s)$, $(u \\Rightarrow \\sim p)$, $(\\sim w)$ and $(u \\vee w)$.'
      },
      {
        label: '(b)',
        marks: '30 Marks',
        text: 'Predicates are given below based on universal discourse of people set.<br>$S(x)$ — "$x$ is a student"<br>$M(x)$ — "$x$ smiles"<br>$W(x)$ — "$x$ walks"<br>$T(x)$ — "$x$ talks"<br>Write down the following statements in mathematical form using above predicates.'
      },
      {
        label: '(b)(i)',
        text: 'Every student smiles.'
      },
      {
        label: '(b)(ii)',
        text: 'Everyone walks or talks.'
      },
      {
        label: '(b)(iii)',
        text: 'Every student walks or talks.'
      },
      {
        label: '(b)(iv)',
        text: 'Every student who walks talks.'
      },
      {
        label: '(b)(v)',
        text: 'Every student except Pradeep smiles.'
      },
      {
        label: '(c)',
        marks: '30 Marks',
        text: 'Symbolise and prove the following argument:<br>A cyclist that is registered for today\'s race is not below 30 years old.<br>Every cyclist registered for today\'s race has won a race this year.<br>Therefore a cyclist that has won a race this year is not below 30 years old.<br>$P(x)$: "$x$ is registered for today\'s race"<br>$Q(x)$: "$x$ is below 30 years old"<br>$R(x)$: "$x$ has won a race this year"<br>$U =$ All cyclists'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a)(i), start from $\\sim t$ and $p \\Rightarrow t$ using Modus Tollens to get $\\sim p$, then use Addition to get $\\sim p \\vee q$ and chain Modus Ponens with the remaining premises.',
      'In (a)(ii), combine $\\sim w$ and $u \\vee w$ by Disjunctive Syllogism to obtain $u$, chase implications to $\\sim s$, apply Modus Tollens with $t \\Rightarrow s$ to get $\\sim t$, and finish with Addition.',
      'In (b), restrict universal statements about students using implication $S(x) \\Rightarrow (\\cdots)$; in (c), apply Existential Instantiation to a specific cyclist $c \\in U$ before Universal Instantiation.'
    ],
    exp:
      '<strong>(a)(i) Derivation of $\\sim q$ [part of 40 Marks]:</strong><br>' +
      '1. $\\sim t$ (Premise)<br>' +
      '2. $p \\Rightarrow t$ (Premise)<br>' +
      '3. $\\sim p$ (Modus Tollens from 1, 2)<br>' +
      '4. $\\sim p \\vee q$ (Disjunction Introduction / Addition from 3)<br>' +
      '5. $(\\sim p \\vee q) \\Rightarrow r$ (Premise)<br>' +
      '6. $r$ (Modus Ponens from 4, 5)<br>' +
      '7. $\\sim p \\wedge r$ (Conjunction from 3, 6)<br>' +
      '8. $(\\sim p \\wedge r) \\Rightarrow \\sim s$ (Premise)<br>' +
      '9. $\\sim s$ (Modus Ponens from 7, 8)<br>' +
      '10. $s \\vee \\sim q$ (Premise)<br>' +
      '11. <strong>$\\sim q$</strong> (Disjunctive Syllogism from 9, 10).<br>' +
      'Hence <strong>$\\sim q$</strong> is a valid conclusion.<br><br>' +
      '<strong>(a)(ii) Derivation of $\\sim t \\vee w$ [part of 40 Marks]:</strong><br>' +
      '1. $\\sim w$ (Premise)<br>' +
      '2. $u \\vee w$ (Premise)<br>' +
      '3. $u$ (Disjunctive Syllogism from 1, 2)<br>' +
      '4. $u \\Rightarrow \\sim p$ (Premise)<br>' +
      '5. $\\sim p$ (Modus Ponens from 3, 4)<br>' +
      '6. $\\sim p \\Rightarrow (r \\wedge \\sim s)$ (Premise)<br>' +
      '7. $r \\wedge \\sim s$ (Modus Ponens from 5, 6)<br>' +
      '8. $\\sim s$ (Simplification from 7)<br>' +
      '9. $t \\Rightarrow s$ (Premise)<br>' +
      '10. $\\sim t$ (Modus Tollens from 8, 9)<br>' +
      '11. <strong>$\\sim t \\vee w$</strong> (Disjunction Introduction / Addition from 10).<br>' +
      'Hence <strong>$\\sim t \\vee w$</strong> is a valid conclusion.<br><br>' +
      '<strong>(b) Predicate-logic translations (universe $D =$ all people) [30 Marks]:</strong><br>' +
      '• <strong>(i)</strong> Every student smiles: <strong>$\\forall x \\in D,\\; S(x) \\Rightarrow M(x)$</strong>.<br>' +
      '• <strong>(ii)</strong> Everyone walks or talks: <strong>$\\forall x \\in D,\\; W(x) \\vee T(x)$</strong>.<br>' +
      '• <strong>(iii)</strong> Every student walks or talks: <strong>$\\forall x \\in D,\\; S(x) \\Rightarrow (W(x) \\vee T(x))$</strong>.<br>' +
      '• <strong>(iv)</strong> Every student who walks talks: <strong>$\\forall x \\in D,\\; (S(x) \\wedge W(x)) \\Rightarrow T(x)$</strong> (equivalently $\\forall x \\in D,\\; S(x) \\Rightarrow (W(x) \\Rightarrow T(x))$).<br>' +
      '• <strong>(v)</strong> Every student except Pradeep smiles: <strong>$\\forall x \\in D \\setminus \\{\\text{Pradeep}\\},\\; S(x) \\Rightarrow M(x)$</strong>, equivalently <strong>$\\forall x \\in D,\\; (S(x) \\wedge x \\neq \\text{Pradeep}) \\Rightarrow M(x)$</strong>. <em>(Under the stronger English reading where Pradeep is also asserted not to smile, conjoin $\\sim M(\\text{Pradeep})$.)</em><br><br>' +
      '<strong>(c) Symbolisation and proof [30 Marks]:</strong><br>' +
      '<strong>Symbolisation</strong> (over $U =$ all cyclists):<br>' +
      '• Premise 1: $\\exists x \\in U,\\; (P(x) \\wedge \\sim Q(x))$<br>' +
      '• Premise 2: $\\forall x \\in U,\\; (P(x) \\Rightarrow R(x))$<br>' +
      '• Conclusion: <strong>$\\exists x \\in U,\\; (R(x) \\wedge \\sim Q(x))$</strong><br>' +
      '<strong>Formal Proof:</strong><br>' +
      '1. $\\exists x \\in U,\\; (P(x) \\wedge \\sim Q(x))$ (Premise 1)<br>' +
      '2. $P(c) \\wedge \\sim Q(c)$ for some $c \\in U$ (Existential Instantiation from 1)<br>' +
      '3. $P(c)$ (Simplification from 2)<br>' +
      '4. $\\sim Q(c)$ (Simplification from 2)<br>' +
      '5. $\\forall x \\in U,\\; (P(x) \\Rightarrow R(x))$ (Premise 2)<br>' +
      '6. $P(c) \\Rightarrow R(c)$ (Universal Instantiation from 5)<br>' +
      '7. $R(c)$ (Modus Ponens from 3, 6)<br>' +
      '8. $R(c) \\wedge \\sim Q(c)$ (Conjunction from 7, 4)<br>' +
      '9. <strong>$\\exists x \\in U,\\; (R(x) \\wedge \\sim Q(x))$</strong> (Existential Generalisation from 8).'
  },
  {
    id: 'MA19-Q2',
    numberLabel: 'Q2',
    year: '19 Batch · Sept 2020',
    unit: 'Logic & Set Theory',
    section: 'Section A · Logic and Set Theory',
    layoutTag: 'Structured · Strong Induction, Pigeonhole Principle & Sets (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(d) on mathematical induction, subadditive sequences, the Pigeonhole Principle, and set identities.',
    subParts: [
      {
        label: '(a)',
        marks: '25 Marks',
        text: 'Prove that every amount of postage of 12 rupees or more can be formed using just 4-rupee and 5-rupee stamps.'
      },
      {
        label: '(b)',
        marks: '30 Marks',
        text: 'Let $a_1, a_2, a_3, \\dots$ be a sequence of real numbers satisfying $a_{i+j} \\le a_i + a_j$ for all $i, j = 1, 2, \\dots$. Using <strong>strong mathematical induction</strong> prove that $$a_1 + \\frac{a_2}{2} + \\frac{a_3}{3} + \\cdots + \\frac{a_n}{n} \\ge a_n.$$'
      },
      {
        label: '(c)',
        marks: '25 Marks',
        text: 'Using pigeonhole principle show that among any $n + 1$ positive integers one can find two numbers so that their difference is divisible by $n$.'
      },
      {
        label: '(d)',
        marks: '20 Marks',
        text: 'For any two sets $A$ and $B$, show that:'
      },
      {
        label: '(d)(i)',
        text: '$((B - A)^C \\cap A) - A^C = A$'
      },
      {
        label: '(d)(ii)',
        text: '$(A \\cap B)^C = A^C \\cup B^C$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), check the four base cases $n = 12, 13, 14, 15$ explicitly, then for $n \\ge 16$ obtain $n$ by adding one 4-rupee stamp to $n - 4 \\ge 12$.',
      'In (b), sum the strong inductive hypothesis $\\sum_{j=1}^m \\frac{a_j}{j} \\ge a_m$ over all $m = 1, \\dots, k$, swap the order of summation to relate $2\\sum_{m=1}^k a_m$ to $(k+1)\\sum_{j=1}^k \\frac{a_j}{j}$, and pair $a_m + a_{k+1-m} \\ge a_{k+1}$.',
      'In (c), use the $n$ possible remainders $\\{0, 1, \\dots, n-1\\}$ modulo $n$ as pigeonholes; in (d), rewrite $X - Y = X \\cap Y^C$ and apply De Morgan\'s and absorption laws.'
    ],
    exp:
      '<strong>(a) Postage of $n \\ge 12$ rupees using 4-rupee and 5-rupee stamps [25 Marks]:</strong><br>' +
      'Let $P(n)$ be the statement: $\\exists\\, x, y \\in \\mathbb{Z}_{\\ge 0}$ such that $n = 4x + 5y$. We prove $P(n)$ for all integers $n \\ge 12$ by strong mathematical induction.<br>' +
      '• <strong>Base cases ($n = 12, 13, 14, 15$):</strong><br>' +
      '$12 = 4(3) + 5(0)$, $13 = 4(2) + 5(1)$, $14 = 4(1) + 5(2)$, $15 = 4(0) + 5(3)$. Thus $P(12), P(13), P(14), P(15)$ all hold.<br>' +
      '• <strong>Inductive step:</strong> Let $k \\ge 15$ and assume $P(m)$ holds for all integers $m$ with $12 \\le m \\le k$. Consider $k + 1 \\ge 16$. Then $12 \\le k - 3 \\le k$, so by the inductive hypothesis $k - 3 = 4x + 5y$ for some $x, y \\in \\mathbb{Z}_{\\ge 0}$. Adding one 4-rupee stamp gives:<br>' +
      '$$k + 1 = (k - 3) + 4 = 4(x + 1) + 5y,$$' +
      'with $x + 1, y \\in \\mathbb{Z}_{\\ge 0}$, so $P(k + 1)$ holds.<br>' +
      'By strong mathematical induction, <strong>every integer postage $n \\ge 12$ can be formed using 4-rupee and 5-rupee stamps</strong>.<br><br>' +
      '<strong>(b) Subadditive sequence inequality by strong induction [30 Marks]:</strong><br>' +
      'Let $P(n)$ be the statement $\\sum_{j=1}^{n} \\frac{a_j}{j} \\ge a_n$.<br>' +
      '• <strong>Base case ($n = 1$):</strong> $\\text{LHS} = a_1 \\ge a_1 = \\text{RHS}$, so $P(1)$ holds.<br>' +
      '• <strong>Strong inductive hypothesis:</strong> Fix $k \\ge 1$ and assume $P(m)$ holds for every integer $m$ with $1 \\le m \\le k$, i.e. $\\sum_{j=1}^{m} \\frac{a_j}{j} \\ge a_m$.<br>' +
      '• <strong>Inductive step ($n = k + 1$):</strong> Sum the $k$ inequalities $P(1), P(2), \\dots, P(k)$ and interchange the order of summation:' +
      '$$\\sum_{m=1}^{k} a_m \\le \\sum_{m=1}^{k} \\sum_{j=1}^{m} \\frac{a_j}{j} = \\sum_{j=1}^{k} (k + 1 - j)\\frac{a_j}{j} = (k + 1)\\sum_{j=1}^{k} \\frac{a_j}{j} - \\sum_{j=1}^{k} a_j.$$' +
      'Adding $\\sum_{j=1}^{k} a_j$ to both sides yields:' +
      '$$2\\sum_{m=1}^{k} a_m \\le (k + 1)\\sum_{j=1}^{k} \\frac{a_j}{j}.$$' +
      'On the other hand, pairing $a_m$ with $a_{k+1-m}$ and using subadditivity $a_m + a_{k+1-m} \\ge a_{k+1}$ for each $m = 1, \\dots, k$:' +
      '$$2\\sum_{m=1}^{k} a_m = \\sum_{m=1}^{k} \\bigl(a_m + a_{k+1-m}\\bigr) \\ge \\sum_{m=1}^{k} a_{k+1} = k\\,a_{k+1}.$$' +
      'Combining both inequalities and dividing by $k + 1 > 0$ gives $\\sum_{j=1}^{k} \\frac{a_j}{j} \\ge \\frac{k}{k+1}a_{k+1}$. Finally, adding $\\frac{a_{k+1}}{k+1}$ to both sides:' +
      '$$\\sum_{j=1}^{k+1} \\frac{a_j}{j} = \\sum_{j=1}^{k} \\frac{a_j}{j} + \\frac{a_{k+1}}{k+1} \\ge \\frac{k}{k+1}a_{k+1} + \\frac{1}{k+1}a_{k+1} = a_{k+1}.$$' +
      'Hence $P(k + 1)$ holds, and by strong mathematical induction <strong>$a_1 + \\frac{a_2}{2} + \\cdots + \\frac{a_n}{n} \\ge a_n$ for all $n \\in \\mathbb{Z}^+$</strong>.<br>' +
      '<em>(Note: The handwritten solution script makes a sign reversal on $a_p \\le p a_1$ in its final step; summing $P(1), \\dots, P(k)$ above is the valid strong-induction proof and requires no positivity assumption on $a_n$.)</em><br><br>' +
      '<strong>(c) Difference divisible by $n$ via the Pigeonhole Principle [25 Marks]:</strong><br>' +
      'Let $x_1, x_2, \\dots, x_{n+1}$ be any $n + 1$ positive integers (the <strong>$n + 1$ pigeons</strong>). By the Division Algorithm, when each $x_k$ is divided by $n$, its remainder $r_k$ belongs to the set $\\{0, 1, 2, \\dots, n - 1\\}$, which contains exactly <strong>$n$ pigeonholes</strong>.<br>' +
      'By the Pigeonhole Principle, at least two distinct integers $x_i$ and $x_j$ ($i \\neq j$) must fall in the same pigeonhole, i.e., leave the same remainder $r$ upon division by $n$.<br>' +
      'Writing $x_i = q_1 n + r$ and $x_j = q_2 n + r$ ($q_1, q_2 \\in \\mathbb{Z}$), we obtain:' +
      '$$x_i - x_j = (q_1 - q_2)n,$$' +
      'which is an integer multiple of $n$. Hence <strong>there exist two numbers whose difference is divisible by $n$</strong>.<br><br>' +
      '<strong>(d)(i) Prove $((B - A)^C \\cap A) - A^C = A$ [part of 20 Marks]:</strong><br>' +
      'Using $X - Y = X \\cap Y^C$, De Morgan\'s law, double complement, and absorption:' +
      '$$\\begin{aligned} ((B - A)^C \\cap A) - A^C &= ((B \\cap A^C)^C \\cap A) \\cap (A^C)^C \\\\ &= ((B^C \\cup A) \\cap A) \\cap A \\\\ &= A \\cap A = \\mathbf{A}. \\end{aligned}$$' +
      'Equivalently, elementwise: $x \\in ((B - A)^C \\cap A) - A^C \\iff (x \\notin B \\vee x \\in A) \\wedge x \\in A \\wedge x \\in A \\iff x \\in A$.<br><br>' +
      '<strong>(d)(ii) Prove $(A \\cap B)^C = A^C \\cup B^C$ [part of 20 Marks]:</strong><br>' +
      'For any element $x$ in the universal set:' +
      '$$\\begin{aligned} x \\in (A \\cap B)^C &\\iff \\sim(x \\in A \\cap B) \\\\ &\\iff \\sim(x \\in A \\wedge x \\in B) \\\\ &\\iff (x \\notin A) \\vee (x \\notin B) \\quad (\\text{De Morgan\'s law}) \\\\ &\\iff x \\in A^C \\vee x \\in B^C \\\\ &\\iff x \\in A^C \\cup B^C. \\end{aligned}$$' +
      'Since both inclusions follow from the biconditional chain, <strong>$(A \\cap B)^C = A^C \\cup B^C$</strong>.'
  },
  {
    id: 'MA19-Q3',
    numberLabel: 'Q3',
    year: '19 Batch · Sept 2020',
    unit: 'Logic & Set Theory',
    section: 'Section A · Logic and Set Theory',
    layoutTag: 'Structured · Relations, Boolean Algebra, K-Map & Maxterms (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(d) on binary relations, Boolean algebra simplification, truth tables and Karnaugh maps, and canonical product-of-maxterms forms.',
    subParts: [
      {
        label: '(a)',
        marks: '40 Marks',
        text: 'Say that two real numbers $x$ and $y$ are approximately equal if they differ by $e = 1/32 = 3.125 \\times 10^{-2}$. That is $$x \\approx y \\iff |x - y| \\le e.$$'
      },
      {
        label: '(a)(i)',
        text: 'Does the relation satisfy reflexive, symmetric, anti-symmetric and transitive properties? Explain.'
      },
      {
        label: '(a)(ii)',
        text: 'Write down equivalence class of $4$.'
      },
      {
        label: '(b)',
        marks: '20 Marks',
        text: 'Simplify the following expressions by using axioms and theorems of Boolean Algebra:'
      },
      {
        label: '(b)(i)',
        text: '$xy\' + x(y + z)\' + y(y + z)\'$'
      },
      {
        label: '(b)(ii)',
        text: '$x\'yz + xy\'z\' + x\'y\'z\' + xy\'z + xyz$'
      },
      {
        label: '(b)(iii)',
        text: '$(x + y)(x\' + y) * y\'$'
      },
      {
        label: '(c)',
        marks: '20 Marks',
        text: 'Consider the truth table based on three variables $A$, $B$ and $C$.',
        dataTable: {
          caption: 'Truth Table · Inputs A, B, C and Output',
          headers: ['Input $A$', 'Input $B$', 'Input $C$', 'Output'],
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
        label: '(c)(i)',
        text: 'Write down corresponding Boolean expression in sum of products (SOP).'
      },
      {
        label: '(c)(ii)',
        text: 'Simplify it using Karnaugh map.'
      },
      {
        label: '(d)',
        marks: '20 Marks',
        text: 'Express the following terms in a product of maxterms:'
      },
      {
        label: '(d)(i)',
        text: '$xy + x\'z\'$'
      },
      {
        label: '(d)(ii)',
        text: '$(x\' + y + z)(y\' + z + r\')(x + y\' + z\' + r)$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), check $|x - x| = 0 \\le e$ (reflexive) and $|y - x| = |x - y|$ (symmetric); build simple counterexamples using multiples of $e$ (like $0, e, 2e$) to disprove anti-symmetry and transitivity.',
      'In (b), apply De Morgan\'s law $(y + z)\' = y\'z\'$ in (i), combine adjacent minterms in (ii), and factor $(x + y)(x\' + y) = xx\' + y = y$ in (iii).',
      'In (c), read the five rows with Output $= 1$ into a $2 \\times 4$ K-map; in (d), convert to POS via distribution and expand missing variables using $A + v v\' = (A + v)(A + v\')$.'
    ],
    exp:
      '<strong>(a)(i) Properties of $x \\approx y \\iff |x - y| \\le e$ ($e = \\frac{1}{32}$) [part of 40 Marks]:</strong><br>' +
      '• <strong>Reflexive — Yes:</strong> For every $x \\in \\mathbb{R}$, $|x - x| = 0 \\le \\frac{1}{32} = e$, so $x \\approx x$.<br>' +
      '• <strong>Symmetric — Yes:</strong> If $x \\approx y$, then $|x - y| \\le e$, so $|y - x| = |x - y| \\le e$, hence $y \\approx x$.<br>' +
      '• <strong>Anti-symmetric — No:</strong> Take $x = 0$ and $y = e = \\frac{1}{32}$. Then $|x - y| = |y - x| = e \\le e$, so $x \\approx y$ and $y \\approx x$, yet $x \\neq y$.<br>' +
      '• <strong>Transitive — No:</strong> Take $x = 0$, $y = e = \\frac{1}{32}$, and $z = 2e = \\frac{1}{16}$. Then $|x - y| = e \\le e$ ($x \\approx y$) and $|y - z| = e \\le e$ ($y \\approx z$), but $|x - z| = 2e = \\frac{1}{16} > e$, so $x \\not\\approx z$.<br><br>' +
      '<strong>(a)(ii) Class of $4$ [part of 40 Marks]:</strong><br>' +
      '<em>Strict remark:</em> Because $\\approx$ is not transitive, it is not formally an equivalence relation. The set of all real numbers related to $4$ under $\\approx$ (written $[4]$ in the exam) is:' +
      '$$[4] = \\{y \\in \\mathbb{R} \\mid |y - 4| \\le e\\} = \\left[4 - \\frac{1}{32},\\; 4 + \\frac{1}{32}\\right] = \\mathbf{\\left[\\frac{127}{32},\\; \\frac{129}{32}\\right] = [3.96875,\\; 4.03125]}.$$' +
      '<strong>(b) Boolean algebra simplification [20 Marks]:</strong><br>' +
      '• <strong>(i)</strong> Apply De Morgan\'s law, complement, and absorption:' +
      '$$\\begin{aligned} xy\' + x(y + z)\' + y(y + z)\' &= xy\' + xy\'z\' + yy\'z\' \\\\ &= xy\' + xy\'z\' + 0 \\cdot z\' = xy\'(1 + z\') = \\mathbf{xy\'}. \\end{aligned}$$' +
      '• <strong>(ii)</strong> Group adjacent minterms using complement and distributive laws:' +
      '$$\\begin{aligned} x\'yz + xy\'z\' + x\'y\'z\' + xy\'z + xyz &= x\'yz + (x + x\')y\'z\' + x(y\' + y)z \\\\ &= x\'yz + y\'z\' + xz = z(x\'y + x) + y\'z\' \\\\ &= z(x + y)(x + x\') + y\'z\' = \\mathbf{z(x + y) + y\'z\'} \\end{aligned}$$' +
      '(equivalently $xz + yz + y\'z\'$ or $xy\' + yz + y\'z\'$).<br>' +
      '• <strong>(iii)</strong> Distribute $+ $ over $*$ (AND), then apply complement:' +
      '$$(x + y)(x\' + y) * y\' = (xx\' + y) * y\' = (0 + y) * y\' = y * y\' = \\mathbf{0}.$$' +
      '<strong>(c)(i) Canonical Sum of Products (SOP) [part of 20 Marks]:</strong><br>' +
      'Reading the five rows with Output $= 1$ (minterms $m_1, m_4, m_5, m_6, m_7$):' +
      '$$\\mathbf{F(A, B, C) = A\'B\'C + AB\'C\' + AB\'C + ABC\' + ABC}$$' +
      '(written with overbars: $\\bar{A}\\bar{B}C + A\\bar{B}\\bar{C} + A\\bar{B}C + AB\\bar{C} + ABC$).<br><br>' +
      '<strong>(c)(ii) Karnaugh map simplification [part of 20 Marks]:</strong><br>' +
      'Arrange the 3-variable K-map with rows $C \\in \\{0, 1\\}$ and Gray-code columns $AB \\in \\{00, 01, 11, 10\\}$:' +
      '$$\\begin{array}{c|cccc} C \\backslash AB & 00 & 01 & 11 & 10 \\\\ \\hline 0 & 0 & 0 & 1 & 1 \\\\ 1 & 1 & 0 & 1 & 1 \\end{array}$$' +
      '• The quad $\\{110, 100, 111, 101\\}$ gives $A$.<br>' +
      '• The wrap-around pair $\\{001, 101\\}$ gives $B\'C$.<br>' +
      'Hence the minimal simplified expression is <strong>$F(A, B, C) = A + B\'C$</strong> (i.e. $A + \\bar{B}C$).<br><br>' +
      '<strong>(d)(i) Product of maxterms for $xy + x\'z\'$ [part of 20 Marks]:</strong><br>' +
      'First distribute into Product of Sums (POS):' +
      '$$xy + x\'z\' = (xy + x\')(xy + z\') = (x + x\')(y + x\')(x + z\')(y + z\') = (x\' + y)(x + z\')(y + z\').$$' +
      'Expand each factor to all three variables using $A = A + vv\' = (A + v)(A + v\')$:' +
      '$$\\begin{aligned} (x\' + y) &= (x\' + y + z)(x\' + y + z\'), \\\\ (x + z\') &= (x + y + z\')(x + y\' + z\'), \\\\ (y + z\') &= (x + y + z\')(x\' + y + z\'). \\end{aligned}$$' +
      'Removing repeated maxterms by idempotence gives the canonical product of maxterms ($\\prod M(1, 3, 4, 5)$):' +
      '$$\\mathbf{(x + y + z\')(x + y\' + z\')(x\' + y + z)(x\' + y + z\')}.$$' +
      '<strong>(d)(ii) Product of maxterms for $(x\' + y + z)(y\' + z + r\')(x + y\' + z\' + r)$ [part of 20 Marks]:</strong><br>' +
      'There are four variables $x, y, z, r$. Expand the two 3-literal factors with their missing variables ($r$ and $x$ respectively):' +
      '$$\\begin{aligned} x\' + y + z &= (x\' + y + z + r)(x\' + y + z + r\'), \\\\ y\' + z + r\' &= (x + y\' + z + r\')(x\' + y\' + z + r\'). \\end{aligned}$$' +
      'All five resulting maxterms are distinct, so the canonical product of maxterms is:' +
      '$$\\mathbf{(x\' + y + z + r)(x\' + y + z + r\')(x + y\' + z + r\')(x\' + y\' + z + r\')(x + y\' + z\' + r)}.$$'
  },

  // ============================================================================
  // SECTION B · REAL ANALYSIS (Q4–Q6 · 100 MARKS EACH)
  // ============================================================================
  {
    id: 'MA19-Q4',
    numberLabel: 'Q4',
    year: '19 Batch · Sept 2020',
    unit: 'Real Analysis',
    section: 'Section B · Real Analysis',
    layoutTag: 'Structured · Infimum Criterion & Continued Fraction for √2 (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a) and (b) on the $\\varepsilon$-characterisation of the infimum and the continued fraction approximation of $\\sqrt{2}$.',
    subParts: [
      {
        label: '(a)',
        marks: '20 Marks',
        text: 'Let $A$ be a non-empty subset of real numbers and $L$ be a lower bound. Show that $$\\forall \\varepsilon > 0\\; \\exists x \\in A,\\; x - \\varepsilon < L \\implies L = \\inf A.$$'
      },
      {
        label: '(b)(i)',
        marks: '20 Marks',
        text: 'Write continued fraction expansion for $\\sqrt{2}$ and show that the stage $n$ rational approximation $u_n$ satisfies $u_n = \\dfrac{4 + 3u_{n-2}}{3 + 2u_{n-2}}$, $n \\ge 3$.'
      },
      {
        label: '(b)(ii)',
        marks: '30 Marks',
        text: 'Show that $u_n$ is bounded below by $\\sqrt{2}$ for even $n$.'
      },
      {
        label: '(b)(iii)',
        marks: '30 Marks',
        text: 'Show that the infimum of the rational number set $A = \\{u_n \\mid n \\text{ even}\\}$ is not rational.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), $L \\le \\inf A$ holds because $L$ is a lower bound; for the reverse inequality, $\\inf A \\le x < L + \\varepsilon$ holds for every $\\varepsilon > 0$, forcing $\\inf A \\le L$.',
      'In (b)(i), write $\\sqrt{2} = 1 + \\frac{1}{1 + \\sqrt{2}}$ to obtain the one-step recurrence $u_n = 1 + \\frac{1}{1 + u_{n-1}}$, then substitute $u_{n-1}$ in terms of $u_{n-2}$.',
      'In (b)(ii)–(iii), compute $u_{n}^2 - 2 = \\frac{u_{n-2}^2 - 2}{(3 + 2u_{n-2})^2}$ to prove $u_{2k} > \\sqrt{2}$ by induction and bound $u_{2k} - \\sqrt{2} < \\frac{1}{8 \\cdot 25^{k-1}} \\to 0$, showing $\\inf A = \\sqrt{2} \\notin \\mathbb{Q}$.'
    ],
    exp:
      '<strong>(a) Characterisation of the infimum [20 Marks]:</strong><br>' +
      'Since $A \\neq \\emptyset$ and $L$ is a lower bound of $A$, by the Completeness Axiom $\\inf A \\in \\mathbb{R}$ exists and satisfies $L \\le \\inf A$ (as $\\inf A$ is the greatest lower bound).<br>' +
      'Now let $\\varepsilon > 0$ be arbitrary. By hypothesis, there exists $x \\in A$ such that $x - \\varepsilon < L$, i.e. $x < L + \\varepsilon$. Since $\\inf A$ is a lower bound of $A$, $\\inf A \\le x$. Therefore:' +
      '$$\\inf A \\le x < L + \\varepsilon \\implies \\inf A - L < \\varepsilon.$$' +
      'Because $\\inf A - L < \\varepsilon$ holds for every $\\varepsilon > 0$, we must have $\\inf A - L \\le 0$, i.e. $\\inf A \\le L$.<br>' +
      'Combining $L \\le \\inf A$ and $\\inf A \\le L$ gives <strong>$L = \\inf A$</strong>.<br><br>' +
      '<strong>(b)(i) Continued fraction for $\\sqrt{2}$ and two-step recurrence [20 Marks]:</strong><br>' +
      'Rationalising $\\sqrt{2} - 1 = \\frac{1}{\\sqrt{2} + 1}$ gives $\\sqrt{2} = 1 + \\frac{1}{1 + \\sqrt{2}}$. Substituting this identity repeatedly into itself yields the continued fraction expansion:' +
      '$$\\sqrt{2} = 1 + \\cfrac{1}{2 + \\cfrac{1}{2 + \\cfrac{1}{2 + \\ddots}}}.$$' +
      'The stage-$n$ rational approximations (convergents) are $u_1 = 1$, $u_2 = 1 + \\frac{1}{2} = \\frac{3}{2}$, $u_3 = 1 + \\frac{1}{2 + 1/2} = \\frac{7}{5}$, and in general satisfy the one-step recurrence $u_n = 1 + \\frac{1}{1 + u_{n-1}}$ for $n \\ge 2$.<br>' +
      'For $n \\ge 3$, substituting $u_{n-1} = 1 + \\frac{1}{1 + u_{n-2}}$ into $u_n = 1 + \\frac{1}{1 + u_{n-1}}$:' +
      '$$u_n = 1 + \\frac{1}{2 + \\dfrac{1}{1 + u_{n-2}}} = 1 + \\frac{1 + u_{n-2}}{3 + 2u_{n-2}} = \\mathbf{\\frac{4 + 3u_{n-2}}{3 + 2u_{n-2}}} \\quad (n \\ge 3).$$' +
      '<strong>(b)(ii) Lower bound $u_n \\ge \\sqrt{2}$ for even $n$ [30 Marks]:</strong><br>' +
      'We prove $u_{2k} > \\sqrt{2}$ for all $k \\in \\mathbb{Z}^+$ by mathematical induction.<br>' +
      '• <strong>Base case ($k = 1$, $n = 2$):</strong> $u_2 = \\frac{3}{2} > 0$ and $u_2^2 = \\frac{9}{4} = 2.25 > 2$, hence $u_2 > \\sqrt{2}$.<br>' +
      '• <strong>Inductive step:</strong> Assume $u_{2k} > \\sqrt{2}$ (so $u_{2k}^2 - 2 > 0$ and $u_{2k} > 0$). By (b)(i), $u_{2k+2} = \\frac{4 + 3u_{2k}}{3 + 2u_{2k}} > 0$, and:' +
      '$$\\begin{aligned} u_{2k+2}^2 - 2 &= \\frac{(4 + 3u_{2k})^2 - 2(3 + 2u_{2k})^2}{(3 + 2u_{2k})^2} \\\\ &= \\frac{(16 + 24u_{2k} + 9u_{2k}^2) - (18 + 24u_{2k} + 8u_{2k}^2)}{(3 + 2u_{2k})^2} = \\frac{u_{2k}^2 - 2}{(3 + 2u_{2k})^2} > 0. \\end{aligned}$$' +
      'Thus $u_{2k+2}^2 > 2$, and since $u_{2k+2} > 0$, $u_{2k+2} > \\sqrt{2}$.<br>' +
      'By induction, <strong>$u_n > \\sqrt{2}$ (so $u_n$ is bounded below by $\\sqrt{2}$) for all even $n$</strong>.<br><br>' +
      '<strong>(b)(iii) Irrationality of $\\inf A$ where $A = \\{u_n \\mid n \\text{ even}\\}$ [30 Marks]:</strong><br>' +
      'By (b)(ii), $L = \\sqrt{2}$ is a lower bound of $A$ and $u_{2k} > \\sqrt{2} > 1$ for every $k \\ge 1$, so $3 + 2u_{2k} > 5$ and $(3 + 2u_{2k})^2 > 25$. From the identity in (b)(ii):' +
      '$$0 < u_{2k+2}^2 - 2 = \\frac{u_{2k}^2 - 2}{(3 + 2u_{2k})^2} < \\frac{u_{2k}^2 - 2}{25}.$$' +
      'Iterating $k - 1$ times from $u_2^2 - 2 = \\frac{9}{4} - 2 = \\frac{1}{4}$ gives $0 < u_{2k}^2 - 2 < \\frac{1}{4 \\cdot 25^{k-1}}$. Dividing by $u_{2k} + \\sqrt{2} > 2\\sqrt{2} > 2$:' +
      '$$0 < u_{2k} - \\sqrt{2} = \\frac{u_{2k}^2 - 2}{u_{2k} + \\sqrt{2}} < \\frac{1}{8 \\cdot 25^{k-1}}.$$' +
      'For any $\\varepsilon > 0$, choose $k \\in \\mathbb{Z}^+$ large enough that $25^{k-1} > \\frac{1}{8\\varepsilon}$; then $u_{2k} \\in A$ satisfies $u_{2k} - \\varepsilon < \\sqrt{2}$. By part (a), <strong>$\\inf A = \\sqrt{2}$</strong>.<br>' +
      'Finally, $\\sqrt{2} \\notin \\mathbb{Q}$: if $\\sqrt{2} = p/q$ with $\\gcd(p, q) = 1$, then $p^2 = 2q^2$ implies $2 \\mid p$, writing $p = 2m$ gives $q^2 = 2m^2$, so $2 \\mid q$, contradicting $\\gcd(p, q) = 1$. Hence <strong>$\\inf A = \\sqrt{2}$ is not rational</strong>.'
  },
  {
    id: 'MA19-Q5',
    numberLabel: 'Q5',
    year: '19 Batch · Sept 2020',
    unit: 'Real Analysis',
    section: 'Section B · Real Analysis',
    layoutTag: 'Structured · Floor Property, Density of Q & Infimum (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(d) on the existence of the integer part, the density of rational numbers, and the irrationality of $\\inf((\\sqrt{2}, 2) \\cap \\mathbb{Q})$.',
    subParts: [
      {
        label: '(a)',
        marks: '20 Marks',
        text: 'Prove that $\\forall x \\in \\mathbb{R}\\; \\exists m \\in \\mathbb{Z},\\; m \\le x < m + 1$.'
      },
      {
        label: '(b)',
        marks: '30 Marks',
        text: 'Let $i$ and $I$ be irrational numbers such that $i < I$. Find a positive rational number $k$ such that $i < i + \\dfrac{1}{k} < I$ and show that there is a rational number between $i$ and $I$.'
      },
      {
        label: '(c)',
        marks: '20 Marks',
        text: 'Let $r$ be a rational number and $i$ be an irrational number such that $i < r$. Show that there is a rational number between $i$ and $r$.'
      },
      {
        label: '(d)',
        marks: '30 Marks',
        text: 'Use the above results to show that the infimum of the rational set $(\\sqrt{2}, 2) \\cap \\mathbb{Q}$ is not rational.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), let $S = \\{n \\in \\mathbb{Z} : n \\le x\\}$; use the Archimedean property and completeness of $\\mathbb{R}$ to show $s = \\sup S$ exists and there is an integer $m \\in S$ with $s - 1 < m \\le s$, which must be $\\max S$.',
      'In (b), apply (a) to $\\frac{1}{I - i}$ to get $k = \\left\\lfloor \\frac{1}{I - i} \\right\\rfloor + 1 \\in \\mathbb{Z}^+$, then apply (a) to $ki$ to find an integer $n$ with $i < \\frac{n+1}{k} \\le i + \\frac{1}{k} < I$.',
      'In (c), choose $k \\in \\mathbb{Z}^+$ with $\\frac{1}{k} < r - i$ so $q = r - \\frac{1}{k} \\in \\mathbb{Q}$ lies between $i$ and $r$; in (d), combine (b), (c), and the infimum criterion to prove $\\inf((\\sqrt{2}, 2) \\cap \\mathbb{Q}) = \\sqrt{2}$.'
    ],
    exp:
      '<strong>(a) Existence of $m \\in \\mathbb{Z}$ with $m \\le x < m + 1$ [20 Marks]:</strong><br>' +
      'Fix $x \\in \\mathbb{R}$ and define $S = \\{n \\in \\mathbb{Z} : n \\le x\\}$.<br>' +
      '• By the Archimedean property, there exists $N \\in \\mathbb{Z}^+$ with $N > -x$, so $-N < x$ and hence $-N \\in S$; thus $S \\neq \\emptyset$.<br>' +
      '• Since $S$ is bounded above by $x$, by the Completeness Axiom $s = \\sup S \\in \\mathbb{R}$ exists.<br>' +
      '• Applying the supremum property with $\\varepsilon = 1$, there exists $m \\in S$ such that $s - 1 < m \\le s$.<br>' +
      '• We have $m + 1 > s = \\sup S$, so $m + 1 \\notin S$. Since $m + 1 \\in \\mathbb{Z}$, this means $m + 1 > x$. Together with $m \\in S$ ($m \\le x$), we obtain <strong>$m \\le x < m + 1$</strong>.<br>' +
      '<em>(Note: The handwritten solution script negates $\\exists m\\,(m \\le x \\wedge x < m + 1)$ and erroneously distributes $\\forall m$ across $\\vee$; the completeness/well-ordering argument above avoids that logical fallacy.)</em><br><br>' +
      '<strong>(b) Choosing $k$ and finding a rational between irrationals $i < I$ [30 Marks]:</strong><br>' +
      'Since $i < I$, we have $I - i > 0$ and $\\frac{1}{I - i} > 0$. By part (a), there exists $m \\in \\mathbb{Z}$ (with $m \\ge 0$) such that $m \\le \\frac{1}{I - i} < m + 1$. Set:' +
      '$$\\mathbf{k = m + 1 = \\left\\lfloor \\frac{1}{I - i} \\right\\rfloor + 1 \\in \\mathbb{Z}^+ \\subset \\mathbb{Q}^+}.$$' +
      'Then $k > \\frac{1}{I - i} > 0 \\implies 0 < \\frac{1}{k} < I - i$, so <strong>$i < i + \\dfrac{1}{k} < I$</strong>.<br>' +
      'Next, apply part (a) to the real number $ki$: there exists $n \\in \\mathbb{Z}$ such that $n \\le ki < n + 1$. From $n \\le ki$ we get $n + 1 \\le ki + 1$, so $ki < n + 1 \\le ki + 1$. Dividing by $k > 0$:' +
      '$$i < \\frac{n + 1}{k} \\le i + \\frac{1}{k} < I.$$' +
      'Since $n + 1 \\in \\mathbb{Z}$ and $k \\in \\mathbb{Z}^+$, <strong>$q = \\dfrac{n + 1}{k} \\in \\mathbb{Q}$</strong> satisfies $i < q < I$.<br><br>' +
      '<strong>(c) Rational between irrational $i$ and rational $r$ ($i < r$) [20 Marks]:</strong><br>' +
      'Since $r - i > 0$, by part (a) there exists $m \\in \\mathbb{Z}_{\\ge 0}$ with $m \\le \\frac{1}{r - i} < m + 1$. Setting $k = m + 1 \\in \\mathbb{Z}^+$ gives $k > \\frac{1}{r - i} > 0$, hence $0 < \\frac{1}{k} < r - i$, so:' +
      '$$i < r - \\frac{1}{k} < r.$$' +
      'Since $r \\in \\mathbb{Q}$ and $\\frac{1}{k} \\in \\mathbb{Q}$, the number <strong>$q = r - \\dfrac{1}{k} \\in \\mathbb{Q}$</strong> satisfies $i < q < r$.<br><br>' +
      '<strong>(d) Infimum of $A = (\\sqrt{2}, 2) \\cap \\mathbb{Q}$ is not rational [30 Marks]:</strong><br>' +
      '• <em>Non-empty:</em> Since $\\sqrt{2} \\notin \\mathbb{Q}$, $2 \\in \\mathbb{Q}$, and $\\sqrt{2} < 2$, part (c) gives a rational $q \\in (\\sqrt{2}, 2)$, so $A \\neq \\emptyset$.<br>' +
      '• <em>Lower bound:</em> Every $x \\in A$ satisfies $x > \\sqrt{2}$, so $\\sqrt{2}$ is a lower bound of $A$.<br>' +
      '• <em>Greatest lower bound:</em> Let $\\varepsilon > 0$ be arbitrary and set $M = \\min(2,\\, \\sqrt{2} + \\varepsilon) > \\sqrt{2}$.<br>' +
      '  — If $M \\in \\mathbb{Q}$, then by part (c) (with $i = \\sqrt{2}$ and $r = M$) there exists $x \\in \\mathbb{Q}$ with $\\sqrt{2} < x < M \\le 2$.<br>' +
      '  — If $M \\notin \\mathbb{Q}$, then by part (b) (with $i = \\sqrt{2}$ and $I = M$) there exists $x \\in \\mathbb{Q}$ with $\\sqrt{2} < x < M \\le 2$.<br>' +
      'In both cases $x \\in (\\sqrt{2}, 2) \\cap \\mathbb{Q} = A$ and $x < M \\le \\sqrt{2} + \\varepsilon$, i.e. $x - \\varepsilon < \\sqrt{2}$.<br>' +
      'By the infimum criterion (Question 4(a)), <strong>$\\inf A = \\sqrt{2}$</strong>. Since $\\sqrt{2}$ is irrational, <strong>the infimum of $(\\sqrt{2}, 2) \\cap \\mathbb{Q}$ is not rational</strong>.'
  },
  {
    id: 'MA19-Q6',
    numberLabel: 'Q6',
    year: '19 Batch · Sept 2020',
    unit: 'Real Analysis',
    section: 'Section B · Real Analysis',
    layoutTag: 'Structured · Injectivity, Bijections, Composition & Inverses (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(c) on injective images of intersections, bijective compositions, and domain, range, and inverses of $f(x) = 1 + \\frac{1}{1+x}$.',
    subParts: [
      {
        label: '(a)',
        marks: '20 Marks',
        text: 'Let $f : A \\to \\mathbb{R}$ be any function and $C, D \\subseteq A$. Show that if $f$ is one-one then $f(C \\cap D) = f(C) \\cap f(D)$.'
      },
      {
        label: '(b)',
        marks: '30 Marks',
        text: 'Let $f, g$ be bijective functions. If $f \\circ g$ is defined, show that $f \\circ g$ is also a bijection. Also show that $(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}$.'
      },
      {
        label: '(c)(i)',
        marks: '20 Marks',
        text: 'Let $f(x) = 1 + \\dfrac{1}{1 + x}$. Find the maximal (largest possible) domain and range and show that $f$ is one-one. Find the inverse function.'
      },
      {
        label: '(c)(ii)',
        marks: '30 Marks',
        text: 'Find a suitable domain and the corresponding range for $f \\circ f$. Show that $f^{-1}(y) = -f(-y)$ and deduce that $(f \\circ f)^{-1}(y) = -(f \\circ f)(-y)$. Find formulas for $(f \\circ f)(x)$ and $(f \\circ f)^{-1}(y)$.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), prove double inclusion: $f(C \\cap D) \\subseteq f(C) \\cap f(D)$ always holds, while the reverse inclusion uses $f(x_1) = f(x_2) \\implies x_1 = x_2$ (injectivity).',
      'In (b), check injectivity and surjectivity of $f \\circ g$ directly from those of $f$ and $g$, then verify $(g^{-1} \\circ f^{-1}) \\circ (f \\circ g) = \\operatorname{id}$.',
      'In (c)(ii), exclude both $x = -1$ and $f(x) = -1$ ($x = -3/2$) from $\\operatorname{Dom}(f \\circ f)$, and watch the sign carefully when simplifying $-\\frac{4 - 3y}{3 - 2y} = \\frac{3y - 4}{3 - 2y}$.'
    ],
    exp:
      '<strong>(a) Prove $f(C \\cap D) = f(C) \\cap f(D)$ when $f$ is one-one [20 Marks]:</strong><br>' +
      '• <strong>($\\subseteq$):</strong> Let $y \\in f(C \\cap D)$. Then $\\exists\\, x \\in C \\cap D$ such that $y = f(x)$. Since $x \\in C$, $y \\in f(C)$; since $x \\in D$, $y \\in f(D)$. Thus $y \\in f(C) \\cap f(D)$, proving $f(C \\cap D) \\subseteq f(C) \\cap f(D)$.<br>' +
      '• <strong>($\\supseteq$):</strong> Let $y \\in f(C) \\cap f(D)$. Then $\\exists\\, x_1 \\in C$ with $f(x_1) = y$ and $\\exists\\, x_2 \\in D$ with $f(x_2) = y$. Hence $f(x_1) = f(x_2)$. Because $f$ is one-one, $x_1 = x_2$. Therefore $x_1 \\in C \\cap D$, so $y = f(x_1) \\in f(C \\cap D)$, proving $f(C) \\cap f(D) \\subseteq f(C \\cap D)$.<br>' +
      'Combining both inclusions gives <strong>$f(C \\cap D) = f(C) \\cap f(D)$</strong>.<br><br>' +
      '<strong>(b) Composition of bijections and $(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}$ [30 Marks]:</strong><br>' +
      'Let $g : X \\to Y$ and $f : Y \\to Z$ be bijections so $f \\circ g : X \\to Z$ is defined.<br>' +
      '• <strong>One-one:</strong> If $(f \\circ g)(x_1) = (f \\circ g)(x_2)$, then $f(g(x_1)) = f(g(x_2)) \\implies g(x_1) = g(x_2)$ ($f$ one-one) $\\implies x_1 = x_2$ ($g$ one-one).<br>' +
      '• <strong>Onto:</strong> For any $z \\in Z$, surjectivity of $f$ gives $y \\in Y$ with $f(y) = z$, and surjectivity of $g$ gives $x \\in X$ with $g(x) = y$. Then $(f \\circ g)(x) = f(g(x)) = f(y) = z$.<br>' +
      'Hence <strong>$f \\circ g$ is a bijection</strong>.<br>' +
      '• <strong>Inverse formula:</strong> For every $z \\in Z$ and $x \\in X$:' +
      '$$(f \\circ g)^{-1}(z) = x \\iff f(g(x)) = z \\iff g(x) = f^{-1}(z) \\iff x = g^{-1}(f^{-1}(z)) = (g^{-1} \\circ f^{-1})(z).$$' +
      'Thus <strong>$(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}$</strong>.<br><br>' +
      '<strong>(c)(i) Domain, range, injectivity, and inverse of $f(x) = 1 + \\frac{1}{1+x}$ [20 Marks]:</strong><br>' +
      '• <strong>Maximal domain:</strong> $1 + x \\neq 0 \\iff x \\neq -1$, so <strong>$\\operatorname{Dom}(f) = \\mathbb{R} \\setminus \\{-1\\}$</strong>.<br>' +
      '• <strong>Range:</strong> Since $\\frac{1}{1+x}$ takes every non-zero real value, <strong>$\\operatorname{Ran}(f) = \\mathbb{R} \\setminus \\{1\\}$</strong>.<br>' +
      '• <strong>One-one:</strong> If $f(x_1) = f(x_2)$, then $1 + \\frac{1}{1+x_1} = 1 + \\frac{1}{1+x_2} \\implies \\frac{1}{1+x_1} = \\frac{1}{1+x_2} \\implies 1 + x_1 = 1 + x_2 \\implies x_1 = x_2$.<br>' +
      '• <strong>Inverse function:</strong> Solving $y = 1 + \\frac{1}{1+x}$ for $x$ ($y \\neq 1$): $y - 1 = \\frac{1}{1+x} \\implies x = \\frac{1}{y - 1} - 1 = \\frac{2 - y}{y - 1}$. Hence <strong>$f^{-1}(y) = \\dfrac{1}{y - 1} - 1 = \\dfrac{2 - y}{y - 1}$</strong> ($y \\in \\mathbb{R} \\setminus \\{1\\}$).<br><br>' +
      '<strong>(c)(ii) Composition $f \\circ f$ and its inverse [30 Marks]:</strong><br>' +
      '• <strong>Suitable (maximal) domain:</strong> We require $x \\in \\operatorname{Dom}(f)$ and $f(x) \\in \\operatorname{Dom}(f)$, i.e. $x \\neq -1$ and $1 + \\frac{1}{1+x} \\neq -1 \\iff \\frac{1}{1+x} \\neq -2 \\iff x \\neq -\\frac{3}{2}$. Thus <strong>$\\operatorname{Dom}(f \\circ f) = \\mathbb{R} \\setminus \\left\\{-1,\\, -\\dfrac{3}{2}\\right\\}$</strong>.<br>' +
      '• <strong>Corresponding range:</strong> As $x$ covers $\\operatorname{Dom}(f \\circ f)$, $u = f(x)$ covers $\\mathbb{R} \\setminus \\{-1, 1\\}$; excluding $f(1) = \\frac{3}{2}$ in addition to the horizontal asymptote $1$ gives <strong>$\\operatorname{Ran}(f \\circ f) = \\mathbb{R} \\setminus \\left\\{1,\\, \\dfrac{3}{2}\\right\\}$</strong>.<br>' +
      '• <strong>Identity $f^{-1}(y) = -f(-y)$:</strong> For $y \\in \\mathbb{R} \\setminus \\{1\\}$:' +
      '$$-f(-y) = -\\left(1 + \\frac{1}{1 - y}\\right) = -1 + \\frac{1}{y - 1} = f^{-1}(y).$$' +
      '• <strong>Deduction for $(f \\circ f)^{-1}$:</strong> By part (b), $(f \\circ f)^{-1} = f^{-1} \\circ f^{-1}$. Using $f^{-1}(t) = -f(-t)$ twice:' +
      '$$(f \\circ f)^{-1}(y) = f^{-1}\\!\\bigl(f^{-1}(y)\\bigr) = f^{-1}\\!\\bigl(-f(-y)\\bigr) = -f\\!\\Bigl(-\\bigl(-f(-y)\\bigr)\\Bigr) = -f\\!\\bigl(f(-y)\\bigr) = \\mathbf{-(f \\circ f)(-y)}.$$' +
      '• <strong>Explicit formulas:</strong>' +
      '$$(f \\circ f)(x) = 1 + \\frac{1}{1 + \\left(1 + \\frac{1}{1+x}\\right)} = 1 + \\frac{1+x}{2x + 3} = \\mathbf{\\frac{3x + 4}{2x + 3}},$$' +
      '$$(f \\circ f)^{-1}(y) = -(f \\circ f)(-y) = -\\frac{4 - 3y}{3 - 2y} = \\mathbf{\\frac{3y - 4}{3 - 2y} = \\frac{4 - 3y}{2y - 3}}.$$' +
      '<em>(Note: The handwritten answer key flips the sign of both numerator and denominator on its final line, writing $\\frac{3y - 4}{2y - 3}$, which evaluates to $-1$ at $y = (f \\circ f)(1) = \\frac{7}{5}$ instead of $1$; the correct formula is $\\frac{3y - 4}{3 - 2y}$.)</em>'
  },

  // ============================================================================
  // SECTION C · VECTORS AND MATRICES (Q7–Q9 · 100 MARKS EACH)
  // ============================================================================
  {
    id: 'MA19-Q7',
    numberLabel: 'Q7',
    year: '19 Batch · Sept 2020',
    unit: 'Vectors',
    section: 'Section C · Vectors and Matrices',
    layoutTag: 'Structured · Work Done, Projections, Angles & Triple Product (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(d) on work done by a constant force, orthogonal vector projection, angles between vectors, and the vector triple product.',
    subParts: [
      {
        label: '(a)',
        marks: '25 Marks',
        text: 'A Force of magnitude $9$ acting parallel to $(2\\underline{i} - 2\\underline{j} + \\underline{k})$ displaces the point of application from $(1, 2, 3)$ to $(5, 3, 7)$. Compute the total work done here.'
      },
      {
        label: '(b)',
        marks: '25 Marks',
        text: 'The vectors $\\underline{v}_1 = (1, 2, 3)$ and $\\underline{v}_2 = (2, -1, 3)$ are defined in $\\mathbb{R}^3$. Compute the scalar component of the orthogonal projection of $\\underline{v}_1$ on $\\underline{v}_2$.'
      },
      {
        label: '(c)',
        marks: '25 Marks',
        text: 'Find the angle between the vectors $(\\underline{i} + 2\\underline{j} + 8\\underline{k})$ and $(2\\underline{i} + 3\\underline{j} - \\underline{k})$.'
      },
      {
        label: '(d)',
        marks: '25 Marks',
        text: 'The three unit vectors $\\hat{a}, \\hat{b}$ and $\\hat{c}$ follow the property $\\hat{a} \\times (\\hat{b} \\times \\hat{c}) = \\dfrac{1}{2}\\hat{b}$. Find the angle between $\\hat{a}$ and $\\hat{c}$.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), normalise $\\underline{u} = 2\\underline{i} - 2\\underline{j} + \\underline{k}$ ($|\\underline{u}| = 3$) to get $\\underline{F} = 9\\hat{u}$, then compute $W = \\underline{F} \\cdot \\underline{d}$ where $\\underline{d} = (5, 3, 7) - (1, 2, 3)$.',
      'In (b), the scalar component of $\\underline{v}_1$ onto $\\underline{v}_2$ is $\\frac{\\underline{v}_1 \\cdot \\underline{v}_2}{|\\underline{v}_2|}$; in (c), evaluate the dot product first.',
      'In (d), expand $\\hat{a} \\times (\\hat{b} \\times \\hat{c}) = (\\hat{a} \\cdot \\hat{c})\\hat{b} - (\\hat{a} \\cdot \\hat{b})\\hat{c}$ and use linear independence of $\\hat{b}$ and $\\hat{c}$ (implied by $\\frac{1}{2}\\hat{b} \\neq \\underline{0}$).'
    ],
    exp:
      '<strong>(a) Total work done [25 Marks]:</strong><br>' +
      'Let $\\underline{u} = 2\\underline{i} - 2\\underline{j} + \\underline{k}$. Its magnitude is $|\\underline{u}| = \\sqrt{2^2 + (-2)^2 + 1^2} = \\sqrt{9} = 3$.<br>' +
      'The force of magnitude $9$ acting in the direction of $\\underline{u}$ is:' +
      '$$\\underline{F} = 9\\frac{\\underline{u}}{|\\underline{u}|} = 3(2\\underline{i} - 2\\underline{j} + \\underline{k}) = 6\\underline{i} - 6\\underline{j} + 3\\underline{k}.$$' +
      'The displacement vector from $(1, 2, 3)$ to $(5, 3, 7)$ is:' +
      '$$\\underline{d} = (5 - 1)\\underline{i} + (3 - 2)\\underline{j} + (7 - 3)\\underline{k} = 4\\underline{i} + \\underline{j} + 4\\underline{k}.$$' +
      'Therefore the total work done is:' +
      '$$W = \\underline{F} \\cdot \\underline{d} = (6)(4) + (-6)(1) + (3)(4) = 24 - 6 + 12 = \\mathbf{30 \\text{ units}}$$' +
      '<em>(or $-30$ units if the force acts antiparallel to $\\underline{u}$).</em><br><br>' +
      '<strong>(b) Scalar component of projection of $\\underline{v}_1$ on $\\underline{v}_2$ [25 Marks]:</strong><br>' +
      'Compute the dot product and norm:' +
      '$$\\underline{v}_1 \\cdot \\underline{v}_2 = (1)(2) + (2)(-1) + (3)(3) = 2 - 2 + 9 = 9, \\qquad |\\underline{v}_2| = \\sqrt{2^2 + (-1)^2 + 3^2} = \\sqrt{14}.$$' +
      'The scalar component of the orthogonal projection of $\\underline{v}_1$ onto $\\underline{v}_2$ is:' +
      '$$\\operatorname{comp}_{\\underline{v}_2} \\underline{v}_1 = \\frac{\\underline{v}_1 \\cdot \\underline{v}_2}{|\\underline{v}_2|} = \\mathbf{\\frac{9}{\\sqrt{14}} = \\frac{9\\sqrt{14}}{14}} \\approx 2.4054.$$' +
      '<strong>(c) Angle between $(\\underline{i} + 2\\underline{j} + 8\\underline{k})$ and $(2\\underline{i} + 3\\underline{j} - \\underline{k})$ [25 Marks]:</strong><br>' +
      'Let $\\underline{p} = (1, 2, 8)$ and $\\underline{q} = (2, 3, -1)$. Both are non-zero ($|\\underline{p}| = \\sqrt{69}$, $|\\underline{q}| = \\sqrt{14}$), and their dot product is:' +
      '$$\\underline{p} \\cdot \\underline{q} = (1)(2) + (2)(3) + (8)(-1) = 2 + 6 - 8 = 0.$$' +
      'Thus $\\cos\\theta = \\frac{\\underline{p} \\cdot \\underline{q}}{|\\underline{p}|\\,|\\underline{q}|} = 0$, so the vectors are perpendicular and the angle between them is <strong>$\\theta = \\dfrac{\\pi}{2}$ (or $90^\\circ$)</strong>.<br><br>' +
      '<strong>(d) Angle between $\\hat{a}$ and $\\hat{c}$ from $\\hat{a} \\times (\\hat{b} \\times \\hat{c}) = \\frac{1}{2}\\hat{b}$ [25 Marks]:</strong><br>' +
      'Expand the vector triple product:' +
      '$$\\hat{a} \\times (\\hat{b} \\times \\hat{c}) = (\\hat{a} \\cdot \\hat{c})\\hat{b} - (\\hat{a} \\cdot \\hat{b})\\hat{c} = \\frac{1}{2}\\hat{b} \\implies \\left(\\hat{a} \\cdot \\hat{c} - \\frac{1}{2}\\right)\\hat{b} - (\\hat{a} \\cdot \\hat{b})\\hat{c} = \\underline{0}.$$' +
      'Since $\\hat{a} \\times (\\hat{b} \\times \\hat{c}) = \\frac{1}{2}\\hat{b} \\neq \\underline{0}$ (as $|\\hat{b}| = 1$), we must have $\\hat{b} \\times \\hat{c} \\neq \\underline{0}$, meaning $\\hat{b}$ and $\\hat{c}$ are linearly independent. Therefore both scalar coefficients must vanish:' +
      '$$\\hat{a} \\cdot \\hat{c} = \\frac{1}{2} \\qquad \\text{and} \\qquad \\hat{a} \\cdot \\hat{b} = 0.$$' +
      'Because $\\hat{a}$ and $\\hat{c}$ are unit vectors ($|\\hat{a}| = |\\hat{c}| = 1$), the angle $\\theta \\in [0, \\pi]$ between $\\hat{a}$ and $\\hat{c}$ satisfies $\\cos\\theta = \\hat{a} \\cdot \\hat{c} = \\frac{1}{2}$, hence <strong>$\\theta = \\dfrac{\\pi}{3}$ (or $60^\\circ$)</strong>.'
  },
  {
    id: 'MA19-Q8',
    numberLabel: 'Q8',
    year: '19 Batch · Sept 2020',
    unit: 'Vectors',
    section: 'Section C · Vectors and Matrices',
    layoutTag: 'Structured · 3D Straight Lines & Angles (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(c) on perpendicular lines from a point to a 3D line, collinear points, and the angle between two 3D lines.',
    subParts: [
      {
        label: '(a)',
        marks: '40 Marks',
        text: 'Find the equation of the straight line that passes through the point $(4, 1, 1)$ and meets the line $$\\frac{x - 1}{3} = \\frac{y + 8}{-1} = \\frac{z - 4}{1}$$ at a right angle.'
      },
      {
        label: '(b)',
        marks: '30 Marks',
        text: 'The point $A$ with coordinates $(0, a, b)$ lies on the line $L$ represented by $(6, 19, -1) + \\mu(1, 4, -2)$. Find the values of $a$ and $b$.'
      },
      {
        label: '(c)',
        marks: '30 Marks',
        text: 'Let $L_1$ and $L_2$ be two lines represented by their parametric equations as follows: $$\\begin{aligned} L_1 &: x = 1 + 4t,\\; y = 5 - 4t,\\; z = -1 + 5t \\\\ L_2 &: x = 2 + 8t,\\; y = 4 - 3t,\\; z = 5 + t \\end{aligned}$$ Find the cosine of the angle between $L_1$ and $L_2$.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), parameterise the given line as $Q(t) = (1 + 3t, -8 - t, 4 + t)$ with direction $\\underline{d} = (3, -1, 1)$ and solve $\\overrightarrow{PQ} \\cdot \\underline{d} = 0$ for $t$.',
      'In (b), set the $x$-coordinate $6 + \\mu = 0$ to find $\\mu = -6$, then substitute into the $y$- and $z$-coordinates to read off $a$ and $b$.',
      'In (c), extract the direction vectors $\\underline{d}_1 = (4, -4, 5)$ and $\\underline{d}_2 = (8, -3, 1)$ and compute $\\cos\\theta = \\frac{|\\underline{d}_1 \\cdot \\underline{d}_2|}{|\\underline{d}_1|\\,|\\underline{d}_2|}$.'
    ],
    exp:
      '<strong>(a) Line through $P(4, 1, 1)$ meeting $L$ at a right angle [40 Marks]:</strong><br>' +
      'Write the given line $L$ in parametric form with parameter $t \\in \\mathbb{R}$:' +
      '$$Q(t) = (1 + 3t,\\; -8 - t,\\; 4 + t), \\qquad \\underline{d} = (3, -1, 1).$$' +
      'Let $Q(t)$ be the foot of the perpendicular from $P(4, 1, 1)$ to $L$. Then:' +
      '$$\\overrightarrow{PQ} = (1 + 3t - 4,\\; -8 - t - 1,\\; 4 + t - 1) = (3t - 3,\\; -t - 9,\\; t + 3).$$' +
      'Imposing $\\overrightarrow{PQ} \\perp \\underline{d}$, i.e. $\\overrightarrow{PQ} \\cdot \\underline{d} = 0$:' +
      '$$3(3t - 3) + (-1)(-t - 9) + 1(t + 3) = 0 \\implies 11t + 3 = 0 \\implies t = -\\frac{3}{11}.$$' +
      'Substituting $t = -\\frac{3}{11}$ gives the foot $Q = \\left(\\frac{2}{11},\\, -\\frac{85}{11},\\, \\frac{41}{11}\\right)$ and direction vector:' +
      '$$\\overrightarrow{PQ} = \\left(-\\frac{42}{11},\\; -\\frac{96}{11},\\; \\frac{30}{11}\\right) = -\\frac{6}{11}(7,\\; 16,\\; -5).$$' +
      'Taking $(7, 16, -5)$ as a clean integer direction vector, the equation of the required straight line is:<br>' +
      '• <strong>Vector form:</strong> <strong>$\\underline{r} = (4, 1, 1) + \\lambda(7, 16, -5)$</strong>, $\\lambda \\in \\mathbb{R}$.<br>' +
      '• <strong>Symmetric (Cartesian) form:</strong> <strong>$\\dfrac{x - 4}{7} = \\dfrac{y - 1}{16} = \\dfrac{z - 1}{-5}$</strong>.<br><br>' +
      '<strong>(b) Coordinates $a$ and $b$ of $A(0, a, b)$ on $L$ [30 Marks]:</strong><br>' +
      'Since $(0, a, b) = (6 + \\mu,\\; 19 + 4\\mu,\\; -1 - 2\\mu)$ for some $\\mu \\in \\mathbb{R}$:<br>' +
      '• From the $x$-coordinate: $6 + \\mu = 0 \\implies \\mu = -6$.<br>' +
      '• From the $y$-coordinate: $a = 19 + 4(-6) = 19 - 24 = \\mathbf{-5}$.<br>' +
      '• From the $z$-coordinate: $b = -1 - 2(-6) = -1 + 12 = \\mathbf{11}$.<br>' +
      'Hence <strong>$a = -5$</strong> and <strong>$b = 11$</strong>.<br><br>' +
      '<strong>(c) Cosine of the angle between $L_1$ and $L_2$ [30 Marks]:</strong><br>' +
      'The direction vectors of $L_1$ and $L_2$ are $\\underline{d}_1 = (4, -4, 5)$ and $\\underline{d}_2 = (8, -3, 1)$.<br>' +
      '• $\\underline{d}_1 \\cdot \\underline{d}_2 = (4)(8) + (-4)(-3) + (5)(1) = 32 + 12 + 5 = 49$.<br>' +
      '• $|\\underline{d}_1| = \\sqrt{4^2 + (-4)^2 + 5^2} = \\sqrt{16 + 16 + 25} = \\sqrt{57}$.<br>' +
      '• $|\\underline{d}_2| = \\sqrt{8^2 + (-3)^2 + 1^2} = \\sqrt{64 + 9 + 1} = \\sqrt{74}$.<br>' +
      'Hence the cosine of the (acute) angle $\\theta$ between $L_1$ and $L_2$ is:' +
      '$$\\cos\\theta = \\frac{|\\underline{d}_1 \\cdot \\underline{d}_2|}{|\\underline{d}_1|\\,|\\underline{d}_2|} = \\frac{49}{\\sqrt{57}\\sqrt{74}} = \\mathbf{\\frac{49}{\\sqrt{4218}} = \\frac{49\\sqrt{4218}}{4218}} \\approx 0.7545.$$'
  },
  {
    id: 'MA19-Q9',
    numberLabel: 'Q9',
    year: '19 Batch · Sept 2020',
    unit: 'Matrices',
    section: 'Section C · Vectors and Matrices',
    layoutTag: 'Structured · Matrix Inverse Method, Row-Echelon Form & Rank (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(c) on solving linear systems via the matrix inverse method, Gaussian elimination to row-echelon form, matrix rank, and system consistency.',
    subParts: [
      {
        label: '(a)',
        marks: '40 Marks',
        text: 'Solve the following system of equations using the inverse method: $$\\begin{aligned} x + 2y + 3z &= 6 \\\\ 2x - 3y + 2z &= 14 \\\\ 3x + y - z &= -2 \\end{aligned}$$'
      },
      {
        label: '(b)',
        marks: '40 Marks',
        text: 'Transform the following matrix into the row-echelon form and find the rank of the matrix: $$\\begin{pmatrix} 2 & -2 & 4 & -2 \\\\ 2 & 1 & 10 & 7 \\\\ -4 & 4 & -8 & 4 \\\\ 4 & -1 & 14 & 6 \\end{pmatrix}$$'
      },
      {
        label: '(c)',
        marks: '20 Marks',
        text: 'Using part (b) determine the solution of the system: $$\\begin{aligned} 2a - 2b + 4c &= -2 \\\\ 2a + b + 10c &= 7 \\\\ -4a + 4b - 8c &= 4 \\\\ 4a - b + 14c &= 6 \\end{aligned}$$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), compute $\\det(A) = 50$, form the cofactor matrix $C$ and adjugate $C^T$, then multiply $A^{-1} = \\frac{1}{50}\\operatorname{adj}(A)$ by $(6, 14, -2)^T$.',
      'In (b), scale $R_1$ by $\\frac{1}{2}$ and eliminate column 1 from $R_2, R_3, R_4$; notice $R_3$ vanishes immediately, while $R_2$ and $R_4$ differ only in the 4th column.',
      'In (c), recognise that the $4 \\times 4$ matrix in (b) is the augmented matrix $[M \\mid \\mathbf{d}]$ of the system; check the row containing $[0\\; 0\\; 0 \\mid 1]$.'
    ],
    exp:
      '<strong>(a) Solving the system using the inverse method [40 Marks]:</strong><br>' +
      'Write the system as $A\\mathbf{x} = \\mathbf{b}$ where:' +
      '$$A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 2 & -3 & 2 \\\\ 3 & 1 & -1 \\end{pmatrix}, \\qquad \\mathbf{x} = \\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix}, \\qquad \\mathbf{b} = \\begin{pmatrix} 6 \\\\ 14 \\\\ -2 \\end{pmatrix}.$$' +
      'Compute $\\det(A)$ along row 1:' +
      '$$\\det(A) = 1(3 - 2) - 2(-2 - 6) + 3(2 + 9) = 1 + 16 + 33 = 50 \\neq 0.$$' +
      'Compute the cofactor matrix $C$ and adjugate $\\operatorname{adj}(A) = C^T$:' +
      '$$C = \\begin{pmatrix} 1 & 8 & 11 \\\\ 5 & -10 & 5 \\\\ 13 & 4 & -7 \\end{pmatrix}, \\qquad A^{-1} = \\frac{1}{\\det(A)}C^T = \\frac{1}{50}\\begin{pmatrix} 1 & 5 & 13 \\\\ 8 & -10 & 4 \\\\ 11 & 5 & -7 \\end{pmatrix}.$$' +
      'Multiplying $\\mathbf{x} = A^{-1}\\mathbf{b}$:' +
      '$$\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} = \\frac{1}{50}\\begin{pmatrix} 1(6) + 5(14) + 13(-2) \\\\ 8(6) - 10(14) + 4(-2) \\\\ 11(6) + 5(14) - 7(-2) \\end{pmatrix} = \\frac{1}{50}\\begin{pmatrix} 50 \\\\ -100 \\\\ 150 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ -2 \\\\ 3 \\end{pmatrix}.$$' +
      'Hence the unique solution is <strong>$x = 1,\\; y = -2,\\; z = 3$</strong>.<br><br>' +
      '<strong>(b) Row-echelon form and rank [40 Marks]:</strong><br>' +
      'Apply elementary row operations:' +
      '$$\\begin{pmatrix} 2 & -2 & 4 & -2 \\\\ 2 & 1 & 10 & 7 \\\\ -4 & 4 & -8 & 4 \\\\ 4 & -1 & 14 & 6 \\end{pmatrix} \\xrightarrow{R_1 \\leftarrow \\frac{1}{2}R_1} \\begin{pmatrix} 1 & -1 & 2 & -1 \\\\ 2 & 1 & 10 & 7 \\\\ -4 & 4 & -8 & 4 \\\\ 4 & -1 & 14 & 6 \\end{pmatrix}$$' +
      '$$\\xrightarrow{\\substack{R_2 \\leftarrow R_2 - 2R_1 \\\\ R_3 \\leftarrow R_3 + 4R_1 \\\\ R_4 \\leftarrow R_4 - 4R_1}} \\begin{pmatrix} 1 & -1 & 2 & -1 \\\\ 0 & 3 & 6 & 9 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 3 & 6 & 10 \\end{pmatrix} \\xrightarrow{\\substack{R_2 \\leftarrow \\frac{1}{3}R_2 \\\\ R_3 \\leftrightarrow R_4}} \\begin{pmatrix} 1 & -1 & 2 & -1 \\\\ 0 & 1 & 2 & 3 \\\\ 0 & 3 & 6 & 10 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix} \\xrightarrow{R_3 \\leftarrow R_3 - 3R_2} \\begin{pmatrix} 1 & -1 & 2 & -1 \\\\ 0 & 1 & 2 & 3 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}.$$' +
      'The row-echelon form has $3$ non-zero rows (pivots in columns $1$, $2$, and $4$), so <strong>$\\operatorname{rank} = 3$</strong>.<br><br>' +
      '<strong>(c) Solution of the system using part (b) [20 Marks]:</strong><br>' +
      'The matrix in part (b) is precisely the augmented matrix $[M \\mid \\mathbf{d}]$ of the given linear system in $(a, b, c)$. From its row-echelon form:' +
      '$$\\left(\\begin{array}{ccc|c} 1 & -1 & 2 & -1 \\\\ 0 & 1 & 2 & 3 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 0 & 0 \\end{array}\\right),$$' +
      'the third row reads $0a + 0b + 0c = 1$ (a contradiction). Equivalently, $\\operatorname{rank}(M) = 2 \\neq 3 = \\operatorname{rank}([M \\mid \\mathbf{d}])$ (note that Equation 1 + Equation 2 gives $4a - b + 14c = 5$, contradicting Equation 4 which gives $4a - b + 14c = 6$).<br>' +
      'Therefore the system is <strong>inconsistent and has no solution</strong>.'
  }
];
