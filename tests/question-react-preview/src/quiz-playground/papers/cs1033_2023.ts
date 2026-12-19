import type { PlaygroundQuestion } from '../types';

const FIG1_SHARED_CONTEXT =
  'Consider the flowchart in Fig. 1 to answer the <strong>next four questions</strong>. The algorithm takes as input a list <code>L</code> of positive integers, each $> 1$. The starting index of a list is 0. The function <code>len()</code> returns the length of the argument. The “=” checks equality and “%” performs modulo division.';

const FIB_SHARED_CONTEXT =
  'Consider the following to answer the <strong>next three questions</strong>. As we noted in Lab 8, the <em>Fibonacci Sequence</em> is the series of numbers $0, 1, 1, 2, 3, 5, 8, 13, 21, 34, \\dots$ where each number is the sum of the two preceding ones. Numbers that are part of the Fibonacci sequence are known as <em>Fibonacci numbers</em>. The $n$-th Fibonacci number, $F_n$, is defined as: $F_n = F_{n-1} + F_{n-2}$ for $n > 1$, where $F_0 = 0, F_1 = 1$. The recursive algorithm below returns $F_n$ when an integer $n \\ge 0$ is given as input.';

const FIB_SHARED_CODE = `Fib (n)
BEGIN
    IF n < 2
        RETURN n
    ELSE
        x = Fib (n-1)
        y = Fib (n-2)
        RETURN x + y
    ENDIF
END`;

const STACK_ADT_SHARED_CONTEXT =
  'Consider the following Python code to answer the <strong>next two questions</strong>.';

const STACK_ADT_SHARED_CODE = `class ADT:                            # line X
    def __init__(self,size):
        ...............               # line Y
        self.size = size
        self.ptr = 0

    def get(self):
        if self.ptr > 0:
            self.ptr -= 1
            return self.buf[self.ptr]
        else:
            return None

    def put(self,val):
        if self.ptr < self.size:
            self.buf[self.ptr] = val
            self.ptr += 1
            return True
        else:
            return False`;

const QUEUE_ADT_SHARED_CONTEXT =
  'Consider the following Python code to answer the <strong>next two questions</strong>.';

const QUEUE_ADT_SHARED_CODE = `class ADT:                            # line X
    def __init__(self):
        self.buf = [None,None,None,None,None]
        self.size = 5
        self.ptr = 0

    def get(self):
        if self.ptr > 0:
            val = self.buf[0];
            self.ptr -= 1
            for i in range(self.ptr):
                .......................  # line Y
            return val
        else:
            return None

    def put(self,val):
        if self.ptr < self.size:
            ........................     # line Z
            self.ptr += 1
            return True
        else:
            return False`;

const BSEARCH_SHARED_CONTEXT =
  'Consider the following Python code to answer the <strong>next three questions</strong>.';

const BSEARCH_SHARED_CODE = `L = [2,3,5,7,11,13,17,19,23,29,31,37,41,43,47]

def func(L,i,j,v):
    if (j < i) or (i > j):
        return False
    ............                     # line P
    if v == L[k]:
        return True
    elif v < L[k]:
        return ............          # line Q
    elif v > L[k]:
        return ............          # line R
    else:
        return False

print(func(L,0,len(L)-1,31))
print(func(L,0,len(L)-1,33))`;

const QUICKSORT_SHARED_CONTEXT =
  'Consider the following Python code to answer the <strong>next four questions</strong>.';

const QUICKSORT_SHARED_CODE = `def quicksort(data, size):
    if size < 2:
        return

    ..................               # line P
    ldata = []; edata = []; gdata = []
    lsize = 0; esize = 0; gsize = 0

    for i in range(size):
        if data[i] < data[pivot]:
            ldata.append(data[i])
            lsize += 1
        elif data[i] > data[pivot]:
            gdata.append(data[i])
            gsize += 1
        else:
            edata.append(data[i])
            esize += 1

    ...............................  # line Q

    for i in range(lsize):
        data[i] = ldata[i]
    for i in range(esize):
        ................             # line R
    for i in range(gsize):
        ................             # line S`;

const MERGESORT_SHARED_CONTEXT =
  'Consider the following Python code to answer the <strong>next three questions</strong>.';

const MERGESORT_SHARED_CODE = `def mergesort(data, size):
    msort(data, 0, size-1)

def msort(data, start, end):
    if ................:             # line X
        return

    mid = (end+start) // 2
    msort(data, start, mid)
    msort(data, mid+1, end)
    merge(data, start, mid, end)

def merge(data, start, mid, end):
    ....................             # line Y
    temp = []

    while (i <= mid) and (j <= end):
        if data[i] < data[j]:
            temp.append(data[i])
            i += 1;
        else:
            temp.append(data[j])
            j += 1;

    while i <= mid:
        temp.append(data[i])
        i += 1;

    while j <= end:
        temp.append(data[j])
        j += 1;

    for k in range(end-start+1):
        .....................        # line Z`;

