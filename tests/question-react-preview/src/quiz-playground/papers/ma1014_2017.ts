import type { PlaygroundQuestion } from '../types';

export const MA1014_2017_QUESTIONS: PlaygroundQuestion[] = [
  // ============================================================================
  // SECTION A · LOGIC AND SET THEORY (Q1–Q3)
  // ============================================================================
  {
    id: 'MA16-Q1',
    numberLabel: 'Q1',
    year: '16 Batch · May 2017',
    unit: 'Logic & Set Theory',
    section: 'Section A · Logic and Set Theory',
    layoutTag: 'Structured · Propositional Logic, Arguments & Predicates (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: '',
    subParts: [
      {
        label: '(a)',
        marks: '20 Marks',
        text: 'Establish the validity of each conclusion from the given premises.',
        children: [
          {
            label: '(i)',
            text: 'Show that $a \\Rightarrow b$ is a valid conclusion from the premises $a \\Rightarrow (b \\lor r),\\; {\\sim}r$.'
          },
          {
            label: '(ii)',
            text: 'Show that $r$ is a valid conclusion from the premises $$a \\Rightarrow (b \\lor r), \\quad (a \\Rightarrow b) \\Rightarrow c, \\quad {\\sim}(c \\lor r).$$'
          }
        ]
      },
      {
        label: '(b)',
        marks: '30 Marks',
        text: 'Prove or disprove the following arguments.',
        children: [
          {
            label: '(i)',
            text: 'If $2 + 3 \\neq 5$ then either $2 \\times 3 = 7$ or $2 \\times 3 = 5$. But $2 + 3 = 5$ if and only if $6 = 7$. Yet $6 \\neq 7$ and $2 \\times 3 \\neq 7$. Hence $2 \\times 3 = 5$.'
          },
          {
            label: '(ii)',
            text: 'Sita had money. If she bought a house then she had money. Therefore Sita brought a house.'
          }
        ]
      },
      {
        label: '(c)',
        marks: '30 Marks',
        text: 'Symbolize and prove the following argument, given the universe of discourse is set of all animals.<br>All animals are either male or female.<br>Not all cats are male.<br>Therefore<br>Some cats are female.'
      },
      {
        label: '(d)',
        marks: '20 Marks',
        text: 'Show the following pair of statements are equivalent.',
        children: [
          {
            label: '(i)',
            text: '$$\\bigl((n = 6)\\,\\text{OR}\\,(a > 4)\\bigr)\\,\\text{AND}\\,(x = 1)$$ $$\\bigl((n = 6)\\,\\text{AND}\\,(x = 1)\\bigr)\\,\\text{OR}\\,\\bigl((a > 4)\\,\\text{AND}\\,(x = 1)\\bigr)$$'
          },
          {
            label: '(ii)',
            text: '$$\\text{NOT}\\bigl((n = 6)\\,\\text{AND}\\,(a \\le 4)\\bigr)$$ $$\\bigl((n \\neq 6)\\,\\text{OR}\\,(a > 4)\\bigr)$$'
          }
        ]
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a)(i), rewrite $a \\Rightarrow (b \\lor r)$ as ${\\sim}a \\lor (b \\lor r)$ and eliminate $r$ using ${\\sim}r$. In (a)(ii), apply De Morgan\'s law to ${\\sim}(c \\lor r)$ to get both ${\\sim}c$ and ${\\sim}r$, then deduce $c$ to reach a contradiction (explosion yields $r$).',
      'In (b)(i), remember validity depends on logical form, not arithmetic truth: use Modus Tollens on ${\\sim}p \\Rightarrow s$ and ${\\sim}s$, then Modus Ponens and Disjunctive Syllogism. In (b)(ii), test the counterexample where Sita had money but did not buy a house.',
      'In (c), symbolize over all animals using $C(x), M(x), F(x)$, negate $\\forall x(C(x) \\Rightarrow M(x))$ to get $\\exists x(C(x) \\land {\\sim}M(x))$, and instantiate. In (d), apply the Distributive Law and De Morgan\'s Law.'
    ],
    exp:
      '<strong>(a) Propositional inference [20 Marks]:</strong><br>' +
      '• <strong>(i) Prove $a \\Rightarrow b$ from $a \\Rightarrow (b \\lor r)$ and ${\\sim}r$:</strong><br>' +
      '1. $a \\Rightarrow (b \\lor r)$ (Premise)<br>' +
      '2. ${\\sim}r$ (Premise)<br>' +
      '3. ${\\sim}a \\lor (b \\lor r)$ (Implication equivalence on 1)<br>' +
      '4. $({\\sim}a \\lor b) \\lor r$ (Associative law on 3)<br>' +
      '5. ${\\sim}a \\lor b$ (Disjunctive Syllogism from 4 and 2)<br>' +
      '6. <strong>$a \\Rightarrow b$</strong> (Implication equivalence on 5).<br><br>' +
      '• <strong>(ii) Prove $r$ from $a \\Rightarrow (b \\lor r)$, $(a \\Rightarrow b) \\Rightarrow c$, and ${\\sim}(c \\lor r)$:</strong><br>' +
      '1. ${\\sim}(c \\lor r)$ (Premise)<br>' +
      '2. ${\\sim}c \\land {\\sim}r$ (De Morgan\'s law on 1)<br>' +
      '3. ${\\sim}r$ (Simplification from 2)<br>' +
      '4. $a \\Rightarrow (b \\lor r)$ (Premise)<br>' +
      '5. $a \\Rightarrow b$ (from 3 and 4, by part (i))<br>' +
      '6. $(a \\Rightarrow b) \\Rightarrow c$ (Premise)<br>' +
      '7. $c$ (Modus Ponens from 5 and 6)<br>' +
      '8. $c \\lor r$ (Addition / Disjunction Introduction from 7)<br>' +
      '9. ${\\sim}c$ (Simplification from 2)<br>' +
      '10. <strong>$r$</strong> (Disjunctive Syllogism from 8 and 9).<br>' +
      '<em>Remark:</em> The three premises are jointly inconsistent (they derive both $c$ and ${\\sim}c$), so $(P_1 \\land P_2 \\land P_3) \\Rightarrow r$ is a tautology and <strong>$r$ is a valid conclusion</strong> (Principle of Explosion). <em>(Note: the handwritten student answer sheet stopped at line 3 with ${\\sim}r$ and mistakenly concluded $r$ is invalid without noticing the contradiction $c \\land {\\sim}c$.)</em><br><br>' +
      '<strong>(b) Validity of arguments [30 Marks]:</strong><br>' +
      '• <strong>(i)</strong> Let $p$: "$2 + 3 \\neq 5$", $q$: "$2 \\times 3 = 7$", $r$: "$2 \\times 3 = 5$", and $s$: "$6 = 7$".<br>' +
      'Premises: (1) $p \\Rightarrow (q \\lor r)$ (equivalently exclusive-OR $p \\Rightarrow (q \\oplus r)$), (2) ${\\sim}p \\Leftrightarrow s$, (3) ${\\sim}s \\land {\\sim}q$. Conclusion: $r$.<br>' +
      'Proof: From (3), ${\\sim}s$ and ${\\sim}q$ (Simplification). From (2), ${\\sim}p \\Rightarrow s$ (Biconditional Elimination). By Modus Tollens with ${\\sim}s$, we obtain ${\\sim}({\\sim}p)$, hence $p$ (Double Negation). By Modus Ponens with (1), we obtain $q \\lor r$ (or $(q \\land {\\sim}r) \\lor ({\\sim}q \\land r)$). Combining with ${\\sim}q$ by Disjunctive Syllogism yields <strong>$r$</strong>.<br>' +
      'Therefore the argument is <strong>VALID</strong> (though unsound in ordinary arithmetic since premise (2) is actually false).<br><br>' +
      '• <strong>(ii)</strong> Let $p$: "Sita bought a house" and $q$: "Sita had money" (the printed conclusion "brought" is a typo for "bought").<br>' +
      'Premises: $q$ and $p \\Rightarrow q$. Conclusion: $p$.<br>' +
      'This is the <strong>fallacy of affirming the consequent</strong>. Counterexample: take $q = \\text{T}$ (Sita had money) and $p = \\text{F}$ (Sita did not buy a house). Then both premises $q = \\text{T}$ and $p \\Rightarrow q \\equiv (\\text{F} \\Rightarrow \\text{T}) = \\text{T}$ are true, whereas the conclusion $p = \\text{F}$ is false. Hence the argument is <strong>INVALID (disproved)</strong>.<br><br>' +
      '<strong>(c) Predicate logic symbolization and proof [30 Marks]:</strong><br>' +
      'Universe of discourse: $U = \\{\\text{all animals}\\}$. Define $C(x)$: "$x$ is a cat", $M(x)$: "$x$ is male", $F(x)$: "$x$ is female".<br>' +
      '• Premise 1: $\\forall x\\,(M(x) \\lor F(x))$<br>' +
      '• Premise 2: ${\\sim}\\forall x\\,(C(x) \\Rightarrow M(x))$<br>' +
      '• Conclusion: $\\exists x\\,(C(x) \\land F(x))$<br>' +
      'Proof:<br>' +
      '1. ${\\sim}\\forall x\\,(C(x) \\Rightarrow M(x))$ (Premise 2)<br>' +
      '2. $\\exists x\\,{\\sim}(C(x) \\Rightarrow M(x))$ (Negation of Universal Quantifier)<br>' +
      '3. $\\exists x\\,{\\sim}({\\sim}C(x) \\lor M(x))$ (Implication equivalence)<br>' +
      '4. $\\exists x\\,(C(x) \\land {\\sim}M(x))$ (De Morgan\'s law & Double Negation)<br>' +
      '5. $C(a) \\land {\\sim}M(a)$ for some particular animal $a \\in U$ (Existential Instantiation)<br>' +
      '6. $C(a)$ and ${\\sim}M(a)$ (Simplification from 5)<br>' +
      '7. $\\forall x\\,(M(x) \\lor F(x))$ (Premise 1)<br>' +
      '8. $M(a) \\lor F(a)$ (Universal Instantiation from 7)<br>' +
      '9. $F(a)$ (Disjunctive Syllogism from 8 and ${\\sim}M(a)$)<br>' +
      '10. $C(a) \\land F(a)$ (Conjunction from 6 and 9)<br>' +
      '11. <strong>$\\exists x\\,(C(x) \\land F(x))$</strong> (Existential Generalization from 10).<br><br>' +
      '<strong>(d) Logical equivalences [20 Marks]:</strong><br>' +
      '• <strong>(i)</strong> Let $p: (n = 6)$, $q: (a > 4)$, and $r: (x = 1)$. By the <strong>Distributive Law</strong> of $\\land$ over $\\lor$: $$(p \\lor q) \\land r \\equiv (p \\land r) \\lor (q \\land r),$$ which directly shows <strong>$((n = 6)\\,\\text{OR}\\,(a > 4))\\,\\text{AND}\\,(x = 1) \\equiv ((n = 6)\\,\\text{AND}\\,(x = 1))\\,\\text{OR}\\,((a > 4)\\,\\text{AND}\\,(x = 1))$</strong>. <em>(Note: the handwritten answer sheet accidentally swapped $\\land$ and $\\lor$ when writing this identity.)</em><br>' +
      '• <strong>(ii)</strong> Let $p: (n = 6)$ (so ${\\sim}p: (n \\neq 6)$) and $q: (a \\le 4)$ (so ${\\sim}q: (a > 4)$ for $a \\in \\mathbb{R}$). By <strong>De Morgan\'s Law</strong>: $${\\sim}(p \\land q) \\equiv ({\\sim}p) \\lor ({\\sim}q),$$ which gives <strong>$\\text{NOT}((n = 6)\\,\\text{AND}\\,(a \\le 4)) \\equiv ((n \\neq 6)\\,\\text{OR}\\,(a > 4))$</strong>.'
  },
  {
    id: 'MA16-Q2',
    numberLabel: 'Q2',
    year: '16 Batch · May 2017',
    unit: 'Logic & Set Theory',
    section: 'Section A · Logic and Set Theory',
    layoutTag: 'Structured · Set Theory, Pigeonhole Principle & Induction (90 Marks Printed)',
    kind: 'structured',
    marks: '90 Marks',
    text: '',
    subParts: [
      {
        label: '(a)',
        marks: '20 Marks',
        text: 'Prove the following stating reasons of each step.',
        children: [
          {
            label: '(i)',
            text: '$(\\overline{B - A} \\cap A) - \\overline{A} = A$'
          },
          {
            label: '(ii)',
            text: '$A \\cap (B - A) = \\emptyset$'
          },
          {
            label: '(iii)',
            text: '$\\overline{A \\cap B} = \\overline{A} \\cup \\overline{B}$'
          }
        ]
      },
      {
        label: '(b)',
        marks: '20 Marks',
        text: 'Using pigeonhole principle show that among any $n + 1$ numbers one can find $2$ numbers such that their difference is divisible by $n$.'
      },
      {
        label: '(c)',
        marks: '20 Marks',
        text: 'Answer the following on the First Principle of Mathematical Induction.',
        children: [
          {
            label: '(i)',
            text: 'State and prove first principle of mathematical induction.'
          },
          {
            label: '(ii)',
            text: 'Explain why the first condition of mathematical induction important for your proof.'
          },
          {
            label: '(iii)',
            text: 'Explain why the second condition of mathematical induction important for your proof.'
          }
        ]
      },
      {
        label: '(d)',
        marks: '30 Marks',
        text: 'Prove that $$\\frac{1}{2}\\frac{3}{4}\\frac{5}{6} \\cdots \\frac{2n - 1}{2n} < \\frac{1}{\\sqrt{2n + 1}}.$$ Hence or otherwise show that $$\\frac{1}{2}\\frac{3}{4}\\frac{5}{6} \\cdots \\frac{999\\,999}{1\\,000\\,000} < \\frac{1}{1000}.$$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), use $X - Y = X \\cap \\overline{Y}$, De Morgan\'s laws, Double Complement, Absorption, Complement, and Domination laws (or element-chasing with $x \\in \\cdot$).',
      'In (b), use the $n$ possible remainders $\\{0, 1, \\dots, n-1\\}$ upon division by $n$ as pigeonholes and the $n+1$ integers as pigeons. In (c), prove induction by contradiction using the Well-Ordering Principle on $S = \\{n \\in \\mathbb{Z}^+ : P(n)\\text{ is false}\\}$.',
      'In (d), use induction on $n$: the inductive step reduces to showing $\\frac{\\sqrt{2k+1}}{2k+2} < \\frac{1}{\\sqrt{2k+3}}$, i.e. $(2k+1)(2k+3) = (2k+2)^2 - 1 < (2k+2)^2$; then set $n = 500\\,000$.'
    ],
    exp:
      '<em>Note: The printed sub-part marks for Question 2 sum to $20 + 20 + 20 + 30 = 90$ Marks (rather than 100 Marks as on other questions).</em><br><br>' +
      '<strong>(a) Set identities [20 Marks]:</strong><br>' +
      '• <strong>(i) $(\\overline{B - A} \\cap A) - \\overline{A} = A$:</strong> $$\\begin{aligned} (\\overline{B - A} \\cap A) - \\overline{A} &= (\\overline{B - A} \\cap A) \\cap \\overline{\\overline{A}} && \\text{(Definition of set difference)} \\\\ &= (\\overline{B - A} \\cap A) \\cap A && \\text{(Double complement law)} \\\\ &= \\overline{B - A} \\cap (A \\cap A) && \\text{(Associative law)} \\\\ &= \\overline{B - A} \\cap A && \\text{(Idempotent law)} \\\\ &= \\overline{B \\cap \\overline{A}} \\cap A && \\text{(Definition of set difference)} \\\\ &= (\\overline{B} \\cup \\overline{\\overline{A}}) \\cap A && \\text{(De Morgan\'s law)} \\\\ &= (\\overline{B} \\cup A) \\cap A && \\text{(Double complement law)} \\\\ &= A && \\text{(Absorption law)}. \\end{aligned}$$' +
      '• <strong>(ii) $A \\cap (B - A) = \\emptyset$:</strong> $$\\begin{aligned} A \\cap (B - A) &= A \\cap (B \\cap \\overline{A}) && \\text{(Definition of set difference)} \\\\ &= A \\cap (\\overline{A} \\cap B) && \\text{(Commutative law)} \\\\ &= (A \\cap \\overline{A}) \\cap B && \\text{(Associative law)} \\\\ &= \\emptyset \\cap B && \\text{(Complement law)} \\\\ &= \\emptyset && \\text{(Domination / Universal bound law)}. \\end{aligned}$$' +
      '• <strong>(iii) $\\overline{A \\cap B} = \\overline{A} \\cup \\overline{B}$:</strong> For any element $x$ in the universal set: $$\\begin{aligned} x \\in \\overline{A \\cap B} &\\iff x \\notin A \\cap B && \\text{(Definition of complement)} \\\\ &\\iff {\\sim}(x \\in A \\land x \\in B) && \\text{(Definition of intersection)} \\\\ &\\iff ({\\sim}(x \\in A)) \\lor ({\\sim}(x \\in B)) && \\text{(De Morgan\'s law of logic)} \\\\ &\\iff (x \\notin A) \\lor (x \\notin B) && \\text{(Definition of } \\notin\\text{)} \\\\ &\\iff (x \\in \\overline{A}) \\lor (x \\in \\overline{B}) && \\text{(Definition of complement)} \\\\ &\\iff x \\in \\overline{A} \\cup \\overline{B} && \\text{(Definition of union)}. \\end{aligned}$$ Hence <strong>$\\overline{A \\cap B} = \\overline{A} \\cup \\overline{B}$</strong>.<br><br>' +
      '<strong>(b) Pigeonhole Principle [20 Marks]:</strong><br>' +
      'Assume the $n + 1$ numbers are integers and $n \\in \\mathbb{Z}^+$. By the Division Algorithm, dividing any integer by $n$ leaves one of $n$ possible remainders in $\\{0, 1, 2, \\dots, n - 1\\}$.<br>' +
      'Treat the $n$ remainders as <strong>$n$ pigeonholes</strong> and the $n + 1$ integers as <strong>$n + 1$ pigeons</strong>. By the Pigeonhole Principle, at least two distinct integers $a$ and $b$ fall into the same pigeonhole, i.e. they have the same remainder $r$ modulo $n$: $$a = q_1 n + r, \\qquad b = q_2 n + r \\qquad (q_1, q_2 \\in \\mathbb{Z}).$$ Subtracting gives <strong>$a - b = (q_1 - q_2)n$</strong>, which is divisible by $n$.<br><br>' +
      '<strong>(c) First Principle of Mathematical Induction [20 Marks]:</strong><br>' +
      '• <strong>(i) Statement:</strong> Let $P(n)$ be a proposition defined for all $n \\in \\mathbb{Z}^+$. If (1) $P(1)$ is true, and (2) for every $k \\in \\mathbb{Z}^+$, $P(k) \\Rightarrow P(k + 1)$, then $P(n)$ is true for all $n \\in \\mathbb{Z}^+$.<br>' +
      '<em>Proof (via Well-Ordering Principle):</em> Suppose for contradiction that $P(n)$ fails for some positive integer. Then $S = \\{n \\in \\mathbb{Z}^+ : P(n)\\text{ is false}\\}$ is a non-empty subset of $\\mathbb{Z}^+$. By the Well-Ordering Principle, $S$ has a least element $m$. By condition (1), $P(1)$ is true, so $m \\neq 1$, meaning $m > 1$ and $m - 1 \\in \\mathbb{Z}^+$. Because $m$ is the smallest element of $S$, $m - 1 \\notin S$, so $P(m - 1)$ is true. Applying condition (2) with $k = m - 1$ gives $P(m)$ true, contradicting $m \\in S$. Thus $S = \\emptyset$, so <strong>$P(n)$ holds for all $n \\in \\mathbb{Z}^+$</strong>.<br>' +
      '• <strong>(ii) Role of the first condition ($P(1)$ is true):</strong> In the proof, $P(1)$ forces the least counterexample $m$ to satisfy $m > 1$, guaranteeing that $m - 1$ lies in $\\mathbb{Z}^+$ so condition (2) can be applied. Without the base case, false statements can satisfy the inductive step (e.g. $P(n): n = n + 1$ satisfies $P(k) \\Rightarrow P(k+1)$ yet is always false).<br>' +
      '• <strong>(iii) Role of the second condition ($P(k) \\Rightarrow P(k+1)$):</strong> In the proof, condition (2) transfers truth from $m - 1$ to $m$, generating the contradiction $P(m)$ true while $m \\in S$. Without it, truth at $n = 1$ does not propagate to higher integers (e.g. $P(n): n \\le 10$ holds at $n = 1$ but fails for $n \\ge 11$).<br><br>' +
      '<strong>(d) Product inequality by induction [30 Marks]:</strong><br>' +
      'Let $P_n = \\frac{1}{2}\\cdot\\frac{3}{4}\\cdot\\frac{5}{6}\\cdots\\frac{2n-1}{2n}$. We prove $P_n < \\frac{1}{\\sqrt{2n+1}}$ for all $n \\in \\mathbb{Z}^+$:<br>' +
      '• <em>Base case ($n = 1$):</em> $\\text{LHS} = \\frac{1}{2}$ and $\\text{RHS} = \\frac{1}{\\sqrt{3}}$. Since $\\sqrt{3} < 2$, $\\frac{1}{2} < \\frac{1}{\\sqrt{3}}$. True.<br>' +
      '• <em>Inductive hypothesis:</em> Assume $P_k < \\frac{1}{\\sqrt{2k+1}}$ for some $k \\ge 1$.<br>' +
      '• <em>Inductive step ($n = k + 1$):</em> $$P_{k+1} = P_k \\cdot \\frac{2k + 1}{2k + 2} < \\frac{1}{\\sqrt{2k + 1}} \\cdot \\frac{2k + 1}{2k + 2} = \\frac{\\sqrt{2k + 1}}{2k + 2}.$$ Now compare $\\frac{\\sqrt{2k+1}}{2k+2}$ with $\\frac{1}{\\sqrt{2k+3}}$: since $(2k+1)(2k+3) = (2k+2)^2 - 1 < (2k+2)^2$ and all factors are positive, $$\\sqrt{(2k + 1)(2k + 3)} < 2k + 2 \\implies \\frac{\\sqrt{2k + 1}}{2k + 2} < \\frac{1}{\\sqrt{2k + 3}}.$$ Thus $P_{k+1} < \\frac{1}{\\sqrt{2(k+1) + 1}}$, completing the induction.<br>' +
      '• <em>Hence part:</em> Setting $2n = 1\\,000\\,000$, i.e. <strong>$n = 500\\,000$</strong> (so $2n - 1 = 999\\,999$ and $2n + 1 = 1\\,000\\,001$): $$\\frac{1}{2}\\frac{3}{4}\\frac{5}{6} \\cdots \\frac{999\\,999}{1\\,000\\,000} < \\frac{1}{\\sqrt{1\\,000\\,001}} < \\frac{1}{\\sqrt{1\\,000\\,000}} = \\mathbf{\\frac{1}{1000}}.$$'
  },
  {
    id: 'MA16-Q3',
    numberLabel: 'Q3',
    year: '16 Batch · May 2017',
    unit: 'Logic & Set Theory',
    section: 'Section A · Logic and Set Theory',
    layoutTag: 'Structured · Boolean Algebra, Logic Circuits & Equivalence Relations (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: '',
    subParts: [
      {
        label: '(a)',
        marks: '20 Marks',
        text: 'Simplify each expression by state and using axioms and theorems.',
        children: [
          {
            label: '(i)',
            text: '$x\' * (x * y * z * w)\'$'
          },
          {
            label: '(ii)',
            text: '$x\' + y\' + x * y * z\'$'
          },
          {
            label: '(iii)',
            text: '$y + y * y\'$'
          }
        ]
      },
      {
        label: '(b)',
        marks: '30 Marks',
        text: 'The Boolean expression is given $$((x * y\')\' + (x\' * z)\') * (x\'(y * z)\').$$',
        children: [
          {
            label: '(i)',
            text: 'Draw circuit diagram of the expression.'
          },
          {
            label: '(ii)',
            text: 'Simplify it to the shortest form using axioms and theorems.'
          },
          {
            label: '(iii)',
            text: 'Draw circuit diagram for the simplified expression.'
          }
        ]
      },
      {
        label: '(c)',
        marks: '20 Marks',
        text: 'Let $R$ be an equivalence relation on the set $S$. For any $a, b$ in $S$ show that:',
        children: [
          {
            label: '(i)',
            text: '$[a] = [b] \\iff {}_a R_b$'
          },
          {
            label: '(ii)',
            text: '$[a] = [b] \\iff [a] \\cap [b] \\neq \\emptyset$'
          }
        ]
      },
      {
        label: '(d)',
        text: 'Define relation $R$ on $\\mathbb{R} \\times \\mathbb{R}$ such that $${}_{(x, y)} R_{(u, v)} \\iff x^2 + y^2 = u^2 + v^2.$$',
        children: [
          {
            label: '(i)',
            text: 'Show $R$ is an equivalence relation.'
          },
          {
            label: '(ii)',
            text: 'Find equivalence classes of $(0, 0)$, $(0, 1)$ and $(2, 3)$.'
          }
        ]
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a)(i), apply De Morgan\'s law to $(x*y*z*w)\'$ and then Absorption. In (a)(ii), group $x\'+y\' = (x*y)\'$ and use $A\' + A*z\' = A\' + z\'$. In (a)(iii), $y * y\' = 0$.',
      'In (b)(ii), apply De Morgan\'s law to the first factor: $(x*y\')\' + (x\'*z)\' = (x\' + y) + (x + z\') = (x\' + x) + y + z\' = 1$, leaving $x\' * (y * z)\' = x\'(y\' + z\')$.',
      'In (c), use reflexivity, symmetry, and transitivity of $R$ with $[a] = \\{x \\in S : a R x\\}$. In (d), the equivalence classes are concentric circles centered at the origin with radii $0, 1, \\sqrt{13}$.'
    ],
    exp:
      '<em>Note: The mark tag for part (d) fell on page 4 of 7 (omitted from the scan); the remaining three parts total $20 + 30 + 20 = 70$ Marks, leaving 30 Marks implied for part (d) out of 100 Marks.</em><br><br>' +
      '<strong>(a) Boolean algebra simplifications [20 Marks]:</strong><br>' +
      '• <strong>(i) $x\' * (x * y * z * w)\'$:</strong> $$\\begin{aligned} x\' * (x * y * z * w)\' &= x\' * (x\' + y\' + z\' + w\') && \\text{(De Morgan\'s law)} \\\\ &= x\' * x\' + x\' * (y\' + z\' + w\') && \\text{(Distributive law)} \\\\ &= x\' + x\' * (y\' + z\' + w\') && \\text{(Idempotent law)} \\\\ &= \\mathbf{x\'} && \\text{(Absorption law)}. \\end{aligned}$$' +
      '• <strong>(ii) $x\' + y\' + x * y * z\'$:</strong> $$\\begin{aligned} x\' + y\' + x * y * z\' &= (x * y)\' + (x * y) * z\' && \\text{(De Morgan\'s law)} \\\\ &= \\bigl((x * y)\' + (x * y)\\bigr) * \\bigl((x * y)\' + z\'\\bigr) && \\text{(Distributive law)} \\\\ &= 1 * \\bigl((x * y)\' + z\'\\bigr) && \\text{(Complement law)} \\\\ &= (x * y)\' + z\' && \\text{(Identity law)} \\\\ &= \\mathbf{x\' + y\' + z\'} && \\text{(De Morgan\'s law)}. \\end{aligned}$$' +
      '• <strong>(iii) $y + y * y\'$:</strong> $$y + y * y\' = y + 0 = \\mathbf{y} \\qquad (\\text{Complement law, then Identity law; or Absorption law directly}).$$ <em>(Note: the handwritten answer sheet misread $y\'$ as $z\'$, which also simplifies to $y$ by the Absorption law.)</em><br><br>' +
      '<strong>(b) Boolean expression and logic circuits [30 Marks]:</strong><br>' +
      '• <strong>(i) Circuit for $((x * y\')\' + (x\' * z)\') * (x\' * (y * z)\')$:</strong><br>' +
      'Use two NOT gates on $x$ and $y$ to produce $x\'$ and $y\'$. Branch 1: feed $(x, y\')$ into a NAND gate to get $(x*y\')\'$, feed $(x\', z)$ into a second NAND gate to get $(x\'*z)\'$, and combine their outputs in a 2-input OR gate to form $(x*y\')\' + (x\'*z)\'$. Branch 2: feed $(y, z)$ into a third NAND gate to get $(y*z)\'$, and combine with $x\'$ in a 2-input AND gate to form $x\' * (y*z)\'$. Finally, feed Branch 1 and Branch 2 into a final 2-input AND gate.<br><br>' +
      '• <strong>(ii) Simplification:</strong> $$\\begin{aligned} \\bigl((x * y\')\' + (x\' * z)\'\\bigr) * \\bigl(x\' * (y * z)\'\\bigr) &= \\bigl((x\' + (y\')\') + ((x\')\' + z\')\\bigr) * \\bigl(x\' * (y * z)\'\\bigr) && \\text{(De Morgan\'s law)} \\\\ &= \\bigl((x\' + y) + (x + z\')\\bigr) * \\bigl(x\' * (y * z)\'\\bigr) && \\text{(Involution law)} \\\\ &= \\bigl((x\' + x) + y + z\'\\bigr) * \\bigl(x\' * (y * z)\'\\bigr) && \\text{(Associative \\& Commutative)} \\\\ &= (1 + y + z\') * \\bigl(x\' * (y * z)\'\\bigr) && \\text{(Complement law)} \\\\ &= 1 * \\bigl(x\' * (y * z)\'\\bigr) && \\text{(Boundedness / Domination)} \\\\ &= \\mathbf{x\' * (y * z)\'} && \\text{(Identity law)}. \\end{aligned}$$ Equivalently, applying De Morgan\'s law gives <strong>$x\' * (y\' + z\') = x\'y\' + x\'z\'$</strong>. <em>(Note: the handwritten answer sheet omitted the complement prime on $(y*z)\'$ and simplified to $x\'yz$; the printed paper clearly has $(y*z)\'$.)</em><br><br>' +
      '• <strong>(iii) Simplified circuit diagram:</strong><br>' +
      'For $x\' * (y * z)\'$ (minimal 3-gate realization): pass $x$ through a NOT gate to get $x\'$, pass $(y, z)$ into a 2-input NAND gate to get $(y*z)\'$, and feed $x\'$ and $(y*z)\'$ into a 2-input AND gate. (Equivalently, using basic NOT/OR/AND gates for $x\'*(y\'+z\')$: invert $x, y, z$, feed $y\'$ and $z\'$ to an OR gate, and AND the output with $x\'$.)<br><br>' +
      '<strong>(c) Equivalence class theorems [20 Marks]:</strong><br>' +
      'Recall $[a] = \\{x \\in S : a R x\\}$.<br>' +
      '• <strong>(i) $[a] = [b] \\iff a R b$:</strong><br>' +
      '($\\Rightarrow$) Assume $[a] = [b]$. By reflexivity, $a R a$, so $a \\in [a] = [b]$. Thus $b R a$, and by symmetry <strong>$a R b$</strong>.<br>' +
      '($\\Leftarrow$) Assume $a R b$. If $x \\in [a]$, then $a R x$; since $b R a$ (symmetry) and $a R x$, transitivity gives $b R x$, so $x \\in [b]$; hence $[a] \\subseteq [b]$. Conversely, if $x \\in [b]$, then $b R x$; since $a R b$ and $b R x$, transitivity gives $a R x$, so $x \\in [a]$; hence $[b] \\subseteq [a]$. Therefore <strong>$[a] = [b]$</strong>.<br><br>' +
      '• <strong>(ii) $[a] = [b] \\iff [a] \\cap [b] \\neq \\emptyset$:</strong><br>' +
      '($\\Rightarrow$) If $[a] = [b]$, then by reflexivity $a \\in [a] = [a] \\cap [b]$, so <strong>$[a] \\cap [b] \\neq \\emptyset$</strong>.<br>' +
      '($\\Leftarrow$) Suppose $[a] \\cap [b] \\neq \\emptyset$, and choose $x \\in [a] \\cap [b]$. Then $a R x$ and $b R x$. By symmetry, $x R b$, and by transitivity ($a R x$ and $x R b$), $a R b$. By part (i), <strong>$[a] = [b]$</strong>.<br><br>' +
      '<strong>(d) Equivalence relation on $\\mathbb{R} \\times \\mathbb{R}$ [30 Marks implied]:</strong><br>' +
      '• <strong>(i) Proof that $R$ is an equivalence relation:</strong><br>' +
      '1. <em>Reflexive:</em> For all $(x, y) \\in \\mathbb{R}^2$, $x^2 + y^2 = x^2 + y^2$, so $(x, y) R (x, y)$.<br>' +
      '2. <em>Symmetric:</em> If $(x, y) R (u, v)$, then $x^2 + y^2 = u^2 + v^2$, so $u^2 + v^2 = x^2 + y^2$, hence $(u, v) R (x, y)$. <em>(Note: the handwritten answer sheet checked $(x, y) R (y, x)$ instead of $(x, y) R (u, v) \\Rightarrow (u, v) R (x, y)$.)</em><br>' +
      '3. <em>Transitive:</em> If $(x, y) R (u, v)$ and $(u, v) R (s, t)$, then $x^2 + y^2 = u^2 + v^2 = s^2 + t^2$, so $(x, y) R (s, t)$.<br>' +
      'Hence $R$ is an <strong>equivalence relation</strong>.<br><br>' +
      '• <strong>(ii) Equivalence classes:</strong><br>' +
      '• <strong>$[(0, 0)] = \\{(x, y) \\in \\mathbb{R}^2 : x^2 + y^2 = 0\\} = \\{(0, 0)\\}$</strong> (the origin).<br>' +
      '• <strong>$[(0, 1)] = \\{(x, y) \\in \\mathbb{R}^2 : x^2 + y^2 = 1\\}$</strong> (the unit circle centered at the origin).<br>' +
      '• <strong>$[(2, 3)] = \\{(x, y) \\in \\mathbb{R}^2 : x^2 + y^2 = 13\\}$</strong> (the circle centered at the origin with radius $\\sqrt{13}$).'
  },

  // ============================================================================
  // SECTION B · REAL ANALYSIS (Q4–Q6)
  // ============================================================================
  {
    id: 'MA16-Q4',
    numberLabel: 'Q4',
    year: '16 Batch · May 2017',
    unit: 'Real Analysis',
    section: 'Section B · Real Analysis',
    layoutTag: 'Structured · Suprema, Darboux\'s Theorem, Chain Rule & Recursive Sequences (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: '',
    subParts: [
      {
        label: '(a)',
        text: 'Show that a non-empty set of integers which is bounded above has a maximum element.'
      },
      {
        label: '(b)',
        text: 'Show that the Intermediate Value Theorem holds for the derivative of a function even when the derivative is not continuous, i.e. Let $f$ be differentiable on an open interval containing $[a, b]$ with $f\'(a) < u < f\'(b)$. Then there exists $c \\in (a, b)$ such that $f\'(c) = u$.<br><strong>Hint:</strong> Use the function $g(x) = ux - f(x)$ and Extreme Value Theorem.'
      },
      {
        label: '(c)',
        text: 'Prove that $f$ is differentiable at $c$ if and only if there exists a function $h$ which is continuous at $c$ satisfying $f(x) - f(c) = (x - c)h(x)$ with $h(c) = f\'(c)$.<br>Use the above to prove that $(f \\circ g)\'(a) = (f\' \\circ g)(a)g\'(a)$ if the composite functions exists and $f$ is differentiable at $g(a)$ and $g$ is differentiable at $a$.'
      },
      {
        label: '(d)',
        text: 'Let the sequence $u_n$ be recursively defined by $$u_{n+1} = \\frac{k}{1 + u_n}$$ where $k > 0$ and $u_1 > 0$. Check the convergence of the sequence.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), let $s = \\sup S$ by completeness of $\\mathbb{R}$; choose $m \\in S$ with $s - 1 < m \\le s$ and show no integer $k \\in S$ can satisfy $k > m$.',
      'In (b), $g(x) = ux - f(x)$ is continuous on $[a, b]$ with $g\'(a) > 0$ and $g\'(b) < 0$, so its global maximum on $[a, b]$ must occur at an interior point $c \\in (a, b)$ where $g\'(c) = 0$.',
      'In (c), define $h(x) = \\frac{f(x)-f(c)}{x-c}$ for $x \\neq c$ and $h(c) = f\'(c)$. In (d), examine $g(x) = f(f(x)) = \\frac{k(1+x)}{1+k+x}$: odd and even subsequences are monotone and converge to $L = \\frac{\\sqrt{1+4k}-1}{2}$.'
    ],
    exp:
      '<em>Note: Per-part mark breakdowns were not printed on Section B (page 5 of 7); each question in the paper carries 100 Marks.</em><br><br>' +
      '<strong>(a) Maximum of a bounded-above set of integers:</strong><br>' +
      'Let $S \\subseteq \\mathbb{Z}$ be non-empty and bounded above. By the Completeness Axiom of $\\mathbb{R}$, $s = \\sup S \\in \\mathbb{R}$ exists.<br>' +
      'Taking $\\varepsilon = 1 > 0$, $s - 1$ is not an upper bound of $S$, so there exists $m \\in S$ such that $s - 1 < m \\le s$.<br>' +
      'Suppose for contradiction that there exists $k \\in S$ with $k > m$. Since $k, m \\in \\mathbb{Z}$, we must have $k \\ge m + 1 > (s - 1) + 1 = s$, contradicting $s = \\sup S$.<br>' +
      'Hence $x \\le m$ for all $x \\in S$ with $m \\in S$, so <strong>$m = \\max S$ exists</strong>.<br><br>' +
      '<strong>(b) Darboux\'s Theorem (IVT for derivatives):</strong><br>' +
      'Define $g(x) = ux - f(x)$ on $[a, b]$. Since $f$ is differentiable on an open interval containing $[a, b]$, $g$ is differentiable (and hence continuous) on $[a, b]$, with $g\'(x) = u - f\'(x)$.<br>' +
      'By the Extreme Value Theorem, $g$ attains its global <strong>maximum</strong> on $[a, b]$ at some $c \\in [a, b]$.<br>' +
      '• At $x = a$: $g\'(a) = u - f\'(a) > 0$, so $\\lim_{x \\to a^+} \\frac{g(x) - g(a)}{x - a} > 0$. Thus there exists $\\delta_1 > 0$ such that $g(x) > g(a)$ for $x \\in (a, a + \\delta_1)$, so $c \\neq a$.<br>' +
      '• At $x = b$: $g\'(b) = u - f\'(b) < 0$, so $\\lim_{x \\to b^-} \\frac{g(x) - g(b)}{x - b} < 0$. Thus there exists $\\delta_2 > 0$ such that for $x \\in (b - \\delta_2, b)$, $x - b < 0$ implies $g(x) - g(b) > 0$, i.e. $g(x) > g(b)$, so $c \\neq b$.<br>' +
      'Therefore $c \\in (a, b)$ is an interior maximum of $g$. By Fermat\'s Interior Extremum Theorem, $g\'(c) = 0$, i.e. $u - f\'(c) = 0$, hence <strong>$f\'(c) = u$</strong>.<br><br>' +
      '<strong>(c) Carathéodory\'s Theorem and the Chain Rule:</strong><br>' +
      '<em>Part 1 (Equivalence):</em><br>' +
      '($\\Rightarrow$) Suppose $f$ is differentiable at $c$. Define $$h(x) = \\begin{cases} \\dfrac{f(x) - f(c)}{x - c}, & x \\neq c \\\\ f\'(c), & x = c \\end{cases}.$$ Then $f(x) - f(c) = (x - c)h(x)$ holds for all $x$ in the domain of $f$ (trivially $0 = 0$ at $x = c$), $h(c) = f\'(c)$, and $\\lim_{x \\to c} h(x) = \\lim_{x \\to c} \\frac{f(x) - f(c)}{x - c} = f\'(c) = h(c)$, so $h$ is continuous at $c$.<br>' +
      '($\\Leftarrow$) Conversely, if $h$ is continuous at $c$ and $f(x) - f(c) = (x - c)h(x)$ near $c$, then for $x \\neq c$, $\\frac{f(x) - f(c)}{x - c} = h(x)$. Taking $x \\to c$ gives $\\lim_{x \\to c} \\frac{f(x) - f(c)}{x - c} = \\lim_{x \\to c} h(x) = h(c)$, so $f$ is differentiable at $c$ with $f\'(c) = h(c)$.<br><br>' +
      '<em>Part 2 (Proof of the Chain Rule):</em><br>' +
      'Let $b = g(a)$. Since $g$ is differentiable at $a$ and $f$ is differentiable at $b$, there exist $h_1$ continuous at $a$ and $h_2$ continuous at $b$ such that: $$g(x) - g(a) = (x - a)h_1(x), \\; h_1(a) = g\'(a), \\qquad f(y) - f(b) = (y - b)h_2(y), \\; h_2(b) = f\'(g(a)).$$ Setting $y = g(x)$ gives: $$(f \\circ g)(x) - (f \\circ g)(a) = f(g(x)) - f(g(a)) = \\bigl(g(x) - g(a)\\bigr)h_2(g(x)) = (x - a)\\underbrace{h_2(g(x))h_1(x)}_{H(x)}.$$ Since $g$ is differentiable (hence continuous) at $a$, $h_2 \\circ g$ is continuous at $a$, and thus $H(x) = h_2(g(x))h_1(x)$ is continuous at $a$. By the ($\\Leftarrow$) direction above, $f \\circ g$ is differentiable at $a$ and <strong>$(f \\circ g)\'(a) = H(a) = h_2(g(a))h_1(a) = (f\' \\circ g)(a)g\'(a)$</strong>.<br><br>' +
      '<strong>(d) Convergence of $u_{n+1} = \\frac{k}{1 + u_n}$ ($k > 0, u_1 > 0$):</strong><br>' +
      'By induction, $u_n > 0$ for all $n \\ge 1$. Let $f(x) = \\frac{k}{1 + x}$ on $(0, \\infty)$, which is strictly decreasing. Its unique positive fixed point $L$ satisfies $L^2 + L - k = 0$: $$L = \\frac{\\sqrt{1 + 4k} - 1}{2} > 0.$$ Consider the two-step map $g(x) = f(f(x)) = \\frac{k(1 + x)}{1 + k + x}$, which is strictly increasing on $(0, \\infty)$ with $g(L) = L$. Computing the error over two steps: $$g(x) - L = g(x) - g(L) = \\frac{k(1+x)(1+k+L) - k(1+L)(1+k+x)}{(1+k+x)(1+k+L)} = \\frac{k^2(x - L)}{(1 + k + x)(1 + k + L)}.$$ Since $x > 0$ and $L > 0$, we have $0 < \\frac{k^2}{(1+k+x)(1+k+L)} < \\left(\\frac{k}{1+k}\\right)^2 = r < 1$.<br>' +
      'Hence $|u_{n+2} - L| \\le r|u_n - L|$ for all $n \\ge 1$, so by induction $|u_{2m+1} - L| \\le r^m |u_1 - L| \\to 0$ and $|u_{2m+2} - L| \\le r^m |u_2 - L| \\to 0$ as $m \\to \\infty$.<br>' +
      '(Equivalently, $\\{u_{2n-1}\\}$ and $\\{u_{2n}\\}$ are bounded monotone sequences approaching the unique positive root of $x = g(x)$, namely $L$.)<br>' +
      'Therefore the sequence <strong>converges for all $k > 0$ and $u_1 > 0$</strong>, with limit <strong>$\\displaystyle \\lim_{n \\to \\infty} u_n = \\frac{\\sqrt{1 + 4k} - 1}{2}$</strong>.'
  },
  {
    id: 'MA16-Q5',
    numberLabel: 'Q5',
    year: '16 Batch · May 2017',
    unit: 'Real Analysis',
    section: 'Section B · Real Analysis',
    layoutTag: 'Structured · Domain/Range, Continuity, Differentiability & MVT (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Let $f(x) = \\sin^2\\!\\left(x\\sin\\dfrac{1}{x}\\right)$. Answer parts (a)–(d).',
    subParts: [
      {
        label: '(a)',
        text: 'Find the domain and the range of $f$.'
      },
      {
        label: '(b)',
        text: 'Define $f(0)$ so that $f$ is right continuous at $0$.'
      },
      {
        label: '(c)',
        text: 'Is $f$ right differentiable at $0$ with $f(0)$ defined as in (b)? If so what is $f\'_+(0)$.'
      },
      {
        label: '(d)',
        text: 'Show that $\\forall x \\in (0, \\infty)\\; \\exists y \\in (0, x)$ such that $$\\sin^2\\!\\left(x\\sin\\frac{1}{x}\\right) \\le \\frac{x}{y}\\left|y\\sin\\frac{1}{y} - \\cos\\frac{1}{y}\\right|.$$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), put $t = 1/x$ so $x\\sin(1/x) = \\frac{\\sin t}{t}$; remember $|\\sin t| < |t|$ for all $t \\neq 0$, so $|x\\sin(1/x)| < 1 < \\pi/2$ and approaches $1$ as $x \\to \\pm\\infty$!',
      'In (b), use $|x\\sin(1/x)| \\le |x|$ and the Squeeze Theorem. In (c), bound the difference quotient using $|\\sin u| \\le |u|$ so $0 \\le \\frac{\\sin^2(x\\sin(1/x))}{x} \\le x\\sin^2(1/x) \\le x$.',
      'In (d), apply the Mean Value Theorem to $f$ on $[0, x]$ with $f(0) = 0$, compute $f\'(y) = \\sin\\!\\left(2y\\sin\\frac{1}{y}\\right) \\cdot \\frac{1}{y}\\left(y\\sin\\frac{1}{y} - \\cos\\frac{1}{y}\\right)$, and use $|\\sin(\\cdot)| \\le 1$.'
    ],
    exp:
      '<em>Note: Per-part mark breakdowns were not printed on Section B (page 5 of 7); each question carries 100 Marks.</em><br><br>' +
      '<strong>(a) Domain and range of $f(x) = \\sin^2\\!\\left(x\\sin\\frac{1}{x}\\right)$:</strong><br>' +
      '• <strong>Domain:</strong> $\\frac{1}{x}$ is defined iff $x \\neq 0$, so <strong>$\\operatorname{Domain}(f) = \\mathbb{R} \\setminus \\{0\\} = (-\\infty, 0) \\cup (0, \\infty)$</strong>.<br>' +
      '• <strong>Range:</strong> Let $g(x) = x\\sin\\frac{1}{x}$. Setting $t = \\frac{1}{x} \\neq 0$ gives $g(x) = \\frac{\\sin t}{t}$.<br>' +
      'For all $t \\neq 0$, the strict inequality $|\\sin t| < |t|$ implies $\\left|x\\sin\\frac{1}{x}\\right| = \\left|\\frac{\\sin t}{t}\\right| < 1$. Moreover, $g\\!\\left(\\frac{1}{\\pi}\\right) = 0$ and $\\lim_{x \\to \\infty} x\\sin\\frac{1}{x} = \\lim_{t \\to 0^+} \\frac{\\sin t}{t} = 1$.<br>' +
      'Since $g$ is continuous on $(0, \\infty)$, by the Intermediate Value Theorem the values of $|g(x)|$ cover the entire half-open interval $[0, 1)$, never attaining $1$. Because $1 < \\frac{\\pi}{2}$ and $\\sin^2 u$ is even, continuous, and strictly increasing on $[0, 1] \\subset [0, \\pi/2]$, the image of $f(x) = \\sin^2(g(x))$ is: <strong>$\\operatorname{Range}(f) = [0,\\, \\sin^2 1)$</strong> (where $\\sin^2 1 \\approx 0.7081$).<br><br>' +
      '<strong>(b) Right continuity at $0$:</strong><br>' +
      'For $x > 0$, $-x \\le x\\sin\\frac{1}{x} \\le x$. By the Squeeze Theorem, $\\lim_{x \\to 0^+} x\\sin\\frac{1}{x} = 0$. Since $u \\mapsto \\sin^2 u$ is continuous at $0$: $$\\lim_{x \\to 0^+} f(x) = \\sin^2(0) = 0.$$ Thus define <strong>$f(0) = 0$</strong> to make $f$ right continuous at $0$.<br><br>' +
      '<strong>(c) Right differentiability at $0$:</strong><br>' +
      'For $x > 0$, using $|\\sin u| \\le |u|$ for all $u \\in \\mathbb{R}$: $$0 \\le \\frac{f(x) - f(0)}{x - 0} = \\frac{\\sin^2\\!\\left(x\\sin\\frac{1}{x}\\right)}{x} \\le \\frac{\\left(x\\sin\\frac{1}{x}\\right)^2}{x} = x\\sin^2\\frac{1}{x} \\le x.$$ Taking $x \\to 0^+$, by the Squeeze Theorem $\\lim_{x \\to 0^+} \\frac{f(x) - f(0)}{x} = 0$.<br>' +
      'Hence <strong>yes, $f$ is right differentiable at $0$</strong>, with <strong>$f\'_+(0) = 0$</strong>.<br><br>' +
      '<strong>(d) Mean Value Theorem inequality:</strong><br>' +
      'Fix any $x \\in (0, \\infty)$. With $f(0) = 0$, $f$ is continuous on $[0, x]$ (by part (b) and continuity on $(0, x]$) and differentiable on $(0, x)$, with derivative: $$\\begin{aligned} f\'(y) &= 2\\sin\\!\\left(y\\sin\\frac{1}{y}\\right)\\cos\\!\\left(y\\sin\\frac{1}{y}\\right) \\cdot \\left(\\sin\\frac{1}{y} - \\frac{1}{y}\\cos\\frac{1}{y}\\right) \\\\ &= \\sin\\!\\left(2y\\sin\\frac{1}{y}\\right) \\cdot \\frac{1}{y}\\left(y\\sin\\frac{1}{y} - \\cos\\frac{1}{y}\\right). \\end{aligned}$$ By the Mean Value Theorem on $[0, x]$, there exists $y \\in (0, x)$ such that $f(x) - f(0) = x f\'(y)$, i.e.: $$\\sin^2\\!\\left(x\\sin\\frac{1}{x}\\right) = \\frac{x}{y}\\sin\\!\\left(2y\\sin\\frac{1}{y}\\right)\\left(y\\sin\\frac{1}{y} - \\cos\\frac{1}{y}\\right).$$ Since $\\sin^2\\!\\left(x\\sin\\frac{1}{x}\\right) \\ge 0$ and $\\left|\\sin\\!\\left(2y\\sin\\frac{1}{y}\\right)\\right| \\le 1$, taking absolute values yields: $$\\mathbf{\\sin^2\\!\\left(x\\sin\\frac{1}{x}\\right) \\le \\frac{x}{y}\\left|y\\sin\\frac{1}{y} - \\cos\\frac{1}{y}\\right|}.$$'
  },
  {
    id: 'MA16-Q6',
    numberLabel: 'Q6',
    year: '16 Batch · May 2017',
    unit: 'Real Analysis',
    section: 'Section B · Real Analysis',
    layoutTag: 'Structured · Taylor Polynomials, Remainder Convergence & Indeterminate Limit (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Let $f(x) = \\ln(1 + x)$. Answer parts (a)–(d).',
    subParts: [
      {
        label: '(a)',
        text: 'Show that the $m$\\,th degree Taylor Polynomial is given by $$T_m(x) = \\sum_{n=1}^{m} \\frac{(-1)^{n-1}}{n!} x^n.$$'
      },
      {
        label: '(b)',
        text: 'Use a convergence test to find the range of $x$ such that the sequence $T_m(x)$ is converging.'
      },
      {
        label: '(c)',
        text: 'Show that the Remainder $R_m(x) \\to 0$ as $m \\to \\infty$ for the range of $x$ found in (b).'
      },
      {
        label: '(d)',
        text: 'Find $\\displaystyle \\lim_{x \\to 0} f(x)^{f(x)}$.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), compute $f^{(n)}(x) = (-1)^{n-1}(n-1)!(1+x)^{-n}$: dividing by $n!$ simplifies to $(-1)^{n-1}/n$ (notice the printed paper has a typo writing $n!$ instead of $n$).',
      'In (b), apply the Ratio Test to $\\sum_{n=1}^\\infty \\frac{(-1)^{n-1}}{n} x^n$ to get $|x| < 1$, then check endpoints $x = 1$ (Alternating Series Test) and $x = -1$ (divergent harmonic series).',
      'In (c), use the integral remainder $R_m(x) = (-1)^m \\int_0^x \\frac{t^m}{1+t}\\,dt$ (or Lagrange for $[0, 1]$ and Cauchy for $(-1, 0)$). In (d), put $u = \\ln(1+x) \\to 0^+$ and evaluate $e^{u\\ln u}$.'
    ],
    exp:
      '<em>Note: Per-part mark breakdowns were not printed on Section B (page 5 of 7); each question carries 100 Marks.</em><br><br>' +
      '<strong>(a) $m$-th degree Maclaurin (Taylor at $0$) polynomial of $f(x) = \\ln(1 + x)$:</strong><br>' +
      'We have $f(0) = \\ln 1 = 0$, $f\'(x) = (1 + x)^{-1}$, $f\'\'(x) = -(1 + x)^{-2}$, $f\'\'\'(x) = 2!(1 + x)^{-3}$, and by induction for all $n \\ge 1$: $$f^{(n)}(x) = (-1)^{n-1}(n - 1)!(1 + x)^{-n} \\implies f^{(n)}(0) = (-1)^{n-1}(n - 1)!.$$ Substituting into Taylor\'s formula around $x = 0$: $$T_m(x) = f(0) + \\sum_{n=1}^{m} \\frac{f^{(n)}(0)}{n!} x^n = \\sum_{n=1}^{m} \\frac{(-1)^{n-1}(n - 1)!}{n!} x^n = \\mathbf{\\sum_{n=1}^{m} \\frac{(-1)^{n-1}}{n} x^n}.$$ <em>Exam-paper typo note:</em> The printed paper wrote $n!$ instead of $n$ in the denominator (failing to cancel $(n - 1)!$ against $n!$). Parts (b) and (c) below use the true Taylor polynomial $T_m(x) = \\sum_{n=1}^m \\frac{(-1)^{n-1}}{n} x^n$.<br><br>' +
      '<strong>(b) Range of convergence of $T_m(x)$:</strong><br>' +
      'The sequence $\\{T_m(x)\\}$ consists of the partial sums of $\\sum_{n=1}^{\\infty} a_n$ where $a_n = \\frac{(-1)^{n-1}}{n} x^n$.<br>' +
      'For $x = 0$, $T_m(0) = 0 \\to 0$ trivially. For $x \\neq 0$, apply the <strong>Ratio Test</strong>: $$\\rho = \\lim_{n \\to \\infty} \\left|\\frac{a_{n+1}}{a_n}\\right| = \\lim_{n \\to \\infty} \\frac{n}{n + 1}|x| = |x|.$$ • If $|x| < 1$ (i.e. $-1 < x < 1$), $\\rho < 1$, so the series converges absolutely.<br>' +
      '• If $|x| > 1$, $\\rho > 1$, so the series diverges.<br>' +
      '• At $x = 1$: $\\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{n}$ converges by the <strong>Alternating Series Test</strong> (since $\\frac{1}{n} > 0$ decreases monotonically to $0$).<br>' +
      '• At $x = -1$: $\\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}(-1)^n}{n} = -\\sum_{n=1}^{\\infty} \\frac{1}{n}$, which diverges (harmonic series).<br>' +
      'Hence $T_m(x)$ converges for <strong>$-1 < x \\le 1$</strong>, i.e. <strong>$x \\in (-1, 1]$</strong>.<br><br>' +
      '<strong>(c) Proof that $R_m(x) \\to 0$ on $(-1, 1]$:</strong><br>' +
      'Using the finite geometric identity $\\frac{1}{1 + t} = \\sum_{n=0}^{m-1} (-t)^n + \\frac{(-t)^m}{1 + t}$ and integrating from $0$ to $x \\in (-1, 1]$ gives the integral form of the remainder: $$\\ln(1 + x) = \\int_0^x \\frac{dt}{1 + t} = T_m(x) + R_m(x), \\qquad R_m(x) = (-1)^m \\int_0^x \\frac{t^m}{1 + t}\\,dt.$$ • <em>Case 1 ($0 \\le x \\le 1$):</em> On $[0, x]$, $1 + t \\ge 1$, so $$|R_m(x)| \\le \\int_0^x t^m\\,dt = \\frac{x^{m+1}}{m + 1} \\le \\frac{1}{m + 1} \\to 0 \\quad (m \\to \\infty).$$ (Equivalently, the Lagrange remainder gives $|R_m(x)| = \\frac{x^{m+1}}{(m+1)(1+c)^{m+1}} \\le \\frac{1}{m+1} \\to 0$ for $0 < c < x$.)<br>' +
      '• <em>Case 2 ($-1 < x < 0$):</em> On $[x, 0]$, $1 + t \\ge 1 + x > 0$, so $$|R_m(x)| \\le \\frac{1}{1 + x}\\int_x^0 |t|^m\\,dt = \\frac{|x|^{m+1}}{(m + 1)(1 + x)} \\to 0 \\quad (m \\to \\infty),$$ since $|x| < 1$. (Equivalently, Cauchy\'s remainder $R_m(x) = (-1)^m \\frac{(x - c)^m x}{(1+c)^{m+1}}$ with $c = \\theta x$, $0 < \\theta < 1$, yields $|R_m(x)| \\le \\frac{|x|^{m+1}}{1+x} \\to 0$.)<br>' +
      'Therefore <strong>$\\lim_{m \\to \\infty} R_m(x) = 0$ for all $x \\in (-1, 1]$</strong>.<br><br>' +
      '<strong>(d) Evaluate $\\lim_{x \\to 0} f(x)^{f(x)}$:</strong><br>' +
      'As a real-valued function, $f(x)^{f(x)} = e^{f(x)\\ln f(x)}$ requires $f(x) = \\ln(1 + x) > 0$, i.e. $x > 0$, so we evaluate the right-hand limit $x \\to 0^+$. Let $u = f(x) = \\ln(1 + x)$; as $x \\to 0^+$, $u \\to 0^+$.<br>' +
      'Compute $\\lim_{u \\to 0^+} (u \\ln u)$ using L\'Hôpital\'s rule ($-\\infty/\\infty$ form): $$\\lim_{u \\to 0^+} u \\ln u = \\lim_{u \\to 0^+} \\frac{\\ln u}{1/u} = \\lim_{u \\to 0^+} \\frac{1/u}{-1/u^2} = \\lim_{u \\to 0^+} (-u) = 0.$$ By continuity of the exponential function: $$\\lim_{x \\to 0^+} \\bigl(\\ln(1 + x)\\bigr)^{\\ln(1 + x)} = e^0 = \\mathbf{1}.$$ <em>(Note: even over $\\mathbb{C}$ using the principal logarithm $\\operatorname{Log} u = \\ln|u| + i\\pi$ for $u < 0$, $u\\operatorname{Log} u \\to 0$, so the limit is still $1$.)</em>'
  },

  // ============================================================================
  // SECTION C · VECTORS AND MATRICES (Q7–Q9)
  // ============================================================================
  {
    id: 'MA16-Q7',
    numberLabel: 'Q7',
    year: '16 Batch · May 2017',
    unit: 'Vectors',
    section: 'Section C · Vectors and Matrices',
    layoutTag: 'Structured · 3D Lines, Point-to-Line Distance & Line-Plane Angle (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: '',
    subParts: [
      {
        label: '(a)',
        children: [
          {
            label: '(i)',
            marks: '30 + 10 Marks',
            text: 'Find the vector equation of the line that goes through the point $(6, -2, 1)$ and is perpendicular to both $\\langle x, y, z \\rangle = \\langle 1, 4, -2 \\rangle + t\\langle 3, -1, 1 \\rangle$ and $\\langle x, y, z \\rangle = \\langle 9, 5, -3 \\rangle + s\\langle 1, -3, 7 \\rangle$ where $t$ and $s$ are parameters. <em>[30 Marks]</em><br>Hence obtain parametric equations of the line. <em>[10 Marks]</em>'
          },
          {
            label: '(ii)',
            marks: '20 Marks',
            text: 'Find the distance to the point $(1, -2, 1)$ from the line $$\\frac{x - 3}{3} = \\frac{y - 4}{-1} = \\frac{z - 3}{1}.$$'
          }
        ]
      },
      {
        label: '(b)',
        marks: '40 Marks',
        text: 'Find the angle between the plane $2x - 3y + 4z = 7$ and the line given by the parametric equations $x = 3\\lambda + 2$, $y = 3\\lambda - 3$ and $z = \\lambda + 1$ where $\\lambda$ is a parameter.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a)(i), the direction vector of the perpendicular line is parallel to $\\langle 3, -1, 1 \\rangle \\times \\langle 1, -3, 7 \\rangle = \\langle -4, -20, -8 \\rangle = -4\\langle 1, 5, 2 \\rangle$.',
      'In (a)(ii), pick $A = (3, 4, 3)$ on the line and $\\underline{d} = \\langle 3, -1, 1 \\rangle$; compute $d = \\frac{|\\overrightarrow{AP} \\times \\underline{d}|}{|\\underline{d}|}$ (or $\\sqrt{|\\overrightarrow{AP}|^2 - (\\overrightarrow{AP} \\cdot \\hat{\\underline{d}})^2}$).',
      'In (b), if $\\alpha$ is the acute angle between line direction $\\underline{d} = \\langle 3, 3, 1 \\rangle$ and plane normal $\\underline{n} = \\langle 2, -3, 4 \\rangle$, use $\\sin\\alpha = \\frac{|\\underline{d} \\cdot \\underline{n}|}{|\\underline{d}|\\,|\\underline{n}|}$.'
    ],
    exp:
      '<strong>(a)(i) Vector and parametric equations of the perpendicular line [30 + 10 Marks]:</strong><br>' +
      'The direction vectors of the two given lines are $\\underline{d}_1 = \\langle 3, -1, 1 \\rangle$ and $\\underline{d}_2 = \\langle 1, -3, 7 \\rangle$. A direction vector perpendicular to both is given by their cross product: $$\\underline{d}_1 \\times \\underline{d}_2 = \\begin{vmatrix} \\underline{i} & \\underline{j} & \\underline{k} \\\\ 3 & -1 & 1 \\\\ 1 & -3 & 7 \\end{vmatrix} = \\langle -7 + 3,\\; -(21 - 1),\\; -9 + 1 \\rangle = \\langle -4, -20, -8 \\rangle = -4\\langle 1, 5, 2 \\rangle.$$ Taking the simplified direction vector $\\underline{d} = \\langle 1, 5, 2 \\rangle$ through $(6, -2, 1)$:<br>' +
      '• <strong>Vector equation [30 Marks]:</strong> <strong>$\\underline{r} = \\langle 6, -2, 1 \\rangle + \\lambda\\langle 1, 5, 2 \\rangle$</strong> ($\\lambda \\in \\mathbb{R}$).<br>' +
      '• <strong>Parametric equations [10 Marks]:</strong> <strong>$x = 6 + \\lambda,\\; y = -2 + 5\\lambda,\\; z = 1 + 2\\lambda$</strong> ($\\lambda \\in \\mathbb{R}$).<br><br>' +
      '<strong>(a)(ii) Distance from $P(1, -2, 1)$ to the line [20 Marks]:</strong><br>' +
      'The line passes through $A(3, 4, 3)$ with direction vector $\\underline{d} = \\langle 3, -1, 1 \\rangle$, where $|\\underline{d}| = \\sqrt{3^2 + (-1)^2 + 1^2} = \\sqrt{11}$.<br>' +
      'Vector $\\overrightarrow{AP} = P - A = \\langle 1 - 3,\\; -2 - 4,\\; 1 - 3 \\rangle = \\langle -2, -6, -2 \\rangle$.<br>' +
      'Computing the cross product: $$\\overrightarrow{AP} \\times \\underline{d} = \\begin{vmatrix} \\underline{i} & \\underline{j} & \\underline{k} \\\\ -2 & -6 & -2 \\\\ 3 & -1 & 1 \\end{vmatrix} = \\langle -6 - 2,\\; -(-2 + 6),\\; 2 + 18 \\rangle = \\langle -8, -4, 20 \\rangle.$$ Hence $|\\overrightarrow{AP} \\times \\underline{d}| = \\sqrt{(-8)^2 + (-4)^2 + 20^2} = \\sqrt{64 + 16 + 400} = \\sqrt{480} = 4\\sqrt{30}$, and the perpendicular distance is: $$d = \\frac{|\\overrightarrow{AP} \\times \\underline{d}|}{|\\underline{d}|} = \\frac{4\\sqrt{30}}{\\sqrt{11}} = \\mathbf{4\\sqrt{\\frac{30}{11}} = \\frac{4\\sqrt{330}}{11} \\approx 6.606}.$$ <em>(Note: the handwritten answer sheet reached $\\frac{2\\sqrt{120}}{\\sqrt{11}}$ correctly, then miswrote the final simplification as $4\\sqrt{20/11}$ instead of $4\\sqrt{30/11}$.)</em><br><br>' +
      '<strong>(b) Angle between the line and the plane [40 Marks]:</strong><br>' +
      'Plane normal vector: $\\underline{n} = \\langle 2, -3, 4 \\rangle$, with $|\\underline{n}| = \\sqrt{2^2 + (-3)^2 + 4^2} = \\sqrt{29}$.<br>' +
      'Line direction vector: $\\underline{d} = \\langle 3, 3, 1 \\rangle$, with $|\\underline{d}| = \\sqrt{3^2 + 3^2 + 1^2} = \\sqrt{19}$.<br>' +
      'Dot product: $\\underline{d} \\cdot \\underline{n} = 3(2) + 3(-3) + 1(4) = 6 - 9 + 4 = 1$.<br>' +
      'If $\\theta$ is the angle between $\\underline{d}$ and $\\underline{n}$, then the acute angle $\\alpha = 90^\\circ - \\theta$ between the line and the plane satisfies: $$\\sin\\alpha = \\frac{|\\underline{d} \\cdot \\underline{n}|}{|\\underline{d}|\\,|\\underline{n}|} = \\frac{1}{\\sqrt{19 \\times 29}} = \\frac{1}{\\sqrt{551}}.$$ Therefore <strong>$\\alpha = \\arcsin\\!\\left(\\dfrac{1}{\\sqrt{551}}\\right) \\approx 2.44^\\circ$</strong> ($\\approx 0.0426\\text{ rad}$).'
  },
  {
    id: 'MA16-Q8',
    numberLabel: 'Q8',
    year: '16 Batch · May 2017',
    unit: 'Vectors',
    section: 'Section C · Vectors and Matrices',
    layoutTag: 'Structured · Planes, Dihedral Angle & Line of Intersection (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: '',
    subParts: [
      {
        label: '(a)',
        marks: '40 Marks',
        text: 'Obtain the vector equation of the plane containing the lines $$\\underline{r} = \\langle 0, 3, -5 \\rangle + t\\langle 6, -2, -1 \\rangle \\quad \\text{and} \\quad \\underline{r} = \\langle 1, 7, -4 \\rangle + s\\langle 1, -3, 3 \\rangle$$ where $t$ and $s$ are parameters.'
      },
      {
        label: '(b)',
        children: [
          {
            label: '(i)',
            marks: '30 Marks',
            text: 'The planes $\\pi_1$ and $\\pi_2$ have Cartesian equations $x - 2y - z = 1$ and $x + 3y + z = 6$ respectively. Find the acute angle between $\\pi_1$ and $\\pi_2$.'
          },
          {
            label: '(ii)',
            marks: '30 Marks',
            text: 'Show that $\\pi_1$ and $\\pi_2$ intersect along the line $\\underline{r} = \\langle 0, 7, -15 \\rangle + t\\langle 1, -2, 5 \\rangle$ where $t$ is a parameter.'
          }
        ]
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), compute the normal $\\underline{n} = \\langle 6, -2, -1 \\rangle \\times \\langle 1, -3, 3 \\rangle = -\\langle 9, 19, 16 \\rangle$, and also check whether $(\\underline{p}_2 - \\underline{p}_1) \\cdot \\underline{n} = 0$ (coplanarity!).',
      'In (b)(i), read the normal vectors $\\underline{n}_1 = \\langle 1, -2, -1 \\rangle$ and $\\underline{n}_2 = \\langle 1, 3, 1 \\rangle$ and use $\\cos\\theta = \\frac{|\\underline{n}_1 \\cdot \\underline{n}_2|}{|\\underline{n}_1|\\,|\\underline{n}_2|}$.',
      'In (b)(ii), show $\\underline{n}_1 \\times \\underline{n}_2 = \\langle 1, -2, 5 \\rangle$ and verify that $(0, 7, -15)$ satisfies both plane equations (or substitute $(t, 7 - 2t, -15 + 5t)$ directly into both planes).'
    ],
    exp:
      '<strong>(a) Plane for the two lines [40 Marks]:</strong><br>' +
      'Let $L_1$ have base point $\\underline{p}_1 = \\langle 0, 3, -5 \\rangle$ and direction $\\underline{d}_1 = \\langle 6, -2, -1 \\rangle$, and let $L_2$ have base point $\\underline{p}_2 = \\langle 1, 7, -4 \\rangle$ and direction $\\underline{d}_2 = \\langle 1, -3, 3 \\rangle$.<br>' +
      'A normal perpendicular to both directions is: $$\\underline{d}_1 \\times \\underline{d}_2 = \\begin{vmatrix} \\underline{i} & \\underline{j} & \\underline{k} \\\\ 6 & -2 & -1 \\\\ 1 & -3 & 3 \\end{vmatrix} = \\langle -6 - 3,\\; -(18 + 1),\\; -18 + 2 \\rangle = \\langle -9, -19, -16 \\rangle = -\\langle 9, 19, 16 \\rangle.$$ Take $\\underline{n} = \\langle 9, 19, 16 \\rangle$.<br>' +
      '<em>Exam-paper anomaly (coplanarity check):</em> Computing the scalar triple product with $\\underline{p}_2 - \\underline{p}_1 = \\langle 1, 4, 1 \\rangle$: $$(\\underline{p}_2 - \\underline{p}_1) \\cdot \\underline{n} = 1(9) + 4(19) + 1(16) = 101 \\neq 0$$ (indeed $\\underline{p}_1 \\cdot \\underline{n} = 0 + 57 - 80 = -23$ whereas $\\underline{p}_2 \\cdot \\underline{n} = 9 + 133 - 64 = 78$). Thus <strong>as printed, $L_1$ and $L_2$ are skew lines, so no single plane contains both lines</strong>.<br>' +
      'Using $\\underline{p}_1$ gives the plane containing $L_1$ and parallel to $L_2$ (which is what the handwritten answer sheet reported): <strong>$\\underline{r} \\cdot \\langle 9, 19, 16 \\rangle = -23$</strong> (i.e. $9x + 19y + 16z = -23$); similarly, the plane containing $L_2$ and parallel to $L_1$ is $\\underline{r} \\cdot \\langle 9, 19, 16 \\rangle = 78$.<br><br>' +
      '<strong>(b)(i) Acute angle between $\\pi_1$ and $\\pi_2$ [30 Marks]:</strong><br>' +
      'Normal vectors: $\\underline{n}_1 = \\langle 1, -2, -1 \\rangle$ with $|\\underline{n}_1| = \\sqrt{1 + 4 + 1} = \\sqrt{6}$, and $\\underline{n}_2 = \\langle 1, 3, 1 \\rangle$ with $|\\underline{n}_2| = \\sqrt{1 + 9 + 1} = \\sqrt{11}$.<br>' +
      'Dot product: $\\underline{n}_1 \\cdot \\underline{n}_2 = 1(1) + (-2)(3) + (-1)(1) = -6$.<br>' +
      'The acute dihedral angle $\\theta$ satisfies: $$\\cos\\theta = \\frac{|\\underline{n}_1 \\cdot \\underline{n}_2|}{|\\underline{n}_1|\\,|\\underline{n}_2|} = \\frac{|-6|}{\\sqrt{6}\\sqrt{11}} = \\frac{6}{\\sqrt{66}} = \\sqrt{\\frac{6}{11}}.$$ Hence <strong>$\\theta = \\arccos\\!\\left(\\dfrac{6}{\\sqrt{66}}\\right) \\approx 42.39^\\circ$</strong> ($\\approx 0.7399\\text{ rad}$).<br><br>' +
      '<strong>(b)(ii) Line of intersection of $\\pi_1$ and $\\pi_2$ [30 Marks]:</strong><br>' +
      'Direction vector of the intersection line: $$\\underline{n}_1 \\times \\underline{n}_2 = \\begin{vmatrix} \\underline{i} & \\underline{j} & \\underline{k} \\\\ 1 & -2 & -1 \\\\ 1 & 3 & 1 \\end{vmatrix} = \\langle -2 + 3,\\; -(1 + 1),\\; 3 + 2 \\rangle = \\langle 1, -2, 5 \\rangle \\neq \\underline{0}.$$ Since $\\underline{n}_1 \\times \\underline{n}_2 \\neq \\underline{0}$, the two planes are not parallel and intersect in a unique line with direction $\\langle 1, -2, 5 \\rangle$.<br>' +
      'Verify that the point $(0, 7, -15)$ lies on both planes (and in fact any point $(t, 7 - 2t, -15 + 5t)$ on the line):<br>' +
      '• In $\\pi_1$: $0 - 2(7) - (-15) = -14 + 15 = 1$ ✓ (and $t - 2(7 - 2t) - (-15 + 5t) = 1$).<br>' +
      '• In $\\pi_2$: $0 + 3(7) + (-15) = 21 - 15 = 6$ ✓ (and $t + 3(7 - 2t) + (-15 + 5t) = 6$).<br>' +
      'Therefore $\\pi_1$ and $\\pi_2$ intersect along <strong>$\\underline{r} = \\langle 0, 7, -15 \\rangle + t\\langle 1, -2, 5 \\rangle$</strong> ($t \\in \\mathbb{R}$).'
  },
  {
    id: 'MA16-Q9',
    numberLabel: 'Q9',
    year: '16 Batch · May 2017',
    unit: 'Matrices',
    section: 'Section C · Vectors and Matrices',
    layoutTag: 'Structured · Determinants, Consistency, Matrix Inverse & Linear Systems (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: '',
    subParts: [
      {
        label: '(a)',
        children: [
          {
            label: '(i)',
            marks: '20 Marks',
            text: 'Let $a, b, c$ be three numbers such that $a + b + c = 0$. Using row or column operations find the determinant of the following matrix. $$\\begin{pmatrix} b + c & a + c & a + b \\\\ a & b & c \\\\ 1 & 1 & 1 \\end{pmatrix}$$'
          },
          {
            label: '(ii)',
            marks: '30 Marks',
            text: 'Determine conditions on $b_1, b_2$ and $b_3$ in order for the following system to be consistent. $$\\begin{aligned} x_1 + 3x_2 - 2x_3 &= b_1 \\\\ -x_1 - 5x_2 + 3x_3 &= b_2 \\\\ 2x_1 - 8x_2 + 3x_3 &= b_3 \\end{aligned}$$'
          }
        ]
      },
      {
        label: '(b)',
        children: [
          {
            label: '(i)',
            marks: '25 Marks',
            text: 'If $A = \\begin{pmatrix} 1 & 2 & 1 \\\\ 2 & 1 & 3 \\\\ 3 & 4 & 3 \\end{pmatrix}$ then find $A^{-1}$.<br>Hence find the solution of the following system in terms of $\\lambda$. $$\\begin{aligned} x + 2y + z &= 8 \\\\ 2x + y + 3z &= 13 \\\\ 3x + 4y + 3z &= \\lambda \\end{aligned}$$'
          },
          {
            label: '(ii)',
            marks: '25 Marks',
            text: 'Determine the values of $\\mu$ for which the following system of equations $$\\begin{aligned} x + 2y + z &= 8 \\\\ 2x + y + 3z &= 13 \\\\ 3x + 4y + \\frac{11}{3}z &= \\mu \\end{aligned}$$ has an infinite number of solutions or no solutions.'
          }
        ]
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a)(i), perform the single row operation $R_1 \\leftarrow R_1 + R_2$; every entry in the top row becomes $a + b + c = 0$.',
      'In (a)(ii), row-reduce the augmented matrix using $R_2 \\leftarrow R_2 + R_1$, $R_3 \\leftarrow R_3 - 2R_1$, then $R_3 \\leftarrow R_3 - 7R_2$ to find the zero row condition on $b_1, b_2, b_3$.',
      'In (b)(i), $\\det(A) = 2$ and $X = A^{-1}(8, 13, \\lambda)^T$. In (b)(ii), row-reduce the augmented matrix until row 3 has $(0, 0, 0 \\mid \\mu - 22)$.'
    ],
    exp:
      '<strong>(a)(i) Determinant by row operations [20 Marks]:</strong><br>' +
      'Apply $R_1 \\leftarrow R_1 + R_2$ (which leaves the determinant unchanged): $$\\begin{vmatrix} b + c & a + c & a + b \\\\ a & b & c \\\\ 1 & 1 & 1 \\end{vmatrix} = \\begin{vmatrix} a + b + c & a + b + c & a + b + c \\\\ a & b & c \\\\ 1 & 1 & 1 \\end{vmatrix} = \\begin{vmatrix} 0 & 0 & 0 \\\\ a & b & c \\\\ 1 & 1 & 1 \\end{vmatrix} = \\mathbf{0},$$ since $a + b + c = 0$ makes the entire first row zero (in fact, even without $a+b+c = 0$, row 1 is a scalar multiple of row 3, so the determinant is always $0$).<br><br>' +
      '<strong>(a)(ii) Consistency condition on $b_1, b_2, b_3$ [30 Marks]:</strong><br>' +
      'Row-reduce the augmented matrix: $$\\begin{aligned} \\left(\\begin{array}{ccc|c} 1 & 3 & -2 & b_1 \\\\ -1 & -5 & 3 & b_2 \\\\ 2 & -8 & 3 & b_3 \\end{array}\\right) &\\xrightarrow{\\substack{R_2 \\leftarrow R_2 + R_1 \\\\ R_3 \\leftarrow R_3 - 2R_1}} \\left(\\begin{array}{ccc|c} 1 & 3 & -2 & b_1 \\\\ 0 & -2 & 1 & b_1 + b_2 \\\\ 0 & -14 & 7 & b_3 - 2b_1 \\end{array}\\right) \\\\ &\\xrightarrow{R_3 \\leftarrow R_3 - 7R_2} \\left(\\begin{array}{ccc|c} 1 & 3 & -2 & b_1 \\\\ 0 & -2 & 1 & b_1 + b_2 \\\\ 0 & 0 & 0 & b_3 - 9b_1 - 7b_2 \\end{array}\\right). \\end{aligned}$$ Here $\\operatorname{rank}(A) = 2$. For consistency we require $\\operatorname{rank}(A) = \\operatorname{rank}(A \\mid b)$, which holds iff <strong>$b_3 - 9b_1 - 7b_2 = 0$</strong> (equivalently <strong>$b_3 = 9b_1 + 7b_2$</strong>).<br><br>' +
      '<strong>(b)(i) Matrix inverse $A^{-1}$ and solution in terms of $\\lambda$ [25 Marks]:</strong><br>' +
      'First compute $\\det(A)$ along row 1: $$\\det(A) = 1(3 - 12) - 2(6 - 9) + 1(8 - 3) = -9 + 6 + 5 = 2 \\neq 0.$$ Cofactor matrix $C$: $$C = \\begin{pmatrix} +(3 - 12) & -(6 - 9) & +(8 - 3) \\\\ -(6 - 4) & +(3 - 3) & -(4 - 6) \\\\ +(6 - 1) & -(3 - 2) & +(1 - 4) \\end{pmatrix} = \\begin{pmatrix} -9 & 3 & 5 \\\\ -2 & 0 & 2 \\\\ 5 & -1 & -3 \\end{pmatrix}.$$ Taking $\\operatorname{adj}(A) = C^T$ and dividing by $\\det(A) = 2$: $$A^{-1} = \\mathbf{\\frac{1}{2}\\begin{pmatrix} -9 & -2 & 5 \\\\ 3 & 0 & -1 \\\\ 5 & 2 & -3 \\end{pmatrix}}.$$ Writing the linear system as $A X = B$ with $B = (8, 13, \\lambda)^T$, we get $X = A^{-1}B$: $$\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix} -9 & -2 & 5 \\\\ 3 & 0 & -1 \\\\ 5 & 2 & -3 \\end{pmatrix}\\begin{pmatrix} 8 \\\\ 13 \\\\ \\lambda \\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix} -72 - 26 + 5\\lambda \\\\ 24 + 0 - \\lambda \\\\ 40 + 26 - 3\\lambda \\end{pmatrix} = \\begin{pmatrix} -49 + \\frac{5}{2}\\lambda \\\\ 12 - \\frac{1}{2}\\lambda \\\\ 33 - \\frac{3}{2}\\lambda \\end{pmatrix}.$$ Hence <strong>$x = -49 + \\dfrac{5}{2}\\lambda,\\; y = 12 - \\dfrac{1}{2}\\lambda,\\; z = 33 - \\dfrac{3}{2}\\lambda$</strong>.<br><br>' +
      '<strong>(b)(ii) Infinite solutions vs. no solutions in terms of $\\mu$ [25 Marks]:</strong><br>' +
      'Row-reduce the augmented matrix: $$\\begin{aligned} \\left(\\begin{array}{ccc|c} 1 & 2 & 1 & 8 \\\\ 2 & 1 & 3 & 13 \\\\ 3 & 4 & 11/3 & \\mu \\end{array}\\right) &\\xrightarrow{\\substack{R_2 \\leftarrow R_2 - 2R_1 \\\\ R_3 \\leftarrow R_3 - 3R_1}} \\left(\\begin{array}{ccc|c} 1 & 2 & 1 & 8 \\\\ 0 & -3 & 1 & -3 \\\\ 0 & -2 & 2/3 & \\mu - 24 \\end{array}\\right) \\\\ &\\xrightarrow{R_3 \\leftarrow R_3 - \\frac{2}{3}R_2} \\left(\\begin{array}{ccc|c} 1 & 2 & 1 & 8 \\\\ 0 & -3 & 1 & -3 \\\\ 0 & 0 & 0 & \\mu - 22 \\end{array}\\right). \\end{aligned}$$ Here $\\operatorname{rank}(M) = 2 < 3$. Therefore:<br>' +
      '• <strong>Infinite number of solutions</strong> when $\\operatorname{rank}(M) = \\operatorname{rank}(M \\mid b) = 2 < 3$, i.e. $\\mu - 22 = 0 \\iff$ <strong>$\\mu = 22$</strong>.<br>' +
      '• <strong>No solutions</strong> when $\\operatorname{rank}(M) = 2 \\neq 3 = \\operatorname{rank}(M \\mid b)$, i.e. $\\mu - 22 \\neq 0 \\iff$ <strong>$\\mu \\neq 22$</strong> ($\\mu \\in \\mathbb{R} \\setminus \\{22\\}$).'
  }
];
