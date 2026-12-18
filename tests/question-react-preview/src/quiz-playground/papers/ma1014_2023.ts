import type { PlaygroundQuestion } from '../types';

export const MA1014_2023_QUESTIONS: PlaygroundQuestion[] = [
{
    id: 'MA22-Q1',
    numberLabel: 'Q1',
    year: '22 Batch · Sept 2023',
    unit: 'Complex Variables',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Piecewise Complex Function · Continuity & Differentiability (5-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Which statement is correct about the complex function\n' +
      '$$f(z) = \\begin{cases} \\dfrac{x^3(1 + i) - y^3(1 - i)}{x^2 + y^2}, & z \\neq 0 \\\\[6pt] 0, & z = 0 \\end{cases}$$',
    opts: [
      'Continuous and differentiable at $z = 0$',
      'Not continuous but differentiable at $z = 0$',
      'Not continuous and not differentiable at $z = 0$',
      'Continuous but not differentiable at $z = 0$',
      'None of the above'
    ],
    ans: 3,
    hints: [
      'Switch to polar coordinates $x = r\\cos\\theta$, $y = r\\sin\\theta$ to test $\\lim_{z \\to 0} f(z)$.',
      'Since $|f(z)| \\le \\frac{(|x|^3 + |y|^3)\\sqrt{2}}{x^2 + y^2} \\le \\sqrt{2}\\,r \\to 0$, $f$ is continuous at $z = 0$.',
      'Compute $\\lim_{z \\to 0} \\frac{f(z) - f(0)}{z}$ along $y = 0$ (giving $1 + i$) and along $y = x$ (giving $\\frac{1 + i}{2}$).'
    ],
    exp:
      '• <strong>Continuity at $z = 0$:</strong> With $z = r e^{i\\theta}$, $$|f(z)| \\le \\frac{(|x|^3 + |y|^3)\\sqrt{2}}{r^2} \\le \\frac{2r^3\\sqrt{2}}{r^2} = 2\\sqrt{2}\\,r \\to 0 = f(0)$$ as $r \\to 0$. Thus $f$ is continuous at $z = 0$.<br>' +
      '• <strong>Differentiability at $z = 0$:</strong> Along the real axis ($y = 0$), $\\frac{f(x) - f(0)}{x} = \\frac{x^3(1+i)}{x^3} = 1 + i$. Along the line $y = x$, $$\\frac{f(x + ix)}{x + ix} = \\frac{x^3(1+i) - x^3(1-i)}{2x^2 \\cdot x(1+i)} = \\frac{2i}{2(1+i)} = \\frac{1 + i}{2} \\neq 1 + i.$$' +
      'Because the difference quotient depends on the path, $f$ is <strong>continuous but not differentiable at $z = 0$</strong> (D).'
  },
  {
    id: 'MA22-Q2',
    numberLabel: 'Q2',
    year: '22 Batch · Sept 2023',
    unit: 'Infinite Series',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Displayed Series · Ratio Test (5-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Consider the following series\n' +
      '$$\\sum_{n=1}^{\\infty} \\frac{(n!)^2}{(2n)!}.$$',
    opts: [
      'The series converges.',
      'Series diverges.',
      'The series is an alternating series.',
      'Terms in the series tends to $\\frac{1}{4}$ as $n \\to \\infty$.',
      'None of the above can be established from the given data.'
    ],
    ans: 0,
    hints: [
      'Apply the Ratio Test to $a_n = \\frac{(n!)^2}{(2n)!} > 0$.',
      'Simplify $\\frac{a_{n+1}}{a_n} = \\frac{(n+1)^2}{(2n+2)(2n+1)}$.',
      'Take the limit as $n \\to \\infty$: the ratio approaches $\\frac{1}{4} < 1$, which proves convergence (and $a_n \\to 0$, not $\\frac{1}{4}$).'
    ],
    exp:
      'Let $a_n = \\frac{(n!)^2}{(2n)!} > 0$. By the Ratio Test, $$\\lim_{n \\to \\infty} \\frac{a_{n+1}}{a_n} = \\lim_{n \\to \\infty} \\frac{((n+1)!)^2}{(2n+2)!} \\cdot \\frac{(2n)!}{(n!)^2} = \\lim_{n \\to \\infty} \\frac{(n+1)^2}{(2n+2)(2n+1)} = \\frac{1}{4} < 1.$$' +
      'Hence <strong>the series converges</strong> (A). Note that $\\frac{1}{4}$ is the limit of the <em>ratio</em>, whereas the terms $a_n \\to 0$.'
  },
  {
    id: 'MA22-Q3',
    numberLabel: 'Q3',
    year: '22 Batch · Sept 2023',
    unit: 'Sequences & Series of Functions',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Uniform Convergence · Supremum Norm (7-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Let the $\\{f_n\\}_{n \\in \\mathbb{N}}$ defined as $f_n(x) = x^2 - \\dfrac{x^n}{n}$ where $|x| \\le 1$. Let the function $f(x)$ such that $f_n \\to f$ as $n \\to \\infty$. Which of the following is true.',
    opts: [
      '$f(x) = x$ and $f_n \\to f$ uniformly.',
      '$f(x) = x^2$ and $f_n \\to f$ pointwise.',
      '$f(x) = x^2$ and $f_n \\to f$ uniformly.',
      '$f(x) = 0$ and $f_n \\to f$ uniformly.',
      '$f(x) = -\\infty$ and $f_n \\to f$ uniformly',
      '$f(x) = 1$ and $f_n \\to f$ uniformly.',
      'None of the above.'
    ],
    ans: 2,
    hints: [
      'For any fixed $x$ with $|x| \\le 1$, find the pointwise limit $\\lim_{n \\to \\infty} \\left(x^2 - \\frac{x^n}{n}\\right)$.',
      'Since $|x^n| \\le 1$, we have $|f_n(x) - x^2| = \\frac{|x|^n}{n} \\le \\frac{1}{n}$ for all $x \\in [-1, 1]$.',
      'Because $\\sup_{|x| \\le 1} |f_n(x) - x^2| = \\frac{1}{n} \\to 0$, the convergence is uniform on $[-1, 1]$.'
    ],
    exp:
      'For every $x \\in [-1, 1]$, $|x|^n \\le 1$, so $$\\sup_{|x| \\le 1} |f_n(x) - x^2| = \\sup_{|x| \\le 1} \\frac{|x|^n}{n} = \\frac{1}{n} \\xrightarrow{n \\to \\infty} 0.$$' +
      'Therefore $f(x) = x^2$ and <strong>$f_n \\to f$ uniformly</strong> on $[-1, 1]$ (C).'
  },
  {
    id: 'MA22-Q4',
    numberLabel: 'Q4',
    year: '22 Batch · Sept 2023',
    unit: 'Complex Variables',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Complex Limit · Removable Indeterminate Form (8-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Evaluate the limit\n' +
      '$$\\lim_{z \\to 1} \\frac{z^2 + z - 2}{z - 1}$$',
    opts: [
      '$0$',
      '$2$',
      '$-2$',
      '$3$',
      '$-3$',
      '$1$',
      'Does not exist',
      'None of the above'
    ],
    ans: 3,
    hints: [
      'Direct substitution gives $\\frac{0}{0}$, so factor the numerator.',
      'Write $z^2 + z - 2 = (z + 2)(z - 1)$.',
      'Cancel $(z - 1)$ for $z \\neq 1$ and substitute $z = 1$.'
    ],
    exp:
      'For $z \\neq 1$, $$\\frac{z^2 + z - 2}{z - 1} = \\frac{(z + 2)(z - 1)}{z - 1} = z + 2.$$' +
      'Taking the limit as $z \\to 1$ gives $1 + 2 = \\mathbf{3}$ (D).'
  },
  {
    id: 'MA22-Q5',
    numberLabel: 'Q5',
    year: '22 Batch · Sept 2023',
    unit: 'Infinite Series',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Displayed Series · Limit Comparison Test (5-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Consider the following series\n' +
      '$$\\sum_{n=1}^{\\infty} \\frac{n + 5}{n^3 + n^2 + n + 1}$$',
    opts: [
      'The series converges.',
      'Series diverges.',
      'Terms in the series are increasing.',
      'Terms in the series tends to $\\frac{1}{2}$ as $n \\to \\infty$.',
      'None of the above can be established from the given data.'
    ],
    ans: 0,
    hints: [
      'Compare the leading powers of $n$ in the numerator ($n^1$) and denominator ($n^3$).',
      'Use the Limit Comparison Test with the $p$-series $\\sum \\frac{1}{n^2}$.',
      'Since $\\lim_{n \\to \\infty} \\frac{(n+5)/(n^3+n^2+n+1)}{1/n^2} = 1$ and $\\sum \\frac{1}{n^2}$ converges ($p = 2 > 1$), the series converges.'
    ],
    exp:
      'Let $a_n = \\frac{n + 5}{n^3 + n^2 + n + 1} > 0$ and $b_n = \\frac{1}{n^2}$. Then $$\\lim_{n \\to \\infty} \\frac{a_n}{b_n} = \\lim_{n \\to \\infty} \\frac{n^3 + 5n^2}{n^3 + n^2 + n + 1} = 1.$$' +
      'Since $\\sum_{n=1}^{\\infty} \\frac{1}{n^2}$ is a convergent $p$-series ($p = 2 > 1$), by the Limit Comparison Test <strong>the series converges</strong> (A).'
  },
  {
    id: 'MA22-Q6',
    numberLabel: 'Q6',
    year: '22 Batch · Sept 2023',
    unit: 'Sequences & Series of Functions',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Limit of Integrals · Uniform Convergence (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Let the $\\{f_n\\}_{n \\in \\mathbb{N}}$ defined as $f_n(x) = x^2 - \\dfrac{x^n}{n}$ where $|x| \\le 1$. Find\n' +
      '$$\\lim_{n \\to \\infty} \\int_{0}^{1} f_n(x)\\,dx$$',
    opts: [
      '$\\frac{1}{3}$',
      '$0$',
      '$1$',
      '$-\\infty$',
      '$\\frac{1}{2}$',
      'None of the above'
    ],
    ans: 0,
    hints: [
      'Either integrate $f_n(x)$ directly on $[0, 1]$ or interchange limit and integral using uniform convergence from Q3.',
      'Direct integration gives $\\int_0^1 \\left(x^2 - \\frac{x^n}{n}\\right) dx = \\frac{1}{3} - \\frac{1}{n(n+1)}$.',
      'Let $n \\to \\infty$: $\\frac{1}{n(n+1)} \\to 0$, leaving $\\frac{1}{3}$.'
    ],
    exp:
      'Integrating directly (or interchanging limit and integral since $f_n \\to x^2$ uniformly on $[0, 1]$): $$\\int_{0}^{1} \\left(x^2 - \\frac{x^n}{n}\\right) dx = \\left[\\frac{x^3}{3} - \\frac{x^{n+1}}{n(n+1)}\\right]_0^1 = \\frac{1}{3} - \\frac{1}{n(n+1)}.$$' +
      'Taking $n \\to \\infty$ yields $\\mathbf{\\frac{1}{3}}$ (A).'
  },
  {
    id: 'MA22-Q7',
    numberLabel: 'Q7',
    year: '22 Batch · Sept 2023',
    unit: 'Complex Variables',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Complex Analyticity · Cauchy–Riemann Equations (5-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text: 'Find where $f(z) = |z|^2$ is analytic',
    opts: [
      'All the points in $x, y$ plane',
      'Not analytic at all the points in $x, y$ plane',
      'Only at $x = 0, y = 0$',
      'Only on the circle $x^2 + y^2 = 1$',
      'None of the above'
    ],
    ans: 1,
    hints: [
      'Write $f(z) = |z|^2 = x^2 + y^2$, so $u(x, y) = x^2 + y^2$ and $v(x, y) = 0$.',
      'Cauchy–Riemann equations require $u_x = v_y \\implies 2x = 0$ and $u_y = -v_x \\implies 2y = 0$, so $f$ is differentiable only at $(0, 0)$.',
      'Analyticity at a point requires differentiability on an open neighborhood of that point, not just at a single isolated point.'
    ],
    exp:
      'For $f(z) = |z|^2 = x^2 + y^2$, we have $u(x, y) = x^2 + y^2$ and $v(x, y) = 0$. The Cauchy–Riemann equations $u_x = v_y$ ($2x = 0$) and $u_y = -v_x$ ($2y = 0$) hold only at $(0, 0)$.<br>' +
      'Thus $f$ is differentiable only at the single point $z = 0$, and never on any open disk. Therefore $f$ is <strong>not analytic at all the points in the $x, y$ plane</strong> (B).'
  },
  {
    id: 'MA22-Q8',
    numberLabel: 'Q8',
    year: '22 Batch · Sept 2023',
    unit: 'Infinite Series',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Displayed Series · Telescoping Sum (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'The series\n' +
      '$$\\sum_{n=1}^{\\infty} \\frac{1}{n(n + 1)}$$\n' +
      'converges to?',
    opts: [
      '$1/2$',
      '$2$',
      '$1$',
      '$3$',
      '$\\infty$',
      '$0$'
    ],
    ans: 2,
    hints: [
      'Decompose the general term into partial fractions: $\\frac{1}{n(n+1)} = \\frac{1}{n} - \\frac{1}{n+1}$.',
      'Write out the $N$-th partial sum $S_N$ and cancel consecutive terms.',
      'You get $S_N = 1 - \\frac{1}{N+1}$, which tends to $1$ as $N \\to \\infty$.'
    ],
    exp:
      'Using partial fractions, $\\frac{1}{n(n+1)} = \\frac{1}{n} - \\frac{1}{n+1}$. The $N$-th partial sum telescopes: $$S_N = \\sum_{n=1}^{N} \\left(\\frac{1}{n} - \\frac{1}{n+1}\\right) = 1 - \\frac{1}{N+1}.$$' +
      'Hence $\\lim_{N \\to \\infty} S_N = \\mathbf{1}$ (C).'
  },
  {
    id: 'MA22-Q9',
    numberLabel: 'Q9',
    year: '22 Batch · Sept 2023',
    unit: 'Differential Equations',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Bernoulli ODE · First-Order Reduction (5-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Solve\n' +
      '$$(x^3 y^2 + xy)\\,dx = dy$$',
    opts: [
      '$y^{-1} = 2 - x^2 + c e^{-x^2/2}$ where $c$ is an arbitrary constant.',
      '$y = 2 + x^2 + c e^{x^2/2}$ where $c$ is an arbitrary constant.',
      '$y = 3 + x^3 + c e^{-x^2/2}$ where $c$ is an arbitrary constant.',
      '$y^{-1} = 2 + x^2 + c e^{-x^2/2}$ where $c$ is an arbitrary constant.',
      'None of the above.'
    ],
    ans: 0,
    hints: [
      'Rewrite as a Bernoulli equation: $\\frac{dy}{dx} - xy = x^3 y^2$.',
      'Substitute $v = y^{-1}$ ($\\frac{dv}{dx} = -y^{-2}\\frac{dy}{dx}$) to obtain the linear ODE $\\frac{dv}{dx} + xv = -x^3$.',
      'Multiply by the integrating factor $e^{x^2/2}$ and integrate $-x^3 e^{x^2/2}$ using $u = \\frac{x^2}{2}$.'
    ],
    exp:
      'Rewrite as $\\frac{dy}{dx} - xy = x^3 y^2$. Dividing by $-y^2$ and setting $v = y^{-1}$ gives the linear ODE $$\\frac{dv}{dx} + xv = -x^3.$$' +
      'The integrating factor is $\\mu(x) = e^{\\int x\\,dx} = e^{x^2/2}$, so $$\\frac{d}{dx}\\left(v e^{x^2/2}\\right) = -x^3 e^{x^2/2}.$$' +
      'Put $u = \\frac{x^2}{2}$ ($du = x\\,dx$, $x^2 = 2u$): $$v e^{x^2/2} = -\\int 2u e^u\\,du = -2(u - 1)e^u + c = (2 - x^2)e^{x^2/2} + c.$$' +
      'Dividing by $e^{x^2/2}$ yields <strong>$y^{-1} = 2 - x^2 + c e^{-x^2/2}$</strong> (A).'
  },
  {
    id: 'MA22-Q10',
    numberLabel: 'Q10',
    year: '22 Batch · Sept 2023',
    unit: 'Complex Variables',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Complex Analyticity · Complex Conjugate (5-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text: 'Find where $f(z) = \\bar{z}$ is analytic',
    opts: [
      'All the points in $x, y$ plane',
      'Not analytic at all the points in $x, y$ plane',
      'Only at $x = 0, y = 0$',
      'Only on the circle $x^2 + y^2 = 1$',
      'None of the above'
    ],
    ans: 1,
    hints: [
      'Write $f(z) = \\bar{z} = x - iy$, so $u(x, y) = x$ and $v(x, y) = -y$.',
      'Compute the partial derivatives: $u_x = 1$ and $v_y = -1$.',
      'Since $u_x \\neq v_y$ everywhere in $\\mathbb{C}$, $f$ is nowhere differentiable and hence nowhere analytic.'
    ],
    exp:
      'For $f(z) = \\bar{z} = x - iy$, $u(x, y) = x$ and $v(x, y) = -y$. Then $u_x = 1 \\neq -1 = v_y$ at every point $(x, y) \\in \\mathbb{R}^2$.<br>' +
      'Because the Cauchy–Riemann equations fail everywhere, $f(z) = \\bar{z}$ is <strong>not analytic at all the points in the $x, y$ plane</strong> (B).'
  },
  {
    id: 'MA22-Q11',
    numberLabel: 'Q11',
    year: '22 Batch · Sept 2023',
    unit: 'Real Analysis · Continuity',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Multi-Statement Logic · Continuity Counterexamples (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Let $f, g : \\mathbb{R} \\to \\mathbb{R}$. Which of the following is/are true in general?\n' +
      'I. $f + g$ is continuous on $\\mathbb{R} \\implies$ both $f$ and $g$ are continuous on $\\mathbb{R}$.\n' +
      'II. $f + g$ is continuous on $\\mathbb{R} \\implies$ $f$ is continuous on $\\mathbb{R}$ or $g$ is continuous on $\\mathbb{R}$.\n' +
      'III. $|f|$ is continuous on $\\mathbb{R} \\implies$ $f$ is continuous on $\\mathbb{R}$.',
    opts: [
      'Only I.',
      'Only II.',
      'Only III.',
      'Only II and III.',
      'Only I and II.',
      'None of the above'
    ],
    ans: 5,
    hints: [
      'Test I and II with a discontinuous function $f$ and $g = -f$ (so $f + g \\equiv 0$ is continuous).',
      'Test III with a function that jumps between $+1$ and $-1$, such as $f(x) = 1$ for $x \\ge 0$ and $f(x) = -1$ for $x < 0$.',
      'Since $|f(x)| \\equiv 1$ is continuous while $f$ is discontinuous at $0$, all three statements are false.'
    ],
    exp:
      '• <strong>I and II are false:</strong> Let $f(x) = 1$ for $x \\ge 0$ and $0$ for $x < 0$, and let $g(x) = -f(x)$. Then $f + g \\equiv 0$ is continuous on $\\mathbb{R}$, yet neither $f$ nor $g$ is continuous at $0$.<br>' +
      '• <strong>III is false:</strong> Let $f(x) = 1$ for $x \\ge 0$ and $-1$ for $x < 0$. Then $|f(x)| \\equiv 1$ is continuous on $\\mathbb{R}$, but $f$ is discontinuous at $0$.<br>' +
      'Hence <strong>None of the above</strong> (F).'
  },
  {
    id: 'MA22-Q12',
    numberLabel: 'Q12',
    year: '22 Batch · Sept 2023',
    unit: 'Differential Equations',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Second-Order ODE · Undetermined Coefficients (5-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Consider the differential equation\n' +
      '$$y\'\' + 2y\' + 3y = t^2\\sin(2t)$$\n' +
      'The particular solution $y_p$ constructed in undetermined coefficients will be of what form?',
    opts: [
      '$y_p = At^2\\sin(2t)$ where $A$ is a real number.',
      '$y_p = At^2\\sin(2t) + Bt^2\\cos(2t)$ where $A$ and $B$ are real numbers.',
      '$y_p = (At^2 + Bt + C)\\sin(2t) + (Dt^2 + Et + F)\\cos(2t)$ where $A, B, C, D, E,$ and $F$ are real numbers.',
      '$y_p = (At^2 + Bt + C)\\sin(2t)$ where $A, B,$ and $C$ are real numbers.',
      'None of the above.'
    ],
    ans: 2,
    hints: [
      'First check the characteristic equation $r^2 + 2r + 3 = 0$ for resonance with $\\sin(2t)$ (i.e., $r = \\pm 2i$).',
      'Its roots are $r = -1 \\pm i\\sqrt{2} \\neq \\pm 2i$, so there is no duplication with the complementary solution.',
      'For a forcing term $t^2\\sin(2t)$, the trial solution must include a full degree-2 polynomial multiplying both $\\sin(2t)$ and $\\cos(2t)$.'
    ],
    exp:
      'The characteristic equation $r^2 + 2r + 3 = 0$ has roots $r = -1 \\pm i\\sqrt{2}$, which do not match $\\pm 2i$.<br>' +
      'Therefore no resonance multiplier $t^s$ is needed, and the general undetermined-coefficients ansatz for $t^2\\sin(2t)$ is $$y_p = (At^2 + Bt + C)\\sin(2t) + (Dt^2 + Et + F)\\cos(2t),$$ which is option <strong>C</strong>.'
  },
  {
    id: 'MA22-Q13',
    numberLabel: 'Q13',
    year: '22 Batch · Sept 2023',
    unit: 'Complex Variables',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Complex Differentiability · Cauchy–Riemann Locus (7-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'If $f(z) = (x^3 + 3x^2 y - y^3 - x^2 - 2y^2) + i(-x^3 + 3xy^2 - y^3 + 4xy + 3y)$, find where $f(z)$ is differentiable.',
    opts: [
      'All the points in $x, y$ plane',
      'Not differentiable at all the points in $x, y$ plane',
      'Only on the line $x + y = 1$',
      'Only on the circle $x^2 + y^2 = 2$',
      'Only on the circle $x^2 + (y - 1)^2 = 2$',
      'Only on the circle $(x - 1)^2 + y^2 = 2$',
      'None of the above'
    ],
    ans: 5,
    hints: [
      'Compute $u_x, u_y, v_x, v_y$ for $u = x^3 + 3x^2y - y^3 - x^2 - 2y^2$ and $v = -x^3 + 3xy^2 - y^3 + 4xy + 3y$.',
      'Check $u_y + v_x$: it simplifies to $0$ identically for all $(x, y)$.',
      'Set $u_x - v_y = 0$: you get $3x^2 + 3y^2 - 6x - 3 = 0$; complete the square in $x$.'
    ],
    exp:
      'Since $u$ and $v$ are polynomials, $f$ is differentiable precisely where the Cauchy–Riemann equations hold:<br>' +
      '• $u_x = 3x^2 + 6xy - 2x$, $v_y = 6xy - 3y^2 + 4x + 3$.<br>' +
      '• $u_y = 3x^2 - 3y^2 - 4y$, $v_x = -3x^2 + 3y^2 + 4y$, so $u_y + v_x = 0$ identically.<br>' +
      '• $u_x = v_y \\iff 3x^2 + 3y^2 - 6x - 3 = 0 \\iff x^2 - 2x + y^2 = 1 \\iff (x - 1)^2 + y^2 = 2.$<br>' +
      'Thus $f(z)$ is differentiable <strong>only on the circle $(x - 1)^2 + y^2 = 2$</strong> (F).'
  },
  {
    id: 'MA22-Q14',
    numberLabel: 'Q14',
    year: '22 Batch · Sept 2023',
    unit: 'Real Analysis · Sequences',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Cesàro Mean · Convergent Sequence (5-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Let $\\{a_n\\}$ be any convergent sequence and let\n' +
      '$$m_n := \\frac{(a_1 + a_2 + a_3 + \\cdots + a_n)}{n}; \\quad \\text{for } n \\ge 1$$\n' +
      'be the sequence of averages of $\\{a_n\\}$. Which of the following can be said in general?',
    opts: [
      '$\\{m_n\\}$ diverges.',
      '$\\lim_{n \\to \\infty} a_n = \\lim_{n \\to \\infty} m_n.$',
      '$\\lim_{n \\to \\infty} a_n = 2 \\lim_{n \\to \\infty} m_n.$',
      '$\\lim_{n \\to \\infty} a_n > \\lim_{n \\to \\infty} m_n.$',
      'None of the above can be proved in general as the denominator of the formula for $m_n$ depends on $n$'
    ],
    ans: 1,
    hints: [
      'Test with a constant sequence $a_n = L$: then $m_n = L$ for all $n$, eliminating A, C, and D.',
      'Recall the Cesàro mean theorem (Cauchy\'s first limit theorem): the arithmetic means of a convergent sequence converge to the same limit.',
      'For any $\\varepsilon > 0$, split $\\frac{1}{n}\\sum_{k=1}^n (a_k - L)$ into the first $N$ terms (which vanish as $n \\to \\infty$) and the tail (bounded by $\\varepsilon$).'
    ],
    exp:
      'By the Cesàro mean theorem (Cauchy\'s first limit theorem), if $a_n \\to L$, then for any $\\varepsilon > 0$ there exists $N$ such that $|a_k - L| < \\varepsilon/2$ for all $k > N$. Splitting the average gives $$|m_n - L| \\le \\frac{1}{n}\\sum_{k=1}^{N} |a_k - L| + \\frac{n - N}{n}\\cdot\\frac{\\varepsilon}{2} < \\varepsilon$$ for sufficiently large $n$.<br>' +
      'Hence <strong>$\\lim_{n \\to \\infty} a_n = \\lim_{n \\to \\infty} m_n$</strong> (B).'
  },
  {
    id: 'MA22-Q15',
    numberLabel: 'Q15',
    year: '22 Batch · Sept 2023',
    unit: 'Beta & Gamma Functions',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Tall Integrals · Beta Function Forms (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Which of the following integrals are equal\n' +
      'I. $\\displaystyle \\int_{0}^{\\infty} \\frac{2^n x^{m-1}}{(x + 2)^{n+m}}\\,dt$\n' +
      'II. $\\displaystyle \\int_{0}^{\\infty} \\frac{x^{m-1}}{(x + 1)^{n+m}}\\,dt$\n' +
      'III. $\\displaystyle \\int_{0}^{\\pi/2} 2\\sin^{2m-1}\\theta \\cos^{2n-1}\\theta\\,d\\theta$\n' +
      'IV. $\\displaystyle \\int_{0}^{1} \\frac{2^m x^{m-1}(1 - x)^{n-1}}{(x + 1)^{m+n}}\\,dx$',
    opts: [
      'I and II only.',
      'I, II and III only.',
      'II and III only.',
      'I, II, III, and IV.',
      'I only',
      'None of the above.'
    ],
    ans: 3,
    hints: [
      'Recognize II (with $dx$) and III as the two standard forms of the Beta function $B(m, n)$ for $m, n > 0$.',
      'In I, substitute $x = 2u$ ($dx = 2\\,du$): the factors of $2$ cancel ($2^n \\cdot 2^{m-1} \\cdot 2 / 2^{n+m} = 1$) to recover II.',
      'In IV, substitute $t = \\frac{2x}{x + 1}$: check $1 - t = \\frac{1 - x}{x + 1}$ and $dt = \\frac{2}{(x + 1)^2}\\,dx$ to recover $\\int_0^1 t^{m-1}(1 - t)^{n-1}\\,dt = B(m, n)$.'
    ],
    exp:
      'All four integrals equal the Beta function $B(m, n)$ for $m, n > 0$ (<em>note: the printed paper writes $dt$ instead of $dx$ in I and II, a clear typesetting typo for $dx$</em>):<br>' +
      '• <strong>II:</strong> $\\int_0^\\infty \\frac{x^{m-1}}{(x+1)^{m+n}}\\,dx = B(m, n)$ (standard form).<br>' +
      '• <strong>I:</strong> Put $x = 2u$, $dx = 2\\,du$: $$\\int_0^\\infty \\frac{2^n (2u)^{m-1}}{(2u+2)^{m+n}}\\,2\\,du = \\frac{2^{m+n}}{2^{m+n}} \\int_0^\\infty \\frac{u^{m-1}}{(u+1)^{m+n}}\\,du = B(m, n).$$' +
      '• <strong>III:</strong> Standard trigonometric form of $B(m, n)$.<br>' +
      '• <strong>IV:</strong> Put $t = \\frac{2x}{x+1}$, so $1 - t = \\frac{1-x}{x+1}$ and $dt = \\frac{2}{(x+1)^2}\\,dx$, giving $\\int_0^1 t^{m-1}(1-t)^{n-1}\\,dt = B(m, n)$.<br>' +
      'Therefore <strong>I, II, III, and IV</strong> are all equal (D).'
  },
  {
    id: 'MA22-Q16',
    numberLabel: 'Q16',
    year: '22 Batch · Sept 2023',
    unit: 'Complex Variables',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Harmonic Conjugate · Cauchy–Riemann Integration (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      '$f(z) = u(x, y) + iv(x, y)$ is an analytic function of complex variable $z = x + iy$ where $u(x, y) = 2xy$, then $v(x, y)$ may be expressed as',
    opts: [
      '$x^2 + y^2 + C$',
      '$x^2 - y^2 + C$',
      '$-x^2 + y^2 + C$',
      '$-(x^2 + y^2) + C$',
      '$x^3 + y^3 + C$',
      'None of the above'
    ],
    ans: 2,
    hints: [
      'Use the Cauchy–Riemann equations: $v_y = u_x = 2y$ and $v_x = -u_y = -2x$.',
      'Integrate $v_x = -2x$ with respect to $x$ to get $v(x, y) = -x^2 + g(y)$.',
      'Differentiate with respect to $y$ and match $v_y = 2y$ to find $g(y) = y^2 + C$.'
    ],
    exp:
      'From $u(x, y) = 2xy$, Cauchy–Riemann gives $v_x = -u_y = -2x$ and $v_y = u_x = 2y$.<br>' +
      'Integrating $v_x = -2x$ gives $v(x, y) = -x^2 + g(y)$; then $v_y = g\'(y) = 2y \\implies g(y) = y^2 + C$.<br>' +
      'Hence $v(x, y) = \\mathbf{-x^2 + y^2 + C}$ (C). (Check: $-iz^2 = -i(x^2 - y^2 + 2ixy) = 2xy + i(-x^2 + y^2)$.)'
  },
  {
    id: 'MA22-Q17',
    numberLabel: 'Q17',
    year: '22 Batch · Sept 2023',
    unit: 'Real Analysis · Sequences',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Recursive Sequence · Monotone Convergence (5-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Consider the sequence\n' +
      '$$\\left\\{\\sqrt{2},\\; \\sqrt{2 + \\sqrt{2}},\\; \\sqrt{2 + \\sqrt{2 + \\sqrt{2}}},\\; \\sqrt{2 + \\sqrt{2 + \\sqrt{2 + \\sqrt{2}}}},\\; \\dots\\right\\}.$$\n' +
      'Which of the following is true?',
    opts: [
      'Sequence tends to $+\\infty$ as $n \\to \\infty$.',
      'Sequence is not monotonic.',
      'Sequence converges to $\\sqrt{3}$.',
      'Sequence converges to $2$.',
      'None of the above.'
    ],
    ans: 3,
    hints: [
      'Write the recurrence $a_1 = \\sqrt{2}$ and $a_{n+1} = \\sqrt{2 + a_n}$.',
      'Show by induction that $a_n < 2$ and $a_{n+1} > a_n$, so $\\{a_n\\}$ converges by the Monotone Convergence Theorem.',
      'Take the limit $L = \\sqrt{2 + L} \\implies L^2 - L - 2 = 0$, and pick the positive root $L = 2$.'
    ],
    exp:
      'Define $a_1 = \\sqrt{2}$ and $a_{n+1} = \\sqrt{2 + a_n}$. By induction, $0 < a_n < 2$ (since $a_n < 2 \\implies a_{n+1} = \\sqrt{2 + a_n} < \\sqrt{4} = 2$) and $a_{n+1}^2 - a_n^2 = 2 + a_n - a_n^2 = (2 - a_n)(1 + a_n) > 0$, so $\\{a_n\\}$ is strictly increasing and bounded above.<br>' +
      'By the Monotone Convergence Theorem, $L = \\lim_{n \\to \\infty} a_n$ exists and satisfies $L = \\sqrt{2 + L} \\implies (L - 2)(L + 1) = 0$. Since $L > 0$, $L = 2$. Thus the <strong>sequence converges to $2$</strong> (D).'
  },
  {
    id: 'MA22-Q18',
    numberLabel: 'Q18',
    year: '22 Batch · Sept 2023',
    unit: 'Beta & Gamma Functions',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Tall Integrals · Gamma Function Substitutions (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Which of the following are equal.\n' +
      'I. $\\displaystyle \\int_{0}^{\\infty} 3\\sqrt{x} e^{-x^3}\\,dx$\n' +
      'II. $\\displaystyle \\int_{0}^{1} \\frac{dx}{\\sqrt{-\\log(x)}}$\n' +
      'III. $\\displaystyle \\int_{0}^{\\infty} x^{n-1} e^{-x}\\,dx$\n' +
      'Hint: $\\Gamma(1/2) = \\sqrt{\\pi}$',
    opts: [
      'I and III only',
      'I and II only',
      'II and III only',
      'I only',
      'All of three integrals',
      'Non of the above'
    ],
    ans: 1,
    hints: [
      'In I, substitute $u = x^3$ ($x = u^{1/3}$, $dx = \\frac{1}{3}u^{-2/3}\\,du$) to reduce it to a Gamma integral.',
      'In II, substitute $u = -\\log x$ ($x = e^{-u}$, $dx = -e^{-u}\\,du$) to obtain $\\int_0^\\infty u^{-1/2} e^{-u}\\,du$.',
      'Both I and II equal $\\Gamma(1/2) = \\sqrt{\\pi}$, whereas III equals $\\Gamma(n)$ for a general parameter $n$.'
    ],
    exp:
      '• <strong>I:</strong> Put $u = x^3$, so $x = u^{1/3}$ and $3\\,dx = u^{-2/3}\\,du$: $$\\int_{0}^{\\infty} 3\\sqrt{x} e^{-x^3}\\,dx = \\int_{0}^{\\infty} u^{1/6} u^{-2/3} e^{-u}\\,du = \\int_{0}^{\\infty} u^{-1/2} e^{-u}\\,du = \\Gamma\\!\\left(\\tfrac{1}{2}\\right) = \\sqrt{\\pi}.$$' +
      '• <strong>II:</strong> Put $u = -\\log x$ ($x = e^{-u}$, $dx = -e^{-u}\\,du$): $$\\int_{0}^{1} \\frac{dx}{\\sqrt{-\\log x}} = \\int_{0}^{\\infty} u^{-1/2} e^{-u}\\,du = \\Gamma\\!\\left(\\tfrac{1}{2}\\right) = \\sqrt{\\pi}.$$' +
      '• <strong>III:</strong> $\\int_{0}^{\\infty} x^{n-1} e^{-x}\\,dx = \\Gamma(n)$, which depends on $n$ and is not equal to $\\sqrt{\\pi}$ in general.<br>' +
      'Therefore <strong>I and II only</strong> are equal (B).'
  },
  {
    id: 'MA22-Q19',
    numberLabel: 'Q19',
    year: '22 Batch · Sept 2023',
    unit: 'Complex Variables',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Complex Algebra · Cartesian to z Form (8-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      '$f(z) = \\left(x + \\dfrac{x}{(x^2 + y^2)}\\right) + i\\left(y - \\dfrac{y}{(x^2 + y^2)}\\right)$ can be expressed as $f(z) =$',
    opts: [
      '$z$',
      '$z + \\bar{z}$',
      '$z + 1/z$',
      '$\\bar{z} + 1/z$',
      '$z + 1/\\bar{z}$',
      '$z - 1/\\bar{z}$',
      '$z - \\bar{z}$',
      'None of the above'
    ],
    ans: 2,
    hints: [
      'Group the terms without denominators: $x + iy = z$.',
      'Group the remaining terms: $\\frac{x - iy}{x^2 + y^2} = \\frac{\\bar{z}}{|z|^2}$.',
      'Recall that $\\frac{\\bar{z}}{|z|^2} = \\frac{\\bar{z}}{z\\bar{z}} = \\frac{1}{z}$.'
    ],
    exp:
      'Regrouping terms, $$f(z) = (x + iy) + \\frac{x - iy}{x^2 + y^2} = z + \\frac{\\bar{z}}{z\\bar{z}} = \\mathbf{z + 1/z}$$ (C).'
  },
  {
    id: 'MA22-Q20',
    numberLabel: 'Q20',
    year: '22 Batch · Sept 2023',
    unit: 'Real Analysis · Inequalities',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Multi-Statement Logic · Real Inequalities (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'For $x \\in \\mathbb{R}$, which of the following is true in general?\n' +
      'I. $0 < x < 1 \\implies 0 < x^2 < 1$\n' +
      'II. $0 < x^2 < 1 \\implies 0 < x < 1$\n' +
      'III. $x^2 > 1 \\implies (x > 1 \\text{ or } x < 0)$',
    opts: [
      'Only I.',
      'Only II.',
      'Only III.',
      'Only I and III.',
      'Only I and II.',
      'All are not necessarily true.'
    ],
    ans: 3,
    hints: [
      'Check I: multiplying $0 < x < 1$ by $x > 0$ gives $0 < x^2 < x < 1$.',
      'Check II: test $x = -\\frac{1}{2}$, which satisfies $0 < x^2 < 1$ but not $0 < x < 1$.',
      'Check III carefully: $x^2 > 1 \\iff (x > 1 \\text{ or } x < -1)$, and every $x < -1$ automatically satisfies $x < 0$!'
    ],
    exp:
      '• <strong>I is true:</strong> If $0 < x < 1$, multiplying by $x > 0$ yields $0 < x^2 < x < 1$.<br>' +
      '• <strong>II is false:</strong> $x = -\\frac{1}{2}$ satisfies $0 < x^2 = \\frac{1}{4} < 1$, but $x < 0$.<br>' +
      '• <strong>III is true:</strong> $x^2 > 1 \\iff (x > 1 \\text{ or } x < -1)$. Since $x < -1 \\implies x < 0$, the weaker conclusion $(x > 1 \\text{ or } x < 0)$ holds whenever $x^2 > 1$.<br>' +
      'Hence <strong>Only I and III</strong> (D).'
  },
  {
    id: 'MA22-Q21',
    numberLabel: 'Q21',
    year: '22 Batch · Sept 2023',
    unit: 'Beta & Gamma Functions',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Improper Integral · Gaussian Moment (8-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Find\n' +
      '$$\\int_{0}^{\\infty} x^2 e^{-x^2}\\,dx$$',
    opts: [
      '$\\sqrt{\\pi}$',
      '$\\dfrac{\\sqrt{\\pi}}{3}$',
      '$\\Gamma(3)$',
      '$\\dfrac{\\sqrt{\\pi}}{4}$',
      '$\\dfrac{3\\sqrt{\\pi}}{128}$',
      '$2\\sqrt{\\pi}$',
      '$3\\sqrt{\\pi}$',
      'None of the above'
    ],
    ans: 3,
    hints: [
      'Substitute $u = x^2$, so $x = u^{1/2}$ and $dx = \\frac{1}{2} u^{-1/2}\\,du$.',
      'The integral becomes $\\frac{1}{2} \\int_0^\\infty u^{1/2} e^{-u}\\,du = \\frac{1}{2} \\Gamma\\!\\left(\\frac{3}{2}\\right)$.',
      'Use $\\Gamma\\!\\left(\\frac{3}{2}\\right) = \\frac{1}{2}\\Gamma\\!\\left(\\frac{1}{2}\\right) = \\frac{\\sqrt{\\pi}}{2}$.'
    ],
    exp:
      'Let $u = x^2$, so $x = u^{1/2}$ and $dx = \\frac{1}{2}u^{-1/2}\\,du$: $$\\int_{0}^{\\infty} x^2 e^{-x^2}\\,dx = \\frac{1}{2} \\int_{0}^{\\infty} u^{1/2} e^{-u}\\,du = \\frac{1}{2}\\Gamma\\!\\left(\\frac{3}{2}\\right) = \\frac{1}{2} \\cdot \\frac{1}{2}\\sqrt{\\pi} = \\mathbf{\\frac{\\sqrt{\\pi}}{4}}$$ (D).'
  },
  {
    id: 'MA22-Q22',
    numberLabel: 'Q22',
    year: '22 Batch · Sept 2023',
    unit: 'Complex Variables',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Complex Limit · Path Dependence (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text: 'The value of the $\\displaystyle \\lim_{z \\to 0} \\frac{z}{\\bar{z}}$ is',
    opts: [
      '$0$',
      '$1$',
      '$-1$',
      '$\\infty$',
      'Does not exist',
      'None of the above'
    ],
    ans: 4,
    hints: [
      'Evaluate $\\frac{z}{\\bar{z}}$ along the real axis ($z = x \\in \\mathbb{R} \\setminus \\{0\\}$).',
      'Evaluate $\\frac{z}{\\bar{z}}$ along the imaginary axis ($z = iy$, $y \\in \\mathbb{R} \\setminus \\{0\\}$).',
      'The two paths give different limits ($1$ and $-1$), so the limit does not exist.'
    ],
    exp:
      'Along the real axis ($z = x \\neq 0$), $\\frac{z}{\\bar{z}} = \\frac{x}{x} = 1$.<br>' +
      'Along the imaginary axis ($z = iy$, $y \\neq 0$), $\\frac{z}{\\bar{z}} = \\frac{iy}{-iy} = -1$.<br>' +
      'Since two paths to $0$ give different limits, the limit <strong>does not exist</strong> (E).'
  },
  {
    id: 'MA22-Q23',
    numberLabel: 'Q23',
    year: '22 Batch · Sept 2023',
    unit: 'Infinite Series',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Proof Evaluation · Monotone Convergence Theorem (5-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'A university student presents the following argument to prove that if a sequence of non-negative real numbers $\\{a_n\\}$ is such that its sequence of partial sums $S_n = \\sum_{r=1}^{n} a_r$ is bounded, then the series $\\sum_{r=1}^{\\infty} a_r$ is convergent.\n' +
      '"Let $\\{a_n\\}$ be a sequence of non-negative reals with $\\{S_n\\}$ being a bounded sequence. Now, since $\\{a_n\\}$ is non-negative, $\\{S_n\\}$ is monotonically increasing. Therefore, by the monotone convergence theorem $\\{S_n\\}$ is convergent. In other words, the series $\\sum_{n=1}^{\\infty} a_n$ is convergent."',
    opts: [
      'Proof is wrong because the conditions of the monotone convergence theorem are not satisfied.',
      'Proof is wrong because $S_n$ depends on $n$.',
      'Proof is wrong because the student has assumed that $\\{a_n\\}$ is a sequence of non-negative real numbers.',
      'Proof is wrong, but not due to any of the given reasons.',
      'Proof is correct.'
    ],
    ans: 4,
    hints: [
      'Check each step: if $a_n \\ge 0$ for all $n$, then $S_{n+1} - S_n = a_{n+1} \\ge 0$, so $\\{S_n\\}$ is monotonically increasing.',
      'The hypothesis explicitly gives that $\\{S_n\\}$ is bounded (hence bounded above).',
      'By the Monotone Convergence Theorem, every bounded increasing sequence converges, which by definition means the series converges.'
    ],
    exp:
      'Every step in the student\'s argument is valid: $a_n \\ge 0$ implies $S_{n+1} = S_n + a_{n+1} \\ge S_n$, so $\\{S_n\\}$ is monotonically increasing; being bounded, it is bounded above; by the Monotone Convergence Theorem $\\{S_n\\}$ converges, which is the definition of convergence of $\\sum_{n=1}^{\\infty} a_n$.<br>' +
      'Therefore the <strong>proof is correct</strong> (E).'
  },
  {
    id: 'MA22-Q24',
    numberLabel: 'Q24',
    year: '22 Batch · Sept 2023',
    unit: 'Calculus · Fundamental Theorem',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Leibniz Integral Rule · Critical Points (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Define a function $f(x)$ for all positive $x$ by the equation\n' +
      '$$f(x) = \\int_{x^2}^{x^3} \\log(t)\\,dt.$$\n' +
      'Find the critical points(s) of this function',
    opts: [
      '$x = \\dfrac{4}{9}, 1$',
      '$x = 1$',
      '$x = \\dfrac{9}{4}, 0$',
      '$x = \\dfrac{3}{2}, 1$',
      '$x = \\dfrac{9}{4}, 1$',
      'None of the above'
    ],
    ans: 0,
    hints: [
      'Differentiate using the Leibniz rule: $f\'(x) = \\log(x^3) \\cdot 3x^2 - \\log(x^2) \\cdot 2x$.',
      'Use $\\log(x^3) = 3\\log x$ and $\\log(x^2) = 2\\log x$ to factor $f\'(x) = x(9x - 4)\\log x$.',
      'Since $x > 0$, set $f\'(x) = 0$ to obtain $9x - 4 = 0$ or $\\log x = 0$.'
    ],
    exp:
      'By the Fundamental Theorem of Calculus and the Chain Rule, for $x > 0$: $$f\'(x) = \\log(x^3) \\cdot 3x^2 - \\log(x^2) \\cdot 2x = 9x^2\\log x - 4x\\log x = x(9x - 4)\\log x.$$' +
      'Since $x > 0$, $f\'(x) = 0 \\iff 9x - 4 = 0 \\text{ or } \\log x = 0 \\iff \\mathbf{x = \\frac{4}{9},\\; 1}$ (A).'
  },
  {
    id: 'MA22-Q25',
    numberLabel: 'Q25',
    year: '22 Batch · Sept 2023',
    unit: 'Complex Variables',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Complex Locus · Real-Valued Quotient (7-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text: 'Let $z \\neq 1$ and $\\dfrac{z^2}{(z - 1)}$ is real. Then points represented by the complex number $z$ lies',
    opts: [
      'On a circle with center at origin',
      'On the real axis',
      'Either on the real axis or on a circle passing through origin',
      'Either on the real axis or on a circle not passing through origin',
      'On the imaginary axis',
      'Either on the imaginary axis or on a circle passing through origin',
      'None of the above'
    ],
    ans: 2,
    hints: [
      'A complex number $w$ is real if and only if $w = \\bar{w}$.',
      'Set $\\frac{z^2}{z - 1} = \\frac{\\bar{z}^2}{\\bar{z} - 1}$, cross-multiply, and factor out $(z - \\bar{z})$.',
      'You obtain $(z - \\bar{z})(|z|^2 - (z + \\bar{z})) = 0$, i.e., $y = 0$ or $x^2 + y^2 - 2x = 0$.'
    ],
    exp:
      'The quotient $\\frac{z^2}{z - 1}$ is real iff $$\\frac{z^2}{z - 1} = \\frac{\\bar{z}^2}{\\bar{z} - 1} \\iff z^2\\bar{z} - z^2 = \\bar{z}^2 z - \\bar{z}^2 \\iff (z - \\bar{z})(z\\bar{z} - z - \\bar{z}) = 0.$$' +
      'Thus either $z = \\bar{z}$ (the real axis, $y = 0$) or $|z|^2 - 2\\operatorname{Re}(z) = 0 \\iff (x - 1)^2 + y^2 = 1$, which is a circle of radius $1$ centered at $(1, 0)$ passing through the origin.<br>' +
      'Hence $z$ lies <strong>either on the real axis or on a circle passing through origin</strong> (C).'
  },
  {
    id: 'MA22-Q26',
    numberLabel: 'Q26',
    year: '22 Batch · Sept 2023',
    unit: 'Real Analysis · Axioms of ℝ',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Field & Completeness Axioms · Theorem vs Axiom (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text: 'Which of the following is <strong>not an axiom</strong> of the Real Number System?',
    opts: [
      'The set of upper bounds of any non-empty subset of $\\mathbb{R}$ which is bounded above has a least element.',
      '$0 + x = x + 0 = x;\\; \\forall x \\in \\mathbb{R}.$',
      '$0 \\cdot x = x \\cdot 0 = 0;\\; \\forall x \\in \\mathbb{R}.$',
      '$1 \\cdot x = x \\cdot 1 = x;\\; \\forall x \\in \\mathbb{R}.$',
      '$x + y = y + x;\\; \\forall x \\in \\mathbb{R}.$',
      'None of the above'
    ],
    ans: 2,
    hints: [
      'Check A, B, D, E: Completeness (least upper bound), additive identity, multiplicative identity, and commutativity of addition are all standard axioms of $\\mathbb{R}$.',
      'Look at C: $0 \\cdot x = x \\cdot 0 = 0$ is NOT assumed as an axiom—it is a theorem deduced from the field axioms.',
      'Proof: $0 \\cdot x = (0 + 0) \\cdot x = 0 \\cdot x + 0 \\cdot x$, and adding $-(0 \\cdot x)$ to both sides gives $0 = 0 \\cdot x$.'
    ],
    exp:
      'Options A (Completeness Axiom), B (Additive Identity), D (Multiplicative Identity), and E (Commutativity of Addition) are all axioms of $\\mathbb{R}$.<br>' +
      'In contrast, <strong>$0 \\cdot x = x \\cdot 0 = 0$</strong> (C) is a <em>theorem</em> proved from the field axioms: $0 \\cdot x = (0 + 0) \\cdot x = 0 \\cdot x + 0 \\cdot x$, and cancelling $0 \\cdot x$ yields $0 \\cdot x = 0$.'
  },
  {
    id: 'MA22-Q27',
    numberLabel: 'Q27',
    year: '22 Batch · Sept 2023',
    unit: 'Real Analysis · Limits of Integrals',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Limit of Integral · Approximate Identity (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'If $f$ is a continuous function on $[0, 1]$, then the value of\n' +
      '$$\\lim_{n \\to \\infty} \\int_{0}^{1} \\frac{n f(x)}{1 + 3n^2 x^2}\\,dx$$',
    opts: [
      '$\\dfrac{\\pi}{2} f(0)$',
      '$f(1) - f(0)$',
      '$0$',
      '$\\infty$',
      '$\\dfrac{\\pi}{2\\sqrt{3}} f(0)$',
      'None of the above'
    ],
    ans: 4,
    hints: [
      'Substitute $u = \\sqrt{3}\\,nx$, so $x = \\frac{u}{\\sqrt{3}\\,n}$ and $n\\,dx = \\frac{du}{\\sqrt{3}}$.',
      'The integral becomes $\\frac{1}{\\sqrt{3}} \\int_0^{\\sqrt{3}\\,n} \\frac{f(u/(\\sqrt{3}\\,n))}{1 + u^2}\\,du$.',
      'As $n \\to \\infty$, $f(u/(\\sqrt{3}\\,n)) \\to f(0)$ and $\\int_0^\\infty \\frac{du}{1 + u^2} = \\frac{\\pi}{2}$.'
    ],
    exp:
      'Substitute $u = \\sqrt{3}\\,nx$ ($n\\,dx = \\frac{du}{\\sqrt{3}}$): $$\\int_{0}^{1} \\frac{n f(x)}{1 + 3n^2 x^2}\\,dx = \\frac{1}{\\sqrt{3}} \\int_{0}^{\\sqrt{3}\\,n} \\frac{f\\!\\left(\\frac{u}{\\sqrt{3}\\,n}\\right)}{1 + u^2}\\,du.$$' +
      'Since $f$ is continuous on $[0, 1]$ (hence bounded) and $f\\!\\left(\\frac{u}{\\sqrt{3}\\,n}\\right) \\to f(0)$, as $n \\to \\infty$ the integral converges to $$\\frac{f(0)}{\\sqrt{3}} \\int_{0}^{\\infty} \\frac{du}{1 + u^2} = \\frac{f(0)}{\\sqrt{3}} \\cdot \\frac{\\pi}{2} = \\mathbf{\\frac{\\pi}{2\\sqrt{3}} f(0)}$$ (E).'
  },
  {
    id: 'MA22-Q28',
    numberLabel: 'Q28',
    year: '22 Batch · Sept 2023',
    unit: 'Linear Algebra · Determinants',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: '3×3 Determinant · Cube Roots of Unity (8-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'If $1, \\omega, \\omega^2$ are cubic roots of unity, evaluate the determinant\n' +
      '$$\\begin{vmatrix} 1 & \\omega^n & \\omega^{2n} \\\\ \\omega^n & \\omega^{2n} & 1 \\\\ \\omega^{2n} & 1 & \\omega^n \\end{vmatrix}$$\n' +
      'for any non-negative integer $n$.',
    opts: [
      '$0$',
      '$\\omega^{2n}$',
      '$-\\omega^{2n}$',
      '$\\omega^n$',
      '$-\\omega^n$',
      '$1$',
      '$-1$',
      'None of the above'
    ],
    ans: 0,
    hints: [
      'Add columns 2 and 3 to column 1: every entry in column 1 becomes $1 + \\omega^n + \\omega^{2n}$.',
      'If $3 \\nmid n$, then $1 + \\omega^n + \\omega^{2n} = 0$, so column 1 is zero and the determinant is $0$.',
      'If $3 \\mid n$, then $\\omega^n = \\omega^{2n} = 1$, so all three rows are identical $(1, 1, 1)$ and the determinant is again $0$.'
    ],
    exp:
      '• <strong>Case 1 ($3 \\mid n$):</strong> $\\omega^n = \\omega^{2n} = 1$, so all entries are $1$ (identical rows) and the determinant is $0$.<br>' +
      '• <strong>Case 2 ($3 \\nmid n$):</strong> Adding columns 2 and 3 to column 1 gives the common entry $1 + \\omega^n + \\omega^{2n} = \\frac{1 - \\omega^{3n}}{1 - \\omega^n} = 0$ in column 1, so the determinant is $0$.<br>' +
      'Thus the determinant is $\\mathbf{0}$ for every non-negative integer $n$ (A).'
  },
  {
    id: 'MA22-Q29',
    numberLabel: 'Q29',
    year: '22 Batch · Sept 2023',
    unit: 'Real Analysis · Functions',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Monotonicity · Elementary Functions (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text: 'Which of the following functions is monotonically increasing on $\\mathbb{R}$?',
    opts: [
      '$x^2$',
      '$\\cos x$',
      '$x$',
      '$\\dfrac{1}{x}$',
      '$\\sin x$',
      'None of the above'
    ],
    ans: 2,
    hints: [
      'A function $f$ is monotonically increasing on $\\mathbb{R}$ if $x_1 < x_2 \\implies f(x_1) \\le f(x_2)$ for all $x_1, x_2 \\in \\mathbb{R}$.',
      '$x^2$ decreases on $(-\\infty, 0)$; $\\cos x$ and $\\sin x$ oscillate; $\\frac{1}{x}$ is not even defined at $x = 0$.',
      'For $f(x) = x$, $x_1 < x_2 \\implies f(x_1) < f(x_2)$ everywhere on $\\mathbb{R}$.'
    ],
    exp:
      '$x^2$ decreases on $(-\\infty, 0)$, $\\cos x$ and $\\sin x$ oscillate on $\\mathbb{R}$, and $\\frac{1}{x}$ is undefined at $x = 0$.<br>' +
      'Only $f(x) = \\mathbf{x}$ (C) is monotonically increasing on all of $\\mathbb{R}$.'
  },
  {
    id: 'MA22-Q30',
    numberLabel: 'Q30',
    year: '22 Batch · Sept 2023',
    unit: 'Differential Equations',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Wronskian · Direct Evaluation at x = 0 (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Let $y = \\zeta(x)$ and $y = \\eta(x)$ be solutions of $y\'\' - 2xy\' + \\sin x^2 y = 0$, such that $\\zeta(0) = 1, \\zeta\'(0) = 1$ and $\\eta(0) = 1, \\eta\'(0) = 2$. The value of Wronskian $W(\\zeta, \\eta)$ at $x = 0$ is',
    opts: [
      '$1$',
      '$0$',
      '$e$',
      '$e^2$',
      '$-1$',
      'None of the above'
    ],
    ans: 0,
    hints: [
      'Recall the definition of the Wronskian: $W(\\zeta, \\eta)(x) = \\zeta(x)\\eta\'(x) - \\zeta\'(x)\\eta(x)$.',
      'You do not need to solve the ODE—just evaluate the $2 \\times 2$ determinant at $x = 0$.',
      'Substitute $\\zeta(0) = 1$, $\\zeta\'(0) = 1$, $\\eta(0) = 1$, $\\eta\'(0) = 2$.'
    ],
    exp:
      'By definition, $$W(\\zeta, \\eta)(0) = \\begin{vmatrix} \\zeta(0) & \\eta(0) \\\\ \\zeta\'(0) & \\eta\'(0) \\end{vmatrix} = \\begin{vmatrix} 1 & 1 \\\\ 1 & 2 \\end{vmatrix} = 1 \\cdot 2 - 1 \\cdot 1 = \\mathbf{1}$$ (A).'
  },
  {
    id: 'MA22-Q31',
    numberLabel: 'Q31',
    year: '22 Batch · Sept 2023',
    unit: 'Linear Algebra · Matrix Norms',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: '4×4 Matrix · 1-Norm, 2-Norm & ∞-Norm (8-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'What are the $1$-norm, $2$-norm and $\\infty$-norm of the matrix\n' +
      '$$A = \\begin{pmatrix} 1 & -2 & 0 & 4 \\\\ 2 & 5 & -3 & 0 \\\\ 0 & 10 & -7 & 8 \\\\ -2 & 0 & -1 & 5 \\end{pmatrix}$$\n' +
      'respectively',
    opts: [
      '$\\{17.38, 17, 25\\}$',
      '$\\{25, 17.38, 17\\}$',
      '$\\{17, 17.38, 25\\}$',
      '$\\{17, 17.38, 11\\}$',
      '$\\{18, 17.38, 25\\}$',
      '$\\{18, 17.38, 26\\}$',
      '$\\{18, 18.38, 26\\}$',
      'None of the above'
    ],
    ans: 2,
    hints: [
      'The $1$-norm $\\|A\\|_1$ is the maximum absolute column sum: compute the four column sums of $|a_{ij}|$.',
      'The $\\infty$-norm $\\|A\\|_\\infty$ is the maximum absolute row sum: compute the four row sums of $|a_{ij}|$.',
      'In this paper\'s convention, the middle entry $17.38$ is the Euclidean/Frobenius norm $\\sqrt{\\sum a_{ij}^2} = \\sqrt{302} \\approx 17.38$.'
    ],
    exp:
      '• <strong>$1$-norm (max absolute column sum):</strong> Column sums are $1+2+0+2 = 5$, $2+5+10+0 = 17$, $0+3+7+1 = 11$, $4+0+8+5 = 17$, so $\\|A\\|_1 = \\mathbf{17}$.<br>' +
      '• <strong>$\\infty$-norm (max absolute row sum):</strong> Row sums are $1+2+0+4 = 7$, $2+5+3+0 = 10$, $0+10+7+8 = 25$, $2+0+1+5 = 8$, so $\\|A\\|_\\infty = \\mathbf{25}$.<br>' +
      '• <strong>Euclidean / Frobenius norm (used as "2-norm" in the exam):</strong> $$\\|A\\|_F = \\sqrt{\\sum_{i,j} a_{ij}^2} = \\sqrt{21 + 38 + 213 + 30} = \\sqrt{302} \\approx \\mathbf{17.38}.$$' +
      'Thus the intended answer is <strong>$\\{17, 17.38, 25\\}$</strong> (C). (<em>Note: strictly speaking, the induced spectral $2$-norm is $\\sigma_{\\max}(A) = \\sqrt{\\lambda_{\\max}(A^T A)} \\approx 15.74$.</em>)'
  },
  {
    id: 'MA22-Q32',
    numberLabel: 'Q32',
    year: '22 Batch · Sept 2023',
    unit: 'Real Analysis · Functions',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Boundedness · Elementary Functions (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text: 'Which of the following function is bounded on $\\mathbb{R}$?',
    opts: [
      '$x^2$',
      '$\\tan x$',
      '$x$',
      '$\\dfrac{1}{x}$',
      '$\\sin x$',
      'None of the above'
    ],
    ans: 4,
    hints: [
      'A function $f$ is bounded on $\\mathbb{R}$ if there exists $M \\ge 0$ such that $|f(x)| \\le M$ for all $x \\in \\mathbb{R}$.',
      '$x^2$ and $x$ are unbounded as $x \\to \\infty$; $\\tan x$ and $\\frac{1}{x}$ have vertical asymptotes.',
      '$\\sin x$ satisfies $|\\sin x| \\le 1$ for every $x \\in \\mathbb{R}$.'
    ],
    exp:
      'For every $x \\in \\mathbb{R}$, $|\\sin x| \\le 1$, whereas $x^2$, $\\tan x$, $x$, and $\\frac{1}{x}$ are all unbounded.<br>' +
      'Hence <strong>$\\sin x$</strong> (E) is bounded on $\\mathbb{R}$.'
  },
  {
    id: 'MA22-Q33',
    numberLabel: 'Q33',
    year: '22 Batch · Sept 2023',
    unit: 'Beta & Gamma Functions',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Definite Integral · Beta Function Substitution (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'If $a, b$ are positive numbers, what is the value of $\\displaystyle \\int_{0}^{1} \\frac{x^4 (1 - x)^4}{(a + bx)^{10}}\\,dx$',
    opts: [
      '$\\dfrac{1}{630(a^2 + ab)^5}$',
      '$\\dfrac{1}{630(ab)^5}$',
      '$\\dfrac{\\Gamma(4)\\cdot\\Gamma(4)}{2(a\\cdot b)^5}$',
      '$\\dfrac{B(5, 5)}{2(a\\cdot b)^5}$ where $B$ is the Beta function',
      '$\\dfrac{B(4, 4)}{2(a\\cdot b)^5}$ where $B$ is the Beta function',
      'None of the Above'
    ],
    ans: 0,
    hints: [
      'Use the standard Möbius substitution $t = \\frac{(a + b)x}{a + bx}$, which maps $x \\in [0, 1]$ to $t \\in [0, 1]$.',
      'Check $1 - t = \\frac{a(1 - x)}{a + bx}$ and $dt = \\frac{a(a + b)}{(a + bx)^2}\\,dx$.',
      'Combine the powers to obtain $\\frac{1}{a^5 (a + b)^5} \\int_0^1 t^4 (1 - t)^4\\,dt = \\frac{B(5, 5)}{(a^2 + ab)^5}$, where $B(5, 5) = \\frac{4!\\,4!}{9!} = \\frac{1}{630}$.'
    ],
    exp:
      'Let $t = \\frac{(a + b)x}{a + bx}$. Then $1 - t = \\frac{a(1 - x)}{a + bx}$, $dt = \\frac{a(a + b)}{(a + bx)^2}\\,dx$, and as $x$ runs from $0$ to $1$, $t$ runs from $0$ to $1$.<br>' +
      'Therefore $$\\int_{0}^{1} \\frac{x^4(1 - x)^4}{(a + bx)^{10}}\\,dx = \\frac{1}{a^5(a + b)^5} \\int_{0}^{1} t^4(1 - t)^4\\,dt = \\frac{B(5, 5)}{(a^2 + ab)^5}.$$' +
      'Since $B(5, 5) = \\frac{\\Gamma(5)\\Gamma(5)}{\\Gamma(10)} = \\frac{24 \\times 24}{362880} = \\frac{1}{630}$, the integral equals <strong>$\\dfrac{1}{630(a^2 + ab)^5}$</strong> (A).'
  },
  {
    id: 'MA22-Q34',
    numberLabel: 'Q34',
    year: '22 Batch · Sept 2023',
    unit: 'Linear Algebra · Determinants',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: '4×4 Toeplitz Determinant · Row Reduction (8-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Evaluate the determinant of\n' +
      '$$A = \\begin{pmatrix} 1 & t & t^2 & t^3 \\\\ t & 1 & t & t^2 \\\\ t^2 & t & 1 & t \\\\ t^3 & t^2 & t & 1 \\end{pmatrix}$$',
    opts: [
      '$-t^2(t^2 - 1)^3$',
      '$t^2(t - 1)^3$',
      '$-t^2(t - 1)^3$',
      '$t(t - 1)^3$',
      '$t^2(t^2 - 1)^3$',
      '$-t(t - 1)^3$',
      '$t(t + 1)^3$',
      'None of the above'
    ],
    ans: 7,
    hints: [
      'Quick sanity check: set $t = 0$. Then $A = I_4$, so $\\det A = 1$!',
      'Notice that EVERY option A through G has a factor of $t$ or $t^2$, so all of A–G evaluate to $0$ at $t = 0$.',
      'Row-reduce using $R_4 \\leftarrow R_4 - tR_3$, $R_3 \\leftarrow R_3 - tR_2$, $R_2 \\leftarrow R_2 - tR_1$ to get an upper-triangular matrix with diagonal $(1, 1 - t^2, 1 - t^2, 1 - t^2)$.'
    ],
    exp:
      'Perform the row operations $R_4 \\leftarrow R_4 - tR_3$, $R_3 \\leftarrow R_3 - tR_2$, and $R_2 \\leftarrow R_2 - tR_1$: $$\\det A = \\begin{vmatrix} 1 & t & t^2 & t^3 \\\\ 0 & 1 - t^2 & t(1 - t^2) & t^2(1 - t^2) \\\\ 0 & 0 & 1 - t^2 & t(1 - t^2) \\\\ 0 & 0 & 0 & 1 - t^2 \\end{vmatrix} = (1 - t^2)^3 = -(t^2 - 1)^3.$$' +
      'At $t = 0$, $A = I_4$ has $\\det A = 1$, whereas every option A–G vanishes at $t = 0$ (option A has a spurious $t^2$ factor). Therefore <strong>None of the above</strong> (H) is strictly correct.'
  },
  {
    id: 'MA22-Q35',
    numberLabel: 'Q35',
    year: '22 Batch · Sept 2023',
    unit: 'Real Analysis · Limits',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Epsilon-Delta Definition · Linear Function (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Let $f(x) := 3x + 2;\\; \\forall x \\in \\mathbb{R}$. For any $\\epsilon > 0$, choose an appropriate $\\delta > 0$ such that $\\forall x \\in \\mathbb{R}$,\n' +
      '$$0 < |x - 5| < \\delta \\implies |f(x) - 17| < \\epsilon.$$',
    opts: [
      '$\\delta := 3\\epsilon$',
      '$\\delta := \\frac{1}{3}\\epsilon$',
      '$\\delta := 2\\epsilon$',
      '$\\delta := \\frac{1}{2}\\epsilon$',
      '$\\delta := \\frac{1}{3}\\epsilon - 2$',
      'None of the above'
    ],
    ans: 1,
    hints: [
      'Simplify $|f(x) - 17| = |(3x + 2) - 17| = |3x - 15|$.',
      'Factor out $3$: $|f(x) - 17| = 3|x - 5|$.',
      'To ensure $3|x - 5| < \\epsilon$, choose $\\delta = \\frac{1}{3}\\epsilon$.'
    ],
    exp:
      'We have $|f(x) - 17| = |3x + 2 - 17| = 3|x - 5|$.<br>' +
      'Choosing <strong>$\\delta := \\frac{1}{3}\\epsilon$</strong> (B) guarantees that $0 < |x - 5| < \\delta \\implies |f(x) - 17| = 3|x - 5| < 3\\left(\\frac{1}{3}\\epsilon\\right) = \\epsilon$.'
  },
  {
    id: 'MA22-Q36',
    numberLabel: 'Q36',
    year: '22 Batch · Sept 2023',
    unit: 'Improper Integrals',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Tall Integrals · Convergence Tests (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Which of the following improper integrals converge\n' +
      'I. $\\displaystyle \\int_{0}^{1} \\frac{3\\,dx}{\\sqrt{1 - x^3}}$\n' +
      'II. $\\displaystyle \\int_{0}^{\\pi/2} \\log\\sin(x)\\,dx$\n' +
      'III. $\\displaystyle \\int_{0}^{\\infty} \\frac{\\sin^2 x}{x^2}\\,dx$',
    opts: [
      'only I and II',
      'only II and III',
      'only I and III',
      'Only I',
      'All the three integrals',
      'None of the above'
    ],
    ans: 4,
    hints: [
      'In I, $1 - x^3 = (1 - x)(1 + x + x^2)$, so near $x = 1^-$ the integrand behaves like $\\frac{\\sqrt{3}}{(1 - x)^{1/2}}$ ($p = \\frac{1}{2} < 1$, converges).',
      'In II, near $x = 0^+$, $\\log(\\sin x) \\sim \\log x$, and $\\int_0^1 \\log x\\,dx = -1$ converges.',
      'In III, $\\frac{\\sin^2 x}{x^2} \\to 1$ as $x \\to 0$ (no singularity at $0$), and $0 \\le \\frac{\\sin^2 x}{x^2} \\le \\frac{1}{x^2}$ on $[1, \\infty)$.'
    ],
    exp:
      '• <strong>I converges:</strong> The only singularity is at $x = 1^-$, where $\\frac{3}{\\sqrt{1 - x^3}} \\sim \\frac{\\sqrt{3}}{(1 - x)^{1/2}}$. Since $p = \\frac{1}{2} < 1$, it converges by limit comparison.<br>' +
      '• <strong>II converges:</strong> Near $x = 0^+$, $|\\log(\\sin x)| \\sim |\\log x|$, and $\\int_0^1 |\\log x|\\,dx = 1 < \\infty$ (in fact, $\\int_0^{\\pi/2} \\log(\\sin x)\\,dx = -\\frac{\\pi}{2}\\log 2$).<br>' +
      '• <strong>III converges:</strong> At $x = 0$, $\\lim_{x \\to 0} \\frac{\\sin^2 x}{x^2} = 1$, so $\\int_0^1$ is proper; on $[1, \\infty)$, $0 \\le \\frac{\\sin^2 x}{x^2} \\le \\frac{1}{x^2}$, which converges ($p = 2 > 1$).<br>' +
      'Hence <strong>All the three integrals</strong> converge (E).'
  },
  {
    id: 'MA22-Q37',
    numberLabel: 'Q37',
    year: '22 Batch · Sept 2023',
    unit: 'Linear Algebra · Linear Systems',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Linear System · Determinant & Uniqueness (7-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Given is a linear system of equations\n' +
      '$$\\begin{aligned} x_1 + 3x_2 + 7x_3 &= b_1 \\\\ x_1 + 4x_2 + 9x_3 &= b_2 \\\\ x_2 + 3x_3 &= b_3 \\end{aligned}$$\n' +
      'How many solutions does this system have?',
    opts: [
      'Precisely 1 solution for any choice of $b_1, b_2$ and $b_3$',
      'At least 1 for any choice of $b_1, b_2$ and $b_3$',
      'Either none or infinitely many, depending on the choice of $b_1, b_2$ and $b_3$',
      'At most 1 for any choice of $b_1, b_2$ and $b_3$',
      'Infinitely many for any choice of $b_1, b_2$ and $b_3$',
      'Either none, 1 or infinitely many, depending on the choice of $b_1, b_2$ and $b_3$',
      'None of the above'
    ],
    ans: 0,
    hints: [
      'Compute the determinant of the $3 \\times 3$ coefficient matrix $A$.',
      'Subtract row 1 from row 2 to get $(0, 1, 2)$, then subtract the new row 2 from row 3 to get $(0, 0, 1)$.',
      'Since $\\det A = 1 \\neq 0$, $A$ is invertible and $A\\mathbf{x} = \\mathbf{b}$ has a unique solution for every $\\mathbf{b}$.'
    ],
    exp:
      'The coefficient matrix is $A = \\begin{pmatrix} 1 & 3 & 7 \\\\ 1 & 4 & 9 \\\\ 0 & 1 & 3 \\end{pmatrix}$. Expanding along the first column gives $$\\det A = 1(4\\cdot 3 - 9\\cdot 1) - 1(3\\cdot 3 - 7\\cdot 1) = 3 - 2 = 1 \\neq 0.$$' +
      'Because $A$ is nonsingular, the system has <strong>precisely 1 solution for any choice of $b_1, b_2$ and $b_3$</strong> (A).'
  },
  {
    id: 'MA22-Q38',
    numberLabel: 'Q38',
    year: '22 Batch · Sept 2023',
    unit: 'Sequences & Series of Functions',
    section: 'Multiple Choice · Q1–Q38',
    layoutTag: 'Quantifier Logic · Pointwise vs Uniform Boundedness (5-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Let $\\{f_n\\}$ be a sequence of functions, each bounded on a set $A$. Which of the following is necessarily true?',
    opts: [
      '$\\exists M \\ge 0\\; \\forall n \\in \\mathbb{N},\\; \\forall x \\in A,\\; |f_n(x)| \\le M.$',
      '$\\forall n \\in \\mathbb{N},\\; \\exists M_n \\ge 0 : \\forall x \\in A,\\; |f_n(x)| \\le M_n.$',
      'Each $f_n$ is continuous on $A$.',
      '$\\{f_n\\}$ converges uniformly to a function $f$ on $A$, as $n$ is independent of $x$.',
      'None of the above is needed to be true in general.'
    ],
    ans: 1,
    hints: [
      'Translate "each $f_n$ is bounded on $A$" directly into quantifiers: for each $n \\in \\mathbb{N}$, there exists a bound $M_n$ depending on $n$.',
      'Option A asserts <em>uniform</em> boundedness (a single $M$ for all $n$), which fails for $f_n(x) = n$.',
      'Boundedness does not imply continuity (C) or convergence (D).'
    ],
    exp:
      'Saying that each $f_n$ is bounded on $A$ means precisely that for every $n \\in \\mathbb{N}$ there exists $M_n \\ge 0$ (which may depend on $n$) such that $|f_n(x)| \\le M_n$ for all $x \\in A$.<br>' +
      'Option A is stronger (uniform boundedness, violated by $f_n(x) = n$), and C, D are false in general. Hence <strong>B</strong> is necessarily true.'
  },
{
    id: 'MA22-Q39',
    numberLabel: 'Q39',
    year: '22 Batch · Sept 2023',
    unit: 'Differential Equations',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Linear First-Order ODE · Integrating Factor (5-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Solve\n' +
      '$$\\sin x \\frac{dy}{dx} + 3y = \\cos x.$$',
    opts: [
      '$y\\tan^3(x/2) = -\\frac{1}{3}\\tan^3(x/2) - 2\\tan(x/2) + 2\\tan^{-1} x + c$, where $c$ is an arbitrary constant.',
      '$(y + 1/3)\\tan^3(x/2) = 2\\tan(x/2) - x + c$, where $c$ is an arbitrary constant.',
      '$y\\tan^3(x) = -\\frac{1}{3}\\tan^3(x) - 2\\tan(x) + 2x + c$, where $c$ is an arbitrary constant.',
      '$y\\tan^3(x/2) = -\\frac{1}{3}\\tan^3(x/2) - 3\\tan(x/2) + \\tan^{-1} x + c$, where $c$ is an arbitrary constant.',
      'None of the above'
    ],
    ans: 1,
    hints: [
      'Divide by $\\sin x$ to write the linear first-order ODE in standard form: $\\frac{dy}{dx} + (3\\csc x)y = \\cot x$.',
      'Compute the integrating factor $\\mu(x) = \\exp\\left(3\\int \\csc x\\,dx\\right) = \\tan^3(x/2)$, using $\\int \\csc x\\,dx = \\ln|\\tan(x/2)|$.',
      'Use $\\cot x = \\frac{1 - t^2}{2t}$ with $t = \\tan(x/2)$ ($dx = \\frac{2\\,dt}{1+t^2}$) to integrate $\\int \\tan^3(x/2)\\cot x\\,dx = \\int \\frac{t^2(1-t^2)}{1+t^2}\\,dt$.'
    ],
    exp:
      'Write the ODE in standard linear form: $$\\frac{dy}{dx} + (3\\csc x)\\,y = \\cot x.$$' +
      'The integrating factor is $\\mu(x) = e^{3\\int \\csc x\\,dx} = e^{3\\ln|\\tan(x/2)|} = \\tan^3(x/2)$. Multiplying through gives $$\\frac{d}{dx}\\left[y\\tan^3(x/2)\\right] = \\tan^3(x/2)\\cot x.$$' +
      'Set $t = \\tan(x/2)$, so $\\cot x = \\frac{1-t^2}{2t}$ and $dx = \\frac{2\\,dt}{1+t^2}$: $$\\int t^3 \\cdot \\frac{1-t^2}{2t} \\cdot \\frac{2\\,dt}{1+t^2} = \\int \\frac{t^2 - t^4}{1+t^2}\\,dt = \\int \\left(-t^2 + 2 - \\frac{2}{1+t^2}\\right)dt = -\\frac{t^3}{3} + 2t - 2\\tan^{-1}(t) + c.$$' +
      'Since $2\\tan^{-1}(\\tan(x/2)) = x$, we obtain $y\\tan^3(x/2) = -\\frac{1}{3}\\tan^3(x/2) + 2\\tan(x/2) - x + c$, i.e. <strong>$(y + 1/3)\\tan^3(x/2) = 2\\tan(x/2) - x + c$</strong>.'
  },
  {
    id: 'MA22-Q40',
    numberLabel: 'Q40',
    year: '22 Batch · Sept 2023',
    unit: 'Vector Algebra',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Vector Triple Product · Basis Sum (8-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'If $\\mathbf{u} = \\mathbf{i} \\times (\\mathbf{i} \\times \\mathbf{a}) + \\mathbf{j} \\times (\\mathbf{j} \\times \\mathbf{a}) + \\mathbf{k} \\times (\\mathbf{k} \\times \\mathbf{a})$ for any vector $\\mathbf{a}$, then',
    opts: [
      '$\\mathbf{u} = 2\\mathbf{a}$',
      '$\\mathbf{u} = -2\\mathbf{a}$',
      '$\\mathbf{u} = -\\mathbf{a}$',
      '$\\mathbf{u} = \\mathbf{a}$',
      '$\\mathbf{u} = -4\\mathbf{a}$',
      '$\\mathbf{u} = 4\\mathbf{a}$',
      '$\\mathbf{u} = \\mathbf{0}$',
      'None of the above'
    ],
    ans: 1,
    hints: [
      'Apply the vector triple product (BAC–CAB) identity: $\\mathbf{e} \\times (\\mathbf{e} \\times \\mathbf{a}) = (\\mathbf{e}\\cdot\\mathbf{a})\\mathbf{e} - (\\mathbf{e}\\cdot\\mathbf{e})\\mathbf{a}$.',
      'For each unit basis vector $\\mathbf{e} \\in \\{\\mathbf{i}, \\mathbf{j}, \\mathbf{k}\\}$, we have $\\mathbf{e}\\cdot\\mathbf{e} = 1$, so $\\mathbf{i}\\times(\\mathbf{i}\\times\\mathbf{a}) = a_1\\mathbf{i} - \\mathbf{a}$.',
      'Sum over $\\mathbf{i}, \\mathbf{j}, \\mathbf{k}$ and use $a_1\\mathbf{i} + a_2\\mathbf{j} + a_3\\mathbf{k} = \\mathbf{a}$.'
    ],
    exp:
      'Using the BAC–CAB identity $\\mathbf{e} \\times (\\mathbf{e} \\times \\mathbf{a}) = (\\mathbf{e}\\cdot\\mathbf{a})\\mathbf{e} - (\\mathbf{e}\\cdot\\mathbf{e})\\mathbf{a}$ for $\\mathbf{e} \\in \\{\\mathbf{i}, \\mathbf{j}, \\mathbf{k}\\}$: $$\\mathbf{u} = (a_1\\mathbf{i} - \\mathbf{a}) + (a_2\\mathbf{j} - \\mathbf{a}) + (a_3\\mathbf{k} - \\mathbf{a}) = (a_1\\mathbf{i} + a_2\\mathbf{j} + a_3\\mathbf{k}) - 3\\mathbf{a} = \\mathbf{a} - 3\\mathbf{a} = -2\\mathbf{a}.$$'
  },
  {
    id: 'MA22-Q41',
    numberLabel: 'Q41',
    year: '22 Batch · Sept 2023',
    unit: 'Real Analysis',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Multi-Statement · Injectivity on R (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Which of the following function(s) is/are one-to-one?\n' +
      'I. $f(x) := x;\\; \\forall x \\in \\mathbb{R}$.\n' +
      'II. $g(x) := x^2;\\; \\forall x \\in \\mathbb{R}$.\n' +
      'III. $h(x) := x^3;\\; \\forall x \\in \\mathbb{R}$.',
    opts: [
      'Only I.',
      'Only II.',
      'Only III.',
      'Only I and III.',
      'All three are one-to-one.',
      'None of the above'
    ],
    ans: 3,
    hints: [
      'A function is one-to-one (injective) on $\\mathbb{R}$ if $F(x_1) = F(x_2) \\implies x_1 = x_2$.',
      'Check $g(x) = x^2$ on symmetric inputs such as $x = 1$ and $x = -1$.',
      'Both $f(x) = x$ and $h(x) = x^3$ are strictly increasing on $\\mathbb{R}$, hence injective.'
    ],
    exp:
      '• <strong>I. True:</strong> $f(x_1) = f(x_2) \\implies x_1 = x_2$, so $f(x) = x$ is one-to-one.<br>' +
      '• <strong>II. False:</strong> $g(1) = g(-1) = 1$ with $1 \\ne -1$, so $g(x) = x^2$ is not one-to-one on $\\mathbb{R}$.<br>' +
      '• <strong>III. True:</strong> $h(x) = x^3$ is strictly increasing on $\\mathbb{R}$ (taking cube roots gives $x_1 = x_2$), so it is one-to-one.<br>' +
      'Hence <strong>Only I and III</strong>.'
  },
  {
    id: 'MA22-Q42',
    numberLabel: 'Q42',
    year: '22 Batch · Sept 2023',
    unit: 'Beta & Gamma Functions',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Multi-Statement · Gamma Function Representations (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Which of the following statements are true\n' +
      'I. $\\Gamma(x)$ converges everywhere.\n' +
      'II. $\\displaystyle \\int_0^1 \\left(\\log \\frac{1}{x}\\right)^{n-1} dx;\\; n > 0$, converge.\n' +
      'III. $\\displaystyle \\frac{1}{n} \\int_0^\\infty e^{-t^{1/n}} dt,\\; n > 0$ converge.\n' +
      'IV. $\\displaystyle \\int_0^1 \\left(\\log \\frac{1}{x}\\right)^{n-1} dx = \\frac{1}{n} \\int_0^\\infty e^{-t^{1/n}} dt,\\; n > 0$.',
    opts: [
      'All the statements',
      'I and III only',
      'I and II only',
      'II and III only',
      'II, III, and IV only',
      'None of the above'
    ],
    ans: 4,
    hints: [
      'Check Statement I: the Gamma integral $\\Gamma(x) = \\int_0^\\infty t^{x-1} e^{-t}\\,dt$ converges only for $x > 0$ (and its analytic continuation has poles at $0, -1, -2, \\dots$).',
      'In II, substitute $u = \\log(1/x)$ (so $x = e^{-u}$, $dx = -e^{-u}\\,du$) to transform the integral into $\\Gamma(n)$.',
      'In III, substitute $u = t^{1/n}$ (so $t = u^n$, $dt = n u^{n-1}\\,du$) to also recover $\\Gamma(n)$.'
    ],
    exp:
      '• <strong>I. False:</strong> $\\Gamma(x) = \\int_0^\\infty t^{x-1} e^{-t}\\,dt$ converges only for $x > 0$ (it diverges for $x \\le 0$).<br>' +
      '• <strong>II. True:</strong> Putting $u = \\log(1/x)$ ($x = e^{-u},\\; dx = -e^{-u}\\,du$) gives $\\int_0^\\infty u^{n-1} e^{-u}\\,du = \\Gamma(n)$, which converges for all $n > 0$.<br>' +
      '• <strong>III. True:</strong> Putting $u = t^{1/n}$ ($t = u^n,\\; dt = n u^{n-1}\\,du$) gives $\\frac{1}{n}\\int_0^\\infty e^{-u} n u^{n-1}\\,du = \\Gamma(n)$, which converges for all $n > 0$.<br>' +
      '• <strong>IV. True:</strong> Both integrals equal $\\Gamma(n)$ for all $n > 0$.<br>' +
      'Therefore <strong>II, III, and IV only</strong>.'
  },
  {
    id: 'MA22-Q43',
    numberLabel: 'Q43',
    year: '22 Batch · Sept 2023',
    unit: 'Vector Algebra',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Dot Product Equations (8-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Which of the following is true for both equations\n' +
      '$$\\mathbf{a}\\cdot\\mathbf{a} = 0 \\quad \\text{and} \\quad \\mathbf{a}\\cdot\\mathbf{b} = 0$$',
    opts: [
      '$\\mathbf{a} = \\mathbf{0}$; $\\mathbf{b}$ is any vector',
      '$\\mathbf{a} = \\mathbf{0}$; $\\mathbf{b} \\ne \\mathbf{0}$',
      '$\\mathbf{a} \\ne \\mathbf{0}$; $\\mathbf{b} = \\mathbf{0}$',
      '$\\mathbf{a} \\ne \\mathbf{0}$; $\\mathbf{b} \\ne \\mathbf{0}$',
      '$\\mathbf{a}$ is any vector; $\\mathbf{b} = \\mathbf{0}$',
      '$\\mathbf{a}$ is any vector; $\\mathbf{b}$ is any vector',
      '$\\mathbf{a}$ is any vector; $\\mathbf{b} \\ne \\mathbf{0}$',
      'None of the above'
    ],
    ans: 0,
    hints: [
      'Recall that $\\mathbf{a}\\cdot\\mathbf{a} = \\|\\mathbf{a}\\|^2$.',
      'In $\\mathbb{R}^n$, $\\|\\mathbf{a}\\|^2 = 0$ if and only if $\\mathbf{a} = \\mathbf{0}$.',
      'Once $\\mathbf{a} = \\mathbf{0}$, check what restriction (if any) $\\mathbf{0}\\cdot\\mathbf{b} = 0$ places on $\\mathbf{b}$.'
    ],
    exp:
      'Since $\\mathbf{a}\\cdot\\mathbf{a} = \\|\\mathbf{a}\\|^2 = 0$, we must have $\\mathbf{a} = \\mathbf{0}$. With $\\mathbf{a} = \\mathbf{0}$, the second equation $\\mathbf{0}\\cdot\\mathbf{b} = 0$ holds automatically for every vector $\\mathbf{b}$. Hence <strong>$\\mathbf{a} = \\mathbf{0}$; $\\mathbf{b}$ is any vector</strong>.'
  },
  {
    id: 'MA22-Q44',
    numberLabel: 'Q44',
    year: '22 Batch · Sept 2023',
    unit: 'Real Analysis',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Oscillating Limit at Zero (5-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Consider $f : \\mathbb{R} \\setminus \\{0\\} \\to \\mathbb{R}$ defined as $f(x) = \\sin\\left(\\frac{1}{x}\\right);\\; \\forall x \\ne 0$. Which of the following is true?',
    opts: [
      '$\\lim_{x\\to 0} f(x) = 1$, because the convergence is independent of $x$.',
      '$\\lim_{x\\to 0} f(x)$ exists because $|\\sin x| \\le 1;\\; \\forall x \\in \\mathbb{R}$.',
      '$\\lim_{x\\to 0} f(x) = \\infty$.',
      '$\\lim_{x\\to 0^-} f(x) = \\infty$.',
      '$\\lim_{x\\to 0^+} f(x)$ does not exist.'
    ],
    ans: 4,
    hints: [
      'As $x \\to 0^+$, $\\frac{1}{x} \\to +\\infty$, so $\\sin(1/x)$ oscillates endlessly between $-1$ and $1$.',
      'Consider two positive sequences approaching $0$: $x_n = \\frac{1}{2n\\pi}$ and $y_n = \\frac{1}{2n\\pi + \\pi/2}$.',
      'Since $f(x_n) = 0$ while $f(y_n) = 1$, the right-hand limit $\\lim_{x\\to 0^+} f(x)$ cannot exist.'
    ],
    exp:
      'Take $x_n = \\frac{1}{2n\\pi} \\to 0^+$ and $y_n = \\frac{1}{2n\\pi + \\pi/2} \\to 0^+$. Then $f(x_n) = \\sin(2n\\pi) = 0$ while $f(y_n) = \\sin(2n\\pi + \\pi/2) = 1$. Since two sequences approaching $0^+$ yield different limits, <strong>$\\lim_{x\\to 0^+} f(x)$ does not exist</strong> (and $|f(x)| \\le 1$ rules out $\\pm\\infty$).'
  },
  {
    id: 'MA22-Q45',
    numberLabel: 'Q45',
    year: '22 Batch · Sept 2023',
    unit: 'Riemann Integration',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Limit of Product · Riemann Sum (8-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Find the value of\n' +
      '$$\\lim_{n\\to\\infty} \\left\\{ \\left(1 + \\frac{1}{n}\\right)\\left(1 + \\frac{2}{n}\\right)\\cdots\\left(1 + \\frac{3n}{n}\\right) \\right\\}^{1/n}.$$',
    opts: [
      '$\\dfrac{5^5}{e^4}$',
      '$\\dfrac{4^4}{e^3}$',
      '$\\dfrac{5^{\\frac{5}{4}}}{e}$',
      '$1$',
      '$\\dfrac{3^3}{e^2}$',
      '$0$',
      '$\\infty$',
      'None of the above'
    ],
    ans: 1,
    hints: [
      'Let $L$ be the limit and take the natural logarithm: $\\ln L = \\lim_{n\\to\\infty} \\frac{1}{n} \\sum_{k=1}^{3n} \\ln\\left(1 + \\frac{k}{n}\\right)$.',
      'Recognize this as a Riemann sum for $\\int_0^3 \\ln(1 + x)\\,dx$ (note the upper index is $3n$, so $x = k/n$ runs from $0$ to $3$).',
      'Evaluate $\\int_0^3 \\ln(1 + x)\\,dx = [(1+x)\\ln(1+x) - x]_0^3 = 4\\ln 4 - 3$ and exponentiate.'
    ],
    exp:
      'Let $L$ be the limit. Taking $\\ln$ converts the product into a Riemann sum: $$\\ln L = \\lim_{n\\to\\infty} \\frac{1}{n} \\sum_{k=1}^{3n} \\ln\\left(1 + \\frac{k}{n}\\right) = \\int_0^3 \\ln(1 + x)\\,dx.$$' +
      'Integrating by parts (or substituting $u = 1 + x$): $$\\int_0^3 \\ln(1 + x)\\,dx = \\Big[(1 + x)\\ln(1 + x) - x\\Big]_0^3 = (4\\ln 4 - 3) - 0 = \\ln(4^4) - 3.$$' +
      'Exponentiating gives $L = e^{\\ln(4^4) - 3} = \\mathbf{\\dfrac{4^4}{e^3}}$.'
  },
  {
    id: 'MA22-Q46',
    numberLabel: 'Q46',
    year: '22 Batch · Sept 2023',
    unit: 'Vector Geometry',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Line of Intersection of Planes (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'What is the line of intersection of the planes $x + y + z = 3$ and $2x + 3y + z = 5$',
    opts: [
      '$\\dfrac{x}{-2} = y + 1 = z + 2$',
      '$\\dfrac{x}{2} = y + 1 = z + 2$',
      '$\\dfrac{x}{-2} = y + 1 = z - 2$',
      '$\\dfrac{x}{-2} = y - 1 = z + 2$',
      '$\\dfrac{x}{-2} = (y + 1)/2 = z + 2$',
      'None of the above'
    ],
    ans: 5,
    hints: [
      'Find the direction vector by taking the cross product of the two plane normals: $(1, 1, 1) \\times (2, 3, 1) = (-2, 1, 1)$.',
      'Find a point on both planes by setting $x = 0$: solve $y + z = 3$ and $3y + z = 5$ to get $(0, 1, 2)$.',
      'Write the symmetric equation $\\frac{x}{-2} = y - 1 = z - 2$ and check whether any of options A–E matches (or even passes through a point on $x + y + z = 3$).'
    ],
    exp:
      'The normal vectors are $\\mathbf{n}_1 = (1, 1, 1)$ and $\\mathbf{n}_2 = (2, 3, 1)$, so the direction vector is $$\\mathbf{d} = \\mathbf{n}_1 \\times \\mathbf{n}_2 = (-2, 1, 1).$$' +
      'Setting $x = 0$ gives $y + z = 3$ and $3y + z = 5$, which yields $y = 1$ and $z = 2$, i.e. the point $(0, 1, 2)$. Thus the line of intersection is $$\\frac{x}{-2} = y - 1 = z - 2.$$' +
      'Checking options A–E at $x = 0$ gives $(0,-1,-2)$, $(0,-1,-2)$, $(0,-1,2)$, $(0,1,-2)$, and $(0,-1,-2)$, none of which satisfies $x + y + z = 3$. Hence <strong>None of the above</strong>.'
  },
  {
    id: 'MA22-Q47',
    numberLabel: 'Q47',
    year: '22 Batch · Sept 2023',
    unit: 'Real Analysis',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Order Limit Theorem · Strict Inequality (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Let $a \\in \\mathbb{R}$ and let $f : \\mathbb{R} \\to \\mathbb{R}$ be such that $f(x) > 0;\\; \\forall x \\in \\mathbb{R}$. If\n' +
      '$$L := \\lim_{x\\to a} f(x)$$\n' +
      'exists and is finite, then necessarily',
    opts: [
      '$L > 0$',
      '$L < 0$',
      '$L \\ge 0$',
      '$L \\le 0$',
      'Since $f$ is increasing, $L = \\infty$',
      'None of the above'
    ],
    ans: 2,
    hints: [
      'Strict inequalities are not always preserved in the limit—they relax to non-strict inequalities.',
      'By the order limit theorem, $f(x) > 0$ for all $x$ implies $L = \\lim_{x\\to a} f(x) \\ge 0$.',
      'Can $L = 0$? Test $f(x) = (x - a)^2$ for $x \\ne a$ and $f(a) = 1$: then $f(x) > 0$ everywhere, yet $\\lim_{x\\to a} f(x) = 0$.'
    ],
    exp:
      'If $L < 0$, taking $\\epsilon = -L/2 > 0$ would force $f(x) < L/2 < 0$ near $a$, contradicting $f(x) > 0$. Thus $L \\ge 0$ always holds. However, $L = 0$ is possible: e.g. $f(x) = (x - a)^2$ for $x \\ne a$ and $f(a) = 1$ satisfies $f(x) > 0$ everywhere with $\\lim_{x\\to a} f(x) = 0$. Hence necessarily <strong>$L \\ge 0$</strong>.'
  },
  {
    id: 'MA22-Q48',
    numberLabel: 'Q48',
    year: '22 Batch · Sept 2023',
    unit: 'Integration',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Inverse Function Integral · Integration by Parts (8-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Let $g$ be a one to one differentiable function on an open interval $I$. Then $J = g(I)$ is an open interval and the inverse function $g^{-1}$ is differentiable on $J$. Find the value of\n' +
      '$$\\int_a^b x g(x) + \\frac{1}{2} \\int_{g(a)}^{g(b)} [g^{-1}(u)]^2 du.$$',
    opts: [
      '$\\dfrac{1}{2}\\cdot[b^2 g(b) - a^2 g(a)]$',
      '$b g(b) - a g(a)$',
      '$b^2 g(b) - a^2 g(a)$',
      '$g(b) - g(a)$',
      '$[g(b) - g(a)]^2$',
      '$(b - a)^2 [g(b) - g(a)]$',
      '$b - a$',
      'None of the above'
    ],
    ans: 0,
    hints: [
      'In the second integral, substitute $u = g(x)$, so $g^{-1}(u) = x$, $du = g\'(x)\\,dx$, and the limits change from $g(a), g(b)$ to $a, b$.',
      'Combine the two integrals into a single integral from $a$ to $b$: $\\int_a^b \\left[x g(x) + \\frac{1}{2} x^2 g\'(x)\\right] dx$.',
      'Recognize the integrand as the exact derivative $\\frac{d}{dx}\\left[\\frac{1}{2} x^2 g(x)\\right]$ and apply the Fundamental Theorem of Calculus.'
    ],
    exp:
      'Substitute $u = g(x)$ in the second integral, so $g^{-1}(u) = x$ and $du = g\'(x)\\,dx$: $$\\frac{1}{2}\\int_{g(a)}^{g(b)} [g^{-1}(u)]^2\\,du = \\frac{1}{2}\\int_a^b x^2 g\'(x)\\,dx.$$' +
      'Adding the two integrals gives $$\\int_a^b \\left(x g(x) + \\frac{1}{2} x^2 g\'(x)\\right)dx = \\int_a^b \\frac{d}{dx}\\left[\\frac{1}{2} x^2 g(x)\\right]dx = \\mathbf{\\frac{1}{2}\\,[b^2 g(b) - a^2 g(a)]}.$$'
  },
  {
    id: 'MA22-Q49',
    numberLabel: 'Q49',
    year: '22 Batch · Sept 2023',
    unit: 'Linear Algebra',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: '2x2 Matrix Eigenvectors (8-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'The eigenvectors of the matrix\n' +
      '$$A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 2 \\end{pmatrix}$$\n' +
      'are written in the form $\\begin{pmatrix} 1 \\\\ a \\end{pmatrix}$ and $\\begin{pmatrix} 1 \\\\ b \\end{pmatrix}$. What is $a + b$ equals to',
    opts: [
      '$1$',
      '$0$',
      '$\\dfrac{1}{2}$',
      '$\\dfrac{1}{4}$',
      '$2$',
      '$\\dfrac{1}{3}$',
      '$3$',
      'None of the above'
    ],
    ans: 2,
    hints: [
      '$A$ is upper triangular, so its eigenvalues are its diagonal entries: $\\lambda_1 = 1$ and $\\lambda_2 = 2$.',
      'For $\\lambda_1 = 1$, solve $(A - I)\\begin{pmatrix}1\\\\a\\end{pmatrix} = \\mathbf{0}$ to find $a = 0$.',
      'For $\\lambda_2 = 2$, solve $(A - 2I)\\begin{pmatrix}1\\\\b\\end{pmatrix} = \\mathbf{0}$ to find $b = \\frac{1}{2}$, then add $a + b$.'
    ],
    exp:
      'Since $A$ is upper triangular, its eigenvalues are $\\lambda_1 = 1$ and $\\lambda_2 = 2$.<br>' +
      '• For $\\lambda_1 = 1$: $(A - I)\\begin{pmatrix}1\\\\a\\end{pmatrix} = \\begin{pmatrix}0 & 2\\\\0 & 1\\end{pmatrix}\\begin{pmatrix}1\\\\a\\end{pmatrix} = \\begin{pmatrix}2a\\\\a\\end{pmatrix} = \\mathbf{0} \\implies a = 0$.<br>' +
      '• For $\\lambda_2 = 2$: $(A - 2I)\\begin{pmatrix}1\\\\b\\end{pmatrix} = \\begin{pmatrix}-1 & 2\\\\0 & 0\\end{pmatrix}\\begin{pmatrix}1\\\\b\\end{pmatrix} = \\begin{pmatrix}-1+2b\\\\0\\end{pmatrix} = \\mathbf{0} \\implies b = \\frac{1}{2}$.<br>' +
      'Therefore $a + b = 0 + \\frac{1}{2} = \\mathbf{\\dfrac{1}{2}}$.'
  },
  {
    id: 'MA22-Q50',
    numberLabel: 'Q50',
    year: '22 Batch · Sept 2023',
    unit: 'Real Analysis',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Epsilon-Delta Negation · Discontinuity (5-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Let $a \\in \\mathbb{R}$ and $f : \\mathbb{R} \\to \\mathbb{R}$ be a function. Which of the following is equivalent to $f$ is not continuous at $a$ ?',
    opts: [
      '$\\exists \\epsilon_0 > 0 : \\forall \\delta > 0, \\exists x \\in \\mathbb{R}\\; |x - a| < \\delta \\text{ and } |f(x) - f(a)| \\ge \\epsilon_0$.',
      '$\\exists \\epsilon_0 > 0\\; \\exists x \\in \\mathbb{R} : \\forall \\delta > 0,\\; |x - a| < \\delta \\text{ and } |f(x) - f(a)| \\ge \\epsilon_0$.',
      '$\\exists \\epsilon_0 > 0 : \\forall \\delta > 0, \\exists x \\in \\mathbb{R} : |x - a| \\ge \\delta \\text{ and } |f(x) - f(a)| \\ge \\epsilon_0$.',
      '$\\exists \\epsilon_0 > 0, \\exists x \\in \\mathbb{R} : \\forall \\delta > 0,\\; |x - a| \\ge \\delta \\text{ and } |f(x) - f(a)| \\ge \\epsilon_0$.',
      '$\\exists \\epsilon_0 < 0, \\exists x \\in \\mathbb{R} : \\forall \\delta < 0,\\; |x - a| \\ge \\delta \\text{ and } |f(x) - f(a)| \\ge \\epsilon_0$.'
    ],
    ans: 0,
    hints: [
      'Write the $\\epsilon$–$\\delta$ definition of continuity at $a$: $\\forall \\epsilon > 0,\\; \\exists \\delta > 0,\\; \\forall x \\in \\mathbb{R}\\; (|x - a| < \\delta \\implies |f(x) - f(a)| < \\epsilon)$.',
      'Negate each quantifier in order: $\\forall \\to \\exists$, $\\exists \\to \\forall$, $\\forall \\to \\exists$, keeping the quantifier order intact.',
      'Negate the implication $P \\implies Q$ as "$P$ and not $Q$": $|x - a| < \\delta$ and $|f(x) - f(a)| \\ge \\epsilon_0$.'
    ],
    exp:
      'Continuity at $a$ is $\\forall \\epsilon > 0,\\; \\exists \\delta > 0,\\; \\forall x \\in \\mathbb{R},\\; (|x - a| < \\delta \\implies |f(x) - f(a)| < \\epsilon)$. Negating flips each quantifier in place and turns $P \\implies Q$ into $P \\land \\neg Q$: $$\\exists \\epsilon_0 > 0 : \\forall \\delta > 0,\\; \\exists x \\in \\mathbb{R},\\; |x - a| < \\delta \\text{ and } |f(x) - f(a)| \\ge \\epsilon_0.$$'
  },
  {
    id: 'MA22-Q51',
    numberLabel: 'Q51',
    year: '22 Batch · Sept 2023',
    unit: 'Riemann Integration',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Integral Bounds · Comparison (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Find $A$ and $B$ such that,\n' +
      '$$A \\le \\int_0^\\pi \\frac{2x^2\\,dx}{5 + 3\\cos x} \\le B.$$',
    opts: [
      '$A = \\dfrac{\\pi^3}{24},\\; B = \\dfrac{\\pi^3}{6}$',
      '$A = \\dfrac{\\pi^3}{12},\\; B = \\dfrac{\\pi^3}{3}$',
      '$A = \\dfrac{\\pi^2}{24},\\; B = \\dfrac{\\pi^2}{6}$',
      '$A = \\dfrac{\\pi^3}{15},\\; B = \\dfrac{\\pi^3}{6}$',
      '$A = \\dfrac{\\pi^3}{6},\\; B = \\dfrac{\\pi^3}{24}$',
      'None of the above'
    ],
    ans: 1,
    hints: [
      'On $[0, \\pi]$, $-1 \\le \\cos x \\le 1$, so bound the denominator $5 + 3\\cos x$ between $2$ and $8$.',
      'Since $2x^2 \\ge 0$, taking reciprocals gives $\\frac{2x^2}{8} \\le \\frac{2x^2}{5 + 3\\cos x} \\le \\frac{2x^2}{2}$.',
      'Integrate $\\frac{x^2}{4}$ and $x^2$ from $0$ to $\\pi$ to get $A = \\frac{\\pi^3}{12}$ and $B = \\frac{\\pi^3}{3}$.'
    ],
    exp:
      'For $x \\in [0, \\pi]$, $-1 \\le \\cos x \\le 1$, so $2 \\le 5 + 3\\cos x \\le 8$. Since $2x^2 \\ge 0$: $$\\frac{2x^2}{8} \\le \\frac{2x^2}{5 + 3\\cos x} \\le \\frac{2x^2}{2}.$$' +
      'Integrating over $[0, \\pi]$ gives $$\\int_0^\\pi \\frac{x^2}{4}\\,dx = \\frac{\\pi^3}{12} \\le \\int_0^\\pi \\frac{2x^2\\,dx}{5 + 3\\cos x} \\le \\int_0^\\pi x^2\\,dx = \\frac{\\pi^3}{3}.$$' +
      'Hence <strong>$A = \\dfrac{\\pi^3}{12},\\; B = \\dfrac{\\pi^3}{3}$</strong>.'
  },
  {
    id: 'MA22-Q52',
    numberLabel: 'Q52',
    year: '22 Batch · Sept 2023',
    unit: 'Linear Algebra',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: '3x3 Matrix · Trace & Determinant (8-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Which pair gives the sum and product of the eigenvalues of the matrix $A$ respectively\n' +
      '$$A = \\begin{pmatrix} 3 & 1 & 2 \\\\ 5 & 2 & 3 \\\\ 1 & 0 & 2 \\end{pmatrix}$$',
    opts: [
      '$(7, 8)$',
      '$(6, 1)$',
      '$(2, 6)$',
      '$(7, 1)$',
      '$(1, 7)$',
      '$(1, 6)$',
      '$(8, 7)$',
      'None of the above'
    ],
    ans: 3,
    hints: [
      'The sum of the eigenvalues of any square matrix equals its trace (sum of diagonal entries).',
      'Compute $\\operatorname{tr}(A) = 3 + 2 + 2 = 7$.',
      'The product of the eigenvalues equals $\\det(A)$; expand along the third row (which has a zero) to compute $\\det(A)$.'
    ],
    exp:
      '• <strong>Sum of eigenvalues</strong> $= \\operatorname{tr}(A) = 3 + 2 + 2 = 7$.<br>' +
      '• <strong>Product of eigenvalues</strong> $= \\det(A)$. Expanding along Row 3: $$\\det(A) = 1(1\\cdot 3 - 2\\cdot 2) - 0 + 2(3\\cdot 2 - 1\\cdot 5) = -1 + 2(1) = 1.$$' +
      'Thus the pair is <strong>$(7, 1)$</strong>.'
  },
  {
    id: 'MA22-Q53',
    numberLabel: 'Q53',
    year: '22 Batch · Sept 2023',
    unit: 'Real Analysis',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Quantifier Negation · Turn-Back Point (5-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Given $n_1 \\in \\mathbb{N}$, a point $u_{n_1}$ is said to be a turn-back point of the sequence $\\{u_n\\}_{n\\in\\mathbb{N}}$ if and only if\n' +
      '$$\\forall n > n_1,\\quad u_n \\le u_{n_1}.$$\n' +
      'Which of the following can be implied from the statement "$u_{n_1}$ is not a turn-back point of $\\{u_n\\}_{n\\in\\mathbb{N}}$"?',
    opts: [
      '$\\forall n > n_1,\\; u_n > u_{n_1}$.',
      '$\\forall n < n_1,\\; u_n > u_{n_1}$.',
      '$\\exists n_2 \\le n_1,\\; u_{n_2} > u_{n_1}$.',
      '$\\exists n_2 > n_1,\\; u_{n_2} > u_{n_1}$.',
      'None of the above'
    ],
    ans: 3,
    hints: [
      'To negate a universal statement "$\\forall n > n_1,\\; P(n)$", replace $\\forall$ with $\\exists$ and keep the domain condition $n > n_1$.',
      'Negate the inequality $u_n \\le u_{n_1}$ to get $u_n > u_{n_1}$.',
      'Renaming the witness index to $n_2$ gives $\\exists n_2 > n_1,\\; u_{n_2} > u_{n_1}$.'
    ],
    exp:
      'Negating $\\forall n > n_1,\\; u_n \\le u_{n_1}$ flips $\\forall$ to $\\exists$ (preserving the domain $n_2 > n_1$) and negates $u_{n_2} \\le u_{n_1}$ to $u_{n_2} > u_{n_1}$: $$\\exists n_2 > n_1,\\quad u_{n_2} > u_{n_1}.$$'
  },
  {
    id: 'MA22-Q54',
    numberLabel: 'Q54',
    year: '22 Batch · Sept 2023',
    unit: 'Riemann Integration',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Multi-Statement · Darboux Sums (8-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Let $f, g : [a, b] \\to \\mathbb{R}$ be bounded, Riemann integrable functions on $[a, b]$. For any $\\epsilon$ there exist partitions $P_1$ on $[a, c]$ and $P_2$ on $[c, b]$. Now, let $P$ be $P = P_1 \\cup P_2$. Which of the following are true.\n' +
      'I. $U(f; P) = U(f; P_1) + U(f; P_2)$.\n' +
      'II. $\\displaystyle \\int_a^b f \\le U(f, P_1)$.\n' +
      'III. $L(f + g; P) \\le L(f; P) + L(g; P)$.\n' +
      'IV. $L(f; P_1) \\ge U(f; P_1) - \\epsilon$.\n' +
      'V. $L(f; P) \\le U(f; P_1) + U(f; P_2)$.\n' +
      'VI. $U(f + g; P) \\le U(f; P) + U(g; P)$.',
    opts: [
      'I, III, and V only.',
      'I only.',
      'VI only.',
      'I, III, and IV only.',
      'I, III, and VI only.',
      'I, IV and V only.',
      'II only.',
      'None of the above.'
    ],
    ans: 7,
    hints: [
      'Check III carefully: since $\\inf(f + g) \\ge \\inf f + \\inf g$, the lower sum satisfies $L(f+g; P) \\ge L(f; P) + L(g; P)$—so III has the inequality reversed!',
      'Check VI: since $\\sup(f + g) \\le \\sup f + \\sup g$, $U(f+g; P) \\le U(f; P) + U(g; P)$ is TRUE.',
      'Check I, IV, and V: I is exact additivity of $U$, IV is the Riemann criterion on $[a, c]$, and V holds because $L(f; P) \\le U(f; P) = U(f; P_1) + U(f; P_2)$. Since I, IV, V, and VI are all true, check the options.'
    ],
    exp:
      '• <strong>I. True:</strong> $P = P_1 \\cup P_2$ splits $[a, b]$ at $c$, so $U(f; P) = U(f; P_1) + U(f; P_2)$.<br>' +
      '• <strong>II. False:</strong> $U(f; P_1)$ only integrates over $[a, c]$, not $[a, b]$.<br>' +
      '• <strong>III. False:</strong> $\\inf(f+g) \\ge \\inf f + \\inf g \\implies L(f+g; P) \\ge L(f; P) + L(g; P)$ (inequality is backwards).<br>' +
      '• <strong>IV. True:</strong> By Riemann integrability on $[a, c]$, $P_1$ can be chosen with $U(f; P_1) - L(f; P_1) < \\epsilon$, so $L(f; P_1) \\ge U(f; P_1) - \\epsilon$.<br>' +
      '• <strong>V. True:</strong> $L(f; P) \\le U(f; P) = U(f; P_1) + U(f; P_2)$.<br>' +
      '• <strong>VI. True:</strong> $\\sup(f+g) \\le \\sup f + \\sup g \\implies U(f+g; P) \\le U(f; P) + U(g; P)$.<br>' +
      'The true statements are I, IV, V, and VI, which is not listed among A–G. Hence <strong>None of the above</strong>.'
  },
  {
    id: 'MA22-Q55',
    numberLabel: 'Q55',
    year: '22 Batch · Sept 2023',
    unit: 'Linear Algebra',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Overdetermined Linear Systems (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'An overdetermined linear system is a linear system with more equations than variables. What are the possibilities for the number of solutions of an overdetermined system.',
    opts: [
      'It may have no solutions, one solution, or infinitely many solutions.',
      'It must have infinitely many solutions.',
      'It either has no solutions or precisely one solution.',
      'It either has precisely one solution or infinitely many solutions.',
      'It either has no solutions or infinitely many solutions.',
      'None of the above.'
    ],
    ans: 0,
    hints: [
      'Think of $3$ equations in $2$ unknowns ($x, y$): geometrically, $3$ lines in the plane.',
      'Three lines can fail to meet at a common point (0 solutions), meet at a single point (1 solution), or all coincide into the same line ($\\infty$ solutions).',
      'Therefore all three standard outcomes for a linear system remain possible.'
    ],
    exp:
      'An overdetermined system (e.g. $3$ equations in $2$ variables) can have:<br>' +
      '• <strong>No solutions:</strong> $x = 1,\\; x = 2,\\; y = 0$.<br>' +
      '• <strong>One solution:</strong> $x = 1,\\; y = 2,\\; x + y = 3$.<br>' +
      '• <strong>Infinitely many solutions:</strong> $x + y = 1,\\; 2x + 2y = 2,\\; 3x + 3y = 3$.<br>' +
      'Hence <strong>It may have no solutions, one solution, or infinitely many solutions</strong>.'
  },
  {
    id: 'MA22-Q56',
    numberLabel: 'Q56',
    year: '22 Batch · Sept 2023',
    unit: 'Real Analysis',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Existential Quantifier Interpretation (5-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Let $f : \\mathbb{R} \\to \\mathbb{R}$ be a function. What is meant by the statement\n' +
      '$$\\exists x \\in \\mathbb{R},\\quad f(x) = 0.$$',
    opts: [
      'Equation $f(x) = 0$ has exactly one real root.',
      'Equation $f(x) = 0$ has two distinct real roots.',
      'Equation $f(x) = 0$ has at least one real root.',
      '$f$ is monotonically increasing on $\\mathbb{R}$.',
      'None of the above.'
    ],
    ans: 2,
    hints: [
      'The existential quantifier $\\exists x \\in \\mathbb{R}$ means "there exists at least one real number $x$".',
      'Uniqueness ("exactly one") would require the stronger symbol $\\exists!$.',
      'Therefore $\\exists x \\in \\mathbb{R},\\; f(x) = 0$ means the equation $f(x) = 0$ has at least one real root.'
    ],
    exp:
      'The quantifier $\\exists x \\in \\mathbb{R}$ asserts existence of <em>at least one</em> $x \\in \\mathbb{R}$ satisfying $f(x) = 0$ (without restricting whether there are more). Hence <strong>Equation $f(x) = 0$ has at least one real root</strong>.'
  },
  {
    id: 'MA22-Q57',
    numberLabel: 'Q57',
    year: '22 Batch · Sept 2023',
    unit: 'Calculus',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Leibniz Integral Rule · Local Maximum (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'The following function is defined for all positive $x$\n' +
      '$$f(x) = \\int_x^{2x} \\frac{\\sin t}{t}\\,dt.$$\n' +
      'At what value of $x$ on the interval $\\left(0, \\dfrac{3\\pi}{2}\\right)$ does this function attain a local maximum',
    opts: [
      '$\\dfrac{\\pi}{6}$',
      '$\\dfrac{\\pi}{3}$',
      '$\\dfrac{\\pi}{2}$',
      '$\\pi$',
      '$\\dfrac{2\\pi}{3}$',
      'None of the above'
    ],
    ans: 1,
    hints: [
      'Differentiate using the Leibniz rule: $f\'(x) = \\frac{\\sin(2x)}{2x}\\cdot 2 - \\frac{\\sin x}{x}\\cdot 1 = \\frac{\\sin(2x) - \\sin x}{x}$.',
      'Factor using $\\sin(2x) = 2\\sin x\\cos x$: $f\'(x) = \\frac{\\sin x\\,(2\\cos x - 1)}{x} = 0$ on $(0, 3\\pi/2)$ gives $x = \\frac{\\pi}{3}$ and $x = \\pi$.',
      'Check the sign of $f\'(x)$ around $x = \\frac{\\pi}{3}$: it changes from positive to negative, so $x = \\frac{\\pi}{3}$ is a local maximum.'
    ],
    exp:
      'By the Fundamental Theorem of Calculus and the chain rule: $$f\'(x) = \\frac{\\sin(2x)}{2x}(2) - \\frac{\\sin x}{x} = \\frac{\\sin(2x) - \\sin x}{x} = \\frac{\\sin x\\,(2\\cos x - 1)}{x}.$$' +
      'On $(0, 3\\pi/2)$, $f\'(x) = 0$ at $x = \\frac{\\pi}{3}$ ($\\cos x = \\frac{1}{2}$) and $x = \\pi$ ($\\sin x = 0$). Since $f\'(x) > 0$ on $(0, \\pi/3)$ and $f\'(x) < 0$ on $(\\pi/3, \\pi)$, $f$ attains a local maximum at <strong>$x = \\dfrac{\\pi}{3}$</strong> (while $x = \\pi$ is a local minimum).'
  },
  {
    id: 'MA22-Q58',
    numberLabel: 'Q58',
    year: '22 Batch · Sept 2023',
    unit: 'Linear Algebra',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Underdetermined Linear Systems (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'An underdetermined linear system is a linear system with fewer equations than variables. What are the possibilities for the number of solutions of an underdetermined system.',
    opts: [
      'It may have no solutions, one solution or infinitely many solutions.',
      'It must have infinitely many solutions.',
      'It either has no solutions or precisely one solution.',
      'It either has precisely one solution or infinitely many solutions.',
      'It either has no solutions or infinitely many solutions.',
      'None of the above.'
    ],
    ans: 4,
    hints: [
      'If there are $m$ equations and $n$ variables with $m < n$, the rank $r$ of the coefficient matrix satisfies $r \\le m < n$.',
      'Therefore there are $n - r \\ge 1$ free variables whenever the system is consistent.',
      'A consistent system with at least one free variable has infinitely many solutions; an inconsistent one has no solutions.'
    ],
    exp:
      'With $m < n$, the rank $r \\le m < n$, so there is always at least $n - r \\ge 1$ free variable. Thus a unique solution is impossible: the system is either inconsistent (no solutions) or consistent with free variables (infinitely many solutions). Hence <strong>It either has no solutions or infinitely many solutions</strong>.'
  },
  {
    id: 'MA22-Q59',
    numberLabel: 'Q59',
    year: '22 Batch · Sept 2023',
    unit: 'Real Analysis',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Piecewise Function · Removable Discontinuity (5-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Let\n' +
      '$$f(x) = \\begin{cases} 2x + 1 & x \\ne 3 \\\\ 8 & x = 3 \\end{cases}.$$\n' +
      'Which of the following is true?',
    opts: [
      '$\\lim_{x\\to 3} f(x)$ does not exist as the function is not continuous at $3$.',
      '$f$ is continuous at $3$.',
      '$\\lim_{x\\to 3} f(x) = 8$.',
      '$\\lim_{x\\to 3} f(x)$ exists.',
      'There exists some $\\delta > 0$ such that $\\forall x \\in (3 - \\delta, 3 + \\delta),\\; f(x) = 8$.'
    ],
    ans: 3,
    hints: [
      'The limit as $x \\to 3$ depends only on values of $f(x)$ for $x \\ne 3$, not on $f(3)$.',
      'Compute $\\lim_{x\\to 3} (2x + 1) = 7$.',
      'Since $\\lim_{x\\to 3} f(x) = 7 \\ne 8 = f(3)$, the limit exists, even though $f$ is not continuous at $3$.'
    ],
    exp:
      'For $x \\ne 3$, $f(x) = 2x + 1$, so $\\lim_{x\\to 3} f(x) = 2(3) + 1 = 7$. Thus the limit exists (and equals $7$, not $8$), while $f$ is discontinuous at $3$ because $7 \\ne f(3) = 8$. Hence <strong>$\\lim_{x\\to 3} f(x)$ exists</strong>.'
  },
  {
    id: 'MA22-Q60',
    numberLabel: 'Q60',
    year: '22 Batch · Sept 2023',
    unit: 'Differential Equations',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Cauchy-Euler ODE · Variation of Parameters (5-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Let\n' +
      '$$x^2 \\frac{d^2y}{dx^2} - 2x \\frac{dy}{dx} + 2y = 3x^2$$\n' +
      'If it is given $x$ as the solution associated with the homogeneous differential equation.\n' +
      'i) Find the other linearly independent solution associated with the homogeneous differential equation.\n' +
      'ii) Find the Wronskian.\n' +
      'iii) Find the general solution.\n' +
      'Answers to the above questions respectively',
    opts: [
      '$x^3,\\; 2x^3,\\; c_1 x + c_2 x^3 + \\dfrac{3x^2}{2}$.',
      '$x^2,\\; x^2,\\; c_1 x + c_2 x^2 + 3x^2 \\ln|x|$.',
      '$\\dfrac{1}{x},\\; -\\dfrac{2}{x},\\; c_1 x + \\dfrac{c_2}{x} + x^2$.',
      '$\\ln x,\\; 1 - \\ln|x|,\\; c_1 x + c_2 \\ln|x| + 1 - \\ln|x|$.',
      'None of the above.'
    ],
    ans: 1,
    hints: [
      'For the Cauchy–Euler homogeneous equation $x^2 y\'\' - 2x y\' + 2y = 0$, try $y = x^r$: $r(r - 1) - 2r + 2 = (r - 1)(r - 2) = 0$, giving $y_1 = x$ and $y_2 = x^2$.',
      'Compute the Wronskian $W(x, x^2) = \\begin{vmatrix} x & x^2 \\\\ 1 & 2x \\end{vmatrix} = 2x^2 - x^2 = x^2$.',
      'Verify the particular solution $y_p = 3x^2\\ln|x|$ directly in $x^2 y_p\'\' - 2x y_p\' + 2y_p = 3x^2$.'
    ],
    exp:
      '• <strong>i) Homogeneous solutions:</strong> Substituting $y = x^r$ gives $r(r-1) - 2r + 2 = r^2 - 3r + 2 = (r-1)(r-2) = 0$, so $y_1 = x$ and $y_2 = x^2$.<br>' +
      '• <strong>ii) Wronskian:</strong> $W(x, x^2) = x(2x) - 1(x^2) = x^2$.<br>' +
      '• <strong>iii) General solution:</strong> Divide by $x^2$: $y\'\' - \\frac{2}{x}y\' + \\frac{2}{x^2}y = 3$. By variation of parameters, $u_1\' = -\\frac{x^2 \\cdot 3}{x^2} = -3 \\implies u_1 = -3x$, and $u_2\' = \\frac{x \\cdot 3}{x^2} = \\frac{3}{x} \\implies u_2 = 3\\ln|x|$. Thus $y_p = -3x^2 + 3x^2\\ln|x|$ (absorbing $-3x^2$ into $c_2 x^2$).<br>' +
      'Hence <strong>$x^2,\\; x^2,\\; c_1 x + c_2 x^2 + 3x^2\\ln|x|$</strong>.'
  },
  {
    id: 'MA22-Q61',
    numberLabel: 'Q61',
    year: '22 Batch · Sept 2023',
    unit: 'Linear Algebra',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Homogeneous Linear Systems (8-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'How many solutions a homogeneous system of equations can have',
    opts: [
      'Either $0$ or $1$ solution',
      'Always exactly $1$ solution',
      'Either $0$ or infinitely many solutions',
      'Always infinitely many solutions',
      'Always $0$ solutions',
      '$0$, $1$ or infinitely many solutions',
      'Either $1$ or infinitely many solutions',
      'None of the above'
    ],
    ans: 6,
    hints: [
      'A homogeneous linear system has the form $A\\mathbf{x} = \\mathbf{0}$.',
      'The trivial vector $\\mathbf{x} = \\mathbf{0}$ is always a solution, so $0$ solutions is impossible.',
      'If there is any non-zero solution $\\mathbf{v}$, then $c\\mathbf{v}$ is a solution for every scalar $c$, giving infinitely many solutions.'
    ],
    exp:
      'Every homogeneous system $A\\mathbf{x} = \\mathbf{0}$ is satisfied by $\\mathbf{x} = \\mathbf{0}$, so it is always consistent. If $\\mathbf{x} = \\mathbf{0}$ is the only solution, there is $1$ solution; otherwise, any non-zero solution scales to infinitely many solutions. Hence <strong>Either $1$ or infinitely many solutions</strong>.'
  },
  {
    id: 'MA22-Q62',
    numberLabel: 'Q62',
    year: '22 Batch · Sept 2023',
    unit: 'Calculus',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'First Derivative Test · Non-Differentiable Point (5-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Let $a < b < c$ be real numbers and $f$ be a function continuous on $(a, c)$. Also suppose that $f$ is differentiable on $(a, b)$ and $(b, c)$ with\n' +
      '$$f\'(x) < 0;\\; \\forall x \\in (a, b) \\quad \\text{and} \\quad f\'(x) > 0;\\; \\forall x \\in (b, c).$$\n' +
      'Which of the following is necessarily true?',
    opts: [
      '$f$ has a minimum at $b$.',
      'We cannot say that $f$ has a minimum at $b$, as $f$ is not given to be differentiable at $b$.',
      'We cannot say that $f$ has a minimum at $b$, as $f$ is not given to be continuous at $a$ and $c$.',
      'Both (B) and (C) are true.',
      '$f$ is strictly increasing on $(a, c)$.'
    ],
    ans: 0,
    hints: [
      'Does a function need to be differentiable at $b$ to have a minimum there? Think of $f(x) = |x - b|$.',
      'Since $f$ is continuous on $(a, c)$ and $f\'(x) < 0$ on $(a, b)$, the Mean Value Theorem implies $f(x) > f(b)$ for all $x \\in (a, b)$.',
      'Similarly, $f\'(x) > 0$ on $(b, c)$ implies $f(x) > f(b)$ for all $x \\in (b, c)$, so $f(b)$ is the minimum on $(a, c)$.'
    ],
    exp:
      'For any $x \\in (a, b)$, $f$ is continuous on $[x, b]$ and differentiable on $(x, b)$ with $f\' < 0$, so by the Mean Value Theorem $f(b) - f(x) = f\'(\\xi)(b - x) < 0 \\implies f(x) > f(b)$. Similarly, for any $x \\in (b, c)$, $f(x) > f(b)$. Neither differentiability at $b$ nor continuity at $a, c$ is needed. Hence <strong>$f$ has a minimum at $b$</strong>.'
  },
  {
    id: 'MA22-Q63',
    numberLabel: 'Q63',
    year: '22 Batch · Sept 2023',
    unit: 'Riemann Integration',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Multi-Statement · Riemann Integrability Criteria (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Which of the followings are true\n' +
      'I. Let $f : [a, b] \\to \\mathbb{R}$. $f$ is integrable if and only if $|f|$ and $f^2$ integrable.\n' +
      'II. $f(x)$ is Riemann integrable on $[0, 1]$, where,\n' +
      '$$f(x) = \\begin{cases} \\dfrac{1}{n} & \\text{if } x = \\dfrac{m}{n}, \\text{ where } m, n \\in \\mathbb{N} \\\\ 0 & \\text{if } x \\text{ is irrational.} \\end{cases}$$\n' +
      'III. Let $f : [a, b] \\to \\mathbb{R}$. Suppose that $\\{f_n\\}$ is a sequence of Riemann integrable functions on $[a, b]$ and $f_n \\to f$ pointwise. If $\\exists M > 0$ such that $|f_n| \\le M$ for all $n$, and all $x \\in [a, b]$, then\n' +
      '$$\\lim_{n\\to\\infty} \\int_a^b f_n(x)\\,dx = \\int_a^b f(x).$$\n' +
      'IV. $f$ is integrable on $[0, m]$, where\n' +
      '$$f(x) = \\begin{cases} 0 & \\text{if } x = 0, 1, 2, \\dots, m \\text{ where } m \\in \\mathbb{N} \\\\ 1 & \\text{otherwise} \\end{cases}$$',
    opts: [
      'Only II and IV.',
      'Only II and III.',
      'I, II, III and IV.',
      'Only I and IV.',
      'Only I, II, and III.',
      'None of the above.'
    ],
    ans: 0,
    hints: [
      'Test I with $f(x) = 1$ on $\\mathbb{Q}$ and $-1$ on $\\mathbb{R}\\setminus\\mathbb{Q}$: then $|f| \\equiv 1$ and $f^2 \\equiv 1$ are integrable, yet $f$ is not.',
      'Test III: Arzelà\'s Bounded Convergence Theorem for Riemann integrals requires $f$ itself to be Riemann integrable—let $f_n$ be the indicator of the first $n$ rationals in $[0, 1]$.',
      'II is Thomae\'s function (Riemann integrable with integral $0$), and IV has only finitely many discontinuities ($m + 1$ points), so both II and IV are true.'
    ],
    exp:
      '• <strong>I. False:</strong> Let $f(x) = 1$ for $x \\in \\mathbb{Q}$ and $-1$ for $x \\notin \\mathbb{Q}$. Then $|f| = f^2 = 1$ are Riemann integrable, but $f$ is not.<br>' +
      '• <strong>II. True:</strong> Thomae\'s function is continuous at every irrational point (discontinuous only on the countable set $\\mathbb{Q} \\cap [0,1]$, measure zero), so it is Riemann integrable on $[0, 1]$ with integral $0$.<br>' +
      '• <strong>III. False:</strong> Pointwise convergence of uniformly bounded Riemann integrable functions does not guarantee $f$ is Riemann integrable (e.g. $f_n =$ indicator of the first $n$ rationals in $[0, 1]$ converges to the non-integrable Dirichlet function).<br>' +
      '• <strong>IV. True:</strong> $f$ is bounded and has only finitely many discontinuities ($0, 1, \\dots, m$), hence Riemann integrable on $[0, m]$.<br>' +
      'Therefore <strong>Only II and IV</strong>.'
  },
  {
    id: 'MA22-Q64',
    numberLabel: 'Q64',
    year: '22 Batch · Sept 2023',
    unit: 'Vector Geometry',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Parametric Plane to Standard Form (8-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Let $V$ be the plane that is described by the parameterization\n' +
      '$$\\mathbf{r}(s, t) = \\begin{pmatrix} -1 \\\\ -9 \\\\ 1 \\end{pmatrix} + s \\begin{pmatrix} 3 \\\\ 1 \\\\ 1 \\end{pmatrix} + t \\begin{pmatrix} 2 \\\\ 2 \\\\ 3 \\end{pmatrix}.$$\n' +
      'What is the equation of the plane $V$ in the standard form',
    opts: [
      '$x + 7y + 4z = 66$',
      '$x - 5y - 4z = 66$',
      '$x - 7y + 4z = 66$',
      '$x - 5y + 4z = 57$',
      '$x + 7y + 4z = 57$',
      '$x - 7y - 4z = 57$',
      '$x - 7y + 4z = 57$',
      'None of the above'
    ],
    ans: 2,
    hints: [
      'Compute a normal vector $\\mathbf{n}$ by taking the cross product of the two direction vectors $(3, 1, 1)$ and $(2, 2, 3)$.',
      'Check: $(3, 1, 1) \\times (2, 2, 3) = (1\\cdot 3 - 1\\cdot 2,\\; 1\\cdot 2 - 3\\cdot 3,\\; 3\\cdot 2 - 1\\cdot 2) = (1, -7, 4)$.',
      'Substitute the base point $(-1, -9, 1)$ into $x - 7y + 4z = d$ to find $d$.'
    ],
    exp:
      'A normal vector to the plane is $$\\mathbf{n} = \\begin{pmatrix} 3 \\\\ 1 \\\\ 1 \\end{pmatrix} \\times \\begin{pmatrix} 2 \\\\ 2 \\\\ 3 \\end{pmatrix} = \\begin{pmatrix} 3 - 2 \\\\ 2 - 9 \\\\ 6 - 2 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ -7 \\\\ 4 \\end{pmatrix}.$$' +
      'Using the point $(-1, -9, 1)$: $1(-1) - 7(-9) + 4(1) = -1 + 63 + 4 = 66$. Thus the plane is <strong>$x - 7y + 4z = 66$</strong>.'
  },
  {
    id: 'MA22-Q65',
    numberLabel: 'Q65',
    year: '22 Batch · Sept 2023',
    unit: 'Real Analysis',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Proof Critique · Product Limit Law (5-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'A student presents the following arguments to prove $\\lim_{x\\to x_0} f(x)g(x) = LM$, when $\\lim_{x\\to x_0} f(x) = L$ and $\\lim_{x\\to x_0} g(x) = M$\n\n' +
      'Suppose that $\\lim_{x\\to x_0} f(x) = L$ and $\\lim_{x\\to x_0} g(x) = M$.\n' +
      'Given $\\epsilon > 0$, choose $\\delta_1 > 0$ so that for each $x$\n' +
      '$$0 < |x - x_0| < \\delta_1 \\implies |f(x) - L| < \\frac{\\epsilon}{2|M| + 1},$$\n' +
      'and also choose $\\delta_2 > 0$ so that for each $x$,\n' +
      '$$0 < |x - x_0| < \\delta_2 \\implies |g(x) - M| < \\frac{\\epsilon}{2|f(x)| + 1}.$$\n' +
      'Define $\\delta = \\min\\{\\delta_1, \\delta_2\\}$. Then we have for each $x$,\n' +
      '$$0 < |x - x_0| < \\delta \\implies |f(x)g(x) - LM| \\le |f(x)||g(x) - M| + |M||f(x) - L| \\le |f(x)|\\cdot\\left(\\frac{\\epsilon}{2|f(x)| + 1}\\right) + |M|\\cdot\\left(\\frac{\\epsilon}{2|M| + 1}\\right) < \\epsilon$$',
    opts: [
      'The proof is correct.',
      'Proof is wrong as the definition of the limit require $\\epsilon$ and $\\delta$ to be independent of the variable $x$. i.e. $\\forall \\epsilon > 0,\\; \\exists \\delta > 0 : \\forall x,\\; 0 < |x - a| < \\delta \\implies |g(x) - M| < \\epsilon$.',
      'Proof is wrong because $L = 0$ case is not being considered.',
      'Proof is wrong because the last inequality does not hold in general.',
      'Proof is wrong, because the definition of the limit require $\\delta$ to be independent of $\\epsilon$.'
    ],
    ans: 1,
    hints: [
      'Inspect the tolerance used to choose $\\delta_2$: it is $\\epsilon\' = \\frac{\\epsilon}{2|f(x)| + 1}$.',
      'Notice that $\\frac{\\epsilon}{2|f(x)| + 1}$ depends on $x$, whereas in the limit definition $\\epsilon\'$ and $\\delta_2$ must be fixed constants independent of $x$.',
      'In a valid proof, one first bounds $|f(x)| < |L| + 1$ on some punctured neighborhood $0 < |x - x_0| < \\delta_0$, then uses the constant $\\frac{\\epsilon}{2(|L| + 1)}$.'
    ],
    exp:
      'In choosing $\\delta_2$, the student uses the tolerance $\\frac{\\epsilon}{2|f(x)| + 1}$, which varies with $x$. The $\\epsilon$–$\\delta$ definition of $\\lim_{x\\to x_0} g(x) = M$ requires the tolerance and $\\delta_2$ to be independent of $x$. (The standard fix is to first bound $|f(x)| < |L| + 1$ near $x_0$.) Hence <strong>B</strong>.'
  },
  {
    id: 'MA22-Q66',
    numberLabel: 'Q66',
    year: '22 Batch · Sept 2023',
    unit: 'Riemann Integration',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Darboux Sums · Negated Function (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Let $f$ be a bounded function defined on $[a, b]$. Then for each partition $P$ of $[a, b]$ which of the following is true',
    opts: [
      '$U(P, -f) = -U(P, f)$.',
      '$U(P, -f) = L(P, f)$.',
      '$U(P, -f) \\le -L(P, f)$.',
      '$U(P, -f) = -L(P, f)$.',
      'All of the above.',
      'None of the above.'
    ],
    ans: 3,
    hints: [
      'On each subinterval $[x_{i-1}, x_i]$ of $P$, recall that $\\sup (-f) = -\\inf f$.',
      'Multiply by $\\Delta x_i > 0$ and sum over all subintervals of $P$.',
      'This directly gives $U(P, -f) = -L(P, f)$.'
    ],
    exp:
      'On each subinterval $I_i$ of $P$, $\\sup_{x\\in I_i} (-f(x)) = -\\inf_{x\\in I_i} f(x)$. Summing over all $i$ yields $$U(P, -f) = \\sum_i \\left(-\\inf_{I_i} f\\right)\\Delta x_i = -\\sum_i \\left(\\inf_{I_i} f\\right)\\Delta x_i = -L(P, f).$$'
  },
  {
    id: 'MA22-Q67',
    numberLabel: 'Q67',
    year: '22 Batch · Sept 2023',
    unit: 'Vector Algebra',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Associativity of Cross Product (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Let $\\mathbf{a}, \\mathbf{b}$ and $\\mathbf{c}$ be vectors in $\\mathbb{R}^3$. In which of the following cases do we have that $(\\mathbf{a} \\times \\mathbf{b}) \\times \\mathbf{c} = \\mathbf{a} \\times (\\mathbf{b} \\times \\mathbf{c})$?',
    opts: [
      'If $\\mathbf{b}$ is parallel to $\\mathbf{a}$ or $\\mathbf{c}$',
      'If $\\mathbf{b}$ is parallel to $\\mathbf{a}$ and $\\mathbf{c}$',
      'If $\\mathbf{b}$ is orthogonal to $\\mathbf{a}$ and $\\mathbf{c}$',
      'If $\\mathbf{b}$ is orthogonal to $\\mathbf{a}$ or $\\mathbf{c}$',
      'If $\\mathbf{b}$ lies in the plane spanned by $\\mathbf{a}$ and $\\mathbf{c}$',
      'None of the above'
    ],
    ans: 2,
    hints: [
      'Expand both sides with the BAC–CAB identity: $(\\mathbf{a}\\times\\mathbf{b})\\times\\mathbf{c} = (\\mathbf{a}\\cdot\\mathbf{c})\\mathbf{b} - (\\mathbf{b}\\cdot\\mathbf{c})\\mathbf{a}$ and $\\mathbf{a}\\times(\\mathbf{b}\\times\\mathbf{c}) = (\\mathbf{a}\\cdot\\mathbf{c})\\mathbf{b} - (\\mathbf{a}\\cdot\\mathbf{b})\\mathbf{c}$.',
      'Cancel the common term $(\\mathbf{a}\\cdot\\mathbf{c})\\mathbf{b}$ to obtain the condition $(\\mathbf{b}\\cdot\\mathbf{c})\\mathbf{a} = (\\mathbf{a}\\cdot\\mathbf{b})\\mathbf{c}$.',
      'For arbitrary $\\mathbf{a}, \\mathbf{c} \\in \\mathbb{R}^3$, this holds whenever $\\mathbf{b}\\cdot\\mathbf{a} = 0$ and $\\mathbf{b}\\cdot\\mathbf{c} = 0$, i.e. $\\mathbf{b}$ is orthogonal to both $\\mathbf{a}$ and $\\mathbf{c}$.'
    ],
    exp:
      'By the BAC–CAB identity: $$(\\mathbf{a}\\times\\mathbf{b})\\times\\mathbf{c} = (\\mathbf{a}\\cdot\\mathbf{c})\\mathbf{b} - (\\mathbf{b}\\cdot\\mathbf{c})\\mathbf{a}, \\qquad \\mathbf{a}\\times(\\mathbf{b}\\times\\mathbf{c}) = (\\mathbf{a}\\cdot\\mathbf{c})\\mathbf{b} - (\\mathbf{a}\\cdot\\mathbf{b})\\mathbf{c}.$$' +
      'Equality holds iff $(\\mathbf{b}\\cdot\\mathbf{c})\\mathbf{a} = (\\mathbf{a}\\cdot\\mathbf{b})\\mathbf{c}$. When <strong>$\\mathbf{b}$ is orthogonal to $\\mathbf{a}$ and $\\mathbf{c}$</strong>, both dot products vanish ($\mathbf{b}\\cdot\\mathbf{a} = \\mathbf{b}\\cdot\\mathbf{c} = 0$) and both sides equal $(\\mathbf{a}\\cdot\\mathbf{c})\\mathbf{b}$ for any $\\mathbf{a}, \\mathbf{c}$. (Note: if $\\mathbf{a}$ and $\\mathbf{c}$ are parallel, B also gives $\\mathbf{0} = \\mathbf{0}$, but C is the standard non-degenerate condition valid for arbitrary $\\mathbf{a}, \\mathbf{c}$.)'
  },
  {
    id: 'MA22-Q68',
    numberLabel: 'Q68',
    year: '22 Batch · Sept 2023',
    unit: 'Calculus',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Optimization · Open Rectangular Box (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'A rectangular sheet of metal has four equal square portions removed at the corners, and the sides are then turned up so as to form an open rectangular box. The volume contained in the box is a maximum when the depth of the open box is\n' +
      '(Hint: Second Derivative Test)',
    opts: [
      '$\\dfrac{(a + b) - \\sqrt{a^2 - ab + b^2}}{6}$',
      '$\\dfrac{(a + b) + \\sqrt{a^2 - ab + b^2}}{6}$',
      '$\\dfrac{(a + b) - \\sqrt{a^2 + ab + b^2}}{6}$',
      '$\\dfrac{(a + b) + \\sqrt{a^2 + ab + b^2}}{6}$',
      '$\\dfrac{(a - b) + \\sqrt{a^2 + ab + b^2}}{6}$',
      'None of the above.'
    ],
    ans: 0,
    hints: [
      'Let the sheet have dimensions $a \\times b$ (omitted in the printed stem) and let the cut square side (box depth) be $x$. Then $V(x) = x(a - 2x)(b - 2x) = 4x^3 - 2(a+b)x^2 + abx$.',
      'Set $V\'(x) = 12x^2 - 4(a+b)x + ab = 0$ and solve with the quadratic formula to get $x = \\frac{(a+b) \\pm \\sqrt{a^2 - ab + b^2}}{6}$.',
      'Use the Second Derivative Test: $V\'\'(x) = 24x - 4(a+b)$ is negative for the minus sign, giving the maximum.'
    ],
    exp:
      '<em>(Note: the printed stem omits stating that the sheet has dimensions $a \\times b$.)</em><br>' +
      'With cut depth $x$, the box volume is $V(x) = x(a - 2x)(b - 2x) = 4x^3 - 2(a+b)x^2 + abx$. Setting $V\'(x) = 12x^2 - 4(a+b)x + ab = 0$: $$x = \\frac{4(a+b) \\pm \\sqrt{16(a+b)^2 - 48ab}}{24} = \\frac{(a+b) \\pm \\sqrt{a^2 - ab + b^2}}{6}.$$' +
      'Checking $V\'\'(x) = 24x - 4(a+b) = \\pm 4\\sqrt{a^2 - ab + b^2}$, the minus sign gives $V\'\'(x) < 0$ (local maximum). Hence <strong>$\\dfrac{(a + b) - \\sqrt{a^2 - ab + b^2}}{6}$</strong>.'
  },
  {
    id: 'MA22-Q69',
    numberLabel: 'Q69',
    year: '22 Batch · Sept 2023',
    unit: 'Riemann Integration',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Step Function Integral · Geometric Series (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Let\n' +
      '$$f(x) = \\begin{cases} \\dfrac{1}{3^n} & \\text{when } \\dfrac{1}{3^{n+1}} < x < \\dfrac{1}{3^n},\\; \\text{where } n = 0, 1, 2, \\dots \\\\ 0 & \\text{if } x = 0. \\end{cases}$$\n' +
      'Find $\\displaystyle \\int_0^1 f(x)\\,dx$ if exists.',
    opts: [
      '$f(x)$ is not Riemann integrable.',
      '$\\dfrac{2}{3}$.',
      '$\\dfrac{3}{4}$.',
      '$0$.',
      '$\\dfrac{1}{2}$',
      'None of the above.'
    ],
    ans: 2,
    hints: [
      '$f$ is bounded on $[0, 1]$ and its discontinuities form a countable set accumulating only at $0$, so $f$ is Riemann integrable.',
      'Sum the area of each constant-height rectangle on $(3^{-(n+1)}, 3^{-n})$: height $= 3^{-n}$, width $= 3^{-n} - 3^{-(n+1)} = \\frac{2}{3}\\cdot 3^{-n}$.',
      'Evaluate the geometric series $\\sum_{n=0}^\\infty \\frac{2}{3} \\left(\\frac{1}{9}\\right)^n = \\frac{2/3}{1 - 1/9}$.'
    ],
    exp:
      'Since $f$ is bounded on $[0, 1]$ and has only countably many discontinuities (at $x = 3^{-n}$ and $0$), $f$ is Riemann integrable. Summing the areas over each subinterval $(3^{-(n+1)}, 3^{-n})$: $$\\int_0^1 f(x)\\,dx = \\sum_{n=0}^\\infty \\frac{1}{3^n}\\left(\\frac{1}{3^n} - \\frac{1}{3^{n+1}}\\right) = \\frac{2}{3}\\sum_{n=0}^\\infty \\frac{1}{9^n} = \\frac{2/3}{1 - 1/9} = \\frac{2/3}{8/9} = \\mathbf{\\frac{3}{4}}.$$'
  },
  {
    id: 'MA22-Q70',
    numberLabel: 'Q70',
    year: '22 Batch · Sept 2023',
    unit: 'Vector Algebra',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Cross Product Linearity (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Let $\\mathbf{a}$ and $\\mathbf{b}$ be vectors in $\\mathbb{R}^3$ for which $\\mathbf{a} \\times \\mathbf{b} = \\begin{pmatrix} 1 \\\\ -3 \\\\ 2 \\end{pmatrix}$. Find, if possible with the given information, $(2\\mathbf{a} + \\mathbf{b}) \\times (\\mathbf{a} - 3\\mathbf{b})$.',
    opts: [
      '$\\begin{pmatrix} 5 \\\\ -15 \\\\ 10 \\end{pmatrix}$',
      '$\\begin{pmatrix} -7 \\\\ 21 \\\\ -14 \\end{pmatrix}$',
      '$\\begin{pmatrix} -5 \\\\ -15 \\\\ -10 \\end{pmatrix}$',
      '$\\begin{pmatrix} 7 \\\\ -21 \\\\ 14 \\end{pmatrix}$',
      '$\\begin{pmatrix} 3 \\\\ -9 \\\\ 6 \\end{pmatrix}$',
      'None of given'
    ],
    ans: 1,
    hints: [
      'Expand $(2\\mathbf{a} + \\mathbf{b}) \\times (\\mathbf{a} - 3\\mathbf{b})$ using bilinearity of the cross product.',
      'Use $\\mathbf{a}\\times\\mathbf{a} = \\mathbf{0}$, $\\mathbf{b}\\times\\mathbf{b} = \\mathbf{0}$, and $\\mathbf{b}\\times\\mathbf{a} = -(\\mathbf{a}\\times\\mathbf{b})$.',
      'Simplify to $-7(\\mathbf{a}\\times\\mathbf{b})$ and multiply each component of $(1, -3, 2)^T$ by $-7$.'
    ],
    exp:
      'Expanding by bilinearity: $$(2\\mathbf{a} + \\mathbf{b}) \\times (\\mathbf{a} - 3\\mathbf{b}) = 2(\\mathbf{a}\\times\\mathbf{a}) - 6(\\mathbf{a}\\times\\mathbf{b}) + (\\mathbf{b}\\times\\mathbf{a}) - 3(\\mathbf{b}\\times\\mathbf{b}) = -7(\\mathbf{a}\\times\\mathbf{b}).$$' +
      'Substituting $\\mathbf{a}\\times\\mathbf{b} = (1, -3, 2)^T$ gives <strong>$\\begin{pmatrix} -7 \\\\ 21 \\\\ -14 \\end{pmatrix}$</strong>.'
  },
  {
    id: 'MA22-Q71',
    numberLabel: 'Q71',
    year: '22 Batch · Sept 2023',
    unit: 'Calculus',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Rolle\'s Theorem · Root Counting (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Let $a > 0, b \\in \\mathbb{R}$. Using the Rolle\'s theorem, determine the number of distinct positive real roots the equation $x^3 + ax^2 + b = 0$ can possess.',
    opts: [
      '$0$',
      'At most $1$',
      'At most $2$',
      'At most $3$',
      'Exactly $3$',
      'None of the above'
    ],
    ans: 1,
    hints: [
      'Let $f(x) = x^3 + ax^2 + b$ and differentiate: $f\'(x) = 3x^2 + 2ax = x(3x + 2a)$.',
      'Since $a > 0$, for every $x > 0$ we have $f\'(x) > 0$, so $f\'(x)$ has no positive roots.',
      'If $f(x) = 0$ had two distinct positive roots, Rolle\'s theorem would force a positive root of $f\'(x) = 0$—a contradiction.'
    ],
    exp:
      'Let $f(x) = x^3 + ax^2 + b$. Then $f\'(x) = 3x^2 + 2ax = x(3x + 2a)$. Since $a > 0$, $f\'(x) > 0$ for all $x > 0$. If $f$ had two distinct positive roots $0 < r_1 < r_2$, Rolle\'s theorem would yield $c \\in (r_1, r_2) \\subset (0, \\infty)$ with $f\'(c) = 0$, impossible. Thus $f(x) = 0$ can possess <strong>At most $1$</strong> positive real root (e.g. $0$ if $b \\ge 0$, and $1$ if $b < 0$).'
  },
  {
    id: 'MA22-Q72',
    numberLabel: 'Q72',
    year: '22 Batch · Sept 2023',
    unit: 'Riemann Integration',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Multi-Statement · Integrability of |f| (Not Correct) (8-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'If $|f|$ is Riemann integrable on $[a, b]$, then,\n' +
      'I. $f$ is also Riemann integrable but the converse is not true\n' +
      'II. $f$ is not Riemann integrable\n' +
      'III. $f^2$ is also Riemann integrable\n' +
      'IV. $kf$ is also Riemann integrable, where $k$ is a real number.\n' +
      'Which of the above statements are <strong>not correct</strong>',
    opts: [
      'I, II and III only.',
      'I, III, and IV only.',
      'II, III, and IV only.',
      'I, II, and IV only',
      'III only.',
      'II and IV only.',
      'I, II, III, and IV',
      'None of the above.'
    ],
    ans: 3,
    hints: [
      'Read the stem carefully: it asks which statements are <strong>not correct</strong>!',
      'Check III: $f^2 = |f|^2$, and the product of two Riemann integrable functions is Riemann integrable, so III is CORRECT.',
      'Check I, II, IV: $f$ may or may not be integrable when $|f|$ is integrable (e.g. $f = 1$ vs $f = \\pm 1$ on $\\mathbb{Q}$ and $\\mathbb{R}\\setminus\\mathbb{Q}$), so I, II, and IV are all NOT correct.'
    ],
    exp:
      '• <strong>I. Not correct:</strong> It is the reverse implication that holds ($f$ integrable $\\implies |f|$ integrable, converse false).<br>' +
      '• <strong>II. Not correct:</strong> $f$ <em>can</em> be integrable (e.g. $f(x) = 1$).<br>' +
      '• <strong>III. Correct:</strong> Since $f^2 = |f|\\cdot|f|$ and the product of Riemann integrable functions is Riemann integrable, $f^2$ is always Riemann integrable.<br>' +
      '• <strong>IV. Not correct:</strong> For $k \\ne 0$, $kf$ fails to be integrable if $f$ is not integrable (e.g. $f(x) = 1$ on $\\mathbb{Q}$, $-1$ on $\\mathbb{R}\\setminus\\mathbb{Q}$).<br>' +
      'Hence the statements that are <strong>not correct</strong> are <strong>I, II, and IV only</strong>.'
  },
  {
    id: 'MA22-Q73',
    numberLabel: 'Q73',
    year: '22 Batch · Sept 2023',
    unit: 'Vector Algebra',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Orthogonality · Dot Product (8-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Suppose $\\mathbf{U}$ and $\\mathbf{V}$ are vectors in $\\mathbb{R}^n$ with the following properties: $\\|\\mathbf{U}\\| = 3, \\|\\mathbf{V}\\| = 1$ and the angle between them is $\\pi/3$. What is the value of $t$ such that $\\mathbf{U} + t\\mathbf{V}$ is orthogonal to $\\mathbf{U}$.',
    opts: [
      '$-2$',
      '$2$',
      '$-6$',
      '$6\\sqrt{3}$',
      '$6$',
      '$2\\sqrt{3}$',
      '$-2\\sqrt{3}$',
      'None of the above'
    ],
    ans: 2,
    hints: [
      'Orthogonality means $(\\mathbf{U} + t\\mathbf{V}) \\cdot \\mathbf{U} = 0$, i.e. $\\|\\mathbf{U}\\|^2 + t(\\mathbf{V}\\cdot\\mathbf{U}) = 0$.',
      'Compute $\\mathbf{U}\\cdot\\mathbf{V} = \\|\\mathbf{U}\\|\\|\\mathbf{V}\\|\\cos(\\pi/3) = 3 \\cdot 1 \\cdot \\frac{1}{2} = \\frac{3}{2}$.',
      'Solve $9 + \\frac{3}{2}t = 0$ for $t$.'
    ],
    exp:
      'We require $(\\mathbf{U} + t\\mathbf{V}) \\cdot \\mathbf{U} = 0$, so $$\\|\\mathbf{U}\\|^2 + t\\,\\|\\mathbf{U}\\|\\|\\mathbf{V}\\|\\cos\\left(\\frac{\\pi}{3}\\right) = 0 \\implies 3^2 + t(3)(1)\\left(\\frac{1}{2}\\right) = 0 \\implies 9 + \\frac{3}{2}t = 0 \\implies t = \\mathbf{-6}.$$'
  },
  {
    id: 'MA22-Q74',
    numberLabel: 'Q74',
    year: '22 Batch · Sept 2023',
    unit: 'Real Analysis',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'Multi-Statement · Proof Completeness (6-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Given $a < b < c$ real numbers and a function $f : \\mathbb{R} \\to \\mathbb{R}$, which of the following is a complete proof that proves, "if $f$ is bounded on $[a, b]$ and $f$ is bounded on $[b, c]$, then $f$ is bounded on $[a, c]$" ?\n' +
      'I. Because $f$ is bounded on $[a, b]$ and $f$ is bounded on $[b, c]$, $f$ is bounded on $[a, c]$.\n' +
      'II. There exists $M_1, M_2 \\ge 0$ such that, $\\forall x \\in [a, b],\\; |f(x)| \\le M_1$ and $\\forall x \\in [b, c],\\; |f(x)| \\le M_2$. Then $\\forall x \\in [a, c]$, case 1: when $x \\in [a, b]$, we have $|f(x)| \\le M_1 \\le \\max(M_1, M_2)$; or case 2: when $x \\in [b, c]$, we have $|f(x)| \\le M_2 \\le \\max(M_1, M_2)$. So, $f$ is bounded on $[a, c]$.\n' +
      'III. There exists $M_1, M_2 \\ge 0$ such that, $\\forall x \\in [a, b],\\; |f(x)| \\le M_1$ and $\\forall x \\in [b, c],\\; |f(x)| \\le M_2$. Then $\\forall x \\in [a, c]$, case 1: when $x \\in [a, b]$, we have $|f(x)| \\le M_1$; or case 2: when $x \\in [b, c]$, we have $|f(x)| \\le M_2$. So, $f$ is bounded on $[a, c]$.',
    opts: [
      'Only I is complete.',
      'Only II is complete.',
      'Only III is complete.',
      'Only II and III are complete.',
      'All are incomplete.',
      'None of the above'
    ],
    ans: 1,
    hints: [
      'To prove $f$ is bounded on $[a, c]$, you must exhibit a single constant $M \\ge 0$ such that $|f(x)| \\le M$ for all $x \\in [a, c]$.',
      'I is circular (it merely restates the theorem). III gives two separate bounds $M_1$ and $M_2$ without combining them into one uniform bound.',
      'II explicitly constructs the single bound $M = \\max(M_1, M_2)$ valid in both cases.'
    ],
    exp:
      '• <strong>I. Incomplete:</strong> Simply restates the claim without proof.<br>' +
      '• <strong>II. Complete:</strong> Exhibits a single constant $M = \\max(M_1, M_2) \\ge 0$ such that $|f(x)| \\le M$ for every $x \\in [a, c]$.<br>' +
      '• <strong>III. Incomplete:</strong> Fails to combine $M_1$ and $M_2$ into a single bound valid on all of $[a, c]$.<br>' +
      'Hence <strong>Only II is complete</strong>.'
  },
  {
    id: 'MA22-Q75',
    numberLabel: 'Q75',
    year: '22 Batch · Sept 2023',
    unit: 'Differential Equations',
    section: 'Multiple Choice · Q39–Q75',
    layoutTag: 'ODE Order & Degree (5-Opt)',
    kind: 'mcq',
    marks: '4 Marks',
    text:
      'Find the order and degree of\n' +
      '$$e^{\\left(\\frac{d^3y}{dx^3}\\right)} + \\sin\\left(\\frac{dy}{dx}\\right) \\frac{d^2y}{dx^2} = 1$$',
    opts: [
      'Order is three and degree is not defined',
      'Order is three and degree is one',
      'Order and degree is not defined',
      'Order is not defined and degree is one',
      'None of the above'
    ],
    ans: 0,
    hints: [
      'The order of an ODE is the order of the highest derivative appearing in it.',
      'Here the highest derivative is $\\frac{d^3y}{dx^3}$, so the order is $3$.',
      'The degree is defined only when the ODE can be written as a polynomial in its derivatives; here derivatives appear inside $e^{(\\cdot)}$ and $\\sin(\\cdot)$.'
    ],
    exp:
      'The highest-order derivative present is $\\frac{d^3y}{dx^3}$, so the <strong>order is three</strong>. Because the equation cannot be expressed as a polynomial in the derivatives (owing to $e^{(d^3y/dx^3)}$ and $\\sin(dy/dx)$), the <strong>degree is not defined</strong>.'
  }
];