export const CS1033_2023_QUESTIONS: PlaygroundQuestion[] = [
  {
    id: 'cs23-q1',
    numberLabel: 'Q1',
    year: '22 Batch · Sep 2023',
    unit: 'Flowcharts',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Fig. 1 · Flowchart Trace (1/4)',
    diagram: 'cs23-2023-fig1',
    diagramLabel: 'Fig. 1 · Prime Counter Flowchart',
    diagramAlt: 'Flowchart counting prime numbers in a list L of positive integers greater than 1.',
    sharedGroupId: 'cs23_2023_fig1',
    sharedTitle: 'Questions 1–4 · Fig. 1 Flowchart',
    sharedContext: FIG1_SHARED_CONTEXT,
    text: 'If <code>L = [9, 4, 3, 2, 7, 5, 8, 15]</code>, what will be the output?',
    opts: ['8', '5', '4', '3', '0'],
    ans: 2,
    exp: 'The flowchart starts with <code>count = N = 8</code> and decrements <code>count</code> whenever an element $x = L[i]$ has a divisor $j$ with $2 \\le j < x$ (i.e. $x$ is composite). Thus it counts the <strong>prime numbers</strong> in <code>L</code>. The primes in <code>[9, 4, 3, 2, 7, 5, 8, 15]</code> are <code>3, 2, 7, 5</code>, giving <strong>4</strong>.'
  },
  {
    id: 'cs23-q2',
    numberLabel: 'Q2',
    year: '22 Batch · Sep 2023',
    unit: 'Complexity',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Fig. 1 · Time Complexity (2/4)',
    diagram: 'cs23-2023-fig1',
    diagramLabel: 'Fig. 1 · Prime Counter Flowchart',
    diagramAlt: 'Flowchart counting prime numbers in a list L of positive integers greater than 1.',
    sharedGroupId: 'cs23_2023_fig1',
    sharedTitle: 'Questions 1–4 · Fig. 1 Flowchart',
    sharedContext: FIG1_SHARED_CONTEXT,
    text: 'Which of the following statements is/are <strong>correct</strong> about the running time $T$ of the algorithm?\nI. $T$ is proportional to $N$.\nII. $T$ depends on the values in $L$.\nIII. $T$ is proportional to $N^2$.',
    opts: ['I only', 'I and II only', 'III only', 'II and III only', 'None of them'],
    ans: 4,
    exp: 'Only statement II is correct: the inner loop runs up to $x - 2$ times for each element $x$ in $L$, so $T$ depends on the magnitudes and primality of the values in $L$, not purely on $N$ or $N^2$. Since “II only” is not listed among (a)–(d), the correct choice is <strong>(e) None of them</strong>.'
  },
  {
    id: 'cs23-q3',
    numberLabel: 'Q3',
    year: '22 Batch · Sep 2023',
    unit: 'Flowcharts',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Fig. 1 · Algorithm Analysis (3/4)',
    diagram: 'cs23-2023-fig1',
    diagramLabel: 'Fig. 1 · Prime Counter Flowchart',
    diagramAlt: 'Flowchart counting prime numbers in a list L of positive integers greater than 1.',
    sharedGroupId: 'cs23_2023_fig1',
    sharedTitle: 'Questions 1–4 · Fig. 1 Flowchart',
    sharedContext: FIG1_SHARED_CONTEXT,
    text: 'Consider the following statements regarding the algorithm in Fig. 1.\nI. The algorithm will output 0 if all the values in L are even numbers.\nII. The algorithm will still work if “Is $j < x$” is changed as “Is $j < \\sqrt{x}$”.\nIII. The algorithm will take less time if “Is $j < x$” is changed as “Is $j < \\sqrt{x}$”.\n\nWhich of the statements above is/are <strong>correct</strong>?',
    opts: ['I only', 'II only', 'III only', 'II and III only', 'All (I, II and III) are correct'],
    ans: 2,
    exp: '• I is <strong>false</strong>: $2$ is an even positive integer $> 1$ and is prime, so if $2 \\in L$ the output is non-zero.<br>• II is <strong>false</strong>: with strict inequality $j < \\sqrt{x}$, squares of primes such as $x = 4$ ($\\sqrt{4} = 2$) or $x = 9$ ($\\sqrt{9} = 3$) are never tested at $j = \\sqrt{x}$ and are miscounted as prime (it requires $j \\le \\sqrt{x}$).<br>• III is <strong>true</strong>: checking up to $\\sqrt{x}$ performs fewer inner-loop iterations.<br>Hence <strong>III only</strong>.'
  },
  {
    id: 'cs23-q4',
    numberLabel: 'Q4',
    year: '22 Batch · Sep 2023',
    unit: 'Pseudocode',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Fig. 1 · Pseudocode Equivalence (4/4)',
    diagram: 'cs23-2023-fig1',
    diagramLabel: 'Fig. 1 · Prime Counter Flowchart',
    diagramAlt: 'Flowchart counting prime numbers in a list L of positive integers greater than 1.',
    sharedGroupId: 'cs23_2023_fig1',
    sharedTitle: 'Questions 1–4 · Fig. 1 Flowchart',
    sharedContext: FIG1_SHARED_CONTEXT,
    text: 'Three students expressed the algorithm of Fig. 1 in pseudo-code as shown below. The “<code>BREAK</code>” keyword stops and exits the surrounding loop (exactly like the “<code>break</code>” keyword in Python).\n\nWhich of the three pseudo-code algorithms <strong>correctly</strong> express the algorithm in Fig. 1?',
    pseudoTable: [
      {
        label: 'I',
        code: `BEGIN
  INPUT L
  N ← len(L)
  count ← N
  FOR i=0 TO N-1
    x ← L[i]
    FOR j=3 TO x-1
      IF x % j = 0
        count ← count – 1
        BREAK
      ENDIF
    ENDFOR
  ENDFOR
  OUTPUT count
END`
      },
      {
        label: 'II',
        code: `BEGIN
  INPUT L
  N ← len(L)
  count ← N
  i ← 0
  WHILE i < N
    x ← L[i]
    j ← 3
    WHILE j < x
      IF x % j = 0
        count ← count – 1
        BREAK
      ENDIF
    ENDWHILE
  ENDWHILE
  OUTPUT count
END`
      },
      {
        label: 'III',
        code: `BEGIN
  INPUT L
  N ← len(L)
  count ← N
  i ← 0
  REPEAT
    x ← L[i]
    j ← 3
    REPEAT
      IF x % j = 0
        count ← count – 1
        BREAK
      ENDIF
      j ← j + 1
    UNTIL j = x
    i ← i + 1
  UNTIL i = N
  OUTPUT count
END`
      }
    ],
    opts: ['I only', 'II only', 'III only', 'I and III only', 'None of them'],
    ans: 4,
    exp: 'All three versions initialize $j$ to <code>3</code> instead of <code>2</code>, so they never test divisibility by 2 (e.g. $x = 4$ is wrongly counted as prime). In addition, II never increments <code>i</code> or <code>j</code>, and III loops infinitely when $x \\le 3$. Therefore <strong>None of them</strong> is correct.'
  },
  {
    id: 'cs23-q5',
    numberLabel: 'Q5',
    year: '22 Batch · Sep 2023',
    unit: 'Programming Concepts',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Errors & Bugs · MCQ',
    text: 'Suppose there is an algorithm Y to solve problem X. A student has just completed developing a program P based on algorithm Y. Which of the following statements is most likely to be <strong>correct</strong> regarding program P?',
    opts: [
      'Program P may have performance bugs (e.g., lower than expected speed) even if it does not have any syntax errors, logic errors or run-time errors.',
      'Program P may have syntax errors, but it cannot have any logic errors.',
      'Program P may have logic errors, but it cannot have any syntax errors.',
      'Program P cannot have any run-time errors if it does not have any syntax errors or logic errors.',
      'Program P cannot have any syntax errors, logic errors or run-time errors.'
    ],
    ans: 0,
    exp: 'A program can be syntactically valid, logically correct, and free of run-time errors, yet still suffer from performance bugs (such as inefficient implementation or excessive memory/time usage).'
  },
  {
    id: 'cs23-q6',
    numberLabel: 'Q6',
    year: '22 Batch · Sep 2023',
    unit: 'Program Translation',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Compilation & Interpretation · MCQ',
    text: 'Consider the following statements on program translation, compilation and interpretation.\nI. In the linking step in the translation in compiled languages, object code is merged with pre-compiled libraries to produce executable machine code.\nII. Program translation in some programming languages uses both compilation and interpretation.\nIII. Compiled languages tend to be more flexible (than interpreted languages) with features like dynamic typing.\n\nWhich of the statements above is/are <strong>correct</strong>?',
    opts: ['I only', 'II only', 'III only', 'I and II only', 'All (I, II and III) are correct.'],
    ans: 3,
    exp: '• I is <strong>correct</strong>: the linker combines object files with libraries to produce an executable.<br>• II is <strong>correct</strong>: languages such as Java and Python compile source code to bytecode and then interpret/execute it on a VM.<br>• III is <strong>false</strong>: interpreted languages (not compiled languages) tend to be more flexible with features like dynamic typing.'
  },
  {
    id: 'cs23-q7',
    numberLabel: 'Q7',
    year: '22 Batch · Sep 2023',
    unit: 'Algorithms',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Deterministic Algorithms · MCQ',
    text: 'Suppose there are two deterministic algorithms X and Y to solve a problem. A deterministic algorithm is an algorithm that, given a particular input, will always follow a fixed set of instructions and produce the same output. Consider the following statements.\nI. The running times of algorithms X and Y will be the same for any input.\nII. The outputs of algorithm X and Y will be the same for any input.\nIII. The length (number of code lines) of algorithms X and Y will be the same.\n\nWhich of the statements above is/are <strong>correct</strong>?',
    opts: ['I only', 'II only', 'III only', 'I and II only', 'None'],
    ans: 1,
    exp: 'Two different deterministic algorithms solving the same problem will produce the same output for any given input (II is correct), but they may have very different running times (I is false) and different code lengths (III is false).'
  },
  {
    id: 'cs23-q8',
    numberLabel: 'Q8',
    year: '22 Batch · Sep 2023',
    unit: 'Recursion',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Fibonacci Recursion (1/3)',
    sharedGroupId: 'cs23_2023_fib',
    sharedTitle: 'Questions 8–10 · Recursive Fibonacci',
    sharedContext: FIB_SHARED_CONTEXT,
    sharedCode: FIB_SHARED_CODE,
    text: 'How many addition (<code>+</code>) operations are performed as a result of the call <code>Fib(6)</code>?',
    opts: ['1', '6', '9', '12', '15'],
    ans: 3,
    exp: 'Let $A(n)$ be the number of additions in <code>Fib(n)</code>: $A(0) = A(1) = 0$, and $A(n) = A(n-1) + A(n-2) + 1$ for $n \\ge 2$.<br>$A(2) = 1$, $A(3) = 2$, $A(4) = 4$, $A(5) = 7$, $A(6) = 7 + 4 + 1 = \\mathbf{12}$ (in general, $A(n) = F_{n+1} - 1$).'
  },
  {
    id: 'cs23-q9',
    numberLabel: 'Q9',
    year: '22 Batch · Sep 2023',
    unit: 'Recursion',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Fibonacci Recursion (2/3)',
    sharedGroupId: 'cs23_2023_fib',
    sharedTitle: 'Questions 8–10 · Recursive Fibonacci',
    sharedContext: FIB_SHARED_CONTEXT,
    sharedCode: FIB_SHARED_CODE,
    text: 'To compute $F_4$, how many times, overall, does <code>Fib()</code> get called?',
    opts: ['1', '3', '9', '4', '7'],
    ans: 2,
    exp: 'Let $C(n)$ be the total number of calls to <code>Fib()</code>: $C(0) = 1$, $C(1) = 1$, and $C(n) = C(n-1) + C(n-2) + 1$.<br>$C(2) = 3$, $C(3) = 5$, $C(4) = 5 + 3 + 1 = \\mathbf{9}$.'
  },
  {
    id: 'cs23-q10',
    numberLabel: 'Q10',
    year: '22 Batch · Sep 2023',
    unit: 'Recursion',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Fibonacci Recursion (3/3)',
    sharedGroupId: 'cs23_2023_fib',
    sharedTitle: 'Questions 8–10 · Recursive Fibonacci',
    sharedContext: FIB_SHARED_CONTEXT,
    sharedCode: FIB_SHARED_CODE,
    text: 'Consider the following statements about computing $F_n$ and the algorithm given above.\nI. The number of addition operations in the above recursive algorithm is linear in terms of $n$.\nII. We can develop an iterative algorithm for computing $F_n$.\nIII. In an iterative algorithm for computing $F_n$, the number of addition operations will be linear in terms of $n$.\n\nWhich of the above is/are <strong>correct</strong>?',
    opts: ['I only.', 'II only.', 'I and II only.', 'II and III only.', 'All (I, II and III) are correct.'],
    ans: 3,
    exp: '• I is <strong>false</strong>: naive recursion performs $F_{n+1} - 1$ additions, which grows exponentially in $n$.<br>• II and III are <strong>correct</strong>: an iterative loop computes $F_n$ in $n - 1$ additions, which is linear in $n$.'
  },
  {
    id: 'cs23-q11',
    numberLabel: 'Q11',
    year: '22 Batch · Sep 2023',
    unit: 'Python Basics',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Types & Expressions · MCQ',
    text: 'What will be the result when the following Python code is executed?',
    code: `type(False + int(3.23))`,
    opts: [
      "<code>&lt;class 'float'&gt;</code>",
      "<code>&lt;class 'int'&gt;</code>",
      "<code>&lt;class 'bool'&gt;</code>",
      "<code>&lt;class 'str'&gt;</code>",
      'An error message'
    ],
    ans: 1,
    exp: '<code>int(3.23)</code> evaluates to <code>3</code> and <code>False</code> behaves as integer <code>0</code> in arithmetic. Thus <code>False + 3</code> is <code>3</code>, whose type is <code>&lt;class \'int\'&gt;</code>.'
  },
  {
    id: 'cs23-q12',
    numberLabel: 'Q12',
    year: '22 Batch · Sep 2023',
    unit: 'Python Basics',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Arithmetic & Complex · MCQ',
    text: 'The <code>abs()</code> function in Python returns the absolute value (magnitude) of the argument. What will be the output of the following Python code?',
    code: `print((6/3) ** abs(3+4j))`,
    opts: ['32.0', '32', '10.0', '0', 'None of the above'],
    ans: 0,
    exp: '<code>6/3</code> is <code>2.0</code> (float), and <code>abs(3+4j)</code> is $\\sqrt{3^2 + 4^2} = 5.0$ (float). Therefore <code>2.0 ** 5.0</code> evaluates to <strong>32.0</strong>.'
  },
  {
    id: 'cs23-q13',
    numberLabel: 'Q13',
    year: '22 Batch · Sep 2023',
    unit: 'Lists & References',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'List Mutation & del · MCQ',
    text: 'What will be the output of the following Python code?',
    code: `a = b = c = 9
L = [2, 4, 5, a, b, c]
b = 8
del b, c, L[3]
print(L)`,
    opts: [
      '<code>[2, 4, 5, 9, 9]</code>',
      '<code>[2, 4, 5, 8, 9]</code>',
      '<code>[2, 4, 5]</code>',
      '<code>[2, 4, 5, 9, 9, 9]</code>',
      'None of the above'
    ],
    ans: 0,
    exp: '<code>L</code> is created as <code>[2, 4, 5, 9, 9, 9]</code>. Rebinding <code>b = 8</code> and deleting names <code>b, c</code> do not alter the integers stored in <code>L</code>. Only <code>del L[3]</code> removes the element at index 3, leaving <code>[2, 4, 5, 9, 9]</code>.'
  },
  {
    id: 'cs23-q14',
    numberLabel: 'Q14',
    year: '22 Batch · Sep 2023',
    unit: 'Python Objects',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Object Model · MCQ',
    text: 'Consider the following statements about objects in Python.\nI. The operations that can be performed on an object depend on its value.\nII. The identity of an object will change when it is given a name.\nIII. The value of a string object can be changed by assigning a new string.\n\nWhich of the above statements is/are <strong>correct</strong>?',
    opts: ['I only.', 'II only.', 'III only.', 'I and II only.', 'None.'],
    ans: 4,
    exp: '• I is <strong>false</strong>: the operations supported by an object depend on its <em>type</em>, not its value.<br>• II is <strong>false</strong>: an object’s identity (<code>id()</code>) never changes once created.<br>• III is <strong>false</strong>: strings are immutable; assigning a new string rebinds the variable name to a different string object.'
  },
  {
    id: 'cs23-q15',
    numberLabel: 'Q15',
    year: '22 Batch · Sep 2023',
    unit: 'Lists & Indexing',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Nested Lists · MCQ',
    text: 'Consider the following 4 lines of Python code.\n\nWhich of the following 3 statements is/are <strong>correct</strong> about the code above?\nI. Line 1 has an error.\nII. Line 2 has an error.\nIII. Line 3 has an error.',
    code: `w = [3, 2.5, [True, [8], "foo", 5+6j], 9]   # Line 0
w[2][1][0] = 4                              # Line 1
w[1] = [w[1]] * 2 + ["bar"]                 # Line 2
del w[1][1][0]                              # Line 3`,
    opts: ['I only.', 'II only.', 'III only.', 'II and III only.', 'All (I, II and III) are correct.'],
    ans: 2,
    exp: '• Line 1 is valid: <code>w[2][1]</code> is <code>[8]</code>, so <code>w[2][1][0] = 4</code> mutates it to <code>[4]</code>.<br>• Line 2 is valid: <code>w[1]</code> becomes <code>[2.5, 2.5, "bar"]</code>.<br>• Line 3 raises a <code>TypeError</code>: <code>w[1][1]</code> is the float <code>2.5</code>, which is not subscriptable.'
  },
  {
    id: 'cs23-q16',
    numberLabel: 'Q16',
    year: '22 Batch · Sep 2023',
    unit: 'Lists & Strings',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Mutability & Operators · MCQ',
    text: 'Consider the following 4 lines of Python code.\n\nWhich of the following 3 statements is/are <strong>correct</strong> about the code above?\nI. Line 1 has an error.\nII. Line 2 has an error.\nIII. Line 3 has an error.',
    code: `w = [3, 2.5, [True, [8], "foo", 5+6j], 9]   # Line 0
w[2][2][0] = "b"                            # Line 1
w[1] += "abc"                               # Line 2
w[2][2] *= 2                                # Line 3`,
    opts: ['I only.', 'II only.', 'III only.', 'I and II only.', 'All (I, II and III) are correct.'],
    ans: 3,
    exp: '• Line 1 has an error: <code>w[2][2]</code> is the string <code>"foo"</code>, which is immutable (<code>TypeError</code> on item assignment).<br>• Line 2 has an error: <code>w[1]</code> is <code>2.5</code> (float), which cannot be added to <code>"abc"</code> (str).<br>• Line 3 is valid: <code>"foo" * 2</code> produces <code>"foofoo"</code>.'
  },
  {
    id: 'cs23-q17',
    numberLabel: 'Q17',
    year: '22 Batch · Sep 2023',
    unit: 'Lists & Membership',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Membership Operator · MCQ',
    text: 'What will be the output of the following Python code?',
    code: `w = [3, 2.5, [True, [8], "foo", 5+6j], 9]
x = 8
y = "True"
print (x in w[2] or y in w[2])`,
    opts: ['True', 'False', '8True', '8orTrue', 'False or True'],
    ans: 1,
    exp: '<code>w[2]</code> is <code>[True, [8], "foo", 5+6j]</code>. Neither <code>8</code> (the element is <code>[8]</code>, a list) nor <code>"True"</code> (the element is boolean <code>True</code>, not a string) is in <code>w[2]</code>. Thus <code>False or False</code> evaluates to <strong>False</strong>.'
  },
  {
    id: 'cs23-q18',
    numberLabel: 'Q18',
    year: '22 Batch · Sep 2023',
    unit: 'Bitwise Operations',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Number Bases & Bitwise · MCQ',
    text: 'What will be the value of the following Python expression?',
    code: `(0o210 >> 0b11) | (~8 & 0xDA)`,
    opts: ['16', '195', '210', '218', '211'],
    ans: 4,
    exp: '• <code>0o210</code> $= 2 \\times 64 + 1 \\times 8 = 136$, and <code>0b11</code> $= 3$, so <code>136 >> 3</code> $= 17 = \\text{0b00010001}$.<br>• <code>0xDA</code> $= 218 = \\text{0b11011010}$, and <code>~8</code> $= -9$ clears bit 3 (value 8), so <code>~8 & 0xDA</code> $= \\text{0b11010010} = 210$.<br>• <code>17 | 210</code> $= \\text{0b00010001} \\mid \\text{0b11010010} = \\text{0b11010011} = \\mathbf{211}$.'
  },
  {
    id: 'cs23-q19',
    numberLabel: 'Q19',
    year: '22 Batch · Sep 2023',
    unit: 'Strings & Lists',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'String Split & Sort · MCQ',
    text: 'What will be the output of the following Python code, if the input is “<code>z m e b j s</code>”?',
    code: `inp = input('Enter input: ')
p = inp.split()
p.append('u')
p.sort()
print(p)`,
    opts: [
      '<code>z m e b j s u</code>',
      '<code>b e j m s u z</code>',
      "<code>['b', 'e', 'j', 'm', 's', 'u', 'z']</code>",
      "<code>['z', 'm', 'e', 'b', 'j', 's', 'u']</code>",
      "<code>['z', 'u', 's', 'm', 'j', 'e', 'b']</code>"
    ],
    ans: 2,
    exp: '<code>inp.split()</code> produces <code>[\'z\', \'m\', \'e\', \'b\', \'j\', \'s\']</code>. Appending <code>\'u\'</code> and sorting in place yields <code>[\'b\', \'e\', \'j\', \'m\', \'s\', \'u\', \'z\']</code>.'
  },
  {
    id: 'cs23-q20',
    numberLabel: 'Q20',
    year: '22 Batch · Sep 2023',
    unit: 'File I/O',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Context Manager · MCQ',
    text: 'The objective of the following Python code is to read a file and display its contents on screen, line by line.\n\nWhich of the following statements is/are <strong>correct</strong> about the above Python code?\nI. The code does not have syntax errors.\nII. As a good programming practice, code must be added to close the file.\nIII. An exception could occur at run-time.',
    code: `with open('myfile.txt', 'r') as infile:
    for line in infile:
        print(line , end="")`,
    opts: ['I only', 'III only', 'I and II only', 'I and III only', 'All (I, II and III) are correct.'],
    ans: 3,
    exp: '• I is <strong>correct</strong>: the syntax is valid.<br>• II is <strong>false</strong>: the <code>with</code> context manager automatically closes the file when the block exits.<br>• III is <strong>correct</strong>: e.g., <code>FileNotFoundError</code> can occur at run-time if <code>myfile.txt</code> does not exist.'
  },
  {
    id: 'cs23-q21',
    numberLabel: 'Q21',
    year: '22 Batch · Sep 2023',
    unit: 'Control Flow',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'match-case · MCQ',
    text: "What will be the output of the following Python code, if the input is '5' ?",
    code: `num = int(input('Enter a number: '))
match num:
    case 1: print("One")
    case 2: print("Two")
    case 3 | 5: print("Three")
    case 4 | 5: print("Four")
    case 5: print("Five")
    case _: print("What?")`,
    opts: ['Three', 'Four', 'Five', 'What?', 'An error message or exception'],
    ans: 0,
    exp: 'In Python 3.10+ <code>match</code> statements, only the <strong>first</strong> matching <code>case</code> executes. Since <code>5</code> matches <code>case 3 | 5:</code> first, it prints <strong>Three</strong>.'
  },
  {
    id: 'cs23-q22',
    numberLabel: 'Q22',
    year: '22 Batch · Sep 2023',
    unit: 'Exceptions',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Run-time Exceptions · MCQ',
    text: 'Consider the following Python code.\n\nWhich of the following is <strong>correct</strong> about the code above? Select the most suitable choice.',
    code: `N = int(input('Enter an integer: '))
if (N < 5000):
    p = 2000 / N
print(p)`,
    opts: [
      'Code will get executed without any exceptions.',
      'Code cannot execute as it has syntax errors.',
      'One type of exception could occur at run-time.',
      'Two types of exceptions could occur at run-time.',
      'More than two types of exceptions could occur at run-time.'
    ],
    ans: 4,
    exp: 'At least three types of exceptions can occur at run-time: <code>ValueError</code> (if non-integer input is entered), <code>ZeroDivisionError</code> (if <code>N == 0</code>), and <code>NameError</code> (if <code>N >= 5000</code>, since <code>p</code> is never defined).'
  },
  {
    id: 'cs23-q23',
    numberLabel: 'Q23',
    year: '22 Batch · Sep 2023',
    unit: 'Control Flow',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Nested if-elif-else · MCQ',
    text: "What will be the output of the following Python code, if the input is '100' ?",
    code: `x = float(input('Enter x: '))
if (x >= 50.0):
    k = x / 2
    if (x > 100):
        k = k + 10
    elif (k == 100):
        k = k + 20
    else:
        k = k + 30
else:
    k = x/2 + 40
print(k)`,
    opts: ['60.0', '70,0', '80.0', '90.0', 'An error message or exception'],
    ans: 2,
    exp: 'With <code>x = 100.0</code>, <code>x >= 50.0</code> is True, so <code>k = 100.0 / 2 = 50.0</code>. Then <code>x > 100</code> is False and <code>k == 100</code> is False, so the <code>else</code> branch sets <code>k = 50.0 + 30 = 80.0</code>.'
  },
  {
    id: 'cs23-q24',
    numberLabel: 'Q24',
    year: '22 Batch · Sep 2023',
    unit: 'Loops',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'while Loop Trace · MCQ',
    text: 'What will be the output of the following Python code?',
    code: `number = 1
while (number < 6):
    if (number%3 == 0):
        print(number)
    number += 1`,
    opts: ['1', '2', '3', '6', 'The output will be empty.'],
    ans: 2,
    exp: '<code>number</code> takes values 1, 2, 3, 4, 5. The only value divisible by 3 is <strong>3</strong>.'
  },
  {
    id: 'cs23-q25',
    numberLabel: 'Q25',
    year: '22 Batch · Sep 2023',
    unit: 'Loops',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'range() Sum · MCQ',
    text: 'What will be the output of the following Python code?',
    code: `total = 0
for counter in range(1,11,2):
    total += counter
print(total)`,
    opts: ['0', '55', '25', '30', '66'],
    ans: 2,
    exp: '<code>range(1, 11, 2)</code> generates <code>1, 3, 5, 7, 9</code>. Their sum is $1 + 3 + 5 + 7 + 9 = \\mathbf{25}$.'
  },
  {
    id: 'cs23-q26',
    numberLabel: 'Q26',
    year: '22 Batch · Sep 2023',
    unit: 'Loops',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Nested Loops · MCQ',
    text: 'How many hash (#) symbols will be printed when the following Python code is run?',
    code: `for x in [0, 1, 2, 3]:
    for y in [0, 1, 2, 3]:
        print('#')`,
    opts: ['0', '4', '8', '9', '16'],
    ans: 4,
    exp: 'The outer loop runs 4 times and for each iteration the inner loop runs 4 times, printing $4 \\times 4 = \\mathbf{16}$ hash symbols.'
  },
  {
    id: 'cs23-q27',
    numberLabel: 'Q27',
    year: '22 Batch · Sep 2023',
    unit: 'Loops',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Infinite Loop · MCQ',
    text: 'Select the <strong>most accurate</strong> statement regarding the following Python code.',
    code: `number = 1
total = 1
while (number > 0):
    total += number
    number += 1
print(total)`,
    opts: [
      "The program will enter an infinite loop as ‘number’ starts at 1, is incremented by 1 at each iteration and hence it will always be positive.",
      "The program will enter an infinite loop as ‘total’ starts at 1, is incremented by ‘number’ at each iteration and hence it will always be positive.",
      'The program will not enter an infinite loop.',
      "The program will enter an infinite loop, because it has a ‘while’ loop.",
      'The code has syntax errors.'
    ],
    ans: 0,
    exp: 'The loop condition is <code>number > 0</code>. Since <code>number</code> starts at 1 and increases by 1 on every iteration (and Python integers have arbitrary precision), <code>number > 0</code> always remains True.'
  },
  {
    id: 'cs23-q28',
    numberLabel: 'Q28',
    year: '22 Batch · Sep 2023',
    unit: 'Loops',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'for-else & break · MCQ',
    text: 'Select the <strong>correct</strong> statement regarding the following Python code.',
    code: `for value in range(5):
    print(value)
    if value == 3:
        break
else:
    print('Done!')`,
    opts: [
      "‘Done!’ will never be printed.",
      "‘Done!’ will be printed after 5 iterations.",
      "‘Done!’ will be printed after 3 iterations.",
      "Only ‘Done!’ will be printed.",
      "‘else’ cannot be used with a ‘for’ loop."
    ],
    ans: 0,
    exp: 'The <code>else</code> clause of a <code>for</code> loop only executes if the loop finishes normally without encountering a <code>break</code>. Here <code>break</code> executes when <code>value == 3</code>, so <code>\'Done!\'</code> is never printed.'
  },
  {
    id: 'cs23-q29',
    numberLabel: 'Q29',
    year: '22 Batch · Sep 2023',
    unit: 'Loops',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'continue & break · MCQ',
    text: 'How many asterisk (*) signs will the following Python code print?',
    code: `for value in range(10):
    if value == 3:
        continue
    elif value == 5:
        break
    print('*')`,
    opts: ['1', '2', '3', '4', '5'],
    ans: 3,
    exp: '<code>*</code> is printed for <code>value = 0, 1, 2</code> (3 times); skipped at <code>3</code> via <code>continue</code>; printed at <code>4</code> (4th time); and the loop exits at <code>5</code> via <code>break</code>. Total = <strong>4</strong>.'
  },
  {
    id: 'cs23-q30',
    numberLabel: 'Q30',
    year: '22 Batch · Sep 2023',
    unit: 'Lists',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'list.index() · MCQ',
    text: 'What will be the output of the following Python code?',
    code: `names = ['John', 'James', 'Mike', 'John', 'Steve', 'James']
print(names.index('James'))`,
    opts: ['1', '2', '3', '4', '5'],
    ans: 0,
    exp: '<code>list.index()</code> returns the index of the <strong>first</strong> occurrence of the element. <code>\'James\'</code> first appears at index <strong>1</strong>.'
  },
  {
    id: 'cs23-q31',
    numberLabel: 'Q31',
    year: '22 Batch · Sep 2023',
    unit: 'Lists',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'List Concat, Sort & Slice · MCQ',
    text: 'What will be the output of the following Python code?',
    code: `group1_scores = [60, 54, 32]
group2_scores = [75, 68, 81]

scores = group1_scores + group2_scores
scores.sort()

print(scores[:2])`,
    opts: [
      '<code>[60, 54]</code>',
      '<code>[75, 68]</code>',
      '<code>[32, 54]</code>',
      '<code>[54, 60]</code>',
      '<code>[135, 122]</code>'
    ],
    ans: 2,
    exp: 'Concatenating gives <code>[60, 54, 32, 75, 68, 81]</code>. Sorting gives <code>[32, 54, 60, 68, 75, 81]</code>. The slice <code>scores[:2]</code> returns the first two elements: <code>[32, 54]</code>.'
  },
  {
    id: 'cs23-q32',
    numberLabel: 'Q32',
    year: '22 Batch · Sep 2023',
    unit: 'Strings',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'str.find() · MCQ',
    text: 'What will be the output of the following Python code?',
    code: `line = 'The weather is fine in Sri Lanka today!'
pos = line.find('in')
print(pos)`,
    opts: ['16', '17', '24', 'True', 'The output will be empty.'],
    ans: 0,
    exp: '<code>find(\'in\')</code> finds the first occurrence of substring <code>\'in\'</code>, which is inside <code>\'fine\'</code> starting at index <strong>16</strong> (0-based).'
  },
  {
    id: 'cs23-q33',
    numberLabel: 'Q33',
    year: '22 Batch · Sep 2023',
    unit: 'Strings',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Negative Slicing · MCQ',
    text: 'What will be the output of the following Python code?',
    code: `first_value = '6246'
second_value = '3688'
new_value = first_value + second_value
print(new_value[:-5])`,
    opts: ['246', '3688', '6246', '688', '624'],
    ans: 4,
    exp: '<code>new_value</code> is <code>\'62463688\'</code> (length 8). The slice <code>[:-5]</code> excludes the last 5 characters (<code>\'63688\'</code>), leaving <strong>624</strong>.'
  },
  {
    id: 'cs23-q34',
    numberLabel: 'Q34',
    year: '22 Batch · Sep 2023',
    unit: 'Strings & Loops',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'String Loop Trace · MCQ',
    text: 'What will be the output of the following Python code?',
    code: `input_str = 'excellent'
output_str = ''
for char in input_str:
    if char == 'n':
        break
    if char == 'e':
        continue
    output_str += char
print(output_str)`,
    opts: ['eee', 'ent', 'nt', 'xcll', 'Error message.'],
    ans: 3,
    exp: 'Iterating through <code>\'excellent\'</code>: <code>\'e\'</code> is skipped, <code>\'x\'</code> and <code>\'c\'</code> are appended, <code>\'e\'</code> is skipped, <code>\'l\'</code> and <code>\'l\'</code> are appended, <code>\'e\'</code> is skipped, and <code>\'n\'</code> triggers <code>break</code>. Output: <strong>xcll</strong>.'
  },
  {
    id: 'cs23-q35',
    numberLabel: 'Q35',
    year: '22 Batch · Sep 2023',
    unit: 'Strings',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'str.find() & Slicing · MCQ',
    text: 'What will be the output of the following Python code?',
    code: `input_str = 'From allen.stuart@abc.com Sat Jan 5 2008'
at_pos = input_str.find('@')
sp_pos = input_str.find(' ', at_pos)
print(input_str[at_pos+1:sp_pos])`,
    opts: ['abc', 'abc.com', 'allen.stuart', 'allen.stuart@', '@abc.com'],
    ans: 1,
    exp: '<code>at_pos</code> is the index of <code>\'@\'</code> and <code>sp_pos</code> is the index of the first space after <code>\'@\'</code>. Slicing from <code>at_pos + 1</code> up to <code>sp_pos</code> extracts the domain: <strong>abc.com</strong>.'
  },
  {
    id: 'cs23-q36',
    numberLabel: 'Q36',
    year: '22 Batch · Sep 2023',
    unit: 'String Formatting',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'printf Formatting · MCQ',
    text: 'What will be the output of the following Python code?',
    code: `print("%5.2f"%(456332.548))`,
    opts: ['56332', '56332.55', '56332.54', '456332.54', '456332.55'],
    ans: 4,
    exp: 'In <code>%5.2f</code>, <code>5</code> is the <em>minimum</em> field width (never truncates digits before the decimal point) and <code>.2</code> rounds to 2 decimal places. Thus <code>456332.548</code> formats as <strong>456332.55</strong>.'
  },
  {
    id: 'cs23-q37',
    numberLabel: 'Q37',
    year: '22 Batch · Sep 2023',
    unit: 'Loops & Strings',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Pattern Output · MCQ',
    text: 'What will be the output of the following Python code?',
    code: `for i in range(4,0,-1):
    print(str(i)*i)`,
    opts: [
      '4444<br>333<br>22<br>1',
      '333<br>22<br>1',
      'iii<br>ii<br>i',
      '1<br>22<br>333<br>4444',
      '1<br>22<br>333'
    ],
    ans: 0,
    exp: '<code>range(4, 0, -1)</code> produces <code>4, 3, 2, 1</code>. For each <code>i</code>, <code>str(i) * i</code> repeats the digit <code>i</code> times, printing <code>4444</code>, <code>333</code>, <code>22</code>, <code>1</code> on separate lines.'
  },
  {
    id: 'cs23-q38',
    numberLabel: 'Q38',
    year: '22 Batch · Sep 2023',
    unit: 'Functions',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Mutable Arguments · MCQ',
    text: 'What will be the output of the following Python code?',
    code: `def modify_list(items):
    items.append(4)
    items = [10, 20, 30]

numbers = [1, 2, 3]
modify_list(numbers)
print(numbers)`,
    opts: [
      '<code>[1, 2, 3]</code>',
      '<code>[10, 20, 30]</code>',
      '<code>[1, 2, 3, 4]</code>',
      '<code>[4]</code>',
      '<code>[1, 2, 3, 4, 10, 20, 30]</code>'
    ],
    ans: 2,
    exp: '<code>items.append(4)</code> mutates the list referenced by <code>numbers</code> in place to <code>[1, 2, 3, 4]</code>. The subsequent <code>items = [10, 20, 30]</code> only rebinds the local parameter <code>items</code>, leaving <code>numbers</code> as <code>[1, 2, 3, 4]</code>.'
  },
  {
    id: 'cs23-q39',
    numberLabel: 'Q39',
    year: '22 Batch · Sep 2023',
    unit: 'Functions',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Immutable Arguments · MCQ',
    text: 'What will be the output of the following Python code?',
    code: `def modify_string(s):
    s += " World"
    s = "Hello Universe"

text = "Hello"
modify_string(text)
print(text)`,
    opts: ['Hello', 'Hello World', 'Hello Universe', 'World', 'Universe'],
    ans: 0,
    exp: 'Strings are immutable in Python. Both <code>s += " World"</code> and <code>s = "Hello Universe"</code> rebind the local parameter <code>s</code> without modifying the caller’s <code>text</code>, so it prints <strong>Hello</strong>.'
  },
  {
    id: 'cs23-q40',
    numberLabel: 'Q40',
    year: '22 Batch · Sep 2023',
    unit: 'Functions',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Missing Argument · MCQ',
    text: 'What will be the output of the following Python code?',
    code: `def greet(name):
    return "Hello, " + name

print(greet())`,
    opts: ['Hello,', 'Hello, None', 'Error message', 'Hello, User', 'The output will be empty'],
    ans: 2,
    exp: '<code>greet</code> requires one positional argument <code>name</code> (with no default value). Calling <code>greet()</code> with no arguments raises a <code>TypeError</code>.'
  },
  {
    id: 'cs23-q41',
    numberLabel: 'Q41',
    year: '22 Batch · Sep 2023',
    unit: 'Functions',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Keyword Arguments · MCQ',
    text: 'What will be the output of the following Python code?',
    code: `def display_info(name, age):
    return f"{name} is {age} years old."

print(display_info(age=25, name="John"))`,
    opts: [
      'John is 25 years old.',
      '25 is John years old.',
      'John is years old.',
      '25 is years old.',
      'Error message'
    ],
    ans: 0,
    exp: 'Keyword arguments bind by parameter name regardless of order: <code>name="John"</code> and <code>age=25</code>, producing <strong>John is 25 years old.</strong>'
  },
  {
    id: 'cs23-q42',
    numberLabel: 'Q42',
    year: '22 Batch · Sep 2023',
    unit: 'Functions',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Variadic *args · MCQ',
    text: 'What will be the output of the following Python code?',
    code: `def sum_numbers(*args):
    return sum(args)

print(sum_numbers(1, 2, 3, 4, 5))`,
    opts: ['5', '10', '15', '20', '25'],
    ans: 2,
    exp: '<code>*args</code> collects the positional arguments into the tuple <code>(1, 2, 3, 4, 5)</code>, and <code>sum(args)</code> returns $1 + 2 + 3 + 4 + 5 = \\mathbf{15}$.'
  },
  {
    id: 'cs23-q43',
    numberLabel: 'Q43',
    year: '22 Batch · Sep 2023',
    unit: 'Scope',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Local vs Global Scope · MCQ',
    text: 'What will be the output of the following Python code?',
    code: `total = 0

def add_numbers(a, b):
    total = a + b
    return total

add_numbers(5, 10)
print(total)`,
    opts: ['0', '5', '10', '15', '20'],
    ans: 0,
    exp: 'Without a <code>global total</code> declaration, <code>total = a + b</code> inside <code>add_numbers</code> creates a local variable. The global <code>total</code> remains <strong>0</strong>.'
  },
  {
    id: 'cs23-q44',
    numberLabel: 'Q44',
    year: '22 Batch · Sep 2023',
    unit: 'Data Representation',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'LSB & MSB · MCQ',
    text: 'Which of the following statements is <strong>correct</strong> regarding the Least Significant Bit (LSB) and Most Significant Bit (MSB) in a binary number?',
    opts: [
      'The MSB is always on the rightmost side.',
      'The LSB has the highest value in the binary number.',
      "The MSB determines the sign of a number in two's complement representation.",
      'The LSB is always 0.',
      'Both LSB and MSB cannot be 1 at the same time.'
    ],
    ans: 2,
    exp: "In two's complement representation, the MSB (leftmost bit) is the sign bit: <code>0</code> for non-negative numbers and <code>1</code> for negative numbers."
  },
  {
    id: 'cs23-q45',
    numberLabel: 'Q45',
    year: '22 Batch · Sep 2023',
    unit: 'Data Representation',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Binary Fractions · MCQ',
    text: 'Which is the <strong>correct</strong> binary representation of the decimal fraction $0.375_{10}$?',
    opts: ['$0.0011_2$', '$0.011_2$', '$0.1011_2$', '$0.0110_2$', 'None of the above'],
    ans: 1,
    exp: '$0.375 = \\frac{3}{8} = 0 \\cdot 2^{-1} + 1 \\cdot 2^{-2} + 1 \\cdot 2^{-3} = \\mathbf{0.011_2}$.'
  },
  {
    id: 'cs23-q46',
    numberLabel: 'Q46',
    year: '22 Batch · Sep 2023',
    unit: 'Data Representation',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Binary Division · MCQ',
    text: 'What is the result of dividing the binary number $1110_2$ by $10_2$, in binary representation?',
    opts: ['$101_2$', '$110_2$', '$111_2$', '$1001_2$', 'None of the above'],
    ans: 2,
    exp: 'Dividing by $10_2$ (which is $2_{10}$) shifts right by 1 bit: $1110_2 \\div 10_2 = \\mathbf{111_2}$ ($14 \\div 2 = 7$).'
  },
  {
    id: 'cs23-q47',
    numberLabel: 'Q47',
    year: '22 Batch · Sep 2023',
    unit: 'Data Representation',
    section: 'CS1033 · Multiple Choice',
    layoutTag: "Two's Complement · MCQ",
    text: "Which of the following is the <strong>correct</strong> 8-bit two's complement representation of $-27_{10}$?",
    opts: ['11100101', '01100101', '00011011', '10011011', 'None of the above'],
    ans: 0,
    exp: '$+27_{10} = 00011011_2$. Invert all bits to get $11100100_2$, then add $1$ to obtain <strong>11100101</strong>.'
  },
  {
    id: 'cs23-q48',
    numberLabel: 'Q48',
    year: '22 Batch · Sep 2023',
    unit: 'Character Encoding',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'chr() & ord() · MCQ',
    text: "Consider the following Python functions and their descriptions:\n<code>chr()</code>: Converts an integer to its corresponding Unicode character.\n<code>ord()</code>: Returns the integer representation of a given Unicode character.\n<code>str()</code>: Converts a specified value into a string representation.\n\nWhich one of the following Python expressions will return the character <code>'p'</code>?",
    opts: [
      "<code>ord(chr('q') - 1)</code>",
      "<code>chr(ord('q') - 1)</code>",
      "<code>str(chr('q') - 1)</code>",
      "<code>ord(chr('q') + 1)</code>",
      "<code>chr(ord('q') + 1)</code>"
    ],
    ans: 1,
    exp: "<code>ord('q')</code> returns the code point of <code>'q'</code> (113). Subtracting 1 gives 112, and <code>chr(112)</code> returns <code>'p'</code>."
  },
  {
    id: 'cs23-q49',
    numberLabel: 'Q49',
    year: '22 Batch · Sep 2023',
    unit: 'Data Representation',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'IEEE 754 Single Precision · MCQ',
    text: 'How can the number $0.15625_{10}$ be represented in the IEEE single-precision format?',
    opts: [
      'Sign bit: 0, Exponent: 01111100, Mantissa: 01000000000000000000000',
      'Sign bit: 0, Exponent: 01111100, Mantissa: 10000000000000000000000',
      'Sign bit: 1, Exponent: 01111100, Mantissa: 01000000000000000000000',
      'Sign bit: 0, Exponent: 10000011, Mantissa: 01000000000000000000000',
      'Sign bit: 0, Exponent: 01111100, Mantissa: 00100000000000000000000'
    ],
    ans: 0,
    exp: '$0.15625 = \\frac{5}{32} = 0.00101_2 = 1.01_2 \\times 2^{-3}$.<br>• Sign bit: <code>0</code> (positive)<br>• Biased exponent: $-3 + 127 = 124 = \\text{01111100}_2$<br>• Mantissa (fractional part after leading 1): <code>01000000000000000000000</code>.'
  },
  {
    id: 'cs23-q50',
    numberLabel: 'Q50',
    year: '22 Batch · Sep 2023',
    unit: 'Recursion',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code Completion · List Reversal',
    text: 'Consider the following Python code, where line X is to be completed.\n\nFor the output to be <code>[9, 8, 7, 6, 5, 4, 3, 2, 1, 0]</code>, line X should be which of the following?',
    code: `L1=[0,1,2,3,4,5,6,7,8,9]
def func(L,i,j):
    if i < j:
        tmp = L[i]
        L[i] = L[j]
        L[j] = tmp
        ............. # line X

func(L1, 0, len(L1)-1)
print(L1)`,
    opts: [
      '<code>func(L,i+1,j-1)</code>',
      '<code>func(L,i,j)</code>',
      '<code>func(L,i-1,j+1)</code>',
      '<code>func(L[i:j],i+1,j-1)</code>',
      '<code>func(L,j,i)</code>'
    ],
    ans: 0,
    exp: 'After swapping <code>L[i]</code> and <code>L[j]</code>, we move inward by incrementing <code>i</code> and decrementing <code>j</code>: <code>func(L,i+1,j-1)</code>.'
  },
  {
    id: 'cs23-q51',
    numberLabel: 'Q51',
    year: '22 Batch · Sep 2023',
    unit: 'Recursion',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code Completion · Palindrome',
    text: 'Consider the following Python code, where line Y is to be completed.\n\nFor the output to be True, True and False, line Y should contain which of the following?',
    code: `L1=['r','a','c','e','c','a','r']
L2=['n','o','o','n']
L3=['n','e','o','n']
def func(L):
    if L != []:
        if L[0] != L[-1]:
            return False
        else:
            return ........   # line Y
    else:
        return True;

print(func(L1))
print(func(L2))
print(func(L3))`,
    opts: [
      '<code>func(L[0:1])</code>',
      '<code>func(L[1:1])</code>',
      '<code>func(L[0:-1])</code>',
      '<code>func(L[1:-1])</code>',
      '<code>func(L[-1:1])</code>'
    ],
    ans: 3,
    exp: 'Once the first and last elements match, we recursively check the sublist with both ends removed: <code>func(L[1:-1])</code>.'
  },
  {
    id: 'cs23-q52',
    numberLabel: 'Q52',
    year: '22 Batch · Sep 2023',
    unit: 'Loops & Lists',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code Completion · Maximum',
    text: 'Consider the following Python code, where line Z is to be completed.\n\nFor the output to be 29, line Z should contain which of the following?',
    code: `L1 = [3, 7, 2, 13, 5, 19, 11, 29, 17, 23]
def func(L):
    x = L[0]
    for .........:        # line Z
        if x < y:
            x = y
    return x

print(func(L1))`,
    opts: ['<code>x in L</code>', '<code>y in L</code>', '<code>x in L[i]</code>', '<code>y in L[i]</code>', '<code>x in y</code>'],
    ans: 1,
    exp: '<code>x</code> holds the running maximum and is compared against each element <code>y</code> in <code>L</code>, so line Z must be <code>y in L</code>.'
  },
  {
    id: 'cs23-q53',
    numberLabel: 'Q53',
    year: '22 Batch · Sep 2023',
    unit: 'Loops & Lists',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code Completion · enumerate()',
    text: 'Consider the following Python code, where line X is to be completed.\n\nFor the output to be <code>0 Q|1 W|2 E|3 R|4 T|5 Y|</code>, line X should contain which of the following?',
    code: `L1 = ['Q','W','E','R','T','Y']

def func(L):
    for ............:     # line X
        print(i, x, end='|')

func(L1)`,
    opts: [
      '<code>i in L</code>',
      '<code>i in range(len(L))</code>',
      '<code>x in range(len(L))</code>',
      '<code>i,x in L</code>',
      '<code>i,x in enumerate(L)</code>'
    ],
    ans: 4,
    exp: '<code>enumerate(L)</code> yields <code>(index, element)</code> pairs, unpacking into <code>i, x</code>.'
  },
  {
    id: 'cs23-q54',
    numberLabel: 'Q54',
    year: '22 Batch · Sep 2023',
    unit: 'Data Structures',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'ADT Stack (1/2)',
    sharedGroupId: 'cs23_2023_stack_adt',
    sharedTitle: 'Questions 54–55 · ADT Class (Stack)',
    sharedContext: STACK_ADT_SHARED_CONTEXT,
    sharedCode: STACK_ADT_SHARED_CODE,
    text: 'In the above code, to create an empty list with "size" number of elements, the line Y should be which of the following?',
    opts: [
      '<code>self.buf = new [size]</code>',
      '<code>self.buf = new [None * size]</code>',
      '<code>self.buf = [None]*size</code>',
      '<code>self.buf = (size +1)*[None]</code>',
      '<code>self.buf = [None * size]</code>'
    ],
    ans: 2,
    exp: 'In Python, <code>[None] * size</code> creates a list of length <code>size</code> initialized with <code>None</code>.'
  },
  {
    id: 'cs23-q55',
    numberLabel: 'Q55',
    year: '22 Batch · Sep 2023',
    unit: 'Data Structures',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'ADT Stack (2/2)',
    sharedGroupId: 'cs23_2023_stack_adt',
    sharedTitle: 'Questions 54–55 · ADT Class (Stack)',
    sharedContext: STACK_ADT_SHARED_CONTEXT,
    sharedCode: STACK_ADT_SHARED_CODE,
    text: 'In the above code, the class <code>ADT</code> declared in line X is a data structure with the behavior of which of the following?',
    opts: ['FIFO', 'LIFO', 'LILO', 'Sequential access from start', 'Sequential access from end'],
    ans: 1,
    exp: '<code>put()</code> writes at <code>self.ptr</code> and increments <code>self.ptr</code>; <code>get()</code> decrements <code>self.ptr</code> first and returns the most recently inserted element — Last-In, First-Out (<strong>LIFO</strong>, i.e., a Stack).'
  },
  {
    id: 'cs23-q56',
    numberLabel: 'Q56',
    year: '22 Batch · Sep 2023',
    unit: 'Data Structures',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'ADT Queue (1/2)',
    sharedGroupId: 'cs23_2023_queue_adt',
    sharedTitle: 'Questions 56–57 · ADT Class (Queue)',
    sharedContext: QUEUE_ADT_SHARED_CONTEXT,
    sharedCode: QUEUE_ADT_SHARED_CODE,
    text: 'In the above code, for the class <code>ADT</code> declared in line X to behave as a queue data structure, the line Y should be which of the following?',
    opts: [
      '<code>self.buf[i] = self.buf[i+1]</code>',
      '<code>self.buf[i+1] = self.buf[i]</code>',
      '<code>self.buf[i-1] = self.buf[i]</code>',
      '<code>self.buf[i] = self.buf[i-1]</code>',
      '<code>self.buf[5-i] = None</code>'
    ],
    ans: 0,
    exp: 'After removing the front item <code>self.buf[0]</code>, the remaining elements must be shifted one position to the left: <code>self.buf[i] = self.buf[i+1]</code>.'
  },
  {
    id: 'cs23-q57',
    numberLabel: 'Q57',
    year: '22 Batch · Sep 2023',
    unit: 'Data Structures',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'ADT Queue (2/2)',
    sharedGroupId: 'cs23_2023_queue_adt',
    sharedTitle: 'Questions 56–57 · ADT Class (Queue)',
    sharedContext: QUEUE_ADT_SHARED_CONTEXT,
    sharedCode: QUEUE_ADT_SHARED_CODE,
    text: 'In the above code, for the class <code>ADT</code> declared in line X to behave as a queue data structure, the line Z should be which of the following?',
    opts: [
      '<code>self.buf[0] = val</code>',
      '<code>self.buf[4] = val</code>',
      '<code>self.buf[self.ptr - 1] = val</code>',
      '<code>self.buf[self.ptr] = val</code>',
      '<code>self.buf[self.ptr+1] = val</code>'
    ],
    ans: 3,
    exp: 'New items are enqueued at the next free index <code>self.ptr</code> before incrementing <code>self.ptr</code>: <code>self.buf[self.ptr] = val</code>.'
  },
  {
    id: 'cs23-q58',
    numberLabel: 'Q58',
    year: '22 Batch · Sep 2023',
    unit: 'Searching',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Binary Search (1/3)',
    sharedGroupId: 'cs23_2023_bsearch',
    sharedTitle: 'Questions 58–60 · Binary Search',
    sharedContext: BSEARCH_SHARED_CONTEXT,
    sharedCode: BSEARCH_SHARED_CODE,
    text: 'In the above code, for the output of print statements to be True and False, the line P should be which of the following?',
    opts: [
      '<code>k = (i+j)/2</code>',
      '<code>k = (i+j)%2</code>',
      '<code>k = (i+j)//2</code>',
      '<code>k = (i+(j-1))/2</code>',
      '<code>k = (i+(j-1))//2</code>'
    ],
    ans: 2,
    exp: 'The midpoint index must be an integer, computed with integer floor division: <code>k = (i+j)//2</code>.'
  },
  {
    id: 'cs23-q59',
    numberLabel: 'Q59',
    year: '22 Batch · Sep 2023',
    unit: 'Searching',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Binary Search (2/3)',
    sharedGroupId: 'cs23_2023_bsearch',
    sharedTitle: 'Questions 58–60 · Binary Search',
    sharedContext: BSEARCH_SHARED_CONTEXT,
    sharedCode: BSEARCH_SHARED_CODE,
    text: 'In the above code, for the output of print statements to be True and False, the line Q should contain which of the following?',
    opts: [
      '<code>func(L,i+1,k-1,v)</code>',
      '<code>func(L,i+1,k+1,v)</code>',
      '<code>func(L,i,k,v)</code>',
      '<code>func(L,i,k+1,v)</code>',
      '<code>func(L,i,k-1,v)</code>'
    ],
    ans: 4,
    exp: 'When <code>v < L[k]</code>, search the left half excluding <code>k</code>: <code>func(L,i,k-1,v)</code>.'
  },
  {
    id: 'cs23-q60',
    numberLabel: 'Q60',
    year: '22 Batch · Sep 2023',
    unit: 'Searching',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Binary Search (3/3)',
    sharedGroupId: 'cs23_2023_bsearch',
    sharedTitle: 'Questions 58–60 · Binary Search',
    sharedContext: BSEARCH_SHARED_CONTEXT,
    sharedCode: BSEARCH_SHARED_CODE,
    text: 'In the above code, for the output of print statements to be True and False, the line R should contain which of the following?',
    opts: [
      '<code>func(L,k-1,j-1,v)</code>',
      '<code>func(L,k+1,j-1,v)</code>',
      '<code>func(L,k,j,v)</code>',
      '<code>func(L,k-1,j,v)</code>',
      '<code>func(L,k+1,j,v)</code>'
    ],
    ans: 4,
    exp: 'When <code>v > L[k]</code>, search the right half excluding <code>k</code>: <code>func(L,k+1,j,v)</code>.'
  },
  {
    id: 'cs23-q61',
    numberLabel: 'Q61',
    year: '22 Batch · Sep 2023',
    unit: 'Recursion',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code Completion · Euclidean GCD',
    text: 'Consider the following Python code, where line X is to be completed.\n\nFor the output to be 6 and 15, line X should contain which of the following?',
    code: `def func(p,q):
    if q == 0:
        return p
    else:
        return ............ # line X

print(func(18,24))
print(func(15,30))`,
    opts: [
      '<code>func(p, p // q)</code>',
      '<code>func(p, p % q)</code>',
      '<code>func(q, p // q)</code>',
      '<code>func(q, p % q)</code>',
      '<code>func(q, q % p)</code>'
    ],
    ans: 3,
    exp: 'Euclidean algorithm for GCD: $\\gcd(p, q) = \\gcd(q, p \\bmod q)$, so line X is <code>func(q, p % q)</code>. This gives $\\gcd(18, 24) = 6$ and $\\gcd(15, 30) = 15$.'
  },
  {
    id: 'cs23-q62',
    numberLabel: 'Q62',
    year: '22 Batch · Sep 2023',
    unit: 'Tuples',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Tuple Unpacking · MCQ',
    text: 'Consider the following Python code, where line Y is to be completed.\n\nFor the output to be 36, line Y should contain which of the following?',
    code: `L = ((2,3),(8,9))
def func(L):
    ......................        # line Y
    return (x1-x2)*(y1-y2)

print(func(L))`,
    opts: [
      '<code>L[0]=x1,y1; L[1]=x2,y2</code>',
      '<code>(x1,y1); (x2,y2) = L</code>',
      '<code>x1,y1 = L[0]; x2,y2 = L[1]</code>',
      '<code>x1 = L[0,0]; y1 = L[0,1]; x2 = L[1,0]; y2 = L[1,1]</code>',
      '<code>x1,y1 = l[0,0],l[0,1]; x2,y2 = l[1,0],l[1,1]</code>'
    ],
    ans: 2,
    exp: '<code>x1,y1 = L[0]; x2,y2 = L[1]</code> unpacks <code>(2, 3)</code> and <code>(8, 9)</code>, giving $(2 - 8)(3 - 9) = (-6)(-6) = \\mathbf{36}$.'
  },
  {
    id: 'cs23-q63',
    numberLabel: 'Q63',
    year: '22 Batch · Sep 2023',
    unit: 'Sorting',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Quick Sort (1/4)',
    sharedGroupId: 'cs23_2023_quicksort',
    sharedTitle: 'Questions 63–66 · Quick Sort',
    sharedContext: QUICKSORT_SHARED_CONTEXT,
    sharedCode: QUICKSORT_SHARED_CODE,
    text: 'In the above code, what computation <strong>cannot</strong> be used at line P to select the pivot element?',
    opts: [
      '<code>pivot = size</code>',
      '<code>pivot = size // 2</code>',
      '<code>pivot = size % 2</code>',
      '<code>pivot = size % (size // 2)</code>',
      '<code>pivot = (size // 2) % size</code>'
    ],
    ans: 0,
    exp: 'Valid indices for <code>data</code> of length <code>size</code> are <code>0</code> to <code>size - 1</code>. Setting <code>pivot = size</code> causes an <code>IndexError</code> when evaluating <code>data[pivot]</code>.'
  },
  {
    id: 'cs23-q64',
    numberLabel: 'Q64',
    year: '22 Batch · Sep 2023',
    unit: 'Sorting',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Quick Sort (2/4)',
    sharedGroupId: 'cs23_2023_quicksort',
    sharedTitle: 'Questions 63–66 · Quick Sort',
    sharedContext: QUICKSORT_SHARED_CONTEXT,
    sharedCode: QUICKSORT_SHARED_CODE,
    text: 'In the above code, to achieve the conquer part of the divide-and-conquer paradigm used by the Quick Sort algorithm, line Q should be which of the following?',
    opts: [
      '<code>quicksort(ldata, size); quicksort(gdata, size)</code>',
      '<code>quicksort(ldata, lsize); quicksort(gdata, gsize)</code>',
      '<code>quicksort(ldata, lsize); quicksort(edata, esize); quicksort(gdata, gsize)</code>',
      '<code>quicksort(ldata, size); quicksort(edata, size); quicksort(gdata, size)</code>',
      '<code>quicksort(ldata, lsize+esize); quicksort(gdata, esize+gsize)</code>'
    ],
    ans: 1,
    exp: 'All elements in <code>edata</code> are already equal to the pivot (so sorting <code>edata</code> is unnecessary and would recurse infinitely if <code>esize >= 2</code>). Only <code>ldata</code> and <code>gdata</code> are recursively sorted with their respective sizes.'
  },
  {
    id: 'cs23-q65',
    numberLabel: 'Q65',
    year: '22 Batch · Sep 2023',
    unit: 'Sorting',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Quick Sort (3/4)',
    sharedGroupId: 'cs23_2023_quicksort',
    sharedTitle: 'Questions 63–66 · Quick Sort',
    sharedContext: QUICKSORT_SHARED_CONTEXT,
    sharedCode: QUICKSORT_SHARED_CODE,
    text: 'In the above code, to achieve the combining of sorted sublists by the Quick Sort algorithm, line R should be which of the following?',
    opts: [
      '<code>data[i] = edata[i]</code>',
      '<code>data[esize+i] = edata[i]</code>',
      '<code>data[gsize+i] = edata[i]</code>',
      '<code>data[lsize+i] = edata[i]</code>',
      '<code>data[lsize+esize+i] = edata[i]</code>'
    ],
    ans: 3,
    exp: '<code>ldata</code> occupies indices <code>0 .. lsize - 1</code>, so <code>edata</code> is copied starting at index <code>lsize</code>: <code>data[lsize+i] = edata[i]</code>.'
  },
  {
    id: 'cs23-q66',
    numberLabel: 'Q66',
    year: '22 Batch · Sep 2023',
    unit: 'Sorting',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Quick Sort (4/4)',
    sharedGroupId: 'cs23_2023_quicksort',
    sharedTitle: 'Questions 63–66 · Quick Sort',
    sharedContext: QUICKSORT_SHARED_CONTEXT,
    sharedCode: QUICKSORT_SHARED_CODE,
    text: 'In the above code, to achieve the combining of sorted sublists by the Quick Sort algorithm, line S should be which of the following?',
    opts: [
      '<code>data[i] = gdata[i]</code>',
      '<code>data[esize+i] = gdata[i]</code>',
      '<code>data[gsize+i] = gdata[i]</code>',
      '<code>data[lsize+i] = gdata[i]</code>',
      '<code>data[lsize+esize+i] = gdata[i]</code>'
    ],
    ans: 4,
    exp: '<code>gdata</code> is placed after both <code>ldata</code> and <code>edata</code>, starting at index <code>lsize + esize</code>: <code>data[lsize+esize+i] = gdata[i]</code>.'
  },
  {
    id: 'cs23-q67',
    numberLabel: 'Q67',
    year: '22 Batch · Sep 2023',
    unit: 'Sorting',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Merge Sort (1/3)',
    sharedGroupId: 'cs23_2023_mergesort',
    sharedTitle: 'Questions 67–69 · Merge Sort',
    sharedContext: MERGESORT_SHARED_CONTEXT,
    sharedCode: MERGESORT_SHARED_CODE,
    text: 'In the above code, for the Merge Sort algorithm to reach a trivially solvable problem status, line X should contain which of the following?',
    opts: [
      '<code>(start + 1) &lt; 2</code>',
      '<code>(end - start) &lt; 2</code>',
      '<code>(end – start + 1) &lt; 2</code>',
      '<code>(end + 1) &lt; 2</code>',
      '<code>end &lt; 2</code>'
    ],
    ans: 2,
    exp: 'The number of elements in the inclusive range <code>[start, end]</code> is <code>end - start + 1</code>. A subarray is trivially sorted when it has fewer than 2 elements: <code>(end - start + 1) &lt; 2</code>.'
  },
  {
    id: 'cs23-q68',
    numberLabel: 'Q68',
    year: '22 Batch · Sep 2023',
    unit: 'Sorting',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Merge Sort (2/3)',
    sharedGroupId: 'cs23_2023_mergesort',
    sharedTitle: 'Questions 67–69 · Merge Sort',
    sharedContext: MERGESORT_SHARED_CONTEXT,
    sharedCode: MERGESORT_SHARED_CODE,
    text: 'In the above code, for the correct initialization of the array content access indices used in merge function, line Y should be which of the following?',
    opts: [
      '<code>i = start; j = mid</code>',
      '<code>i = start; j = mid + 1</code>',
      '<code>i = 0; j = 0</code>',
      '<code>i = 0; j = mid</code>',
      '<code>i = mid - start; j = end - mid</code>'
    ],
    ans: 1,
    exp: 'The left half is <code>data[start..mid]</code> and the right half is <code>data[mid+1..end]</code>, so <code>i = start; j = mid + 1</code>.'
  },
  {
    id: 'cs23-q69',
    numberLabel: 'Q69',
    year: '22 Batch · Sep 2023',
    unit: 'Sorting',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Merge Sort (3/3)',
    sharedGroupId: 'cs23_2023_mergesort',
    sharedTitle: 'Questions 67–69 · Merge Sort',
    sharedContext: MERGESORT_SHARED_CONTEXT,
    sharedCode: MERGESORT_SHARED_CODE,
    text: 'In the above code, to correctly complete the merging of arrays in the merge function, line Z should be which of the following?',
    opts: [
      '<code>data[start + k] = temp[k]</code>',
      '<code>data[mid + k] = temp[k]</code>',
      '<code>data[k] = temp[k]</code>',
      '<code>data[mid – start + k] = temp[k]</code>',
      '<code>data[end – mid + k] = temp[k]</code>'
    ],
    ans: 0,
    exp: '<code>temp</code> holds the merged elements for indices <code>start .. end</code>, so element <code>temp[k]</code> is written back to <code>data[start + k]</code>.'
  },
  {
    id: 'cs23-q70',
    numberLabel: 'Q70',
    year: '22 Batch · Sep 2023',
    unit: 'Computer Architecture',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'CPU Registers · MCQ',
    text: 'Which of the following CPU registers are accessed during the execution of every instruction?',
    opts: [
      'Program counter',
      'General purpose registers',
      'Accumulator',
      'Flags register',
      'Cache register'
    ],
    ans: 0,
    exp: 'The Program Counter (PC) holds the address of the next instruction and is read and incremented during every instruction’s fetch cycle.'
  },
  {
    id: 'cs23-q71',
    numberLabel: 'Q71',
    year: '22 Batch · Sep 2023',
    unit: 'Computer Architecture',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'System Components · MCQ',
    text: 'Which of the following is not an essential component of a computer system?',
    opts: ['System bus', 'Read-only memory', 'Keyboard', 'Output devices', 'Central Processing Unit'],
    ans: 2,
    exp: 'A keyboard is a specific type of input peripheral and is not required in all computer systems (e.g., embedded systems or servers).'
  },
  {
    id: 'cs23-q72',
    numberLabel: 'Q72',
    year: '22 Batch · Sep 2023',
    unit: 'Computer Architecture',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Embedded Systems · MCQ',
    text: 'Which of the following terms is the best to identify computers that are used to control other equipment?',
    opts: ['Mini computers', 'IoT devices', 'Hidden computers', 'Arduino computers', 'None of the above'],
    ans: 2,
    exp: 'Embedded computers dedicated to controlling other equipment (appliances, vehicles, industrial machinery) are also referred to as <strong>hidden computers</strong>.'
  },
  {
    id: 'cs23-q73',
    numberLabel: 'Q73',
    year: '22 Batch · Sep 2023',
    unit: 'Computer Architecture',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'von Neumann Architecture · MCQ',
    text: 'Which of the following is <strong>correct</strong>, according to the von Neumann architecture?',
    opts: [
      "Processor’s clock speed is the only parameter that determines its throughput.",
      'Processor can fetch and execute instructions from input devices.',
      'Processor is the only device in a computer that can process data.',
      'Processor can read and write to the memory at the same time.',
      'CPU registers have unique memory addresses.'
    ],
    ans: 2,
    exp: 'In the von Neumann architecture, the CPU (processor) is the sole processing unit. Instructions are fetched from memory (not input devices), a single shared bus prevents simultaneous memory read/write, throughput depends on both clock speed and CPI, and CPU registers do not have main-memory addresses.'
  },
  {
    id: 'cs23-q74',
    numberLabel: 'Q74',
    year: '22 Batch · Sep 2023',
    unit: 'Computer Architecture',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'CPU Instructions · MCQ',
    text: 'Which of the following statements is <strong>correct</strong> about CPU instructions?',
    opts: [
      'Some instructions do not require an OPCODE component.',
      'Every instruction has an Operand component.',
      'The OPCODE component of the instruction is always fetched first.',
      'An instruction has only one operand component.',
      'Address is part of the instruction.'
    ],
    ans: 2,
    exp: 'Every instruction must have an OPCODE, and the CPU always fetches the OPCODE first so it can decode the instruction and know how many operands (if any) to fetch next.'
  },
  {
    id: 'cs23-q75',
    numberLabel: 'Q75',
    year: '22 Batch · Sep 2023',
    unit: 'Computer Architecture',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'CPU Throughput · MCQ',
    text: "Which of the following affects the CPU’s throughput?",
    opts: ['Clock speed', 'Memory capacity', 'Number of IO ports', 'Number of outputs in the ALU', 'None of the above'],
    ans: 0,
    exp: 'CPU throughput (instructions per second) is directly proportional to the <strong>clock speed</strong> ($\\text{Throughput} = \\frac{\\text{Clock Speed}}{\\text{CPI}}$).'
  },
  {
    id: 'cs23-q76',
    numberLabel: 'Q76',
    year: '22 Batch · Sep 2023',
    unit: 'Computer Architecture',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Memory Types · MCQ',
    text: 'Which of the following type(s) of memory is always required to build a functional computer system?',
    opts: ['Read only memory', 'Read write memory', 'Cache memory', 'All of the above', 'None of the above'],
    ans: 1,
    exp: 'Read-write memory (RAM / main memory) is essential to store programs and intermediate data during execution, whereas cache memory and ROM are not universally mandatory in every minimal architecture.'
  },
  {
    id: 'cs23-q77',
    numberLabel: 'Q77',
    year: '22 Batch · Sep 2023',
    unit: 'Computer Architecture',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Memory Write Bus Sequence · MCQ',
    text: 'Consider the following actions concerning writing to the memory:\ni. Sending the WRITE control signal\nii. Sending the memory location address through the ADDRESS BUS\niii. Sending data through the DATA BUS\n\nWhat is the correct sequence of the above three actions?',
    opts: ['i, ii, iii', 'ii, iii, i', 'iii, ii, i', 'iii, i, ii', 'None of the above is correct.'],
    ans: 1,
    exp: 'To write to memory, the CPU first places the target address on the ADDRESS BUS (ii), places the data to be written on the DATA BUS (iii), and then asserts the WRITE control signal (i) so memory latches the data.'
  },
  {
    id: 'cs23-q78',
    numberLabel: 'Q78',
    year: '22 Batch · Sep 2023',
    unit: 'Computer Architecture',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Instruction Cycle · MCQ',
    text: 'Which of the following sub-cycle(s) is common for all instructions in an instruction cycle?',
    opts: ['Fetch sub-cycle', 'Decode sub-cycle', 'Operand fetch sub-cycle', 'Execution', 'All of the above'],
    ans: 0,
    exp: 'Not all instructions require an operand fetch (e.g. <code>NOP</code>), so “All of the above” is false. Every instruction must begin with the <strong>Fetch sub-cycle</strong> to retrieve the instruction from memory.'
  },
  {
    id: 'cs23-q79',
    numberLabel: 'Q79',
    year: '22 Batch · Sep 2023',
    unit: 'Computer Architecture',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Throughput Calculation · MCQ',
    text: 'Processor “A” requires five clock cycles to execute one instruction on average, while processor “B” requires ten cycles on average per instruction. If you run processor “A” at 1.2GHz and processor B at 2.0GHz, which will result in a higher throughput?',
    opts: [
      'Processor A',
      'Processor B',
      'Both have the same throughput.',
      'There is insufficient data to determine which processor has a higher throughput.',
      'None of the above answers are correct.'
    ],
    ans: 0,
    exp: 'Throughput $= \\frac{\\text{Clock Speed}}{\\text{CPI}}$.<br>• Processor A: $\\frac{1.2 \\times 10^9}{5} = 2.4 \\times 10^8\\text{ inst/s}$ (240 MIPS).<br>• Processor B: $\\frac{2.0 \\times 10^9}{10} = 2.0 \\times 10^8\\text{ inst/s}$ (200 MIPS).<br>Hence <strong>Processor A</strong> has higher throughput.'
  },
  {
    id: 'cs23-q80',
    numberLabel: 'Q80',
    year: '22 Batch · Sep 2023',
    unit: 'Computer Architecture',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Instruction Cycle Length · MCQ',
    text: 'Which of the following is likely to have the shortest instruction cycle?',
    opts: [
      'NOP instruction.',
      'Adding two registers and storing the output in the accumulator.',
      'Adding a register to a memory location and storing the output in the accumulator.',
      'Comparing two registers and updating the FLAG register.',
      'All have the same instruction cycle length.'
    ],
    ans: 0,
    exp: '<code>NOP</code> (No Operation) requires no operand fetch, no memory access, and no ALU computation, giving it the shortest instruction cycle.'
  }
];
