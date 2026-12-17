import type { PlaygroundQuestion } from '../types';

const SECTION_A_DEFINITIONS =
  'Some useful definitions and theorems (p. 3)\n' +
  '1. Sequential continuity :: $f$ is sequentially continuous at $a$ iff for all sequences $x_n$ converging to $a$, $f(x_n)$ converges to $f(a)$.\n' +
  '2. Uniform continuity :: $f$ is uniformly continuous on $A$ iff $$\\forall \\varepsilon > 0\\;\\exists \\delta > 0\\;\\forall x, y \\in A;\\quad |x - y| < \\delta \\implies |f(x) - f(y)| < \\varepsilon$$\n' +
  '3. Lipschitz continuity :: $f$ is Lipschitz continuous on $A$ iff $$\\exists L \\ge 0\\;\\forall x, y \\in A;\\quad |f(x) - f(y)| \\le L|x - y|$$\n' +
  '4. Uniform convergence :: $u_n(x)$ is uniformly converging to $u(x)$ on $A$ iff $$\\forall \\varepsilon > 0\\;\\exists N \\in \\mathbb{Z}^+\\;\\forall n \\in \\mathbb{Z}^+;\\quad n > N \\implies |u_n(x) - u(x)| < \\varepsilon$$\n' +
  '5. Raabe’s test :: Let $u_n > 0$ and $$\\lim_{n\\to\\infty} n\\left(\\frac{u_n}{u_{n+1}} - 1\\right) = L$$ If $L > 1$ the series $\\sum_{n=1}^{\\infty} u_n$ converges, and if $L < 1$ the series $\\sum_{n=1}^{\\infty} u_n$ diverges.';

