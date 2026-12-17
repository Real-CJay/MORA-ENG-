import type { PlaygroundQuestion } from '../types';

export const MA1014_2022_QUESTIONS: PlaygroundQuestion[] = [
  {
    id: 'MA20-Q1',
    numberLabel: 'Q1',
    year: '2020 Batch · Jan 2022',
    unit: '3D Vectors, Lines & Planes',
    section: 'Section A · Algebra',
    layoutTag: 'Structured · 3D Lines & Planes (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    givenData: ['Notation: $a\\underline{i} + b\\underline{j} + c\\underline{k} = \\langle a, b, c \\rangle$'],
    text: 'Answer parts (a)–(d) on three-dimensional lines and planes. (Note: The vector $a\\underline{i} + b\\underline{j} + c\\underline{k}$ is written as $\\langle a, b, c \\rangle$.)',
    subParts: [
      {
        label: '(a)',
        marks: '20 Marks',
        text: 'Find the vector and parametric equations of the straight line joining the points $(-2, 1, 4)$ and $(1, 7, 6)$.'
      },
      {
        label: '(b)',
        marks: '30 Marks',
        text: 'The two lines $L$ and $M$ are given by the following equations: $$\\begin{aligned} L &: \\underline{r} = \\langle 7, -3, 3 \\rangle + \\lambda \\langle 3, -2, 1 \\rangle, \\\\ M &: \\underline{r} = \\langle 7, -2, 4 \\rangle + \\mu \\langle -2, 1, -1 \\rangle, \\end{aligned}$$ where $\\lambda$ and $\\mu$ are parameters. Show that $L$ and $M$ intersect and find their point of intersection.'
      },
      {
        label: '(c)',
        marks: '25 Marks',
        text: 'Find the point of intersection of the line $$\\underline{r} = \\langle 0, 0, 1 \\rangle + \\lambda \\langle 2, 1, 1 \\rangle,$$ with the plane $\\underline{r} \\cdot \\langle 2, 0, -1 \\rangle = 3$, where $\\lambda$ is a parameter.'
      },
      {
        label: '(d)',
        marks: '25 Marks',
        text: 'The two planes $\\underline{r} \\cdot \\langle 2, -3, -1 \\rangle = 19$ and $\\underline{r} \\cdot \\langle -1, 2, 2 \\rangle = -9$ intersect in a line. Find Cosine of the acute angle between the two planes.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'For (a), compute the direction vector $\\underline{d} = \\langle 1, 7, 6 \\rangle - \\langle -2, 1, 4 \\rangle = \\langle 3, 6, 2 \\rangle$.',
      'For (b), equate the three components of $L$ and $M$, solve two equations for $(\\lambda, \\mu)$, and verify that the third equation is also satisfied.',
      'For (c), substitute $\\underline{r} = \\langle 2\\lambda, \\lambda, 1 + \\lambda \\rangle$ into the plane equation; for (d), use $\\cos\\theta = \\frac{|\\underline{n}_1 \\cdot \\underline{n}_2|}{|\\underline{n}_1|\\,|\\underline{n}_2|}$.'
    ],
    exp: '<strong>(a) Straight line joining $(-2, 1, 4)$ and $(1, 7, 6)$ [20 Marks]:</strong><br>Direction vector: $\\underline{d} = \\langle 1 - (-2),\\, 7 - 1,\\, 6 - 4 \\rangle = \\langle 3, 6, 2 \\rangle$.<br>• <strong>Vector equation:</strong> $\\underline{r} = \\langle -2, 1, 4 \\rangle + t\\langle 3, 6, 2 \\rangle$, $t \\in \\mathbb{R}$ (or equivalently using base point $\\langle 1, 7, 6 \\rangle$).<br>• <strong>Parametric equations:</strong> $x = -2 + 3t$, $y = 1 + 6t$, $z = 4 + 2t$, $t \\in \\mathbb{R}$.<br><br><strong>(b) Intersection of lines $L$ and $M$ [30 Marks]:</strong><br>Equating components of $L$ and $M$ gives: $$\\begin{aligned} 7 + 3\\lambda &= 7 - 2\\mu \\implies 3\\lambda + 2\\mu = 0 \\quad &(1) \\\\ -3 - 2\\lambda &= -2 + \\mu \\implies 2\\lambda + \\mu = -1 \\quad &(2) \\\\ 3 + \\lambda &= 4 - \\mu \\implies \\lambda + \\mu = 1 \\quad &(3) \\end{aligned}$$ Subtracting $(3)$ from $(2)$ yields $\\lambda = -2$, and $(3)$ gives $\\mu = 1 - (-2) = 3$.<br>Checking in $(1)$: $3(-2) + 2(3) = -6 + 6 = 0$, which holds identically. Hence $L$ and $M$ intersect.<br>Substituting $\\lambda = -2$ into $L$ (or $\\mu = 3$ into $M$): $\\underline{r} = \\langle 7 - 6,\\, -3 + 4,\\, 3 - 2 \\rangle = \\langle 1, 1, 1 \\rangle$.<br>Point of intersection: <strong>$(1, 1, 1)$</strong>.<br><br><strong>(c) Line–plane intersection [25 Marks]:</strong><br>A general point on the line is $\\underline{r} = \\langle 2\\lambda,\\, \\lambda,\\, 1 + \\lambda \\rangle$. Substituting into $\\underline{r} \\cdot \\langle 2, 0, -1 \\rangle = 3$: $$2(2\\lambda) + 0(\\lambda) - (1 + \\lambda) = 3 \\implies 3\\lambda = 4 \\implies \\lambda = \\frac{4}{3}.$$ Therefore the point of intersection is <strong>$\\left(\\dfrac{8}{3},\\, \\dfrac{4}{3},\\, \\dfrac{7}{3}\\right)$</strong>.<br><br><strong>(d) Acute angle between the two planes [25 Marks]:</strong><br>Normal vectors are $\\underline{n}_1 = \\langle 2, -3, -1 \\rangle$ and $\\underline{n}_2 = \\langle -1, 2, 2 \\rangle$.<br>• $\\underline{n}_1 \\cdot \\underline{n}_2 = 2(-1) + (-3)(2) + (-1)(2) = -10$.<br>• $|\\underline{n}_1| = \\sqrt{2^2 + (-3)^2 + (-1)^2} = \\sqrt{14}$, and $|\\underline{n}_2| = \\sqrt{(-1)^2 + 2^2 + 2^2} = 3$.<br>Hence the cosine of the acute angle $\\theta$ is: $$\\cos\\theta = \\frac{|\\underline{n}_1 \\cdot \\underline{n}_2|}{|\\underline{n}_1|\\,|\\underline{n}_2|} = \\frac{|-10|}{3\\sqrt{14}} = \\mathbf{\\frac{10}{3\\sqrt{14}} = \\frac{5\\sqrt{14}}{21}}.$$'
  },
  {
    id: 'MA20-Q2',
    numberLabel: 'Q2',
    year: '2020 Batch · Jan 2022',
    unit: 'Matrices, Rank & Orthogonal Diagonalization',
    section: 'Section A · Algebra',
    layoutTag: 'Structured · Matrices, Rank & Eigenvalues (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(c) on matrix inversion, rank and consistency of linear systems, and orthogonal diagonalization.',
    subParts: [
      {
        label: '(a)',
        text: 'For the non-singular matrix, $$A = \\begin{bmatrix} 3 & 1 & -3 \\\\ 2 & 4 & 3 \\\\ -4 & 2 & -1 \\end{bmatrix}$$'
      },
      {
        label: '(a)(i)',
        marks: '10 Marks',
        text: 'evaluate $A^2 - A$'
      },
      {
        label: '(a)(ii)',
        marks: '10 Marks',
        text: 'use the result in part $(i)$ to find $A^{-1}$.'
      },
      {
        label: '(b)',
        marks: '30 Marks',
        text: 'Find the rank of $\\begin{bmatrix} 1 & 1 & 2 & 2 \\\\ 1 & 2 & 1 & 2 \\\\ 2 & 1 & 5 & b \\end{bmatrix}$, for real values of $b$. <strong>[20 marks]</strong><br>Hence find the value(s) of $b$ for which the system, $$\\begin{aligned} x + y + 2z &= 2 \\\\ x + 2y + z &= 2 \\\\ 2x + y + 5z &= b \\end{aligned}$$ is consistent. <strong>[10 marks]</strong>'
      },
      {
        label: '(c)',
        text: 'For the following symmetric matrix, $$A = \\begin{bmatrix} 3 & 0 & 0 \\\\ 0 & 3 & 1 \\\\ 0 & 1 & 3 \\end{bmatrix}$$'
      },
      {
        label: '(c)(i)',
        marks: '30 Marks',
        text: 'obtain eigen values and the corresponding eigen vectors.'
      },
      {
        label: '(c)(ii)',
        marks: '20 Marks',
        text: 'construct an orthogonal diagonalizing matrix, $P$ such that $P^T A P$ is a diagonal matrix.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), compute $A^2$ carefully: every off-diagonal entry of $A^2$ equals the corresponding entry of $A$, so $A^2 - A$ is a scalar multiple of $I$.',
      'In (b), perform Gaussian elimination on the augmented matrix; compare the rank of the coefficient matrix with the rank of the augmented matrix.',
      'In (c), expand $\\det(A - \\lambda I) = 0$ along the first row to find three distinct eigenvalues, then normalize the mutually orthogonal eigenvectors to form $P$.'
    ],
    exp: '<strong>(a)(i) Evaluate $A^2 - A$ [10 Marks]:</strong> $$A^2 = \\begin{bmatrix} 3 & 1 & -3 \\\\ 2 & 4 & 3 \\\\ -4 & 2 & -1 \\end{bmatrix}\\begin{bmatrix} 3 & 1 & -3 \\\\ 2 & 4 & 3 \\\\ -4 & 2 & -1 \\end{bmatrix} = \\begin{bmatrix} 23 & 1 & -3 \\\\ 2 & 24 & 3 \\\\ -4 & 2 & 19 \\end{bmatrix}$$ $$A^2 - A = \\begin{bmatrix} 20 & 0 & 0 \\\\ 0 & 20 & 0 \\\\ 0 & 0 & 20 \\end{bmatrix} = \\mathbf{20I}.$$<br><strong>(a)(ii) Find $A^{-1}$ [10 Marks]:</strong><br>Since $A$ is non-singular, multiply $A^2 - A = 20I$ by $A^{-1}$: $$A - I = 20A^{-1} \\implies A^{-1} = \\frac{1}{20}(A - I) = \\mathbf{\\frac{1}{20}\\begin{bmatrix} 2 & 1 & -3 \\\\ 2 & 3 & 3 \\\\ -4 & 2 & -2 \\end{bmatrix}}.$$<br><strong>(b) Rank and consistency [20 + 10 Marks]:</strong><br>Apply elementary row operations to the matrix $[M \\mid \\mathbf{d}]$: $$\\begin{bmatrix} 1 & 1 & 2 & 2 \\\\ 1 & 2 & 1 & 2 \\\\ 2 & 1 & 5 & b \\end{bmatrix} \\xrightarrow{\\substack{R_2 \\leftarrow R_2 - R_1 \\\\ R_3 \\leftarrow R_3 - 2R_1}} \\begin{bmatrix} 1 & 1 & 2 & 2 \\\\ 0 & 1 & -1 & 0 \\\\ 0 & -1 & 1 & b - 4 \\end{bmatrix} \\xrightarrow{R_3 \\leftarrow R_3 + R_2} \\begin{bmatrix} 1 & 1 & 2 & 2 \\\\ 0 & 1 & -1 & 0 \\\\ 0 & 0 & 0 & b - 4 \\end{bmatrix}.$$ • If <strong>$b = 4$</strong>, the rank is <strong>$2$</strong>.<br>• If <strong>$b \\neq 4$</strong>, the rank is <strong>$3$</strong>.<br>The coefficient matrix $M$ has $\\operatorname{rank}(M) = 2$. By the Rouché–Capelli theorem, the system is consistent iff $\\operatorname{rank}([M \\mid \\mathbf{d}]) = \\operatorname{rank}(M) = 2$, which holds iff <strong>$b = 4$</strong>.<br><br><strong>(c)(i) Eigenvalues and eigenvectors [30 Marks]:</strong> $$\\det(A - \\lambda I) = \\begin{vmatrix} 3 - \\lambda & 0 & 0 \\\\ 0 & 3 - \\lambda & 1 \\\\ 0 & 1 & 3 - \\lambda \\end{vmatrix} = (3 - \\lambda)\\bigl[(3 - \\lambda)^2 - 1\\bigr] = (3 - \\lambda)(2 - \\lambda)(4 - \\lambda) = 0.$$ Eigenvalues: <strong>$\\lambda_1 = 2,\\; \\lambda_2 = 3,\\; \\lambda_3 = 4$</strong>.<br>• For $\\lambda_1 = 2$: $(A - 2I)\\mathbf{v} = \\mathbf{0} \\implies x = 0,\\, y + z = 0 \\implies \\mathbf{v}_1 = t\\begin{bmatrix} 0 \\\\ 1 \\\\ -1 \\end{bmatrix}$ ($t \\neq 0$).<br>• For $\\lambda_2 = 3$: $(A - 3I)\\mathbf{v} = \\mathbf{0} \\implies y = 0,\\, z = 0 \\implies \\mathbf{v}_2 = t\\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\end{bmatrix}$ ($t \\neq 0$).<br>• For $\\lambda_3 = 4$: $(A - 4I)\\mathbf{v} = \\mathbf{0} \\implies x = 0,\\, y = z \\implies \\mathbf{v}_3 = t\\begin{bmatrix} 0 \\\\ 1 \\\\ 1 \\end{bmatrix}$ ($t \\neq 0$).<br><br><strong>(c)(ii) Orthogonal diagonalizing matrix $P$ [20 Marks]:</strong><br>Since $A$ is real symmetric and the eigenvalues are distinct, the eigenvectors are automatically mutually orthogonal. Normalizing each gives unit columns $\\mathbf{u}_1 = \\frac{1}{\\sqrt{2}}(0, 1, -1)^T$, $\\mathbf{u}_2 = (1, 0, 0)^T$, $\\mathbf{u}_3 = \\frac{1}{\\sqrt{2}}(0, 1, 1)^T$: $$P = \\begin{bmatrix} 0 & 1 & 0 \\\\ \\frac{1}{\\sqrt{2}} & 0 & \\frac{1}{\\sqrt{2}} \\\\ -\\frac{1}{\\sqrt{2}} & 0 & \\frac{1}{\\sqrt{2}} \\end{bmatrix}, \\qquad P^T A P = \\begin{bmatrix} 2 & 0 & 0 \\\\ 0 & 3 & 0 \\\\ 0 & 0 & 4 \\end{bmatrix}$$ (any column permutation or sign flip of unit columns is equally valid).'
  },
  {
    id: 'MA20-Q3',
    numberLabel: 'Q3',
    year: '2020 Batch · Jan 2022',
    unit: 'Matrix Norms & Complex Variables',
    section: 'Section A · Algebra',
    layoutTag: 'Structured · Matrix Norms & Cauchy–Riemann (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(c) on matrix norms, complex limits, differentiability, and the Cauchy–Riemann equations.',
    subParts: [
      {
        label: '(a)',
        marks: '30 Marks',
        text: 'Calculate 1-norm, Euclidean norm and infinity norm for the matrix $A$ given below. $$A = \\begin{bmatrix} 1 & 7 & 3 \\\\ 4 & -2 & -2 \\\\ -2 & -1 & 1 \\end{bmatrix}$$'
      },
      {
        label: '(b)',
        text: 'Show that'
      },
      {
        label: '(b)(i)',
        marks: '15 Marks',
        text: '$\\displaystyle \\lim_{z \\to 0} \\left(\\frac{\\bar{z}^2}{z}\\right) = 0$'
      },
      {
        label: '(b)(ii)',
        marks: '25 Marks',
        text: '$f(z) = \\bar{z}$ is not differentiable anywhere using the definition of the differentiability.'
      },
      {
        label: '(c)',
        text: 'Using Cauchy Riemann equations, show that $$f(z) = x^2 + y + i(y^2 - x)$$ for $z = x + iy$ is'
      },
      {
        label: '(c)(i)',
        marks: '25 Marks',
        text: 'differentiable only on the line $y = x$,'
      },
      {
        label: '(c)(ii)',
        marks: '5 Marks',
        text: 'not analytic anywhere.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'For (a), recall $\\|A\\|_1 = \\max_j \\sum_i |a_{ij}|$ (max column sum), $\\|A\\|_\\infty = \\max_i \\sum_j |a_{ij}|$ (max row sum), and Euclidean (Frobenius) norm $\\|A\\|_E = \\sqrt{\\sum_{i,j} |a_{ij}|^2}$.',
      'For (b)(i), bound $|\\bar{z}^2/z| = |z|$; for (b)(ii), evaluate $\\frac{\\overline{\\Delta z}}{\\Delta z}$ along the real axis ($\\Delta y = 0$) and imaginary axis ($\\Delta x = 0$).',
      'For (c), write $u = x^2 + y$ and $v = y^2 - x$, check $u_x = v_y$ and $u_y = -v_x$, and recall that analyticity requires differentiability on an open disk around a point.'
    ],
    exp: '<strong>(a) Matrix norms [30 Marks]:</strong><br>• <strong>1-norm (maximum absolute column sum):</strong> $$\\|A\\|_1 = \\max\\bigl(|1|+|4|+|-2|,\\; |7|+|-2|+|-1|,\\; |3|+|-2|+|1|\\bigr) = \\max(7, 10, 6) = \\mathbf{10}.$$ • <strong>Euclidean (Frobenius) norm:</strong> $$\\|A\\|_E = \\sqrt{\\sum_{i=1}^{3}\\sum_{j=1}^{3} a_{ij}^2} = \\sqrt{1^2 + 7^2 + 3^2 + 4^2 + (-2)^2 + (-2)^2 + (-2)^2 + (-1)^2 + 1^2} = \\mathbf{\\sqrt{89} \\approx 9.434}.$$ <em>(Note: In MA1014, Euclidean matrix norm refers to the Frobenius norm $\\|A\\|_F = \\sqrt{\\operatorname{tr}(A^T A)} = \\sqrt{89}$; the induced spectral 2-norm is $\\sqrt{\\lambda_{\\max}(A^T A)} \\approx 8.083$.)</em><br>• <strong>Infinity norm (maximum absolute row sum):</strong> $$\\|A\\|_\\infty = \\max\\bigl(|1|+|7|+|3|,\\; |4|+|-2|+|-2|,\\; |-2|+|-1|+|1|\\bigr) = \\max(11, 8, 4) = \\mathbf{11}.$$<br><strong>(b)(i) Show $\\lim_{z \\to 0} (\\bar{z}^2 / z) = 0$ [15 Marks]:</strong><br>For $z \\neq 0$, since $|\\bar{z}| = |z|$, $$\\left|\\frac{\\bar{z}^2}{z} - 0\\right| = \\frac{|\\bar{z}|^2}{|z|} = \\frac{|z|^2}{|z|} = |z|.$$ For any $\\varepsilon > 0$, choose $\\delta = \\varepsilon$. Then $0 < |z - 0| < \\delta \\implies |\\bar{z}^2/z - 0| = |z| < \\varepsilon$. Hence $\\lim_{z \\to 0} (\\bar{z}^2 / z) = 0$.<br><br><strong>(b)(ii) $f(z) = \\bar{z}$ is nowhere differentiable [25 Marks]:</strong><br>For any $z \\in \\mathbb{C}$ and $\\Delta z = \\Delta x + i\\Delta y \\neq 0$: $$\\frac{f(z + \\Delta z) - f(z)}{\\Delta z} = \\frac{\\overline{z + \\Delta z} - \\bar{z}}{\\Delta z} = \\frac{\\overline{\\Delta z}}{\\Delta z} = \\frac{\\Delta x - i\\Delta y}{\\Delta x + i\\Delta y}.$$ • Along the real axis ($\\Delta y = 0, \\Delta x \\to 0$): limit is $\\lim_{\\Delta x \\to 0} \\frac{\\Delta x}{\\Delta x} = 1$.<br>• Along the imaginary axis ($\\Delta x = 0, \\Delta y \\to 0$): limit is $\\lim_{\\Delta y \\to 0} \\frac{-i\\Delta y}{i\\Delta y} = -1$.<br>Since $1 \\neq -1$, the limit fails to exist at every $z \\in \\mathbb{C}$, so $f(z) = \\bar{z}$ is not differentiable anywhere.<br><br><strong>(c)(i) Differentiability via Cauchy–Riemann equations [25 Marks]:</strong><br>Write $f(x + iy) = u(x, y) + i v(x, y)$ with $u(x, y) = x^2 + y$ and $v(x, y) = y^2 - x$.<br>First-order partial derivatives: $u_x = 2x$, $u_y = 1$, $v_x = -1$, $v_y = 2y$, all of which are continuous everywhere on $\\mathbb{R}^2$.<br>Checking the Cauchy–Riemann equations:<br>• $u_x = v_y \\iff 2x = 2y \\iff y = x$.<br>• $u_y = -v_x \\iff 1 = -(-1) = 1$ (always satisfied).<br>Because the partial derivatives are continuous everywhere, $f$ is complex differentiable at $z = x + iy$ if and only if the Cauchy–Riemann equations hold, i.e., <strong>only on the line $y = x$</strong> (where $f\'(z) = 2x - i$).<br><br><strong>(c)(ii) Nowhere analytic [5 Marks]:</strong><br>A function is analytic at $z_0$ iff it is differentiable on some open disk centered at $z_0$. Every open disk around any point on the line $y = x$ contains points off the line where $f$ is not differentiable (and points off the line are not differentiable at all). Hence $f$ is <strong>not analytic anywhere</strong>.'
  },
  {
    id: 'MA20-Q4',
    numberLabel: 'Q4',
    year: '2020 Batch · Jan 2022',
    unit: 'Limits, Continuity & Differentiability',
    section: 'Section B · Real Analysis',
    layoutTag: 'Structured · Sandwich Theorem & Lipschitz (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a) and (b) on the Sandwich theorem, continuity, differentiability, and Lipschitz continuity.',
    subParts: [
      {
        label: '(a)',
        marks: '20 Marks',
        text: 'State and prove the Sandwich theorem that can be used for finding $\\displaystyle \\lim_{x \\to a} f(x) = L$, where $a, L \\in \\mathbb{R}$.'
      },
      {
        label: '(b)',
        text: 'Let $$f(x) = \\begin{cases} x^{\\frac{4}{3}} \\sin \\frac{1}{x} & ,\\; x \\neq 0 \\\\ 0 & ,\\; x = 0 \\end{cases}.$$'
      },
      {
        label: '(b)(i)',
        marks: '20 Marks',
        text: 'Prove that $f$ is continuous.'
      },
      {
        label: '(b)(ii)',
        marks: '20 Marks',
        text: 'Prove that $f$ is differentiable.'
      },
      {
        label: '(b)(iii)',
        marks: '20 Marks',
        text: 'Show that $f\'\\!\\left(\\dfrac{1}{(2n+1)\\pi}\\right) = ((2n+1)\\pi)^{\\frac{2}{3}}$ for $n \\in \\mathbb{Z}^+$. Hence deduce that $f\'$ is not bounded.'
      },
      {
        label: '(b)(iv)',
        marks: '20 Marks',
        text: 'Deduce that $f$ is not Lipschitz continuous.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'For (a), assume $g(x) \\le f(x) \\le h(x)$ on $0 < |x - a| < r$ with $\\lim_{x\\to a} g(x) = \\lim_{x\\to a} h(x) = L$, and set $\\delta = \\min(r, \\delta_1, \\delta_2)$.',
      'For (b)(i)–(ii), use $|\\sin(1/x)| \\le 1$ with the Sandwich theorem at $x = 0$ for both $f(x)$ and the difference quotient $\\frac{f(h) - f(0)}{h} = h^{1/3}\\sin(1/h)$.',
      'For (b)(iv), a differentiable Lipschitz function with constant $K$ must satisfy $|f\'(x)| \\le K$ everywhere, contradicting (b)(iii).'
    ],
    exp: '<strong>(a) Statement &amp; Proof of the Sandwich Theorem [20 Marks]:</strong><br><strong>Statement:</strong> Suppose there exists $r > 0$ such that $g(x) \\le f(x) \\le h(x)$ for all $x$ satisfying $0 < |x - a| < r$, and suppose $\\lim_{x \\to a} g(x) = \\lim_{x \\to a} h(x) = L$. Then $\\lim_{x \\to a} f(x) = L$.<br><strong>Proof:</strong> Let $\\varepsilon > 0$. Since $\\lim_{x\\to a} g(x) = L$, $\\exists\\,\\delta_1 > 0$ such that $0 < |x - a| < \\delta_1 \\implies L - \\varepsilon < g(x) < L + \\varepsilon$. Since $\\lim_{x\\to a} h(x) = L$, $\\exists\\,\\delta_2 > 0$ such that $0 < |x - a| < \\delta_2 \\implies L - \\varepsilon < h(x) < L + \\varepsilon$. Put $\\delta = \\min(r, \\delta_1, \\delta_2) > 0$. Then for $0 < |x - a| < \\delta$: $$L - \\varepsilon < g(x) \\le f(x) \\le h(x) < L + \\varepsilon \\implies |f(x) - L| < \\varepsilon.$$ Thus $\\lim_{x \\to a} f(x) = L$.<br><br><strong>(b)(i) Continuity of $f$ [20 Marks]:</strong><br>For $x \\neq 0$, $x^{4/3} = (x^{1/3})^4$ and $\\sin(1/x)$ are continuous, so their product $f(x)$ is continuous on $\\mathbb{R} \\setminus \\{0\\}$.<br>At $x = 0$, since $-1 \\le \\sin(1/x) \\le 1$ and $x^{4/3} = |x|^{4/3} > 0$ for $x \\neq 0$: $$-|x|^{4/3} \\le x^{4/3}\\sin\\frac{1}{x} \\le |x|^{4/3}.$$ Since $\\lim_{x\\to 0} (-|x|^{4/3}) = \\lim_{x\\to 0} |x|^{4/3} = 0$, the Sandwich theorem gives $\\lim_{x\\to 0} f(x) = 0 = f(0)$. Hence $f$ is continuous on $\\mathbb{R}$.<br><br><strong>(b)(ii) Differentiability of $f$ [20 Marks]:</strong><br>For $x \\neq 0$, by the product and chain rules: $$f\'(x) = \\frac{4}{3}x^{1/3}\\sin\\frac{1}{x} + x^{4/3}\\cos\\frac{1}{x}\\left(-\\frac{1}{x^2}\\right) = \\frac{4}{3}x^{1/3}\\sin\\frac{1}{x} - x^{-2/3}\\cos\\frac{1}{x}.$$ At $x = 0$, from the definition of derivative: $$f\'(0) = \\lim_{h \\to 0} \\frac{f(h) - f(0)}{h} = \\lim_{h \\to 0} \\frac{h^{4/3}\\sin(1/h)}{h} = \\lim_{h \\to 0} h^{1/3}\\sin\\frac{1}{h}.$$ Since $-|h|^{1/3} \\le h^{1/3}\\sin(1/h) \\le |h|^{1/3}$ and $\\lim_{h\\to 0} (\\pm |h|^{1/3}) = 0$, the Sandwich theorem yields $f\'(0) = 0$. Therefore $f$ is differentiable on $\\mathbb{R}$.<br><br><strong>(b)(iii) Unboundedness of $f\'$ [20 Marks]:</strong><br>Set $x_n = \\frac{1}{(2n+1)\\pi}$ for $n \\in \\mathbb{Z}^+$. Then $\\frac{1}{x_n} = (2n+1)\\pi$, so $\\sin\\frac{1}{x_n} = 0$ and $\\cos\\frac{1}{x_n} = -1$. Substituting into $f\'(x)$: $$f\'\\!\\left(\\frac{1}{(2n+1)\\pi}\\right) = \\frac{4}{3}x_n^{1/3}(0) - \\bigl((2n+1)\\pi\\bigr)^{2/3}(-1) = \\bigl((2n+1)\\pi\\bigr)^{\\frac{2}{3}}.$$ Since $\\bigl((2n+1)\\pi\\bigr)^{2/3} \\to \\infty$ as $n \\to \\infty$, for any $M > 0$ we can choose $n \\in \\mathbb{Z}^+$ with $f\'(x_n) > M$. Hence $f\'$ is not bounded.<br><br><strong>(b)(iv) $f$ is not Lipschitz continuous [20 Marks]:</strong><br>Suppose for contradiction that $f$ is Lipschitz continuous with constant $K > 0$, i.e., $|f(x) - f(y)| \\le K|x - y|$ for all $x, y$. Then for every $x$: $$|f\'(x)| = \\lim_{h \\to 0} \\left|\\frac{f(x + h) - f(x)}{h}\\right| \\le K,$$ which implies $f\'$ is bounded by $K$, contradicting part (b)(iii). Therefore $f$ is not Lipschitz continuous.'
  },
  {
    id: 'MA20-Q5',
    numberLabel: 'Q5',
    year: '2020 Batch · Jan 2022',
    unit: 'Sequences & Series',
    section: 'Section B · Real Analysis',
    layoutTag: 'Structured · Monotone Convergence & Golden Ratio (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a) and (b) on monotone sequence convergence, a recursive golden-ratio sequence, and series convergence.',
    subParts: [
      {
        label: '(a)',
        marks: '20 Marks',
        text: 'Prove that an increasing sequence which is bounded above is converging to its supremum.'
      },
      {
        label: '(b)',
        text: 'Consider the sequence defined by $u_{k+1} = \\sqrt{1 + u_k}$, $u_1 > 0$. Golden ratio $\\phi$ is the positive root of $u^2 - u - 1 = 0$.'
      },
      {
        label: '(b)(i)',
        marks: '20 Marks',
        text: 'Prove that if $u_k$ is converging, then it converges to $\\phi$. Also show that if $u_1 = \\phi$ then $u_k = \\phi$.'
      },
      {
        label: '(b)(ii)',
        marks: '20 Marks',
        text: 'Show that if $u_1 < \\phi$ then $u_k$ is increasing and bounded above by $\\phi$. Hence deduce that $u_k$ is converging to $\\phi$.'
      },
      {
        label: '(b)(iii)',
        marks: '20 Marks',
        text: 'Show that if $u_1 > \\phi$ then $u_k$ is decreasing and bounded below by $\\phi$. Hence deduce that $u_k$ is converging to $\\phi$.'
      },
      {
        label: '(b)(iv)',
        marks: '20 Marks',
        text: 'Let $u_1 = 1$. Show that $\\displaystyle \\sum_{k=1}^{\\infty} (\\phi - u_k)$ is converging.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'For (a), let $L = \\sup\\{a_n\\}$ (exists by completeness of $\\mathbb{R}$); for any $\\varepsilon > 0$, find $N$ with $a_N > L - \\varepsilon$ and use monotonicity.',
      'For (b)(ii)–(iii), use $\\phi = \\sqrt{1 + \\phi}$ with induction for bounds, and check the sign of $u_{k+1}^2 - u_k^2 = 1 + u_k - u_k^2 = -(u_k - \\phi)(u_k + \\phi - 1)$ for monotonicity.',
      'For (b)(iv), rationalize $\\phi - u_{k+1} = \\sqrt{1 + \\phi} - \\sqrt{1 + u_k} = \\frac{\\phi - u_k}{\\phi + u_{k+1}}$ and apply the Ratio Test or Comparison Test.'
    ],
    exp: '<strong>(a) Monotone Convergence Theorem [20 Marks]:</strong><br>Let $(a_n)$ be increasing ($a_{n+1} \\ge a_n$) and bounded above. Since $S = \\{a_n : n \\in \\mathbb{N}\\}$ is nonempty and bounded above, by the Completeness Axiom of $\\mathbb{R}$, $L = \\sup S \\in \\mathbb{R}$ exists.<br>Given any $\\varepsilon > 0$, $L - \\varepsilon$ is not an upper bound of $S$, so $\\exists\\,N \\in \\mathbb{N}$ such that $a_N > L - \\varepsilon$. Since $(a_n)$ is increasing and bounded above by $L$, for all $n \\ge N$: $$L - \\varepsilon < a_N \\le a_n \\le L < L + \\varepsilon \\implies |a_n - L| < \\varepsilon.$$ Hence $\\lim_{n \\to \\infty} a_n = L = \\sup\\{a_n\\}$.<br><br><strong>(b)(i) Limit value &amp; fixed point [20 Marks]:</strong><br>Note $\\phi = \\frac{1 + \\sqrt{5}}{2} > 1$ satisfies $\\phi^2 = 1 + \\phi \\iff \\phi = \\sqrt{1 + \\phi}$.<br>• Suppose $u_k \\to L$. By induction from $u_1 > 0$, $u_k > 0$ for all $k$, so $L \\ge 0$. Taking limits in $u_{k+1} = \\sqrt{1 + u_k}$ (by continuity of $\\sqrt{1+t}$): $$L = \\sqrt{1 + L} \\implies L^2 - L - 1 = 0 \\implies L = \\frac{1 \\pm \\sqrt{5}}{2}.$$ Since $L \\ge 0$ and $\\frac{1 - \\sqrt{5}}{2} < 0$, we must have $L = \\phi$.<br>• If $u_1 = \\phi$, then by induction: base $k = 1$ holds; assuming $u_k = \\phi$, $u_{k+1} = \\sqrt{1 + \\phi} = \\sqrt{\\phi^2} = \\phi$. Thus $u_k = \\phi$ for all $k \\ge 1$.<br><br><strong>(b)(ii) Case $u_1 < \\phi$ [20 Marks]:</strong><br>• <em>Bounded above by $\\phi$:</em> Base $u_1 < \\phi$. If $u_k < \\phi$, then $u_{k+1} = \\sqrt{1 + u_k} < \\sqrt{1 + \\phi} = \\phi$. By induction $0 < u_k < \\phi$ for all $k$.<br>• <em>Increasing:</em> Since $0 < u_k < \\phi$ and $1 - \\phi < 0$, $u_{k+1}^2 - u_k^2 = 1 + u_k - u_k^2 = -(u_k - \\phi)(u_k - (1 - \\phi)) > 0$. As $u_k, u_{k+1} > 0$, $u_{k+1} > u_k$ for all $k$.<br>• <em>Convergence:</em> By (a), $(u_k)$ converges; by (b)(i), $\\lim_{k\\to\\infty} u_k = \\phi$.<br><br><strong>(b)(iii) Case $u_1 > \\phi$ [20 Marks]:</strong><br>• <em>Bounded below by $\\phi$:</em> Base $u_1 > \\phi$. If $u_k > \\phi$, then $u_{k+1} = \\sqrt{1 + u_k} > \\sqrt{1 + \\phi} = \\phi$. By induction $u_k > \\phi$ for all $k$.<br>• <em>Decreasing:</em> For $u_k > \\phi$, $u_{k+1}^2 - u_k^2 = -(u_k - \\phi)(u_k + \\phi - 1) < 0$, so $u_{k+1} < u_k$ for all $k$.<br>• <em>Convergence:</em> $(-u_k)$ is increasing and bounded above by $-\\phi$, so by (a) $(u_k)$ converges, and by (b)(i) its limit is $\\phi$.<br><br><strong>(b)(iv) Convergence of $\\sum_{k=1}^{\\infty} (\\phi - u_k)$ for $u_1 = 1$ [20 Marks]:</strong><br>Since $u_1 = 1 < \\phi$, by (b)(ii) $1 \\le u_k < \\phi$ for all $k$ (so $\\phi - u_k > 0$) and $u_k \\to \\phi$. Rationalizing: $$\\phi - u_{k+1} = \\sqrt{1 + \\phi} - \\sqrt{1 + u_k} = \\frac{(1 + \\phi) - (1 + u_k)}{\\sqrt{1 + \\phi} + \\sqrt{1 + u_k}} = \\frac{\\phi - u_k}{\\phi + u_{k+1}}.$$ Applying the Ratio Test to the positive-term series $\\sum_{k=1}^{\\infty} (\\phi - u_k)$: $$\\lim_{k \\to \\infty} \\frac{\\phi - u_{k+1}}{\\phi - u_k} = \\lim_{k \\to \\infty} \\frac{1}{\\phi + u_{k+1}} = \\frac{1}{2\\phi} = \\frac{1}{1 + \\sqrt{5}} < 1.$$ (Equivalently, $\\phi + u_{k+1} > 2 \\implies 0 < \\phi - u_k \\le \\frac{\\phi - 1}{2^{k-1}}$, converging by comparison with a geometric series.) Hence $\\sum_{k=1}^{\\infty} (\\phi - u_k)$ converges.'
  },
  {
    id: 'MA20-Q6',
    numberLabel: 'Q6',
    year: '2020 Batch · Jan 2022',
    unit: 'Power Series & Taylor Expansion',
    section: 'Section B · Real Analysis',
    layoutTag: 'Structured · Power Series & Taylor Series (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a) and (b) on uniform convergence of power series, Taylor remainder, and deducing the Maclaurin series of $\\sin^{-1} x$.',
    subParts: [
      {
        label: '(a)',
        marks: '20 Marks',
        text: 'Prove that if $R$ is the radius of convergence of the power series $S(x) = \\displaystyle \\sum_{k=0}^{\\infty} a_k (x - a)^k$ and $|x - a| \\le \\rho < R$, then the power series is uniformly converging for $|x - a| \\le \\rho$.'
      },
      {
        label: '(b)',
        text: 'Consider the function $f(x) = \\sqrt{1 - x}$ at $a = 0$.'
      },
      {
        label: '(b)(i)',
        marks: '20 Marks',
        text: 'Find the Taylor polynomial and show that the radius of convergence is 1. Do not show the convergence at the end points of the interval of convergence.'
      },
      {
        label: '(b)(ii)',
        marks: '20 Marks',
        text: 'Show that the Integral remainder $R_n(x, 0) \\to 0$ as $n \\to \\infty$ for $0 \\le x < 1$. Assume the same for $-1 < x < 0$ and deduce the infinite Taylor Series $$f(x) = 1 - \\frac{1}{2}x - \\sum_{k=2}^{\\infty} \\frac{(2k - 3)!!}{(2k)!!} x^k \\quad \\text{for } |x| < 1.$$ Here $(2k - 3)!! = (2k - 3)(2k - 1) \\cdots 3 \\cdot 1$ and $(2k)!! = (2k)(2k - 2) \\cdots 4 \\cdot 2$ are the double factorials.'
      },
      {
        label: '(b)(iii)',
        marks: '20 Marks',
        text: 'Deduce the Infinite Taylor Series of $f(x^2) = \\sqrt{1 - x^2}$ and that of $g(x) = \\displaystyle \\int_0^x \\sqrt{1 - t^2}\\,dt$ for $|x| < 1$, mention all conditions required for the deduction.'
      },
      {
        label: '(b)(iv)',
        marks: '20 Marks',
        text: 'Combine the Infinite Taylor series of $f(x^2)$ and $g(x)$ to obtain the Infinite Taylor series for $\\sin^{-1} x$ for $|x| < 1$, justify each step.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'For (a), use absolute convergence at $x_0 = a + \\rho$ together with the Weierstrass M-test: $|a_k (x - a)^k| \\le |a_k|\\rho^k = M_k$.',
      'For (b)(ii), write $R_n(x,0) = \\frac{1}{n!}\\int_0^x (x-t)^n f^{(n+1)}(t)\\,dt$ and use $0 \\le \\frac{x-t}{1-t} \\le x$ for $0 \\le t \\le x < 1$.',
      'For (b)(iv), evaluate $g(x) = \\int_0^x \\sqrt{1 - t^2}\\,dt = \\frac{1}{2}\\sin^{-1} x + \\frac{1}{2}x\\sqrt{1 - x^2}$, so $\\sin^{-1} x = 2g(x) - x f(x^2)$.'
    ],
    exp: '<strong>(a) Uniform convergence on $|x - a| \\le \\rho < R$ [20 Marks]:</strong><br>Since $0 \\le \\rho < R$, the power series converges absolutely at $x_0 = a + \\rho$, so $\\sum_{k=0}^{\\infty} |a_k|\\rho^k < \\infty$.<br>For every $x$ with $|x - a| \\le \\rho$, set $M_k = |a_k|\\rho^k \\ge 0$. Then $|a_k (x - a)^k| = |a_k|\\,|x - a|^k \\le M_k$ for all $k \\ge 0$, and $\\sum_{k=0}^{\\infty} M_k$ converges. By the <strong>Weierstrass M-test</strong>, $\\sum_{k=0}^{\\infty} a_k (x - a)^k$ converges uniformly on $|x - a| \\le \\rho$.<br><br><strong>(b)(i) Taylor polynomial &amp; radius of convergence [20 Marks]:</strong><br>For $f(x) = (1 - x)^{1/2}$: $f(0) = 1$, $f\'(x) = -\\frac{1}{2}(1 - x)^{-1/2} \\implies f\'(0) = -\\frac{1}{2}$, and by induction for $k \\ge 2$: $$f^{(k)}(x) = -\\frac{(2k - 3)!!}{2^k}(1 - x)^{\\frac{1}{2} - k} \\implies a_k = \\frac{f^{(k)}(0)}{k!} = -\\frac{(2k - 3)!!}{2^k k!} = -\\frac{(2k - 3)!!}{(2k)!!}.$$ Thus the $n$-th Taylor polynomial ($n \\ge 2$) at $a = 0$ is: $$P_n(x) = 1 - \\frac{1}{2}x - \\sum_{k=2}^{n} \\frac{(2k - 3)!!}{(2k)!!} x^k.$$ By the Ratio Test for $k \\ge 2$: $$R = \\lim_{k \\to \\infty} \\left|\\frac{a_k}{a_{k+1}}\\right| = \\lim_{k \\to \\infty} \\frac{2k + 2}{2k - 1} = \\mathbf{1}.$$<br><strong>(b)(ii) Integral remainder $R_n(x, 0) \\to 0$ for $0 \\le x < 1$ [20 Marks]:</strong><br><em>(Note: The printed paper contains a typo writing $(2k-3)!! = (2k-3)(2k-1)\\cdots 3\\cdot 1$; the true double factorial is $(2k-3)(2k-5)\\cdots 3\\cdot 1$.)</em><br>The integral remainder at $a = 0$ for $n \\ge 1$ is: $$R_n(x, 0) = \\frac{1}{n!}\\int_0^x (x - t)^n f^{(n+1)}(t)\\,dt = -\\frac{(2n - 1)!!}{2^{n+1} n!} \\int_0^x \\frac{(x - t)^n}{(1 - t)^{n + 1/2}}\\,dt.$$ For $0 \\le t \\le x < 1$, we have $(1 - x)t \\ge 0 \\implies x - t \\le x(1 - t) \\implies 0 \\le \\frac{x - t}{1 - t} \\le x$. Also $\\frac{(2n - 1)!!}{2^n n!} = \\frac{(2n - 1)!!}{(2n)!!} < 1$. Therefore: $$0 \\le |R_n(x, 0)| \\le \\frac{1}{2} x^n \\int_0^x \\frac{dt}{\\sqrt{1 - t}} = \\frac{1}{2} x^n \\Bigl[-2\\sqrt{1 - t}\\Bigr]_0^x = x^n\\bigl(1 - \\sqrt{1 - x}\\bigr) \\le x^n.$$ Since $0 \\le x < 1$, $x^n \\to 0$ as $n \\to \\infty$, so $R_n(x, 0) \\to 0$. Assuming the same for $-1 < x < 0$, $f(x) = \\lim_{n\\to\\infty} P_n(x) = 1 - \\frac{1}{2}x - \\sum_{k=2}^{\\infty} \\frac{(2k-3)!!}{(2k)!!} x^k$ for $|x| < 1$.<br><br><strong>(b)(iii) Series for $f(x^2)$ and $g(x)$ [20 Marks]:</strong><br>• If $|x| < 1$, then $|x^2| = x^2 < 1$, so $x^2$ lies inside the open interval of convergence $(-1, 1)$ of the series for $f$. Substituting $x \\mapsto x^2$: $$f(x^2) = \\sqrt{1 - x^2} = 1 - \\frac{1}{2}x^2 - \\sum_{k=2}^{\\infty} \\frac{(2k - 3)!!}{(2k)!!} x^{2k}, \\qquad |x| < 1.$$ • For any fixed $x$ with $|x| < 1$, choose $\\rho = |x| < 1$. By part (a), the power series for $\\sqrt{1 - t^2}$ (radius of convergence $R = 1$) converges <strong>uniformly</strong> on $[-\\rho, \\rho]$ (which contains the closed interval between $0$ and $x$), and every term is continuous. Hence term-by-term integration is justified: $$g(x) = \\int_0^x \\sqrt{1 - t^2}\\,dt = x - \\frac{1}{6}x^3 - \\sum_{k=2}^{\\infty} \\frac{(2k - 3)!!}{(2k)!! (2k + 1)} x^{2k + 1}, \\qquad |x| < 1.$$<br><strong>(b)(iv) Maclaurin series for $\\sin^{-1} x$ [20 Marks]:</strong><br>Evaluating $g(x)$ via $t = \\sin\\theta$ ($\\theta \\in (-\\frac{\\pi}{2}, \\frac{\\pi}{2})$ so $\\cos\\theta = \\sqrt{1 - t^2} > 0$): $$g(x) = \\int_0^{\\sin^{-1} x} \\cos^2\\theta\\,d\\theta = \\left[\\frac{\\theta}{2} + \\frac{\\sin\\theta\\cos\\theta}{2}\\right]_0^{\\sin^{-1} x} = \\frac{1}{2}\\sin^{-1} x + \\frac{1}{2}x\\sqrt{1 - x^2}.$$ Solving for $\\sin^{-1} x$ gives $\\sin^{-1} x = 2g(x) - x f(x^2)$ for $|x| < 1$. Since both power series converge for $|x| < 1$, multiplying a convergent series by $x$ and taking a linear combination preserves convergence and combines coefficients term-by-term:<br>• $x$ term: $2x - x = x$.<br>• $x^3$ term: $\\left(-\\frac{1}{3} + \\frac{1}{2}\\right)x^3 = \\frac{1}{6}x^3$.<br>• $x^{2k+1}$ term ($k \\ge 2$): $\\left(1 - \\frac{2}{2k + 1}\\right)\\frac{(2k - 3)!!}{(2k)!!}x^{2k+1} = \\frac{(2k - 1)(2k - 3)!!}{(2k)!! (2k + 1)}x^{2k+1} = \\frac{(2k - 1)!!}{(2k)!! (2k + 1)}x^{2k+1}$.<br>Noting that $k = 1$ also produces $\\frac{1!!}{2!! \\cdot 3}x^3 = \\frac{1}{6}x^3$: $$\\sin^{-1} x = x + \\sum_{k=1}^{\\infty} \\frac{(2k - 1)!!}{(2k)!! (2k + 1)} x^{2k + 1}, \\qquad |x| < 1.$$'
  },
  {
    id: 'MA20-Q7',
    numberLabel: 'Q7',
    year: '2020 Batch · Jan 2022',
    unit: 'Ordinary Differential Equations',
    section: 'Section C · Integration and ODE',
    layoutTag: 'Structured · Variation of Parameters & ODEs (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(c) on solving ordinary differential equations.',
    subParts: [
      {
        label: '(a)',
        marks: '30 Marks',
        text: 'Find the general solution to this differential equation using the method of variation of parameters. $$y\'\' - 2y\' + y = \\frac{e^x}{x^2 + 1}$$'
      },
      {
        label: '(b)',
        marks: '30 Marks',
        text: 'State whether the following differential equation is linear or nonlinear and find its order and degree. $$\\sqrt{1 + \\frac{d^2 y}{dx^2}} = e^{\\frac{1}{2}\\ln\\left(\\frac{dy}{dx} + 2x\\right)}$$ Find the general solution.'
      },
      {
        label: '(c)',
        text: 'Solve following differential equations'
      },
      {
        label: '(c)(i)',
        marks: '15 Marks',
        text: '$y\' = 2x - 3y + 1,\\; y(1) = 5$'
      },
      {
        label: '(c)(ii)',
        marks: '10 Marks',
        text: '$\\displaystyle \\frac{dy}{dx} = 4x^2 - 4xy + y^2 - 7$'
      },
      {
        label: '(c)(iii)',
        marks: '15 Marks',
        text: '$\\displaystyle x\\frac{dy}{dx} + y = x^2 y^2$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), $y_1 = e^x$ and $y_2 = xe^x$ have Wronskian $W = e^{2x}$, which cancels the $e^x$ factors cleanly in $u_1\'$ and $u_2\'$.',
      'In (b), simplify $e^{\\frac{1}{2}\\ln(y\' + 2x)} = \\sqrt{y\' + 2x}$ and square both sides before classifying linearity, order, and degree.',
      'In (c)(ii), factor $4x^2 - 4xy + y^2 = (y - 2x)^2$ and let $v = y - 2x$; in (c)(iii), notice $x y\' + y = \\frac{d}{dx}(xy) = (xy)^2$ (or treat as a Bernoulli ODE).'
    ],
    exp: '<strong>(a) Variation of parameters [30 Marks]:</strong><br>Homogeneous equation: $r^2 - 2r + 1 = (r - 1)^2 = 0 \\implies y_1 = e^x,\\; y_2 = xe^x$, so $y_c = C_1 e^x + C_2 x e^x$.<br>Wronskian: $$W(y_1, y_2) = \\begin{vmatrix} e^x & xe^x \\\\ e^x & (x+1)e^x \\end{vmatrix} = e^{2x}.$$ With $g(x) = \\frac{e^x}{x^2 + 1}$ and $y_p = u_1 y_1 + u_2 y_2$: $$u_1\' = -\\frac{y_2 g}{W} = -\\frac{x}{x^2 + 1} \\implies u_1 = -\\frac{1}{2}\\ln(x^2 + 1),$$ $$u_2\' = \\frac{y_1 g}{W} = \\frac{1}{x^2 + 1} \\implies u_2 = \\tan^{-1}(x).$$ General solution: $$y(x) = C_1 e^x + C_2 x e^x - \\frac{1}{2}e^x\\ln(x^2 + 1) + x e^x\\tan^{-1}(x).$$<br><strong>(b) Classification &amp; general solution [30 Marks]:</strong><br>For $\\frac{dy}{dx} + 2x > 0$, simplify the right-hand side: $e^{\\frac{1}{2}\\ln(y\' + 2x)} = \\sqrt{y\' + 2x}$.<br>Squaring both sides clears the radicals and yields the polynomial ODE: $$1 + \\frac{d^2 y}{dx^2} = \\frac{dy}{dx} + 2x \\iff \\frac{d^2 y}{dx^2} - \\frac{dy}{dx} = 2x - 1.$$ • <strong>Linearity:</strong> <strong>Linear</strong> (after simplifying the transcendental/radical identity on its domain $y\' + 2x > 0$).<br>• <strong>Order:</strong> <strong>$2$</strong>.<br>• <strong>Degree:</strong> <strong>$1$</strong>.<br>Let $p = y\'$. Then $p\' - p = 2x - 1$. Using integrating factor $e^{-x}$: $$\\frac{d}{dx}(p e^{-x}) = (2x - 1)e^{-x} \\implies p e^{-x} = -(2x + 1)e^{-x} + C_1 \\implies y\' = C_1 e^x - 2x - 1.$$ Integrating once more: $$y(x) = C_1 e^x - x^2 - x + C_2$$ (valid on the domain $y\' + 2x = C_1 e^x - 1 > 0$).<br><br><strong>(c)(i) Linear IVP $y\' + 3y = 2x + 1,\\; y(1) = 5$ [15 Marks]:</strong><br>Integrating factor: $e^{3x}$. $$\\frac{d}{dx}(y e^{3x}) = (2x + 1)e^{3x} \\implies y e^{3x} = \\left(\\frac{2}{3}x + \\frac{1}{9}\\right)e^{3x} + C \\implies y = \\frac{2}{3}x + \\frac{1}{9} + C e^{-3x}.$$ Using $y(1) = 5$: $5 = \\frac{7}{9} + Ce^{-3} \\implies C = \\frac{38}{9}e^3$. Hence: $$y(x) = \\frac{2}{3}x + \\frac{1}{9} + \\frac{38}{9}e^{3 - 3x}.$$<br><strong>(c)(ii) $y\' = 4x^2 - 4xy + y^2 - 7$ [10 Marks]:</strong><br>Rewrite as $y\' = (y - 2x)^2 - 7$. Substitute $v = y - 2x \\implies y\' = v\' + 2$: $$v\' + 2 = v^2 - 7 \\implies \\frac{dv}{dx} = v^2 - 9 = (v - 3)(v + 3).$$ For $v \\neq \\pm 3$, separate variables using partial fractions: $$\\frac{1}{6}\\left(\\frac{1}{v - 3} - \\frac{1}{v + 3}\\right)dv = dx \\implies \\frac{1}{6}\\ln\\left|\\frac{v - 3}{v + 3}\\right| = x + C.$$ Thus $\\frac{y - 2x - 3}{y - 2x + 3} = A e^{6x}$, or explicitly: $$y = 2x + 3\\frac{1 + A e^{6x}}{1 - A e^{6x}} \\quad (\\text{and the singular solution } y = 2x - 3).$$<br><strong>(c)(iii) $x y\' + y = x^2 y^2$ [15 Marks]:</strong><br>Notice the left-hand side is $\\frac{d}{dx}(xy)$ (equivalently, Bernoulli ODE with $z = y^{-1}$). Set $u = xy$: $$\\frac{du}{dx} = u^2.$$ Aside from the trivial solution $y = 0$, separating variables gives: $$-\\frac{1}{u} = x + C \\implies xy = -\\frac{1}{x + C} \\implies y = -\\frac{1}{x(x + C)} \\quad (\\text{or } y = 0).$$'
  },
  {
    id: 'MA20-Q8',
    numberLabel: 'Q8',
    year: '2020 Batch · Jan 2022',
    unit: 'Riemann Integration & Function Sequences',
    section: 'Section C · Integration and ODE',
    layoutTag: 'Structured · Riemann Integrability & Limit Swap (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(d) on Riemann integrability, Thomae’s function, the Fundamental Theorem of Calculus, and uniform convergence of integrals.',
    subParts: [
      {
        label: '(a)',
        text: 'Give an example for each of the following statements. Justify the statement using your example.'
      },
      {
        label: '(a)(i)',
        marks: '10 Marks',
        text: 'Riemann integrable function on $[a, b]$ having infinite number of points of discontinuity.'
      },
      {
        label: '(a)(ii)',
        marks: '10 Marks',
        text: 'Riemann integrable function on $[a, b]$ which is not monotonic on $[a, b]$.'
      },
      {
        label: '(b)',
        marks: '30 Marks',
        text: 'Let $f : [0, 1] \\to \\mathbb{R}$ be given by, $$f(x) = \\begin{cases} \\dfrac{1}{q} & \\text{If } x = p/q,\\text{ where } p, q \\in \\mathbb{N} \\text{ and } p, q \\text{ have no common factors} \\\\ 0 & \\text{if } x \\text{ is irrational or } x = 0 \\end{cases}$$ Determine whether the function $f$ is Riemann integrable.'
      },
      {
        label: '(c)',
        marks: '20 Marks',
        text: 'Let $f$ be a function such that $$x\\cos(\\pi x) = \\int_0^{x^2} \\sin\\sqrt{f(t) + \\frac{\\pi^2}{4}}\\,dt.$$ Find the value of $f(4)$.'
      },
      {
        label: '(d)',
        marks: '30 Marks',
        text: 'Let $f_n : [0, 1] \\to \\mathbb{R}$ be functions defined for each $n \\in \\mathbb{N}$ given by $f_n(x) = \\dfrac{n^2 + 5\\cos x}{n^2 e^x + 9\\sin x}$. Find $$\\lim_{n \\to \\infty} \\int_0^1 \\frac{n^2 + 5\\cos x}{n^2 e^x + 9\\sin x}\\,dx,$$ if it exist.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'For (a)(i), consider the indicator of $\\{a + (b-a)/n : n \\in \\mathbb{N}\\}$; for (a)(ii), consider $f(x) = \\left(x - \\frac{a+b}{2}\\right)^2$.',
      'For (b), $L(P, f) = 0$ for every partition $P$; show $A_\\varepsilon = \\{x \\in [0, 1] : f(x) \\ge \\varepsilon/2\\}$ is finite so $U(P, f) < \\varepsilon$ for a fine partition.',
      'For (c), differentiate both sides with respect to $x$ via FTC + Chain Rule and set $x = 2$; for (d), show $f_n(x) \\to e^{-x}$ uniformly on $[0, 1]$ by bounding $|f_n(x) - e^{-x}| \\le \\frac{5e + 9}{n^2}$.'
    ],
    exp: '<strong>(a)(i) Riemann integrable with infinitely many discontinuities [10 Marks]:</strong><br>Example on $[a, b]$ ($a < b$): $$f(x) = \\begin{cases} 1 & \\text{if } x = a + \\frac{b - a}{n} \\text{ for some } n \\in \\mathbb{N}, \\\\ 0 & \\text{otherwise.} \\end{cases}$$ • <em>Infinitely many discontinuities:</em> $f$ is discontinuous at every $x_n = a + \\frac{b-a}{n}$ ($n \\in \\mathbb{N}$) and at $x = a$.<br>• <em>Riemann integrable:</em> Given $\\varepsilon > 0$, choose $N$ with $\\frac{b - a}{N} < \\frac{\\varepsilon}{2}$. On $[a, a + \\frac{b-a}{N}]$, $M_1 - m_1 = 1$, contributing $< \\frac{\\varepsilon}{2}$ to $U(P, f) - L(P, f)$. On $[a + \\frac{b-a}{N}, b]$, only finitely many ($N$) points have $f(x) = 1$, which can be enclosed in subintervals of total length $< \\frac{\\varepsilon}{2}$. Thus $U(P, f) - L(P, f) < \\varepsilon$, so $f$ is Riemann integrable (with integral $0$).<br><br><strong>(a)(ii) Riemann integrable and non-monotonic on $[a, b]$ [10 Marks]:</strong><br>Example: $f(x) = \\left(x - \\frac{a + b}{2}\\right)^2$ on $[a, b]$ ($a < b$).<br>• <em>Riemann integrable:</em> $f$ is a polynomial, hence continuous on $[a, b]$, and every continuous function on a closed bounded interval is Riemann integrable.<br>• <em>Not monotonic:</em> At $c = \\frac{a+b}{2} \\in (a, b)$, $f(a) = \\frac{(b-a)^2}{4} > 0 = f(c) < \\frac{(b-a)^2}{4} = f(b)$, so $f$ is neither increasing nor decreasing on $[a, b]$.<br><br><strong>(b) Thomae’s function is Riemann integrable on $[0, 1]$ [30 Marks]:</strong><br>1. $0 \\le f(x) \\le 1$ on $[0, 1]$. Every non-degenerate subinterval $[x_{i-1}, x_i]$ contains irrationals, so $m_i = 0$ and $L(P, f) = 0$ for every partition $P$.<br>2. Let $\\varepsilon > 0$, and let $A_\\varepsilon = \\{x \\in [0, 1] : f(x) \\ge \\frac{\\varepsilon}{2}\\}$. If $x = p/q \\in A_\\varepsilon$ in lowest terms, then $\\frac{1}{q} \\ge \\frac{\\varepsilon}{2} \\implies q \\le \\frac{2}{\\varepsilon}$. For each integer $1 \\le q \\le \\frac{2}{\\varepsilon}$, there are at most $q$ choices of $p \\in \\{1, \\dots, q\\}$, so $A_\\varepsilon$ is <strong>finite</strong>, say $|A_\\varepsilon| = N$.<br>3. Choose a partition $P$ with mesh $\\|P\\| < \\frac{\\varepsilon}{4N}$ (if $N \\ge 1$). Each point of $A_\\varepsilon$ belongs to at most $2$ subintervals, so the total length of subintervals intersecting $A_\\varepsilon$ is $< 2N \\cdot \\frac{\\varepsilon}{4N} = \\frac{\\varepsilon}{2}$.<br>4. On subintervals intersecting $A_\\varepsilon$, $M_i \\le 1$; on all remaining subintervals, $M_i \\le \\frac{\\varepsilon}{2}$ and total length $\\le 1$. Hence: $$U(P, f) - L(P, f) = U(P, f) < 1 \\cdot \\frac{\\varepsilon}{2} + \\frac{\\varepsilon}{2} \\cdot 1 = \\varepsilon.$$ By Riemann’s criterion, <strong>$f$ is Riemann integrable</strong> on $[0, 1]$ with $\\int_0^1 f(x)\\,dx = 0$.<br><br><strong>(c) Value of $f(4)$ [20 Marks]:</strong><br>Differentiating both sides with respect to $x$ using the Fundamental Theorem of Calculus and Chain Rule: $$\\cos(\\pi x) - \\pi x\\sin(\\pi x) = 2x\\sin\\sqrt{f(x^2) + \\frac{\\pi^2}{4}}.$$ Setting $x = 2$ (so $x^2 = 4$): $$\\cos(2\\pi) - 2\\pi\\sin(2\\pi) = 4\\sin\\sqrt{f(4) + \\frac{\\pi^2}{4}} \\implies 1 = 4\\sin\\sqrt{f(4) + \\frac{\\pi^2}{4}} \\implies \\sin\\sqrt{f(4) + \\frac{\\pi^2}{4}} = \\frac{1}{4}.$$ Taking the principal inverse sine value $\\sqrt{f(4) + \\frac{\\pi^2}{4}} = \\sin^{-1}\\!\\left(\\frac{1}{4}\\right)$: $$f(4) = \\left(\\sin^{-1}\\frac{1}{4}\\right)^2 - \\frac{\\pi^2}{4} \\approx -2.4036.$$ More generally, since $\\sqrt{\\cdot} \\ge 0$, all real solutions satisfy $f(4) = \\left(k\\pi + (-1)^k\\sin^{-1}\\frac{1}{4}\\right)^2 - \\frac{\\pi^2}{4}$ for $k \\in \\{0, 1, 2, \\dots\\}$ (e.g. $k = 1$ gives the smallest non-negative value $(\\pi - \\sin^{-1}\\frac{1}{4})^2 - \\frac{\\pi^2}{4} \\approx 5.8784$).<br><em>(Mathematical remark: Although this is the intended FTC differentiation calculation, strictly speaking no real function $f$ satisfies the printed identity for all small $x > 0$ because $|\\text{RHS}| \\le x^2$ whereas $x\\cos(\\pi x) \\sim x$ as $x \\to 0^+$, and the RHS is even while the LHS is odd.)</em><br><br><strong>(d) Limit of integral [30 Marks]:</strong><br>For each $x \\in [0, 1]$, dividing numerator and denominator by $n^2$: $$f_n(x) = \\frac{1 + \\frac{5\\cos x}{n^2}}{e^x + \\frac{9\\sin x}{n^2}} \\xrightarrow{n \\to \\infty} e^{-x}.$$ Check uniform convergence on $[0, 1]$: $$\\left|f_n(x) - e^{-x}\\right| = \\left|\\frac{e^x(n^2 + 5\\cos x) - (n^2 e^x + 9\\sin x)}{e^x(n^2 e^x + 9\\sin x)}\\right| = \\frac{|5e^x\\cos x - 9\\sin x|}{e^x(n^2 e^x + 9\\sin x)}.$$ On $[0, 1]$, $e^x \\ge 1$ and $\\sin x \\ge 0$, so $e^x(n^2 e^x + 9\\sin x) \\ge n^2$, while $|5e^x\\cos x - 9\\sin x| \\le 5e + 9$. Thus: $$\\sup_{x \\in [0, 1]} \\left|f_n(x) - e^{-x}\\right| \\le \\frac{5e + 9}{n^2} \\xrightarrow{n \\to \\infty} 0,$$ proving $f_n \\to e^{-x}$ <strong>uniformly</strong> on $[0, 1]$. Since each $f_n$ is continuous on $[0, 1]$, we may interchange the limit and the integral: $$\\lim_{n \\to \\infty} \\int_0^1 f_n(x)\\,dx = \\int_0^1 e^{-x}\\,dx = \\Bigl[-e^{-x}\\Bigr]_0^1 = \\mathbf{1 - e^{-1}} = \\mathbf{1 - \\frac{1}{e}}.$$'
  },
  {
    id: 'MA20-Q9',
    numberLabel: 'Q9',
    year: '2020 Batch · Jan 2022',
    unit: 'Improper Integrals & Integration Identities',
    section: 'Section C · Integration and ODE',
    layoutTag: 'Structured · Improper Integrals & Inverse Identity (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(d) on improper integrals, integral inequalities, and the inverse-function integration identity.',
    subParts: [
      {
        label: '(a)',
        marks: '20 Marks',
        text: 'Find the values of $m$ and $n$ for which the integral $\\displaystyle \\int_0^1 e^{-mx} x^n\\,dx$ converges.'
      },
      {
        label: '(b)',
        text: 'Evaluate the following integrals if they converge.'
      },
      {
        label: '(b)(i)',
        marks: '10 Marks',
        text: '$\\displaystyle \\int_0^\\infty e^{-x^{1/6}}\\,dx$'
      },
      {
        label: '(b)(ii)',
        marks: '10 Marks',
        text: '$\\displaystyle \\int_0^\\infty \\frac{x^2}{(2x + 3)^{15}}\\,dx$'
      },
      {
        label: '(b)(iii)',
        marks: '10 Marks',
        text: '$\\displaystyle \\int_0^1 \\left(\\log \\frac{1}{x}\\right)^9 dx$'
      },
      {
        label: '(c)',
        marks: '20 Marks',
        text: 'Show that $$\\frac{\\pi}{6} \\le \\int_0^{1/2} \\frac{dx}{\\sqrt{(1 - x^2)(1 - k^2 x^2)}} \\le \\frac{\\pi}{6} \\cdot \\frac{1}{\\sqrt{1 - k^2/4}},$$ where $k \\in [0, 2)$ is a constant.'
      },
      {
        label: '(d)',
        marks: '30 Marks',
        text: 'Let $g$ be a one to one differentiable function on an open interval $I$. Then $J = g(I)$ is an open interval and the inverse function $g^{-1}$ is differentiable on $J$. Show that $$\\int_a^b g(x)\\,dx + \\int_{g(a)}^{g(b)} g^{-1}(u)\\,du = bg(b) - ag(a).$$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), note the upper limit is $1$ (not $\\infty$!), so $e^{-mx}$ is bounded between positive constants on $[0, 1]$ for EVERY $m \\in \\mathbb{R}$; only the singularity at $x = 0$ restricts $n$.',
      'In (b), use $u = x^{1/6}$ in (i), $u = 2x + 3$ (or Beta function) in (ii), and $t = \\log(1/x) = -\\ln x$ in (iii) to express each in terms of $\\Gamma$ or powers.',
      'In (c), bound $1 - k^2/4 \\le 1 - k^2 x^2 \\le 1$ on $[0, 1/2]$ and use $\\int_0^{1/2} \\frac{dx}{\\sqrt{1 - x^2}} = \\frac{\\pi}{6}$; in (d), differentiate $F(t) = \\int_a^t g(x)\\,dx + \\int_{g(a)}^{g(t)} g^{-1}(u)\\,du - t g(t) + a g(a)$.'
    ],
    exp: '<strong>(a) Convergence of $\\int_0^1 e^{-mx} x^n\\,dx$ [20 Marks]:</strong><br>Because the integration interval is the finite interval $[0, 1]$, for <em>every</em> $m \\in \\mathbb{R}$, $e^{-mx}$ is continuous and strictly positive on $[0, 1]$, satisfying $c_1 \\le e^{-mx} \\le c_2$ where $c_1 = \\min(1, e^{-m}) > 0$ and $c_2 = \\max(1, e^{-m}) > 0$.<br>• If $n \\ge 0$, the integrand is continuous on $[0, 1]$, so the integral is proper and converges for all $m \\in \\mathbb{R}$.<br>• If $n < 0$, the integral is improper only at $x = 0$. Since $c_1 x^n \\le e^{-mx} x^n \\le c_2 x^n$ on $(0, 1]$, by the Comparison Test it converges iff $\\int_0^1 x^n\\,dx$ converges, which holds iff $n + 1 > 0 \\iff n > -1$.<br>Therefore, the integral converges if and only if <strong>$m \\in \\mathbb{R}$ (any real $m$) and $n > -1$</strong>.<br><br><strong>(b)(i) $\\int_0^\\infty e^{-x^{1/6}}\\,dx$ [10 Marks]:</strong><br>Substitute $u = x^{1/6} \\implies x = u^6,\\; dx = 6u^5\\,du$: $$\\int_0^\\infty e^{-x^{1/6}}\\,dx = 6\\int_0^\\infty u^5 e^{-u}\\,du = 6\\,\\Gamma(6) = 6 \\cdot 5! = \\mathbf{720}.$$<br><strong>(b)(ii) $\\int_0^\\infty \\frac{x^2}{(2x + 3)^{15}}\\,dx$ [10 Marks]:</strong><br>Substitute $u = 2x + 3 \\implies x = \\frac{u - 3}{2},\\; dx = \\frac{du}{2}$ (limits $3$ to $\\infty$): $$\\begin{aligned} \\int_0^\\infty \\frac{x^2}{(2x + 3)^{15}}\\,dx &= \\frac{1}{8}\\int_3^\\infty \\frac{u^2 - 6u + 9}{u^{15}}\\,du = \\frac{1}{8}\\left[-\\frac{u^{-12}}{12} + \\frac{6u^{-13}}{13} - \\frac{9u^{-14}}{14}\\right]_3^\\infty \\\\ &= \\frac{1}{8}\\left(\\frac{1}{12 \\cdot 3^{12}} - \\frac{2}{13 \\cdot 3^{12}} + \\frac{1}{14 \\cdot 3^{12}}\\right) = \\frac{1}{8 \\cdot 3^{12}}\\left(\\frac{13}{84} - \\frac{2}{13}\\right) \\\\ &= \\mathbf{\\frac{1}{8 \\cdot 3^{12} \\cdot 1092} = \\frac{1}{8736 \\cdot 3^{12}} = \\frac{1}{4\\,642\\,662\\,336}} \\approx 2.1539 \\times 10^{-10}. \\end{aligned}$$<br><strong>(b)(iii) $\\int_0^1 \\left(\\log \\frac{1}{x}\\right)^9 dx$ [10 Marks]:</strong><br>Using natural logarithm $\\log = \\ln$, let $t = \\ln\\frac{1}{x} = -\\ln x \\implies x = e^{-t},\\; dx = -e^{-t}\\,dt$ (as $x \\to 0^+,\\, t \\to \\infty$; at $x = 1,\\, t = 0$): $$\\int_0^1 \\left(\\log \\frac{1}{x}\\right)^9 dx = \\int_0^\\infty t^9 e^{-t}\\,dt = \\Gamma(10) = 9! = \\mathbf{362\\,880}.$$<br><strong>(c) Elliptic integral inequality [20 Marks]:</strong><br>For $x \\in [0, 1/2]$ and $k \\in [0, 2)$, we have $0 \\le x^2 \\le \\frac{1}{4}$, so $0 \\le k^2 x^2 \\le \\frac{k^2}{4} < 1$, giving: $$0 < 1 - \\frac{k^2}{4} \\le 1 - k^2 x^2 \\le 1 \\implies 1 \\le \\frac{1}{\\sqrt{1 - k^2 x^2}} \\le \\frac{1}{\\sqrt{1 - k^2/4}}.$$ Multiplying throughout by $\\frac{1}{\\sqrt{1 - x^2}} > 0$ on $[0, 1/2]$ and integrating from $0$ to $1/2$: $$\\int_0^{1/2} \\frac{dx}{\\sqrt{1 - x^2}} \\le \\int_0^{1/2} \\frac{dx}{\\sqrt{(1 - x^2)(1 - k^2 x^2)}} \\le \\frac{1}{\\sqrt{1 - k^2/4}}\\int_0^{1/2} \\frac{dx}{\\sqrt{1 - x^2}}.$$ Since $\\int_0^{1/2} \\frac{dx}{\\sqrt{1 - x^2}} = \\Bigl[\\sin^{-1} x\\Bigr]_0^{1/2} = \\frac{\\pi}{6}$, this yields: $$\\frac{\\pi}{6} \\le \\int_0^{1/2} \\frac{dx}{\\sqrt{(1 - x^2)(1 - k^2 x^2)}} \\le \\frac{\\pi}{6} \\cdot \\frac{1}{\\sqrt{1 - k^2/4}}.$$<br><strong>(d) Inverse-function integral identity [30 Marks]:</strong><br>Fix $a \\in I$ and define for $t \\in I$: $$F(t) = \\int_a^t g(x)\\,dx + \\int_{g(a)}^{g(t)} g^{-1}(u)\\,du - t g(t) + a g(a).$$ Since $g$ and $g^{-1}$ are differentiable (hence continuous) on $I$ and $J = g(I)$ respectively, by the Fundamental Theorem of Calculus, the Chain Rule, and the Product Rule: $$F\'(t) = g(t) + g^{-1}\\bigl(g(t)\\bigr)\\,g\'(t) - \\bigl(g(t) + t g\'(t)\\bigr) = g(t) + t g\'(t) - g(t) - t g\'(t) = 0 \\quad \\forall\\, t \\in I.$$ Because $I$ is an interval, $F(t)$ is constant on $I$. Since $F(a) = 0 + 0 - a g(a) + a g(a) = 0$, we have $F(b) = 0$ for all $b \\in I$, i.e., $$\\int_a^b g(x)\\,dx + \\int_{g(a)}^{g(b)} g^{-1}(u)\\,du = b g(b) - a g(a).$$ <em>(Equivalently, when $g\'$ is continuous, substituting $u = g(x)$ gives $\\int_{g(a)}^{g(b)} g^{-1}(u)\\,du = \\int_a^b x g\'(x)\\,dx$, and $\\int_a^b (g(x) + x g\'(x))\\,dx = [x g(x)]_a^b = b g(b) - a g(a)$.)</em>'
  }
];
