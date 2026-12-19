import type { PlaygroundQuestion } from '../types';

export const MA1014_2018_QUESTIONS: PlaygroundQuestion[] = [
  {
    id: 'MA17-Q1',
    numberLabel: 'Q1',
    year: '17 Batch · July 2018',
    unit: 'Logic & Set Theory',
    section: 'Section A · Logic and Set Theory',
    layoutTag: 'Structured · Propositional Logic, Inference & Quantifiers (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(d) on propositional truth evaluation, logical rules of inference, valid arguments, and $\\varepsilon$–$\\delta$ quantifier statements.',
    subParts: [
      {
        label: '(a)',
        marks: '10 Marks',
        text: 'Given $p$ and $q$ are true and $r$ and $s$ are false, find the truth value of the following expression. $$[\\sim(p \\land q) \\lor \\sim r] \\lor [\\{(\\sim(p \\land q)) \\lor \\sim r\\} \\land s]$$'
      },
      {
        label: '(b)',
        marks: '30 Marks',
        text: 'By using logic rules of inference show that following are tautologies.'
      },
      {
        label: '(b)(i)',
        text: '$\\sim p \\land (p \\lor q) \\Rightarrow q$'
      },
      {
        label: '(b)(ii)',
        text: '$(p \\lor q) \\land (\\sim p \\lor r) \\Rightarrow (q \\lor r)$'
      },
      {
        label: '(c)',
        marks: '30 Marks',
        text: 'Show that $(\\sim q \\Rightarrow s)$ is a valid conclusion from the premises $p \\Rightarrow q$, $\\sim r \\lor s$ and $p \\lor r$.'
      },
      {
        label: '(d)',
        marks: '30 Marks',
        text: 'A statement is given: $$\\forall \\varepsilon > 0\\;\\exists \\delta > 0\\;|x - x_0| < \\delta \\Rightarrow |f(x) - 7| < \\varepsilon$$ Consider the following functions $$f(x) = \\begin{cases} 2x + 3 & \\text{if } x \\neq 2 \\\\ 7 & \\text{if } x = 2 \\end{cases} \\qquad\\qquad f(x) = \\begin{cases} 2x + 3 & \\text{if } x \\le 2 \\\\ 7x + 5 & \\text{if } x > 2 \\end{cases}$$'
      },
      {
        label: '(d)(i)',
        text: 'Is $\\delta$ depends on $\\varepsilon$ or $\\varepsilon$ depends on $\\delta$?'
      },
      {
        label: '(d)(ii)',
        text: 'State whether each of the above functions satisfy the statement when $x_0 = 2$?'
      },
      {
        label: '(d)(iii)',
        text: 'Justify your answers of (ii) graphically without any proofs.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), substitute $p = q = T$ and $r = s = F$, or let $X = \\sim(p \\land q) \\lor \\sim r$ and note $X \\lor (X \\land s) \\equiv X$ by absorption.',
      'In (b) and (c), convert disjunctions to implications via $u \\lor v \\equiv (\\sim u \\Rightarrow v)$ and combine with Modus Ponens, Hypothetical Syllogism, or Constructive Dilemma.',
      'In (d), quantifier order $\\forall \\varepsilon \\,\\exists \\delta$ fixes dependence; check left/right values of each $f$ at $x_0 = 2$ (note $7(2) + 5 = 19 \\neq 7$).'
    ],
    exp:
      '<strong>(a) Truth value evaluation [10 Marks]:</strong><br>' +
      'Given $p = T$, $q = T$, $r = F$, $s = F$:<br>' +
      '• $p \\land q = T \\land T = T \\implies \\sim(p \\land q) = F$.<br>' +
      '• $\\sim r = \\sim F = T$.<br>' +
      '• Let $X = \\sim(p \\land q) \\lor \\sim r = F \\lor T = T$.<br>' +
      'Then the expression is $[X] \\lor [\\{X\\} \\land s] = T \\lor (T \\land F) = T \\lor F = T$.<br>' +
      'Therefore the truth value of the expression is <strong>True ($T$)</strong>.<br><br>' +
      '<strong>(b) Tautologies using rules of inference [30 Marks]:</strong><br>' +
      '• <strong>(i) Show $\\sim p \\land (p \\lor q) \\Rightarrow q$:</strong><br>' +
      'Assume the antecedent premises:<br>' +
      '1. $\\sim p \\land (p \\lor q)$ (Hypothesis)<br>' +
      '2. $\\sim p$ (Simplification from 1)<br>' +
      '3. $p \\lor q$ (Simplification from 1)<br>' +
      '4. $\\sim(\\sim p) \\lor q$ (Double Negation on 3)<br>' +
      '5. $\\sim p \\Rightarrow q$ (Material Implication from 4)<br>' +
      '6. $q$ (Modus Ponens from 2 and 5; equivalently Disjunctive Syllogism directly from 2 and 3).<br>' +
      'By Conditional Proof, <strong>$\\sim p \\land (p \\lor q) \\Rightarrow q$ is a tautology</strong>.<br><br>' +
      '• <strong>(ii) Show $(p \\lor q) \\land (\\sim p \\lor r) \\Rightarrow (q \\lor r)$:</strong><br>' +
      'Assume the antecedent premises:<br>' +
      '1. $(p \\lor q) \\land (\\sim p \\lor r)$ (Hypothesis)<br>' +
      '2. $p \\lor q$ (Simplification from 1)<br>' +
      '3. $\\sim p \\lor r$ (Simplification from 1)<br>' +
      '4. $q \\lor p$ (Commutative Law on 2)<br>' +
      '5. $\\sim(\\sim q) \\lor p$ (Double Negation on 4)<br>' +
      '6. $\\sim q \\Rightarrow p$ (Material Implication from 5)<br>' +
      '7. $p \\Rightarrow r$ (Material Implication from 3)<br>' +
      '8. $\\sim q \\Rightarrow r$ (Hypothetical Syllogism from 6 and 7)<br>' +
      '9. $\\sim(\\sim q) \\lor r$ (Material Implication from 8)<br>' +
      '10. $q \\lor r$ (Double Negation on 9).<br>' +
      '<em>(Equivalently: derive $\\sim p \\Rightarrow q$ and $p \\Rightarrow r$, then apply Constructive Dilemma with the tautology $p \\lor \\sim p$ to obtain $q \\lor r$.)</em><br>' +
      'By Conditional Proof, <strong>$(p \\lor q) \\land (\\sim p \\lor r) \\Rightarrow (q \\lor r)$ is a tautology</strong>.<br><br>' +
      '<strong>(c) Valid conclusion $(\\sim q \\Rightarrow s)$ [30 Marks]:</strong><br>' +
      '1. $p \\Rightarrow q$ (Premise)<br>' +
      '2. $\\sim r \\lor s$ (Premise)<br>' +
      '3. $r \\Rightarrow s$ (Material Implication from 2)<br>' +
      '4. $p \\lor r$ (Premise)<br>' +
      '5. $q \\lor s$ (Constructive Dilemma from 1, 3, and 4)<br>' +
      '6. $\\sim(\\sim q) \\lor s$ (Double Negation on 5)<br>' +
      '7. $\\sim q \\Rightarrow s$ (Material Implication from 6).<br>' +
      'Hence <strong>$\\sim q \\Rightarrow s$ is a valid conclusion</strong>.<br><br>' +
      '<strong>(d) Quantifier statement and piecewise functions [30 Marks]:</strong><br>' +
      '• <strong>(i) Dependence:</strong> Because $\\forall \\varepsilon > 0$ precedes $\\exists \\delta > 0$, <strong>$\\delta$ depends on $\\varepsilon$</strong> (for every arbitrarily given $\\varepsilon > 0$, a suitable $\\delta > 0$ must be chosen).<br>' +
      '• <strong>(ii) At $x_0 = 2$:</strong><br>' +
      '&nbsp;&nbsp;1. For the <strong>first function</strong>, $2(2) + 3 = 7 = f(2)$, so $f(x) = 2x + 3$ everywhere. Thus $|f(x) - 7| = 2|x - 2| < \\varepsilon$ whenever $|x - 2| < \\delta = \\frac{\\varepsilon}{2}$. It <strong>satisfies the statement</strong>.<br>' +
      '&nbsp;&nbsp;2. For the <strong>second function</strong>, $f(x) = 2x + 3 \\to 7$ as $x \\to 2^-$ with $f(2) = 7$, whereas $f(x) = 7x + 5 \\to 19$ as $x \\to 2^+$. For any $0 < \\varepsilon \\le 12$ (e.g. $\\varepsilon = 1$) and every $\\delta > 0$, points $x \\in (2, 2 + \\delta)$ give $|f(x) - 7| > 12 \\ge \\varepsilon$. It <strong>does not satisfy the statement</strong>.<br>' +
      '• <strong>(iii) Graphical justification:</strong><br>' +
      '&nbsp;&nbsp;1. The graph of the first function is the unbroken straight line $y = 2x + 3$ passing smoothly through $(2, 7)$. For any horizontal strip $y \\in (7 - \\varepsilon, 7 + \\varepsilon)$, projecting its intersection with the line down onto the $x$-axis gives an open interval $(2 - \\delta, 2 + \\delta)$ (with $\\delta = \\varepsilon/2$) within which the entire graph stays inside the horizontal strip.<br>' +
      '&nbsp;&nbsp;2. The graph of the second function follows $y = 2x + 3$ up to a solid dot at $(2, 7)$, then jumps discontinuously to an open circle at $(2, 19)$ and climbs along $y = 7x + 5$ for $x > 2$. For a tight horizontal strip around $y = 7$ (such as $7 - 1 < y < 7 + 1$), every vertical band $(2 - \\delta, 2 + \\delta)$ around $x = 2$ contains $x > 2$ whose graph points lie above $y = 19$, outside the strip.'
  },
  {
    id: 'MA17-Q2',
    numberLabel: 'Q2',
    year: '17 Batch · July 2018',
    unit: 'Logic & Set Theory',
    section: 'Section A · Logic and Set Theory',
    layoutTag: 'Structured · Predicate Logic, Induction, Contradiction & Set Theory (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(e) on quantified inference, mathematical induction, proof by contradiction, power sets, and set identities.',
    subParts: [
      {
        label: '(a)',
        marks: '30 Marks',
        text: 'Let the domain of discourse over all numbers. Two premises are:<br>All integers are rational numbers.<br>The real number $\\pi$ is not a rational number.<br>Taking<br>$P(x)$: $x$ is an integer<br>$Q(x)$: $x$ is a rational number.<br>$R(x)$: $x$ is a real number'
      },
      {
        label: '(a)(i)',
        text: 'Write down the premises using quantifiers.'
      },
      {
        label: '(a)(ii)',
        text: 'Conclude that $\\exists x\\,(R(x) \\land \\sim P(x))$'
      },
      {
        label: '(b)',
        marks: '20 Marks',
        text: 'Prove that for any integer $n \\ge 23$ there exist non negative integers $x$ and $y$ such that $n = 7x + 3y$.'
      },
      {
        label: '(c)',
        marks: '15 Marks',
        text: 'Using contradiction method show that for every real number $x \\in [0, \\pi/2]$, $\\sin x + \\cos x \\ge 1$.'
      },
      {
        label: '(d)',
        marks: '10 Marks',
        text: 'Let $P(B) = \\{\\emptyset,\\, \\{\\{\\;\\}\\},\\, \\{\\emptyset, \\{\\;\\}\\},\\, \\{\\{a\\}\\},\\, \\{\\emptyset, \\{a\\}\\},\\, \\{\\emptyset\\},\\, \\{\\{\\;\\}, \\{a\\}\\},\\, B\\}$. Write down the set $B$.'
      },
      {
        label: '(e)',
        marks: '25 Marks',
        text: 'Prove the following'
      },
      {
        label: '(e)(i)',
        text: '$(A \\times C) \\cap (B \\times D) = (A \\cap B) \\times (C \\cap D)$'
      },
      {
        label: '(e)(ii)',
        text: '$[(B - A)\' \\cap A] - A\' = A$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), translate "All integers are rational" as $\\forall x\\,(P(x) \\Rightarrow Q(x))$ and the $\\pi$-premise as $R(\\pi) \\land \\sim Q(\\pi)$, then apply Universal Instantiation, Modus Tollens, and Existential Generalization.',
      'In (b), use strong induction with 3 base cases $n = 23, 24, 25$ (then add $3$ to $k - 2$), or weak induction adjusting $(x, y)$ by $(+1, -2)$ or $(-2, +5)$. In (c), square $0 \\le \\sin x + \\cos x < 1$.',
      'In (d), read off the 3 singleton subsets inside $P(B)$ (each gives one element of $B$). In (e), use element-chasing for (i) and $X - Y = X \\cap Y\'$ with De Morgan and Absorption for (ii).'
    ],
    exp:
      '<strong>(a) Predicate logic and quantified inference [30 Marks]:</strong><br>' +
      '• <strong>(i) Premises:</strong><br>' +
      '&nbsp;&nbsp;1. <strong>$\\forall x\\,(P(x) \\Rightarrow Q(x))$</strong> ("All integers are rational numbers").<br>' +
      '&nbsp;&nbsp;2. <strong>$R(\\pi) \\land \\sim Q(\\pi)$</strong> ("The real number $\\pi$ is not a rational number").<br>' +
      '• <strong>(ii) Proof of $\\exists x\\,(R(x) \\land \\sim P(x))$:</strong><br>' +
      '1. $\\forall x\\,(P(x) \\Rightarrow Q(x))$ (Premise 1)<br>' +
      '2. $R(\\pi) \\land \\sim Q(\\pi)$ (Premise 2)<br>' +
      '3. $P(\\pi) \\Rightarrow Q(\\pi)$ (Universal Instantiation from 1, with $x = \\pi$)<br>' +
      '4. $\\sim Q(\\pi)$ (Simplification from 2)<br>' +
      '5. $\\sim P(\\pi)$ (Modus Tollens from 3 and 4)<br>' +
      '6. $R(\\pi)$ (Simplification from 2)<br>' +
      '7. $R(\\pi) \\land \\sim P(\\pi)$ (Conjunction from 6 and 5)<br>' +
      '8. <strong>$\\exists x\\,(R(x) \\land \\sim P(x))$</strong> (Existential Generalization from 7).<br><br>' +
      '<strong>(b) Mathematical induction for $n = 7x + 3y$ ($n \\ge 23$) [20 Marks]:</strong><br>' +
      'Let $S(n)$ be the statement: there exist integers $x, y \\ge 0$ such that $n = 7x + 3y$.<br>' +
      '<em>Base cases (strong induction):</em><br>' +
      '• $n = 23 = 7(2) + 3(3)$ ($x = 2, y = 3 \\ge 0$) $\\implies S(23)$ holds.<br>' +
      '• $n = 24 = 7(0) + 3(8)$ ($x = 0, y = 8 \\ge 0$) $\\implies S(24)$ holds.<br>' +
      '• $n = 25 = 7(1) + 3(6)$ ($x = 1, y = 6 \\ge 0$) $\\implies S(25)$ holds.<br>' +
      '<em>Inductive step:</em> Assume for some integer $k \\ge 25$ that $S(m)$ holds for all integers $m$ with $23 \\le m \\le k$. Consider $k + 1$. Since $k \\ge 25$, we have $23 \\le k - 2 \\le k$, so by the inductive hypothesis $k - 2 = 7x_0 + 3y_0$ for some integers $x_0, y_0 \\ge 0$. Then: $$k + 1 = (k - 2) + 3 = 7x_0 + 3(y_0 + 1),$$ with $x_0 \\ge 0$ and $y_0 + 1 \\ge 1 \\ge 0$, so $S(k + 1)$ holds.<br>' +
      'By Strong Mathematical Induction, <strong>$n = 7x + 3y$ has non-negative integer solutions for every integer $n \\ge 23$</strong>.<br>' +
      '<em>(Alternative weak induction from $k = 7x + 3y \\ge 23$: if $y \\ge 2$, write $k + 1 = 7(x + 1) + 3(y - 2)$; if $y \\in \\{0, 1\\}$, then $7x = k - 3y \\ge 20 \\implies x \\ge 3$, so write $k + 1 = 7(x - 2) + 3(y + 5)$.)</em><br><br>' +
      '<strong>(c) Proof by contradiction that $\\sin x + \\cos x \\ge 1$ on $[0, \\pi/2]$ [15 Marks]:</strong><br>' +
      'Suppose for the sake of contradiction that there exists $x \\in [0, \\pi/2]$ such that $\\sin x + \\cos x < 1$.<br>' +
      'Since $x \\in [0, \\pi/2]$, we have $\\sin x \\ge 0$ and $\\cos x \\ge 0$, so $0 \\le \\sin x + \\cos x < 1$. Squaring both sides preserves the strict inequality: $$(\\sin x + \\cos x)^2 < 1^2 \\implies (\\sin^2 x + \\cos^2 x) + 2\\sin x\\cos x < 1 \\implies 1 + \\sin(2x) < 1 \\implies \\sin(2x) < 0.$$' +
      'However, $x \\in [0, \\pi/2] \\implies 2x \\in [0, \\pi] \\implies \\sin(2x) \\ge 0$, a contradiction.<br>' +
      'Therefore <strong>$\\sin x + \\cos x \\ge 1$ for every $x \\in [0, \\pi/2]$</strong>.<br><br>' +
      '<strong>(d) Find the set $B$ from $P(B)$ [10 Marks]:</strong><br>' +
      'The power set $P(B)$ lists $8 = 2^3$ subsets of $B$, so $|B| = 3$. Reading the three singleton subsets $\\{\\emptyset\\}$, $\\{\\{\\;\\}\\}$, and $\\{\\{a\\}\\}$ from $P(B)$ gives: $$\\mathbf{B = \\{\\emptyset,\\; \\{\\;\\},\\; \\{a\\}\\}}.$$' +
      '<em>Note (printed paper anomaly):</em> In standard set theory $\\{\\;\\}$ and $\\emptyset$ denote the same empty set, which would collapse $B$ to a $2$-element set with only $4$ subsets; the printed paper treats $\\emptyset$ and $\\{\\;\\}$ as distinct symbols (and contains a stray double comma before $\\{\\emptyset, \\{\\;\\}\\}$).<br><br>' +
      '<strong>(e) Set-theory proofs [25 Marks]:</strong><br>' +
      '• <strong>(i) $(A \\times C) \\cap (B \\times D) = (A \\cap B) \\times (C \\cap D)$:</strong><br>' +
      'For any ordered pair $(x, y)$: $$\\begin{aligned} (x, y) \\in (A \\times C) \\cap (B \\times D) &\\iff (x, y) \\in A \\times C \\;\\land\\; (x, y) \\in B \\times D \\\\ &\\iff (x \\in A \\land y \\in C) \\;\\land\\; (x \\in B \\land y \\in D) \\\\ &\\iff (x \\in A \\land x \\in B) \\;\\land\\; (y \\in C \\land y \\in D) \\\\ &\\iff x \\in (A \\cap B) \\;\\land\\; y \\in (C \\cap D) \\\\ &\\iff (x, y) \\in (A \\cap B) \\times (C \\cap D). \\end{aligned}$$ Hence <strong>$(A \\times C) \\cap (B \\times D) = (A \\cap B) \\times (C \\cap D)$</strong>.<br><br>' +
      '• <strong>(ii) $[(B - A)\' \\cap A] - A\' = A$:</strong><br>' +
      'Using $X - Y = X \\cap Y\'$ and set-algebra laws: $$\\begin{aligned} [(B - A)\' \\cap A] - A\' &= [(B \\cap A\')\' \\cap A] \\cap (A\')\' && (\\text{Definition of difference}) \\\\ &= [(B\' \\cup (A\')\') \\cap A] \\cap A && (\\text{De Morgan\'s and Double Complement}) \\\\ &= [(B\' \\cup A) \\cap A] \\cap A && (\\text{Double Complement}) \\\\ &= A \\cap A && (\\text{Absorption Law}) \\\\ &= \\mathbf{A} && (\\text{Idempotent Law}). \\end{aligned}$$'
  },
  {
    id: 'MA17-Q3',
    numberLabel: 'Q3',
    year: '17 Batch · July 2018',
    unit: 'Logic & Set Theory',
    section: 'Section A · Logic and Set Theory',
    layoutTag: 'Structured · Relations, Boolean Algebra & Karnaugh Maps (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(e) on equivalence relations, flawed reflexivity proofs, Boolean algebra axioms, and Karnaugh-map minimization.',
    subParts: [
      {
        label: '(a)',
        marks: '25 Marks',
        text: 'Let $R$ be a reflexive and transitive relation on a set $S$. Define a relation $Y$ on $S$ as follows: $$\\forall a, b \\in S\\;\\bigl[(a, b) \\in Y \\Leftrightarrow \\bigl((a, b) \\in R \\land (b, a) \\in R\\bigr)\\bigr]$$ Prove that $Y$ is an equivalence relation.'
      },
      {
        label: '(b)',
        marks: '15 Marks',
        text: 'Let $R$ be a symmetric and transitive relation on a set $S$. Explain why the following proof is incorrect.<br><em>If $(a, b) \\in R$ then $(b, a) \\in R$ by symmetric property. By transitive property $(a, a) \\in R$. Therefore $R$ is reflexive.</em><br>Give example of relation such that symmetric and transitive but not reflexive.'
      },
      {
        label: '(c)',
        marks: '20 Marks',
        text: 'Using the definition and axioms of Boolean algebra prove that uniqueness property of complement.'
      },
      {
        label: '(d)',
        marks: '20 Marks',
        text: 'Show that the following equalities on Boolean expressions hold using axioms and theorems stating reasons of each step'
      },
      {
        label: '(d)(i)',
        text: '$(A + C) * (A * D + A * D\') + A * C + C = A + C$'
      },
      {
        label: '(d)(ii)',
        text: '$A\' * (A + B) + (B + A * A) * (A + B\') = A + B$'
      },
      {
        label: '(e)',
        marks: '20 Marks',
        text: 'Use Karnaugh map techniques to simplify: $$ABC\'D\' + A\'B\'C\'D\' + A\'BCD + A\'B\'CD + AB\'C\'D\' + A\'B\'CD\' + A\'BCD$$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), check reflexivity, symmetry, and transitivity of $Y$ directly from $R$. In (b), spot the hidden assumption that every $a \\in S$ is related to at least one $b \\in S$.',
      'In (c), suppose $y_1, y_2$ are both complements of $x$ and chain $y_1 = y_1 * 1 = y_1 * (x + y_2) = \\cdots = y_2$ using identity, complement, distributive, and commutative axioms.',
      'In (d), apply Distributive, Complement, Absorption, and Idempotent laws. In (e), note $A\'BCD$ is listed twice (6 distinct minterms) and watch the top–bottom wrap-around in the $A\'B\'$ column!'
    ],
    exp:
      '<strong>(a) Proof that $Y$ is an equivalence relation [25 Marks]:</strong><br>' +
      '• <em>Reflexive:</em> Let $a \\in S$. Since $R$ is reflexive, $(a, a) \\in R$. Thus $(a, a) \\in R \\land (a, a) \\in R$, which implies $(a, a) \\in Y$.<br>' +
      '• <em>Symmetric:</em> Let $a, b \\in S$ with $(a, b) \\in Y$. Then $(a, b) \\in R \\land (b, a) \\in R$. By commutativity of $\\land$, $(b, a) \\in R \\land (a, b) \\in R$, so $(b, a) \\in Y$.<br>' +
      '• <em>Transitive:</em> Let $a, b, c \\in S$ with $(a, b) \\in Y$ and $(b, c) \\in Y$. Then $(a, b) \\in R$, $(b, a) \\in R$, $(b, c) \\in R$, and $(c, b) \\in R$. Since $R$ is transitive, $(a, b) \\in R \\land (b, c) \\in R \\implies (a, c) \\in R$, and $(c, b) \\in R \\land (b, a) \\in R \\implies (c, a) \\in R$. Hence $(a, c) \\in R \\land (c, a) \\in R$, so $(a, c) \\in Y$.<br>' +
      'Since $Y$ is reflexive, symmetric, and transitive, <strong>$Y$ is an equivalence relation on $S$</strong>.<br><br>' +
      '<strong>(b) Flaw in the reflexivity proof &amp; counterexample [15 Marks]:</strong><br>' +
      '• <em>Why the proof is incorrect:</em> Reflexivity requires $(a, a) \\in R$ for <strong>every</strong> $a \\in S$. The argument begins with "If $(a, b) \\in R$...", which assumes that $a$ is related to at least one element $b \\in S$. For any isolated element $a \\in S$ that is not paired with any $b \\in S$, the hypothesis never holds and $(a, a)$ need not be in $R$.<br>' +
      '• <em>Counterexample:</em> Let <strong>$S = \\{1, 2\\}$ and $R = \\{(1, 1)\\}$</strong> (or simply $R = \\emptyset$ on $S = \\{1\\}$). Clearly $R$ is symmetric and transitive, yet $(2, 2) \\notin R$, so $R$ is <strong>not reflexive</strong>.<br><br>' +
      '<strong>(c) Uniqueness of Boolean complement [20 Marks]:</strong><br>' +
      'Suppose $y_1$ and $y_2$ are both complements of $x \\in B$, so $x + y_1 = 1$, $x * y_1 = 0$, $x + y_2 = 1$, and $x * y_2 = 0$. Then: $$\\begin{aligned} y_1 &= y_1 * 1 && (\\text{Identity}) \\\\ &= y_1 * (x + y_2) && (\\text{Complement: } x + y_2 = 1) \\\\ &= (y_1 * x) + (y_1 * y_2) && (\\text{Distributive}) \\\\ &= (x * y_1) + (y_1 * y_2) && (\\text{Commutative}) \\\\ &= 0 + (y_1 * y_2) && (\\text{Complement: } x * y_1 = 0) \\\\ &= (x * y_2) + (y_1 * y_2) && (\\text{Complement: } x * y_2 = 0) \\\\ &= (y_2 * x) + (y_2 * y_1) && (\\text{Commutative}) \\\\ &= y_2 * (x + y_1) && (\\text{Distributive}) \\\\ &= y_2 * 1 && (\\text{Complement: } x + y_1 = 1) \\\\ &= y_2 && (\\text{Identity}). \\end{aligned}$$ Hence <strong>$y_1 = y_2$</strong>, so the complement of $x$ is unique.<br><br>' +
      '<strong>(d) Boolean algebraic proofs [20 Marks]:</strong><br>' +
      '• <strong>(i):</strong> $$\\begin{aligned} (A + C) * (A * D + A * D\') + A * C + C &= (A + C) * [A * (D + D\')] + C && (\\text{Distributive; Absorption } A*C + C = C) \\\\ &= (A + C) * (A * 1) + C && (\\text{Complement } D + D\' = 1) \\\\ &= (A + C) * A + C && (\\text{Identity } A * 1 = A) \\\\ &= \\mathbf{A + C} && (\\text{Absorption } (A + C) * A = A). \\end{aligned}$$' +
      '• <strong>(ii):</strong> $$\\begin{aligned} A\' * (A + B) + (B + A * A) * (A + B\') &= A\' * (A + B) + (B + A) * (A + B\') && (\\text{Idempotent } A * A = A) \\\\ &= (A + B) * A\' + (A + B) * (A + B\') && (\\text{Commutative}) \\\\ &= (A + B) * [A\' + (A + B\')] && (\\text{Distributive}) \\\\ &= (A + B) * [(A\' + A) + B\'] && (\\text{Associative}) \\\\ &= (A + B) * (1 + B\') && (\\text{Complement } A\' + A = 1) \\\\ &= (A + B) * 1 && (\\text{Boundedness } 1 + B\' = 1) \\\\ &= \\mathbf{A + B} && (\\text{Identity}). \\end{aligned}$$<br>' +
      '<strong>(e) Karnaugh map simplification [20 Marks]:</strong><br>' +
      'Notice $A\'BCD$ appears twice (idempotence $X + X = X$), leaving $6$ distinct minterms: $m_0\\,(A\'B\'C\'D\')$, $m_2\\,(A\'B\'CD\')$, $m_3\\,(A\'B\'CD)$, $m_7\\,(A\'BCD)$, $m_8\\,(AB\'C\'D\')$, and $m_{12}\\,(ABC\'D\')$.<br>' +
      'Plotting on a $4 \\times 4$ K-map with columns $(AB = 00, 01, 11, 10)$ and rows $(CD = 00, 01, 11, 10)$:<br>' +
      '• Row $C\'D\'$ ($00$): $1$s at $A\'B\'$, $AB$, $AB\'$ ($m_0, m_{12}, m_8$).<br>' +
      '• Row $C\'D$ ($01$): all $0$s.<br>' +
      '• Row $CD$ ($11$): $1$s at $A\'B\'$, $A\'B$ ($m_3, m_7$).<br>' +
      '• Row $CD\'$ ($10$): $1$ at $A\'B\'$ ($m_2$).<br>' +
      'Optimal 2-cell groupings (using vertical wrap-around between rows $C\'D\'$ and $CD\'$):<br>' +
      '1. $\\{m_{12}, m_8\\} \\to AC\'D\'$ (essential, only cover of $m_{12}$).<br>' +
      '2. $\\{m_3, m_7\\} \\to A\'CD$ (essential, only cover of $m_7$).<br>' +
      '3. $\\{m_0, m_2\\} \\to A\'B\'D\'$ (covers the remaining two $1$s via top–bottom wrap-around in column $A\'B\'$).<br>' +
      'Minimal Sum-of-Products: <strong>$AC\'D\' + A\'B\'D\' + A\'CD$</strong> (equivalent minimal Product-of-Sums: $(A\' + C\')(C + D\')(A + B\' + D)$).'
  },
  {
    id: 'MA17-Q4',
    numberLabel: 'Q4',
    year: '17 Batch · July 2018',
    unit: 'Real Analysis',
    section: 'Section B · Real Analysis',
    layoutTag: 'Structured · Suprema/Infima, Multiplicative Functions & Limit Sums (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(c) on suprema and infima under positive affine transformations, multiplicative functional equations, and $\\varepsilon$–$\\delta$ limit proofs.',
    subParts: [
      {
        label: '(a)',
        marks: '45 Marks',
        text: 'Let $A$ be a bounded subset of $\\mathbb{R}$. Suppose that $\\lambda$ and $\\mu$ are positive constants. Define $B = \\{\\lambda a + \\mu \\mid a \\in A\\}$. Find the formulas for $\\sup B$ and $\\inf B$ in terms of $\\sup A$ and $\\inf A$. Prove your formulas.'
      },
      {
        label: '(b)',
        marks: '25 Marks',
        text: 'A function $f : \\mathbb{R} \\to \\mathbb{R}$ is said to be multiplicative if $$f(xy) = f(x) \\cdot f(y) \\quad \\forall x, y \\in \\mathbb{R}.$$ For such a function $f$, prove that exactly one of the following two possibilities will occur.<br>(i) $f(x) = 0 \\quad \\forall x \\in \\mathbb{R}$<br>(ii) $f(1) = 1$'
      },
      {
        label: '(c)',
        marks: '30 Marks',
        text: 'Let $f_1, f_2, \\dots, f_n$ be real valued functions defined on a domain containing $x = a$. For each $i \\in \\{1, 2, \\dots, n\\}$, suppose $\\lim_{x \\to a} f_i(x) = L_i$. Using the definition only, prove that $$\\lim_{x \\to a}\\bigl(f_1(x) + f_2(x) + \\cdots + f_n(x)\\bigr) = L_1 + L_2 + \\cdots + L_n.$$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), since $\\lambda > 0$, inequalities are preserved: $\\sup B = \\lambda \\sup A + \\mu$ and $\\inf B = \\lambda \\inf A + \\mu$. Prove each by checking bound property + least/greatest property.',
      'In (b), put $y = 1$ in $f(xy) = f(x)f(y)$ to get $f(x)[1 - f(1)] = 0$ for all $x \\in \\mathbb{R}$, then verify that (i) and (ii) cannot both hold at $x = 1$.',
      'In (c), given $\\varepsilon > 0$, choose $\\delta_i > 0$ so $|f_i(x) - L_i| < \\frac{\\varepsilon}{n}$ for $0 < |x - a| < \\delta_i$, set $\\delta = \\min\\{\\delta_1, \\dots, \\delta_n\\}$, and apply the triangle inequality.'
    ],
    exp:
      '<strong>(a) Formulas for $\\sup B$ and $\\inf B$ ($\\lambda, \\mu > 0$) [45 Marks]:</strong><br>' +
      'Assuming $A \\neq \\emptyset$, since $A$ is bounded, $\\alpha = \\sup A$ and $\\beta = \\inf A$ exist in $\\mathbb{R}$ by the Completeness Axiom. The formulas are: $$\\mathbf{\\sup B = \\lambda \\sup A + \\mu}, \\qquad \\mathbf{\\inf B = \\lambda \\inf A + \\mu}.$$' +
      '<em>Proof for $\\sup B$:</em><br>' +
      '1. <em>Upper bound:</em> For every $a \\in A$, $a \\le \\alpha$. Since $\\lambda > 0$, $\\lambda a + \\mu \\le \\lambda \\alpha + \\mu$. Hence $\\lambda \\alpha + \\mu$ is an upper bound of $B$ (so $B$ is bounded above and $\\sup B$ exists).<br>' +
      '2. <em>Least upper bound:</em> Let $M$ be any upper bound of $B$. Then $\\lambda a + \\mu \\le M$ for all $a \\in A$. Since $\\lambda > 0$, $a \\le \\frac{M - \\mu}{\\lambda}$ for all $a \\in A$, so $\\frac{M - \\mu}{\\lambda}$ is an upper bound of $A$. By definition of $\\sup A$, $\\alpha \\le \\frac{M - \\mu}{\\lambda} \\implies \\lambda \\alpha + \\mu \\le M$. Therefore $\\sup B = \\lambda \\sup A + \\mu$.<br><br>' +
      '<em>Proof for $\\inf B$:</em><br>' +
      '1. <em>Lower bound:</em> For every $a \\in A$, $a \\ge \\beta$. Since $\\lambda > 0$, $\\lambda a + \\mu \\ge \\lambda \\beta + \\mu$, so $\\lambda \\beta + \\mu$ is a lower bound of $B$.<br>' +
      '2. <em>Greatest lower bound:</em> Let $N$ be any lower bound of $B$. Then $\\lambda a + \\mu \\ge N \\implies a \\ge \\frac{N - \\mu}{\\lambda}$ for all $a \\in A$. Thus $\\frac{N - \\mu}{\\lambda}$ is a lower bound of $A$, giving $\\frac{N - \\mu}{\\lambda} \\le \\beta \\implies N \\le \\lambda \\beta + \\mu$. Therefore $\\inf B = \\lambda \\inf A + \\mu$.<br><br>' +
      '<strong>(b) Multiplicative function dichotomy [25 Marks]:</strong><br>' +
      '1. <em>At least one occurs:</em> Fix any $x \\in \\mathbb{R}$ and substitute $y = 1$ into $f(xy) = f(x)f(y)$: $$f(x) = f(x \\cdot 1) = f(x) f(1) \\implies f(x)\\bigl(1 - f(1)\\bigr) = 0 \\quad \\forall x \\in \\mathbb{R}.$$ If $f(1) = 1$, then (ii) holds. Otherwise $1 - f(1) \\neq 0$, which forces $f(x) = 0$ for every $x \\in \\mathbb{R}$, so (i) holds.<br>' +
      '2. <em>At most one occurs (mutually exclusive):</em> Suppose both (i) and (ii) held. Setting $x = 1$ in (i) gives $f(1) = 0$, contradicting (ii) ($f(1) = 1$).<br>' +
      'Hence <strong>exactly one of (i) $f(x) = 0\\;\\forall x \\in \\mathbb{R}$ or (ii) $f(1) = 1$ occurs</strong>.<br><br>' +
      '<strong>(c) $\\varepsilon$–$\\delta$ proof of the limit of a finite sum [30 Marks]:</strong><br>' +
      'Let $\\varepsilon > 0$ be given. Since $\\frac{\\varepsilon}{n} > 0$ and $\\lim_{x \\to a} f_i(x) = L_i$ for each $i \\in \\{1, 2, \\dots, n\\}$, there exists $\\delta_i > 0$ such that: $$0 < |x - a| < \\delta_i \\implies |f_i(x) - L_i| < \\frac{\\varepsilon}{n}.$$' +
      'Define $\\delta = \\min\\{\\delta_1, \\delta_2, \\dots, \\delta_n\\}$. Since $n$ is finite and each $\\delta_i > 0$, we have $\\delta > 0$. For all $x$ satisfying $0 < |x - a| < \\delta$, we have $0 < |x - a| < \\delta_i$ for every $i = 1, \\dots, n$. By the triangle inequality: $$\\begin{aligned} \\bigl|(f_1(x) + \\cdots + f_n(x)) - (L_1 + \\cdots + L_n)\\bigr| &= \\left|\\sum_{i=1}^n (f_i(x) - L_i)\\right| \\\\ &\\le \\sum_{i=1}^n |f_i(x) - L_i| < \\sum_{i=1}^n \\frac{\\varepsilon}{n} = \\varepsilon. \\end{aligned}$$ Therefore, by the $\\varepsilon$–$\\delta$ definition, <strong>$\\lim_{x \\to a}(f_1(x) + f_2(x) + \\cdots + f_n(x)) = L_1 + L_2 + \\cdots + L_n$</strong>.'
  },
  {
    id: 'MA17-Q5',
    numberLabel: 'Q5',
    year: '17 Batch · July 2018',
    unit: 'Real Analysis',
    section: 'Section B · Real Analysis',
    layoutTag: 'Structured · Functional Differentiability, MVT & Rolle\'s Theorem (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(c) on the exponential functional equation, the Mean Value Theorem, and an application of Rolle\'s Theorem to polynomials.',
    subParts: [
      {
        label: '(a)',
        marks: '45 Marks',
        text: 'Let $f : \\mathbb{R} \\to \\mathbb{R}$ be a function with the following properties:<br>(i) $f(x_1 + x_2) = f(x_1) \\cdot f(x_2) \\quad \\forall x_1, x_2 \\in \\mathbb{R}$<br>(ii) $f(0) \\neq 0$<br>(iii) $f$ is differentiable at $x = 0$ and $f\'(0) = 1$<br>Prove that $f$ is differentiable on $\\mathbb{R}$ and that $f\'(x) = f(x) \\quad \\forall x \\in \\mathbb{R}$.'
      },
      {
        label: '(b)',
        marks: '25 Marks',
        text: 'State and prove the Mean Value Theorem.'
      },
      {
        label: '(c)',
        marks: '30 Marks',
        text: 'Let $a_1, a_2, a_3$ and $a_4$ be constants with the property $27a_1 + 9a_2 + 3a_3 + a_4 = 0$. Prove that there is $x_0 \\in (0, 3)$ such that $4a_1 x_0^3 + 3a_2 x_0^2 + 2a_3 x_0 + a_4 = 0$.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), set $x_1 = x_2 = 0$ to deduce $f(0) = 1$, then factor $f(x)$ out of the difference quotient $\\frac{f(x + h) - f(x)}{h} = f(x) \\cdot \\frac{f(h) - 1}{h}$.',
      'In (b), apply Rolle\'s Theorem to the auxiliary function $g(x) = f(x) - f(a) - \\frac{f(b) - f(a)}{b - a}(x - a)$ on $[a, b]$.',
      'In (c), integrate the target cubic to define $g(x) = a_1 x^4 + a_2 x^3 + a_3 x^2 + a_4 x$ and check $g(0) = g(3) = 0$ before invoking Rolle\'s Theorem.'
    ],
    exp:
      '<strong>(a) Differentiability on $\\mathbb{R}$ and $f\'(x) = f(x)$ [45 Marks]:</strong><br>' +
      '1. Setting $x_1 = x_2 = 0$ in (i): $f(0) = f(0 + 0) = [f(0)]^2 \\implies f(0)(f(0) - 1) = 0$. Since $f(0) \\neq 0$ by (ii), we obtain <strong>$f(0) = 1$</strong>.<br>' +
      '2. By (iii), the derivative at $0$ is: $$f\'(0) = \\lim_{h \\to 0} \\frac{f(0 + h) - f(0)}{h} = \\lim_{h \\to 0} \\frac{f(h) - 1}{h} = 1.$$' +
      '3. Fix any $x \\in \\mathbb{R}$. Using (i), the difference quotient at $x$ becomes: $$\\frac{f(x + h) - f(x)}{h} = \\frac{f(x)f(h) - f(x)}{h} = f(x) \\cdot \\frac{f(h) - 1}{h}.$$' +
      '4. Taking the limit as $h \\to 0$: $$f\'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h} = f(x) \\cdot \\lim_{h \\to 0} \\frac{f(h) - 1}{h} = f(x) \\cdot 1 = f(x).$$' +
      'Since the limit exists and is finite for every $x \\in \\mathbb{R}$, <strong>$f$ is differentiable on $\\mathbb{R}$ and $f\'(x) = f(x)$ for all $x \\in \\mathbb{R}$</strong>.<br><br>' +
      '<strong>(b) Statement and proof of the Mean Value Theorem [25 Marks]:</strong><br>' +
      '<em>Statement:</em> Let $f : [a, b] \\to \\mathbb{R}$ ($a < b$) be continuous on $[a, b]$ and differentiable on $(a, b)$. Then there exists at least one $c \\in (a, b)$ such that $$\\mathbf{f\'(c) = \\frac{f(b) - f(a)}{b - a}}.$$' +
      '<em>Proof:</em> Define the auxiliary function $g : [a, b] \\to \\mathbb{R}$ by: $$g(x) = f(x) - f(a) - \\frac{f(b) - f(a)}{b - a}(x - a).$$' +
      '• Since $f$ and the linear polynomial in $x$ are continuous on $[a, b]$ and differentiable on $(a, b)$, $g$ is continuous on $[a, b]$ and differentiable on $(a, b)$.<br>' +
      '• At the endpoints: $g(a) = f(a) - f(a) - 0 = 0$ and $g(b) = f(b) - f(a) - (f(b) - f(a)) = 0$, so $g(a) = g(b) = 0$.<br>' +
      '• By <strong>Rolle\'s Theorem</strong>, there exists $c \\in (a, b)$ such that $g\'(c) = 0$.<br>' +
      '• Differentiating gives $g\'(x) = f\'(x) - \\frac{f(b) - f(a)}{b - a}$, so $g\'(c) = 0 \\implies f\'(c) = \\frac{f(b) - f(a)}{b - a}$.<br><br>' +
      '<strong>(c) Root existence via Rolle\'s Theorem [30 Marks]:</strong><br>' +
      'Define the polynomial function: $$g(x) = a_1 x^4 + a_2 x^3 + a_3 x^2 + a_4 x.$$' +
      'Being a polynomial, $g$ is continuous on $[0, 3]$ and differentiable on $(0, 3)$, with derivative $g\'(x) = 4a_1 x^3 + 3a_2 x^2 + 2a_3 x + a_4$.<br>' +
      'Evaluating at the endpoints: $$g(0) = 0, \\qquad g(3) = 81a_1 + 27a_2 + 9a_3 + 3a_4 = 3(27a_1 + 9a_2 + 3a_3 + a_4) = 3(0) = 0.$$' +
      'Since $g(0) = g(3) = 0$, by <strong>Rolle\'s Theorem</strong> there exists $x_0 \\in (0, 3)$ such that $g\'(x_0) = 0$, i.e., <strong>$4a_1 x_0^3 + 3a_2 x_0^2 + 2a_3 x_0 + a_4 = 0$</strong>.'
  },
  {
    id: 'MA17-Q6',
    numberLabel: 'Q6',
    year: '17 Batch · July 2018',
    unit: 'Real Analysis',
    section: 'Section B · Real Analysis',
    layoutTag: 'Structured · Sequence Limits & Infinite Series Convergence (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(b) on square-root sequence limits, conjugate rationalization, and convergence tests for infinite series.',
    subParts: [
      {
        label: '(a)(i)',
        marks: '30 Marks',
        text: 'Let $\\{a_n\\}$ be a sequence of positive terms such that $\\lim_{n \\to \\infty} a_n = L$ where $L > 0$. Prove that $\\lim_{n \\to \\infty} \\sqrt{a_n} = \\sqrt{L}$.'
      },
      {
        label: '(a)(ii)',
        marks: '25 Marks',
        text: 'Let $K$ be a positive constant. Show that the sequence $\\{\\sqrt{n}(\\sqrt{n + K} - \\sqrt{n})\\}$ is convergent and find its limit.<br><em>Hint:</em> Use part (i).'
      },
      {
        label: '(b)',
        text: 'Discuss the convergence of the following series.'
      },
      {
        label: '(b)(i)',
        marks: '15 Marks',
        text: '$$\\sum_{n=1}^{\\infty} \\sin\\left(\\frac{1}{n^2}\\right)$$ Take $\\frac{22}{7}$ as an approximate value of $\\pi$.'
      },
      {
        label: '(b)(ii)',
        marks: '30 Marks',
        text: '$$\\sum_{n=1}^{\\infty} \\frac{1}{3n^4 - 2n^3 - 29n^2}$$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a)(i), multiply and divide by $\\sqrt{a_n} + \\sqrt{L}$: since $a_n > 0$, $\\sqrt{a_n} + \\sqrt{L} > \\sqrt{L}$, so $|\\sqrt{a_n} - \\sqrt{L}| < \\frac{|a_n - L|}{\\sqrt{L}}$.',
      'In (a)(ii), rationalize the numerator to obtain $\\frac{K}{\\sqrt{1 + K/n} + 1}$, then apply part (i) to $1 + K/n \\to 1$ — watch the denominator $\\sqrt{1} + 1 = 2$!',
      'In (b)(i), first verify $0 < \\frac{1}{n^2} \\le 1 < \\pi \\approx \\frac{22}{7}$ so $\\sin(1/n^2) > 0$, then compare with $\\sum \\frac{1}{n^2}$. In (b)(ii), note terms are positive for $n \\ge 4$ and compare with $\\sum \\frac{1}{n^4}$.'
    ],
    exp:
      '<strong>(a)(i) Proof that $\\lim_{n \\to \\infty} \\sqrt{a_n} = \\sqrt{L}$ [30 Marks]:</strong><br>' +
      'Since $a_n > 0$ for all $n$ and $L > 0$, we have $\\sqrt{a_n} + \\sqrt{L} > \\sqrt{L} > 0$, hence: $$\\bigl|\\sqrt{a_n} - \\sqrt{L}\\bigr| = \\frac{|a_n - L|}{\\sqrt{a_n} + \\sqrt{L}} < \\frac{|a_n - L|}{\\sqrt{L}}.$$' +
      'Let $\\varepsilon > 0$ be given. Since $\\lim_{n \\to \\infty} a_n = L$ and $\\varepsilon\\sqrt{L} > 0$, there exists $N \\in \\mathbb{Z}_+$ such that $|a_n - L| < \\varepsilon\\sqrt{L}$ for all $n > N$. Therefore, for all $n > N$: $$\\bigl|\\sqrt{a_n} - \\sqrt{L}\\bigr| < \\frac{|a_n - L|}{\\sqrt{L}} < \\frac{\\varepsilon\\sqrt{L}}{\\sqrt{L}} = \\varepsilon.$$ Hence <strong>$\\lim_{n \\to \\infty} \\sqrt{a_n} = \\sqrt{L}$</strong>.<br><br>' +
      '<strong>(a)(ii) Convergence and limit of $b_n = \\sqrt{n}(\\sqrt{n + K} - \\sqrt{n})$ [25 Marks]:</strong><br>' +
      'Rationalize using the conjugate $\\sqrt{n + K} + \\sqrt{n}$: $$b_n = \\frac{\\sqrt{n}\\bigl((n + K) - n\\bigr)}{\\sqrt{n + K} + \\sqrt{n}} = \\frac{K\\sqrt{n}}{\\sqrt{n}\\left(\\sqrt{1 + \\frac{K}{n}} + 1\\right)} = \\frac{K}{\\sqrt{1 + \\frac{K}{n}} + 1}.$$' +
      'Let $c_n = 1 + \\frac{K}{n} > 0$. Since $\\lim_{n \\to \\infty} c_n = 1 > 0$, by part (i) $\\lim_{n \\to \\infty} \\sqrt{1 + \\frac{K}{n}} = \\sqrt{1} = 1$. Since the denominator converges to $1 + 1 = 2 \\neq 0$, by the quotient law of limits: $$\\lim_{n \\to \\infty} b_n = \\frac{K}{1 + 1} = \\mathbf{\\frac{K}{2}}.$$' +
      'Thus the sequence <strong>converges to $\\dfrac{K}{2}$</strong>.<br><br>' +
      '<strong>(b)(i) Convergence of $\\sum_{n=1}^{\\infty} \\sin\\left(\\frac{1}{n^2}\\right)$ [15 Marks]:</strong><br>' +
      'First verify positivity: for every integer $n \\ge 1$, $0 < \\frac{1}{n^2} \\le 1 < \\frac{22}{7} \\approx \\pi$ (in fact $\\frac{1}{n^2} \\in (0, \\pi)$), so $u_n = \\sin\\left(\\frac{1}{n^2}\\right) > 0$ for all $n \\ge 1$.<br>' +
      'Compare with the positive $p$-series $v_n = \\frac{1}{n^2}$ ($p = 2 > 1$, convergent). Letting $t = \\frac{1}{n^2} \\to 0^+$ as $n \\to \\infty$: $$\\lim_{n \\to \\infty} \\frac{u_n}{v_n} = \\lim_{n \\to \\infty} \\frac{\\sin(1/n^2)}{1/n^2} = \\lim_{t \\to 0^+} \\frac{\\sin t}{t} = 1 \\in (0, \\infty).$$' +
      'By the Limit Comparison Test (or Direct Comparison $0 < \\sin(1/n^2) < 1/n^2$), the series <strong>converges</strong>.<br><br>' +
      '<strong>(b)(ii) Convergence of $\\sum_{n=1}^{\\infty} \\frac{1}{3n^4 - 2n^3 - 29n^2}$ [30 Marks]:</strong><br>' +
      'Factor the denominator: $D(n) = n^2(3n^2 - 2n - 29)$. Checking small $n$: $D(1) = -28$, $D(2) = -84$, $D(3) = -72$, while $D(4) = 176 > 0$. Since the larger root of $3n^2 - 2n - 29 = 0$ is $\\frac{1 + \\sqrt{88}}{3} \\approx 3.46$, $D(n) \\neq 0$ for all $n \\in \\mathbb{Z}_+$ and $a_n = \\frac{1}{D(n)} > 0$ for all $n \\ge 4$.<br>' +
      'Splitting off the first three finite terms does not affect convergence. For $n \\ge 4$, apply the Limit Comparison Test with the positive convergent $p$-series $b_n = \\frac{1}{n^4}$ ($p = 4 > 1$): $$\\lim_{n \\to \\infty} \\frac{a_n}{b_n} = \\lim_{n \\to \\infty} \\frac{n^4}{3n^4 - 2n^3 - 29n^2} = \\lim_{n \\to \\infty} \\frac{1}{3 - \\frac{2}{n} - \\frac{29}{n^2}} = \\frac{1}{3} \\in (0, \\infty).$$' +
      'Hence $\\sum_{n=4}^{\\infty} a_n$ converges, and therefore the full series <strong>$\\sum_{n=1}^{\\infty} \\frac{1}{3n^4 - 2n^3 - 29n^2}$ converges</strong>.'
  },
  {
    id: 'MA17-Q7',
    numberLabel: 'Q7',
    year: '17 Batch · July 2018',
    unit: 'Vectors',
    section: 'Section C · Vectors and Matrices',
    layoutTag: 'Structured · 3D Straight Lines, Distance & Angles (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(c) on vector and parametric equations of lines in $\\mathbb{R}^3$, point-to-line distance, skew lines, and angles between lines.',
    subParts: [
      {
        label: '(a)',
        marks: '25 Marks',
        text: 'Determine the vector equation and parametric equations of the straight line which passes through the point $(5, -2, 1)$ and is parallel to the vector $\\langle 1, -3, 2 \\rangle$. Hence obtain Direction Cosines of the line.'
      },
      {
        label: '(b)',
        marks: '25 Marks',
        text: 'Determine the perpendicular distance of the point $(0, -2, 5)$ from the straight line which passes through the point $(1, -1, 3)$ and parallel to the vector $\\langle 3, 1, 1 \\rangle$.'
      },
      {
        label: '(c)',
        marks: '50 Marks',
        text: 'Show that the line $l_1 : \\underline{r} = \\langle 1, 0, -1 \\rangle + \\lambda \\langle 1, 1, 0 \\rangle$ and $l_2 : \\underline{r} = \\langle 1, 3, 6 \\rangle + \\beta \\langle 2, 1, -1 \\rangle$ do not intersect. <strong>[25 Marks]</strong><br>If the point $A$ is on $l_1$ where $\\lambda = 1$ and the point $B$ is on $l_2$ when $\\beta = 2$ then find the Cosine of the acute angle between $AB$ and $l_1$. <strong>[25 Marks]</strong>'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), write $\\underline{r} = \\underline{a} + \\lambda\\underline{d}$ and divide $\\underline{d} = \\langle 1, -3, 2 \\rangle$ by $|\\underline{d}| = \\sqrt{14}$ to obtain the direction cosines.',
      'In (b), let $P = (0, -2, 5)$ and $A = (1, -1, 3)$ on the line with direction $\\underline{d} = \\langle 3, 1, 1 \\rangle$, then compute $d_\\perp = \\frac{|\\overrightarrow{AP} \\times \\underline{d}|}{|\\underline{d}|}$ (or find the foot of the perpendicular).',
      'In (c), equate coordinates of $l_1$ and $l_2$ to get $\\beta = 7$ from $z$, which yields conflicting values $\\lambda = 14$ and $\\lambda = 10$; then find $A = (2, 1, -1)$, $B = (5, 5, 4)$, and $\\cos\\theta = \\frac{|\\overrightarrow{AB} \\cdot \\underline{d}_1|}{|\\overrightarrow{AB}|\\,|\\underline{d}_1|}$.'
    ],
    exp:
      '<strong>(a) Line equations and direction cosines [25 Marks]:</strong><br>' +
      'Given base point $\\underline{a} = \\langle 5, -2, 1 \\rangle$ and direction vector $\\underline{d} = \\langle 1, -3, 2 \\rangle$:<br>' +
      '• <strong>Vector equation:</strong> $\\underline{r} = \\langle 5, -2, 1 \\rangle + \\lambda\\langle 1, -3, 2 \\rangle$, $\\lambda \\in \\mathbb{R}$ (equivalently $(5\\underline{i} - 2\\underline{j} + \\underline{k}) + \\lambda(\\underline{i} - 3\\underline{j} + 2\\underline{k})$).<br>' +
      '• <strong>Parametric equations:</strong> <strong>$x = 5 + \\lambda,\\; y = -2 - 3\\lambda,\\; z = 1 + 2\\lambda$</strong> ($\\lambda \\in \\mathbb{R}$).<br>' +
      '• Magnitude of direction vector: $|\\underline{d}| = \\sqrt{1^2 + (-3)^2 + 2^2} = \\sqrt{14}$.<br>' +
      '• <strong>Direction cosines:</strong> $$\\left(\\cos\\alpha,\\; \\cos\\beta,\\; \\cos\\gamma\\right) = \\mathbf{\\left(\\frac{1}{\\sqrt{14}},\\; \\frac{-3}{\\sqrt{14}},\\; \\frac{2}{\\sqrt{14}}\\right)} \\approx (0.2673,\\; -0.8018,\\; 0.5345).$$<br>' +
      '<strong>(b) Perpendicular distance from $P(0, -2, 5)$ to the line [25 Marks]:</strong><br>' +
      'Let $A = (1, -1, 3)$ on the line with direction vector $\\underline{d} = \\langle 3, 1, 1 \\rangle$. Then $\\overrightarrow{AP} = P - A = \\langle -1, -1, 2 \\rangle$.<br>' +
      'Compute the cross product: $$\\overrightarrow{AP} \\times \\underline{d} = \\begin{vmatrix} \\underline{i} & \\underline{j} & \\underline{k} \\\\ -1 & -1 & 2 \\\\ 3 & 1 & 1 \\end{vmatrix} = \\langle -1 - 2,\\; -( -1 - 6 ),\\; -1 - (-3) \\rangle = \\langle -3, 7, 2 \\rangle.$$' +
      'Their magnitudes are $|\\overrightarrow{AP} \\times \\underline{d}| = \\sqrt{(-3)^2 + 7^2 + 2^2} = \\sqrt{62}$ and $|\\underline{d}| = \\sqrt{3^2 + 1^2 + 1^2} = \\sqrt{11}$.<br>' +
      'Therefore the perpendicular distance is: $$d_\\perp = \\frac{|\\overrightarrow{AP} \\times \\underline{d}|}{|\\underline{d}|} = \\sqrt{\\frac{62}{11}} = \\mathbf{\\frac{\\sqrt{682}}{11} \\approx 2.374}.$$' +
      '<em>(Check via foot of perpendicular $M = (1 + 3t, -1 + t, 3 + t)$: $\\overrightarrow{PM} \\cdot \\underline{d} = 0 \\implies 11t + 2 = 0 \\implies t = -\\frac{2}{11}$, giving $|\\overrightarrow{PM}| = \\frac{\\sqrt{682}}{11}$.)</em><br><br>' +
      '<strong>(c) Non-intersecting lines &amp; angle between $AB$ and $l_1$ [25 + 25 Marks]:</strong><br>' +
      '• <strong>Part 1 — Show $l_1$ and $l_2$ do not intersect [25 Marks]:</strong><br>' +
      'Suppose $l_1$ and $l_2$ intersect for some $\\lambda, \\beta \\in \\mathbb{R}$. Equating components gives: $$1 + \\lambda = 1 + 2\\beta \\implies \\lambda = 2\\beta \\;\\;(1), \\qquad \\lambda = 3 + \\beta \\;\\;(2), \\qquad -1 = 6 - \\beta \\implies \\beta = 7 \\;\\;(3).$$' +
      'Substituting $\\beta = 7$ into $(1)$ gives $\\lambda = 14$, whereas substituting into $(2)$ gives $\\lambda = 10$. Since $14 \\neq 10$, the system is inconsistent; hence <strong>$l_1$ and $l_2$ do not intersect</strong> (they are skew, as $\\langle 0, 3, 7 \\rangle \\cdot (\\langle 1, 1, 0 \\rangle \\times \\langle 2, 1, -1 \\rangle) = -4 \\neq 0$).<br><br>' +
      '• <strong>Part 2 — Cosine of acute angle between $AB$ and $l_1$ [25 Marks]:</strong><br>' +
      'Point $A$ on $l_1$ at $\\lambda = 1$: $A = \\langle 1, 0, -1 \\rangle + 1\\langle 1, 1, 0 \\rangle = (2, 1, -1)$.<br>' +
      'Point $B$ on $l_2$ at $\\beta = 2$: $B = \\langle 1, 3, 6 \\rangle + 2\\langle 2, 1, -1 \\rangle = (5, 5, 4)$.<br>' +
      'Thus $\\overrightarrow{AB} = B - A = \\langle 3, 4, 5 \\rangle$ with $|\\overrightarrow{AB}| = \\sqrt{3^2 + 4^2 + 5^2} = \\sqrt{50} = 5\\sqrt{2}$, and $\\underline{d}_1 = \\langle 1, 1, 0 \\rangle$ with $|\\underline{d}_1| = \\sqrt{2}$.<br>' +
      'Hence the cosine of the acute angle $\\theta$ between $AB$ and $l_1$ is: $$\\cos\\theta = \\frac{|\\overrightarrow{AB} \\cdot \\underline{d}_1|}{|\\overrightarrow{AB}|\\,|\\underline{d}_1|} = \\frac{|3(1) + 4(1) + 5(0)|}{(5\\sqrt{2})(\\sqrt{2})} = \\mathbf{\\frac{7}{10} = 0.7}$$ (so $\\theta \\approx 45.57^\\circ$).'
  },
  {
    id: 'MA17-Q8',
    numberLabel: 'Q8',
    year: '17 Batch · July 2018',
    unit: 'Vectors',
    section: 'Section C · Vectors and Matrices',
    layoutTag: 'Structured · Planes, Line of Intersection & Gaussian Elimination (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(c) on plane equations, dihedral angles, the line of intersection of two planes, and Gaussian elimination of a homogeneous linear system.',
    subParts: [
      {
        label: '(a)',
        text: 'The plane $\\pi_1$ passes through the point $\\langle 2, 5, 1 \\rangle$ and is perpendicular to the vector $\\langle 5, -4, 2 \\rangle$.'
      },
      {
        label: '(a)(i)',
        marks: '10 Marks',
        text: 'Find the vector equation of $\\pi_1$.'
      },
      {
        label: '(a)(ii)',
        marks: '15 Marks',
        text: 'Calculate the Cosine of the acute angle between $\\pi_1$ and the plane $x + y + z = 10$.'
      },
      {
        label: '(b)',
        marks: '50 Marks',
        text: 'Find the vector equation of the line of intersection between the planes $\\underline{r} \\cdot \\langle 1, 1, -3 \\rangle = 4$ and $\\underline{r} \\cdot \\langle 2, -1, 1 \\rangle = 8$. <strong>[30 Marks]</strong><br>Hence obtain Cartesian equation of any one of the planes which is perpendicular to both planes given above. <strong>[20 Marks]</strong>'
      },
      {
        label: '(c)',
        marks: '25 Marks',
        text: 'Show that the following system has infinite number of solutions using Gaussian elimination. $$\\begin{aligned} x - 2y + 3z &= 0 \\\\ -3x + 6y + z &= 0 \\\\ -2x + 4y + 4z &= 0 \\end{aligned}$$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), use $\\underline{r} \\cdot \\underline{n}_1 = \\underline{r}_0 \\cdot \\underline{n}_1$. The acute angle between two planes equals the acute angle between their normals: $\\cos\\theta = \\frac{|\\underline{n}_1 \\cdot \\underline{n}_2|}{|\\underline{n}_1|\\,|\\underline{n}_2|}$.',
      'In (b), the intersection line has direction $\\underline{d} = \\underline{n}_1 \\times \\underline{n}_2 \\parallel \\langle 2, 7, 3 \\rangle$ and passes through $(4, 0, 0)$ (setting $z = 0$); any plane perpendicular to both has normal $\\underline{d}$.',
      'In (c), eliminate $x$ from $R_2$ and $R_3$ using $R_1$ — both rows become $(0, 0, 10 \\mid 0)$, giving $\\operatorname{rank}(A) = 2 < 3$ (one free variable).'
    ],
    exp:
      '<strong>(a)(i) Vector equation of $\\pi_1$ [10 Marks]:</strong><br>' +
      'With point $\\underline{r}_0 = \\langle 2, 5, 1 \\rangle$ and normal $\\underline{n}_1 = \\langle 5, -4, 2 \\rangle$: $$\\underline{r}_0 \\cdot \\underline{n}_1 = 2(5) + 5(-4) + 1(2) = 10 - 20 + 2 = -8.$$' +
      'Hence the vector equation of $\\pi_1$ is <strong>$\\underline{r} \\cdot \\langle 5, -4, 2 \\rangle = -8$</strong> (equivalently $(\\underline{r} - \\langle 2, 5, 1 \\rangle) \\cdot \\langle 5, -4, 2 \\rangle = 0$).<br><br>' +
      '<strong>(a)(ii) Cosine of the acute angle between $\\pi_1$ and $x + y + z = 10$ [15 Marks]:</strong><br>' +
      'The normal vectors are $\\underline{n}_1 = \\langle 5, -4, 2 \\rangle$ and $\\underline{n}_2 = \\langle 1, 1, 1 \\rangle$, with $|\\underline{n}_1| = \\sqrt{25 + 16 + 4} = \\sqrt{45} = 3\\sqrt{5}$, $|\\underline{n}_2| = \\sqrt{3}$, and $\\underline{n}_1 \\cdot \\underline{n}_2 = 5 - 4 + 2 = 3$.<br>' +
      'The acute angle between two planes equals the acute angle between their normal vectors: $$\\cos\\theta = \\frac{|\\underline{n}_1 \\cdot \\underline{n}_2|}{|\\underline{n}_1|\\,|\\underline{n}_2|} = \\frac{3}{(3\\sqrt{5})(\\sqrt{3})} = \\mathbf{\\frac{1}{\\sqrt{15}} = \\frac{\\sqrt{15}}{15} \\approx 0.2582}$$ (so $\\theta \\approx 75.04^\\circ$).<br><br>' +
      '<strong>(b) Line of intersection &amp; mutually perpendicular plane [30 + 20 Marks]:</strong><br>' +
      '• <strong>Line of intersection [30 Marks]:</strong><br>' +
      'The planes are $x + y - 3z = 4$ (normal $\\underline{n}_1 = \\langle 1, 1, -3 \\rangle$) and $2x - y + z = 8$ (normal $\\underline{n}_2 = \\langle 2, -1, 1 \\rangle$).<br>' +
      'Direction vector of the line of intersection: $$\\underline{d} = \\underline{n}_1 \\times \\underline{n}_2 = \\begin{vmatrix} \\underline{i} & \\underline{j} & \\underline{k} \\\\ 1 & 1 & -3 \\\\ 2 & -1 & 1 \\end{vmatrix} = \\langle 1 - 3,\\; -(1 + 6),\\; -1 - 2 \\rangle = \\langle -2, -7, -3 \\rangle \\parallel \\langle 2, 7, 3 \\rangle.$$' +
      'To find a point on both planes, set $z = 0$: $x + y = 4$ and $2x - y = 8 \\implies 3x = 12 \\implies x = 4,\\; y = 0$, giving $(4, 0, 0)$ (alternatively setting $x = 0$ gives $(0, -14, -6)$).<br>' +
      'Vector equation of the line of intersection: <strong>$\\underline{r} = \\langle 4, 0, 0 \\rangle + t\\langle 2, 7, 3 \\rangle$</strong> ($t \\in \\mathbb{R}$; equivalently $\\underline{r} = \\langle 0, -14, -6 \\rangle + t\\langle 2, 7, 3 \\rangle$).<br><br>' +
      '• <strong>Plane perpendicular to both planes [20 Marks]:</strong><br>' +
      'Any plane perpendicular to both given planes has its normal parallel to $\\underline{n}_1 \\times \\underline{n}_2 \\parallel \\langle 2, 7, 3 \\rangle$, so its general Cartesian equation is $2x + 7y + 3z = c$ ($c \\in \\mathbb{R}$). Choosing $c = 0$ gives one such plane: <strong>$2x + 7y + 3z = 0$</strong> (other valid choices include $2x + 7y + 3z = 8$ through $(4, 0, 0)$ or $2x + 7y + 3z = -116$ through $(0, -14, -6)$).<br><br>' +
      '<strong>(c) Gaussian elimination showing infinitely many solutions [25 Marks]:</strong><br>' +
      'Row-reduce the augmented matrix: $$\\left(\\begin{array}{ccc|c} 1 & -2 & 3 & 0 \\\\ -3 & 6 & 1 & 0 \\\\ -2 & 4 & 4 & 0 \\end{array}\\right) \\xrightarrow{\\substack{R_2 \\leftarrow R_2 + 3R_1 \\\\ R_3 \\leftarrow R_3 + 2R_1}} \\left(\\begin{array}{ccc|c} 1 & -2 & 3 & 0 \\\\ 0 & 0 & 10 & 0 \\\\ 0 & 0 & 10 & 0 \\end{array}\\right) \\xrightarrow{R_3 \\leftarrow R_3 - R_2} \\left(\\begin{array}{ccc|c} 1 & -2 & 3 & 0 \\\\ 0 & 0 & 10 & 0 \\\\ 0 & 0 & 0 & 0 \\end{array}\\right).$$' +
      'Since the system is homogeneous, $\\operatorname{rank}(A) = \\operatorname{rank}([A \\mid \\mathbf{0}]) = 2 < 3$ (the number of variables), leaving $3 - 2 = 1$ free variable ($y = t \\in \\mathbb{R}$). Back-substitution gives $z = 0$ and $x = 2y = 2t$, so <strong>$(x, y, z) = (2t, t, 0)$ for any $t \\in \\mathbb{R}$</strong> — infinitely many solutions.'
  },
  {
    id: 'MA17-Q9',
    numberLabel: 'Q9',
    year: '17 Batch · July 2018',
    unit: 'Matrices',
    section: 'Section C · Vectors and Matrices',
    layoutTag: 'Structured · Cyclic Determinants, Matrix Inversion & Parametric Systems (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(c) on determinant properties, solving a linear system via the inverse matrix, and conditions for infinitely many solutions.',
    subParts: [
      {
        label: '(a)',
        marks: '20 Marks',
        text: 'Using properties of determinants show that $$\\begin{vmatrix} a & b & c \\\\ b & c & a \\\\ c & a & b \\end{vmatrix} = -(a^3 + b^3 + c^3 - 3abc)$$'
      },
      {
        label: '(b)',
        marks: '40 Marks',
        text: 'Show that the following system is consistent and using the inverse of the coefficient matrix solve the system. $$\\begin{aligned} 2x + 5y + 3z &= 9 \\\\ 3x + y + 2z &= 3 \\\\ x + 2y - z &= 6 \\end{aligned}$$'
      },
      {
        label: '(c)',
        marks: '40 Marks',
        text: 'Determine the values of $p$ and $q$ for which the system given below has infinite number of solutions. $$\\begin{aligned} x + y + z &= 5 \\\\ x + 2y + 3z &= 10 \\\\ x + 2y + pz &= q \\end{aligned}$$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), apply $R_1 \\leftarrow R_1 + R_2 + R_3$ to factor out $(a + b + c)$, then use $C_2 \\leftarrow C_2 - C_1$ and $C_3 \\leftarrow C_3 - C_1$ before expanding along $R_1$.',
      'In (b), show $\\det(A) = 30 \\neq 0$ (which guarantees consistency and invertibility), form $A^{-1} = \\frac{1}{\\det A}\\operatorname{adj}(A)$, and multiply $\\mathbf{x} = A^{-1}\\mathbf{b}$.',
      'In (c), row-reduce the augmented matrix to upper triangular form; the bottom row becomes $(0,\\; 0,\\; p - 3 \\mid q - 10)$, which must vanish identically for infinitely many solutions.'
    ],
    exp:
      '<strong>(a) Cyclic determinant identity [20 Marks]:</strong><br>' +
      'Apply $R_1 \\leftarrow R_1 + R_2 + R_3$ and factor $(a + b + c)$ from Row 1, then apply $C_2 \\leftarrow C_2 - C_1$ and $C_3 \\leftarrow C_3 - C_1$: $$\\begin{aligned} \\Delta &= \\begin{vmatrix} a + b + c & a + b + c & a + b + c \\\\ b & c & a \\\\ c & a & b \\end{vmatrix} = (a + b + c)\\begin{vmatrix} 1 & 1 & 1 \\\\ b & c & a \\\\ c & a & b \\end{vmatrix} \\\\ &= (a + b + c)\\begin{vmatrix} 1 & 0 & 0 \\\\ b & c - b & a - b \\\\ c & a - c & b - c \\end{vmatrix} \\\\ &= (a + b + c)\\bigl[(c - b)(b - c) - (a - b)(a - c)\\bigr] \\\\ &= (a + b + c)\\bigl[-(b^2 - 2bc + c^2) - (a^2 - ab - ac + bc)\\bigr] \\\\ &= -(a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca) = \\mathbf{-(a^3 + b^3 + c^3 - 3abc)}. \\end{aligned}$$<br>' +
      '<strong>(b) Consistency and inverse-matrix solution [40 Marks]:</strong><br>' +
      'Write the system as $A\\mathbf{x} = \\mathbf{b}$ with $A = \\begin{pmatrix} 2 & 5 & 3 \\\\ 3 & 1 & 2 \\\\ 1 & 2 & -1 \\end{pmatrix}$ and $\\mathbf{b} = \\begin{pmatrix} 9 \\\\ 3 \\\\ 6 \\end{pmatrix}$.<br>' +
      '• <em>Consistency:</em> Compute $\\det(A)$ along Row 1: $$\\det(A) = 2(-1 - 4) - 5(-3 - 2) + 3(6 - 1) = -10 + 25 + 15 = 30 \\neq 0.$$ Since $\\det(A) \\neq 0$, $A$ is invertible ($\\operatorname{rank}(A) = \\operatorname{rank}([A \\mid \\mathbf{b}]) = 3$), so the system is <strong>consistent</strong> with a unique solution.<br>' +
      '• <em>Inverse matrix:</em> Computing the cofactor matrix $C$ and taking its transpose $\\operatorname{adj}(A) = C^T$: $$C = \\begin{pmatrix} -5 & 5 & 5 \\\\ 11 & -5 & 1 \\\\ 7 & 5 & -13 \\end{pmatrix}, \\qquad A^{-1} = \\frac{1}{\\det A}\\operatorname{adj}(A) = \\frac{1}{30}\\begin{pmatrix} -5 & 11 & 7 \\\\ 5 & -5 & 5 \\\\ 5 & 1 & -13 \\end{pmatrix}.$$' +
      '• <em>Solution $\\mathbf{x} = A^{-1}\\mathbf{b}$:</em> $$\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} = \\frac{1}{30}\\begin{pmatrix} -5 & 11 & 7 \\\\ 5 & -5 & 5 \\\\ 5 & 1 & -13 \\end{pmatrix}\\begin{pmatrix} 9 \\\\ 3 \\\\ 6 \\end{pmatrix} = \\frac{1}{30}\\begin{pmatrix} -45 + 33 + 42 \\\\ 45 - 15 + 30 \\\\ 45 + 3 - 78 \\end{pmatrix} = \\frac{1}{30}\\begin{pmatrix} 30 \\\\ 60 \\\\ -30 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix}.$$' +
      'Hence the unique solution is <strong>$x = 1,\\; y = 2,\\; z = -1$</strong>.<br><br>' +
      '<strong>(c) Values of $p$ and $q$ for infinitely many solutions [40 Marks]:</strong><br>' +
      'Row-reduce the augmented matrix: $$\\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 5 \\\\ 1 & 2 & 3 & 10 \\\\ 1 & 2 & p & q \\end{array}\\right) \\xrightarrow{\\substack{R_2 \\leftarrow R_2 - R_1 \\\\ R_3 \\leftarrow R_3 - R_1}} \\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 5 \\\\ 0 & 1 & 2 & 5 \\\\ 0 & 1 & p - 1 & q - 5 \\end{array}\\right) \\xrightarrow{R_3 \\leftarrow R_3 - R_2} \\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 5 \\\\ 0 & 1 & 2 & 5 \\\\ 0 & 0 & p - 3 & q - 10 \\end{array}\\right).$$' +
      'For infinitely many solutions, we need $\\operatorname{rank}(A) = \\operatorname{rank}([A \\mid \\mathbf{b}]) < 3$, which requires the entire third row to be zero: $$p - 3 = 0 \\quad \\text{and} \\quad q - 10 = 0 \\implies \\mathbf{p = 3,\\; q = 10}.$$' +
      '(With $p = 3, q = 10$, the parametric solution is $(x, y, z) = (t,\\; 5 - 2t,\\; t)$ for $t \\in \\mathbb{R}$.)'
  }
];