export const MA1014_2025_QUESTIONS: PlaygroundQuestion[] = [
  // ============================================================================
  // SECTION A · STRUCTURED ESSAY QUESTIONS (Q1–Q6 · 20 MARKS EACH · 120 MARKS)
  // ============================================================================
  {
    id: 'MA24-A1',
    numberLabel: 'A1',
    year: '24 Batch · July 2025',
    unit: 'Real Analysis · Sequences',
    section: 'Section A · Structured Essay',
    layoutTag: 'Structured Proof · Cauchy Sequences (20 Marks)',
    kind: 'structured',
    marks: '20 Marks',
    sharedGroupId: 'ma24_sec_a_defs',
    sharedTitle: 'Section A · Useful Definitions and Theorems (p. 3)',
    sharedContext: SECTION_A_DEFINITIONS,
    text: 'Prove that if a subsequence of a Cauchy sequence converges, then the whole sequence is also converges to the same limit, Do not assume that Cauchy sequences are converging. Give an example to show that this claim is not true in general if the sequence is not Cauchy.',
    opts: [],
    ans: -1,
    hints: [
      'Write down both the Cauchy definition for $\\{x_n\\}$ and the convergence definition for the subsequence $\\{x_{n_k}\\} \\to L$ using $\\varepsilon/2$.',
      'Apply the triangle inequality $|x_n - L| \\le |x_n - x_{n_k}| + |x_{n_k} - L|$ by fixing one large index $k$ such that both $k \\ge K$ and $n_k \\ge N_1$.',
      'For the counterexample, pick a bounded non-Cauchy oscillating sequence such as $x_n = (-1)^n$ whose even subsequence converges.'
    ],
    exp:
      '<strong>Part 1 — Proof:</strong><br>' +
      'Let $\\{x_n\\}$ be a Cauchy sequence and let $\\{x_{n_k}\\}_{k=1}^{\\infty}$ be a subsequence converging to $L$ (with $n_1 < n_2 < \\cdots$, so $n_k \\ge k$ for all $k$).<br>' +
      'Fix any $\\varepsilon > 0$.<br>' +
      '1. Since $\\{x_n\\}$ is Cauchy, $\\exists N_1 \\in \\mathbb{Z}^+$ such that $\\forall m, n \\ge N_1$, $|x_m - x_n| < \\frac{\\varepsilon}{2}$.<br>' +
      '2. Since $x_{n_k} \\to L$, $\\exists K \\in \\mathbb{Z}^+$ such that $\\forall k \\ge K$, $|x_{n_k} - L| < \\frac{\\varepsilon}{2}$.<br>' +
      '3. Since $n_k \\to \\infty$, choose a single index $k_0 \\ge K$ such that $n_{k_0} \\ge N_1$.<br>' +
      '4. Then for every $n \\ge N_1$, by the triangle inequality: ' +
      '$$|x_n - L| \\le |x_n - x_{n_{k_0}}| + |x_{n_{k_0}} - L| < \\frac{\\varepsilon}{2} + \\frac{\\varepsilon}{2} = \\varepsilon.$$' +
      'Hence $\\lim_{n\\to\\infty} x_n = L$ (without assuming completeness / convergence of Cauchy sequences).<br><br>' +
      '<strong>Part 2 — Counterexample (non-Cauchy sequence):</strong><br>' +
      'Consider $x_n = (-1)^n$. It is not Cauchy since $|x_{n+1} - x_n| = 2$ for all $n$. The even subsequence $x_{2k} = 1$ converges to $1$, yet the full sequence $\\{(-1)^n\\}$ diverges.'
  },
  {
    id: 'MA24-A2',
    numberLabel: 'A2',
    year: '24 Batch · July 2025',
    unit: 'Real Analysis · Continuity',
    section: 'Section A · Structured Essay',
    layoutTag: 'Structured Proof · Sequential Continuity (20 Marks)',
    kind: 'structured',
    marks: '20 Marks',
    sharedGroupId: 'ma24_sec_a_defs',
    sharedTitle: 'Section A · Useful Definitions and Theorems (p. 3)',
    sharedContext: SECTION_A_DEFINITIONS,
    text: 'Prove that if $f$ is sequentially continuous at $a$ then $f$ is continuous at $a$. Give an example to show that this claim is not true in general if we do not consider all sequences.',
    opts: [],
    ans: -1,
    hints: [
      'Use a proof by contrapositive (or contradiction): negate the $\\varepsilon$–$\\delta$ definition of continuity at $a$.',
      'From the negation, pick $\\delta = 1/n$ for each $n \\in \\mathbb{Z}^+$ to construct a sequence $x_n \\to a$ with $|f(x_n) - f(a)| \\ge \\varepsilon_0$.',
      'For the counterexample, consider a jump discontinuity at $a = 0$ tested only with right-hand sequences $x_n = 1/n$, or Dirichlet’s function tested only with rational sequences.'
    ],
    exp:
      '<strong>Part 1 — Proof (by contrapositive):</strong><br>' +
      'Suppose $f : D \\to \\mathbb{R}$ is <em>not</em> continuous at $a \\in D$. Negating the $\\varepsilon$–$\\delta$ definition, there exists $\\varepsilon_0 > 0$ such that for every $\\delta > 0$, there exists $x \\in D$ satisfying $|x - a| < \\delta$ and $|f(x) - f(a)| \\ge \\varepsilon_0$.<br>' +
      'For each $n \\in \\mathbb{Z}^+$, take $\\delta = \\frac{1}{n}$ and choose $x_n \\in D$ such that: ' +
      '$$|x_n - a| < \\frac{1}{n} \\quad \\text{and} \\quad |f(x_n) - f(a)| \\ge \\varepsilon_0.$$' +
      'Since $|x_n - a| < 1/n \\to 0$, we have $x_n \\to a$. However, $|f(x_n) - f(a)| \\ge \\varepsilon_0 > 0$ for all $n$, so $f(x_n) \\not\\to f(a)$. Thus $f$ is not sequentially continuous at $a$.<br>' +
      'By contraposition, if $f$ is sequentially continuous at $a$, then $f$ is continuous at $a$.<br><br>' +
      '<strong>Part 2 — Counterexample when not considering all sequences:</strong><br>' +
      'Let $f(x) = \\begin{cases} 1, & x \\ge 0 \\\\ 0, & x < 0 \\end{cases}$ at $a = 0$. For every positive sequence $x_n \\to 0^+$ (e.g. $x_n = 1/n$), $f(x_n) = 1 = f(0)$, yet $f$ is not continuous at $0$ (taking $y_n = -1/n \\to 0$ gives $f(y_n) = 0 \\ne 1$). (Equivalently, Dirichlet’s function $D(x) = \\mathbf{1}_{\\mathbb{Q}}(x)$ at $a = 0$ gives $D(x_n) = 1 = D(0)$ along all rational sequences $x_n \\to 0$, yet is discontinuous everywhere.)'
  },
  {
    id: 'MA24-A3',
    numberLabel: 'A3',
    year: '24 Batch · July 2025',
    unit: 'Real Analysis · Continuity & MVT',
    section: 'Section A · Structured Essay',
    layoutTag: 'Structured Proof · Lipschitz & Uniform Continuity (20 Marks)',
    kind: 'structured',
    marks: '20 Marks',
    sharedGroupId: 'ma24_sec_a_defs',
    sharedTitle: 'Section A · Useful Definitions and Theorems (p. 3)',
    sharedContext: SECTION_A_DEFINITIONS,
    text: 'Prove that if $f\'$ is exists and continuous on $[a, b]$, then $f$ is Lipschitz Continuous on $[a, b]$. Also show that if $f$ is Lipschitz Continuous on $[a, b]$ then $f$ is uniformly continuous on $[a, b]$.',
    opts: [],
    ans: -1,
    hints: [
      'Because $f\'$ is continuous on the closed and bounded interval $[a, b]$, $|f\'|$ attains a finite maximum $L$ by the Extreme Value Theorem.',
      'Apply the Mean Value Theorem to any distinct $x, y \\in [a, b]$ to bound $|f(x) - f(y)| = |f\'(c)|\\,|x - y| \\le L|x - y|$.',
      'For uniform continuity, given $\\varepsilon > 0$, choose $\\delta = \\frac{\\varepsilon}{L + 1}$ (which handles $L = 0$ cleanly too).'
    ],
    exp:
      '<strong>Part 1 — $f\'$ continuous on $[a, b] \\implies f$ is Lipschitz continuous on $[a, b]$:</strong><br>' +
      'Since $f\'$ is continuous on the compact interval $[a, b]$, $|f\'|$ is also continuous on $[a, b]$. By the Extreme Value Theorem, $|f\'|$ attains a finite maximum on $[a, b]$: ' +
      '$$L = \\max_{t \\in [a, b]} |f\'(t)| \\ge 0.$$' +
      'Let $x, y \\in [a, b]$. If $x = y$, then $|f(x) - f(y)| = 0 \\le L|x - y|$ trivially. If $x \\ne y$ (say $x < y$), $f$ is continuous on $[x, y]$ and differentiable on $(x, y)$, so by the Mean Value Theorem there exists $c \\in (x, y) \\subset [a, b]$ such that: ' +
      '$$f(x) - f(y) = f\'(c)(x - y) \\implies |f(x) - f(y)| = |f\'(c)|\\,|x - y| \\le L|x - y|.$$' +
      'Hence $f$ is Lipschitz continuous on $[a, b]$.<br><br>' +
      '<strong>Part 2 — Lipschitz continuous on $[a, b] \\implies$ uniformly continuous on $[a, b]$:</strong><br>' +
      'Assume $\\exists L \\ge 0$ such that $|f(x) - f(y)| \\le L|x - y|$ for all $x, y \\in [a, b]$. Given any $\\varepsilon > 0$, choose $\\delta = \\frac{\\varepsilon}{L + 1} > 0$ (which depends only on $\\varepsilon$ and works even when $L = 0$). Then for all $x, y \\in [a, b]$ with $|x - y| < \\delta$: ' +
      '$$|f(x) - f(y)| \\le L|x - y| < L \\cdot \\frac{\\varepsilon}{L + 1} < \\varepsilon.$$' +
      'Therefore $f$ is uniformly continuous on $[a, b]$.'
  },
  {
    id: 'MA24-A4',
    numberLabel: 'A4',
    year: '24 Batch · July 2025',
    unit: 'Infinite Series & Power Series',
    section: 'Section A · Structured Essay',
    layoutTag: 'Structured · Ratio, Raabe, Root Tests & Radius (20 Marks)',
    kind: 'structured',
    marks: '20 Marks',
    sharedGroupId: 'ma24_sec_a_defs',
    sharedTitle: 'Section A · Useful Definitions and Theorems (p. 3)',
    sharedContext: SECTION_A_DEFINITIONS,
    text: 'Check the convergence of the infinite series $\\displaystyle \\sum_{n=1}^{\\infty} u_n$ where $u_n = 2^{-n - (-1)^n}$ by using the Ratio Test, Raabe\'s Test and Root Test. Also find the radius of convergence of $\\displaystyle \\sum_{n=1}^{\\infty} u_n x^n$.',
    opts: [],
    ans: -1,
    hints: [
      'Separate the terms into odd $n$ ($u_n = 2^{-n+1}$) and even $n$ ($u_n = 2^{-n-1}$) to compute $u_{n+1}/u_n$.',
      'Watch both the Ratio Test and Raabe’s Test oscillate across odd and even indices, making both inconclusive!',
      'Apply Cauchy’s Root Test: $u_n^{1/n} = 2^{-1 - (-1)^n/n} \\to \\frac{1}{2} < 1$, and use Cauchy–Hadamard $1/R = \\limsup u_n^{1/n}$.'
    ],
    exp:
      'Write $u_n = 2^{-n - (-1)^n} > 0$ separately for odd and even $n$:<br>' +
      '• For $n$ odd: $u_n = 2^{-n+1}$ and $u_{n+1} = 2^{-(n+1)-1} = 2^{-n-2}$, so $\\frac{u_{n+1}}{u_n} = 2^{-3} = \\frac{1}{8}$ and $\\frac{u_n}{u_{n+1}} = 8$.<br>' +
      '• For $n$ even: $u_n = 2^{-n-1}$ and $u_{n+1} = 2^{-(n+1)+1} = 2^{-n}$, so $\\frac{u_{n+1}}{u_n} = 2$ and $\\frac{u_n}{u_{n+1}} = \\frac{1}{2}$.<br><br>' +
      '<strong>1. Ratio Test:</strong><br>' +
      'The ratio $\\frac{u_{n+1}}{u_n}$ alternates between $\\frac{1}{8}$ and $2$, so $\\lim_{n\\to\\infty} \\frac{u_{n+1}}{u_n}$ does not exist (and $\\liminf = \\frac{1}{8} < 1 < 2 = \\limsup$). Hence the <strong>Ratio Test is inconclusive</strong>.<br><br>' +
      '<strong>2. Raabe’s Test:</strong><br>' +
      'Compute $R_n = n\\left(\\frac{u_n}{u_{n+1}} - 1\\right)$:<br>' +
      '• For $n$ odd: $R_n = n(8 - 1) = 7n \\to +\\infty$.<br>' +
      '• For $n$ even: $R_n = n\\left(\\frac{1}{2} - 1\\right) = -\\frac{n}{2} \\to -\\infty$.<br>' +
      'Since $\\lim_{n\\to\\infty} R_n$ does not exist ($\\liminf = -\\infty < 1 < +\\infty = \\limsup$), <strong>Raabe’s Test is inconclusive</strong>.<br><br>' +
      '<strong>3. Root Test:</strong><br>' +
      '$$u_n^{1/n} = \\left(2^{-n - (-1)^n}\\right)^{1/n} = 2^{-1 - \\frac{(-1)^n}{n}} = \\frac{1}{2} \\cdot 2^{-\\frac{(-1)^n}{n}}.$$' +
      'Since $\\lim_{n\\to\\infty} \\frac{(-1)^n}{n} = 0$, we obtain $\\lim_{n\\to\\infty} u_n^{1/n} = \\frac{1}{2} < 1$. Therefore, by Cauchy’s Root Test, $\\sum_{n=1}^{\\infty} u_n$ <strong>converges</strong>.<br><br>' +
      '<strong>4. Radius of Convergence of $\\sum_{n=1}^{\\infty} u_n x^n$:</strong><br>' +
      'By the Cauchy–Hadamard formula: ' +
      '$$\\frac{1}{R} = \\limsup_{n\\to\\infty} |u_n|^{1/n} = \\lim_{n\\to\\infty} u_n^{1/n} = \\frac{1}{2} \\implies R = \\mathbf{2}.$$'
  },
  {
    id: 'MA24-A5',
    numberLabel: 'A5',
    year: '24 Batch · July 2025',
    unit: 'Taylor Series & Smooth Functions',
    section: 'Section A · Structured Essay',
    layoutTag: 'Structured Proof · Non-Analytic Smooth Function (20 Marks)',
    kind: 'structured',
    marks: '20 Marks',
    sharedGroupId: 'ma24_sec_a_defs',
    sharedTitle: 'Section A · Useful Definitions and Theorems (p. 3)',
    sharedContext: SECTION_A_DEFINITIONS,
    text: 'Let $f(x) = e^{-\\frac{1}{x^2}}$ for $x \\ne 0$ and $0$ if $x = 0$. Show that all the derivatives of $f$ are $0$ at $x = 0$. Also find the values of $x$ for which the Taylor\'s Series equals to the function, i.e. for $f(x) = T_\\infty(x, 0)$.',
    opts: [],
    ans: -1,
    hints: [
      'First prove by induction that for every $k \\ge 0$ and $x \\ne 0$, $f^{(k)}(x) = P_k(1/x)\\,e^{-1/x^2}$ for some polynomial $P_k$.',
      'Next prove $f^{(k)}(0) = 0$ by induction using the limit definition $f^{(k+1)}(0) = \\lim_{h\\to 0} \\frac{f^{(k)}(h) - 0}{h}$ and substituting $t = 1/h$ ($|t| \\to \\infty$).',
      'Since every derivative at $0$ is $0$, $T_\\infty(x, 0) \\equiv 0$, while $e^{-1/x^2} > 0$ for all $x \\ne 0$.'
    ],
    exp:
      '<strong>Step 1 — Form of $f^{(k)}(x)$ for $x \\ne 0$:</strong><br>' +
      'We prove by induction on $k \\ge 0$ that for $x \\ne 0$, $f^{(k)}(x) = P_k\\!\\left(\\frac{1}{x}\\right) e^{-1/x^2}$ where $P_k(t)$ is a polynomial.<br>' +
      '• <em>Base case ($k = 0$):</em> $P_0(t) = 1$, giving $f(x) = e^{-1/x^2}$.<br>' +
      '• <em>Inductive step:</em> Assuming $f^{(k)}(x) = P_k(1/x) e^{-1/x^2}$, differentiating yields: ' +
      '$$f^{(k+1)}(x) = \\left[-\\frac{1}{x^2} P_k\'\\!\\left(\\frac{1}{x}\\right) + \\frac{2}{x^3} P_k\\!\\left(\\frac{1}{x}\\right)\\right] e^{-1/x^2} = P_{k+1}\\!\\left(\\frac{1}{x}\\right) e^{-1/x^2},$$' +
      'where $P_{k+1}(t) = 2t^3 P_k(t) - t^2 P_k\'(t)$ is a polynomial.<br><br>' +
      '<strong>Step 2 — Show $f^{(k)}(0) = 0$ for all $k \\ge 0$:</strong><br>' +
      '• <em>Base case ($k = 0$):</em> $f^{(0)}(0) = f(0) = 0$.<br>' +
      '• <em>Inductive step:</em> Suppose $f^{(k)}(0) = 0$. By definition of the derivative: ' +
      '$$f^{(k+1)}(0) = \\lim_{h \\to 0} \\frac{f^{(k)}(h) - f^{(k)}(0)}{h} = \\lim_{h \\to 0} \\frac{1}{h} P_k\\!\\left(\\frac{1}{h}\\right) e^{-1/h^2}.$$' +
      'Set $t = 1/h$ (so $|t| \\to \\infty$ as $h \\to 0$). Because $t P_k(t)$ is a polynomial and for every integer $m \\ge 0$, $\\lim_{|t|\\to\\infty} \\frac{t^m}{e^{t^2}} = 0$ (since $e^{t^2} > \\frac{t^{2m}}{m!}$ for $t \\ne 0$), we get $f^{(k+1)}(0) = 0$.<br>' +
      'By induction, $f^{(n)}(0) = 0$ for every $n \\ge 0$.<br><br>' +
      '<strong>Step 3 — Values of $x$ where $f(x) = T_\\infty(x, 0)$:</strong><br>' +
      'The Maclaurin (Taylor) series at $x = 0$ is $T_\\infty(x, 0) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(0)}{n!} x^n = 0$ for all $x \\in \\mathbb{R}$.<br>' +
      'Since $f(x) = e^{-1/x^2} > 0 \\ne 0$ for every $x \\ne 0$, and $f(0) = 0 = T_\\infty(0, 0)$, the equality $f(x) = T_\\infty(x, 0)$ holds <strong>only for $x = 0$</strong>.'
  },
  {
    id: 'MA24-A6',
    numberLabel: 'A6',
    year: '24 Batch · July 2025',
    unit: 'Series of Functions · Uniform Convergence',
    section: 'Section A · Structured Essay',
    layoutTag: 'Structured Proof · Dirichlet & Weierstrass M-Test (20 Marks)',
    kind: 'structured',
    marks: '20 Marks',
    sharedGroupId: 'ma24_sec_a_defs',
    sharedTitle: 'Section A · Useful Definitions and Theorems (p. 3)',
    sharedContext: SECTION_A_DEFINITIONS,
    text: 'Show that the series of functions $\\displaystyle \\sum_{n=1}^{\\infty} \\frac{\\sin nx}{n}$ is uniformly converging for $x \\in [a, b] \\subset (0, 2\\pi)$. Also show that $\\displaystyle \\sum_{n=1}^{\\infty} \\frac{\\sin nx}{n^2}$ is uniformly converging for all $x$.',
    opts: [],
    ans: -1,
    hints: [
      'For the first series, use Dirichlet’s Test for Uniform Convergence with $a_n(x) = 1/n$ and $b_n(x) = \\sin nx$.',
      'Bound the partial sum $S_N(x) = \\sum_{k=1}^N \\sin(kx) = \\frac{\\cos(x/2) - \\cos((N+1/2)x)}{2\\sin(x/2)}$ uniformly on $[a, b] \\subset (0, 2\\pi)$ using $m = \\min(\\sin(a/2), \\sin(b/2)) > 0$.',
      'For the second series, apply the Weierstrass M-test directly with $|\\sin(nx)/n^2| \\le 1/n^2$.'
    ],
    exp:
      '<strong>Part 1 — Uniform convergence of $\\sum_{n=1}^{\\infty} \\frac{\\sin nx}{n}$ on $[a, b] \\subset (0, 2\\pi)$ (Dirichlet’s Test):</strong><br>' +
      'Write the terms as $a_n(x) b_n(x)$ with $a_n(x) = \\frac{1}{n}$ and $b_n(x) = \\sin(nx)$.<br>' +
      '1. $a_n(x) = \\frac{1}{n}$ is monotone decreasing ($a_{n+1} \\le a_n$) and converges uniformly to $0$ on $[a, b]$.<br>' +
      '2. For any $x \\in [a, b] \\subset (0, 2\\pi)$, we have $\\frac{x}{2} \\in \\left[\\frac{a}{2}, \\frac{b}{2}\\right] \\subset (0, \\pi)$, so $\\sin(x/2) \\ge m > 0$ where $m = \\min\\{\\sin(a/2), \\sin(b/2)\\} > 0$. Using the telescoping identity $2\\sin(x/2)\\sin(kx) = \\cos\\!\\left((k - \\tfrac{1}{2})x\\right) - \\cos\\!\\left((k + \\tfrac{1}{2})x\\right)$: ' +
      '$$S_N(x) = \\sum_{k=1}^{N} \\sin(kx) = \\frac{\\cos(x/2) - \\cos\\!\\left((N + \\tfrac{1}{2})x\\right)}{2\\sin(x/2)}.$$' +
      'Hence, for all $x \\in [a, b]$ and all $N \\ge 1$: ' +
      '$$|S_N(x)| \\le \\frac{|\\cos(x/2)| + |\\cos((N+\\tfrac{1}{2})x)|}{2\\sin(x/2)} \\le \\frac{2}{2m} = \\frac{1}{m}.$$' +
      'Since the partial sums $S_N(x)$ are uniformly bounded on $[a, b]$ and $1/n \\downarrow 0$ uniformly, <strong>Dirichlet’s Test</strong> (equivalently Abel’s summation by parts + uniform Cauchy criterion) establishes uniform convergence on $[a, b]$.<br><br>' +
      '<strong>Part 2 — Uniform convergence of $\\sum_{n=1}^{\\infty} \\frac{\\sin nx}{n^2}$ for all $x \\in \\mathbb{R}$ (Weierstrass M-test):</strong><br>' +
      'For all $x \\in \\mathbb{R}$ and every $n \\ge 1$: ' +
      '$$\\left|\\frac{\\sin nx}{n^2}\\right| \\le \\frac{1}{n^2} = M_n.$$' +
      'Since $\\sum_{n=1}^{\\infty} M_n = \\sum_{n=1}^{\\infty} \\frac{1}{n^2}$ is a convergent $p$-series ($p = 2 > 1$), by the <strong>Weierstrass M-test</strong> the series $\\sum_{n=1}^{\\infty} \\frac{\\sin nx}{n^2}$ converges uniformly for all $x \\in \\mathbb{R}$.'
  },

  // ============================================================================
  // SECTION B · MULTIPLE CHOICE QUESTIONS (Q1–Q40 · 6 MARKS EACH · 240 MARKS)
  // ============================================================================
  {
    id: 'MA24-B1',
    numberLabel: 'B1',
    year: '24 Batch · July 2025',
    unit: 'Beta & Gamma Functions',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Tall Integrals · Beta Function Forms (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Which of the following integrals are equal\n' +
      '(i) $\\displaystyle \\int_{0}^{\\infty} \\frac{2^n x^{m-1}}{(x + 2)^{n+m}}\\,dt$\n' +
      '(ii) $\\displaystyle \\int_{0}^{\\infty} \\frac{x^{m-1}}{(x + 1)^{n+m}}\\,dt$\n' +
      '(iii) $\\displaystyle \\int_{0}^{\\pi/2} 2\\sin^{2m-1}\\theta \\cos^{2n-1}\\theta\\,d\\theta$\n' +
      '(iv) $\\displaystyle \\int_{0}^{1} \\frac{2^m x^{m-1}(1 - x)^{n-1}}{(x + 1)^{m+n}}\\,dx$',
    opts: [
      '(i) and (ii) only.',
      '(i), (ii) and (iii) only.',
      '(ii) and (iii) only.',
      '(i), (ii), (iii), and (iv).',
      '(i) only',
      'None of the above.'
    ],
    ans: 3,
    hints: [
      'Recognize (ii) (with $dx$) and (iii) as the two classic standard representations of the Beta function $B(m, n)$ for $m, n > 0$.',
      'In (i), substitute $x = 2u$ ($dx = 2\\,du$) to factor out $2^{m+n} / 2^{m+n} = 1$ and recover (ii).',
      'In (iv), substitute $t = \\frac{2x}{x + 1}$: check $1 - t = \\frac{1 - x}{x + 1}$ and $dt = \\frac{2}{(x + 1)^2}\\,dx$ to recover $\\int_0^1 t^{m-1}(1-t)^{n-1}\\,dt = B(m, n)$.'
    ],
    exp:
      'All four integrals represent the Beta function $B(m, n)$ (for $m, n > 0$; <em>note: the printed exam writes $dt$ instead of $dx$ in (i) and (ii), a clear typesetting typo for $dx$</em>):<br>' +
      '• <strong>(ii)</strong> $\\int_0^\\infty \\frac{x^{m-1}}{(x+1)^{m+n}}\\,dx = B(m, n)$ (standard form).<br>' +
      '• <strong>(i)</strong> Put $x = 2u, dx = 2\\,du$: $$\\int_0^\\infty \\frac{2^n (2u)^{m-1}}{(2u+2)^{m+n}}\\,2\\,du = \\frac{2^{m+n}}{2^{m+n}} \\int_0^\\infty \\frac{u^{m-1}}{(u+1)^{m+n}}\\,du = B(m, n).$$' +
      '• <strong>(iii)</strong> Standard trigonometric form: $\\int_0^{\\pi/2} 2\\sin^{2m-1}\\theta\\cos^{2n-1}\\theta\\,d\\theta = B(m, n)$.<br>' +
      '• <strong>(iv)</strong> Put $t = \\frac{2x}{x+1}$, so $1 - t = \\frac{1-x}{x+1}$, $dt = \\frac{2}{(x+1)^2}\\,dx$, and $t: 0 \\to 1$: $$B(m, n) = \\int_0^1 t^{m-1}(1-t)^{n-1}\\,dt = \\int_0^1 \\frac{2^m x^{m-1}(1-x)^{n-1}}{(x+1)^{m+n}}\\,dx.$$' +
      'Therefore <strong>(i), (ii), (iii), and (iv)</strong> are all equal to $B(m, n)$.'
  },
  {
    id: 'MA24-B2',
    numberLabel: 'B2',
    year: '24 Batch · July 2025',
    unit: 'Complex Variables',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Text Statements · Complex Continuity & Analyticity (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Which of the following statements is true about the function $f(z) = \\operatorname{Im} z$?',
    opts: [
      'For each $z_0 \\in \\mathbb{C}$, $\\lim_{z\\to z_0} f(z)$ exists.',
      'There exists $z_0 \\in \\mathbb{C}$ such that $f(z)$ is not continuous at $z_0$.',
      'For each $z_0 \\in \\mathbb{C}$, $f(z)$ is differentiable at $z_0$.',
      'There exists $z_0 \\in \\mathbb{C}$ such that $f(z)$ is differentiable at $z_0$.',
      'There exists $z_0 \\in \\mathbb{C}$ such that $f(z)$ is analytic at $z_0$.',
      'None.'
    ],
    ans: 0,
    hints: [
      'Write $z = x + iy$, so $f(z) = u(x, y) + iv(x, y)$ with $u(x, y) = y$ and $v(x, y) = 0$.',
      'Check continuity: $|f(z) - f(z_0)| = |y - y_0| \\le |z - z_0|$, so $f$ is continuous everywhere on $\\mathbb{C}$.',
      'Check the Cauchy–Riemann equations: $u_y = 1 \\ne 0 = -v_x$ everywhere, so $f$ is nowhere differentiable and nowhere analytic.'
    ],
    exp:
      'For $z = x + iy$, $f(z) = \\operatorname{Im} z = y$ has real and imaginary parts $u(x, y) = y$ and $v(x, y) = 0$.<br>' +
      '• <strong>(A) True / (B) False:</strong> $|f(z) - f(z_0)| = |y - y_0| \\le |z - z_0|$, so $f$ is continuous at every $z_0 \\in \\mathbb{C}$ and $\\lim_{z\\to z_0} f(z) = \\operatorname{Im} z_0$ exists everywhere.<br>' +
      '• <strong>(C), (D), (E) False:</strong> Cauchy–Riemann requires $u_y = -v_x$, but $u_y = 1 \\ne 0 = -v_x$ at every point of $\\mathbb{C}$. Hence $f$ is nowhere differentiable and nowhere analytic.'
  },
  {
    id: 'MA24-B3',
    numberLabel: 'B3',
    year: '24 Batch · July 2025',
    unit: 'Improper Integrals',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Tall Integrals · Convergence Tests (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Which of the following improper integrals converge\n' +
      '(i) $\\displaystyle \\int_{0}^{1} \\frac{dx}{\\sqrt{1 - x^3}}$\n' +
      '(ii) $\\displaystyle \\int_{0}^{\\pi/2} \\frac{\\log x}{x^a}\\,dx,\\; a < 1$\n' +
      '(iii) $\\displaystyle \\int_{0}^{\\pi/2} \\frac{\\log(\\sin x)}{\\sin^n x}\\,dx,\\; n < 1$',
    opts: [
      'only (i) and (ii)',
      'only (ii) and (iii)',
      'only (i) and (iii)',
      'Only (i)',
      'All the three integrals',
      'None of the above'
    ],
    ans: 4,
    hints: [
      'In (i), factor $1 - x^3 = (1 - x)(1 + x + x^2)$ near the only singularity $x = 1^-$ and compare with $(1 - x)^{-1/2}$.',
      'In (ii), pick $p$ strictly between $a$ and $1$ (with $p > 0$): as $x \\to 0^+$, $x^{p-a}|\\log x| \\to 0$, dominating $|\\log x|/x^a$ by $x^{-p}$ ($p < 1$).',
      'In (iii), as $x \\to 0^+$, $\\sin x \\sim x$ and $\\log(\\sin x) \\sim \\log x$, so limit comparison reduces (iii) directly to (ii).'
    ],
    exp:
      '• <strong>(i) Converges:</strong> The only singularity is at $x = 1^-$. Since $1 - x^3 = (1 - x)(1 + x + x^2)$, as $x \\to 1^-$ we have $\\frac{1}{\\sqrt{1-x^3}} \\sim \\frac{1}{\\sqrt{3}(1-x)^{1/2}}$. Because $p = \\frac{1}{2} < 1$, it converges by limit comparison.<br>' +
      '• <strong>(ii) Converges:</strong> The only singularity is at $x = 0^+$. Choose $p \\in (\\max(0, a), 1)$. Since $p - a > 0$, $\\lim_{x\\to 0^+} x^{p-a}|\\log x| = 0$, so $\\left|\\frac{\\log x}{x^a}\\right| \\le \\frac{1}{x^p}$ near $0^+$. Because $p < 1$, $\\int_0^1 x^{-p}\\,dx$ converges.<br>' +
      '• <strong>(iii) Converges:</strong> At $x = 0^+$, $\\sin x \\sim x$ and $\\log(\\sin x) = \\log x + \\log(\\sin x / x) \\sim \\log x$, so $\\frac{|\\log(\\sin x)|}{\\sin^n x} \\sim \\frac{|\\log x|}{x^n}$. By limit comparison with (ii) for $n < 1$, it converges (and at $x = \\pi/2$ the integrand is $0$).<br><br>' +
      'Hence <strong>all the three integrals</strong> converge.'
  },
  {
    id: 'MA24-B4',
    numberLabel: 'B4',
    year: '24 Batch · July 2025',
    unit: 'Complex Variables · Differentiation',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Algebraic Options · Complex Derivatives (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Let $f(z) = 3z^3 - 2z + 7$ and $g(z) = z - 1$. $f \\cdot g$ and $f \\circ g$ are, respectively, the product and composition of $f$ and $g$. Which of the following expressions is true?',
    opts: [
      '$(f \\circ g)(z) = 3z^3 - 9z^2 + 7z + 9$.',
      '$(f \\circ g)\'(z) = 9z^2 - 18z + 7$.',
      '$\\left(\\frac{g}{f}\\right)\'(z) = \\frac{-6z^3 + 8z^2 + 5}{(3z^3 - 2z + 7)^2}$.',
      '$(f \\cdot g)\'(0) = 10$.',
      '$(f \\cdot g)\'(i) = 2 + 3i$.',
      'None.'
    ],
    ans: 1,
    hints: [
      'Compute $f\'(z) = 9z^2 - 2$ and $g\'(z) = 1$.',
      'Use the chain rule: $(f \\circ g)\'(z) = f\'(g(z))\\,g\'(z) = 9(z - 1)^2 - 2$.',
      'Check the constant term in (A) ($3(-1)^3 - 2(-1) + 7 = 6$, not $9$) and the value in (D) ($f\'(0)g(0) + f(0)g\'(0) = 2 + 7 = 9$).'
    ],
    exp:
      'We have $f\'(z) = 9z^2 - 2$ and $g\'(z) = 1$.<br>' +
      '• <strong>(A) False:</strong> $(f \\circ g)(z) = 3(z-1)^3 - 2(z-1) + 7 = 3z^3 - 9z^2 + 7z + 6$ (not $+9$).<br>' +
      '• <strong>(B) True:</strong> $$(f \\circ g)\'(z) = f\'(z - 1) \\cdot 1 = 9(z - 1)^2 - 2 = 9z^2 - 18z + 7.$$' +
      '• <strong>(C) False:</strong> $\\left(\\frac{g}{f}\\right)\'(z) = \\frac{(3z^3-2z+7) - (z-1)(9z^2-2)}{(3z^3-2z+7)^2} = \\frac{-6z^3 + 9z^2 + 5}{(3z^3-2z+7)^2}$ ($+9z^2$, not $+8z^2$).<br>' +
      '• <strong>(D) False:</strong> $(f \\cdot g)\'(0) = f\'(0)g(0) + f(0)g\'(0) = (-2)(-1) + 7(1) = 9$.<br>' +
      '• <strong>(E) False:</strong> $(f \\cdot g)\'(i) = (-11)(i - 1) + (7 - 5i)(1) = 18 - 16i$.'
  },
  {
    id: 'MA24-B5',
    numberLabel: 'B5',
    year: '24 Batch · July 2025',
    unit: 'Complex Variables · Analyticity',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Short Math 6-Opt · Analyticity at Origin',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Which of the following functions is analytic at $z = 0$?',
    opts: [
      '$f(z) = \\bar{z}$',
      '$g(z) = |z|^2$',
      '$h(z) = \\frac{2z}{z^3 + z^2 - 3z}$',
      '$k(z) = \\frac{\\bar{z}}{z}$',
      '$l(z) = \\frac{1}{z(z - 1)(z - i)}$',
      'None.'
    ],
    ans: 5,
    hints: [
      'A function is analytic at $z_0 = 0$ iff it is defined and differentiable at $0$ AND at every point in some open disk around $0$.',
      'Check $g(z) = |z|^2$: Cauchy–Riemann holds ONLY at $z = 0$, never in a neighborhood, so $g$ is not analytic at $0$.',
      'Check $h(z) = \\frac{2z}{z(z^2 + z - 3)}$: do not cancel $z/z$ without checking the domain! At $z = 0$, $h(0)$ is $0/0$ (undefined — a removable singularity).'
    ],
    exp:
      'A function is analytic at $z = 0$ only if it is defined and differentiable on an open neighborhood containing $z = 0$. Checking each option:<br>' +
      '• <strong>(A)</strong> $f(z) = \\bar{z}$ fails Cauchy–Riemann everywhere (nowhere differentiable).<br>' +
      '• <strong>(B)</strong> $g(z) = |z|^2 = x^2 + y^2$ satisfies Cauchy–Riemann <em>only</em> at $z = 0$, not in any open neighborhood of $0$, so it is <strong>not analytic</strong> at $z = 0$.<br>' +
      '• <strong>(C)</strong> $h(z) = \\frac{2z}{z(z^2 + z - 3)}$ is <strong>undefined at $z = 0$</strong> ($0/0$); thus $z = 0$ is a removable singular point, not a point of analyticity (it only becomes analytic at $0$ if explicitly redefined with $h(0) = -2/3$).<br>' +
      '• <strong>(D)</strong> $k(z) = \\bar{z}/z$ is undefined at $0$ and has no limit as $z \\to 0$.<br>' +
      '• <strong>(E)</strong> $l(z)$ has a simple pole at $z = 0$.<br><br>' +
      'Hence <strong>None</strong> of the given functions is analytic at $z = 0$.'
  },
  {
    id: 'MA24-B6',
    numberLabel: 'B6',
    year: '24 Batch · July 2025',
    unit: 'Beta & Gamma Functions',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Tall Integrals · Zero-Valued Beta Integrals (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Consider the following improper integrals:\n' +
      '(i) $\\displaystyle \\int_{0}^{\\infty} \\frac{x^4(1 + x^5)}{(1 + x)^{15}}\\,dx$\n' +
      '(ii) $\\displaystyle \\int_{0}^{\\infty} \\frac{x^{m-1} - x^{n-1}}{(1 + x)^{m+n}}\\,dx$\n' +
      '(iii) $\\displaystyle \\int_{0}^{\\infty} \\frac{x^8(1 - x^6)}{(1 + x)^{24}}\\,dx$\n' +
      'Which of these integrals evaluate to zero?',
    opts: [
      '(i) only',
      '(ii) only',
      '(iii) only',
      '(ii) and (iii) only',
      'All three integrals',
      'None of the above'
    ],
    ans: 3,
    hints: [
      'Recall the Beta symmetry identity $\\int_0^\\infty \\frac{x^{p-1}}{(1+x)^{p+q}}\\,dx = B(p, q) = B(q, p)$ (equivalently substitute $x = 1/t$).',
      'In (i), the integrand is strictly positive on $(0, \\infty)$, so the integral cannot be zero.',
      'In (iii), expand $x^8(1 - x^6) = x^{9-1} - x^{15-1}$ and note $9 + 15 = 24$.'
    ],
    exp:
      'Using $\\int_0^\\infty \\frac{x^{p-1}}{(1+x)^{p+q}}\\,dx = B(p, q) = B(q, p)$ (for $p, q > 0$):<br>' +
      '• <strong>(i) Non-zero:</strong> $\\frac{x^4(1 + x^5)}{(1+x)^{15}} > 0$ on $(0, \\infty)$, giving $B(5, 10) + B(10, 5) = 2B(5, 10) > 0$.<br>' +
      '• <strong>(ii) Zero:</strong> $\\int_0^\\infty \\frac{x^{m-1} - x^{n-1}}{(1+x)^{m+n}}\\,dx = B(m, n) - B(n, m) = 0$.<br>' +
      '• <strong>(iii) Zero:</strong> $$\\int_0^\\infty \\frac{x^8 - x^{14}}{(1+x)^{24}}\\,dx = B(9, 15) - B(15, 9) = 0.$$' +
      'Hence <strong>(ii) and (iii) only</strong> evaluate to zero.'
  },
  {
    id: 'MA24-B7',
    numberLabel: 'B7',
    year: '24 Batch · July 2025',
    unit: 'Riemann Integration · Darboux Sums',
    section: 'Section B · Multiple Choice',
    layoutTag: '5-Statement Darboux Inequalities (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Let $f, g : [a, b] \\to \\mathbb{R}$ be bounded, Riemann integrable functions on $[a, b]$. Let $c \\in (a, b)$. For any $\\varepsilon$ we can find $P_1$ on $[a, c]$ and $P_2$ on $[c, b]$ and $P = P_1 \\cup P_2$ such that\n' +
      '(i) $L(f; P) = L(f; P_1) + L(f; P_2)$\n' +
      '(ii) $U(f + g; P) \\ge U(f; P) + U(g; P)$\n' +
      '(iii) $L(f; P_1) \\ge U(f; P_1) - \\varepsilon$\n' +
      '(iv) $U(f; P) < U(f; P_1) + U(f; P_2)$\n' +
      '(v) $L(f + g; P) \\le L(f; P) + L(g; P)$',
    opts: [
      '(ii), (iii), and (v) only',
      '(i), (ii) and (iv) only',
      '(i) only',
      '(ii), (iii), and (iv) only',
      '(i), (iii) and (v) only',
      'None of the above'
    ],
    ans: 5,
    hints: [
      'Because $P = P_1 \\cup P_2$ splits at $c$, both $L(f; P) = L(f; P_1) + L(f; P_2)$ and $U(f; P) = U(f; P_1) + U(f; P_2)$ are exact equalities.',
      'Check the subadditivity direction of $\\sup$ and superadditivity of $\\inf$: $\\sup(f+g) \\le \\sup f + \\sup g$ and $\\inf(f+g) \\ge \\inf f + \\inf g$.',
      'Test $f(x) = x, g(x) = -x$ on $[0, 1]$: both (ii) and (v) fail strictly for EVERY partition $P$, leaving only (i) and (iii) true.'
    ],
    exp:
      'Check each statement (with $\\varepsilon > 0$ standard):<br>' +
      '• <strong>(i) True:</strong> The subintervals of $P = P_1 \\cup P_2$ are the exact disjoint union of those of $P_1$ on $[a, c]$ and $P_2$ on $[c, b]$, so $L(f; P) = L(f; P_1) + L(f; P_2)$.<br>' +
      '• <strong>(ii) False:</strong> Since $\\sup_{I_k}(f + g) \\le \\sup_{I_k} f + \\sup_{I_k} g$, we always have $U(f + g; P) \\le U(f; P) + U(g; P)$. For $f(x) = x, g(x) = -x$ on $[0, 1]$, $U(f+g; P) = 0 < \\sum (\\Delta x_k)^2 = U(f; P) + U(g; P)$ for every partition $P$.<br>' +
      '• <strong>(iii) True:</strong> Since $f$ is Riemann integrable on $[a, c]$, for any $\\varepsilon > 0$ there exists $P_1$ with $U(f; P_1) - L(f; P_1) < \\varepsilon \\implies L(f; P_1) \\ge U(f; P_1) - \\varepsilon$.<br>' +
      '• <strong>(iv) False:</strong> $U(f; P) = U(f; P_1) + U(f; P_2)$ holds with equality, never strict $<$.<br>' +
      '• <strong>(v) False:</strong> Since $\\inf_{I_k}(f + g) \\ge \\inf_{I_k} f + \\inf_{I_k} g$, we always have $L(f + g; P) \\ge L(f; P) + L(g; P)$ (strictly $>$ for $f(x) = x, g(x) = -x$).<br><br>' +
      'Only <strong>(i) and (iii)</strong> hold, which is not among (A)–(E); hence <strong>None of the above</strong>.'
  },
  {
    id: 'MA24-B8',
    numberLabel: 'B8',
    year: '24 Batch · July 2025',
    unit: 'Improper Integrals',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Display Integral · Reciprocal Symmetry (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Find $$\\int_{0}^{\\infty} \\frac{x \\log x}{(1 + x^2)^2}\\,dx$$',
    opts: [
      'This integral is divergent',
      '$0$',
      '$1$',
      '$\\log 2$',
      '$-2\\pi$',
      'None of the given'
    ],
    ans: 1,
    hints: [
      'First verify convergence: as $x \\to 0^+$, $x \\log x \\to 0$; as $x \\to \\infty$, the integrand behaves like $(\\log x)/x^3$, which converges.',
      'Apply the reciprocal substitution $x = 1/t$ ($dx = -dt/t^2$).',
      'Watch $\\log(1/t) = -\\log t$ turn the integral $I$ into $-I$, forcing $I = 0$.'
    ],
    exp:
      'First check convergence: $\\lim_{x\\to 0^+} \\frac{x \\log x}{(1+x^2)^2} = 0$, and as $x \\to \\infty$, $\\frac{x \\log x}{(1+x^2)^2} \\sim \\frac{\\log x}{x^3} = O(x^{-2})$, so the integral $I$ converges.<br><br>' +
      'Substitute $x = 1/t$ ($dx = -dt/t^2$, limits $\\infty \\to 0$): ' +
      '$$I = \\int_{\\infty}^{0} \\frac{(1/t)(-\\log t)}{(1 + 1/t^2)^2} \\left(-\\frac{dt}{t^2}\\right) = -\\int_{0}^{\\infty} \\frac{t \\log t}{(1 + t^2)^2}\\,dt = -I.$$' +
      'Since $I$ is finite and $I = -I$, we conclude $2I = 0 \\implies I = \\mathbf{0}$.'
  },
  {
    id: 'MA24-B9',
    numberLabel: 'B9',
    year: '24 Batch · July 2025',
    unit: 'Complex Variables · Limits',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Short Math 6-Opt · Complex Limits',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Which of the following limits exists (as a complex number)?',
    opts: [
      '$\\lim_{z\\to\\infty} \\bar{z}$',
      '$\\lim_{z\\to 0} \\frac{z + \\bar{z}}{z - \\bar{z}}$',
      '$\\lim_{z\\to\\infty} \\frac{1}{\\bar{z}}$',
      '$\\lim_{z\\to 0} \\frac{1}{z^3}$',
      '$\\lim_{z\\to\\infty} (z^3 - z + 1)$',
      'None.'
    ],
    ans: 2,
    hints: [
      'A limit exists as a complex number only if it approaches a single finite $L \\in \\mathbb{C}$ independent of path.',
      'In (B), simplify $\\frac{z + \\bar{z}}{z - \\bar{z}} = \\frac{2x}{2iy} = -i\\frac{x}{y}$ and compare paths along $x = 0$ vs $y = x$.',
      'In (C), note $\\left|\\frac{1}{\\bar{z}} - 0\\right| = \\frac{1}{|z|} \\to 0$ as $|z| \\to \\infty$.'
    ],
    exp:
      '• <strong>(A)</strong> $|\\bar{z}| = |z| \\to \\infty$ (no finite limit).<br>' +
      '• <strong>(B)</strong> $\\frac{z + \\bar{z}}{z - \\bar{z}} = \\frac{2x}{2iy} = -i\\frac{x}{y}$ depends on the approach path ($0$ along $x = 0$; $-i$ along $y = x$).<br>' +
      '• <strong>(C) Exists:</strong> $\\left|\\frac{1}{\\bar{z}} - 0\\right| = \\frac{1}{|z|} \\to 0$ as $|z| \\to \\infty$, so $\\lim_{z\\to\\infty} \\frac{1}{\\bar{z}} = \\mathbf{0} \\in \\mathbb{C}$.<br>' +
      '• <strong>(D)</strong> $|1/z^3| \\to \\infty$ as $z \\to 0$.<br>' +
      '• <strong>(E)</strong> $|z^3 - z + 1| \\to \\infty$ as $z \\to \\infty$.'
  },
  {
    id: 'MA24-B10',
    numberLabel: 'B10',
    year: '24 Batch · July 2025',
    unit: 'Complex Variables · Algebra',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Fractions 6-Opt · Cartesian Form',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Write $\\displaystyle \\frac{1 - 2\\bar{z}}{z} + \\frac{1 - 2z}{\\bar{z}}$ in Cartesian form. The correct answer is given by',
    opts: [
      '$\\displaystyle \\frac{2(-2x^2 + x + 2y^2)}{x^2 + y^2} + i\\frac{2(-2x^2 - y + 2y^2)}{x^2 + y^2}$',
      '$\\displaystyle \\frac{2(-2x^2 - x + 2y^2)}{x^2 + y^2} + i\\frac{2(-2x^2 + y + 2y^2)}{x^2 + y^2}$',
      '$\\displaystyle \\frac{2(2x^2 + x - 2y^2)}{x^2 + y^2} + i\\frac{2(2x^2 - y + 2y^2)}{x^2 + y^2}$',
      '$\\displaystyle \\frac{2(2x^2 - x - 2y^2)}{x^2 + y^2} + i\\frac{2(2x^2 + y - 2y^2)}{x^2 + y^2}$',
      '$\\displaystyle \\frac{2(2x^2 + x - 2y^2)}{x^2 + y^2} - i\\frac{2(2x^2 + y - 2y^2)}{x^2 + y^2}$',
      'none of the above responses.'
    ],
    ans: 5,
    hints: [
      'Notice the two terms are complex conjugates of each other: $w = u + \\bar{u} = 2\\operatorname{Re}(u)$!',
      'Therefore the imaginary part MUST be identically $0$!',
      'Verify with $z = 1 + i$: $\\frac{1 - 2(1-i)}{1+i} + \\frac{1 - 2(1+i)}{1-i} = 1$ (purely real), whereas (A)–(E) all give non-zero imaginary parts.'
    ],
    exp:
      'Observe that the second term is the complex conjugate of the first, so the sum is <strong>purely real</strong>! Combining over $z\\bar{z} = x^2 + y^2$ with $z = x + iy$: ' +
      '$$\\frac{1 - 2\\bar{z}}{z} + \\frac{1 - 2z}{\\bar{z}} = \\frac{(z + \\bar{z}) - 2(z^2 + \\bar{z}^2)}{z\\bar{z}} = \\frac{2x - 4(x^2 - y^2)}{x^2 + y^2} = \\frac{2(-2x^2 + x + 2y^2)}{x^2 + y^2} + 0i.$$' +
      'Every choice (A)–(E) includes a non-zero imaginary part (e.g., at $z = 1 + i$, the true value is $1$, while (A) gives $1 - i$). Hence <strong>none of the above responses</strong> is correct.'
  },
  {
    id: 'MA24-B11',
    numberLabel: 'B11',
    year: '24 Batch · July 2025',
    unit: 'Calculus · Inverse Function Integration',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Display Integral · Inverse Function Identity (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Let $g$ be a one to one differentiable function on an open interval $I$. Then $J = g(I)$ is an open interval and the inverse function $g^{-1}$ is differentiable on $J$. Find the value of $$\\int_{a}^{b} x^2 g(x) + \\frac{1}{3} \\int_{g(a)}^{g(b)} [g^{-1}(u)]^3\\,du.$$',
    opts: [
      '$bg(b) - ag(a)$',
      '$3(b^2 g(b) - a^2 g(a))$',
      '$g(b) - g(a)$',
      '$[g(b) - g(a)]^3$',
      '$\\frac{1}{3} \\cdot (b^3 g(b) - a^3 g(b))$',
      'None of the given'
    ],
    ans: 5,
    hints: [
      'In the second integral, substitute $u = g(x)$ so $g^{-1}(u) = x$, $du = g\'(x)\\,dx$, and the limits change from $g(a) \\to g(b)$ to $a \\to b$.',
      'Combine both integrals into $\\int_a^b \\bigl(x^2 g(x) + \\frac{1}{3} x^3 g\'(x)\\bigr)\\,dx = \\int_a^b \\frac{d}{dx}\\bigl(\\frac{1}{3} x^3 g(x)\\bigr)\\,dx$.',
      'Inspect option (E) VERY carefully! It prints $a^3 g(b)$ instead of $a^3 g(a)$.'
    ],
    exp:
      'In the second integral, substitute $u = g(x)$ so $g^{-1}(u) = x$, $du = g\'(x)\\,dx$, and limits become $x = a$ to $x = b$ (<em>note: $dx$ is omitted in print on the first integral</em>): ' +
      '$$\\int_{a}^{b} x^2 g(x)\\,dx + \\frac{1}{3} \\int_{a}^{b} x^3 g\'(x)\\,dx = \\int_{a}^{b} \\frac{d}{dx}\\!\\left(\\frac{1}{3} x^3 g(x)\\right) dx = \\frac{1}{3}\\bigl(b^3 g(b) - a^3 g(a)\\bigr).$$' +
      'Check option (E) closely: it is printed as $\\frac{1}{3}\\cdot(b^3 g(b) - a^3 g(b))$ (with $g(b)$ instead of $g(a)$). Testing $g(x) = x, a = 1, b = 2$ gives exact value $5$, whereas (E) evaluates to $\\frac{14}{3} \\ne 5$. Therefore, strictly as printed, <strong>None of the given</strong> is correct (likely a printed exam typo in (E) where $a^3 g(a)$ was misprinted as $a^3 g(b)$).'
  },
  {
    id: 'MA24-B12',
    numberLabel: 'B12',
    year: '24 Batch · July 2025',
    unit: 'Complex Variables · Polynomials',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Statements · Polynomial Roots & Factors (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Consider the following statements about the equation $z^6 - 7z^2 + 6 = 0$.\n' +
      '(i) It has only two real solutions.\n' +
      '(ii) $-\\sqrt{2}$ is a solution of the equation.\n' +
      '(iii) $z^2 + 3$ is a factor of it.\n' +
      'Which of the above statements is true?',
    opts: [
      'Only (i).',
      'Only (i) and (ii).',
      'Only (iii).',
      'Only (ii) and (iii).',
      'All.',
      'None.'
    ],
    ans: 3,
    hints: [
      'Substitute $w = z^2$ to reduce the degree-6 equation to the cubic $w^3 - 7w + 6 = 0$.',
      'Notice $w = 1$ is a root, so factor $w^3 - 7w + 6 = (w - 1)(w - 2)(w + 3)$.',
      'Convert back to $z$: $(z^2 - 1)(z^2 - 2)(z^2 + 3) = 0$ has FOUR real solutions ($\\pm 1, \\pm\\sqrt{2}$) and two imaginary ones ($\\pm i\\sqrt{3}$).'
    ],
    exp:
      'Set $w = z^2$: $w^3 - 7w + 6 = (w - 1)(w^2 + w - 6) = (w - 1)(w - 2)(w + 3)$. Thus: ' +
      '$$z^6 - 7z^2 + 6 = (z^2 - 1)(z^2 - 2)(z^2 + 3) = 0.$$' +
      'The roots are $z = \\pm 1, \\pm\\sqrt{2}, \\pm i\\sqrt{3}$.<br>' +
      '• <strong>(i) False:</strong> There are <strong>four</strong> real solutions ($1, -1, \\sqrt{2}, -\\sqrt{2}$), not two.<br>' +
      '• <strong>(ii) True:</strong> $(-\\sqrt{2})^6 - 7(-\\sqrt{2})^2 + 6 = 8 - 14 + 6 = 0$.<br>' +
      '• <strong>(iii) True:</strong> $z^2 + 3$ is explicitly one of the factors.<br><br>' +
      'Therefore <strong>Only (ii) and (iii)</strong> are true.'
  },
  {
    id: 'MA24-B13',
    numberLabel: 'B13',
    year: '24 Batch · July 2025',
    unit: 'Riemann Integration · Properties',
    section: 'Section B · Multiple Choice',
    layoutTag: '5-Statement Riemann Properties (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Let $f$ be a Riemann integrable function on $[a, b]$. i.e. for any $\\varepsilon > 0, \\exists P$ a partition on $[a, b]$ s.t $U(f, P) - L(f, P) < \\varepsilon$.\n' +
      '(i) For $k > 0$, $\\sup\\{U(kf, P); P \\in \\mathcal{P}_{[a,b]}\\} = k\\sup\\{U(f, P); P \\in \\mathcal{P}_{[a,b]}\\}$\n' +
      '(ii) $\\sup\\{U(-f, P); P \\in \\mathcal{P}_{[a,b]}\\} = -\\inf\\{L(f, P); P \\in \\mathcal{P}_{[a,b]}\\}$\n' +
      '(iii) For any $\\varepsilon > 0, \\exists P \\in \\mathcal{P}_{[a,b]}$ s.t. $U(|f|, P) - L(|f|, P) < \\varepsilon$\n' +
      '(iv) For all $k \\in \\mathbb{R}$, for any $\\varepsilon > 0, \\exists P \\in \\mathcal{P}_{[a,b]}$ s.t. $U(kf, P) - L(kf, P) < \\varepsilon$\n' +
      '(v) For any $\\varepsilon > 0$, let $P \\in \\mathcal{P}_{[a,b]}$ be s.t. $U(f, P) - L(f, P) < \\varepsilon$. Then $U(f, Q) - L(f, Q) < \\varepsilon, \\forall Q \\in \\mathcal{P}_{[a,b]}$ with $Q \\subseteq P$.\n' +
      'Which of the following is/are true.',
    opts: [
      '(ii),(iii),(iv)',
      '(ii),(iii),(v)',
      '(i),(ii),(iii),(iv)',
      '(i),(ii),(iv),(v)',
      '(i),(ii),(iii),(iv)',
      'None of the given'
    ],
    ans: 2,
    hints: [
      'For $k > 0$, $U(kf, P) = kU(f, P)$ for every $P$; and for $-f$, $U(-f, P) = -L(f, P)$ so $\\sup_P U(-f, P) = -\\inf_P L(f, P)$.',
      'If $f$ is Riemann integrable, then both $|f|$ and $kf$ (for all $k \\in \\mathbb{R}$) are also Riemann integrable.',
      'Check the subset symbol in (v): refining $P$ requires $P \\subseteq Q$, NOT $Q \\subseteq P$ (coarsening increases $U - L$!).'
    ],
    exp:
      '• <strong>(i) True:</strong> For $k > 0$, $U(kf, P) = k U(f, P)$ for all $P$, so $\\sup_P U(kf, P) = k \\sup_P U(f, P)$ (both finite since $f$ is bounded).<br>' +
      '• <strong>(ii) True:</strong> Since $U(-f, P) = -L(f, P)$ for every $P$, $\\sup_P U(-f, P) = \\sup_P\\{-L(f, P)\\} = -\\inf_P L(f, P)$.<br>' +
      '• <strong>(iii) True:</strong> $|\\,|f(x)| - |f(y)|\\,| \\le |f(x) - f(y)|$ gives $U(|f|, P) - L(|f|, P) \\le U(f, P) - L(f, P) < \\varepsilon$, so $|f|$ is Riemann integrable.<br>' +
      '• <strong>(iv) True:</strong> $U(kf, P) - L(kf, P) = |k|\\bigl(U(f, P) - L(f, P)\\bigr)$, so $kf$ is Riemann integrable for all $k \\in \\mathbb{R}$.<br>' +
      '• <strong>(v) False:</strong> The inclusion is reversed: $Q \\subseteq P$ makes $Q$ <em>coarser</em> than $P$, which gives $U(f, Q) - L(f, Q) \\ge U(f, P) - L(f, P)$ (refinement requires $P \\subseteq Q$).<br><br>' +
      'Thus the true statements are <strong>(i), (ii), (iii), (iv)</strong>. <em>(Printed PDF anomaly: options (C) and (E) are both printed identically as “(i),(ii),(iii),(iv)” in the original paper.)</em>'
  },
  {
    id: 'MA24-B14',
    numberLabel: 'B14',
    year: '24 Batch · July 2025',
    unit: 'Vector Algebra',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Short Numeric 6-Opt · Vector Triple Product',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Suppose $\\underline{a} = 2\\underline{i} + 3\\underline{j} - \\underline{k}$, $\\underline{b} = -\\underline{i} + 2\\underline{j} - 4\\underline{k}$, and $\\underline{c} = \\underline{i} + \\underline{j} + \\underline{k}$. Then $(\\underline{a} \\times (\\underline{b} \\times \\underline{c})) \\cdot (\\underline{b} + \\underline{c})$ is',
    opts: ['$24$', '$-24$', '$36$', '$60$', '$72$', 'None of the above.'],
    ans: 4,
    hints: [
      'Use the BAC–CAB identity: $\\underline{a} \\times (\\underline{b} \\times \\underline{c}) = (\\underline{a}\\cdot\\underline{c})\\underline{b} - (\\underline{a}\\cdot\\underline{b})\\underline{c}$.',
      'Compute $\\underline{a}\\cdot\\underline{c} = 2 + 3 - 1 = 4$ and $\\underline{a}\\cdot\\underline{b} = -2 + 6 + 4 = 8$.',
      'Form $4\\underline{b} - 8\\underline{c} = (-12, 0, -24)$ and dot it with $\\underline{b} + \\underline{c} = (0, 3, -3)$.'
    ],
    exp:
      'Using the vector triple product identity $\\underline{a} \\times (\\underline{b} \\times \\underline{c}) = (\\underline{a}\\cdot\\underline{c})\\underline{b} - (\\underline{a}\\cdot\\underline{b})\\underline{c}$:<br>' +
      '• $\\underline{a}\\cdot\\underline{c} = (2)(1) + (3)(1) + (-1)(1) = 4$<br>' +
      '• $\\underline{a}\\cdot\\underline{b} = (2)(-1) + (3)(2) + (-1)(-4) = 8$<br>' +
      '$$\\underline{a} \\times (\\underline{b} \\times \\underline{c}) = 4(-1, 2, -4) - 8(1, 1, 1) = (-12, 0, -24).$$' +
      'Now $\\underline{b} + \\underline{c} = (0, 3, -3)$, so: ' +
      '$$(-12, 0, -24) \\cdot (0, 3, -3) = 0 + 0 + 72 = \\mathbf{72}.$$'
  },
  {
    id: 'MA24-B15',
    numberLabel: 'B15',
    year: '24 Batch · July 2025',
    unit: 'Ordinary Differential Equations',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Short Math 6-Opt · Wronskian at x = 0',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Let $y = \\zeta(x)$ and $y = \\eta(x)$ be solutions of $y\'\' - 3xy\' + \\cos x^2 y = 0$, such that $\\zeta(0) = 2, \\zeta\'(0) = 3$ and $\\eta(0) = 1, \\eta\'(0) = 4$. The value of Wronskian $W(\\zeta, \\eta)$ at $x = 0$ is',
    opts: ['$5$', '$0$', '$e$', '$e^2$', '$-5$', 'None of the above'],
    ans: 0,
    hints: [
      'Recall the definition of the Wronskian of two functions: $W(\\zeta, \\eta)(x) = \\begin{vmatrix} \\zeta(x) & \\eta(x) \\\\ \\zeta\'(x) & \\eta\'(x) \\end{vmatrix}$.',
      'Since you are asked for the value at $x = 0$, simply substitute the four given initial values directly.',
      'Compute $2(4) - 1(3) = 5$.'
    ],
    exp:
      'Evaluating the Wronskian directly at $x = 0$: ' +
      '$$W(\\zeta, \\eta)(0) = \\begin{vmatrix} \\zeta(0) & \\eta(0) \\\\ \\zeta\'(0) & \\eta\'(0) \\end{vmatrix} = \\begin{vmatrix} 2 & 1 \\\\ 3 & 4 \\end{vmatrix} = (2)(4) - (1)(3) = \\mathbf{5}.$$'
  },
  {
    id: 'MA24-B16',
    numberLabel: 'B16',
    year: '24 Batch · July 2025',
    unit: 'Linear Algebra · Vector Spaces',
    section: 'Section B · Multiple Choice',
    layoutTag: '6-Opt KaTeX Matrices · Linear Independence',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Which of the following sets of vectors is linearly independent?',
    opts: [
      '$\\left\\{\\begin{pmatrix}-2\\\\1\\\\1\\end{pmatrix}, \\begin{pmatrix}1\\\\4\\\\0\\end{pmatrix}, \\begin{pmatrix}3\\\\3\\\\-1\\end{pmatrix}\\right\\}$',
      '$\\left\\{\\begin{pmatrix}0\\\\0\\\\-2\\end{pmatrix}, \\begin{pmatrix}1\\\\1\\\\1\\end{pmatrix}, \\begin{pmatrix}1\\\\1\\\\0\\end{pmatrix}\\right\\}$',
      '$\\left\\{\\begin{pmatrix}3\\\\1\\\\0\\end{pmatrix}, \\begin{pmatrix}-1\\\\1\\\\1\\end{pmatrix}, \\begin{pmatrix}0\\\\4\\\\3\\end{pmatrix}\\right\\}$',
      '$\\left\\{\\begin{pmatrix}1\\\\0\\\\-1\\end{pmatrix}, \\begin{pmatrix}1\\\\-2\\\\3\\end{pmatrix}, \\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix}\\right\\}$',
      '$\\left\\{\\begin{pmatrix}-4\\\\1\\\\-2\\end{pmatrix}, \\begin{pmatrix}2\\\\0\\\\1\\end{pmatrix}, \\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix}\\right\\}$',
      'None of the above.'
    ],
    ans: 3,
    hints: [
      'Three vectors in $\\mathbb{R}^3$ are linearly independent iff the $3 \\times 3$ determinant formed by them is non-zero.',
      'Spot quick linear dependencies in (A) $v_2 - v_1 = v_3$, (B) $v_2 - v_3 = -\\frac{1}{2}v_1$, (C) $v_1 + 3v_2 = v_3$, and (E) $-2v_2 + v_3 = v_1$.',
      'Expand the determinant for (D) along the third column $(0, 1, 0)^T$ to get $-(1)(3 - (-1)) = -4 \\ne 0$.'
    ],
    exp:
      'Three vectors in $\\mathbb{R}^3$ are linearly independent iff their $3 \\times 3$ determinant is non-zero:<br>' +
      '• <strong>(A) Dependent:</strong> $v_2 - v_1 = v_3 \\implies \\det = 0$.<br>' +
      '• <strong>(B) Dependent:</strong> $v_1 + 2v_2 - 2v_3 = 0 \\implies \\det = 0$.<br>' +
      '• <strong>(C) Dependent:</strong> $v_1 + 3v_2 = v_3 \\implies \\det = 0$.<br>' +
      '• <strong>(D) Independent:</strong> Expanding along column 3: $$\\begin{vmatrix} 1 & 1 & 0 \\\\ 0 & -2 & 1 \\\\ -1 & 3 & 0 \\end{vmatrix} = -(1)\\begin{vmatrix} 1 & 1 \\\\ -1 & 3 \\end{vmatrix} = -(3 + 1) = -4 \\ne 0.$$' +
      '• <strong>(E) Dependent:</strong> $-2v_2 + v_3 = v_1 \\implies \\det = 0$.'
  },
  {
    id: 'MA24-B17',
    numberLabel: 'B17',
    year: '24 Batch · July 2025',
    unit: 'Riemann Integration · Darboux Integrals',
    section: 'Section B · Multiple Choice',
    layoutTag: '5-Statement Darboux Integrals (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Let $f$ be a Riemann integrable function on $[a, b]$. Which of the following is/are true\n' +
      '(i) $\\forall \\varepsilon\\;\\exists P \\in \\mathcal{P}_{[a,b]},\\; U(-f, P) - L(-f, P) < \\varepsilon$\n' +
      '(ii) $U(f, P) \\ge \\underline{\\int}_{a}^{b} f(x)\\,dx;\\; \\forall P \\in \\mathcal{P}_{[a,b]}$\n' +
      '(iii) $U(-f, P) \\ge -U(f, P);\\; \\forall P \\in \\mathcal{P}_{[a,b]}$\n' +
      '(iv) $U(-f, P) = -L(f, P);\\; \\forall P \\in \\mathcal{P}_{[a,b]}$\n' +
      '(v) For any $\\varepsilon > 0$, $\\exists P \\in \\mathcal{P}_{[a,b]}$, $L(f, P) \\ge \\underline{\\int}_{a}^{b} f(x)\\,dx - \\varepsilon$',
    opts: [
      '(i), (iii), (v)',
      '(i), (ii), (iii), (iv), (v)',
      '(i), (ii), (iii), (iv)',
      '(i), (ii), (iii)',
      '(i), (iii)',
      'None of the given'
    ],
    ans: 1,
    hints: [
      'Check (iv) first: on every subinterval, $\\sup(-f) = -\\inf(f)$, so $U(-f, P) = -L(f, P)$.',
      'Now check (iii) carefully using (iv): since $L(f, P) \\le U(f, P)$, multiplying by $-1$ reverses the inequality to $-L(f, P) \\ge -U(f, P)$!',
      'Check (ii) and (v) from $\\underline{\\int}_a^b f(x)\\,dx = \\sup_Q L(f, Q) \\le \\inf_Q U(f, Q) \\le U(f, P)$.'
    ],
    exp:
      'All five statements hold (with $\\varepsilon > 0$ standard in (i)):<br>' +
      '• <strong>(iv) True:</strong> $\\sup_{I_k}(-f) = -\\inf_{I_k}(f)$ on every subinterval, so $U(-f, P) = -L(f, P)$.<br>' +
      '• <strong>(i) True:</strong> Since $U(-f, P) - L(-f, P) = -L(f, P) - (-U(f, P)) = U(f, P) - L(f, P)$, $-f$ is Riemann integrable.<br>' +
      '• <strong>(ii) True:</strong> Every upper sum exceeds every lower sum, hence $U(f, P) \\ge \\sup_Q L(f, Q) = \\underline{\\int}_a^b f(x)\\,dx$.<br>' +
      '• <strong>(iii) True:</strong> Since $L(f, P) \\le U(f, P)$, negating gives $U(-f, P) = -L(f, P) \\ge -U(f, P)$.<br>' +
      '• <strong>(v) True:</strong> By the definition of supremum for $\\underline{\\int}_a^b f(x)\\,dx = \\sup_{P} L(f, P)$, for any $\\varepsilon > 0$ there exists $P$ with $L(f, P) > \\underline{\\int}_a^b f(x)\\,dx - \\varepsilon$.'
  },
  {
    id: 'MA24-B18',
    numberLabel: 'B18',
    year: '24 Batch · July 2025',
    unit: '3D Analytic Geometry · Planes',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Short Fractions 6-Opt · Angle Between Planes',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'What is an angle between two planes $3x - 4y + z = 2$ and $x + y + z = 1$?',
    opts: [
      '$\\frac{\\pi}{6}$',
      '$\\frac{\\pi}{4}$',
      '$\\frac{\\pi}{3}$',
      '$\\frac{5\\pi}{12}$',
      '$\\frac{\\pi}{2}$',
      'None of the above.'
    ],
    ans: 4,
    hints: [
      'Read off the normal vectors $\\underline{n}_1 = (3, -4, 1)$ and $\\underline{n}_2 = (1, 1, 1)$ from the coefficients of $x, y, z$.',
      'Compute their dot product $\\underline{n}_1 \\cdot \\underline{n}_2$.',
      'Zero dot product means the normals (and hence the planes) are orthogonal.'
    ],
    exp:
      'The normal vectors of the two planes are $\\underline{n}_1 = (3, -4, 1)$ and $\\underline{n}_2 = (1, 1, 1)$. Their dot product is: ' +
      '$$\\underline{n}_1 \\cdot \\underline{n}_2 = (3)(1) + (-4)(1) + (1)(1) = 3 - 4 + 1 = 0.$$' +
      'Hence $\\cos\\theta = 0 \\implies \\theta = \\mathbf{\\frac{\\pi}{2}}$.'
  },
  {
    id: 'MA24-B19',
    numberLabel: 'B19',
    year: '24 Batch · July 2025',
    unit: 'Linear Algebra · Eigenvalues',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Matrix + Statements · Symmetric Matrix (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Let $A = \\begin{pmatrix} 3 & 2 & 2 \\\\ 2 & 2 & 0 \\\\ 2 & 0 & 4 \\end{pmatrix}$. Consider the following statements.\n' +
      '(i) $A$ is orthogonally diagonalizable.\n' +
      '(ii) $A$ has three distinct eigenvalues.\n' +
      '(iii) $A$ is non-singular.\n' +
      'Which of the above statements is/are true?',
    opts: [
      '(i) only.',
      '(ii) only.',
      '(i) and (ii) only.',
      '(i) and (iii) only',
      'All.',
      'None.'
    ],
    ans: 2,
    hints: [
      'Notice $A^T = A$ (real symmetric): apply the Real Spectral Theorem to evaluate (i) immediately.',
      'Compute $\\det(A) = 3(8) - 2(8) + 2(-4) = 0$ to test (iii) and discover $\\lambda = 0$ is an eigenvalue.',
      'Use $\\operatorname{tr}(A) = 9$ and the sum of $2\\times 2$ principal minors ($8 + 8 + 2 = 18$) to factor the characteristic polynomial $-\\lambda(\\lambda^2 - 9\\lambda + 18) = 0$.'
    ],
    exp:
      '• <strong>(i) True:</strong> $A$ is real and symmetric ($A^T = A$), so by the Spectral Theorem $A$ is orthogonally diagonalizable.<br>' +
      '• <strong>(iii) False:</strong> $\\det(A) = 3(2\\cdot 4 - 0) - 2(2\\cdot 4 - 0) + 2(0 - 4) = 24 - 16 - 8 = 0$, so $A$ is <strong>singular</strong>.<br>' +
      '• <strong>(ii) True:</strong> With $\\operatorname{tr}(A) = 9$, sum of principal $2\\times 2$ minors $= 8 + 8 + 2 = 18$, and $\\det(A) = 0$: ' +
      '$$\\det(\\lambda I - A) = \\lambda^3 - 9\\lambda^2 + 18\\lambda = \\lambda(\\lambda - 3)(\\lambda - 6) = 0.$$' +
      'Thus $A$ has three distinct eigenvalues: $\\lambda = 0, 3, 6$.<br><br>' +
      'Hence <strong>(i) and (ii) only</strong> are true.'
  },
  {
    id: 'MA24-B20',
    numberLabel: 'B20',
    year: '24 Batch · July 2025',
    unit: 'Ordinary Differential Equations · Variation of Parameters',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Display ODE · Variation of Parameters (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Given the differential equation $$(x^2 - 1)y\'\' - 2xy\' + 2y = x^2 - 1,$$ with complementary solution $$y_c = c_1 x + c_2(1 + x^2).$$ Using the method of variation of parameters, the particular solution $y_p$ is:',
    opts: [
      '$y_p = -x^2 + x\\ln\\left|\\frac{1+x}{1-x}\\right| + \\frac{1}{2}(1 + x^2)\\ln(1 - x^2)$',
      '$y_p = x^2 + x\\ln\\left|\\frac{1-x}{1+x}\\right| - \\frac{1}{2}(1 + x^2)\\ln(1 - x^2)$',
      '$y_p = x\\ln\\left|\\frac{1+x}{1-x}\\right| + (1 + x^2)\\ln(1 - x^2)$',
      '$y_p = -x^2 + \\frac{1}{2}\\ln(1 - x^2)$',
      '$y_p = x^2 + \\ln(1 - x^2)$',
      'None of the above'
    ],
    ans: 0,
    hints: [
      'Divide by the leading coefficient $(x^2 - 1)$ to obtain standard form $y\'\' - \\frac{2x}{x^2-1}y\' + \\frac{2}{x^2-1}y = 1$, so $f(x) = 1$.',
      'Compute the Wronskian of $y_1 = x$ and $y_2 = 1 + x^2$: $W = 2x^2 - (1 + x^2) = x^2 - 1$.',
      'Integrate $u_1\' = \\frac{-(1+x^2)}{x^2-1} = -1 + \\frac{2}{1-x^2}$ and $u_2\' = \\frac{x}{x^2-1} = \\frac{-x}{1-x^2}$, then form $y_p = u_1 y_1 + u_2 y_2$.'
    ],
    exp:
      'Divide by $x^2 - 1$ to get standard form with forcing term $f(x) = 1$. With $y_1 = x$ and $y_2 = 1 + x^2$, the Wronskian is: ' +
      '$$W(y_1, y_2) = \\begin{vmatrix} x & 1 + x^2 \\\\ 1 & 2x \\end{vmatrix} = 2x^2 - (1 + x^2) = x^2 - 1.$$' +
      'By variation of parameters:<br>' +
      '$$u_1\' = \\frac{-y_2 f}{W} = -\\frac{1 + x^2}{x^2 - 1} = -1 + \\frac{2}{1 - x^2} \\implies u_1 = -x + \\ln\\left|\\frac{1 + x}{1 - x}\\right|,$$' +
      '$$u_2\' = \\frac{y_1 f}{W} = \\frac{x}{x^2 - 1} = \\frac{-x}{1 - x^2} \\implies u_2 = \\frac{1}{2}\\ln(1 - x^2) \\quad (|x| < 1).$$' +
      'Assembling $y_p = u_1 y_1 + u_2 y_2$: ' +
      '$$y_p = -x^2 + x\\ln\\left|\\frac{1 + x}{1 - x}\\right| + \\frac{1}{2}(1 + x^2)\\ln(1 - x^2).$$'
  },
  {
    id: 'MA24-B21',
    numberLabel: 'B21',
    year: '24 Batch · July 2025',
    unit: 'Vector Algebra · Dot Product',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Short Text/Math 6-Opt · Orthogonal Vectors',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Suppose $\\underline{a}$ and $\\underline{b}$ are two vectors in 3-space so that at least one vector is non-zero. Which of the following statements is always true if $|\\underline{a} + \\underline{b}| = |\\underline{a} - \\underline{b}|$?',
    opts: [
      '$|\\underline{a}| = |\\underline{b}|$',
      '$\\underline{a} = \\underline{b}$',
      '$\\underline{a} = \\underline{0}$ or $\\underline{b} = \\underline{0}$.',
      '$\\underline{a}$ and $\\underline{b}$ are perpendicular.',
      '$\\underline{a}$ and $\\underline{b}$ are parallel.',
      'None of the above.'
    ],
    ans: 3,
    hints: [
      'Square both sides of $|\\underline{a} + \\underline{b}| = |\\underline{a} - \\underline{b}|$ and expand using $|\\underline{u}|^2 = \\underline{u}\\cdot\\underline{u}$.',
      'Cancel $|\\underline{a}|^2$ and $|\\underline{b}|^2$ from both sides to isolate $\\underline{a}\\cdot\\underline{b}$.',
      'We obtain $4(\\underline{a}\\cdot\\underline{b}) = 0 \\iff \\underline{a}\\cdot\\underline{b} = 0$, which means the two vectors are perpendicular (orthogonal).'
    ],
    exp:
      'Squaring both sides: ' +
      '$$|\\underline{a} + \\underline{b}|^2 = |\\underline{a} - \\underline{b}|^2 \\iff |\\underline{a}|^2 + 2\\underline{a}\\cdot\\underline{b} + |\\underline{b}|^2 = |\\underline{a}|^2 - 2\\underline{a}\\cdot\\underline{b} + |\\underline{b}|^2 \\iff 4(\\underline{a}\\cdot\\underline{b}) = 0.$$' +
      'Thus $\\underline{a}\\cdot\\underline{b} = 0$, so <strong>$\\underline{a}$ and $\\underline{b}$ are perpendicular</strong> (orthogonal). (Note: the zero vector is orthogonal to every vector; taking $\\underline{a} = (1, 0, 0), \\underline{b} = (0, 2, 0)$ rules out (A), (B), (C), and (E).)'
  },
  {
    id: 'MA24-B22',
    numberLabel: 'B22',
    year: '24 Batch · July 2025',
    unit: 'Riemann Integration · Step Functions',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Piecewise Function · Infinite Geometric Series (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Let $$f(x) = \\begin{cases} \\dfrac{1}{4^n} & \\text{when } \\dfrac{1}{5^{n+1}} < x \\le \\dfrac{1}{5^n}, \\text{ where } n = 0, 1, 2, \\dots \\\\ 0 & \\text{if } x = 0. \\end{cases}$$ Find $\\displaystyle \\int_{0}^{1} f(x)\\,dx$ if it exists.',
    opts: [
      '$f(x)$ is not Riemann integrable.',
      '$\\frac{5}{16}$',
      '$\\frac{4}{21}$',
      '$0$.',
      '$\\frac{1}{4}$',
      'None of the above.'
    ],
    ans: 5,
    hints: [
      'Check monotonicity: $f$ is bounded and monotone increasing on $[0, 1]$, so it IS Riemann integrable.',
      'Compute the area of just the first step $n = 0$: on $(\\frac{1}{5}, 1]$, $f(x) = 1$, giving area $\\frac{4}{5} = 0.8$ — already larger than every fraction in (B)–(E)!',
      'Sum the geometric series $\\sum_{n=0}^{\\infty} \\frac{1}{4^n}\\left(\\frac{1}{5^n} - \\frac{1}{5^{n+1}}\\right) = \\frac{4}{5} \\sum_{n=0}^{\\infty} \\left(\\frac{1}{20}\\right)^n$.'
    ],
    exp:
      'Since $f$ is bounded and monotone increasing on $[0, 1]$, it is Riemann integrable. Summing the areas over the disjoint subintervals $\\left(\\frac{1}{5^{n+1}}, \\frac{1}{5^n}\\right]$ for $n = 0, 1, 2, \\dots$: ' +
      '$$\\int_{0}^{1} f(x)\\,dx = \\sum_{n=0}^{\\infty} \\frac{1}{4^n}\\left(\\frac{1}{5^n} - \\frac{1}{5^{n+1}}\\right) = \\frac{4}{5} \\sum_{n=0}^{\\infty} \\left(\\frac{1}{20}\\right)^n = \\frac{4}{5} \\cdot \\frac{1}{1 - \\frac{1}{20}} = \\frac{4}{5} \\cdot \\frac{20}{19} = \\mathbf{\\frac{16}{19}}.$$' +
      'Since $\\frac{16}{19} \\approx 0.842$ is not listed among (A)–(E), the answer is <strong>None of the above</strong>.'
  },
  {
    id: 'MA24-B23',
    numberLabel: 'B23',
    year: '24 Batch · July 2025',
    unit: 'Linear Algebra · Linear Systems',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Matrix System + Statements · Consistency (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'A system of linear equations in matrix form is given by $\\begin{pmatrix} 1 & 0 & 2 \\\\ 0 & 1 & 2 \\\\ 1 & 1 & p^2 - 3p \\end{pmatrix}\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} = \\begin{pmatrix} -2 \\\\ 1 \\\\ p \\end{pmatrix}$, where $p$ is a real number. Consider the following statements.\n' +
      '(i) The system is consistent when $p = -1$.\n' +
      '(ii) The system is consistent when $p = 1$.\n' +
      '(iii) The system is inconsistent when $p = 4$.\n' +
      'Which of the above statements is/are true?',
    opts: [
      'Only (i).',
      'Only (i) and (ii).',
      'Only (i) and (iii).',
      'Only (ii) and (iii).',
      'All.',
      'None.'
    ],
    ans: 4,
    hints: [
      'Perform the row operation $R_3 \\leftarrow R_3 - R_1 - R_2$ on the augmented matrix.',
      'Factor the resulting third row: $(p^2 - 3p - 4)z = p + 1 \\iff (p - 4)(p + 1)z = p + 1$.',
      'Test $p = -1$ ($0z = 0$, consistent), $p = 1$ ($-6z = 2$, consistent), and $p = 4$ ($0z = 5$, inconsistent).'
    ],
    exp:
      'Applying $R_3 \\leftarrow R_3 - R_1 - R_2$ to the augmented matrix: ' +
      '$$\\left(\\begin{array}{ccc|c} 1 & 0 & 2 & -2 \\\\ 0 & 1 & 2 & 1 \\\\ 0 & 0 & p^2 - 3p - 4 & p + 1 \\end{array}\\right)$$' +
      'Since $p^2 - 3p - 4 = (p - 4)(p + 1)$, the third equation is $(p - 4)(p + 1)z = p + 1$:<br>' +
      '• <strong>(i) True ($p = -1$):</strong> Gives $0\\cdot z = 0$ (infinitely many solutions $\\implies$ consistent).<br>' +
      '• <strong>(ii) True ($p = 1$):</strong> Gives $-6z = 2$ (unique solution $z = -1/3 \\implies$ consistent).<br>' +
      '• <strong>(iii) True ($p = 4$):</strong> Gives $0\\cdot z = 5$ (contradiction $\\implies$ inconsistent).<br><br>' +
      'Therefore <strong>All</strong> three statements are true.'
  },
  {
    id: 'MA24-B24',
    numberLabel: 'B24',
    year: '24 Batch · July 2025',
    unit: 'Linear Algebra · Determinants',
    section: 'Section B · Multiple Choice',
    layoutTag: '6-Opt KaTeX Determinants · Row/Column Operations',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Suppose $\\begin{vmatrix} a & d & g \\\\ b & e & h \\\\ c & f & i \\end{vmatrix} = 5$. Which of the following expressions is false?',
    opts: [
      '$\\begin{vmatrix} d & g & a \\\\ e & h & b \\\\ f & i & c \\end{vmatrix} = 5$',
      '$\\begin{vmatrix} a & b & c \\\\ d & e & f \\\\ g & h & i \\end{vmatrix} = 5$',
      '$\\begin{vmatrix} a & b & c \\\\ g & h & i \\\\ d & e & f \\end{vmatrix} = 5$',
      '$\\begin{vmatrix} d + a - g & g & a \\\\ e + b - h & h & b \\\\ f + c - i & i & c \\end{vmatrix} = 5$',
      '$\\begin{vmatrix} 2a & 2d & 2g \\\\ 2b & 2e & 2h \\\\ 2c & 2f & 2i \\end{vmatrix} = 40$',
      'All the expressions are true.'
    ],
    ans: 2,
    hints: [
      'Remember: transposing leaves $\\det$ unchanged, scaling all 3 rows by $2$ multiplies $\\det$ by $2^3 = 8$, and a cyclic shift of 3 columns takes 2 swaps ($(-1)^2 = +1$).',
      'Adding multiples of columns 2 and 3 to column 1 in (D) does not change the determinant.',
      'Compare (B) and (C): (C) swaps rows 2 and 3 of the transpose, which flips the sign from $+5$ to $-5$!'
    ],
    exp:
      'Let $M = \\begin{pmatrix} a & d & g \\\\ b & e & h \\\\ c & f & i \\end{pmatrix}$ with $\\det(M) = 5$:<br>' +
      '• <strong>(A) True:</strong> Cyclic shift of columns $(C_2, C_3, C_1)$ requires 2 swaps, so $\\det = (-1)^2(5) = 5$.<br>' +
      '• <strong>(B) True:</strong> $\\det(M^T) = \\det(M) = 5$.<br>' +
      '• <strong>(C) False:</strong> Swapping rows 2 and 3 of $M^T$ negates the determinant, giving <strong>$-5 \\ne 5$</strong>.<br>' +
      '• <strong>(D) True:</strong> Replacing $C_1$ by $C_1 + C_3 - C_2$ in (A) leaves the determinant equal to $5$.<br>' +
      '• <strong>(E) True:</strong> $\\det(2M) = 2^3 \\det(M) = 8 \\times 5 = 40$.'
  },
  {
    id: 'MA24-B25',
    numberLabel: 'B25',
    year: '24 Batch · July 2025',
    unit: 'Improper Integrals',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Tall Integrals · Convergence Tests (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Which of the following improper integrals converge\n' +
      '(i) $\\displaystyle \\int_{0}^{\\pi/4} \\frac{dx}{\\sqrt{\\tan x}}$\n' +
      '(ii) $\\displaystyle \\int_{e^3}^{\\infty} \\frac{dx}{x \\log\\log(x)}$\n' +
      '(iii) $\\displaystyle \\int_{0}^{1} \\frac{\\operatorname{cosec}(x)}{x}\\,dx$',
    opts: [
      'only (i) and (ii)',
      'only (ii) and (iii)',
      'only (i)',
      'only (i) and (iii)',
      'All the three integrals',
      'None of the above'
    ],
    ans: 2,
    hints: [
      'In (i), near $x = 0^+$, $\\tan x \\sim x$, so $\\frac{1}{\\sqrt{\\tan x}} \\sim x^{-1/2}$ ($p = 1/2 < 1$).',
      'In (ii), substitute $u = \\log x$ ($du = dx/x$) to obtain $\\int_3^\\infty \\frac{du}{\\log u}$ and compare with $\\frac{1}{u}$.',
      'In (iii), near $x = 0^+$, $\\frac{\\operatorname{cosec}(x)}{x} = \\frac{1}{x\\sin x} \\sim \\frac{1}{x^2}$ ($p = 2 \\ge 1$).'
    ],
    exp:
      '• <strong>(i) Converges:</strong> Only singularity is at $x = 0^+$, where $\\frac{1}{\\sqrt{\\tan x}} \\sim \\frac{1}{x^{1/2}}$. Since $p = \\frac{1}{2} < 1$, it converges by limit comparison.<br>' +
      '• <strong>(ii) Diverges:</strong> Put $u = \\log x$ ($du = dx/x$): $\\int_{e^3}^{\\infty} \\frac{dx}{x\\log\\log x} = \\int_3^\\infty \\frac{du}{\\log u}$. Since $\\log u < u$ for $u \\ge 3$, $\\frac{1}{\\log u} > \\frac{1}{u}$, and $\\int_3^\\infty \\frac{du}{u} = \\infty$.<br>' +
      '• <strong>(iii) Diverges:</strong> As $x \\to 0^+$, $\\frac{\\operatorname{cosec}(x)}{x} = \\frac{1}{x\\sin x} \\sim \\frac{1}{x^2}$. Since $p = 2 \\ge 1$, $\\int_0^1 x^{-2}\\,dx$ diverges.<br><br>' +
      'Hence <strong>only (i)</strong> converges.'
  },
  {
    id: 'MA24-B26',
    numberLabel: 'B26',
    year: '24 Batch · July 2025',
    unit: 'Linear Algebra · Row Reduction',
    section: 'Section B · Multiple Choice',
    layoutTag: '6-Opt KaTeX Matrices · RREF',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Let $A = \\begin{pmatrix} 0 & 1 & 1 & 0 \\\\ 0 & 0 & 0 & 3 \\\\ 1 & -3 & -4 & 0 \\end{pmatrix}$. Then the row-reduced echelon form of $A$ is given by',
    opts: [
      '$\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & -1 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}$',
      '$\\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}$',
      '$\\begin{pmatrix} 1 & 0 & -1 & 0 \\\\ 0 & 1 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}$',
      '$\\begin{pmatrix} 1 & 0 & 1 & 1 \\\\ 0 & 1 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}$',
      '$\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}$',
      'none of the above.'
    ],
    ans: 2,
    hints: [
      'Reorder the rows so the leading $1$ in column 1 is Row 1, the leading $1$ in column 2 is Row 2, and the $(0, 0, 0, 3)$ row is Row 3.',
      'Scale Row 3 by $1/3$ to get $(0, 0, 0, 1)$.',
      'Eliminate the $-3$ in Row 1 via $R_1 \\leftarrow R_1 + 3R_2$: check entry $(1, 3) = -4 + 3(1) = -1$.'
    ],
    exp:
      'Reorder rows ($R_1 \\leftrightarrow R_3$, then $R_2 \\leftrightarrow R_3$) and divide $R_3$ by $3$: ' +
      '$$\\begin{pmatrix} 1 & -3 & -4 & 0 \\\\ 0 & 1 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix} \\xrightarrow{R_1 \\leftarrow R_1 + 3R_2} \\begin{pmatrix} 1 & 0 & -1 & 0 \\\\ 0 & 1 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}.$$'
  },
  {
    id: 'MA24-B27',
    numberLabel: 'B27',
    year: '24 Batch · July 2025',
    unit: 'Linear Algebra · Inverse & Cayley–Hamilton',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Matrix + Statements · Inverse & Cayley–Hamilton (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Let $A = \\begin{pmatrix} 0 & 0 & 2 \\\\ 0 & -2 & 0 \\\\ 2 & 0 & 3 \\end{pmatrix}$. Consider the following statements.\n' +
      '(i) $A^{-1} = \\frac{1}{4}\\begin{pmatrix} -3 & 0 & 2 \\\\ 0 & -2 & 0 \\\\ 2 & 0 & 0 \\end{pmatrix}$\n' +
      '(ii) $A^2 - A - 10I = 8A^{-1}$ where $I$ is the identity matrix of order 3.\n' +
      '(iii) $|A^{-1}| = \\frac{1}{4}$\n' +
      'Which of the above statements is/are true?',
    opts: [
      '(i) only.',
      '(i) and (ii) only.',
      '(i) and (iii) only.',
      '(ii) and (iii) only.',
      'All.',
      'None.'
    ],
    ans: 1,
    hints: [
      'Check (iii) immediately by computing $|A|$ along row 2: $|A| = (-2)(0 - 4) = 8$, so $|A^{-1}| = 1/8$, not $1/4$.',
      'Verify (i) directly by multiplying $A$ by the candidate $A^{-1}$ and checking that you get $I$.',
      'For (ii), compute the characteristic polynomial $\\det(\\lambda I - A) = (\\lambda + 2)(\\lambda^2 - 3\\lambda - 4) = \\lambda^3 - \\lambda^2 - 10\\lambda - 8$ and apply Cayley–Hamilton.'
    ],
    exp:
      '• <strong>(i) True:</strong> Multiplying directly gives $A \\cdot \\frac{1}{4}\\begin{pmatrix}-3&0&2\\\\0&-2&0\\\\2&0&0\\end{pmatrix} = \\frac{1}{4}\\begin{pmatrix}4&0&0\\\\0&4&0\\\\0&0&4\\end{pmatrix} = I$.<br>' +
      '• <strong>(ii) True:</strong> The characteristic polynomial is: ' +
      '$$\\det(\\lambda I - A) = (\\lambda + 2)(\\lambda(\\lambda - 3) - 4) = \\lambda^3 - \\lambda^2 - 10\\lambda - 8.$$' +
      'By Cayley–Hamilton, $A^3 - A^2 - 10A - 8I = 0$. Multiplying by $A^{-1}$ yields $A^2 - A - 10I = 8A^{-1}$.<br>' +
      '• <strong>(iii) False:</strong> $|A| = (-2)(0 - 4) = 8 \\implies |A^{-1}| = \\frac{1}{|A|} = \\frac{1}{8} \\ne \\frac{1}{4}$.<br><br>' +
      'Hence <strong>(i) and (ii) only</strong> are true.'
  },
  {
    id: 'MA24-B28',
    numberLabel: 'B28',
    year: '24 Batch · July 2025',
    unit: '3D Analytic Geometry · Straight Lines',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Line Pairs 6-Opt · Skew Lines',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Which of the following pairs of straight lines $l_1$ and $l_2$ are skew-lines?',
    opts: [
      '$l_1 : \\frac{x - 2}{3} = \\frac{y + 1}{4} = \\frac{z + 5}{-2}$ and $l_2 : \\frac{5 - x}{3} = \\frac{y + 1}{-4} = \\frac{z}{2}$',
      '$l_1 : \\frac{x - 2}{3} = \\frac{y + 1}{4} = \\frac{z + 5}{-2}$ and $l_2 : \\frac{x - 2}{6} = y + 1 = z + 5$',
      '$l_1 : \\frac{x - 1}{2} = y = 2 - z$ and $l_2 : 3 - x = \\frac{y - 1}{2} = \\frac{z - 1}{3}$',
      '$l_1 : \\{(x, y, z) \\mid x, y, z \\in \\mathbb{R}, x = y = 0\\}$ and $l_2 : \\{(x, y, z) \\mid x, y, z \\in \\mathbb{R}, x = z = 0\\}$',
      '$l_1 : \\{(x, y, 2z) \\mid x, y, z \\in \\mathbb{R}, x = y = 0\\}$ and $l_2 : \\{(x, y, z + 1) \\mid x, y, z \\in \\mathbb{R}, x = y = 0\\}$',
      'All the pairs are non-skew lines.'
    ],
    ans: 5,
    hints: [
      'Two lines in $\\mathbb{R}^3$ are skew iff they are NEITHER parallel NOR intersecting.',
      'Check (A) direction vectors carefully ($\\frac{5-x}{3} = \\frac{x-5}{-3} \\Rightarrow \\underline{d}_2 = -\\underline{d}_1$, parallel), (B) common point $(2, -1, -5)$, (D) origin $(0,0,0)$, (E) both are the $z$-axis.',
      'Do not skip checking (C) algebraically! Test the point $(3, 1, 1)$ in both $l_1$ and $l_2$.'
    ],
    exp:
      'Skew lines must be neither parallel nor intersecting. Checking all five pairs:<br>' +
      '• <strong>(A) Parallel:</strong> $\\underline{d}_1 = (3, 4, -2)$ and $\\underline{d}_2 = (-3, -4, 2) = -\\underline{d}_1$.<br>' +
      '• <strong>(B) Intersecting:</strong> Both pass through $(2, -1, -5)$.<br>' +
      '• <strong>(C) Intersecting:</strong> Parametrizing $l_1 = (1+2t, t, 2-t)$ and $l_2 = (3-s, 1+2s, 1+3s)$ gives $t = 1, s = 0$, intersecting at <strong>$(3, 1, 1)$</strong>.<br>' +
      '• <strong>(D) Intersecting:</strong> The $z$-axis and $y$-axis intersect at $(0, 0, 0)$.<br>' +
      '• <strong>(E) Coincident:</strong> Both sets equal the entire $z$-axis $\\{(0, 0, w) : w \\in \\mathbb{R}\\}$.<br><br>' +
      'Therefore <strong>All the pairs are non-skew lines</strong>.'
  },
  {
    id: 'MA24-B29',
    numberLabel: 'B29',
    year: '24 Batch · July 2025',
    unit: 'Riemann Integration · Theorems',
    section: 'Section B · Multiple Choice',
    layoutTag: '4-Statement Riemann Integrability (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Which of the followings are true\n' +
      '(i) Let $f : [a, b] \\to \\mathbb{R}$. $f$ is integrable if and only if $|f|$ and $f^n$ is integrable for any positive integer $n$\n' +
      '(ii) $f(x)$ is Riemann integrable on $[0, 1]$, where, $f(x) = \\begin{cases} \\frac{1}{q} & \\text{if } x = \\frac{p}{q}, \\text{ where } p, q \\in \\mathbb{N} \\\\ 0 & \\text{if } x \\text{ is irrational.} \\end{cases}$\n' +
      '(iii) Let $f : [a, b] \\to \\mathbb{R}$ be a Riemann integrable function. Suppose that $\\{f_n\\}$ is a sequence of Riemann integrable functions on $[a, b]$ and $f_n \\to f$ pointwise. If $\\exists M > 0$ such that $|f_n| \\le M$ for all $n$, and all $x \\in [a, b]$, then $\\displaystyle \\lim_{n\\to\\infty} \\int_a^b f_n(x)\\,dx = \\int_a^b f(x)$.\n' +
      '(iv) $f$ is integrable on $[0, m]$, where $f(x) = \\begin{cases} x & \\text{if } x = 0, 1, 2, \\dots m \\text{ where } m \\in \\mathbb{N} \\\\ 1 & \\text{otherwise} \\end{cases}$',
    opts: [
      'Only (ii) and (iv).',
      'Only (ii) and (iii).',
      'only (ii), (iii), and (iv).',
      'Only (i) and (iv).',
      'All the given statements',
      'None of the given.'
    ],
    ans: 2,
    hints: [
      'Test the converse in (i) for an even exponent such as $n = 2$ using $f(x) = 1$ on $\\mathbb{Q}$ and $-1$ on $\\mathbb{R}\\setminus\\mathbb{Q}$: both $|f| = 1$ and $f^2 = 1$ are integrable while $f$ is not!',
      'Recognize (ii) as Thomae’s (popcorn) function, which is Riemann integrable on $[0, 1]$ with integral $0$, and (iv) as a bounded function with only finitely many discontinuities ($m + 1$ points).',
      'Recognize (iii) as Arzelà’s Bounded Convergence Theorem for the Riemann integral (where $f$ is explicitly given to be Riemann integrable).'
    ],
    exp:
      '• <strong>(i) False:</strong> For a given positive integer $n$ (such as any even $n = 2, 4, \\dots$), the “if and only if” fails: $f(x) = 1$ ($x \\in \\mathbb{Q}$), $-1$ ($x \\notin \\mathbb{Q}$) satisfies $|f| \\equiv 1$ and $f^2 \\equiv 1$ (both integrable), yet $f$ is not Riemann integrable. <em>(Note: only under a narrow reading scoping $\\forall n \\in \\mathbb{Z}^+$ strictly inside the RHS would $n = 1$ trivially force $f^1 = f$ integrable; the exam tests the false converse for even $n$.)</em><br>' +
      '• <strong>(ii) True:</strong> Thomae’s function (with $p/q$ in lowest terms) is continuous at every irrational point and Riemann integrable on $[0, 1]$ with $\\int_0^1 f = 0$.<br>' +
      '• <strong>(iii) True:</strong> This is <strong>Arzelà’s Bounded Convergence Theorem</strong> for the Riemann integral (uniformly bounded sequence of Riemann integrable functions converging pointwise to a Riemann integrable $f$; <em>note $dx$ is omitted on the RHS in print</em>).<br>' +
      '• <strong>(iv) True:</strong> $f$ is bounded on $[0, m]$ and differs from the constant $1$ at only finitely many points ($0, 1, \\dots, m$), hence is Riemann integrable (with integral $m$).<br><br>' +
      'Hence <strong>only (ii), (iii), and (iv)</strong> are true.'
  },
  {
    id: 'MA24-B30',
    numberLabel: 'B30',
    year: '24 Batch · July 2025',
    unit: 'Ordinary Differential Equations · First-Order ODEs',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Display ODE · Homogeneous Substitution (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Solve the differential equation: $$x\\cos\\left(\\frac{y}{x}\\right)(y\\,dx + x\\,dy) = y\\sin\\left(\\frac{y}{x}\\right)(x\\,dy - y\\,dx)$$ Which of the following is the general solution?',
    opts: [
      '$y\\sin\\left(\\frac{y}{x}\\right) = Cx$',
      '$y\\cos\\left(\\frac{y}{x}\\right) = \\frac{C}{x}$',
      '$e^{y/x}\\cos\\left(\\frac{y}{x}\\right) = C$',
      '$\\ln\\left|\\frac{y}{x}\\right| = C\\sec\\left(\\frac{y}{x}\\right)$',
      '$x^2\\tan\\left(\\frac{y}{x}\\right) = Cy$',
      'None of the given'
    ],
    ans: 1,
    hints: [
      'Recognize the exact differentials $y\\,dx + x\\,dy = d(xy)$ and $x\\,dy - y\\,dx = x^2\\,d(y/x)$ (or substitute $y = vx$).',
      'Divide both sides by $x$ (or separate $x$ and $v = y/x$): $\\cos(y/x)\\,d(xy) = xy\\sin(y/x)\\,d(y/x)$.',
      'Move everything to one side: $\\cos(y/x)\\,d(xy) + (xy)\\,d\\bigl(\\cos(y/x)\\bigr) = d\\bigl(xy\\cos(y/x)\\bigr) = 0$.'
    ],
    exp:
      'Using $y\\,dx + x\\,dy = d(xy)$ and $x\\,dy - y\\,dx = x^2\\,d(y/x)$, divide the equation by $x$: ' +
      '$$\\cos\\left(\\frac{y}{x}\\right) d(xy) = xy\\sin\\left(\\frac{y}{x}\\right) d\\left(\\frac{y}{x}\\right) = -xy\\,d\\!\\left(\\cos\\left(\\frac{y}{x}\\right)\\right).$$' +
      'Rearranging gives an exact differential: ' +
      '$$d\\!\\left(xy\\cos\\left(\\frac{y}{x}\\right)\\right) = 0 \\implies xy\\cos\\left(\\frac{y}{x}\\right) = C \\iff \\mathbf{y\\cos\\left(\\frac{y}{x}\\right) = \\frac{C}{x}}.$$'
  },
  {
    id: 'MA24-B31',
    numberLabel: 'B31',
    year: '24 Batch · July 2025',
    unit: '3D Analytic Geometry · Planes',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Short Math 6-Opt · Equation of a Plane',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'The equation of the plane that passes through $(-3, 0, 4)$ and perpendicular to $5\\underline{i} - 2\\underline{j} + 7\\underline{k}$ is',
    opts: [
      '$5x - 2y + 7z = 13$',
      '$5x + 2y + 7z = 13$',
      '$5x - 2y + 7z = 18$',
      '$5x + 2y + 7z = 18$',
      '$5x - 2y + 7z = 6$',
      'None of the above.'
    ],
    ans: 0,
    hints: [
      'A plane perpendicular to $\\underline{n} = (5, -2, 7)$ has equation $5x - 2y + 7z = d$.',
      'Substitute the given point $(-3, 0, 4)$ to find $d$.',
      'Compute $5(-3) - 2(0) + 7(4) = -15 + 28 = 13$.'
    ],
    exp:
      'With normal vector $\\underline{n} = (5, -2, 7)$ and point $(-3, 0, 4)$: ' +
      '$$5(x + 3) - 2(y - 0) + 7(z - 4) = 0 \\implies 5x - 2y + 7z = -15 + 28 = \\mathbf{13}.$$'
  },
  {
    id: 'MA24-B32',
    numberLabel: 'B32',
    year: '24 Batch · July 2025',
    unit: 'Linear Algebra · Symmetric Matrices',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Long Text 6-Opt · Real Matrix Properties',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Which of the following is always true for a matrix with real entries?',
    opts: [
      'If it is symmetric, then its eigenvalues are distinct.',
      'If it is diagonalizable, then its eigenvalues are distinct.',
      'If it is symmetric, then its eigenvalues are either real or purely imaginary.',
      'If $0$ is an eigenvalue of the matrix, then it is not diagonalizable.',
      'If it is symmetric, then it is orthogonally diagonalizable.',
      'None of the above.'
    ],
    ans: 4,
    hints: [
      'Use the identity matrix $I_2$ to refute (A) and (B), and the zero matrix $0_2$ (or $\\operatorname{diag}(0, 1)$) to refute (D).',
      'Recall the eigenvalues of a real symmetric matrix are ALWAYS real (purely imaginary eigenvalues belong to skew-symmetric matrices).',
      'Recall the Real Spectral Theorem: every real symmetric matrix is orthogonally diagonalizable.'
    ],
    exp:
      '• <strong>(A) &amp; (B) False:</strong> The identity matrix $I_2$ is real, symmetric, and diagonalizable, yet has repeated eigenvalue $1$.<br>' +
      '• <strong>(C) Distractor:</strong> Every eigenvalue of a real symmetric matrix is strictly <em>real</em> (nonzero purely imaginary eigenvalues occur for real <em>skew-symmetric</em> matrices, not symmetric ones).<br>' +
      '• <strong>(D) False:</strong> $\\operatorname{diag}(0, 1)$ has eigenvalue $0$ and is already diagonal (hence diagonalizable).<br>' +
      '• <strong>(E) True (Real Spectral Theorem):</strong> Every real symmetric matrix $A = A^T$ is <strong>orthogonally diagonalizable</strong> ($A = Q\\Lambda Q^T$ with $Q$ orthogonal).'
  },
  {
    id: 'MA24-B33',
    numberLabel: 'B33',
    year: '24 Batch · July 2025',
    unit: 'Beta & Gamma Functions',
    section: 'Section B · Multiple Choice',
    layoutTag: '4-Statement Beta & Gamma Properties (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Which of the following statements are true?\n' +
      '(i) $\\beta(m, n) \\in \\mathbb{Q}^c$ if and only if $m, n \\in \\mathbb{Z}^+$\n' +
      '(ii) $\\Gamma(n) \\in \\mathbb{Q}$ if and only if $n \\in \\mathbb{Z}^+$\n' +
      '(iii) $\\beta(m, n) = \\Gamma(n)$ if and only if $m = n = 1$\n' +
      '(iv) $\\beta\\left(\\frac{1}{3}, \\frac{2}{3}\\right) = \\frac{2\\pi}{\\sqrt{3}}$',
    opts: [
      'Only (i) is correct',
      'Only (iii) is correct',
      '(i) and (ii) are correct',
      '(iii) and (iv) are correct',
      'All are correct',
      'None of the given'
    ],
    ans: 5,
    hints: [
      'Check (i): $\\mathbb{Q}^c$ denotes the irrational numbers, whereas for $m, n \\in \\mathbb{Z}^+$, $\\beta(m, n) = \\frac{(m-1)!(n-1)!}{(m+n-1)!} \\in \\mathbb{Q}$ (rational!).',
      'Check (ii) and (iii) using continuity of $\\Gamma(x)$ on $(0, \\infty)$: $\\Gamma$ is NOT one-to-one (it decreases on $(0, 1.46)$ and increases on $(1.46, \\infty)$) and takes every rational value $> 0.886$ at non-integer $x$!',
      'Check (iv) by Euler’s reflection formula: $\\beta(p, 1-p) = \\frac{\\pi}{\\sin(p\\pi)}$ at $p = 1/3$.'
    ],
    exp:
      '• <strong>(i) False:</strong> For $m, n \\in \\mathbb{Z}^+$, $\\beta(m, n) = \\frac{(m-1)!(n-1)!}{(m+n-1)!} \\in \\mathbb{Q}$ (rational), NOT in $\\mathbb{Q}^c$ (irrational).<br>' +
      '• <strong>(ii) False:</strong> Although $n \\in \\mathbb{Z}^+ \\implies \\Gamma(n) = (n-1)! \\in \\mathbb{Q}$, the converse fails: by the Intermediate Value Theorem on $[2, 3]$, $\\Gamma$ is continuous with $\\Gamma(2) = 1$ and $\\Gamma(3) = 2$, so $\\Gamma(x) = \\frac{3}{2} \\in \\mathbb{Q}$ for some non-integer $x \\in (2, 3)$.<br>' +
      '• <strong>(iii) False (over $\\mathbb{R}^+$):</strong> $\\beta(m, n) = \\frac{\\Gamma(m)\\Gamma(n)}{\\Gamma(m+n)} = \\Gamma(n) \\iff \\Gamma(m) = \\Gamma(m + n)$. Because $\\Gamma$ decreases from $+\\infty$ to $\\approx 0.8856$ on $(0, 1.4616)$ and increases to $+\\infty$ thereafter, there are infinitely many positive real solutions (e.g., $m = 0.5, n \\approx 2.36515$ satisfies $\\Gamma(0.5) = \\Gamma(2.86515) = \\sqrt{\\pi}$). <em>(Only if $m, n$ were implicitly restricted to $\\mathbb{Z}^+$ would $(m-1)! = (m+n-1)!$ force $m = n = 1$, which would yield option (D).)</em><br>' +
      '• <strong>(iv) True:</strong> By Euler’s reflection formula, $$\\beta\\left(\\frac{1}{3}, \\frac{2}{3}\\right) = \\Gamma\\left(\\frac{1}{3}\\right)\\Gamma\\left(\\frac{2}{3}\\right) = \\frac{\\pi}{\\sin(\\pi/3)} = \\frac{2\\pi}{\\sqrt{3}}.$$' +
      'Since <strong>only (iv)</strong> holds unconditionally and “Only (iv) is correct” is not among (A)–(E), the strictly correct choice is <strong>None of the given</strong>.'
  },
  {
    id: 'MA24-B34',
    numberLabel: 'B34',
    year: '24 Batch · July 2025',
    unit: 'Riemann Integration · Integral Bounds',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Display Inequality · Integral Bounds (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Find $M$ and $N$ such that, $$M \\le \\int_{0}^{1} \\frac{e^x}{1 + x^2}\\,dx \\le N.$$',
    opts: [
      '$M = 1, N = e$',
      '$M = 1, N = \\frac{e\\pi}{4}$',
      '$M = \\frac{1}{2}, N = \\frac{e}{2}$',
      '$M = \\frac{1}{2}, N = e$',
      '$M = 0, N = e$',
      'None of the above'
    ],
    ans: 3,
    hints: [
      'On $[0, 1]$, bound numerator and denominator separately: $1 \\le e^x \\le e$ and $1 \\le 1 + x^2 \\le 2$.',
      'Divide to get the standard elementary pointwise bound $\\frac{1}{2} \\le \\frac{e^x}{1+x^2} \\le e$, then integrate over $[0, 1]$ of length $1$.',
      'Note: differentiating $f(x) = \\frac{e^x}{1+x^2}$ gives $f\'(x) = \\frac{e^x(1-x)^2}{(1+x^2)^2} \\ge 0$, so the exact min-max bounds are even tighter ($1 \\le f(x) \\le e/2$) and the actual integral is $\\approx 1.2707$.'
    ],
    exp:
      '<strong>Standard elementary bound (Option D):</strong><br>' +
      'For all $x \\in [0, 1]$, $1 \\le e^x \\le e$ and $1 \\le 1 + x^2 \\le 2 \\implies \\frac{1}{2} \\le \\frac{1}{1+x^2} \\le 1$. Multiplying gives: ' +
      '$$\\frac{1}{2} \\le \\frac{e^x}{1 + x^2} \\le e \\implies \\frac{1}{2} \\le \\int_{0}^{1} \\frac{e^x}{1 + x^2}\\,dx \\le e,$$' +
      'giving <strong>$M = \\frac{1}{2}, N = e$</strong>.<br><br>' +
      '<em>Printed exam anomaly note:</em> Differentiating $f(x) = \\frac{e^x}{1+x^2}$ shows $f\'(x) = \\frac{e^x(1-x)^2}{(1+x^2)^2} \\ge 0$ on $[0, 1]$, so the exact minimum and maximum of $f$ are $f(0) = 1$ and $f(1) = \\frac{e}{2} \\approx 1.359$, and numerically $\\int_0^1 \\frac{e^x}{1+x^2}\\,dx \\approx 1.2707$. Because the question does not specify “sharpest” bounds (nor list $(1, e/2)$), <strong>all five pairs (A)–(E) actually satisfy the stated inequality</strong> ($0, \\frac{1}{2}, 1 \\le 1.2707 \\le \\frac{e}{2}, \\frac{e\\pi}{4}, e$), with (D) being the standard textbook non-derivative estimate.'
  },
  {
    id: 'MA24-B35',
    numberLabel: 'B35',
    year: '24 Batch · July 2025',
    unit: 'Beta & Gamma Functions',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Display Integral · Gamma Evaluation (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Evaluate the integral $$\\int_{0}^{1} \\frac{dx}{\\sqrt{1 - x^n}},\\; n > 0$$',
    opts: [
      'The Integral Diverges',
      '$\\frac{\\sqrt{\\pi}}{n} \\cdot \\frac{\\Gamma\\left(\\frac{1}{n}\\right)}{\\Gamma\\left(\\frac{1}{2} + \\frac{1}{n}\\right)}$',
      '$\\frac{\\sqrt{\\pi}}{n} \\cdot \\frac{\\Gamma\\left(\\frac{1}{2} + \\frac{1}{n}\\right)}{\\Gamma\\left(\\frac{1}{n}\\right)}$',
      '$\\frac{1}{n} \\cdot \\frac{\\Gamma\\left(\\frac{1}{n}\\right)}{\\Gamma\\left(\\frac{1}{2} + \\frac{1}{n}\\right)}$',
      '$\\sqrt{\\pi} \\cdot \\frac{\\Gamma\\left(\\frac{1}{n}\\right)}{\\Gamma\\left(\\frac{1}{2} + \\frac{1}{n}\\right)}$',
      'None of the given'
    ],
    ans: 1,
    hints: [
      'Substitute $t = x^n$, so $x = t^{1/n}$ and $dx = \\frac{1}{n} t^{\\frac{1}{n} - 1}\\,dt$ with limits $0$ to $1$.',
      'Identify the Beta function $\\frac{1}{n}\\int_0^1 t^{\\frac{1}{n}-1}(1-t)^{\\frac{1}{2}-1}\\,dt = \\frac{1}{n} B\\left(\\frac{1}{n}, \\frac{1}{2}\\right)$.',
      'Convert via $B(p, q) = \\frac{\\Gamma(p)\\Gamma(q)}{\\Gamma(p+q)}$ and $\\Gamma(1/2) = \\sqrt{\\pi}$, then sanity-check at $n = 2$ ($\\int_0^1 \\frac{dx}{\\sqrt{1-x^2}} = \\frac{\\pi}{2}$).'
    ],
    exp:
      'Substitute $t = x^n$ ($n > 0$), so $x = t^{1/n}$ and $dx = \\frac{1}{n} t^{\\frac{1}{n} - 1}\\,dt$: ' +
      '$$\\int_{0}^{1} \\frac{dx}{\\sqrt{1 - x^n}} = \\frac{1}{n} \\int_{0}^{1} t^{\\frac{1}{n} - 1} (1 - t)^{\\frac{1}{2} - 1}\\,dt = \\frac{1}{n} B\\left(\\frac{1}{n}, \\frac{1}{2}\\right) = \\frac{1}{n} \\cdot \\frac{\\Gamma\\left(\\frac{1}{n}\\right)\\Gamma\\left(\\frac{1}{2}\\right)}{\\Gamma\\left(\\frac{1}{2} + \\frac{1}{n}\\right)} = \\mathbf{\\frac{\\sqrt{\\pi}}{n} \\cdot \\frac{\\Gamma\\left(\\frac{1}{n}\\right)}{\\Gamma\\left(\\frac{1}{2} + \\frac{1}{n}\\right)}}.$$'
  },
  {
    id: 'MA24-B36',
    numberLabel: 'B36',
    year: '24 Batch · July 2025',
    unit: 'Ordinary Differential Equations · Abel’s Formula',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Display ODE · Wronskian via Abel’s Formula (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'Consider the second-order differential equation: $$y\'\' + \\tan(x)\\,y\' - (2x^2 + \\sin x)y = 0 \\quad \\text{for } x \\in \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right).$$ Let $y_1$ and $y_2$ be two linearly independent solutions such that their Wronskian $W(x) = W[y_1, y_2]$ satisfies $W(0) = 1$. Which of the following is the correct expression for $W(x)$?',
    opts: [
      '$W(x) = \\cos^2(x)$',
      '$W(x) = \\sec^2(x)$',
      '$W(x) = 0$',
      '$W(x) = e^{-\\sin(x)}$',
      '$W(x) = \\frac{1}{\\cos(x)}$',
      'None of the given'
    ],
    ans: 5,
    hints: [
      'Apply Abel’s Identity: for $y\'\' + P(x)y\' + Q(x)y = 0$, $W(x) = W(0)\\exp\\left(-\\int_0^x P(t)\\,dt\\right)$.',
      'Watch the minus sign carefully: $-\\int_0^x \\tan(t)\\,dt = \\int_0^x \\frac{-\\sin t}{\\cos t}\\,dt = \\ln(\\cos x)$ on $(-\\pi/2, \\pi/2)$.',
      'Exponentiate to obtain $W(x) = \\cos(x)$ — check whether $\\cos(x)$ appears among (A)–(E)!'
    ],
    exp:
      'By <strong>Abel’s Formula</strong> with $P(x) = \\tan(x)$ and $W(0) = 1$: ' +
      '$$W(x) = W(0) \\exp\\!\\left(-\\int_{0}^{x} \\tan(t)\\,dt\\right) = 1 \\cdot \\exp\\!\\Big(\\bigl[\\ln(\\cos t)\\bigr]_0^x\\Big) = e^{\\ln(\\cos x)} = \\mathbf{\\cos(x)}$$' +
      '(since $\\cos x > 0$ on $(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$). Check: $W\'(x) + \\tan(x)W(x) = -\\sin x + \\sin x = 0$. Because $\\cos(x)$ is not among (A)–(E) (note (E) is $\\sec x$, the sign-error trap), the correct choice is <strong>None of the given</strong>.'
  },
  {
    id: 'MA24-B37',
    numberLabel: 'B37',
    year: '24 Batch · July 2025',
    unit: 'Vector Algebra · Scalar Triple Product',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Short Numeric 6-Opt · Coplanar Vectors',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'What is the value of $x$ if $7\\underline{i} + 2\\underline{j} + 6\\underline{k}$, $4\\underline{i} + 11\\underline{j} + x\\underline{k}$, and $\\underline{i} + 5\\underline{j} + 4\\underline{k}$ are coplanar vectors ?',
    opts: ['$0$', '$10$', '$20$', '$38$', '$42$', 'None of the above.'],
    ans: 1,
    hints: [
      'Three vectors in $\\mathbb{R}^3$ are coplanar iff their scalar triple product (the $3\\times 3$ determinant of their components) equals $0$.',
      'Expand $\\begin{vmatrix} 7 & 2 & 6 \\\\ 4 & 11 & x \\\\ 1 & 5 & 4 \\end{vmatrix} = 0$ along the first row.',
      'Solve $7(44 - 5x) - 2(16 - x) + 6(9) = 330 - 33x = 0$.'
    ],
    exp:
      'Three vectors are coplanar iff their $3 \\times 3$ determinant vanishes: ' +
      '$$\\begin{vmatrix} 7 & 2 & 6 \\\\ 4 & 11 & x \\\\ 1 & 5 & 4 \\end{vmatrix} = 7(44 - 5x) - 2(16 - x) + 6(20 - 11) = 308 - 35x - 32 + 2x + 54 = 330 - 33x = 0.$$' +
      'Hence $33x = 330 \\implies x = \\mathbf{10}$.'
  },
  {
    id: 'MA24-B38',
    numberLabel: 'B38',
    year: '24 Batch · July 2025',
    unit: '3D Analytic Geometry · Straight Lines',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Line Equations 6-Opt · Point Membership',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'On which of the following straight lines does the point $(2, -3, -6)$ not lie?',
    opts: [
      '$\\frac{x - 2}{2} = \\frac{-y - 3}{4} = \\frac{z + 6}{3}$',
      '$\\frac{2 - x}{5} = y + 3 = \\frac{z + 6}{2}$',
      '$\\frac{x - 2}{7} = \\frac{y + 3}{-2} = -z - 6$',
      '$2x + 3y - 5 = 0$ and $z = -6$',
      '$x = 2$ and $y + 2z + 15 = 0$',
      '$(2, -3, -6)$ lies on all the lines.'
    ],
    ans: 3,
    hints: [
      'Substitute $(x, y, z) = (2, -3, -6)$ directly into each option.',
      'In (A), (B), and (C), every symmetric ratio evaluates to $0 = 0 = 0$.',
      'Check (D): $2(2) + 3(-3) - 5 = 4 - 9 - 5 = -10 \\ne 0$.'
    ],
    exp:
      'Substitute $(x, y, z) = (2, -3, -6)$ into each line:<br>' +
      '• <strong>(A):</strong> $\\frac{2-2}{2} = \\frac{3-3}{4} = \\frac{-6+6}{3} = 0$ ✓<br>' +
      '• <strong>(B):</strong> $\\frac{2-2}{5} = -3 + 3 = \\frac{-6+6}{2} = 0$ ✓<br>' +
      '• <strong>(C):</strong> $\\frac{2-2}{7} = \\frac{-3+3}{-2} = 6 - 6 = 0$ ✓<br>' +
      '• <strong>(D):</strong> $2(2) + 3(-3) - 5 = 4 - 9 - 5 = -10 \\ne 0$ <strong>✗</strong><br>' +
      '• <strong>(E):</strong> $x = 2$ and $-3 + 2(-6) + 15 = 0$ ✓<br><br>' +
      'Hence $(2, -3, -6)$ does <strong>not</strong> lie on line <strong>(D)</strong>.'
  },
  {
    id: 'MA24-B39',
    numberLabel: 'B39',
    year: '24 Batch · July 2025',
    unit: 'Ordinary Differential Equations · Order & Degree',
    section: 'Section B · Multiple Choice',
    layoutTag: 'Display ODEs · Order + Degree (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text: 'The sum of the order of the first differential equation and the degree of the second differential equation is $$\\begin{aligned} \\text{(a).}\\;& x^2\\left(\\frac{d^2 y}{dx^2}\\right)^6 + y^{-2/3}\\left\\{1 + \\left(\\frac{d^3 y}{dx^3}\\right)^5\\right\\}^{1/2} + \\frac{d^2}{dx^2}\\left\\{\\left(\\frac{d^2 y}{dx^2}\\right)^{-2/3}\\right\\} = 0 \\\\ \\text{(b).}\\;& \\frac{dy}{dx} - 6x = \\left\\{ay + bx\\left(\\frac{dy}{dx}\\right)\\right\\}^{-3/2},\\; b \\ne 0. \\end{aligned}$$',
    opts: ['$6$', '$7$', '$8$', '$9$', '$5$', 'None of the given'],
    ans: 3,
    hints: [
      'Look closely at the THIRD term of (a): differentiating $(y\'\')^{-2/3}$ twice with respect to $x$ produces a fourth derivative $y^{(4)}$!',
      'In (b), clear the negative and fractional exponent by rewriting $(y\' - 6x)(ay + bxy\')^{3/2} = 1$ and squaring both sides.',
      'In $(y\' - 6x)^2 (ay + bxy\')^3 = 1$ (with $b \\ne 0$), add the powers of $y\'$: $2 + 3 = 5$, then compute $\\text{order(a)} + \\text{degree(b)} = 4 + 5$.'
    ],
    exp:
      '<strong>1. Order of (a):</strong><br>' +
      'Differentiating the third term twice by the chain rule: ' +
      '$$\\frac{d^2}{dx^2}\\left\\{(y\'\')^{-2/3}\\right\\} = \\frac{d}{dx}\\left\\{-\\frac{2}{3}(y\'\')^{-5/3} y\'\'\'\\right\\} = \\frac{10}{9}(y\'\')^{-8/3}(y\'\'\')^2 - \\frac{2}{3}(y\'\')^{-5/3} y^{(4)}.$$' +
      'Thus the highest derivative in (a) is $\\frac{d^4 y}{dx^4}$, so <strong>order of (a) $= 4$</strong>.<br><br>' +
      '<strong>2. Degree of (b):</strong><br>' +
      'Clear negative and fractional powers: ' +
      '$$\\left(\\frac{dy}{dx} - 6x\\right)\\left(ay + bx\\frac{dy}{dx}\\right)^{3/2} = 1 \\implies \\left(\\frac{dy}{dx} - 6x\\right)^2\\left(ay + bx\\frac{dy}{dx}\\right)^3 = 1.$$' +
      'Since $b \\ne 0$, the highest power of the highest-order derivative $\\frac{dy}{dx}$ is $b^3 x^3 \\left(\\frac{dy}{dx}\\right)^{2 + 3} = b^3 x^3 \\left(\\frac{dy}{dx}\\right)^5$, so <strong>degree of (b) $= 5$</strong>.<br><br>' +
      'Therefore the required sum is $4 + 5 = \\mathbf{9}$.'
  },
  {
    id: 'MA24-B40',
    numberLabel: 'B40',
    year: '24 Batch · July 2025',
    unit: 'Beta & Gamma Functions',
    section: 'Section B · Multiple Choice',
    layoutTag: '4-Statement Beta & Gamma Convergence (6-Opt)',
    kind: 'mcq',
    marks: '6 Marks',
    text:
      'Which of the following statements are true\n' +
      '(i) $B(m, n)$ converges everywhere.\n' +
      '(ii) $\\Gamma(n)$ converges everywhere.\n' +
      '(iii) $\\displaystyle \\int_{0}^{1} 2(-\\log x)^3\\,dx = \\frac{1}{2}\\int_{0}^{\\infty} e^{-t^{1/4}}\\,dt$.\n' +
      '(iv) $\\displaystyle \\frac{1}{3}\\int_{0}^{\\infty} \\frac{x}{(1 + x)^4}\\,dx$ converge.',
    opts: [
      'All the statements',
      '(iii) and (iv) only',
      '(i) and (ii) only',
      '(i), (iii), and (iv) only',
      '(ii), (iii), and (iv) only',
      'None of the above'
    ],
    ans: 1,
    hints: [
      'Recall the convergence domains: $B(m, n)$ converges only for $m > 0, n > 0$ and $\\Gamma(n)$ only for $n > 0$ (not everywhere!).',
      'In (iii), substitute $u = -\\log x$ on the LHS and $u = t^{1/4}$ ($dt = 4u^3\\,du$) on the RHS — both simplify to $2\\Gamma(4) = 12$.',
      'In (iv), $\\frac{x}{(1+x)^4} \\sim \\frac{1}{x^3}$ as $x \\to \\infty$ ($p = 3 > 1$), and its exact value is $\\frac{1}{3}B(2, 2) = \\frac{1}{18}$.'
    ],
    exp:
      '• <strong>(i) False:</strong> The Beta integral $B(m, n) = \\int_0^1 x^{m-1}(1-x)^{n-1}\\,dx$ converges only for $m > 0, n > 0$, not everywhere.<br>' +
      '• <strong>(ii) False:</strong> The Gamma integral $\\Gamma(n) = \\int_0^\\infty x^{n-1}e^{-x}\\,dx$ converges only for $n > 0$ (and its analytic continuation has poles at $0, -1, -2, \\dots$).<br>' +
      '• <strong>(iii) True:</strong><br>' +
      '&nbsp;&nbsp;– LHS ($u = -\\log x$, $dx = -e^{-u}\\,du$): $2\\int_0^\\infty u^3 e^{-u}\\,du = 2\\Gamma(4) = 12$.<br>' +
      '&nbsp;&nbsp;– RHS ($u = t^{1/4}$, $dt = 4u^3\\,du$): $\\frac{1}{2}\\int_0^\\infty e^{-u}(4u^3\\,du) = 2\\Gamma(4) = 12$.<br>' +
      '• <strong>(iv) True:</strong> Continuous on $[0, \\infty)$ with $\\frac{x}{(1+x)^4} \\sim \\frac{1}{x^3}$ as $x \\to \\infty$ ($p = 3 > 1$), so it converges (to $\\frac{1}{3}B(2, 2) = \\frac{1}{18}$).<br><br>' +
      'Hence <strong>(iii) and (iv) only</strong> are true.'
  }
];
