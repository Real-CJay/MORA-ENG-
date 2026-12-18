import type { PlaygroundQuestion } from '../types';

export const MA1014_2024_QUESTIONS: PlaygroundQuestion[] = [
  // ============================================================================
  // SECTION A · STRUCTURED ESSAY QUESTIONS (Q1–Q6 · 20 MARKS EACH · 120 MARKS)
  // ============================================================================
  {
    id: 'MA23-A1',
    numberLabel: 'A1',
    year: '23 Batch · Nov 2024',
    unit: 'Real Analysis · Sequences',
    section: 'Section A · Structured Essay',
    layoutTag: 'Structured Proof · Monotone Sequences & Supremum (20 Marks)',
    kind: 'structured',
    marks: '20 Marks',
    text: 'The sequence $u_n$ is increasing and $\\displaystyle \\lim_{n\\to\\infty} u_n = L \\in \\mathbb{R}$. Show that $L$ is an upperbound for $u_n$ and that $L = \\sup\\{u_n\\}_{n=1}^{\\infty}$.',
    opts: [],
    ans: -1,
    hints: [
      'To prove $L$ is an upper bound, suppose for contradiction that $u_k > L$ for some index $k$.',
      'Use monotonicity ($u_n \\ge u_k$ for all $n \\ge k$) together with $\\varepsilon = u_k - L > 0$ in the limit definition to reach a contradiction.',
      'To prove $L = \\sup\\{u_n\\}$, show that no smaller number $L - \\varepsilon$ ($\\varepsilon > 0$) can be an upper bound, using the definition of $\\lim_{n\\to\\infty} u_n = L$.'
    ],
    exp:
      '<strong>Part 1 — Show that $L$ is an upper bound for $\\{u_n\\}_{n=1}^{\\infty}$:</strong><br>' +
      'Suppose for the sake of contradiction that there exists $k \\in \\mathbb{Z}^+$ such that $u_k > L$.<br>' +
      'Let $\\varepsilon = u_k - L > 0$. Since $\\lim_{n\\to\\infty} u_n = L$, there exists $N \\in \\mathbb{Z}^+$ such that for all $n \\ge N$, ' +
      '$$|u_n - L| < \\varepsilon \\implies u_n < L + \\varepsilon = u_k.$$' +
      'Choose $n = \\max(k, N)$. Since $n \\ge k$ and $\\{u_n\\}$ is increasing, $u_n \\ge u_k$. Since $n \\ge N$, $u_n < u_k$, a contradiction.<br>' +
      'Hence $u_n \\le L$ for every $n \\in \\mathbb{Z}^+$, so $L$ is an upper bound for $\\{u_n\\}_{n=1}^{\\infty}$.<br><br>' +
      '<strong>Part 2 — Show that $L = \\sup\\{u_n\\}_{n=1}^{\\infty}$:</strong><br>' +
      'We already know $L$ is an upper bound. Let $\\varepsilon > 0$ be arbitrary. Because $\\lim_{n\\to\\infty} u_n = L$, there exists $N \\in \\mathbb{Z}^+$ such that for all $n \\ge N$, ' +
      '$$|u_n - L| < \\varepsilon \\implies L - \\varepsilon < u_n.$$' +
      'In particular, $u_N > L - \\varepsilon$, so $L - \\varepsilon$ is not an upper bound of $\\{u_n\\}_{n=1}^{\\infty}$.<br>' +
      'Since $L$ is an upper bound and no number strictly less than $L$ is an upper bound, $L = \\sup\\{u_n\\}_{n=1}^{\\infty}$.'
  },
  {
    id: 'MA23-A2',
    numberLabel: 'A2',
    year: '23 Batch · Nov 2024',
    unit: 'Real Analysis · Differentiation',
    section: 'Section A · Structured Essay',
    layoutTag: 'Structured Proof · Second Derivative Test (20 Marks)',
    kind: 'structured',
    marks: '20 Marks',
    text: 'Prove the second derivative test, i.e. If $f\'(a) = 0$ and $f\'\'(a) > 0$ and $f\'\'$ is continuous at $a$, then $f$ has a local minimum at $a$.',
    opts: [],
    ans: -1,
    hints: [
      'Use the continuity of $f\'\'$ at $a$ with $\\varepsilon = f\'\'(a)/2 > 0$ to find a neighborhood $(a - \\delta, a + \\delta)$ on which $f\'\'(t) > 0$.',
      'Apply Taylor’s theorem with Lagrange remainder of order 2: $f(x) = f(a) + f\'(a)(x - a) + \\frac{1}{2}f\'\'(c)(x - a)^2$ for some $c$ between $a$ and $x$.',
      'Alternatively, deduce that $f\'$ is strictly increasing on $(a - \\delta, a + \\delta)$, so $f\' < 0$ on $(a - \\delta, a)$ and $f\' > 0$ on $(a, a + \\delta)$.'
    ],
    exp:
      '<strong>Step 1 — Sign-preserving neighborhood for $f\'\'$:</strong><br>' +
      'Since $f\'\'$ is continuous at $a$ and $f\'\'(a) > 0$, choosing $\\varepsilon = \\frac{1}{2}f\'\'(a) > 0$ gives $\\delta > 0$ such that for all $t \\in (a - \\delta, a + \\delta)$: ' +
      '$$|f\'\'(t) - f\'\'(a)| < \\frac{1}{2}f\'\'(a) \\implies f\'\'(t) > \\frac{1}{2}f\'\'(a) > 0.$$' +
      '<strong>Step 2 — Apply Taylor’s Theorem (Lagrange Remainder):</strong><br>' +
      'For any $x \\in (a - \\delta, a + \\delta)$ with $x \\ne a$, there exists $c$ strictly between $a$ and $x$ (hence $c \\in (a - \\delta, a + \\delta)$) such that: ' +
      '$$f(x) = f(a) + f\'(a)(x - a) + \\frac{f\'\'(c)}{2}(x - a)^2.$$' +
      'Since $f\'(a) = 0$, $f\'\'(c) > 0$, and $(x - a)^2 > 0$, we obtain: ' +
      '$$f(x) - f(a) = \\frac{f\'\'(c)}{2}(x - a)^2 > 0 \\implies f(x) > f(a).$$' +
      'Thus $f(x) \\ge f(a)$ for all $x \\in (a - \\delta, a + \\delta)$, proving that $f$ has a (strict) local minimum at $a$.'
  },
  {
    id: 'MA23-A3',
    numberLabel: 'A3',
    year: '23 Batch · Nov 2024',
    unit: 'Real Analysis · Limits & L’Hôpital’s Rule',
    section: 'Section A · Structured Essay',
    layoutTag: 'Structured Evaluation · Indeterminate Limit (20 Marks)',
    kind: 'structured',
    marks: '20 Marks',
    text: 'Evaluate $\\displaystyle \\lim_{x\\to 0}\\left(\\frac{1}{x^2} - \\cot^2 x\\right)$ and justify each step.',
    opts: [],
    ans: -1,
    hints: [
      'Combine the fractions as $\\frac{\\sin^2 x - x^2\\cos^2 x}{x^2\\sin^2 x}$ and factor out $\\left(\\frac{x}{\\sin x}\\right)^2 \\to 1$, or use the Taylor expansion of $\\sin x$ and $\\cos x$.',
      'Alternatively, factor the difference of squares: $\\left(\\frac{1}{x} - \\cot x\\right)\\left(\\frac{1}{x} + \\cot x\\right)$ or expand $\\sin x = x - \\frac{x^3}{6} + O(x^5)$ and $\\cos x = 1 - \\frac{x^2}{2} + O(x^4)$.',
      'Watch the $x^4$ coefficient carefully: $\\sin^2 x - x^2\\cos^2 x = \\left(x^2 - \\frac{x^4}{3} + O(x^6)\\right) - \\left(x^2 - x^4 + O(x^6)\\right) = \\frac{2}{3}x^4 + O(x^6)$.'
    ],
    exp:
      '<strong>Step 1 — Rewrite as a single fraction:</strong><br>' +
      'For $x \\ne 0$ near $0$, $\\cot x = \\frac{\\cos x}{\\sin x}$, so: ' +
      '$$\\frac{1}{x^2} - \\cot^2 x = \\frac{\\sin^2 x - x^2\\cos^2 x}{x^2\\sin^2 x} = \\frac{\\sin^2 x - x^2\\cos^2 x}{x^4} \\cdot \\left(\\frac{x}{\\sin x}\\right)^2.$$' +
      'Since $\\lim_{x\\to 0} \\frac{\\sin x}{x} = 1$, we have $\\lim_{x\\to 0}\\left(\\frac{x}{\\sin x}\\right)^2 = 1$.<br><br>' +
      '<strong>Step 2 — Use Taylor’s theorem (or L’Hôpital’s rule) on the first factor:</strong><br>' +
      'Using Maclaurin expansions with Peano remainder as $x \\to 0$: ' +
      '$$\\sin x = x - \\frac{x^3}{6} + o(x^4) \\implies \\sin^2 x = x^2 - \\frac{x^4}{3} + o(x^4),$$' +
      '$$\\cos x = 1 - \\frac{x^2}{2} + o(x^3) \\implies \\cos^2 x = 1 - x^2 + o(x^3) \\implies x^2\\cos^2 x = x^2 - x^4 + o(x^4).$$' +
      'Subtracting gives: ' +
      '$$\\sin^2 x - x^2\\cos^2 x = \\left(1 - \\frac{1}{3}\\right)x^4 + o(x^4) = \\frac{2}{3}x^4 + o(x^4).$$' +
      '<strong>Step 3 — Take the limit:</strong><br>' +
      '$$\\lim_{x\\to 0}\\frac{\\sin^2 x - x^2\\cos^2 x}{x^4} = \\lim_{x\\to 0}\\left(\\frac{2}{3} + \\frac{o(x^4)}{x^4}\\right) = \\frac{2}{3}.$$' +
      'By the product rule for limits: ' +
      '$$\\lim_{x\\to 0}\\left(\\frac{1}{x^2} - \\cot^2 x\\right) = \\frac{2}{3} \\cdot 1 = \\mathbf{\\frac{2}{3}}.$$'
  },
  {
    id: 'MA23-A4',
    numberLabel: 'A4',
    year: '23 Batch · Nov 2024',
    unit: 'Real Analysis · Sequences & Bolzano–Weierstrass',
    section: 'Section A · Structured Essay',
    layoutTag: 'Structured Proof · Divergence of sin(n) & Subsequence (20 Marks)',
    kind: 'structured',
    marks: '20 Marks',
    text: 'Show that the sequence $u_n = \\sin n$ is not converging. Also show that it has a converging subsequence.',
    opts: [],
    ans: -1,
    hints: [
      'Assume for contradiction that $\\lim_{n\\to\\infty} \\sin n = L$. Then $\\sin(n+1) \\to L$ and $\\sin(n-1) \\to L$ as well.',
      'Use $\\sin(n+1) - \\sin(n-1) = 2\\cos n \\sin 1$ to show $\\cos n \\to 0$, and then $\\sin(n+1) = \\sin n\\cos 1 + \\cos n\\sin 1$ to get $L = L\\cos 1 \\implies L = 0$, contradicting $\\sin^2 n + \\cos^2 n = 1$.',
      'For the second part, note $|\\sin n| \\le 1$ for all $n$ (bounded sequence) and apply the Bolzano–Weierstrass Theorem.'
    ],
    exp:
      '<strong>Part 1 — Proof that $u_n = \\sin n$ does not converge:</strong><br>' +
      'Suppose for contradiction that $\\lim_{n\\to\\infty} \\sin n = L \\in \\mathbb{R}$. Then $\\lim_{n\\to\\infty} \\sin(n+1) = L$ and $\\lim_{n\\to\\infty} \\sin(n-1) = L$.<br>' +
      '1. Using the identity $\\sin(n+1) - \\sin(n-1) = 2\\cos n\\sin 1$: ' +
      '$$\\lim_{n\\to\\infty} \\cos n = \\lim_{n\\to\\infty} \\frac{\\sin(n+1) - \\sin(n-1)}{2\\sin 1} = \\frac{L - L}{2\\sin 1} = 0$$' +
      '(since $\\sin 1 \\ne 0$).<br>' +
      '2. Using $\\sin(n+1) = \\sin n \\cos 1 + \\cos n \\sin 1$ and taking $n \\to \\infty$: ' +
      '$$L = L\\cos 1 + 0\\cdot\\sin 1 \\implies L(1 - \\cos 1) = 0 \\implies L = 0$$' +
      '(since $\\cos 1 \\ne 1$).<br>' +
      '3. However, $\\sin^2 n + \\cos^2 n = 1$ for all $n$. Taking $n \\to \\infty$ gives $0^2 + 0^2 = 1$, a contradiction.<br>' +
      'Therefore, $\\{\\sin n\\}$ does not converge.<br><br>' +
      '<strong>Part 2 — Existence of a convergent subsequence:</strong><br>' +
      'For every $n \\in \\mathbb{Z}^+$, $|u_n| = |\\sin n| \\le 1$, so $\\{u_n\\}$ is a <strong>bounded</strong> sequence of real numbers. By the <strong>Bolzano–Weierstrass Theorem</strong>, every bounded real sequence has at least one convergent subsequence.'
  },
  {
    id: 'MA23-A5',
    numberLabel: 'A5',
    year: '23 Batch · Nov 2024',
    unit: 'Real Analysis · Infinite Series',
    section: 'Section A · Structured Essay',
    layoutTag: 'Structured Proof · Conditional Convergence of sum sin(k)/k (20 Marks)',
    kind: 'structured',
    marks: '20 Marks',
    text: 'Check the convergence and absolute convergence of $\\displaystyle \\sum_{k=1}^{\\infty} \\frac{\\sin k}{k}$.',
    opts: [],
    ans: -1,
    hints: [
      'For convergence, apply Dirichlet’s Test with $a_k = 1/k \\downarrow 0$ and $b_k = \\sin k$, bounding $\\left|\\sum_{k=1}^N \\sin k\\right| \\le \\frac{1}{\\sin(1/2)}$.',
      'For absolute convergence, use $|\\sin k| \\ge \\sin^2 k = \\frac{1 - \\cos(2k)}{2}$ since $|\\sin k| \\le 1$.',
      'Compare $\\sum \\frac{|\\sin k|}{k} \\ge \\frac{1}{2}\\sum \\frac{1}{k} - \\frac{1}{2}\\sum \\frac{\\cos(2k)}{k}$, where the first diverges (harmonic) and the second converges by Dirichlet’s Test.'
    ],
    exp:
      '<strong>Part 1 — Convergence (Dirichlet’s Test):</strong><br>' +
      'Set $a_k = \\frac{1}{k}$ and $b_k = \\sin k$.<br>' +
      '• $a_k = \\frac{1}{k}$ is monotonically decreasing and $\\lim_{k\\to\\infty} a_k = 0$.<br>' +
      '• Using $2\\sin\\!\\left(\\frac{1}{2}\\right)\\sin k = \\cos\\!\\left(k - \\frac{1}{2}\\right) - \\cos\\!\\left(k + \\frac{1}{2}\\right)$, the partial sums telescope: ' +
      '$$\\left|\\sum_{k=1}^{N} \\sin k\\right| = \\left|\\frac{\\cos(1/2) - \\cos(N + 1/2)}{2\\sin(1/2)}\\right| \\le \\frac{2}{2\\sin(1/2)} = \\frac{1}{\\sin(1/2)},$$' +
      'which is bounded for all $N \\ge 1$.<br>' +
      'By <strong>Dirichlet’s Test</strong>, $\\sum_{k=1}^{\\infty} \\frac{\\sin k}{k}$ <strong>converges</strong>.<br><br>' +
      '<strong>Part 2 — Absolute Convergence:</strong><br>' +
      'Since $0 \\le |\\sin k| \\le 1$, we have $|\\sin k| \\ge \\sin^2 k = \\frac{1 - \\cos(2k)}{2}$. Thus: ' +
      '$$\\frac{|\\sin k|}{k} \\ge \\frac{1}{2k} - \\frac{\\cos(2k)}{2k}.$$' +
      'Now $\\sum_{k=1}^{\\infty} \\frac{\\cos(2k)}{2k}$ converges by Dirichlet’s Test (since $\\left|\\sum_{k=1}^N \\cos(2k)\\right| \\le \\frac{1}{\\sin 1}$ is bounded and $\\frac{1}{2k} \\downarrow 0$), whereas $\\sum_{k=1}^{\\infty} \\frac{1}{2k}$ diverges (harmonic series).<br>' +
      'Hence $\\sum_{k=1}^{\\infty} \\frac{|\\sin k|}{k}$ <strong>diverges</strong>.<br><br>' +
      '<strong>Conclusion:</strong> $\\sum_{k=1}^{\\infty} \\frac{\\sin k}{k}$ is <strong>conditionally convergent</strong> (converges, but not absolutely).'
  },
  {
    id: 'MA23-A6',
    numberLabel: 'A6',
    year: '23 Batch · Nov 2024',
    unit: 'Real Analysis · Uniform Convergence',
    section: 'Section A · Structured Essay',
    layoutTag: 'Structured Proof · Uniform Convergence & Limit of Integral (20 Marks)',
    kind: 'structured',
    marks: '20 Marks',
    text: 'Show that the sequence of functions $u_n(x) = \\sqrt{x^2 + \\frac{1}{n}}$ is uniformly converging for $x \\in \\mathbb{R}$. Show that the limit function is not differentiable although $u_n(x)$ is differentiable. What is $\\displaystyle \\lim_{n\\to\\infty} \\int_{-1}^{1} \\sqrt{x^2 + \\frac{1}{n}}\\,dx$?, justify your answer.',
    opts: [],
    ans: -1,
    hints: [
      'Find the pointwise limit $u(x) = \\lim_{n\\to\\infty} \\sqrt{x^2 + 1/n} = |x|$.',
      'Bound $|u_n(x) - |x|| = \\sqrt{x^2 + 1/n} - |x| = \\frac{1/n}{\\sqrt{x^2 + 1/n} + |x|} \\le \\frac{1}{\\sqrt{n}}$ for all $x \\in \\mathbb{R}$!',
      'Since $u_n \\to |x|$ uniformly on $[-1, 1]$ and each $u_n$ is continuous, you can interchange the limit and the integral: $\\int_{-1}^1 |x|\\,dx = 1$.'
    ],
    exp:
      '<strong>Part 1 — Uniform convergence on $\\mathbb{R}$:</strong><br>' +
      'For each $x \\in \\mathbb{R}$, the pointwise limit is $u(x) = \\lim_{n\\to\\infty} \\sqrt{x^2 + \\frac{1}{n}} = \\sqrt{x^2} = |x|$.<br>' +
      'Rationalizing the difference for any $x \\in \\mathbb{R}$ and $n \\ge 1$: ' +
      '$$|u_n(x) - u(x)| = \\sqrt{x^2 + \\frac{1}{n}} - |x| = \\frac{1/n}{\\sqrt{x^2 + 1/n} + |x|} \\le \\frac{1/n}{\\sqrt{1/n} + 0} = \\frac{1}{\\sqrt{n}}.$$' +
      'Given any $\\varepsilon > 0$, choose $N > \\frac{1}{\\varepsilon^2}$. Then for all $n > N$ and all $x \\in \\mathbb{R}$, $|u_n(x) - |x|| \\le \\frac{1}{\\sqrt{n}} < \\varepsilon$. Hence $u_n \\to |x|$ <strong>uniformly on $\\mathbb{R}$</strong>.<br><br>' +
      '<strong>Part 2 — Differentiability:</strong><br>' +
      'For every $n \\ge 1$, $x^2 + \\frac{1}{n} \\ge \\frac{1}{n} > 0$, so $u_n(x)$ is differentiable everywhere on $\\mathbb{R}$ with $u_n\'(x) = \\frac{x}{\\sqrt{x^2 + 1/n}}$.<br>' +
      'However, the limit function $u(x) = |x|$ is <strong>not differentiable at $x = 0$</strong> because: ' +
      '$$\\lim_{h\\to 0^+} \\frac{|h| - 0}{h} = +1 \\ne -1 = \\lim_{h\\to 0^-} \\frac{|h| - 0}{h}.$$' +
      '<strong>Part 3 — Limit of the integral:</strong><br>' +
      'Since each $u_n$ is continuous (hence Riemann integrable) on $[-1, 1]$ and $u_n \\to |x|$ uniformly on $[-1, 1]$, we may interchange the limit and the integral: ' +
      '$$\\lim_{n\\to\\infty} \\int_{-1}^{1} \\sqrt{x^2 + \\frac{1}{n}}\\,dx = \\int_{-1}^{1} |x|\\,dx = 2\\int_{0}^{1} x\\,dx = \\mathbf{1}.$$'
  },

  // ============================================================================
  // SECTION B · MULTIPLE CHOICE QUESTIONS (Q1–Q40 · 6 MARKS EACH · 240 MARKS)
  // ============================================================================
  {
    id: 'MA23-B1',
    numberLabel: 'B1',
    year: '23 Batch · Nov 2024',
    unit: 'Vectors · Planes in 3D',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Vectors · Plane Through Three Points (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Which of the following planes passes through the position vectors $\\underline{i} - 3\\underline{j} + \\underline{k}$, $\\underline{i} + \\underline{j} - 3\\underline{k}$, and $-3\\underline{i} + \\underline{j} + \\underline{k}$?',
    opts: [
      '$x - y + 3z = 0$',
      '$x - 3y + z = 0$',
      '$-3x + y + z = 0$',
      '$x + y + z = 3$',
      '$x + y + z = -3$',
      'None of the above.'
    ],
    ans: 5,
    hints: [
      'Notice the symmetry of the three points: $(1, -3, 1)$, $(1, 1, -3)$, and $(-3, 1, 1)$.',
      'Sum the coordinates $x + y + z$ for each of the three points!',
      'Every point satisfies $x + y + z = -1$, which is not among (A)–(E).'
    ],
    exp:
      'Let the three points be $P(1, -3, 1)$, $Q(1, 1, -3)$, and $R(-3, 1, 1)$.<br>' +
      'Compute the sum of coordinates for each point: ' +
      '$$1 + (-3) + 1 = -1, \\qquad 1 + 1 + (-3) = -1, \\qquad -3 + 1 + 1 = -1.$$' +
      'Checking directly via the cross product: $\\overrightarrow{PQ} = (0, 4, -4)$, $\\overrightarrow{PR} = (-4, 4, 0)$, so $\\overrightarrow{PQ} \\times \\overrightarrow{PR} = (16, 16, 16) = 16(1, 1, 1)$.<br>' +
      'Thus the unique plane through $P, Q, R$ is $x + y + z = -1$, which is not listed in (A)–(E). Therefore <strong>(F) None of the above</strong>.'
  },
  {
    id: 'MA23-B2',
    numberLabel: 'B2',
    year: '23 Batch · Nov 2024',
    unit: 'ODEs · Order & Degree',
    section: 'Section B · Multiple Choice',
    layoutTag: 'ODEs · Order and Degree of Differential Equations (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'What is the sum of the Degree of the first equation and Order of the second equation\n' +
      '$$\\frac{d}{dx}\\left(e^{2\\ln\\left(\\frac{d^3 y}{dx^3}\\right)}\\right) - \\cos\\left(\\frac{dy}{dx}\\right)\\frac{d^2 y}{dx^2} = 0 \\qquad (1)$$\n' +
      '$$x^2\\left(\\frac{d^2 y}{dx^2}\\right)^6 + y^{-\\frac{2}{3}}\\left\\{1 + \\left(\\frac{d^3 y}{dx^3}\\right)^5\\right\\}^{\\frac{1}{2}} + \\frac{d^2}{dx^2}\\left\\{\\left(\\frac{d^2 y}{dx^2}\\right)^{-\\frac{2}{3}}\\right\\} = 0 \\qquad (2)$$',
    opts: [
      '$4$',
      'Order is four and degree is not defined',
      '$5$',
      'Order is not defined and degree is one',
      '$6$',
      'None of the given'
    ],
    ans: 1,
    hints: [
      'In equation (1), look at the term $\\cos(dy/dx)$: a transcendental function of a derivative prevents the ODE from being a polynomial in derivatives.',
      'Therefore, the degree of equation (1) is not defined!',
      'In equation (2), differentiating $(d^2y/dx^2)^{-2/3}$ twice with respect to $x$ introduces $\\frac{d^4 y}{dx^4}$, so the order of equation (2) is $4$.'
    ],
    exp:
      '• <strong>Equation (1):</strong> Since $e^{2\\ln(y\'\'\')} = (y\'\'\')^2$, differentiating gives $2y\'\'\'y^{(4)} - \\cos(y\')\\,y\'\' = 0$. Because $\\cos(y\')$ is a transcendental function of $y\'$, the equation cannot be expressed as a polynomial in the derivatives; hence its <strong>degree is not defined</strong>.<br>' +
      '• <strong>Equation (2):</strong> Applying $\\frac{d^2}{dx^2}$ to $\\left(\\frac{d^2 y}{dx^2}\\right)^{-2/3}$ produces a term involving $\\frac{d^4 y}{dx^4}$, which is the highest derivative present. Hence the <strong>order of (2) is 4</strong>.<br>' +
      'Therefore <strong>(B) Order is four and degree is not defined</strong>.'
  },
  {
    id: 'MA23-B3',
    numberLabel: 'B3',
    year: '23 Batch · Nov 2024',
    unit: 'Vectors · Straight Lines in 3D',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Vectors · Point on 3D Straight Lines (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Which of the following straight lines does the point $(-1, 7, -3)$ not lie on?',
    opts: [
      '$\\displaystyle \\frac{x+1}{4} = 7 - y = \\frac{-z - 3}{6}$',
      '$\\displaystyle \\frac{x+1}{-1} = \\frac{y-7}{5} = \\frac{z+3}{2}$',
      '$\\displaystyle -x - 1 = \\frac{y-7}{6} = \\frac{z+3}{-9}$',
      '$x = -1$ and $\\displaystyle \\frac{y-7}{3} = \\frac{z+3}{2}$',
      '$2x - z = 1$ and $y = 7$',
      '$(-1, 7, -3)$ lies on all the lines.'
    ],
    ans: 5,
    hints: [
      'Substitute $x = -1$, $y = 7$, $z = -3$ directly into each line equation.',
      'For (A), (B), (C), and (D), every numerator $x+1$, $y-7$, $z+3$ (and $7-y$, $-x-1$, $-z-3$) vanishes simultaneously!',
      'Check (E) carefully: $2(-1) - (-3) = -2 + 3 = 1$ and $y = 7$.'
    ],
    exp:
      'Substitute $(x, y, z) = (-1, 7, -3)$ into each option:<br>' +
      '• (A) $\\frac{0}{4} = 0 = \\frac{0}{6}$ — holds.<br>' +
      '• (B) $\\frac{0}{-1} = \\frac{0}{5} = \\frac{0}{2}$ — holds.<br>' +
      '• (C) $0 = \\frac{0}{6} = \\frac{0}{-9}$ — holds.<br>' +
      '• (D) $-1 = -1$ and $\\frac{0}{3} = \\frac{0}{2}$ — holds.<br>' +
      '• (E) $2(-1) - (-3) = -2 + 3 = 1$ and $7 = 7$ — holds.<br>' +
      'Therefore <strong>(F) $(-1, 7, -3)$ lies on all the lines</strong>.'
  },
  {
    id: 'MA23-B4',
    numberLabel: 'B4',
    year: '23 Batch · Nov 2024',
    unit: 'Vectors · Parallel Vectors',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Vectors · Parallelism in 3-Space (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'What is the value of $x$ if $x\\underline{i} - 2\\underline{j} + 3\\underline{k}$ and $2\\underline{i} - 4\\underline{j} + y\\underline{k}$ are parallel vectors in 3-space?',
    opts: [
      '$3$',
      '$2$',
      '$1$',
      '$0$',
      '$-1$',
      'None of the above.'
    ],
    ans: 2,
    hints: [
      'Two non-zero vectors are parallel if and only if their corresponding components are proportional.',
      'Compare the $\\underline{j}$-components: $-2$ and $-4$ have ratio $\\frac{-2}{-4} = \\frac{1}{2}$.',
      'Set $\\frac{x}{2} = \\frac{-2}{-4}$ to find $x$.'
    ],
    exp:
      'For $(x, -2, 3)$ and $(2, -4, y)$ to be parallel, their components must be proportional: ' +
      '$$\\frac{x}{2} = \\frac{-2}{-4} = \\frac{3}{y} \\implies \\frac{x}{2} = \\frac{1}{2} \\implies x = \\mathbf{1}$$' +
      '(and $y = 6$). Therefore <strong>(C) $1$</strong>.'
  },
  {
    id: 'MA23-B5',
    numberLabel: 'B5',
    year: '23 Batch · Nov 2024',
    unit: 'Riemann Integration · Properties & Limit Theorems',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Riemann Integration · True/False Statements (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Which of the followings are true\n' +
      '(i) Let $f : [a, b] \\to \\mathbb{R}$. $f$ is integrable if and only if $f^+$ and $f^-$ are integrable, where $f^+ = \\max(f, 0)$ and $f^- = \\max(-f, 0)$.\n' +
      '(ii) Let $f : [a, b] \\to \\mathbb{R}$. $f$ is integrable if and only if $|f|$ and $f^n$ is integrable for any positive integer $n$.\n' +
      '(iii) $f(x)$ is Riemann integrable on $[0, 1]$, where,\n' +
      '$$f(x) = \\begin{cases} n & \\text{if } x = \\frac{1}{n}, \\text{ where } n \\in \\mathbb{N} \\\\ 0 & \\text{if } x \\text{ otherwise.} \\end{cases}$$\n' +
      '(iv) Let $f : [a, b] \\to \\mathbb{R}$. Suppose that $\\{f_n\\}$ is a sequence of Riemann integrable functions on $[a, b]$ such that $f_1(x) \\le f_2(x) \\le \\dots$ for all $x \\in [a, b]$. Suppose also that $f_n \\to f$ pointwise. Then\n' +
      '$$\\lim_{n\\to\\infty} \\int_a^b f_n(x)\\,dx = \\int_a^b f(x)$$\n' +
      '(v) Let $f : [a, b] \\to \\mathbb{R}$. Suppose that $\\{f_n\\}$ is a sequence of Riemann integrable functions on $[a, b]$ and $f_n \\to f$ pointwise. If $\\exists M > 0$ such that $|f_n| \\le M$ for all $n$, and all $x \\in [a, b]$, then\n' +
      '$$\\lim_{n\\to\\infty} \\int_a^b f_n(x)\\,dx = \\int_a^b f(x)$$\n' +
      '(vi) $f$ is integrable on $[0, m]$, where $$f(x) = \\begin{cases} 0 & \\text{if } x = 0, 1, 2, \\dots, m \\text{ where } m \\in \\mathbb{N} \\\\ 1 & \\text{otherwise} \\end{cases}$$',
    opts: [
      'Only (i) and (vi)',
      'Only (ii) and (iii)',
      '(i), (iv), (v), and (vi)',
      '(i), (iii) and (vi)',
      '(ii), (iv), and (v)',
      'None of the given'
    ],
    ans: 0,
    hints: [
      'Check boundedness for (iii): as $n \\to \\infty$, $f(1/n) = n \\to \\infty$, so $f$ is unbounded on $[0, 1]$ and cannot be Riemann integrable.',
      'For (iv) and (v), remember that the pointwise limit of Riemann integrable functions need NOT be Riemann integrable (e.g. $f_n =$ indicator of the first $n$ rationals in $[a,b]$ converges to Dirichlet’s function).',
      'For (vi), $f$ is bounded on $[0, m]$ with only finitely many ($m + 1$) discontinuities, so it is Riemann integrable.'
    ],
    exp:
      '• <strong>(i) True:</strong> $f = f^+ - f^-$ and $f^+ = \\frac{|f|+f}{2}, f^- = \\frac{|f|-f}{2}$, so $f$ is Riemann integrable iff both $f^+$ and $f^-$ are.<br>' +
      '• <strong>(ii) False:</strong> $|f|$ (and even powers $f^{2k}$) being integrable does not imply $f$ is integrable (e.g. $f = 1$ on $\\mathbb{Q}$, $-1$ on $\\mathbb{R}\\setminus\\mathbb{Q}$).<br>' +
      '• <strong>(iii) False:</strong> $f$ is unbounded on $[0, 1]$ since $f(1/n) = n$, whereas every Riemann integrable function must be bounded.<br>' +
      '• <strong>(iv) & (v) False:</strong> Neither assumes that the pointwise limit $f$ is Riemann integrable! Taking $f_n$ as the indicator of the first $n$ rationals in $[a,b]$ gives $0 \\le f_1 \\le f_2 \\le \\dots \\le 1$ with $f_n \\to \\mathbf{1}_{\\mathbb{Q}}$, which is not Riemann integrable.<br>' +
      '• <strong>(vi) True:</strong> $f$ is bounded on $[0, m]$ and has only finitely many ($m + 1$) points of discontinuity, hence is Riemann integrable.<br>' +
      'Therefore <strong>(A) Only (i) and (vi)</strong>.'
  },
  {
    id: 'MA23-B6',
    numberLabel: 'B6',
    year: '23 Batch · Nov 2024',
    unit: 'Vectors · Dot Product & Angles',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Vectors · Angle Between Vectors (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Suppose $\\underline{a} + \\underline{b} + \\underline{c} = 0$, $|\\underline{a}| = 3$, $|\\underline{b}| = 5$, and $|\\underline{c}| = 7$. The acute angle between $\\underline{a}$ and $\\underline{b}$ is',
    opts: [
      '$\\displaystyle \\frac{2\\pi}{3}$.',
      '$\\displaystyle \\frac{\\pi}{2}$.',
      '$\\displaystyle \\frac{\\pi}{3}$.',
      '$\\displaystyle \\frac{\\pi}{4}$.',
      '$\\displaystyle \\frac{\\pi}{6}$.',
      '$0$.'
    ],
    ans: 2,
    hints: [
      'Rewrite $\\underline{a} + \\underline{b} = -\\underline{c}$ and take the squared norm of both sides.',
      'Expand $|\\underline{a} + \\underline{b}|^2 = |\\underline{a}|^2 + |\\underline{b}|^2 + 2|\\underline{a}||\\underline{b}|\\cos\\theta = |\\underline{c}|^2$.',
      'Solve $9 + 25 + 30\\cos\\theta = 49$ for $\\cos\\theta$.'
    ],
    exp:
      'From $\\underline{a} + \\underline{b} = -\\underline{c}$, squaring both sides gives: ' +
      '$$|\\underline{a}|^2 + |\\underline{b}|^2 + 2|\\underline{a}||\\underline{b}|\\cos\\theta = |\\underline{c}|^2 \\implies 3^2 + 5^2 + 2(3)(5)\\cos\\theta = 7^2.$$' +
      '$$34 + 30\\cos\\theta = 49 \\implies \\cos\\theta = \\frac{15}{30} = \\frac{1}{2} \\implies \\theta = \\mathbf{\\frac{\\pi}{3}}.$$' +
      'Therefore <strong>(C) $\\frac{\\pi}{3}$</strong>.'
  },
  {
    id: 'MA23-B7',
    numberLabel: 'B7',
    year: '23 Batch · Nov 2024',
    unit: 'Real Analysis · Sequences of Functions',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Real Analysis · Pointwise vs Uniform Convergence (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Let the $\\{f_n(x)\\}_{n\\in\\mathbb{N}}$ defined as $f_n(x) = x^n - x^{2n}$ for $x \\in [0, 1]$. Find the function $f(x)$ such that $f_n \\to f$ as $n \\to \\infty$.',
    opts: [
      '$f(x) = x$ and, $f_n$ attains its maximum at $x = \\left(\\frac{1}{2}\\right)^{1/n}$, $f_n \\to f$ uniformly.',
      '$f(x) = 0$ and $f_n \\to f$ pointwise.',
      '$f(x) = 0$ and, $f_n$ attains its maximum at $x = \\left(\\frac{1}{3}\\right)^{1/n}$, $f_n \\to f$ uniformly.',
      '$f(x) = 0$ and, $f_n$ attains its maximum at $x = \\left(\\frac{1}{2}\\right)^{1/n}$, $f_n \\to f$ uniformly.',
      '$f(x)$ is undefined',
      'None of the given'
    ],
    ans: 1,
    hints: [
      'Check the pointwise limit separately for $x \\in [0, 1)$ (where $x^n \\to 0$) and $x = 1$ (where $1^n - 1^{2n} = 0$).',
      'Find $\\sup_{x\\in[0,1]} |f_n(x) - 0|$ by setting $f_n\'(x) = n x^{n-1}(1 - 2x^n) = 0$, which gives $x_n = (1/2)^{1/n}$.',
      'Evaluate $f_n(x_n) = \\frac{1}{2} - \\frac{1}{4} = \\frac{1}{4} \\not\\to 0$, so convergence is NOT uniform!'
    ],
    exp:
      '• <strong>Pointwise limit:</strong> For $0 \\le x < 1$, $\\lim_{n\\to\\infty}(x^n - x^{2n}) = 0 - 0 = 0$. For $x = 1$, $f_n(1) = 1 - 1 = 0$. Thus $f(x) = 0$ for all $x \\in [0, 1]$.<br>' +
      '• <strong>Uniformity check:</strong> Differentiating $f_n\'(x) = nx^{n-1}(1 - 2x^n) = 0$ gives the maximum at $x_n = (1/2)^{1/n} \\in (0, 1)$, where: ' +
      '$$\\sup_{x\\in[0,1]} |f_n(x) - 0| = f_n(x_n) = \\frac{1}{2} - \\frac{1}{4} = \\frac{1}{4} \\not\\to 0.$$' +
      'Hence $f_n \\to 0$ <strong>pointwise</strong> (and NOT uniformly). Therefore <strong>(B) $f(x) = 0$ and $f_n \\to f$ pointwise</strong>.'
  },
  {
    id: 'MA23-B8',
    numberLabel: 'B8',
    year: '23 Batch · Nov 2024',
    unit: 'Riemann Integration · Integral Bounds',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Riemann Integration · Integral Bounds (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Use Generalized Intermediate Value Theorem to find $M$ and $N$ such that\n' +
      '$$M \\le \\int_0^1 \\frac{dx}{\\sqrt{(1 - x^2)(1 - k^2 x^2)}} \\le N,$$\n' +
      'where $k \\in [0, 1)$ is a constant.',
    opts: [
      '$\\displaystyle M = \\frac{\\pi}{2}$ and $\\displaystyle N = \\frac{\\pi}{2} \\cdot \\frac{1}{\\sqrt{1 - k^2}}$',
      '$\\displaystyle M = \\frac{\\pi}{6}$ and $\\displaystyle N = \\frac{\\pi}{6} \\cdot \\frac{1}{\\sqrt{1 - k^2/4}}$',
      '$\\displaystyle M = \\frac{\\pi}{2}$ and $\\displaystyle N = \\frac{\\pi}{2} \\cdot \\frac{1}{\\sqrt{1 - k^2/4}}$',
      '$\\displaystyle M = \\frac{2}{\\sqrt{3}} \\cdot \\frac{\\sin^{-1} k}{k}$ and $\\displaystyle N = \\frac{\\sin^{-1} k}{k}$',
      '$\\displaystyle M = \\frac{\\pi}{6}$ and $\\displaystyle N = \\frac{\\pi}{6} \\cdot \\frac{1}{\\sqrt{1 - k^2}}$',
      'None of the given'
    ],
    ans: 0,
    hints: [
      'Factor the integrand as $f(x) g(x)$ with $f(x) = \\frac{1}{\\sqrt{1 - k^2 x^2}}$ and $g(x) = \\frac{1}{\\sqrt{1 - x^2}} > 0$.',
      'On $[0, 1]$, $0 \\le k^2 x^2 \\le k^2 < 1$, so $1 \\le \\frac{1}{\\sqrt{1 - k^2 x^2}} \\le \\frac{1}{\\sqrt{1 - k^2}}$.',
      'Multiply by $g(x)$ and integrate using $\\int_0^1 \\frac{dx}{\\sqrt{1 - x^2}} = [\\sin^{-1} x]_0^1 = \\frac{\\pi}{2}$.'
    ],
    exp:
      'For $x \\in [0, 1)$ and $k \\in [0, 1)$, we have $1 - k^2 \\le 1 - k^2 x^2 \\le 1$, so: ' +
      '$$1 \\le \\frac{1}{\\sqrt{1 - k^2 x^2}} \\le \\frac{1}{\\sqrt{1 - k^2}}.$$' +
      'Since $\\frac{1}{\\sqrt{1 - x^2}} > 0$ on $(0, 1)$ and $\\int_0^1 \\frac{dx}{\\sqrt{1 - x^2}} = \\left[\\sin^{-1} x\\right]_0^1 = \\frac{\\pi}{2}$, the Generalized Mean Value Theorem for integrals yields: ' +
      '$$\\frac{\\pi}{2} \\le \\int_0^1 \\frac{dx}{\\sqrt{(1 - x^2)(1 - k^2 x^2)}} \\le \\frac{\\pi}{2} \\cdot \\frac{1}{\\sqrt{1 - k^2}}.$$' +
      'Therefore <strong>(A)</strong>.'
  },
  {
    id: 'MA23-B9',
    numberLabel: 'B9',
    year: '23 Batch · Nov 2024',
    unit: 'Vectors · Scalar Triple Product',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Vectors · Scalar Triple Product Cyclic Symmetry (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Suppose $\\underline{a}$, $\\underline{b}$, and $\\underline{c}$ are non-coplanar vectors. Then $2[\\underline{a}, \\underline{b}, \\underline{c}] + [\\underline{b}, \\underline{a}, \\underline{c}] + [\\underline{c}, \\underline{a}, \\underline{b}]$ is',
    opts: [
      '$[\\underline{a}, \\underline{b}, \\underline{c}]$.',
      '$2[\\underline{a}, \\underline{b}, \\underline{c}]$.',
      '$3[\\underline{a}, \\underline{b}, \\underline{c}]$.',
      '$-[\\underline{a}, \\underline{b}, \\underline{c}]$.',
      '$0$.',
      'none of the above.'
    ],
    ans: 1,
    hints: [
      'A cyclic permutation of the three vectors leaves the scalar triple product unchanged: $[\\underline{c}, \\underline{a}, \\underline{b}] = [\\underline{a}, \\underline{b}, \\underline{c}]$.',
      'Swapping two vectors negates the scalar triple product: $[\\underline{b}, \\underline{a}, \\underline{c}] = -[\\underline{a}, \\underline{b}, \\underline{c}]$.',
      'Add the coefficients: $2 - 1 + 1 = 2$.'
    ],
    exp:
      'Using the antisymmetry and cyclic invariance of the scalar triple product: ' +
      '$$[\\underline{b}, \\underline{a}, \\underline{c}] = -[\\underline{a}, \\underline{b}, \\underline{c}], \\qquad [\\underline{c}, \\underline{a}, \\underline{b}] = [\\underline{a}, \\underline{b}, \\underline{c}].$$' +
      'Hence: ' +
      '$$2[\\underline{a}, \\underline{b}, \\underline{c}] + [\\underline{b}, \\underline{a}, \\underline{c}] + [\\underline{c}, \\underline{a}, \\underline{b}] = (2 - 1 + 1)[\\underline{a}, \\underline{b}, \\underline{c}] = 2[\\underline{a}, \\underline{b}, \\underline{c}].$$' +
      'Therefore <strong>(B) $2[\\underline{a}, \\underline{b}, \\underline{c}]$</strong>.'
  },
  {
    id: 'MA23-B10',
    numberLabel: 'B10',
    year: '23 Batch · Nov 2024',
    unit: 'Vectors · Coplanar Vectors & Determinants',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Vectors · Coplanar Vectors Determinant Identity (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Suppose $a\\underline{i} + \\underline{j} + \\underline{k}$, $\\underline{i} + b\\underline{j} + \\underline{k}$, and $\\underline{i} + \\underline{j} + c\\underline{k}$ are coplanar vectors, where $a, b, c \\ne 1$. Then the value of $\\displaystyle \\frac{1}{1 - a} + \\frac{1}{1 - b} + \\frac{1}{1 - c}$ is',
    opts: [
      '$1$.',
      '$0$.',
      '$-1$.',
      '$a + b + c$.',
      '$abc$.',
      'none of the above.'
    ],
    ans: 0,
    hints: [
      'Three vectors are coplanar iff the determinant of their components is $0$.',
      'Subtract Row 1 from Row 2 and Row 3 (or subtract $1$ from diagonal entries): $\\begin{vmatrix} a & 1 & 1 \\\\ 1-a & b-1 & 0 \\\\ 1-a & 0 & c-1 \\end{vmatrix} = 0$.',
      'Expand and divide by $(1-a)(1-b)(1-c) \\ne 0$ to get $\\frac{a}{1-a} + \\frac{1}{1-b} + \\frac{1}{1-c} = 0$, then add $1 = \\frac{1-a}{1-a}$ to both sides.'
    ],
    exp:
      'Coplanarity means the determinant vanishes: ' +
      '$$\\begin{vmatrix} a & 1 & 1 \\\\ 1 & b & 1 \\\\ 1 & 1 & c \\end{vmatrix} = 0.$$' +
      'Apply $R_2 \\leftarrow R_2 - R_1$ and $R_3 \\leftarrow R_3 - R_1$: ' +
      '$$\\begin{vmatrix} a & 1 & 1 \\\\ 1-a & b-1 & 0 \\\\ 1-a & 0 & c-1 \\end{vmatrix} = a(b-1)(c-1) - (1-a)(c-1) - (1-a)(b-1) = 0.$$' +
      'Dividing by $(1-a)(1-b)(1-c) \\ne 0$: ' +
      '$$\\frac{a}{1-a} + \\frac{1}{1-b} + \\frac{1}{1-c} = 0.$$' +
      'Adding $1$ to both sides (and using $1 + \\frac{a}{1-a} = \\frac{1}{1-a}$): ' +
      '$$\\frac{1}{1-a} + \\frac{1}{1-b} + \\frac{1}{1-c} = \\mathbf{1}.$$' +
      'Therefore <strong>(A) $1$</strong>.'
  },
  {
    id: 'MA23-B11',
    numberLabel: 'B11',
    year: '23 Batch · Nov 2024',
    unit: 'Riemann Integration · Beta & Gamma Functions',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Beta/Gamma · Improper Integral Evaluation (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Find $\\displaystyle \\int_0^{\\infty} \\frac{x}{1 + x^6}\\,dx$\n' +
      'Hint: $\\Gamma(n)\\cdot\\Gamma(n - 1) = \\frac{n}{\\sin(n\\pi)}$',
    opts: [
      '$B\\!\\left(\\frac{1}{3}, \\frac{1}{3}\\right)$',
      '$\\displaystyle \\frac{\\pi}{3\\sqrt{3}}$',
      '$0$',
      '$\\infty$',
      '$\\displaystyle \\frac{\\pi}{2\\sqrt{5}}$',
      'None of the above'
    ],
    ans: 1,
    hints: [
      'Substitute $u = x^6$ so $x = u^{1/6}$ and $dx = \\frac{1}{6}u^{-5/6}\\,du$.',
      'The integral becomes $\\frac{1}{6}\\int_0^\\infty \\frac{u^{-2/3}}{1 + u}\\,du = \\frac{1}{6} B\\!\\left(\\frac{1}{3}, \\frac{2}{3}\\right)$.',
      'Apply Euler’s reflection formula $\\Gamma(n)\\Gamma(1 - n) = \\frac{\\pi}{\\sin(n\\pi)}$ with $n = \\frac{1}{3}$ (note the printed hint has a typo for the reflection formula).'
    ],
    exp:
      'Substitute $u = x^6$, so $x = u^{1/6}$ and $dx = \\frac{1}{6}u^{-5/6}\\,du$: ' +
      '$$\\int_0^{\\infty} \\frac{x}{1 + x^6}\\,dx = \\frac{1}{6}\\int_0^{\\infty} \\frac{u^{1/6 - 5/6}}{1 + u}\\,du = \\frac{1}{6}\\int_0^{\\infty} \\frac{u^{1/3 - 1}}{(1 + u)^{1/3 + 2/3}}\\,du = \\frac{1}{6} B\\!\\left(\\frac{1}{3}, \\frac{2}{3}\\right).$$' +
      'Using Euler’s reflection formula $\\Gamma(p)\\Gamma(1 - p) = \\frac{\\pi}{\\sin(p\\pi)}$ (<em>note: the printed exam hint $\\Gamma(n)\\Gamma(n-1) = \\frac{n}{\\sin(n\\pi)}$ is a typesetting typo for $\\Gamma(n)\\Gamma(1-n) = \\frac{\\pi}{\\sin(n\\pi)}$</em>): ' +
      '$$\\frac{1}{6}\\Gamma\\!\\left(\\frac{1}{3}\\right)\\Gamma\\!\\left(\\frac{2}{3}\\right) = \\frac{1}{6} \\cdot \\frac{\\pi}{\\sin(\\pi/3)} = \\frac{\\pi}{6 \\cdot \\frac{\\sqrt{3}}{2}} = \\mathbf{\\frac{\\pi}{3\\sqrt{3}}}.$$' +
      'Therefore <strong>(B) $\\frac{\\pi}{3\\sqrt{3}}$</strong>.'
  },
  {
    id: 'MA23-B12',
    numberLabel: 'B12',
    year: '23 Batch · Nov 2024',
    unit: 'Riemann Integration · Darboux Sums',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Riemann Integration · Darboux Sum Identities (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Let $f$ be a Riemann integrable function on $[a, b]$. Which of the following is/are true\n' +
      '(i) $U(f, P) \\ge \\overline{\\int_a^b} f(x)\\,dx$\n' +
      '(ii) $\\forall \\varepsilon\\; \\exists P,\\; U(-f, P) + U(f, P) < \\varepsilon$\n' +
      '(iii) $L(f, P) \\le \\int_a^b f(x)\\,dx;\\; \\forall P \\in \\mathcal{P}[a, b]$\n' +
      '(iv) $L(-f, P) \\le -L(f, P);\\; \\forall P \\in \\mathcal{P}[a, b]$\n' +
      '(v) $U(-f, P) = -U(f, -P);\\; \\forall P \\in \\mathcal{P}[a, b]$\n' +
      '(vi) $U(-f, P) = -L(f, P);\\; \\forall P \\in \\mathcal{P}[a, b]$\n' +
      '(vii) For any $\\varepsilon > 0,\\; \\exists P$ such that $$U(f, P) \\le \\overline{\\int_a^b} f(x)\\,dx + \\varepsilon$$',
    opts: [
      '(i), (iii), (vi)',
      '(i), (ii), (iii), (iv), (vi), (vii)',
      '(i), (ii), (iii), (iv), (vi)',
      '(i), (ii), (iii), (vi)',
      '(i), (iii)',
      'None of the given'
    ],
    ans: 1,
    hints: [
      'Recall the fundamental Darboux identity: $U(-f, P) = -L(f, P)$ and $L(-f, P) = -U(f, P)$.',
      'Using this, (ii) becomes $U(f, P) - L(f, P) < \\varepsilon$ (Riemann’s criterion) and (iv) becomes $-U(f, P) \\le -L(f, P)$, which is $L(f, P) \\le U(f, P)$.',
      'Only (v) is false ($-P$ is not even a partition of $[a,b]$); (vii) is the direct definition of the infimum $\\overline{\\int_a^b} f = \\inf_P U(f, P)$.'
    ],
    exp:
      '• <strong>(i) True:</strong> $\\overline{\\int_a^b} f(x)\\,dx = \\inf_P U(f, P) \\le U(f, P)$.<br>' +
      '• <strong>(vi) True:</strong> Since $\\sup(-f) = -\\inf(f)$ on every subinterval, $U(-f, P) = -L(f, P)$.<br>' +
      '• <strong>(ii) True:</strong> By (vi), $U(-f, P) + U(f, P) = U(f, P) - L(f, P) < \\varepsilon$ (for $\\varepsilon > 0$), which is Riemann’s integrability criterion.<br>' +
      '• <strong>(iii) True:</strong> $L(f, P) \\le \\underline{\\int_a^b} f = \\int_a^b f$ for all $P \\in \\mathcal{P}[a, b]$.<br>' +
      '• <strong>(iv) True:</strong> $L(-f, P) = -U(f, P) \\le -L(f, P)$ since $L(f, P) \\le U(f, P)$.<br>' +
      '• <strong>(v) False:</strong> $-P$ is not a partition of $[a, b]$ and $U(-f, P) = -L(f, P)$.<br>' +
      '• <strong>(vii) True:</strong> Follows immediately from $\\overline{\\int_a^b} f = \\inf_P U(f, P)$.<br>' +
      'Therefore <strong>(B) (i), (ii), (iii), (iv), (vi), (vii)</strong>.'
  },
  {
    id: 'MA23-B13',
    numberLabel: 'B13',
    year: '23 Batch · Nov 2024',
    unit: 'Matrices · Determinants',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Matrices · Determinant Scaling Property (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Suppose $$A = \\begin{pmatrix} 2 & 3 & -1 \\\\ -1 & 6 & -1 \\\\ 2 & -9 & 2 \\end{pmatrix}.$$ Then $\\left|\\frac{1}{3}A\\right|$ is equal to',
    opts: [
      '$\\displaystyle \\frac{1}{27}$.',
      '$\\displaystyle \\frac{1}{9}$.',
      '$\\displaystyle \\frac{1}{6}$.',
      '$\\displaystyle \\frac{1}{3}$.',
      '$3$.',
      'None of the above.'
    ],
    ans: 3,
    hints: [
      'For an $n \\times n$ matrix $A$, $|kA| = k^n |A|$. Here $n = 3$, so $\\left|\\frac{1}{3}A\\right| = \\frac{1}{27}|A|$.',
      'Compute $|A|$ by expanding along the first row (or factoring $3$ out of column 2 first).',
      'You get $|A| = 9$, so $\\left|\\frac{1}{3}A\\right| = \\frac{9}{27} = \\frac{1}{3}$.'
    ],
    exp:
      'Expanding $|A|$ along the first row: ' +
      '$$|A| = 2(12 - 9) - 3(-2 + 2) - 1(9 - 12) = 2(3) - 0 - 1(-3) = 6 + 3 = 9.$$' +
      'Since $A$ is $3 \\times 3$: ' +
      '$$\\left|\\frac{1}{3}A\\right| = \\left(\\frac{1}{3}\\right)^3 |A| = \\frac{1}{27} \\cdot 9 = \\mathbf{\\frac{1}{3}}.$$' +
      'Therefore <strong>(D) $\\frac{1}{3}$</strong>.'
  },
  {
    id: 'MA23-B14',
    numberLabel: 'B14',
    year: '23 Batch · Nov 2024',
    unit: 'Matrices · Orthogonal & Symmetric Matrices',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Matrices · Matrix Identities & Symmetry (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Suppose $A$ is a matrix of order $n \\times m$ such that $A^T A = I_m$. Then which of the following is not necessarily true?',
    opts: [
      '$(I_n + 2AA^T)$ is symmetric.',
      '$(I_n - 2AA^T)$ is symmetric.',
      '$(I_n - 2AA^T)^{-1} = (I_n - 2AA^T)$',
      '$(I_n + 2AA^T)^{-1} = (I_n + 2AA^T)$',
      '$A \\ne A^T$',
      'None of the above.'
    ],
    ans: 3,
    hints: [
      'Check symmetry: $(I_n \\pm 2AA^T)^T = I_n \\pm 2(AA^T)^T = I_n \\pm 2AA^T$, so (A) and (B) are always true.',
      'Square $(I_n - 2AA^T)$ using $(AA^T)^2 = A(A^T A)A^T = AA^T$: $(I_n - 2AA^T)^2 = I_n - 4AA^T + 4AA^T = I_n$, so (C) is always true.',
      'Now square $(I_n + 2AA^T)$: you get $I_n + 8AA^T \\ne I_n$!'
    ],
    exp:
      'Since $A^T A = I_m$, the matrix $P = AA^T$ satisfies $P^T = P$ and $P^2 = A(A^T A)A^T = AA^T = P$.<br>' +
      '• <strong>(A) & (B) True:</strong> $(I_n \\pm 2P)^T = I_n \\pm 2P^T = I_n \\pm 2P$.<br>' +
      '• <strong>(C) True:</strong> $(I_n - 2P)^2 = I_n - 4P + 4P^2 = I_n - 4P + 4P = I_n$, so $(I_n - 2P)^{-1} = I_n - 2P$.<br>' +
      '• <strong>(D) False:</strong> $(I_n + 2P)^2 = I_n + 4P + 4P^2 = I_n + 8P \\ne I_n$ (since $P = AA^T \\ne 0$ for $m \\ge 1$). In fact, $(I_n + 2P)^{-1} = I_n - \\frac{2}{3}P$.<br>' +
      '<em>Note:</em> (E) $A \\ne A^T$ also fails if $n = m$ and $A = I_n$, whereas (D) is never true for any $m \\ge 1$ and is the intended key.<br>' +
      'Therefore <strong>(D) $(I_n + 2AA^T)^{-1} = (I_n + 2AA^T)$</strong>.'
  },
  {
    id: 'MA23-B15',
    numberLabel: 'B15',
    year: '23 Batch · Nov 2024',
    unit: 'Matrices · Eigenvalues & Eigenvectors',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Matrices · Dominant Eigenvector (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Suppose $$B = \\begin{pmatrix} 3 & 1 & 1 \\\\ 1 & 3 & 1 \\\\ 1 & 1 & 3 \\end{pmatrix}.$$ Which of the following is an eigenvector corresponding to the greatest eigenvalue of $B$?',
    opts: [
      '$\\begin{pmatrix} 2 \\\\ 2 \\\\ 2 \\end{pmatrix}$',
      '$\\begin{pmatrix} 1 \\\\ 0 \\\\ -1 \\end{pmatrix}$',
      '$\\begin{pmatrix} 3 \\\\ 3 \\\\ 0 \\end{pmatrix}$',
      '$\\begin{pmatrix} 1 \\\\ -2 \\\\ 0 \\end{pmatrix}$',
      '$\\begin{pmatrix} -1 \\\\ 1 \\\\ 0 \\end{pmatrix}$',
      'None of the above.'
    ],
    ans: 0,
    hints: [
      'Notice every row of $B$ sums to $3 + 1 + 1 = 5$, so $(1, 1, 1)^T$ is an eigenvector with eigenvalue $5$.',
      'Write $B = 2I + J$ where $J$ is the all-ones matrix (eigenvalues $3, 0, 0$), so the eigenvalues of $B$ are $5, 2, 2$.',
      'Any non-zero scalar multiple of $(1, 1, 1)^T$, such as $(2, 2, 2)^T$, is an eigenvector for $\\lambda = 5$.'
    ],
    exp:
      'Write $B = 2I_3 + \\mathbf{1}\\mathbf{1}^T$. The rank-1 matrix $\\mathbf{1}\\mathbf{1}^T$ has eigenvalues $3, 0, 0$, so $B$ has eigenvalues $\\lambda_1 = 5$ and $\\lambda_2 = \\lambda_3 = 2$.<br>' +
      'For the greatest eigenvalue $\\lambda = 5$: ' +
      '$$B\\begin{pmatrix} 2 \\\\ 2 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 10 \\\\ 10 \\\\ 10 \\end{pmatrix} = 5\\begin{pmatrix} 2 \\\\ 2 \\\\ 2 \\end{pmatrix}.$$' +
      'Therefore <strong>(A) $\\begin{pmatrix} 2 \\\\ 2 \\\\ 2 \\end{pmatrix}$</strong>.'
  },
  {
    id: 'MA23-B16',
    numberLabel: 'B16',
    year: '23 Batch · Nov 2024',
    unit: 'Riemann Integration · Beta & Gamma Functions',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Beta/Gamma · Convergence & Equivalence (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Which of the following statements are true\n' +
      '(i) $B(m, n)$ converges everywhere.\n' +
      '(ii) $\\displaystyle \\int_0^1 \\sqrt{\\left(\\log\\frac{1}{x}\\right)}\\,dx$; converge.\n' +
      '(iii) $\\displaystyle \\frac{2}{3}\\int_0^{\\infty} e^{-t^{2/3}}\\,dt$ converge.\n' +
      '(iv) $\\displaystyle \\int_0^1 \\sqrt{\\left(\\log\\frac{1}{x}\\right)}\\,dx = \\frac{2}{3}\\int_0^{\\infty} e^{-t^{2/3}}\\,dt$.',
    opts: [
      'All the statements',
      '(i) and (iii) only',
      '(i) and (ii) only',
      '(ii) and (iii) only',
      '(ii), (iii), and (iv) only',
      'None of the above'
    ],
    ans: 4,
    hints: [
      'For (i), $B(m, n) = \\int_0^1 x^{m-1}(1-x)^{n-1}\\,dx$ converges only for $m > 0, n > 0$, not everywhere!',
      'In (ii), substitute $u = \\log(1/x)$ (so $x = e^{-u}$, $dx = -e^{-u}\\,du$) to obtain $\\int_0^\\infty u^{1/2} e^{-u}\\,du = \\Gamma(3/2)$.',
      'In (iii), substitute $u = t^{2/3}$ (so $t = u^{3/2}$, $dt = \\frac{3}{2}u^{1/2}\\,du$) to obtain the exact same $\\Gamma(3/2)$!'
    ],
    exp:
      '• <strong>(i) False:</strong> $B(m, n)$ converges only for $m > 0, n > 0$.<br>' +
      '• <strong>(ii) True:</strong> Put $u = \\log(1/x)$, so $x = e^{-u}$ and $dx = -e^{-u}\\,du$: ' +
      '$$\\int_0^1 \\sqrt{\\log\\frac{1}{x}}\\,dx = \\int_0^{\\infty} u^{1/2} e^{-u}\\,du = \\Gamma\\!\\left(\\frac{3}{2}\\right) = \\frac{\\sqrt{\\pi}}{2} < \\infty.$$' +
      '• <strong>(iii) True:</strong> Put $u = t^{2/3}$, so $t = u^{3/2}$ and $dt = \\frac{3}{2}u^{1/2}\\,du$: ' +
      '$$\\frac{2}{3}\\int_0^{\\infty} e^{-t^{2/3}}\\,dt = \\frac{2}{3}\\int_0^{\\infty} e^{-u} \\cdot \\frac{3}{2} u^{1/2}\\,du = \\int_0^{\\infty} u^{1/2} e^{-u}\\,du = \\Gamma\\!\\left(\\frac{3}{2}\\right) < \\infty.$$' +
      '• <strong>(iv) True:</strong> Both integrals equal $\\Gamma(3/2) = \\frac{\\sqrt{\\pi}}{2}$.<br>' +
      'Therefore <strong>(E) (ii), (iii), and (iv) only</strong>.'
  },
  {
    id: 'MA23-B17',
    numberLabel: 'B17',
    year: '23 Batch · Nov 2024',
    unit: 'Riemann Integration · Gamma Function',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Gamma Function · Equal Integrals (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Which of the followings are equal\n' +
      '(i) $\\displaystyle \\int_0^1 5(\\log x)^4\\,dx$\n' +
      '(ii) $\\displaystyle \\int_0^1 10 e^{-x^2} x^9\\,dx$\n' +
      '(iii) $\\displaystyle \\int_0^{\\infty} e^{-x^{1/5}}\\,dx$\n' +
      '(iv) $\\displaystyle \\Gamma\\!\\left(-\\frac{15}{2}\\right)$',
    opts: [
      '(ii) and (iii) only.',
      '(i), (iii) and (iv) only.',
      '(i), (ii) and (iii) only',
      '(i) and (iii) only.',
      '(i), (ii), (iii), and (iv).',
      'None of the above.'
    ],
    ans: 3,
    hints: [
      'In (i), put $t = -\\log x$ ($x = e^{-t}$): $5\\int_0^\\infty t^4 e^{-t}\\,dt = 5\\Gamma(5) = 5 \\cdot 24 = 120$.',
      'In (iii), put $u = x^{1/5}$ ($x = u^5, dx = 5u^4\\,du$): $\\int_0^\\infty 5u^4 e^{-u}\\,du = 5\\Gamma(5) = 120$.',
      'Watch the upper limit of (ii)! It is $1$, NOT $\\infty$, so (ii) is $5\\int_0^1 u^4 e^{-u}\\,du \\approx 0.439 \\ne 120$. And $\\Gamma(-15/2) \\approx 0.000224 \\ne 120$.'
    ],
    exp:
      '• <strong>(i):</strong> Put $t = -\\log x$, so $x = e^{-t}$ and $dx = -e^{-t}\\,dt$: ' +
      '$$\\int_0^1 5(\\log x)^4\\,dx = 5\\int_0^{\\infty} t^4 e^{-t}\\,dt = 5\\Gamma(5) = 5 \\cdot 4! = 120.$$' +
      '• <strong>(ii):</strong> Put $u = x^2$: $5\\int_0^1 u^4 e^{-u}\\,du \\approx 0.439 \\ne 120$ (the upper limit is $1$, not $\\infty$).<br>' +
      '• <strong>(iii):</strong> Put $u = x^{1/5}$, so $x = u^5$ and $dx = 5u^4\\,du$: ' +
      '$$\\int_0^{\\infty} e^{-x^{1/5}}\\,dx = 5\\int_0^{\\infty} u^4 e^{-u}\\,du = 5\\Gamma(5) = 120.$$' +
      '• <strong>(iv):</strong> $\\Gamma(-15/2) = \\frac{\\Gamma(1/2)}{(-15/2)(-13/2)\\cdots(-1/2)} \\approx 2.24 \\times 10^{-4} \\ne 120$.<br>' +
      'Therefore <strong>(D) (i) and (iii) only</strong>.'
  },
  {
    id: 'MA23-B18',
    numberLabel: 'B18',
    year: '23 Batch · Nov 2024',
    unit: 'Riemann Integration · Darboux Sums',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Riemann Integration · Darboux Sum Properties (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Let $f$ be a Riemann integrable function on $[a, b]$. i.e. for any $\\varepsilon > 0, \\exists P$, a partition on $[a, b]$ s.t $U(f, P) - L(f, P) < \\varepsilon$.\n' +
      'Which of the following is/are true.\n' +
      '(i) For all $k \\in \\mathbb{R}$, $U(kf, P) - L(kf, P) < \\varepsilon$\n' +
      '(ii) for $k > 0$, $\\inf\\{U(kf, P); P \\in \\mathcal{P}\\} = k\\inf\\{U(f, P); P \\in \\mathcal{P}\\}$\n' +
      '(iii) $\\inf\\{U(-f, P); P \\in \\mathcal{P}\\} = -\\inf\\{L(f, P); P \\in \\mathcal{P}\\}$\n' +
      '(iv) $U(|f|, P) - L(|f|, P) < \\varepsilon$\n' +
      '(v) If $P \\subseteq Q$, then $U(f, Q) - L(f, Q) < \\varepsilon$',
    opts: [
      '(ii), (iii), (iv)',
      '(ii), (iii), (v)',
      '(i), (ii), (iii), (iv)',
      '(i), (ii), (iv), (v)',
      '(i), (ii), (iii), (iv), (v)',
      'None of the given'
    ],
    ans: 5,
    hints: [
      'Check (i): $U(kf, P) - L(kf, P) = |k|(U(f, P) - L(f, P))$, which can exceed $\\varepsilon$ when $|k| > 1$!',
      'Check (iii) very carefully: $\\inf\\{U(-f, P)\\} = \\inf\\{-L(f, P)\\} = -\\sup\\{L(f, P)\\}$, NOT $-\\inf\\{L(f, P)\\}$!',
      'Statements (ii), (iv), and (v) are true; check if "(ii), (iv), (v)" appears among (A)–(E).'
    ],
    exp:
      '• <strong>(i) False:</strong> $U(kf, P) - L(kf, P) = |k|(U(f, P) - L(f, P))$, which need not be $< \\varepsilon$ for the same partition $P$ when $|k| > 1$.<br>' +
      '• <strong>(ii) True:</strong> For $k > 0$, $U(kf, P) = kU(f, P)$, so $\\inf_P U(kf, P) = k\\inf_P U(f, P)$.<br>' +
      '• <strong>(iii) False:</strong> Since $U(-f, P) = -L(f, P)$, we have $\\inf_P U(-f, P) = \\inf_P(-L(f, P)) = -\\sup_P L(f, P) \\ne -\\inf_P L(f, P)$.<br>' +
      '• <strong>(iv) True:</strong> On each subinterval, $M_i(|f|) - m_i(|f|) \\le M_i(f) - m_i(f)$, so $U(|f|, P) - L(|f|, P) \\le U(f, P) - L(f, P) < \\varepsilon$.<br>' +
      '• <strong>(v) True:</strong> Refining a partition ($P \\subseteq Q$) satisfies $U(f, Q) \\le U(f, P)$ and $L(f, Q) \\ge L(f, P)$, so $U(f, Q) - L(f, Q) \\le U(f, P) - L(f, P) < \\varepsilon$.<br>' +
      'Thus the true statements are (ii), (iv), and (v), which is not listed in (A)–(E). Therefore <strong>(F) None of the given</strong>.'
  },
  {
    id: 'MA23-B19',
    numberLabel: 'B19',
    year: '23 Batch · Nov 2024',
    unit: 'Matrices · Row Equivalence & Invertibility',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Matrices · Row Equivalence to Identity (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Which of the following matrices is not row equivalent to the identity matrix of order 3?',
    opts: [
      '$\\begin{pmatrix} 1 & 0 & 1 \\\\ 0 & -1 & 0 \\\\ 1 & 0 & -1 \\end{pmatrix}$',
      '$\\begin{pmatrix} 2 & -1 & -5 \\\\ 0 & 1 & -1 \\\\ -1 & 1 & 2 \\end{pmatrix}$',
      '$\\begin{pmatrix} 1 & -1 & 0 \\\\ 0 & 1 & -1 \\\\ 1 & 0 & 1 \\end{pmatrix}$',
      '$\\begin{pmatrix} 0 & 1 & 1 \\\\ 2 & 0 & 1 \\\\ -1 & 1 & 0 \\end{pmatrix}$',
      '$\\begin{pmatrix} 1 & -1 & -2 \\\\ -1 & 1 & 1 \\\\ -2 & 1 & 1 \\end{pmatrix}$',
      'none of the above.'
    ],
    ans: 1,
    hints: [
      'A $3 \\times 3$ matrix is row equivalent to $I_3$ if and only if it is invertible, i.e. $\\det(M) \\ne 0$.',
      'Check the determinants of (A)–(E) to find the singular matrix.',
      'In (B), notice $R_1 + 2R_3 - R_2 = (2 - 2 - 0, -1 + 2 - 1, -5 + 4 + 1) = (0, 0, 0)$!'
    ],
    exp:
      'A square matrix is row equivalent to $I_3$ iff its determinant is non-zero. Computing the determinants:<br>' +
      '• (A) $\\det = 2 \\ne 0$.<br>' +
      '• (B) $\\det = 2(2 + 1) - (-1)(0 - 1) - 5(0 + 1) = 6 - 1 - 5 = \\mathbf{0}$ (indeed $R_1 - R_2 + 2R_3 = 0$).<br>' +
      '• (C) $\\det = 2 \\ne 0$.<br>' +
      '• (D) $\\det = 1 \\ne 0$.<br>' +
      '• (E) $\\det = -1 \\ne 0$.<br>' +
      'Therefore <strong>(B)</strong> is not row equivalent to $I_3$.'
  },
  {
    id: 'MA23-B20',
    numberLabel: 'B20',
    year: '23 Batch · Nov 2024',
    unit: 'Matrices · Cayley–Hamilton Theorem',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Matrices · Cayley–Hamilton Inverse Power (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Suppose $$A = \\begin{pmatrix} 1 & 2 & 0 \\\\ 2 & -1 & 0 \\\\ 0 & 0 & -1 \\end{pmatrix}.$$ Which of the following expressions is true?',
    opts: [
      '$A^{-2} = \\frac{1}{5}(A - I + 5A^{-1})$',
      '$A^{-2} = \\frac{1}{3}(A + I + 3A^{-1})$',
      '$A^{-2} = \\frac{1}{5}(A^2 + A - 5I)$',
      '$A^{-2} = \\frac{1}{5}(A + I - 5A^{-1})$',
      '$A^{-2} = \\frac{1}{3}(A - I - 3A^{-1})$',
      'None of the above expressions.'
    ],
    ans: 3,
    hints: [
      'Find the characteristic polynomial of the block-diagonal matrix $A$: $\\det(\\lambda I - A) = ((\\lambda - 1)(\\lambda + 1) - 4)(\\lambda + 1) = (\\lambda^2 - 5)(\\lambda + 1)$.',
      'By Cayley–Hamilton, $A^3 + A^2 - 5A - 5I = 0$.',
      'Multiply through by $A^{-2}$ and solve for $A^{-2}$.'
    ],
    exp:
      'Since $A$ is block-diagonal, its characteristic polynomial is: ' +
      '$$\\det(\\lambda I - A) = \\begin{vmatrix} \\lambda - 1 & -2 \\\\ -2 & \\lambda + 1 \\end{vmatrix}(\\lambda + 1) = (\\lambda^2 - 5)(\\lambda + 1) = \\lambda^3 + \\lambda^2 - 5\\lambda - 5.$$' +
      'By the Cayley–Hamilton Theorem: ' +
      '$$A^3 + A^2 - 5A - 5I = 0.$$' +
      'Since $\\det(A) = 5 \\ne 0$, $A$ is invertible. Multiplying by $A^{-2}$ gives: ' +
      '$$A + I - 5A^{-1} - 5A^{-2} = 0 \\implies A^{-2} = \\frac{1}{5}(A + I - 5A^{-1}).$$' +
      'Therefore <strong>(D)</strong>.'
  },
  {
    id: 'MA23-B21',
    numberLabel: 'B21',
    year: '23 Batch · Nov 2024',
    unit: 'Riemann Integration · Improper Integrals',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Improper Integrals · Convergence Tests (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Which of the following improper integrals converge\n' +
      '(i) $\\displaystyle \\int_0^{\\infty} \\frac{\\sin x}{x}\\,dx$\n' +
      '(ii) $\\displaystyle \\int_{e^2}^{\\infty} \\frac{dx}{x\\log\\log(x)}$\n' +
      '(iii) $\\displaystyle \\int_0^1 \\frac{\\sin(1/x)}{\\sqrt{x}}\\,dx$',
    opts: [
      'only (i) and (ii)',
      'only (ii) and (iii)',
      'only (iii)',
      'only (i) and (iii)',
      'All the three integrals',
      'None of the above'
    ],
    ans: 3,
    hints: [
      '(i) is the classic Dirichlet integral $\\int_0^\\infty \\frac{\\sin x}{x}\\,dx = \\frac{\\pi}{2}$, which converges.',
      'In (ii), substitute $u = \\log x$ to get $\\int_2^\\infty \\frac{du}{\\log u}$; since $\\frac{1}{\\log u} > \\frac{1}{u}$ for $u \\ge 2$, it diverges!',
      'In (iii), $\\left|\\frac{\\sin(1/x)}{\\sqrt{x}}\\right| \\le \\frac{1}{\\sqrt{x}}$ on $(0, 1]$, and $\\int_0^1 x^{-1/2}\\,dx = 2 < \\infty$, so it converges absolutely.'
    ],
    exp:
      '• <strong>(i) Converges:</strong> The integrand has a removable singularity at $x = 0$ ($\\frac{\\sin x}{x} \\to 1$), and $\\int_1^\\infty \\frac{\\sin x}{x}\\,dx$ converges by Dirichlet’s test (value $\\frac{\\pi}{2}$).<br>' +
      '• <strong>(ii) Diverges:</strong> Put $u = \\log x$ ($du = dx/x$): $\\int_2^\\infty \\frac{du}{\\log u} \\ge \\int_2^\\infty \\frac{du}{u} = \\infty$.<br>' +
      '• <strong>(iii) Converges:</strong> Since $\\left|\\frac{\\sin(1/x)}{\\sqrt{x}}\\right| \\le \\frac{1}{\\sqrt{x}}$ and $\\int_0^1 \\frac{dx}{\\sqrt{x}} = 2 < \\infty$, the integral converges absolutely.<br>' +
      'Therefore <strong>(D) only (i) and (iii)</strong>.'
  },
  {
    id: 'MA23-B22',
    numberLabel: 'B22',
    year: '23 Batch · Nov 2024',
    unit: 'Matrices · Linear Independence',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Matrices · Linearly Independent Vector Sets (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Which of the following sets of vectors is linearly independent?',
    opts: [
      '$\\left\\{\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}, \\begin{pmatrix} -1 \\\\ -3 \\\\ 2 \\end{pmatrix}, \\begin{pmatrix} 2 \\\\ 6 \\\\ -4 \\end{pmatrix}\\right\\}$',
      '$\\left\\{\\begin{pmatrix} -1 \\\\ 2 \\\\ -1 \\end{pmatrix}, \\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}, \\begin{pmatrix} 0 \\\\ 1 \\\\ 0 \\end{pmatrix}\\right\\}$',
      '$\\left\\{\\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix}, \\begin{pmatrix} -1 \\\\ 1 \\\\ -1 \\end{pmatrix}, \\begin{pmatrix} 0 \\\\ 1 \\\\ 1 \\end{pmatrix}\\right\\}$',
      '$\\left\\{\\begin{pmatrix} -1 \\\\ 0 \\\\ 1 \\end{pmatrix}, \\begin{pmatrix} -1 \\\\ 2 \\\\ -1 \\end{pmatrix}, \\begin{pmatrix} 0 \\\\ 1 \\\\ -1 \\end{pmatrix}\\right\\}$',
      '$\\left\\{\\begin{pmatrix} 0 \\\\ 1 \\\\ -2 \\end{pmatrix}, \\begin{pmatrix} 2 \\\\ 0 \\\\ 4 \\end{pmatrix}, \\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}\\right\\}$',
      'None of the above.'
    ],
    ans: 2,
    hints: [
      'Three vectors in $\\mathbb{R}^3$ are linearly independent iff the $3 \\times 3$ determinant formed by them is non-zero.',
      'Spot quick dependencies: in (A), $v_3 = -2v_2$; in (B), $v_1 + v_2 = 2v_3$; in (D), $v_2 - v_1 = 2v_3$; in (E), $v_1 + \\frac{1}{2}v_2 = v_3$.',
      'In (C), expand along the first column: $\\det = 1\\cdot(1 - (-1)) = 2 \\ne 0$.'
    ],
    exp:
      'Checking the $3 \\times 3$ determinant of each set:<br>' +
      '• (A) $v_3 = -2v_2 \\implies \\det = 0$ (dependent).<br>' +
      '• (B) $v_1 + v_2 - 2v_3 = 0 \\implies \\det = 0$ (dependent).<br>' +
      '• (C) $\\begin{vmatrix} 1 & -1 & 0 \\\\ 0 & 1 & 1 \\\\ 0 & -1 & 1 \\end{vmatrix} = 1(1 + 1) = \\mathbf{2 \\ne 0}$ (<strong>linearly independent</strong>).<br>' +
      '• (D) $v_2 - v_1 = 2v_3 \\implies \\det = 0$ (dependent).<br>' +
      '• (E) $2v_1 + v_2 = 2v_3 \\implies \\det = 0$ (dependent).<br>' +
      'Therefore <strong>(C)</strong>.'
  },
  {
    id: 'MA23-B23',
    numberLabel: 'B23',
    year: '23 Batch · Nov 2024',
    unit: 'ODEs · First-Order Linear & Bernoulli',
    section: 'Section B · Multiple Choice',
    layoutTag: 'ODEs · Substitution to Linear First-Order ODE (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Solve $$\\frac{dy}{dx} + x\\sin(2y) = x^3\\cos^2 y.$$',
    opts: [
      '$\\displaystyle y = \\frac{e^{-x^2}}{2}(xe^x - e^x) + c$, $c$ is an arbitrary constant.',
      '$\\displaystyle e^{x^2}\\cdot\\tan y = \\frac{1}{2}e^{x^2}(x^2 + 1) + c$, $c$ is an arbitrary constant.',
      '$\\displaystyle \\tan y = \\frac{1}{2}(x^2 - 1) + c e^{-x^2}$, $c$ is an arbitrary constant.',
      '$\\displaystyle y = \\frac{e^{-x^2}}{2}(xe^x + e^x) + c$, $c$ is an arbitrary constant.',
      '$\\displaystyle e^{-x^2}\\cdot\\tan y = \\frac{1}{2}e^{x^2}(-x^2 + 1) + c$, $c$ is an arbitrary constant.',
      'None of the above.'
    ],
    ans: 2,
    hints: [
      'Divide both sides by $\\cos^2 y$ (using $\\sin 2y = 2\\sin y\\cos y$) to get $\\sec^2 y\\frac{dy}{dx} + 2x\\tan y = x^3$.',
      'Substitute $u = \\tan y$ ($du/dx = \\sec^2 y\\,dy/dx$) to get the linear ODE $\\frac{du}{dx} + 2xu = x^3$.',
      'Use integrating factor $e^{x^2}$ and integrate $\\int x^3 e^{x^2}\\,dx$ via $t = x^2$.'
    ],
    exp:
      'Dividing by $\\cos^2 y$ and using $\\sin(2y) = 2\\sin y\\cos y$: ' +
      '$$\\sec^2 y\\frac{dy}{dx} + 2x\\tan y = x^3.$$' +
      'Let $u = \\tan y$, so $\\frac{du}{dx} + 2xu = x^3$. The integrating factor is $\\mu(x) = e^{\\int 2x\\,dx} = e^{x^2}$: ' +
      '$$\\frac{d}{dx}\\left(u e^{x^2}\\right) = x^3 e^{x^2}.$$' +
      'With $t = x^2$ ($dt = 2x\\,dx$): ' +
      '$$u e^{x^2} = \\frac{1}{2}\\int t e^t\\,dt = \\frac{1}{2}(t - 1)e^t + c = \\frac{1}{2}(x^2 - 1)e^{x^2} + c.$$' +
      'Dividing by $e^{x^2}$: ' +
      '$$\\tan y = \\frac{1}{2}(x^2 - 1) + c e^{-x^2}.$$' +
      'Therefore <strong>(C)</strong>.'
  },
  {
    id: 'MA23-B24',
    numberLabel: 'B24',
    year: '23 Batch · Nov 2024',
    unit: 'ODEs · Cauchy–Euler & Variation of Parameters',
    section: 'Section B · Multiple Choice',
    layoutTag: 'ODEs · Cauchy–Euler + Variation of Parameters (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Let\n' +
      '$$x^2 y\'\' - 3xy\' + 3y = 2x^4 \\sin(x),$$\n' +
      'If it is given $x^3$ as the solution associated with the homogeneous differential equation.\n' +
      'a) Find the other linearly independent solution associated with a homogeneous differential equation\n' +
      'b) Find the Wronskian\n' +
      'c) Find the general solution\n' +
      'Answers to the above questions respectively',
    opts: [
      '$\\frac{1}{x},\\; -4x,\\; \\frac{c_1}{x} + c_2 x^3 + \\frac{3x^2}{2}$',
      '$x,\\; -2x^3,\\; c_1 x + c_2 x^3 + 2x^2\\sin x + 2x\\cos x$',
      '$\\frac{1}{x^2},\\; -5,\\; c_1 x + \\frac{c_2}{x} + x^2$',
      '$x,\\; -2x^3,\\; c_1 x + c_2\\ln|x| + 1 - \\ln|x|$',
      '$\\frac{1}{x},\\; -4x,\\; c_1 x + c_2 x^3 + 2x^2\\sin x + 2x\\cos x$',
      'None of Given'
    ],
    ans: 5,
    hints: [
      'For the homogeneous Cauchy–Euler equation $x^2y\'\' - 3xy\' + 3y = 0$, the indicial equation is $r(r-1) - 3r + 3 = (r-1)(r-3) = 0$, giving $y_1 = x^3, y_2 = x$.',
      'The Wronskian is $W(x^3, x) = x^3(1) - 3x^2(x) = -2x^3$.',
      'Check the sign of $y_p$ in (B) by substituting $y_p = 2x^2\\sin x + 2x\\cos x$ directly into the LHS $x^2y\'\' - 3xy\' + 3y$!'
    ],
    exp:
      '• <strong>(a) Homogeneous solutions:</strong> Try $y = x^r$: $r(r - 1) - 3r + 3 = r^2 - 4r + 3 = (r - 1)(r - 3) = 0$. Given $y_1 = x^3$, the other linearly independent solution is $y_2 = x$.<br>' +
      '• <strong>(b) Wronskian:</strong> $W(x^3, x) = x^3(1) - 3x^2(x) = -2x^3$.<br>' +
      '• <strong>(c) Particular solution (Variation of Parameters):</strong> Rewrite in standard form $y\'\' - \\frac{3}{x}y\' + \\frac{3}{x^2}y = 2x^2\\sin x$. Using $y_1 = x^3, y_2 = x, W = -2x^3$: ' +
      '$$u_1\' = -\\frac{x \\cdot 2x^2\\sin x}{-2x^3} = \\sin x \\implies u_1 = -\\cos x,$$ ' +
      '$$u_2\' = \\frac{x^3 \\cdot 2x^2\\sin x}{-2x^3} = -x^2\\sin x \\implies u_2 = x^2\\cos x - 2x\\sin x - 2\\cos x.$$' +
      'Hence: ' +
      '$$y_p = u_1 x^3 + u_2 x = -x^3\\cos x + x^3\\cos x - 2x^2\\sin x - 2x\\cos x = -2x^2\\sin x - 2x\\cos x.$$' +
      'Checking (B)’s $+2x^2\\sin x + 2x\\cos x$ gives LHS $= -2x^4\\sin x \\ne +2x^4\\sin x$ (opposite sign).<br>' +
      'Therefore the exact general solution is $c_1 x + c_2 x^3 - 2x^2\\sin x - 2x\\cos x$, so <strong>(F) None of Given</strong>.'
  },
  {
    id: 'MA23-B25',
    numberLabel: 'B25',
    year: '23 Batch · Nov 2024',
    unit: 'Riemann Integration · Beta & Gamma Functions',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Beta Function · Convergence & Exact Value (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Find the value of $m, n$ such that\n' +
      '$$\\int_0^{\\pi/2} \\sin^{2m-1} x \\cos^{2n-1} x\\,dx$$\n' +
      'is convergent. Also find the value of the integral for $m = 6, n = 7$.',
    opts: [
      '$m > 0, n > 0$, the value of the integral is $\\displaystyle \\frac{1}{1110}$',
      '$m < 0, n < 0$, the value of the integral is $\\displaystyle \\frac{9}{4995}$',
      '$m \\ne n$, the value of the integral is $\\displaystyle \\frac{9}{4995}$',
      'None of the given',
      '$m > 0, n > 0$, the value of the integral is $\\displaystyle \\frac{9}{4995}$',
      '$m < 0, n < 0$, the value of the integral is $\\displaystyle \\frac{1}{1110}$'
    ],
    ans: 3,
    hints: [
      'Recognize $\\int_0^{\\pi/2} \\sin^{2m-1} x \\cos^{2n-1} x\\,dx = \\frac{1}{2} B(m, n)$, which converges iff $m > 0$ and $n > 0$.',
      'For $m = 6, n = 7$, compute $\\frac{1}{2} B(6, 7) = \\frac{\\Gamma(6)\\Gamma(7)}{2\\Gamma(13)} = \\frac{5!\\,6!}{2 \\cdot 12!}$.',
      'Simplify $\\frac{120 \\cdot 720}{2 \\cdot 479001600} = \\frac{1}{11088}$, which matches neither $\\frac{1}{1110}$ nor $\\frac{9}{4995}$.'
    ],
    exp:
      'The integral equals $\\frac{1}{2}B(m, n)$, which converges if and only if $m > 0$ and $n > 0$.<br>' +
      'For $m = 6, n = 7$: ' +
      '$$\\frac{1}{2} B(6, 7) = \\frac{\\Gamma(6)\\Gamma(7)}{2\\Gamma(13)} = \\frac{5!\\,6!}{2 \\cdot 12!} = \\frac{120}{2 \\cdot 12 \\cdot 11 \\cdot 10 \\cdot 9 \\cdot 8 \\cdot 7} = \\frac{1}{2 \\cdot 11 \\cdot 9 \\cdot 8 \\cdot 7} = \\mathbf{\\frac{1}{11088}}.$$' +
      'Since $\\frac{1}{11088}$ does not match $\\frac{1}{1110}$ or $\\frac{9}{4995} = \\frac{1}{555}$, the correct choice is <strong>(D) None of the given</strong>.'
  },
  {
    id: 'MA23-B26',
    numberLabel: 'B26',
    year: '23 Batch · Nov 2024',
    unit: 'Matrices · Systems of Linear Equations',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Matrices · Parameterized Linear System (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Consider the system of linear equations given in matrix form by\n' +
      '$$\\begin{pmatrix} 1 & -2a & 1 \\\\ 1 & -2 & a \\\\ a & -2 & 1 \\end{pmatrix}\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} = \\begin{pmatrix} -2 \\\\ 1 \\\\ 1 \\end{pmatrix}.$$\n' +
      'Consider the following statements.\n' +
      '(i) The system is inconsistent for exactly one value of $a$.\n' +
      '(ii) The system is inconsistent for exactly two values of $a$.\n' +
      '(iii) The system has infinitely many solutions for exactly one value of $a$.\n' +
      '(iv) The system has a unique solution for infinitely many values of $a$.\n' +
      'Which of the above statements is/are true?',
    opts: [
      '(i) and (iii) only.',
      '(i) and (iv) only.',
      '(ii) and (iii) only.',
      '(iii) and (iv) only.',
      '(i), (iii), and (iv) only.',
      '(ii), (iii), and (iv) only.'
    ],
    ans: 4,
    hints: [
      'Compute the determinant of the coefficient matrix: $\\det(A) = -2a^3 + 6a - 4 = -2(a - 1)^2(a + 2)$.',
      'For all $a \\notin \\{1, -2\\}$ (infinitely many values), $\\det(A) \\ne 0$, giving a unique solution.',
      'Test $a = 1$ (rows become $x - 2y + z = -2$ and $x - 2y + z = 1$, inconsistent!) and $a = -2$ (check rank of augmented matrix: consistent with infinitely many solutions!).'
    ],
    exp:
      'The determinant of the coefficient matrix is: ' +
      '$$\\det(A) = 1(-2 + 2a) + 2a(1 - a^2) + 1(-2 + 2a) = -2a^3 + 6a - 4 = -2(a - 1)^2(a + 2).$$' +
      '• For all $a \\ne 1, -2$ (infinitely many values), $\\det(A) \\ne 0$, so the system has a <strong>unique solution</strong> $\\implies$ <strong>(iv) is True</strong>.<br>' +
      '• For $a = 1$: Row 1 gives $x - 2y + z = -2$, while Row 2 gives $x - 2y + z = 1$ — <strong>inconsistent</strong>.<br>' +
      '• For $a = -2$: the augmented matrix $\\begin{pmatrix} 1 & 4 & 1 & -2 \\\\ 1 & -2 & -2 & 1 \\\\ -2 & -2 & 1 & 1 \\end{pmatrix}$ reduces via $R_2 - R_1$ and $R_3 + 2R_1$ to two identical rows $(0, -6, -3 \\mid 3)$ and $(0, 6, 3 \\mid -3)$ — <strong>consistent with infinitely many solutions</strong>.<br>' +
      'Hence (i), (iii), and (iv) are true. Therefore <strong>(E) (i), (iii), and (iv) only</strong>.'
  },
  {
    id: 'MA23-B27',
    numberLabel: 'B27',
    year: '23 Batch · Nov 2024',
    unit: 'Riemann Integration · Beta & Gamma Functions',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Beta Function · Integral Equivalence Check (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Which of the following are equal\n' +
      '(i) $\\displaystyle \\int_0^{\\infty} \\frac{2^m x^{m-1}}{(2 + x)^{n+m}}\\,dx$\n' +
      '(ii) $\\displaystyle \\int_0^{\\infty} \\frac{2^m x^{m-1}(1 - x)^{n-1}}{(1 + x)^{n+m}}\\,dx$\n' +
      '(iii) $\\displaystyle \\int_0^{\\infty} \\frac{x^{m-1}(1 - x)^{n-1}}{(1 + x)^{m+n}}\\,dx$\n' +
      '(iv) $\\displaystyle \\int_0^1 \\frac{2^n 7^m x^{m-1}(1 - x)^{n-1}}{(2 + 5x)^{m+n}}\\,dx$',
    opts: [
      '(i) and (ii) only.',
      '(i), (iii) and (iv) only.',
      '(i), (ii) and (iii) only',
      '(ii) and (iii) only.',
      '(i), (ii), (iii), and (iv).',
      'None of the above.'
    ],
    ans: 5,
    hints: [
      'In (i), put $x = 2u$: you get $2^{m-n} B(m, n)$ (NOT $B(m, n)$ unless $m = n$ — the numerator has $2^m$ instead of $2^n$).',
      'In (ii) and (iii), the upper limit is printed as $\\infty$ instead of $1$ (and $(1-x)^{n-1}$ is not even real for non-integer $n$ when $x > 1$).',
      'In (iv), put $t = \\frac{7x}{2+5x}$ to get $B(m, n)$. Thus no subset in (A)–(E) consists of equal integrals!'
    ],
    exp:
      '• <strong>(i):</strong> Substituting $x = 2u$ gives $\\frac{2^m \\cdot 2^{m-1} \\cdot 2}{2^{m+n}} B(m, n) = 2^{m-n} B(m, n)$, which depends on $2^{m-n}$ and does not equal $B(m, n)$ in general.<br>' +
      '• <strong>(ii) & (iii):</strong> Both have upper limit $\\infty$ (with $(1 - x)^{n-1}$ in the numerator), so they are not standard $B(m, n)$ forms on $[0, 1]$ and (ii) is $2^m$ times (iii) whenever both converge.<br>' +
      '• <strong>(iv):</strong> Substituting $t = \\frac{7x}{2 + 5x}$ gives $1 - t = \\frac{2(1 - x)}{2 + 5x}$, $dt = \\frac{14}{(2 + 5x)^2}\\,dx$, yielding $\\int_0^1 t^{m-1}(1 - t)^{n-1}\\,dt = B(m, n)$.<br>' +
      'None of the combinations in (A)–(E) are equal in general. Therefore <strong>(F) None of the above</strong>.'
  },
  {
    id: 'MA23-B28',
    numberLabel: 'B28',
    year: '23 Batch · Nov 2024',
    unit: 'Complex Numbers · Conjugate Algebra',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Complex Numbers · Expression in z and z-bar (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Suppose $z = x + iy \\in \\mathbb{C} - \\{0\\}$ where $x, y \\in \\mathbb{R}$ and\n' +
      '$$f(z) = \\frac{2x}{x^2 + y^2} - \\frac{4xy}{x^2 + y^2}i.$$\n' +
      'Then $f(z)$ can be written as',
    opts: [
      '$\\displaystyle \\frac{1 + z}{\\bar{z}} + \\frac{1 - \\bar{z}}{z}$.',
      '$\\displaystyle \\frac{1 - z}{\\bar{z}} + \\frac{1 + \\bar{z}}{z}$.',
      '$\\displaystyle \\frac{1 + \\bar{z}}{\\bar{z}} - \\frac{1 + z}{z}$.',
      '$\\displaystyle -\\frac{1 + \\bar{z}}{\\bar{z}} + \\frac{1 + z}{z}$.',
      '$\\displaystyle \\frac{1 - 2\\bar{z}}{z} + \\frac{1 - 2z}{\\bar{z}}$.',
      'none of the above expressions.'
    ],
    ans: 1,
    hints: [
      'Notice $\\frac{2x}{x^2+y^2} = \\frac{z + \\bar{z}}{z\\bar{z}} = \\frac{1}{\\bar{z}} + \\frac{1}{z}$.',
      'Notice $-\\frac{4xy}{x^2+y^2}i = \\frac{\\bar{z}^2 - z^2}{z\\bar{z}} = \\frac{\\bar{z}}{z} - \\frac{z}{\\bar{z}}$ (check: $\\bar{z}^2 - z^2 = (x^2 - y^2 - 2ixy) - (x^2 - y^2 + 2ixy) = -4ixy$).',
      'Combine $\\left(\\frac{1}{\\bar{z}} - \\frac{z}{\\bar{z}}\\right) + \\left(\\frac{1}{z} + \\frac{\\bar{z}}{z}\\right)$!'
    ],
    exp:
      'Using $x^2 + y^2 = z\\bar{z}$, $2x = z + \\bar{z}$, and $-4ixy = \\bar{z}^2 - z^2$: ' +
      '$$f(z) = \\frac{z + \\bar{z}}{z\\bar{z}} + \\frac{\\bar{z}^2 - z^2}{z\\bar{z}} = \\left(\\frac{1}{\\bar{z}} + \\frac{1}{z}\\right) + \\left(\\frac{\\bar{z}}{z} - \\frac{z}{\\bar{z}}\\right) = \\frac{1 - z}{\\bar{z}} + \\frac{1 + \\bar{z}}{z}.$$' +
      'Therefore <strong>(B) $\\frac{1 - z}{\\bar{z}} + \\frac{1 + \\bar{z}}{z}$</strong>.'
  },
  {
    id: 'MA23-B29',
    numberLabel: 'B29',
    year: '23 Batch · Nov 2024',
    unit: 'Complex Numbers · Cauchy–Riemann & Analyticity',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Complex Analysis · Differentiability vs Analyticity (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Suppose\n' +
      '$$f(z) = (x + 1)^3 - 3(x + 1)y^2 - 3x + i\\left(y^3 + 3y - 3(x + 1)^2 y\\right)$$\n' +
      'for each $z = x + iy \\in \\mathbb{C}$ where $x, y \\in \\mathbb{R}$. Consider the following statements.\n' +
      '(i) $f(z)$ is nowhere differentiable.\n' +
      '(ii) $f(z)$ is nowhere analytic.\n' +
      '(iii) For each $z \\in \\mathbb{C}$, $f(z)$ does not satisfy both Cauchy Riemann equations.\n' +
      'Which of the above statements is/are true?',
    opts: [
      '(i) only.',
      '(ii) only.',
      '(iii) only.',
      '(i) and (ii) only.',
      'All.',
      'None.'
    ],
    ans: 1,
    hints: [
      'Compute $u_x, u_y, v_x, v_y$: notice $v_y = -u_x$ and $v_x = u_y$!',
      'So the Cauchy–Riemann equations $u_x = v_y$ and $u_y = -v_x$ hold iff $u_x = 0$ and $u_y = 0$, i.e. $(x+1)^2 - y^2 = 1$ and $(x+1)y = 0$.',
      'That has two isolated solutions: $(x, y) = (0, 0)$ and $(-2, 0)$. Since $u, v$ are $C^1$, $f$ is differentiable at those two points, but nowhere analytic!'
    ],
    exp:
      'Let $u(x, y) = (x+1)^3 - 3(x+1)y^2 - 3x$ and $v(x, y) = y^3 + 3y - 3(x+1)^2 y$. Computing partial derivatives: ' +
      '$$u_x = 3(x+1)^2 - 3y^2 - 3, \\qquad v_y = 3y^2 + 3 - 3(x+1)^2 = -u_x,$$' +
      '$$u_y = -6(x+1)y, \\qquad v_x = -6(x+1)y = u_y.$$' +
      'Thus the Cauchy–Riemann equations ($u_x = v_y$ and $u_y = -v_x$) hold iff $u_x = 0$ and $u_y = 0$: ' +
      '$$(x + 1)^2 - y^2 = 1 \\quad \\text{and} \\quad (x + 1)y = 0 \\implies (x, y) = (0, 0) \\text{ or } (-2, 0).$$' +
      'Since $u, v$ are polynomials (hence $C^1$), $f$ is differentiable at $z = 0$ and $z = -2$ (so (i) and (iii) are <strong>False</strong>). However, since $f$ is only differentiable at two isolated points and never on any open disk, $f$ is <strong>nowhere analytic</strong> ((ii) is <strong>True</strong>).<br>' +
      'Therefore <strong>(B) (ii) only</strong>.'
  },
  {
    id: 'MA23-B30',
    numberLabel: 'B30',
    year: '23 Batch · Nov 2024',
    unit: 'ODEs · Wronskian & Abel’s Identity',
    section: 'Section B · Multiple Choice',
    layoutTag: 'ODEs · Wronskian of Non-Homogeneous Solutions (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Let $y = f_1(x)$ and $y = f_2(x)$ be solutions of\n' +
      '$$y\'\' + 2x^2 y\' - 4xy = 2e^{x^2}\\sin(x),$$\n' +
      'such that $f_1(1) = 1, f_2(1) = -1$ and $f_1\'(0) = 1, f_2\'(0) = 2$. The value of Wronskian $W(f_1, f_2)$ at $x = 0$ is',
    opts: [
      '$3$',
      '$0$',
      '$e$',
      '$e^2$',
      '$-1$',
      'None of the above'
    ],
    ans: 5,
    hints: [
      'Check whether the ODE is homogeneous: the RHS is $2e^{x^2}\\sin(x) \\ne 0$, so Abel’s identity does not apply to $W(f_1, f_2)$.',
      'Also notice the boundary values are given at two different points: $f_1(1), f_2(1)$ at $x = 1$ and $f_1\'(0), f_2\'(0)$ at $x = 0$.',
      'Without $f_1(0)$ and $f_2(0)$, $W(f_1, f_2)(0) = 2f_1(0) - f_2(0)$ is not determined to be any of $3, 0, e, e^2, -1$.'
    ],
    exp:
      'By definition, $W(f_1, f_2)(0) = f_1(0)f_2\'(0) - f_2(0)f_1\'(0) = 2f_1(0) - f_2(0)$.<br>' +
      'However, the given ODE is <strong>non-homogeneous</strong> ($2e^{x^2}\\sin x \\ne 0$), so Abel’s formula for the Wronskian of homogeneous solutions does not apply, and $f_1(0), f_2(0)$ are not given (only $f_1(1) = 1, f_2(1) = -1$). Hence $W(f_1, f_2)(0)$ cannot be evaluated to any of (A)–(E).<br>' +
      'Therefore <strong>(F) None of the above</strong>.'
  },
  {
    id: 'MA23-B31',
    numberLabel: 'B31',
    year: '23 Batch · Nov 2024',
    unit: 'Complex Numbers · Complex Limits',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Complex Analysis · Rational Complex Limit (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Find\n' +
      '$$\\lim_{z\\to 1} \\frac{2z^3 + 5z^2 - 4z - 3}{z^2 - 1}.$$\n' +
      'The correct answer is',
    opts: [
      '$0$.',
      '$2$.',
      '$3$.',
      '$6$.',
      '$12$.',
      'none of the above.'
    ],
    ans: 3,
    hints: [
      'Check $z = 1$: numerator is $2 + 5 - 4 - 3 = 0$ and denominator is $1 - 1 = 0$ ($0/0$ indeterminate form).',
      'Factor out $(z - 1)$ or apply L’Hôpital’s rule: $\\lim_{z\\to 1} \\frac{6z^2 + 10z - 4}{2z}$.',
      'Evaluate $\\frac{6 + 10 - 4}{2} = \\frac{12}{2} = 6$.'
    ],
    exp:
      'Since both numerator and denominator vanish at $z = 1$, factor $(z - 1)$: ' +
      '$$\\frac{2z^3 + 5z^2 - 4z - 3}{z^2 - 1} = \\frac{(z - 1)(2z^2 + 7z + 3)}{(z - 1)(z + 1)} = \\frac{2z^2 + 7z + 3}{z + 1}.$$' +
      'Taking $z \\to 1$: ' +
      '$$\\lim_{z\\to 1} \\frac{2z^2 + 7z + 3}{z + 1} = \\frac{2 + 7 + 3}{1 + 1} = \\frac{12}{2} = \\mathbf{6}.$$' +
      'Therefore <strong>(D) $6$</strong>.'
  },
  {
    id: 'MA23-B32',
    numberLabel: 'B32',
    year: '23 Batch · Nov 2024',
    unit: 'Complex Numbers · Harmonic Conjugates',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Complex Analysis · Harmonic Conjugate via CR Equations (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'If $f(z) = u(x, y) + iv(x, y)$ is the Cartesian form of an entire function $f(z)$ and\n' +
      '$$v(x, y) = 3x^2 y - y^3$$\n' +
      'then which of the following can be $u(x, y)$?',
    opts: [
      '$x^3 - 3xy^2 + c$ where $c$ is an arbitrary constant.',
      '$x^3 + 3xy^2 + c$ where $c$ is an arbitrary constant.',
      '$-x^3 + 3xy^2 + c$ where $c$ is an arbitrary constant.',
      '$-x^3 - 3xy^2 + c$ where $c$ is an arbitrary constant.',
      '$y^3 - x^3 + c$ where $c$ is an arbitrary constant.',
      'None of the above.'
    ],
    ans: 0,
    hints: [
      'Use the Cauchy–Riemann equations: $u_x = v_y$ and $u_y = -v_x$.',
      'Integrate $u_x = 3x^2 - 3y^2$ with respect to $x$ to get $u(x, y) = x^3 - 3xy^2 + g(y)$.',
      'Verify $u_y = -6xy + g\'(y) = -v_x = -6xy \\implies g\'(y) = 0 \\implies g(y) = c$ (indeed $f(z) = z^3 + c$).'
    ],
    exp:
      'By the Cauchy–Riemann equations: ' +
      '$$u_x = v_y = 3x^2 - 3y^2 \\implies u(x, y) = x^3 - 3xy^2 + g(y).$$' +
      'Differentiating with respect to $y$ and equating to $-v_x$: ' +
      '$$u_y = -6xy + g\'(y) = -v_x = -6xy \\implies g\'(y) = 0 \\implies g(y) = c.$$' +
      'Thus $u(x, y) = x^3 - 3xy^2 + c$ (corresponding to $f(z) = z^3 + c$). Therefore <strong>(A)</strong>.'
  },
  {
    id: 'MA23-B33',
    numberLabel: 'B33',
    year: '23 Batch · Nov 2024',
    unit: 'Riemann Integration · Improper Integrals',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Improper Integrals · Convergence & Evaluation (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Which of the following statements true\n' +
      '(i) $\\displaystyle \\int_0^1 \\frac{1}{x^2(1 + x)^2}\\,dx$; is convergent as $\\displaystyle \\int_0^1 \\frac{1}{x^2}\\,dx$ is convergent by Limit Comparison Test.\n' +
      '(ii) $\\displaystyle \\int_0^{\\pi/2} \\sin(x)\\log\\sin(x)\\,dx$; is convergent with value $\\log(2/e)$.\n' +
      '(iii) $\\displaystyle \\int_0^{\\pi/2} \\frac{\\sin(x)}{x^p}\\,dx$, convergent if $p < 2$, divergent if $p \\ge 2$.',
    opts: [
      'All the statements',
      '(i) and (iii) only',
      '(i) and (ii) only',
      '(ii) and (iii) only',
      '(ii), (iii), and (iv) only',
      'None of the given'
    ],
    ans: 3,
    hints: [
      'For (i), $\\int_0^1 \\frac{1}{x^2}\\,dx$ DIVERGES ($p = 2 \\ge 1$), so (i) is false!',
      'For (ii), integrate by parts with $u = \\log(\\sin x)$ and $dv = \\sin x\\,dx$ (or use $t = \\cos x$) to get $\\log 2 - 1 = \\log(2/e)$.',
      'For (iii), near $x = 0$, $\\frac{\\sin x}{x^p} \\sim \\frac{1}{x^{p-1}}$, which converges iff $p - 1 < 1 \\iff p < 2$.'
    ],
    exp:
      '• <strong>(i) False:</strong> $\\int_0^1 \\frac{1}{x^2}\\,dx$ diverges ($p$-integral at $0$ with $p = 2 \\ge 1$), so by Limit Comparison $\\int_0^1 \\frac{1}{x^2(1+x)^2}\\,dx$ also diverges.<br>' +
      '• <strong>(ii) True:</strong> Integrating by parts with $u = \\log(\\sin x)$ and $v = -\\cos x$: ' +
      '$$\\int_0^{\\pi/2} \\sin x\\log(\\sin x)\\,dx = \\big[-\\cos x\\log(\\sin x)\\big]_0^{\\pi/2} + \\int_0^{\\pi/2} \\frac{\\cos^2 x}{\\sin x}\\,dx = \\log 2 - 1 = \\log\\!\\left(\\frac{2}{e}\\right).$$' +
      '• <strong>(iii) True:</strong> As $x \\to 0^+$, $\\frac{\\sin x}{x^p} \\sim \\frac{1}{x^{p-1}}$, which converges iff $p - 1 < 1 \\iff p < 2$ and diverges iff $p \\ge 2$.<br>' +
      'Therefore <strong>(D) (ii) and (iii) only</strong>.'
  },
  {
    id: 'MA23-B34',
    numberLabel: 'B34',
    year: '23 Batch · Nov 2024',
    unit: 'ODEs · Method of Undetermined Coefficients',
    section: 'Section B · Multiple Choice',
    layoutTag: 'ODEs · Undetermined Coefficients Trial Form (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Consider the differential equation\n' +
      '$$y\'\' - 9y = x + e^{3x} - \\sin(2x)$$\n' +
      'The particular solution $y_p$ constructed in undetermined coefficients will be of what form?',
    opts: [
      '$y_p = Ax + Be^{3x} + C\\sin(2x)$ where $A, B, C$ are real numbers.',
      '$y_p = (Ax + B) + Ce^{3x} + D\\sin(2x) + E\\cos(2x)$ where $A, B, C, D$ and $E$ are real numbers',
      '$y_p = (Ax + B) + Cxe^{3x} + D\\sin(2x) + E\\cos(2x)$ where $A, B, C, D$ and $E$ are real numbers.',
      '$y_p = (Ax + B) + Cxe^{3x} + D\\sin(2x)$ where $A, B, C$ and $D$ are real numbers',
      '$y_p = Ax + Bxe^{3x} + C\\sin(2x) + D\\cos(2x)$ where $A, B, C$ and $D$ are real numbers.',
      'None of the above.'
    ],
    ans: 2,
    hints: [
      'Solve the characteristic equation $r^2 - 9 = 0 \\implies r = \\pm 3$, so $y_h = c_1 e^{3x} + c_2 e^{-3x}$.',
      'Because $e^{3x}$ is already a solution of the homogeneous ODE, multiply its trial term by $x$: $Cxe^{3x}$.',
      'Include the full polynomial $Ax + B$ for $x$, and both $D\\sin(2x) + E\\cos(2x)$ for $-\\sin(2x)$.'
    ],
    exp:
      'The homogeneous equation $y\'\' - 9y = 0$ has characteristic roots $r = \\pm 3$, so $y_h = c_1 e^{3x} + c_2 e^{-3x}$.<br>' +
      'Constructing $y_p$ for each forcing term:<br>' +
      '• $x \\longrightarrow Ax + B$<br>' +
      '• $e^{3x} \\longrightarrow Cxe^{3x}$ (multiplied by $x$ since $r = 3$ is a simple root of the characteristic equation)<br>' +
      '• $-\\sin(2x) \\longrightarrow D\\sin(2x) + E\\cos(2x)$<br>' +
      'Combining gives $y_p = (Ax + B) + Cxe^{3x} + D\\sin(2x) + E\\cos(2x)$. Therefore <strong>(C)</strong>.'
  },
  {
    id: 'MA23-B35',
    numberLabel: 'B35',
    year: '23 Batch · Nov 2024',
    unit: 'Complex Numbers · Complex Limits',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Complex Analysis · Existence of Limits at Zero (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Which of the following limits exists (as a complex number)?',
    opts: [
      '$\\displaystyle \\lim_{z\\to 0} \\frac{z^2}{|z|^2}$',
      '$\\displaystyle \\lim_{z\\to 0} \\frac{\\operatorname{Im}(z)}{\\operatorname{Re}(z)}$',
      '$\\displaystyle \\lim_{z\\to 0} \\frac{\\bar{z}}{z^2}$',
      '$\\displaystyle \\lim_{z\\to 0} \\frac{|z|^2}{\\bar{z}}$',
      '$\\displaystyle \\lim_{z\\to 0} \\frac{(z - 1)^2}{z^3}$',
      '$\\displaystyle \\lim_{z\\to 0} \\frac{\\sqrt{z}}{\\bar{z}}$'
    ],
    ans: 3,
    hints: [
      'Write $z = re^{i\\theta}$ and check whether the limit depends on $\\theta$ or blows up as $r \\to 0^+$.',
      'Recall $|z|^2 = z\\bar{z}$!',
      'In (D), $\\frac{|z|^2}{\\bar{z}} = \\frac{z\\bar{z}}{\\bar{z}} = z \\to 0$ as $z \\to 0$.'
    ],
    exp:
      '• (A) $\\frac{z^2}{|z|^2} = e^{2i\\theta}$ depends on $\\theta$ — does not exist.<br>' +
      '• (B) $\\frac{\\operatorname{Im}(z)}{\\operatorname{Re}(z)} = \\tan\\theta$ depends on $\\theta$ — does not exist.<br>' +
      '• (C) $\\left|\\frac{\\bar{z}}{z^2}\\right| = \\frac{1}{|z|} \\to \\infty$ — does not exist.<br>' +
      '• <strong>(D)</strong> For $z \\ne 0$, $\\frac{|z|^2}{\\bar{z}} = \\frac{z\\bar{z}}{\\bar{z}} = z \\to \\mathbf{0}$ as $z \\to 0$ — <strong>exists</strong>!<br>' +
      '• (E) $\\left|\\frac{(z-1)^2}{z^3}\\right| \\to \\infty$ — does not exist.<br>' +
      '• (F) $\\left|\\frac{\\sqrt{z}}{\\bar{z}}\\right| = \\frac{1}{\\sqrt{|z|}} \\to \\infty$ — does not exist.<br>' +
      'Therefore <strong>(D)</strong>.'
  },
  {
    id: 'MA23-B36',
    numberLabel: 'B36',
    year: '23 Batch · Nov 2024',
    unit: 'Riemann Integration · Improper Integrals',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Improper Integrals · Reciprocal Substitution Symmetry (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Find $\\displaystyle \\int_0^{\\infty} \\frac{x\\log x}{(1 + x^2)^2}\\,dx$ if it converges',
    opts: [
      '$1$',
      '$-1$',
      '$0$',
      '$e$',
      'None of the Given',
      'Integral is Divergent'
    ],
    ans: 2,
    hints: [
      'First check convergence: near $0$, $x\\log x \\to 0$; as $x \\to \\infty$, $\\frac{x\\log x}{(1+x^2)^2} \\sim \\frac{\\log x}{x^3}$, which is integrable.',
      'Substitute $x = 1/u$ ($dx = -du/u^2$) into $I = \\int_0^\\infty \\frac{x\\log x}{(1+x^2)^2}\\,dx$.',
      'You obtain $I = -I$, so $I = 0$!'
    ],
    exp:
      'Near $x = 0^+$, $x\\log x \\to 0$; as $x \\to \\infty$, $\\frac{x\\log x}{(1+x^2)^2} = O\\!\\left(\\frac{\\log x}{x^3}\\right)$, so the integral converges.<br>' +
      'Let $I = \\int_0^{\\infty} \\frac{x\\log x}{(1 + x^2)^2}\\,dx$ and substitute $x = \\frac{1}{u}$ ($dx = -\\frac{du}{u^2}$): ' +
      '$$I = \\int_{\\infty}^{0} \\frac{\\frac{1}{u}\\log(1/u)}{\\left(1 + \\frac{1}{u^2}\\right)^2}\\left(-\\frac{du}{u^2}\\right) = -\\int_0^{\\infty} \\frac{u\\log u}{(u^2 + 1)^2}\\,du = -I.$$' +
      'Hence $2I = 0 \\implies I = \\mathbf{0}$. Therefore <strong>(C) $0$</strong>.'
  },
  {
    id: 'MA23-B37',
    numberLabel: 'B37',
    year: '23 Batch · Nov 2024',
    unit: 'Complex Numbers · Continuity, Differentiability & Analyticity',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Complex Analysis · Im(z)|z| Properties (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Suppose $f(z) = \\operatorname{Im}(z)|z|$ for each $z \\in \\mathbb{C}$. Then $f(z)$ is\n' +
      '(i) continuous at $z = 0$.\n' +
      '(ii) continuous everywhere on $\\mathbb{C}$.\n' +
      '(iii) differentiable at $z = 0$.\n' +
      '(iv) analytic at $z = 0$.\n' +
      '(v) an entire function.\n' +
      'Which of the above statements is/are true?',
    opts: [
      '(i) only.',
      '(i) and (ii) only.',
      '(i), (ii), and (iii) only.',
      '(i), (ii), (iii), and (iv) only.',
      'All.',
      'None.'
    ],
    ans: 2,
    hints: [
      '$f(z) = y\\sqrt{x^2 + y^2}$ is a product of continuous functions on $\\mathbb{C}$, so (i) and (ii) are true.',
      'At $z = 0$, $\\left|\\frac{f(z) - f(0)}{z - 0}\\right| = \\frac{|y|\\,|z|}{|z|} = |y| \\le |z| \\to 0$, so $f\'(0) = 0$ exists!',
      'Since $f(z)$ is purely real-valued and non-constant, it cannot be analytic on any open neighborhood of $0$ (by Cauchy–Riemann, $u_x = u_y = 0$ would force $u$ constant).'
    ],
    exp:
      '• <strong>(i) & (ii) True:</strong> $f(z) = \\operatorname{Im}(z)|z|$ is the product of two continuous functions on $\\mathbb{C}$, hence continuous everywhere (including $z = 0$).<br>' +
      '• <strong>(iii) True:</strong> For $z \\ne 0$: ' +
      '$$\\left|\\frac{f(z) - f(0)}{z - 0}\\right| = \\left|\\frac{\\operatorname{Im}(z)|z|}{z}\\right| = |\\operatorname{Im}(z)| \\le |z| \\xrightarrow{z\\to 0} 0,$$' +
      'so $f\'(0) = 0$ exists.<br>' +
      '• <strong>(iv) & (v) False:</strong> Because $v(x, y) \\equiv 0$, analyticity on any open disk around $0$ would require $u_x = v_y = 0$ and $u_y = -v_x = 0$ on that disk, forcing $f$ to be constant — a contradiction. Thus $f$ is not analytic at $z = 0$ and not entire.<br>' +
      'Therefore <strong>(C) (i), (ii), and (iii) only</strong>.'
  },
  {
    id: 'MA23-B38',
    numberLabel: 'B38',
    year: '23 Batch · Nov 2024',
    unit: 'Riemann Integration · Fundamental Theorem of Calculus',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Calculus · Leibniz Rule & Local Maximum (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'The following function is defined for all positive $x$\n' +
      '$$f(x) = \\int_x^{3x} \\frac{\\sin t}{t}\\,dt.$$\n' +
      'At what value of $x$ on the interval $\\left(0, \\frac{3\\pi}{2}\\right)$ does this function attain a local maximum',
    opts: [
      '$\\displaystyle \\frac{\\pi}{6}$',
      '$\\displaystyle \\frac{\\pi}{3}$',
      '$\\displaystyle \\frac{\\pi}{2}$',
      '$\\pi$',
      '$\\displaystyle \\frac{2\\pi}{3}$',
      'None of the above'
    ],
    ans: 3,
    hints: [
      'Differentiate using the Fundamental Theorem of Calculus + Chain Rule: $f\'(x) = \\frac{\\sin(3x)}{3x}\\cdot 3 - \\frac{\\sin x}{x} = \\frac{\\sin(3x) - \\sin x}{x}$.',
      'Factor using sum-to-product: $f\'(x) = \\frac{2\\cos(2x)\\sin x}{x}$.',
      'Check the sign change of $f\'(x)$ at $x = \\pi \\in (0, 3\\pi/2)$: $\\cos(2\\pi) = 1 > 0$, while $\\sin x$ changes from $+$ to $-$ across $\\pi$, giving a local maximum!'
    ],
    exp:
      'By the Fundamental Theorem of Calculus and Chain Rule: ' +
      '$$f\'(x) = \\frac{\\sin(3x)}{3x}\\cdot 3 - \\frac{\\sin x}{x} = \\frac{\\sin(3x) - \\sin x}{x} = \\frac{2\\cos(2x)\\sin x}{x}.$$' +
      'On $\\left(0, \\frac{3\\pi}{2}\\right)$, the critical points ($f\'(x) = 0$) are $x = \\frac{\\pi}{4}, \\frac{3\\pi}{4}, \\pi, \\frac{5\\pi}{4}$.<br>' +
      'At $x = \\pi$: $\\cos(2\\pi) = 1 > 0$, while $\\sin x > 0$ for $x < \\pi$ and $\\sin x < 0$ for $x > \\pi$. Thus $f\'(x)$ changes sign from positive to negative at $x = \\pi$, so $f$ attains a <strong>local maximum at $x = \\pi$</strong> (and also at $x = \\pi/4$, which is not listed).<br>' +
      'Therefore <strong>(D) $\\pi$</strong>.'
  },
  {
    id: 'MA23-B39',
    numberLabel: 'B39',
    year: '23 Batch · Nov 2024',
    unit: 'Riemann Integration · Darboux Sums',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Riemann Integration · Partition Union & Sum Inequalities (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Let $f, g : [a, b] \\to \\mathbb{R}$ be bounded, Riemann integrable functions on $[a, b]$. Let $c \\in (a, b)$. For any $\\varepsilon$ we can find $P_1$ on $[a, c]$ and $P_2$ on $[c, b]$ and $P = P_1 \\cup P_2$ such that\n' +
      '(i) $U(f; P) = U(f; P_1) + U(f; P_2)$\n' +
      '(ii) $L(f + g; P) \\le L(f; P) + L(g; P)$\n' +
      '(iii) $L(f; P_1) \\ge U(f; P_1) - \\varepsilon$\n' +
      '(iv) $L(f; P) \\le U(f; P_1) + U(f; P_2)$\n' +
      '(v) $U(f + g; P) \\le U(f; P) + U(g; P)$',
    opts: [
      '(i), (iii), and (v) only',
      '(i), (ii) and (iv) only',
      '(vi) only',
      '(i), (iii), and (iv) only',
      '(i), (iv) and (v) only',
      'None of the above'
    ],
    ans: 5,
    hints: [
      'Check (ii): $\\inf(f + g) \\ge \\inf f + \\inf g$, so $L(f + g; P) \\ge L(f; P) + L(g; P)$ — (ii) has the inequality reversed!',
      'Check (i), (iii), (iv), and (v): all four are true!',
      'Since (i), (iii), (iv), and (v) are all true, none of (A)–(E) lists the complete true set.'
    ],
    exp:
      '• <strong>(i) True:</strong> Since $P = P_1 \\cup P_2$ splits at $c$, $U(f; P) = U(f; P_1) + U(f; P_2)$.<br>' +
      '• <strong>(ii) False:</strong> Because $\\inf(f + g) \\ge \\inf f + \\inf g$, the lower sum satisfies $L(f + g; P) \\ge L(f; P) + L(g; P)$, not $\\le$.<br>' +
      '• <strong>(iii) True:</strong> Since $f$ is integrable on $[a, c]$, for any $\\varepsilon > 0$ there exists $P_1$ with $U(f; P_1) - L(f; P_1) \\le \\varepsilon$, i.e. $L(f; P_1) \\ge U(f; P_1) - \\varepsilon$.<br>' +
      '• <strong>(iv) True:</strong> $L(f; P) \\le U(f; P) = U(f; P_1) + U(f; P_2)$.<br>' +
      '• <strong>(v) True:</strong> Because $\\sup(f + g) \\le \\sup f + \\sup g$, $U(f + g; P) \\le U(f; P) + U(g; P)$.<br>' +
      'Since (i), (iii), (iv), and (v) are all true and that combination is not listed in (A)–(E), the answer is <strong>(F) None of the above</strong>.'
  },
  {
    id: 'MA23-B40',
    numberLabel: 'B40',
    year: '23 Batch · Nov 2024',
    unit: 'Complex Numbers · Cauchy–Riemann & Differentiability',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Complex Analysis · CR Equations Without Differentiability (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Let $$f(z) = \\begin{cases} \\dfrac{x^{4/3} y^{5/3} + i x^{5/3} y^{4/3}}{x^2 + y^2} & \\text{if } z \\ne 0 \\\\ 0 & \\text{if } z = 0 \\end{cases}.$$ Consider the following statements.\n' +
      '(i) $f(z)$ is continuous at $z = 0$.\n' +
      '(ii) $f(z)$ is differentiable at $z = 0$.\n' +
      '(iii) $f(z)$ is analytic at $z = 0$.\n' +
      '(iv) The Cauchy Riemann equations hold at $z = 0$.\n' +
      'Which of the above statements is/are true?',
    opts: [
      'None.',
      '(i) only.',
      '(i) and (ii) only.',
      '(i) and (iv) only.',
      '(i), (ii), and (iv) only.',
      'All.'
    ],
    ans: 3,
    hints: [
      'In polar coordinates $x = r\\cos\\theta, y = r\\sin\\theta$, the numerator has degree $4/3 + 5/3 = 3$ and denominator has degree $2$, so $|f(z)| \\le \\sqrt{2}r \\to 0$ (continuous at $0$).',
      'Along both axes ($y = 0$ and $x = 0$), $f \\equiv 0$, so all four partial derivatives $u_x, u_y, v_x, v_y$ are $0$ at $(0, 0)$ — hence the CR equations hold at $z = 0$!',
      'Check differentiability at $0$ along $y = x$: $\\frac{f(x, x)}{x + ix} = \\frac{(1+i)x/2}{(1+i)x} = \\frac{1}{2} \\ne 0$ (whereas along $y = 0$ the limit is $0$).'
    ],
    exp:
      '• <strong>(i) True:</strong> In polar coordinates ($x = r\\cos\\theta, y = r\\sin\\theta$), the numerator is homogeneous of degree $\\frac{4}{3} + \\frac{5}{3} = 3$ while $x^2 + y^2 = r^2$, so $|f(z)| \\le \\sqrt{2}\\,r \\to 0 = f(0)$.<br>' +
      '• <strong>(iv) True:</strong> Since $f(x, 0) = 0$ and $f(0, y) = 0$, we have $u_x(0,0) = u_y(0,0) = v_x(0,0) = v_y(0,0) = 0$, so the Cauchy–Riemann equations hold at $z = 0$.<br>' +
      '• <strong>(ii) & (iii) False:</strong> Along the real axis ($y = 0$), $\\frac{f(x, 0) - 0}{x} = 0 \\to 0$. Along the diagonal $y = x$: ' +
      '$$\\frac{f(x, x) - 0}{x + ix} = \\frac{\\frac{x^3 + ix^3}{2x^2}}{x(1 + i)} = \\frac{1}{2} \\ne 0.$$' +
      'Since the difference quotient limit depends on the path, $f$ is <strong>not differentiable</strong> (and hence not analytic) at $z = 0$.<br>' +
      'Therefore <strong>(D) (i) and (iv) only</strong>.'
  }
];
