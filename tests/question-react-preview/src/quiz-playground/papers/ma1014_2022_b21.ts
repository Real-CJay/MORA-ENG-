import type { PlaygroundQuestion } from '../types';

export const MA1014_2022_B21_QUESTIONS: PlaygroundQuestion[] = [
  {
    id: 'MA21-Q1',
    numberLabel: 'Q1',
    year: '21 Batch · Dec 2022',
    unit: 'Vectors',
    section: 'Section A · Algebra',
    layoutTag: 'Structured · Vectors, Lines, Planes & Linear Systems (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(d) on vector triple products, skew lines, planes, and systems of linear equations.',
    subParts: [
      {
        label: '(a)',
        marks: '30 Marks',
        text: 'For any three vectors $\\underline{a}, \\underline{b}$ and $\\underline{c}$ prove the result $(\\underline{a} \\times \\underline{b}) \\times \\underline{c} = (\\underline{a} \\cdot \\underline{c})\\underline{b} - (\\underline{b} \\cdot \\underline{c})\\underline{a}$.'
      },
      {
        label: '(b)',
        marks: '20 Marks',
        text: 'Show that the lines with symmetric equations $$x = y = z \\quad \\text{and} \\quad x + 1 = \\frac{y}{2} = \\frac{z}{3}$$ are skew, and find the shortest distance between these lines.'
      },
      {
        label: '(c)',
        marks: '20 Marks',
        text: 'Find an equation of the plane consisting of all the points that are equidistant from the points $(2, 5, 5)$ and $(-6, 3, 1)$.'
      },
      {
        label: '(d)',
        text: 'Consider the following system of linear equations of the variables $x, y$ and $z$; $$\\begin{pmatrix} k & 1 & 0 \\\\ 3 & -2 & k - 3 \\\\ 10k & 3 & -2 \\end{pmatrix}\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} = \\begin{pmatrix} a \\\\ b \\\\ 15 \\end{pmatrix},$$ where $k, a$ and $b$ are constants.'
      },
      {
        label: '(d)(i)',
        marks: '15 Marks',
        text: 'Find the value of $k$ for which the system has a unique solution.'
      },
      {
        label: '(d)(ii)',
        marks: '15 Marks',
        text: 'If $k = 2$, find under what condition system will be consistent.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'For (a), write $\\underline{a} = (a_1, a_2, a_3)$, $\\underline{b} = (b_1, b_2, b_3)$, $\\underline{c} = (c_1, c_2, c_3)$ and verify the $x$-component directly (the $y$- and $z$-components follow by cyclic symmetry).',
      'For (b), write both lines in parametric form, show their direction vectors are not parallel and no $(t, s)$ satisfies all three coordinate equations, then use $d = \\frac{|(\\underline{p}_2 - \\underline{p}_1) \\cdot (\\underline{d}_1 \\times \\underline{d}_2)|}{|\\underline{d}_1 \\times \\underline{d}_2|}$.',
      'For (c), the plane passes through the midpoint with normal $\\overrightarrow{BA}$; for (d), compute $\\det(M) = 7k^2 - 17k + 6 = (k - 2)(7k - 3)$ and row-reduce at $k = 2$.'
    ],
    exp: '<strong>(a) Vector triple product identity [30 Marks]:</strong><br>Let $\\underline{a} = (a_1, a_2, a_3)$, $\\underline{b} = (b_1, b_2, b_3)$, and $\\underline{c} = (c_1, c_2, c_3)$. Then $\\underline{a} \\times \\underline{b} = (a_2 b_3 - a_3 b_2,\\; a_3 b_1 - a_1 b_3,\\; a_1 b_2 - a_2 b_1)$.<br>The first ($\\underline{i}$) component of $(\\underline{a} \\times \\underline{b}) \\times \\underline{c}$ is: $$\\begin{aligned} [(\\underline{a} \\times \\underline{b}) \\times \\underline{c}]_1 &= (a_3 b_1 - a_1 b_3)c_3 - (a_1 b_2 - a_2 b_1)c_2 \\\\ &= (a_2 c_2 + a_3 c_3)b_1 - (b_2 c_2 + b_3 c_3)a_1 \\\\ &= (a_1 c_1 + a_2 c_2 + a_3 c_3)b_1 - (b_1 c_1 + b_2 c_2 + b_3 c_3)a_1 \\\\ &= (\\underline{a} \\cdot \\underline{c})b_1 - (\\underline{b} \\cdot \\underline{c})a_1. \\end{aligned}$$ By cyclic permutation of indices $(1, 2, 3)$, the second and third components match identically. Hence <strong>$(\\underline{a} \\times \\underline{b}) \\times \\underline{c} = (\\underline{a} \\cdot \\underline{c})\\underline{b} - (\\underline{b} \\cdot \\underline{c})\\underline{a}$</strong>.<br><br><strong>(b) Skew lines and shortest distance [20 Marks]:</strong><br>Parametric forms: $L_1: \\underline{r} = (0, 0, 0) + t(1, 1, 1)$ and $L_2: \\underline{r} = (-1, 0, 0) + s(1, 2, 3)$.<br>Since $\\underline{d}_1 = (1, 1, 1)$ is not a scalar multiple of $\\underline{d}_2 = (1, 2, 3)$, the lines are not parallel.<br>Equating coordinates: $t = -1 + s$, $t = 2s$, $t = 3s$. From $2s = 3s$ we get $s = 0$ and $t = 0$, which contradicts $t = -1 + s$ ($0 \\neq -1$). Thus $L_1$ and $L_2$ do not intersect and are <strong>skew</strong>.<br>Common perpendicular: $\\underline{d}_1 \\times \\underline{d}_2 = (1, 1, 1) \\times (1, 2, 3) = (1, -2, 1)$, with $|\\underline{d}_1 \\times \\underline{d}_2| = \\sqrt{6}$. With $\\underline{p}_2 - \\underline{p}_1 = (-1, 0, 0)$: $$d = \\frac{|(-1, 0, 0) \\cdot (1, -2, 1)|}{\\sqrt{6}} = \\mathbf{\\frac{1}{\\sqrt{6}} = \\frac{\\sqrt{6}}{6}}.$$<br><strong>(c) Equidistant plane [20 Marks]:</strong><br>Let $P = (2, 5, 5)$ and $Q = (-6, 3, 1)$. The plane is the perpendicular bisector of $PQ$, passing through the midpoint $M = \\left(\\frac{2-6}{2}, \\frac{5+3}{2}, \\frac{5+1}{2}\\right) = (-2, 4, 3)$ with normal $\\underline{n} = \\overrightarrow{QP} = (8, 2, 4) \\parallel (4, 1, 2)$.<br>Plane equation: $4(x + 2) + 1(y - 4) + 2(z - 3) = 0$, i.e. <strong>$4x + y + 2z = 2$</strong>.<br><br><strong>(d)(i) Unique solution [15 Marks]:</strong><br>The system has a unique solution iff $\\det(M) \\neq 0$: $$\\det(M) = k\\bigl((-2)(-2) - 3(k - 3)\\bigr) - 1\\bigl(3(-2) - 10k(k - 3)\\bigr) = 7k^2 - 17k + 6 = (k - 2)(7k - 3).$$ Hence the system has a unique solution for all <strong>$k \\in \\mathbb{R} \\setminus \\left\\{2,\\, \\dfrac{3}{7}\\right\\}$</strong>.<br><br><strong>(d)(ii) Consistency when $k = 2$ [15 Marks]:</strong><br>Substituting $k = 2$ gives the augmented matrix: $$\\left(\\begin{array}{ccc|c} 2 & 1 & 0 & a \\\\ 3 & -2 & -1 & b \\\\ 20 & 3 & -2 & 15 \\end{array}\\right) \\xrightarrow{R_3 \\leftarrow R_3 - 2R_2} \\left(\\begin{array}{ccc|c} 2 & 1 & 0 & a \\\\ 3 & -2 & -1 & b \\\\ 14 & 7 & 0 & 15 - 2b \\end{array}\\right) \\xrightarrow{R_3 \\leftarrow R_3 - 7R_1} \\left(\\begin{array}{ccc|c} 2 & 1 & 0 & a \\\\ 3 & -2 & -1 & b \\\\ 0 & 0 & 0 & 15 - 2b - 7a \\end{array}\\right).$$ Therefore the system is consistent iff $15 - 2b - 7a = 0$, i.e. <strong>$7a + 2b = 15$</strong>.'
  },
  {
    id: 'MA21-Q2',
    numberLabel: 'Q2',
    year: '21 Batch · Dec 2022',
    unit: 'Matrices',
    section: 'Section A · Algebra',
    layoutTag: 'Structured · Matrices, Determinants, Rank & Cayley–Hamilton (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(d) on matrix powers, determinants, matrix rank, and the Cayley–Hamilton theorem.',
    subParts: [
      {
        label: '(a)',
        marks: '40 Marks',
        text: 'A $2 \\times 2$ matrix $T$ is defined as $T = \\begin{pmatrix} -a & b - a \\\\ a + b & a \\end{pmatrix}$, where $a$ and $b$ are real constants. If $n$ is an odd integer, prove that $T^n = b^{n-1} T$.'
      },
      {
        label: '(b)(i)',
        marks: '15 Marks',
        text: 'A $3 \\times 3$ determinant $X$ is given as $$X = \\begin{vmatrix} n(n+1) & n+1 & -1 \\\\ 0 & 1 & n \\\\ 1 & -n-1 & 1 \\end{vmatrix}.$$ Show that $X$ can be simplified to $X = (an^2 + bn + c)^2$, where $a, b$ and $c$ are constants.'
      },
      {
        label: '(b)(ii)',
        marks: '15 Marks',
        text: 'Show further that $X = [n(n+1)]^2 + n^2 + (n+1)^2$.'
      },
      {
        label: '(c)',
        marks: '15 Marks',
        text: 'Obtain the rank of the matrix given below by showing all your work. $$A = \\begin{pmatrix} 0 & 2 & 3 & 4 \\\\ 2 & 3 & 5 & 4 \\\\ 4 & 8 & 13 & 12 \\end{pmatrix}.$$'
      },
      {
        label: '(d)',
        marks: '15 Marks',
        text: 'Verify Cayley–Hamilton theorem for the matrix $A = \\begin{pmatrix} 2 & 5 \\\\ 4 & 1 \\end{pmatrix}$. Hence find the inverse matrix of $A$.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), compute $T^2$ directly — it simplifies to $b^2 I$. Then write an odd integer as $n = 2k + 1$ (for $n < 0$, assume $b \\neq 0$ so $T^{-1} = b^{-2} T$).',
      'In (b), expand $X$ along the first column to obtain $(n^2 + n + 1)^2$, then expand both $(n^2 + n + 1)^2$ and $[n(n+1)]^2 + n^2 + (n+1)^2$.',
      'In (c), notice $R_3 = 2R_2 + R_1$; in (d), find $\\det(A - \\lambda I) = \\lambda^2 - 3\\lambda - 18$ and multiply $A^2 - 3A - 18I = 0$ by $A^{-1}$.'
    ],
    exp: '<strong>(a) Prove $T^n = b^{n-1}T$ for odd $n$ [40 Marks]:</strong><br>First compute $T^2$: $$T^2 = \\begin{pmatrix} -a & b - a \\\\ a + b & a \\end{pmatrix}\\begin{pmatrix} -a & b - a \\\\ a + b & a \\end{pmatrix} = \\begin{pmatrix} a^2 + (b^2 - a^2) & -a(b - a) + a(b - a) \\\\ -a(a + b) + a(a + b) & (b^2 - a^2) + a^2 \\end{pmatrix} = \\begin{pmatrix} b^2 & 0 \\\\ 0 & b^2 \\end{pmatrix} = b^2 I.$$ For any odd positive integer $n = 2m + 1$ ($m \\ge 0$): $$T^n = T^{2m+1} = (T^2)^m T = (b^2 I)^m T = b^{2m} T = \\mathbf{b^{n-1} T}.$$ (If $n = 2m + 1 < 0$ and $b \\neq 0$, then $T^{-2} = b^{-2}I$, so $T^{2m+1} = (T^2)^m T = b^{2m}T = b^{n-1}T$ holds for all odd integers $n$.)<br><br><strong>(b)(i) Simplify determinant $X$ [15 Marks]:</strong><br>Expanding along the first column: $$\\begin{aligned} X &= n(n+1)\\begin{vmatrix} 1 & n \\\\ -n-1 & 1 \\end{vmatrix} - 0 + 1\\begin{vmatrix} n+1 & -1 \\\\ 1 & n \\end{vmatrix} \\\\ &= n(n+1)\\bigl(1 + n(n+1)\\bigr) + \\bigl(n(n+1) + 1\\bigr) \\\\ &= \\bigl(n(n+1) + 1\\bigr)^2 = \\mathbf{(n^2 + n + 1)^2}, \\end{aligned}$$ so $a = 1$, $b = 1$, $c = 1$.<br><br><strong>(b)(ii) Equivalent sum of squares [15 Marks]:</strong><br>Expanding $(n^2 + n + 1)^2$ with $u = n(n+1)$: $$X = (u + 1)^2 = u^2 + 2u + 1 = [n(n+1)]^2 + (2n^2 + 2n + 1) = \\mathbf{[n(n+1)]^2 + n^2 + (n+1)^2}.$$<br><strong>(c) Rank of $A$ [15 Marks]:</strong><br>Perform elementary row operations: $$\\begin{pmatrix} 0 & 2 & 3 & 4 \\\\ 2 & 3 & 5 & 4 \\\\ 4 & 8 & 13 & 12 \\end{pmatrix} \\xrightarrow{R_1 \\leftrightarrow R_2} \\begin{pmatrix} 2 & 3 & 5 & 4 \\\\ 0 & 2 & 3 & 4 \\\\ 4 & 8 & 13 & 12 \\end{pmatrix} \\xrightarrow{R_3 \\leftarrow R_3 - 2R_1} \\begin{pmatrix} 2 & 3 & 5 & 4 \\\\ 0 & 2 & 3 & 4 \\\\ 0 & 2 & 3 & 4 \\end{pmatrix} \\xrightarrow{R_3 \\leftarrow R_3 - R_2} \\begin{pmatrix} 2 & 3 & 5 & 4 \\\\ 0 & 2 & 3 & 4 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}.$$ There are 2 non-zero rows in row-echelon form, so <strong>$\\operatorname{rank}(A) = 2$</strong>.<br><br><strong>(d) Cayley–Hamilton theorem and $A^{-1}$ [15 Marks]:</strong><br>Characteristic polynomial: $p(\\lambda) = \\det(A - \\lambda I) = (2 - \\lambda)(1 - \\lambda) - 20 = \\lambda^2 - 3\\lambda - 18$.<br>Verification: $$A^2 = \\begin{pmatrix} 2 & 5 \\\\ 4 & 1 \\end{pmatrix}\\begin{pmatrix} 2 & 5 \\\\ 4 & 1 \\end{pmatrix} = \\begin{pmatrix} 24 & 15 \\\\ 12 & 21 \\end{pmatrix}, \\quad A^2 - 3A - 18I = \\begin{pmatrix} 24 - 6 - 18 & 15 - 15 - 0 \\\\ 12 - 12 - 0 & 21 - 3 - 18 \\end{pmatrix} = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix}.$$ Since $\\det(A) = -18 \\neq 0$, multiplying $A^2 - 3A - 18I = 0$ by $A^{-1}$ gives $A - 3I - 18A^{-1} = 0$, hence: $$A^{-1} = \\frac{1}{18}(A - 3I) = \\mathbf{\\frac{1}{18}\\begin{pmatrix} -1 & 5 \\\\ 4 & -2 \\end{pmatrix}}.$$'
  },
  {
    id: 'MA21-Q3',
    numberLabel: 'Q3',
    year: '21 Batch · Dec 2022',
    unit: 'Complex Numbers',
    section: 'Section A · Algebra',
    layoutTag: 'Structured · Vector Norms & Complex Differentiability (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(e) on the image of the $\\ell_1$-unit sphere under a linear map, complex limits, and complex differentiability.',
    subParts: [
      {
        label: '(a)',
        marks: '20 Marks',
        text: 'What is the image of the boundary of the unit ball in vector norm $\\|x\\|_1$ under the action of $A = \\begin{pmatrix} 2 & 3 \\\\ 4 & 5 \\end{pmatrix}$.'
      },
      {
        label: '(b)',
        marks: '20 Marks',
        text: 'Show that $\\lim_{z \\to 1} \\dfrac{zi}{1 + i} = \\dfrac{i}{(1 + i)}$ using epsilon–delta definition.'
      },
      {
        label: '(c)',
        marks: '20 Marks',
        text: 'Show that $\\lim_{z \\to 3 - 4i} \\dfrac{z + \\bar{z} - 6}{|z|^2 - 25}$ does not exist.'
      },
      {
        label: '(d)',
        marks: '20 Marks',
        text: 'Find for what values of $z$, $f(z) = \\dfrac{z + \\bar{z}}{z}$, where $z \\neq 0$ is not differentiable.'
      },
      {
        label: '(e)',
        marks: '20 Marks',
        text: 'Show that $f(z) = y - 2xy + i(-x + x^2 - y^2)$ is differentiable for all $z$.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), the boundary of the $\\ell_1$-unit ball is the diamond with vertices $(\\pm 1, 0)$ and $(0, \\pm 1)$; a linear map sends line segments to line segments, forming a parallelogram.',
      'In (b), simplify $\\left|\\frac{zi}{1+i} - \\frac{i}{1+i}\\right| = \\frac{|z - 1|}{\\sqrt{2}}$ and choose $\\delta = \\sqrt{2}\\varepsilon$. In (c), approach $3 - 4i$ horizontally ($y = -4$) and vertically ($x = 3$).',
      'In (d), write $f(z) = 1 + \\bar{z}/z$ or use Cauchy–Riemann equations; in (e), verify $u_x = v_y$ and $u_y = -v_x$ with continuous partial derivatives everywhere.'
    ],
    exp: '<strong>(a) Image of the $\\ell_1$-unit sphere under $A$ [20 Marks]:</strong><br>The boundary of the unit ball in $\\|\\cdot\\|_1$ is $S = \\{(x_1, x_2) \\in \\mathbb{R}^2 : |x_1| + |x_2| = 1\\}$, which is the closed polygon (diamond) with vertices $e_1 = (1, 0)^T$, $e_2 = (0, 1)^T$, $-e_1 = (-1, 0)^T$, and $-e_2 = (0, -1)^T$.<br>Since $A$ is linear and invertible ($\\det A = -2 \\neq 0$), it maps line segments to line segments. The images of the four vertices are: $$Ae_1 = \\begin{pmatrix} 2 \\\\ 4 \\end{pmatrix}, \\quad Ae_2 = \\begin{pmatrix} 3 \\\\ 5 \\end{pmatrix}, \\quad A(-e_1) = \\begin{pmatrix} -2 \\\\ -4 \\end{pmatrix}, \\quad A(-e_2) = \\begin{pmatrix} -3 \\\\ -5 \\end{pmatrix}.$$ Hence the image is the <strong>boundary of the parallelogram with vertices $(2, 4)$, $(3, 5)$, $(-2, -4)$, and $(-3, -5)$</strong> (with sides joining $(2, 4) \\to (3, 5) \\to (-2, -4) \\to (-3, -5) \\to (2, 4)$).<br><br><strong>(b) $\\varepsilon$–$\\delta$ proof of the limit [20 Marks]:</strong><br>Let $\\varepsilon > 0$ be given. We need $\\delta > 0$ such that $0 < |z - 1| < \\delta \\implies \\left|\\frac{zi}{1+i} - \\frac{i}{1+i}\\right| < \\varepsilon$.<br>Compute: $$\\left|\\frac{zi}{1 + i} - \\frac{i}{1 + i}\\right| = \\left|\\frac{i(z - 1)}{1 + i}\\right| = \\frac{|i|\\,|z - 1|}{|1 + i|} = \\frac{|z - 1|}{\\sqrt{2}}.$$ Choosing <strong>$\\delta = \\sqrt{2}\\varepsilon$</strong>, whenever $0 < |z - 1| < \\delta$ we have $\\frac{|z - 1|}{\\sqrt{2}} < \\frac{\\sqrt{2}\\varepsilon}{\\sqrt{2}} = \\varepsilon$. Thus the limit holds.<br><br><strong>(c) Non-existence of the complex limit [20 Marks]:</strong><br>Write $z = x + iy$, so $z + \\bar{z} - 6 = 2x - 6 = 2(x - 3)$ and $|z|^2 - 25 = x^2 + y^2 - 25$.<br>• <strong>Path 1</strong> (vertical line $x = 3$, $y \\to -4$): numerator is $2(3 - 3) = 0$ while denominator is $y^2 - 16 \\neq 0$, so the limit along Path 1 is <strong>$0$</strong>.<br>• <strong>Path 2</strong> (horizontal line $y = -4$, $x \\to 3$): $$\\lim_{x \\to 3} \\frac{2(x - 3)}{x^2 + 16 - 25} = \\lim_{x \\to 3} \\frac{2(x - 3)}{(x - 3)(x + 3)} = \\lim_{x \\to 3} \\frac{2}{x + 3} = \\mathbf{\\frac{1}{3}}.$$ Since $0 \\neq \\frac{1}{3}$, the limit <strong>does not exist</strong>.<br><br><strong>(d) Non-differentiability of $f(z) = \\frac{z + \\bar{z}}{z}$ ($z \\neq 0$) [20 Marks]:</strong><br>For $z \\neq 0$, $f(z) = 1 + \\frac{\\bar{z}}{z}$. Checking the Cauchy–Riemann / Wirtinger condition: $$\\frac{\\partial f}{\\partial \\bar{z}} = \\frac{1}{z} \\neq 0 \\quad \\text{for all } z \\neq 0.$$ Equivalently, with $f(z) = \\frac{2x}{x + iy} = \\frac{2x^2}{x^2 + y^2} - i\\frac{2xy}{x^2 + y^2}$, $u_x - v_y = \\frac{2x^2}{x^2 + y^2}$ and $u_y + v_x = \\frac{-2xy}{x^2 + y^2}$ vanish simultaneously only at $x = 0$, where $u_y = 0$ and $v_x = -\\frac{2}{y} \\neq 0$ (so $u_y + v_x \\neq 0$ everywhere for $z \\neq 0$).<br>Therefore $f(z)$ is <strong>not differentiable for any $z \\neq 0$</strong> (i.e. nowhere differentiable on its domain $\\mathbb{C} \\setminus \\{0\\}$).<br><br><strong>(e) Differentiability of $f(z) = y - 2xy + i(-x + x^2 - y^2)$ [20 Marks]:</strong><br>Here $u(x, y) = y - 2xy$ and $v(x, y) = -x + x^2 - y^2$. Their first partial derivatives are: $$u_x = -2y, \\quad u_y = 1 - 2x, \\quad v_x = -1 + 2x, \\quad v_y = -2y.$$ For all $(x, y) \\in \\mathbb{R}^2$: $u_x = v_y = -2y$ and $u_y = -v_x = 1 - 2x$. Since $u_x, u_y, v_x, v_y$ are polynomials (hence continuous everywhere on $\\mathbb{R}^2$) and satisfy the Cauchy–Riemann equations everywhere, <strong>$f(z)$ is differentiable (entire) for all $z \\in \\mathbb{C}$</strong> (indeed $f(z) = i(z^2 - z)$).'
  },
  {
    id: 'MA21-Q4',
    numberLabel: 'Q4',
    year: '21 Batch · Dec 2022',
    unit: 'Real Analysis',
    section: 'Section B · Real Analysis',
    layoutTag: 'Structured · Suprema, Non-Existence of Limits & Squeeze Theorem (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(c) on suprema and infima under negative affine transformations, Dirichlet-type limits, and the Squeeze Theorem for sequences.',
    subParts: [
      {
        label: '(a)',
        marks: '40 Marks',
        text: 'Let $A$ be a bounded subset of $\\mathbb{R}$. Suppose $\\lambda, \\mu \\in \\mathbb{R}$ with $\\lambda < 0$. Define $$B = \\{\\lambda x + \\mu \\mid x \\in A\\}.$$ Assume that $B$ is also a bounded subset of $\\mathbb{R}$. Find the formulas for $\\sup B$ and $\\inf B$ in terms of $\\sup A$ and $\\inf A$. Prove your formulas.'
      },
      {
        label: '(b)',
        marks: '30 Marks',
        text: 'Define $$f(x) = \\begin{cases} x, & x \\in \\mathbb{Q} \\\\ -x, & x \\notin \\mathbb{Q} \\end{cases}.$$ Let $a \\in \\mathbb{R}$ with $a \\neq 0$. Prove that $\\lim_{x \\to a} f(x)$ doesn\'t exist.'
      },
      {
        label: '(c)',
        marks: '30 Marks',
        text: 'Let $\\{a_n\\}, \\{b_n\\}$ and $\\{c_n\\}$ be sequences with the property $$b_n \\le a_n \\le c_n, \\quad \\forall n > n_1 \\text{ for some } n_1 \\in \\mathbb{Z}_+.$$ If $\\lim_{n \\to \\infty} b_n = L = \\lim_{n \\to \\infty} c_n$, prove that $\\lim_{n \\to \\infty} a_n = L$.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), multiplying by $\\lambda < 0$ reverses inequalities, so $\\sup B = \\lambda \\inf A + \\mu$ and $\\inf B = \\lambda \\sup A + \\mu$. Prove each by checking upper/lower bound and least/greatest property.',
      'In (b), use the sequential criterion for limits: by density of $\\mathbb{Q}$ and $\\mathbb{R} \\setminus \\mathbb{Q}$, pick sequences $q_n \\in \\mathbb{Q}$ and $r_n \\notin \\mathbb{Q}$ both converging to $a$, and compare $\\lim f(q_n) = a$ with $\\lim f(r_n) = -a$.',
      'In (c), given $\\varepsilon > 0$, find $N_b, N_c$ from the definitions of $\\lim b_n = L$ and $\\lim c_n = L$, and set $N = \\max(n_1, N_b, N_c)$.'
    ],
    exp: '<strong>(a) Formulas for $\\sup B$ and $\\inf B$ ($\lambda < 0$) [40 Marks]:</strong><br>Assuming $A \\neq \\emptyset$, let $\\alpha = \\inf A$ and $\\beta = \\sup A$. The formulas are: $$\\mathbf{\\sup B = \\lambda \\inf A + \\mu}, \\qquad \\mathbf{\\inf B = \\lambda \\sup A + \\mu}.$$ <em>Proof for $\\sup B$:</em><br>1. <em>Upper bound:</em> For every $x \\in A$, $x \\ge \\alpha$. Since $\\lambda < 0$, $\\lambda x \\le \\lambda \\alpha$, so $\\lambda x + \\mu \\le \\lambda \\alpha + \\mu$. Thus $\\lambda \\alpha + \\mu$ is an upper bound of $B$, giving $\\sup B \\le \\lambda \\alpha + \\mu$.<br>2. <em>Least upper bound:</em> Let $u$ be any upper bound of $B$. Then for all $x \\in A$, $\\lambda x + \\mu \\le u \\implies \\lambda x \\le u - \\mu \\implies x \\ge \\frac{u - \\mu}{\\lambda}$ (reversing the inequality since $\\lambda < 0$). Hence $\\frac{u - \\mu}{\\lambda}$ is a lower bound of $A$, so $\\frac{u - \\mu}{\\lambda} \\le \\alpha \\implies u - \\mu \\ge \\lambda \\alpha \\implies u \\ge \\lambda \\alpha + \\mu$. Therefore $\\sup B = \\lambda \\alpha + \\mu = \\lambda \\inf A + \\mu$.<br><br><em>Proof for $\\inf B$:</em><br>1. <em>Lower bound:</em> For every $x \\in A$, $x \\le \\beta \\implies \\lambda x + \\mu \\ge \\lambda \\beta + \\mu$, so $\\lambda \\beta + \\mu$ is a lower bound of $B$.<br>2. <em>Greatest lower bound:</em> If $\\ell$ is any lower bound of $B$, then $\\lambda x + \\mu \\ge \\ell \\implies x \\le \\frac{\\ell - \\mu}{\\lambda}$ for all $x \\in A$, so $\\beta \\le \\frac{\\ell - \\mu}{\\lambda} \\implies \\ell \\le \\lambda \\beta + \\mu$. Therefore $\\inf B = \\lambda \\beta + \\mu = \\lambda \\sup A + \\mu$.<br><br><strong>(b) Non-existence of $\\lim_{x \\to a} f(x)$ for $a \\neq 0$ [30 Marks]:</strong><br>By the density of $\\mathbb{Q}$ and $\\mathbb{R} \\setminus \\mathbb{Q}$ in $\\mathbb{R}$, for each $n \\in \\mathbb{Z}_+$ there exist $q_n \\in \\mathbb{Q} \\cap (a, a + \\frac{1}{n})$ and $r_n \\in (\\mathbb{R} \\setminus \\mathbb{Q}) \\cap (a, a + \\frac{1}{n})$. Then $q_n \\to a$ and $r_n \\to a$ with $q_n \\neq a$ and $r_n \\neq a$.<br>However, $$\\lim_{n \\to \\infty} f(q_n) = \\lim_{n \\to \\infty} q_n = a, \\qquad \\lim_{n \\to \\infty} f(r_n) = \\lim_{n \\to \\infty} (-r_n) = -a.$$ Since $a \\neq 0$, we have $a \\neq -a$. By the sequential criterion for limits, <strong>$\\lim_{x \\to a} f(x)$ does not exist</strong>.<br><br><strong>(c) Squeeze Theorem for sequences [30 Marks]:</strong><br><em>(Note: the printed paper writes $x \\to \\infty$ in place of $n \\to \\infty$.)</em><br>Let $\\varepsilon > 0$ be given. Since $\\lim_{n \\to \\infty} b_n = L$ and $\\lim_{n \\to \\infty} c_n = L$, there exist $N_1, N_2 \\in \\mathbb{Z}_+$ such that: $$\\forall n > N_1, \\; |b_n - L| < \\varepsilon \\implies L - \\varepsilon < b_n; \\qquad \\forall n > N_2, \\; |c_n - L| < \\varepsilon \\implies c_n < L + \\varepsilon.$$ Set $N = \\max(n_1, N_1, N_2)$. Then for all $n > N$: $$L - \\varepsilon < b_n \\le a_n \\le c_n < L + \\varepsilon \\implies |a_n - L| < \\varepsilon.$$ Hence <strong>$\\lim_{n \\to \\infty} a_n = L$</strong>.'
  },
  {
    id: 'MA21-Q5',
    numberLabel: 'Q5',
    year: '21 Batch · Dec 2022',
    unit: 'Real Analysis',
    section: 'Section B · Real Analysis',
    layoutTag: 'Structured · Extreme Value Theorem, Differentiability & L\'Hôpital (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(c) on the Extreme Value Theorem, piecewise differentiability, and asymptotic limits of differentiable functions.',
    subParts: [
      {
        label: '(a)',
        marks: '35 Marks',
        text: 'Let $f$ be a function which is continuous on a closed interval $[a, b]$. Define $$M = \\sup\\{f(x) \\mid x \\in [a, b]\\}.$$ Prove that $\\exists x_1 \\in [a, b]$ such that $f(x_1) = M$.'
      },
      {
        label: '(b)',
        marks: '30 Marks',
        text: 'Let $$f(x) = \\begin{cases} 4x^2 - 1, & x \\le 1 \\\\ x^2 + x + 1, & x > 1 \\end{cases}.$$ Prove or disprove whether $f$ is differentiable at $x = 1$.'
      },
      {
        label: '(c)',
        marks: '35 Marks',
        text: 'Let $f : (0, \\infty) \\to \\mathbb{R}$ be a function with the following properties: (i) $f$ is differentiable on $(0, \\infty)$; (ii) $\\exists M > 0$ such that $f(x) \\ge M$, $\\forall x \\in (0, \\infty)$; (iii) $\\lim_{x \\to \\infty} (f(x) + f\'(x)) = L$, with $L \\in \\mathbb{R}$. Prove that $\\lim_{x \\to \\infty} f(x) = L$ and $\\lim_{x \\to \\infty} f\'(x) = 0$.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), either use Bolzano–Weierstrass on a sequence $t_n \\in [a, b]$ with $M - \\frac{1}{n} < f(t_n) \\le M$, or argue by contradiction with $g(x) = \\frac{1}{M - f(x)}$ being continuous (hence bounded) on $[a, b]$.',
      'In (b), check continuity at $x = 1$ first ($f(1) = 3$ and $\\lim_{x \\to 1^+} f(x) = 3$), then compare the left-hand derivative $f\'_-(1) = 8$ and right-hand derivative $f\'_+(1) = 3$.',
      'In (c), write $f(x) = \\frac{e^x f(x)}{e^x}$ and apply L\'Hôpital\'s rule (since $e^x \\to \\infty$ and $e^x f(x) \\ge M e^x \\to \\infty$).'
    ],
    exp: '<strong>(a) Attainment of the supremum on $[a, b]$ [35 Marks]:</strong><br>Since $f$ is continuous on the compact interval $[a, b]$, $f$ is bounded on $[a, b]$, so $M = \\sup\\{f(x) \\mid x \\in [a, b]\\} \\in \\mathbb{R}$ exists.<br>By definition of supremum, for each $n \\in \\mathbb{Z}_+$ there exists $t_n \\in [a, b]$ such that $M - \\frac{1}{n} < f(t_n) \\le M$.<br>Since $\\{t_n\\}$ is bounded ($a \\le t_n \\le b$), by the Bolzano–Weierstrass theorem there exists a convergent subsequence $\\{t_{n_k}\\}$ with $\\lim_{k \\to \\infty} t_{n_k} = x_1$. Because $[a, b]$ is closed, $x_1 \\in [a, b]$.<br>By continuity of $f$ at $x_1$ and the Squeeze Theorem: $$f(x_1) = \\lim_{k \\to \\infty} f(t_{n_k}) = M.$$ Thus <strong>$\\exists x_1 \\in [a, b]$ such that $f(x_1) = M$</strong>.<br><br><strong>(b) Differentiability at $x = 1$ [30 Marks]:</strong><br>First check continuity: $f(1) = 4(1)^2 - 1 = 3$, $\\lim_{x \\to 1^-} f(x) = 3$, and $\\lim_{x \\to 1^+} f(x) = 1 + 1 + 1 = 3$, so $f$ is continuous at $x = 1$.<br>Now compute the one-sided derivatives at $x = 1$: $$f\'_-(1) = \\lim_{h \\to 0^-} \\frac{4(1+h)^2 - 1 - 3}{h} = \\lim_{h \\to 0^-} (8 + 4h) = 8,$$ $$f\'_+(1) = \\lim_{h \\to 0^+} \\frac{(1+h)^2 + (1+h) + 1 - 3}{h} = \\lim_{h \\to 0^+} (3 + h) = 3.$$ Since $f\'_-(1) = 8 \\neq 3 = f\'_+(1)$, <strong>$f$ is not differentiable at $x = 1$</strong>.<br><br><strong>(c) Asymptotic limits of $f(x)$ and $f\'(x)$ [35 Marks]:</strong><br>Rewrite $f(x) = \\frac{e^x f(x)}{e^x}$ for $x > 0$. Both numerator $N(x) = e^x f(x)$ and denominator $D(x) = e^x$ are differentiable on $(0, \\infty)$, with $D\'(x) = e^x \\neq 0$ and $\\lim_{x \\to \\infty} D(x) = \\infty$. (Also $N(x) \\ge M e^x \\to \\infty$ as $x \\to \\infty$.)<br>Compute the limit of the ratio of derivatives: $$\\lim_{x \\to \\infty} \\frac{N\'(x)}{D\'(x)} = \\lim_{x \\to \\infty} \\frac{e^x(f(x) + f\'(x))}{e^x} = \\lim_{x \\to \\infty} \\bigl(f(x) + f\'(x)\\bigr) = L.$$ By L\'Hôpital\'s rule, $$\\mathbf{\\lim_{x \\to \\infty} f(x) = \\lim_{x \\to \\infty} \\frac{e^x f(x)}{e^x} = L}.$$ Finally, by the algebra of limits: $$\\mathbf{\\lim_{x \\to \\infty} f\'(x) = \\lim_{x \\to \\infty} \\bigl[(f(x) + f\'(x)) - f(x)\\bigr] = L - L = 0}.$$'
  },
  {
    id: 'MA21-Q6',
    numberLabel: 'Q6',
    year: '21 Batch · Dec 2022',
    unit: 'Real Analysis',
    section: 'Section B · Real Analysis',
    layoutTag: 'Structured · Series, Uniform Convergence & Power Series (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(c) on convergent series with decreasing positive terms, uniform convergence of function sequences, and radii of convergence.',
    subParts: [
      {
        label: '(a)',
        marks: '40 Marks',
        text: 'Let $\\{a_n\\}$ be a decreasing sequence of positive terms such that the series $\\sum_{n=1}^{\\infty} a_n$ converges. Prove that $\\lim_{n \\to \\infty} (n a_n) = 0$.<br><em>Hint:</em> Let $S_n = \\sum_{i=1}^n a_i$. Under the above mentioned conditions, $\\exists L \\in \\mathbb{R}$ such that $\\lim_{n \\to \\infty} S_n = L$. We can also say that $\\lim_{n \\to \\infty} S_{2n} = L$.'
      },
      {
        label: '(b)',
        marks: '30 Marks',
        text: 'Let $a$ be a positive constant. Define a sequence of functions on $(0, \\infty)$ as $$f_n(x) = \\frac{anx}{1 + nx}, \\quad \\forall n \\in \\mathbb{Z}_+.$$ Find a function $f$ defined on $(0, \\infty)$ such that $\\{f_n\\}$ converges on $(0, \\infty)$ to $f$. Does it converge uniformly?'
      },
      {
        label: '(c)',
        text: 'For each of the following power series, find the radius of convergence. There is no need to find the interval of convergence.'
      },
      {
        label: '(c)(i)',
        marks: '15 Marks',
        text: '$\\displaystyle \\sum_{n=1}^{\\infty} \\frac{n^n}{n!} x^n$'
      },
      {
        label: '(c)(ii)',
        marks: '15 Marks',
        text: '$\\displaystyle \\sum_{n=1}^{\\infty} \\frac{(n!)^2}{(2n)!} x^n$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), bound $S_{2n} - S_n = a_{n+1} + \\cdots + a_{2n} \\ge n a_{2n} > 0$ to get $2n a_{2n} \\to 0$, and use $0 < (2n+1)a_{2n+1} \\le (2n+1)a_{2n}$ for odd indices.',
      'In (b), for each $x > 0$, $f_n(x) = \\frac{a}{1/(nx) + 1} \\to a$. Then evaluate $|f_n(1/n) - a| = a/2$ to test uniform convergence.',
      'In (c), apply the Ratio Test: $R = \\lim_{n \\to \\infty} \\left|\\frac{c_n}{c_{n+1}}\\right|$. Recall $\\lim_{n \\to \\infty}(1 + 1/n)^n = e$.'
    ],
    exp: '<strong>(a) Prove $\\lim_{n \\to \\infty} (n a_n) = 0$ [40 Marks]:</strong><br>Let $S_n = \\sum_{i=1}^n a_i \\to L$. Since $\\{a_n\\}$ is positive and decreasing, for every $n \\ge 1$: $$0 < n a_{2n} \\le a_{n+1} + a_{n+2} + \\cdots + a_{2n} = S_{2n} - S_n.$$ Since $\\lim_{n \\to \\infty}(S_{2n} - S_n) = L - L = 0$, by the Squeeze Theorem $\\lim_{n \\to \\infty} (n a_{2n}) = 0$, and hence $\\lim_{n \\to \\infty} (2n a_{2n}) = 0$.<br>For odd indices, $a_{2n+1} \\le a_{2n}$ implies: $$0 < (2n + 1)a_{2n+1} \\le (2n + 1)a_{2n} = 2n a_{2n} + a_{2n} \\to 0 + 0 = 0.$$ Since both even and odd subsequences of $\\{n a_n\\}$ converge to $0$, <strong>$\\lim_{n \\to \\infty} (n a_n) = 0$</strong>.<br><br><strong>(b) Pointwise limit and uniform convergence [30 Marks]:</strong><br>For every fixed $x \\in (0, \\infty)$: $$f(x) = \\lim_{n \\to \\infty} \\frac{anx}{1 + nx} = \\lim_{n \\to \\infty} \\frac{a}{\\frac{1}{nx} + 1} = \\mathbf{a}.$$ So $f_n \\to f$ pointwise on $(0, \\infty)$, where <strong>$f(x) = a$</strong>.<br>To test uniform convergence, compute the supremum error: $$\\sup_{x \\in (0, \\infty)} |f_n(x) - f(x)| = \\sup_{x > 0} \\left|\\frac{anx}{1 + nx} - a\\right| = \\sup_{x > 0} \\frac{a}{1 + nx} = a \\not\\to 0$$ (for instance, at $x_n = \\frac{1}{n} \\in (0, \\infty)$, $|f_n(x_n) - a| = \\frac{a}{2} > 0$ for all $n$). Hence $\\{f_n\\}$ <strong>does not converge uniformly</strong> on $(0, \\infty)$.<br><br><strong>(c)(i) Radius of convergence of $\\sum_{n=1}^\\infty \\frac{n^n}{n!} x^n$ [15 Marks]:</strong><br>With $c_n = \\frac{n^n}{n!}$: $$\\frac{c_{n+1}}{c_n} = \\frac{(n+1)^{n+1}}{(n+1)!} \\cdot \\frac{n!}{n^n} = \\left(\\frac{n+1}{n}\\right)^n = \\left(1 + \\frac{1}{n}\\right)^n \\to e.$$ Therefore <strong>$R = \\dfrac{1}{e}$</strong>.<br><br><strong>(c)(ii) Radius of convergence of $\\sum_{n=1}^\\infty \\frac{(n!)^2}{(2n)!} x^n$ [15 Marks]:</strong><br>With $c_n = \\frac{(n!)^2}{(2n)!}$: $$\\frac{c_{n+1}}{c_n} = \\frac{((n+1)!)^2}{(2n+2)!} \\cdot \\frac{(2n)!}{(n!)^2} = \\frac{(n+1)^2}{(2n+2)(2n+1)} = \\frac{n+1}{2(2n+1)} \\to \\frac{1}{4}.$$ Therefore <strong>$R = 4$</strong>.'
  },
  {
    id: 'MA21-Q7',
    numberLabel: 'Q7',
    year: '21 Batch · Dec 2022',
    unit: 'ODEs',
    section: 'Section C · Integration & ODE',
    layoutTag: 'Structured · Variation of Parameters, Order/Degree & First-Order ODEs (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(c) on second-order and first-order ordinary differential equations.',
    subParts: [
      {
        label: '(a)',
        marks: '30 Marks',
        text: 'Find the general solution to this differential equation using the method of variation of parameters. $$x^2 y\'\' + 3xy\' - 8y = xe^x,$$ given $x^2$ is a solution of homogeneous equation.'
      },
      {
        label: '(b)',
        marks: '30 Marks',
        text: 'State whether the following differential equation is linear or nonlinear and find its order and degree. $$6\\frac{dy}{dx} + 3y + 2\\sqrt{\\frac{dx}{dy}}\\,\\frac{d}{dx}\\left(\\frac{dy}{dx}\\right)^{3/2} = e^{-x}$$ Find the general solution.'
      },
      {
        label: '(c)',
        text: 'Solve following differential equations'
      },
      {
        label: '(c)(i)',
        marks: '15 Marks',
        text: '$(2\\sqrt{xy} - x)\\,dy + y\\,dx = 0$'
      },
      {
        label: '(c)(ii)',
        marks: '10 Marks',
        text: '$\\displaystyle \\frac{dy}{dx} = \\frac{x + 2y - 3}{2x + y - 3}$'
      },
      {
        label: '(c)(iii)',
        marks: '15 Marks',
        text: '$(1 + x + xy^2)\\,dy + (y + y^3)\\,dx = 0;\\quad y(0) = \\pi/2$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), the homogeneous Euler–Cauchy equation has indicial roots $r = 2, -4$, so $y_1 = x^2$, $y_2 = x^{-4}$, $W = -6x^{-3}$, and $g(x) = e^x/x$ in standard form.',
      'In (b), differentiate $(y\')^{3/2}$ with respect to $x$: $\\frac{3}{2}(y\')^{1/2} y\'\'$. Multiplying by $2(y\')^{-1/2}$ cancels the fractional power, leaving $3y\'\' + 6y\' + 3y = e^{-x}$!',
      'In (c)(i), substitute $y = vx$ (homogeneous); in (c)(ii), shift $X = x - 1$, $Y = y - 1$; in (c)(iii), divide by $1 + y^2$ to make the equation exact.'
    ],
    exp: '<strong>(a) Variation of parameters for $x^2 y\'\' + 3xy\' - 8y = xe^x$ [30 Marks]:</strong><br>Homogeneous Euler–Cauchy equation: $r(r - 1) + 3r - 8 = r^2 + 2r - 8 = (r - 2)(r + 4) = 0$, giving $y_1 = x^2$ and $y_2 = x^{-4}$.<br>Wronskian: $W(y_1, y_2) = x^2(-4x^{-5}) - x^{-4}(2x) = -6x^{-3}$.<br>Standard form: $y\'\' + \\frac{3}{x}y\' - \\frac{8}{x^2}y = \\frac{e^x}{x}$, so $g(x) = \\frac{e^x}{x}$.<br>By variation of parameters, $y_p = u_1 y_1 + u_2 y_2$ with: $$u_1\' = -\\frac{y_2 g}{W} = -\\frac{x^{-4}(e^x/x)}{-6x^{-3}} = \\frac{e^x}{6x^2}, \\qquad u_2\' = \\frac{y_1 g}{W} = \\frac{x^2(e^x/x)}{-6x^{-3}} = -\\frac{1}{6}x^4 e^x.$$ Integrating: $u_1 = \\frac{1}{6}\\left(-\\frac{e^x}{x} + \\operatorname{Ei}(x)\\right)$ where $\\operatorname{Ei}(x) = \\int \\frac{e^x}{x}\\,dx$, and $u_2 = -\\frac{e^x}{6}(x^4 - 4x^3 + 12x^2 - 24x + 24)$.<br>Hence the general solution is: $$\\mathbf{y(x) = C_1 x^2 + C_2 x^{-4} + \\frac{x^2}{6}\\int \\frac{e^x}{x}\\,dx - \\frac{e^x}{6}\\left(x + 1 - \\frac{4}{x} + \\frac{12}{x^2} - \\frac{24}{x^3} + \\frac{24}{x^4}\\right)}.$$<br><strong>(b) Classification and general solution [30 Marks]:</strong><br>Simplify the third term (for $y\' \\neq 0$): $$2\\sqrt{\\frac{dx}{dy}}\\,\\frac{d}{dx}\\left(\\frac{dy}{dx}\\right)^{3/2} = 2(y\')^{-1/2} \\cdot \\frac{3}{2}(y\')^{1/2} y\'\' = 3y\'\'.$$ The ODE simplifies to $3y\'\' + 6y\' + 3y = e^{-x}$, i.e. $y\'\' + 2y\' + y = \\frac{1}{3}e^{-x}$.<br>• Classification: <strong>Linear, order $2$, degree $1$</strong>.<br>• Auxiliary equation: $(m + 1)^2 = 0 \\implies m = -1$ (repeated), so $y_c = (C_1 + C_2 x)e^{-x}$.<br>• Particular integral: try $y_p = A x^2 e^{-x} \\implies y_p\'\' + 2y_p\' + y_p = 2A e^{-x} = \\frac{1}{3}e^{-x} \\implies A = \\frac{1}{6}$.<br>• General solution: <strong>$y(x) = \\left(C_1 + C_2 x + \\dfrac{1}{6}x^2\\right)e^{-x}$</strong>.<br><br><strong>(c)(i) $(2\\sqrt{xy} - x)\\,dy + y\\,dx = 0$ [15 Marks]:</strong><br>Homogeneous of degree 1; let $y = vx$, $dy = v\\,dx + x\\,dv$ ($x, y > 0$): $$(2\\sqrt{v} - 1)(v\\,dx + x\\,dv) + v\\,dx = 0 \\implies 2v^{3/2}\\,dx + x(2\\sqrt{v} - 1)\\,dv = 0.$$ Separating variables: $\\frac{dx}{x} + \\left(\\frac{1}{v} - \\frac{1}{2}v^{-3/2}\\right)dv = 0 \\implies \\ln x + \\ln v + v^{-1/2} = C$.<br>Substituting $v = y/x$: <strong>$\\ln|y| + \\sqrt{\\dfrac{x}{y}} = C$</strong>.<br><br><strong>(c)(ii) $\\frac{dy}{dx} = \\frac{x + 2y - 3}{2x + y - 3}$ [10 Marks]:</strong><br>The lines $x + 2y - 3 = 0$ and $2x + y - 3 = 0$ intersect at $(1, 1)$. Shift $X = x - 1$, $Y = y - 1$: $$\\frac{dY}{dX} = \\frac{X + 2Y}{2X + Y}.$$ Put $Y = vX$: $X\\frac{dv}{dX} = \\frac{1 + 2v}{2 + v} - v = \\frac{1 - v^2}{2 + v} \\implies \\frac{2 + v}{1 - v^2}\\,dv = \\frac{dX}{X}$.<br>Partial fractions: $\\left(\\frac{3/2}{1 - v} + \\frac{1/2}{1 + v}\\right)dv = \\frac{dX}{X} \\implies -\\frac{3}{2}\\ln|1 - v| + \\frac{1}{2}\\ln|1 + v| = \\ln|X| + C_1$.<br>Simplifying gives $\\frac{1 + v}{(1 - v)^3} = K X^2 \\implies (Y - X)^3 = C(X + Y)$, i.e. <strong>$(y - x)^3 = C(x + y - 2)$</strong>.<br><br><strong>(c)(iii) $(1 + x + xy^2)\\,dy + (y + y^3)\\,dx = 0$, $y(0) = \\pi/2$ [15 Marks]:</strong><br>Divide through by $1 + y^2 > 0$: $$\\left(\\frac{1}{1 + y^2} + x\\right)dy + y\\,dx = 0 \\implies d\\bigl(\\arctan y + xy\\bigr) = 0.$$ Integrating: $\\arctan y + xy = C$. Applying $y(0) = \\pi/2$ gives $C = \\arctan(\\pi/2)$.<br>Hence the particular solution is <strong>$\\arctan y + xy = \\arctan\\!\\left(\\dfrac{\\pi}{2}\\right)$</strong>.'
  },
  {
    id: 'MA21-Q8',
    numberLabel: 'Q8',
    year: '21 Batch · Dec 2022',
    unit: 'Riemann Integration',
    section: 'Section C · Integration & ODE',
    layoutTag: 'Structured · Riemann Integrability, Counterexamples & Limits (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(e) on Darboux sums, properties of Riemann integrability, and limits of integrals.',
    subParts: [
      {
        label: '(a)',
        marks: '20 Marks',
        text: 'Suppose $f$ is Riemann integrable on $[a, b]$. Show that $$U(f^2, P) - L(f^2, P) \\le 2B[U(f, P) - L(f, P)]$$ for all partitions $P$ of $[a, b]$, where $B$ is a constant.'
      },
      {
        label: '(b)',
        marks: '20 Marks',
        text: 'Prove that if $f$ is integrable on $[0, 1]$ and $\\beta > 0$, then $$\\lim_{n \\to \\infty} n^{\\alpha} \\int_0^{1/n^{\\beta}} f(x)\\,dx = 0$$ for all $\\alpha < \\beta$.'
      },
      {
        label: '(c)',
        text: 'Give an example for each of the following statements. Justify the statement using your example.'
      },
      {
        label: '(c)(i)',
        marks: '10 Marks',
        text: 'If $\\{f_n\\}$ is Riemann integrable on $[a, b]$, with $f_n \\to f$ pointwise on $[a, b]$, $f$ is not Riemann integrable.'
      },
      {
        label: '(c)(ii)',
        marks: '10 Marks',
        text: '$|f|$ is Riemann integrable on $[a, b]$ but not $f$.'
      },
      {
        label: '(d)',
        marks: '20 Marks',
        text: 'Let $f : [0, 1] \\to \\mathbb{R}$ be given by $$f(x) = \\begin{cases} \\dfrac{1}{2^n} & \\text{if } 1/2^{n+1} < x \\le 1/2^n, \\text{ where } n = 0, 1, 2, 3, \\dots \\\\ 0 & \\text{if } x = 0 \\end{cases}.$$ Determine whether the function $f$ is Riemann integrable.'
      },
      {
        label: '(e)',
        marks: '20 Marks',
        text: 'If a function $f$ is continuous in $[0, 1]$, show that $$\\lim_{n \\to \\infty} \\int_0^1 \\frac{n f(x)}{1 + 4n^2 x^2}\\,dx = \\frac{\\pi}{4} f(0).$$'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), since $f$ is Riemann integrable it is bounded: $|f(x)| \\le B$. On each subinterval $I_k$, $|f(x)^2 - f(y)^2| = |f(x) + f(y)|\\,|f(x) - f(y)| \\le 2B(M_k - m_k)$.',
      'In (b), $|f(x)| \\le K$ on $[0, 1]$, so $\\left|n^\\alpha \\int_0^{1/n^\\beta} f(x)\\,dx\\right| \\le K n^{\\alpha - \\beta} \\to 0$ since $\\alpha - \\beta < 0$.',
      'In (d), $f$ is monotone increasing and bounded on $[0, 1]$ (hence Riemann integrable). In (e), substitute $u = 2nx$ or split the integral at $\\delta > 0$ using continuity at $0$.'
    ],
    exp: '<strong>(a) Darboux oscillation bound for $f^2$ [20 Marks]:</strong><br>Since $f$ is Riemann integrable on $[a, b]$, it is bounded: $\\exists B > 0$ such that $|f(x)| \\le B$ for all $x \\in [a, b]$.<br>For any partition $P = \\{x_0, \\dots, x_n\\}$ and any $x, y \\in I_k = [x_{k-1}, x_k]$: $$f(x)^2 - f(y)^2 = (f(x) + f(y))(f(x) - f(y)) \\le 2B|f(x) - f(y)| \\le 2B(M_k(f) - m_k(f)).$$ Taking $\\sup_{x \\in I_k}$ and $\\inf_{y \\in I_k}$ gives $M_k(f^2) - m_k(f^2) \\le 2B(M_k(f) - m_k(f))$. Multiplying by $\\Delta x_k$ and summing over $k = 1, \\dots, n$: $$\\mathbf{U(f^2, P) - L(f^2, P) \\le 2B[U(f, P) - L(f, P)]}.$$<br><strong>(b) Limit of shrinking-interval integral [20 Marks]:</strong><br>Since $f$ is integrable on $[0, 1]$, it is bounded: $\\exists K > 0$ such that $|f(x)| \\le K$ on $[0, 1]$. For $n \\ge 1$, $0 < 1/n^\\beta \\le 1$, so: $$0 \\le \\left|n^{\\alpha} \\int_0^{1/n^{\\beta}} f(x)\\,dx\\right| \\le n^{\\alpha} \\int_0^{1/n^{\\beta}} K\\,dx = K n^{\\alpha - \\beta}.$$ Since $\\alpha < \\beta$, we have $\\alpha - \\beta < 0$, so $K n^{\\alpha - \\beta} \\to 0$ as $n \\to \\infty$. By the Squeeze Theorem, <strong>$\\lim_{n \\to \\infty} n^\\alpha \\int_0^{1/n^\\beta} f(x)\\,dx = 0$</strong>.<br><br><strong>(c)(i) Pointwise limit of integrable functions not integrable [10 Marks]:</strong><br>Enumerate $\\mathbb{Q} \\cap [0, 1] = \\{r_1, r_2, \\dots\\}$ and define $f_n(x) = 1$ if $x \\in \\{r_1, \\dots, r_n\\}$ and $0$ otherwise. Each $f_n$ has finitely many discontinuities, so $f_n$ is Riemann integrable on $[0, 1]$. However, $f_n \\to f$ pointwise where $f = \\mathbf{1}_{\\mathbb{Q} \\cap [0, 1]}$ (the Dirichlet function), which has $U(f, P) = 1$ and $L(f, P) = 0$ for every partition $P$, so <strong>$f$ is not Riemann integrable</strong>.<br><br><strong>(c)(ii) $|f|$ integrable but $f$ not integrable [10 Marks]:</strong><br>Define $f(x) = 1$ if $x \\in \\mathbb{Q} \\cap [0, 1]$ and $f(x) = -1$ if $x \\in [0, 1] \\setminus \\mathbb{Q}$. Then $|f(x)| = 1$ for all $x \\in [0, 1]$ is constant, hence Riemann integrable. For $f$ itself, $U(f, P) = 1$ and $L(f, P) = -1$ for every partition $P$, so <strong>$f$ is not Riemann integrable</strong>.<br><br><strong>(d) Riemann integrability of the step-like function $f$ [20 Marks]:</strong><br>Notice $f$ is bounded ($0 \\le f(x) \\le 1$) and <strong>monotonically increasing</strong> on $[0, 1]$ (as $n$ decreases from $\\infty$ to $0$, $x$ increases from $0$ to $1$ and $f(x) = 1/2^n$ increases from $0$ to $1$). Every bounded monotone function on $[0, 1]$ is <strong>Riemann integrable</strong>. (Alternatively, its set of discontinuities is $\\{0\\} \\cup \\{1/2^n : n \\ge 1\\}$, which is countable and has measure zero.)<br><br><strong>(e) Proof that $\\lim_{n \\to \\infty} \\int_0^1 \\frac{n f(x)}{1 + 4n^2 x^2}\\,dx = \\frac{\\pi}{4} f(0)$ [20 Marks]:</strong><br>Note first that $\\int_0^1 \\frac{n}{1 + 4n^2 x^2}\\,dx = \\left[\\frac{1}{2}\\arctan(2nx)\\right]_0^1 = \\frac{1}{2}\\arctan(2n) \\to \\frac{\\pi}{4}$ as $n \\to \\infty$.<br>Let $\\varepsilon > 0$. By continuity of $f$ at $0$, $\\exists \\delta \\in (0, 1)$ such that $|f(x) - f(0)| < \\varepsilon$ for $x \\in [0, \\delta]$. Also $|f(x) - f(0)| \\le 2M$ on $[0, 1]$ where $M = \\max_{[0,1]} |f|$. Then: $$\\begin{aligned} \\left|\\int_0^1 \\frac{n(f(x) - f(0))}{1 + 4n^2 x^2}\\,dx\\right| &\\le \\int_0^\\delta \\frac{n\\varepsilon}{1 + 4n^2 x^2}\\,dx + \\int_\\delta^1 \\frac{2Mn}{1 + 4n^2 x^2}\\,dx \\\\ &\\le \\frac{\\pi}{4}\\varepsilon + M\\bigl(\\arctan(2n) - \\arctan(2n\\delta)\\bigr). \\end{aligned}$$ As $n \\to \\infty$, $\\arctan(2n) - \\arctan(2n\\delta) \\to \\frac{\\pi}{2} - \\frac{\\pi}{2} = 0$. Since $\\varepsilon > 0$ is arbitrary, $\\lim_{n \\to \\infty} \\int_0^1 \\frac{n(f(x) - f(0))}{1 + 4n^2 x^2}\\,dx = 0$, and therefore: $$\\mathbf{\\lim_{n \\to \\infty} \\int_0^1 \\frac{n f(x)}{1 + 4n^2 x^2}\\,dx = f(0) \\lim_{n \\to \\infty} \\frac{1}{2}\\arctan(2n) = \\frac{\\pi}{4} f(0)}.$$'
  },
  {
    id: 'MA21-Q9',
    numberLabel: 'Q9',
    year: '21 Batch · Dec 2022',
    unit: 'Riemann Integration',
    section: 'Section C · Integration & ODE',
    layoutTag: 'Structured · Gamma/Beta Functions, Improper Integrals & FTC (100 Marks)',
    kind: 'structured',
    marks: '100 Marks',
    text: 'Answer parts (a)–(e) on Gamma and Beta functions, improper integrals, the Fundamental Theorem of Calculus, and Green\'s function differentiation.',
    subParts: [
      {
        label: '(a)',
        marks: '10 Marks',
        text: 'Show that if $n$ is a positive integer, then $$\\Gamma\\!\\left(-n + \\frac{1}{2}\\right) = (-1)^n \\frac{2^{2n} n! \\sqrt{\\pi}}{(2n)!}.$$'
      },
      {
        label: '(b)',
        marks: '15 Marks',
        text: 'Find the values of $m$ and $n$ for which the integral $\\displaystyle \\int_0^1 x^{m-1}(1 - x)^{n-1}\\,dx$ converges.'
      },
      {
        label: '(c)',
        text: 'Evaluate the following integrals if they converge.'
      },
      {
        label: '(c)(i)',
        marks: '10 Marks',
        text: '$\\displaystyle \\int_0^a \\frac{dx}{(a^n - x^n)^{1/n}}$'
      },
      {
        label: '(c)(ii)',
        marks: '10 Marks',
        text: '$\\displaystyle \\int_0^1 \\frac{5\\,dx}{\\sqrt{-\\log(x)}}$'
      },
      {
        label: '(c)(iii)',
        marks: '10 Marks',
        text: '$\\displaystyle \\int_0^{\\infty} x^m e^{-ax^n}\\,dx$'
      },
      {
        label: '(c)(iv)',
        marks: '10 Marks',
        text: '$\\displaystyle \\int_0^{\\infty} \\frac{x^c}{c^x}\\,dx,\\; c > 0$'
      },
      {
        label: '(d)',
        marks: '10 Marks',
        text: 'Let $f$ be a function such that $$x\\sin(\\pi x) = \\int_0^{e^x} \\cos\\sqrt{f(t) + \\frac{\\pi^2}{4}}\\,dt.$$ Find the value of $f(e)$.'
      },
      {
        label: '(e)',
        marks: '25 Marks',
        text: '$$G(x, \\mu) = \\begin{cases} x(\\mu - 1), & x \\le \\mu \\\\ \\mu(x - 1), & \\mu < x \\end{cases}$$ and if $f$ is a continuous function of $x$ in $[0, 1]$ and if $g(x) = \\int_0^1 f(\\mu) G(x, \\mu)\\,d\\mu$, show that $g\'\'(x) = f(x)$, $\\forall x \\in [0, 1]$ and find $g(0)$ and $g(1)$.'
      }
    ],
    opts: [],
    ans: -1,
    hints: [
      'In (a), apply $\\Gamma(z) = \\Gamma(z+1)/z$ repeatedly $n$ times starting from $\\Gamma(1/2) = \\sqrt{\\pi}$. In (b), split at $x = 1/2$ and use the $p$-test at $x = 0$ and $x = 1$.',
      'In (c), use substitutions: (i) $x = a t^{1/n}$ (Beta function); (ii) $t = -\\ln x$; (iii) $t = a x^n$; (iv) $c^{-x} = e^{-x\\ln c}$ (converges only for $c > 1$).',
      'In (e), split $g(x) = (x - 1)\\int_0^x \\mu f(\\mu)\\,d\\mu + x\\int_x^1 (\\mu - 1)f(\\mu)\\,d\\mu$, then differentiate twice using the product rule and FTC.'
    ],
    exp: '<strong>(a) Gamma identity for $\\Gamma(-n + 1/2)$ [10 Marks]:</strong><br>Using $\\Gamma(z) = \\frac{\\Gamma(z+1)}{z}$ repeatedly $n$ times: $$\\begin{aligned} \\Gamma\\!\\left(-n + \\frac{1}{2}\\right) &= \\frac{\\Gamma(1/2)}{\\left(-n + \\frac{1}{2}\\right)\\left(-n + \\frac{3}{2}\\right)\\cdots\\left(-\\frac{1}{2}\\right)} = \\frac{(-1)^n 2^n \\sqrt{\\pi}}{(2n-1)(2n-3)\\cdots 1} \\\\ &= (-1)^n 2^n \\sqrt{\\pi} \\cdot \\frac{2^n n!}{(2n)!} = \\mathbf{(-1)^n \\frac{2^{2n} n! \\sqrt{\\pi}}{(2n)!}}. \\end{aligned}$$<br><strong>(b) Convergence of the Beta integral [15 Marks]:</strong><br>Split $\\int_0^1 = \\int_0^{1/2} + \\int_{1/2}^1$. Near $x = 0$, $x^{m-1}(1 - x)^{n-1} \\sim x^{m-1}$, which is integrable iff $m - 1 > -1 \\iff m > 0$. Near $x = 1$, $x^{m-1}(1 - x)^{n-1} \\sim (1 - x)^{n-1}$, which is integrable iff $n - 1 > -1 \\iff n > 0$.<br>Hence the integral converges iff <strong>$m > 0$ and $n > 0$</strong>.<br><br><strong>(c) Evaluation of improper integrals [4 × 10 Marks]:</strong><br>• <strong>(i)</strong> For $a > 0, n > 0$: substitute $x = a t^{1/n}$, $dx = \\frac{a}{n} t^{1/n - 1}\\,dt$: $$\\int_0^a \\frac{dx}{(a^n - x^n)^{1/n}} = \\frac{1}{n}\\int_0^1 t^{1/n - 1}(1 - t)^{-1/n}\\,dt = \\frac{1}{n} B\\!\\left(\\frac{1}{n}, 1 - \\frac{1}{n}\\right) = \\frac{1}{n}\\Gamma\\!\\left(\\frac{1}{n}\\right)\\Gamma\\!\\left(1 - \\frac{1}{n}\\right) = \\mathbf{\\frac{\\pi}{n\\sin(\\pi/n)}}$$ (converges for $n > 1$; diverges for $0 < n \\le 1$).<br>• <strong>(ii)</strong> Substitute $t = -\\ln x$ ($x = e^{-t}$, $dx = -e^{-t}\\,dt$): $$\\int_0^1 \\frac{5\\,dx}{\\sqrt{-\\log(x)}} = 5\\int_0^\\infty t^{-1/2} e^{-t}\\,dt = 5\\Gamma\\!\\left(\\frac{1}{2}\\right) = \\mathbf{5\\sqrt{\\pi}}.$$<br>• <strong>(iii)</strong> For $a > 0$, $n > 0$, $m > -1$: substitute $t = a x^n$, so $x = (t/a)^{1/n}$ and $dx = \\frac{1}{n} a^{-1/n} t^{1/n - 1}\\,dt$: $$\\int_0^\\infty x^m e^{-ax^n}\\,dx = \\frac{1}{n a^{(m+1)/n}} \\int_0^\\infty t^{\\frac{m+1}{n} - 1} e^{-t}\\,dt = \\mathbf{\\frac{1}{n a^{(m+1)/n}} \\Gamma\\!\\left(\\frac{m+1}{n}\\right)}.$$<br>• <strong>(iv)</strong> Write $c^{-x} = e^{-x\\ln c}$. If $0 < c \\le 1$, $\\ln c \\le 0$ so the integrand does not decay and the integral <strong>diverges</strong>. For $c > 1$ (so $\\ln c > 0$) and $c > -1$, substitute $t = x\\ln c$: $$\\int_0^\\infty x^c e^{-x\\ln c}\\,dx = \\frac{1}{(\\ln c)^{c+1}} \\int_0^\\infty t^c e^{-t}\\,dt = \\mathbf{\\frac{\\Gamma(c+1)}{(\\ln c)^{c+1}}} \\quad (c > 1).$$<br><strong>(d) Fundamental Theorem of Calculus for $f(e)$ [10 Marks]:</strong><br>Differentiating both sides with respect to $x$ by the FTC and chain rule: $$\\sin(\\pi x) + \\pi x \\cos(\\pi x) = e^x \\cos\\sqrt{f(e^x) + \\frac{\\pi^2}{4}}.$$ Setting $x = 1$ (so $e^x = e$): $$-\\pi = e \\cos\\sqrt{f(e) + \\frac{\\pi^2}{4}} \\implies \\mathbf{\\cos\\sqrt{f(e) + \\frac{\\pi^2}{4}} = -\\frac{\\pi}{e} \\approx -1.1557}.$$ <em>Note (exam paper anomaly):</em> Since $\\left|-\\frac{\\pi}{e}\\right| > 1$ while $|\\cos\\theta| \\le 1$ for all $\\theta \\in \\mathbb{R}$, <strong>no real value of $f(e)$ satisfies the equation as printed</strong>.<br><br><strong>(e) Green\'s function: show $g\'\'(x) = f(x)$ and find $g(0), g(1)$ [25 Marks]:</strong><br>Splitting the integral at $\\mu = x$: $$g(x) = \\int_0^x \\mu(x - 1)f(\\mu)\\,d\\mu + \\int_x^1 x(\\mu - 1)f(\\mu)\\,d\\mu = (x - 1)\\int_0^x \\mu f(\\mu)\\,d\\mu + x\\int_x^1 (\\mu - 1)f(\\mu)\\,d\\mu.$$ Differentiating with respect to $x$ (product rule + FTC): $$\\begin{aligned} g\'(x) &= \\int_0^x \\mu f(\\mu)\\,d\\mu + (x - 1)x f(x) + \\int_x^1 (\\mu - 1)f(\\mu)\\,d\\mu - x(x - 1)f(x) \\\\ &= \\int_0^x \\mu f(\\mu)\\,d\\mu + \\int_x^1 (\\mu - 1)f(\\mu)\\,d\\mu. \\end{aligned}$$ Differentiating once more: $$g\'\'(x) = x f(x) - (x - 1)f(x) = \\mathbf{f(x)}, \\quad \\forall x \\in [0, 1].$$ Evaluating at the endpoints: <strong>$g(0) = 0$</strong> (since $G(0, \\mu) = 0$) and <strong>$g(1) = 0$</strong> (since $G(1, \\mu) = 0$).'
  }
];
