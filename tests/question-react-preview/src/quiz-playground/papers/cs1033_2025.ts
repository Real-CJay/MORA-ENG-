import type { PlaygroundQuestion } from '../types';

const YEAR = '24 Batch · July 2025';

const FIG1_SHARED_CONTEXT =
  'Consider the algorithm expressed by the flowchart in Fig. 1 to answer the next five questions. The algorithm takes as input two integers $M$ and $N$.';

const RESULT_SHARED_CONTEXT =
  'The recursive algorithm <code>Result(A, n)</code> in pseudo-code given below has two arguments: <code>A</code>, a list of integers and <code>n</code>, the number of elements in <code>A</code> to process. List indexes start from 0.';

const RESULT_SHARED_CODE = `Result(A, n)
BEGIN
    IF n == 1
        RETURN 0        # return index of element
    ELSE
        x = Result(A, n-1)
        IF A[x] > A[n-1]
            RETURN x
        ELSE
            RETURN n-1
        ENDIF
    ENDIF
END`;

const FUNC3_SHARED_CONTEXT =
  'Consider the following Python code to answer the next two questions.';

const FUNC3_SHARED_CODE = `def func3(data, x, y):
    if x == len(data):
        return -1
    elif data[x] == y:
        return x
    else:
        return func3(data, x+1, y)`;

const CIRCBUF_SHARED_CONTEXT =
  'This Python code implements a circular buffer ADT that operates as a FIFO queue. You have to determine the correct code for the two blanks marked as R and S.';

const CIRCBUF_SHARED_CODE = `class CircBuffer:
    def __init__(self,size):
        self.buf = [0] * size
        self.size = size
        self.count = 0
        self.head = 0

    def get(self):
        if self.count == 0:
            return None
        x = self.buf[self.head]
        self.head = ..... R .....
        self.count -= 1
        return x

    def put(self,x):
        if self.count == self.size:
            return False
        tail = ..... S .....
        self.buf[tail] = x
        self.count += 1
        return True

if __name__ == '__main__': # test code
    cb = CircBuffer(3)
    for i in range(4):
        print(i,cb.put(i))

    print(cb.get(), cb.put(4))
    print(cb.get(), cb.put(5))
    print(cb.get(), cb.put(6))

    for i in range(4):
        print(cb.get())`;

const UDGRAPH_SHARED_CONTEXT =
  'This Python code implements an undirected graph as an ADT using an adjacency matrix. You have to determine the correct code for the three blanks marked as T, U and V.';

const UDGRAPH_SHARED_CODE = `class UDGraph:
    def __init__(self,vert):
        ..... T .....
        self.vertices = vert

    def addEdge(self,i,j):
        if ..... U .....
            self.matrix[i][j] = 1
            self.matrix[j][i] = 1
            return True
        return False

    def show(self):
        for r in range(self.vertices):
            print(self.matrix[r])

    def findPath(self, startV, endV, path=None):
        if path == None:
            path = []
        path = path + [startV]
        if startV == endV:
            return path
        if startV >= self.vertices or startV < 0:
            return None
        for nextV in range(self.vertices):
            if self.matrix[startV][nextV] == 1 and \\
                                nextV not in path:
                ..... V .....  # recursive step
                if newpath:
                    return newpath
        return None`;

const EQUALCONTENT_SHARED_CONTEXT =
  'The function <code>equalContent</code> is used to check if the contents of two unsorted arrays are equal. For example, the execution of Python code <code>equalContent([1,2,3,4],[2,4,3,1])</code> will output <code>True</code>.';

const EQUALCONTENT_SHARED_CODE = `def equalContent(a, b):
    al, bl = len(a), len(b)
    if al != bl:
        return False
    dict = {}
    for x in a:
        dict[x] = dict.get(x,0) + 1 # code line X
    for x in b:
        if x not in dict: # code line Y
            return False
        if dict[x] == 0:
            return False
        dict[x] -= 1
    return True`;

const FUNC6_SHARED_CONTEXT =
  'The function <code>func6</code> takes as input parameters a string and two characters.';

const FUNC6_SHARED_CODE = `def func6(s,t,r):
    u = [' ' for _ in range(len(s))] # code line Z
    for i in range(len(s)):
        u[i] = s[i]
        if s[i] == t:
            u[i] = r
    return u`;

const QUICKSORT_SHARED_CONTEXT =
  'This Python code implements the sorting algorithm, quick sort, which is based on the divide-and-conquer paradigm of algorithm development. The algorithm consists of a function to <code>partition</code> the input data array and a function to <code>sort</code> that is invoked recursively. You have to determine the correct code for the two blanks marked as B and C.';

const QUICKSORT_SHARED_CODE = `def partition(data, low, high):
    ..... B .....
    i = low - 1
    for j in range(low, high):
        if data[j] < pivot:
            i += 1
            swap(data, i, j)
    swap(data, i + 1, high)
    return i + 1

def swap(data, i, j):
    data[i], data[j] = data[j], data[i]

def quickSort(data, low, high):
    if low < high:
        piv = partition(data, low, high)
        ..... C .....   # recursive step`;

export const CS1033_2025_QUESTIONS: PlaygroundQuestion[] = [
  // ── Q1–Q5: Fig. 1 Flowchart ──────────────────────────────────────────────────
  {
    id: 'cs25-q1',
    year: YEAR,
    unit: 'Algorithms & Flowcharts',
    layoutTag: 'Flowchart · Shared Q1–Q5',
    sharedGroupId: 'cs25-fig1',
    sharedTitle: 'Flowchart · Fig. 1 (Q1 – Q5)',
    sharedContext: FIG1_SHARED_CONTEXT,
    diagram: 'cs25-fig1',
    diagramLabel: 'Fig. 1 — Nested-loop flowchart',
    text: 'If $M = 3$ and $N = 2$, how many times does the value of variable $k$ get incremented?',
    opts: ['2', '3', '4', '5', '6'],
    ans: 4,
    exp: 'The outer loop runs for $i = 1, 2, 3$ ($M = 3$ iterations). For each $i$, the inner loop runs for $k = 1, 2$ ($N = 2$ iterations), incrementing $k \\leftarrow k + 1$ once per inner iteration. Thus $k$ is incremented $3 \\times 2 = 6$ times.',
  },
  {
    id: 'cs25-q2',
    year: YEAR,
    unit: 'Algorithms & Flowcharts',
    layoutTag: 'Flowchart · Shared Q1–Q5',
    sharedGroupId: 'cs25-fig1',
    sharedTitle: 'Flowchart · Fig. 1 (Q1 – Q5)',
    sharedContext: FIG1_SHARED_CONTEXT,
    diagram: 'cs25-fig1',
    diagramLabel: 'Fig. 1 — Nested-loop flowchart',
    text: 'If $M = 3$ and $N = 2$, which one of the following lists shows all values printed by the algorithm, in the correct order?',
    opts: [
      '2, 3, 3, 4, 4, 5',
      '2, 3, 4, 5',
      '2, 3, 4, 5, 6, 7',
      '3, 3, 4, 5',
      '3, 4, 5',
    ],
    ans: 3,
    exp: 'Tracing $(i, k)$ when $i \\neq k$: for $i=1$, $k=2 \\Rightarrow 3$; for $i=2$, $k=1 \\Rightarrow 3$; for $i=3$, $k=1 \\Rightarrow 4$ and $k=2 \\Rightarrow 5$. Printed values in order: 3, 3, 4, 5.',
  },
  {
    id: 'cs25-q3',
    year: YEAR,
    unit: 'Algorithms & Flowcharts',
    layoutTag: 'Flowchart · Shared Q1–Q5',
    sharedGroupId: 'cs25-fig1',
    sharedTitle: 'Flowchart · Fig. 1 (Q1 – Q5)',
    sharedContext: FIG1_SHARED_CONTEXT,
    diagram: 'cs25-fig1',
    diagramLabel: 'Fig. 1 — Nested-loop flowchart',
    text: 'How many times do the variables $i$ and $k$ get compared?',
    opts: [
      '$(M - 1) + (N - 1)$',
      '$(M - 1) \\times (N - 1)$',
      '$M \\times (N - 1)$',
      '$M + N$',
      '$M \\times N$',
    ],
    ans: 4,
    exp: 'The decision "Is $i \\neq k$?" executes once for every pair $(i, k)$ with $1 \\le i \\le M$ and $1 \\le k \\le N$, giving $M \\times N$ comparisons in total.',
  },
  {
    id: 'cs25-q4',
    year: YEAR,
    unit: 'Algorithms & Flowcharts',
    layoutTag: 'Flowchart · Shared Q1–Q5',
    sharedGroupId: 'cs25-fig1',
    sharedTitle: 'Flowchart · Fig. 1 (Q1 – Q5)',
    sharedContext: FIG1_SHARED_CONTEXT,
    diagram: 'cs25-fig1',
    diagramLabel: 'Fig. 1 — Nested-loop flowchart',
    text: `Consider the following statements regarding the algorithm in Fig. 1.

I. There will be no output if either $M = 1$ or $N = 1$.
II. The output will be the same if we interchange $i$ and $k$ everywhere they appear.
III. The output will be the same if both variables $i$ and $k$ get initialized to 0.

Which of the statements above is/are **correct**?`,
    opts: [
      'II only',
      'I and II only',
      'II and III only',
      'All (I, II and III) are correct',
      'None (all are incorrect)',
    ],
    ans: 0,
    exp: 'I is false (if $M = 1, N = 2$, $(i,k)=(1,2)$ outputs 3). II is true (interchanging $i$ and $k$ everywhere simply renames the two loop variables while keeping the same bounds $M$ and $N$ and sum $k+i$). III is false (initializing to 0 adds extra iterations such as $i=0, k=1$ outputting 1). Hence II only.',
  },
  {
    id: 'cs25-q5',
    year: YEAR,
    unit: 'Algorithms & Flowcharts',
    layoutTag: 'Flowchart · Pseudo-code Table',
    sharedGroupId: 'cs25-fig1',
    sharedTitle: 'Flowchart · Fig. 1 (Q1 – Q5)',
    sharedContext: FIG1_SHARED_CONTEXT,
    diagram: 'cs25-fig1',
    diagramLabel: 'Fig. 1 — Nested-loop flowchart',
    text: 'Three students expressed in pseudo-code the algorithm in Fig. 1 as shown below. Which of the three pseudo-code algorithms is/are **equivalent** to the algorithm in Fig. 1?',
    pseudoTable: [
      {
        label: 'I',
        code: `BEGIN
  INPUT M, N
  FOR i=1 TO M
    FOR k=1 TO N
      IF i ≠ k
        OUTPUT i+k
      ENDIF
    ENDFOR
  ENDFOR
END`,
      },
      {
        label: 'II',
        code: `BEGIN
  INPUT M, N
  i ← 1
  WHILE i ≤ M
    k ← 1
    WHILE k ≤ N
      IF i ≠ k
        OUTPUT i+k
      ENDIF
      k ← k + 1
    ENDWHILE
    i ← i + 1
  ENDWHILE
END`,
      },
      {
        label: 'III',
        code: `BEGIN
  INPUT M, N
  i ← 1
  REPEAT
    k ← 1
    REPEAT
      IF i ≠ k
        OUTPUT i+k
      ENDIF
      k ← k + 1
    UNTIL k > N
    i ← i + 1
  UNTIL i > M
END`,
      },
    ],
    opts: [
      'I only',
      'II only',
      'III only',
      'I and II only',
      'All (I, II and III)',
    ],
    ans: 3,
    exp: 'Both I (FOR loops) and II (pre-test WHILE loops) match the pre-test condition in Fig. 1. III uses post-test REPEAT–UNTIL loops, which always execute the loop body at least once even if $M < 1$ or $N < 1$. Therefore I and II only are equivalent.',
  },

  // ── Q6–Q9: Programming Fundamentals, Errors & Debugging ─────────────────────
  {
    id: 'cs25-q6',
    year: YEAR,
    unit: 'Programming Basics',
    layoutTag: 'Concept MCQ',
    text: 'Which of the following statements is **correct** about interpreters and compilers?',
    opts: [
      'Both translate all source code into machine language before execution',
      'Interpreters execute code faster than compiled programs',
      'Compilers typically produce an executable file; interpreters do not',
      'Interpreters require no runtime environment',
      'Compilers cannot detect syntax errors, but interpreters can',
    ],
    ans: 2,
    exp: 'A compiler translates the entire source program into an executable binary before running, whereas an interpreter executes source code (or bytecode) directly without producing a standalone executable file.',
  },
  {
    id: 'cs25-q7',
    year: YEAR,
    unit: 'Programming Basics',
    layoutTag: 'Concept MCQ',
    text: 'Which of the following is an example of a syntax error?',
    opts: [
      'Dividing a number by zero',
      'Forgetting to initialize a variable',
      'Using an undeclared or undefined variable',
      'Writing "<code>if (x > 0</code>" without a closing parenthesis',
      'Getting the wrong output due to incorrect logic',
    ],
    ans: 3,
    exp: 'A missing closing parenthesis violates the grammar rules of the language and is caught at parse/compile time as a syntax error. Division by zero and undefined variables are runtime errors (in Python), and wrong output is a logic error.',
  },
  {
    id: 'cs25-q8',
    year: YEAR,
    unit: 'Programming Basics',
    layoutTag: 'Code Analysis',
    text: 'What kind of error is illustrated by the following Python code?',
    code: `total = 10
count = 0
average = total / count`,
    opts: [
      'Runtime error',
      'Syntax error',
      'Logic error',
      'Typing error',
      'There is no error in the code',
    ],
    ans: 0,
    exp: 'The code is syntactically valid, but dividing <code>total</code> by <code>count</code> (which is 0) raises a <code>ZeroDivisionError</code> during execution — a runtime error.',
  },
  {
    id: 'cs25-q9',
    year: YEAR,
    unit: 'Programming Basics',
    layoutTag: 'Concept MCQ',
    text: 'Which of the following statements is **correct** about bugs and debuggers?',
    opts: [
      'Syntax errors can be detected using a debugger',
      'A debugger cannot be used if the program has been executed successfully',
      'Logic errors are detected and reported by the debugger',
      'Once a program is free of syntax errors, it is guaranteed to be bug-free',
      'A debugger allows step-by-step execution of code to help find errors',
    ],
    ans: 4,
    exp: 'A debugger lets a programmer set breakpoints, step through code line by line, and inspect variable values to locate runtime and logic bugs.',
  },

  // ── Q10–Q12: Recursive Algorithm Result(A, n) ────────────────────────────────
  {
    id: 'cs25-q10',
    year: YEAR,
    unit: 'Recursion & Complexity',
    layoutTag: 'Shared Pseudo-code · Q10–Q12',
    sharedGroupId: 'cs25-result',
    sharedTitle: 'Recursive Algorithm · Result(A, n) (Q10 – Q12)',
    sharedContext: RESULT_SHARED_CONTEXT,
    sharedCode: RESULT_SHARED_CODE,
    text: 'What value is returned if it is initially called with <code>A = [2, 1, 3, 4, 5, 3]</code> and <code>n = 6</code>?',
    opts: ['0', '1', '2', '3', 'None of the above'],
    ans: 4,
    exp: '<code>Result(A, n)</code> returns the index of the maximum element among the first $n$ elements of <code>A</code>. In <code>[2, 1, 3, 4, 5, 3]</code>, the maximum value is 5 at index 4. Since 4 is not listed in (a)–(d), the answer is None of the above.',
  },
  {
    id: 'cs25-q11',
    year: YEAR,
    unit: 'Recursion & Complexity',
    layoutTag: 'Shared Pseudo-code · Q10–Q12',
    sharedGroupId: 'cs25-result',
    sharedTitle: 'Recursive Algorithm · Result(A, n) (Q10 – Q12)',
    sharedContext: RESULT_SHARED_CONTEXT,
    sharedCode: RESULT_SHARED_CODE,
    text: 'How many times, overall, does <code>Result(A, n)</code> get called if <code>A = [2, 1, 3, 4, 5, 3]</code> and <code>n = 5</code>? Include the initial call also in your count.',
    opts: ['5', '4', '3', '2', 'None of the above'],
    ans: 0,
    exp: 'Each call with $n > 1$ makes exactly one recursive call with $n - 1$ until $n = 1$. The calls are for $n = 5, 4, 3, 2, 1$ — 5 calls in total.',
  },
  {
    id: 'cs25-q12',
    year: YEAR,
    unit: 'Recursion & Complexity',
    layoutTag: 'Shared Pseudo-code · Q10–Q12',
    sharedGroupId: 'cs25-result',
    sharedTitle: 'Recursive Algorithm · Result(A, n) (Q10 – Q12)',
    sharedContext: RESULT_SHARED_CONTEXT,
    sharedCode: RESULT_SHARED_CODE,
    text: `Consider the following 3 statements about the algorithm <code>Result(A, n)</code> above and other possible algorithms for the same task, assuming "linear time" means "time proportional to $n$".

I. The given recursive algorithm will take linear time.
II. We can develop an iterative algorithm that takes linear time for this task.
III. There is a faster way to do the same task than linear time.

Which of the above is/are **correct**?`,
    opts: [
      'I only.',
      'II only.',
      'I and II only.',
      'III only.',
      'All (I, II and III) are correct.',
    ],
    ans: 2,
    exp: 'Finding the index of the maximum in an unsorted list of $n$ elements requires inspecting all $n$ elements, so $\\Omega(n)$ is a lower bound (III is false). Both the recursive version (I) and a simple loop (II) take $O(n)$ linear time.',
  },

  // ── Q13–Q20: Python Data Types, Objects, Operators & Exceptions ──────────────
  {
    id: 'cs25-q13',
    year: YEAR,
    unit: 'Python Data Types',
    layoutTag: 'Code Output',
    text: 'What will be the result when the following Python code is executed?',
    code: `A = [2.4, [3, "m"], 8, ((3), [3.5], False)]
print(type(A[3][1]))`,
    opts: [
      "<code>&lt;class 'float'&gt;</code>",
      "<code>&lt;class 'int'&gt;</code>",
      "<code>&lt;class 'list'&gt;</code>",
      "<code>&lt;class 'tuple'&gt;</code>",
      'An error message',
    ],
    ans: 2,
    exp: '<code>A[3]</code> is the tuple <code>(3, [3.5], False)</code>. Its element at index 1 is <code>[3.5]</code>, which is a <code>list</code>, so <code>type(A[3][1])</code> prints <code>&lt;class \'list\'&gt;</code>.',
  },
  {
    id: 'cs25-q14',
    year: YEAR,
    unit: 'Python Expressions',
    layoutTag: 'Code Output',
    text: 'What will be the output of the following Python code?',
    code: `print((13%5.0)**len([13,5,5,"s"])-2)`,
    opts: ['9', '9.0', '79', '79.0', 'None of the above'],
    ans: 3,
    exp: '<code>13 % 5.0</code> evaluates to <code>3.0</code> (float), and <code>len([13,5,5,"s"])</code> is <code>4</code>. Then <code>3.0 ** 4 - 2 = 81.0 - 2 = 79.0</code>.',
  },
  {
    id: 'cs25-q15',
    year: YEAR,
    unit: 'Python Data Types',
    layoutTag: 'Concept MCQ',
    text: `Consider the following statements about objects in Python.

I. The mutability of an object depends on its identity.
II. The values that an object can have depend on its type.
III. The type of a mutable object can change.

Which of the above statements is/are **correct**?`,
    opts: ['I only.', 'II only.', 'III only.', 'I and II only.', 'None.'],
    ans: 1,
    exp: 'In Python, an object\'s mutability is determined by its type (not its identity, so I is false), its type determines the values and operations it supports (II is true), and an object\'s type never changes once created (III is false).',
  },
  {
    id: 'cs25-q16',
    year: YEAR,
    unit: 'Python Lists & Mutability',
    layoutTag: 'Code Analysis',
    text: `Consider the following 4 lines of Python code. Now, consider the following 3 statements about the code above.

I. Line 1 has an error.
II. Line 2 has an error.
III. Line 3 has an error.

Which of the above 3 statements is/are **correct**?`,
    code: `x = [1, 'uom', [2, "mora", 3], 4]   # Line 0
x[2][1] = 6.5                       # Line 1
y = x * 2                           # Line 2
z = [x[0]] + ["abc"]                # Line 3`,
    opts: [
      'I only.',
      'II only.',
      'III only.',
      'II and III only.',
      'None (all I, II and III are incorrect).',
    ],
    ans: 4,
    exp: 'All three lines are valid Python: Line 1 replaces element 1 of the inner list <code>[2, "mora", 3]</code> with <code>6.5</code>; Line 2 repeats the list twice; Line 3 concatenates two lists <code>[1] + ["abc"]</code>.',
  },
  {
    id: 'cs25-q17',
    year: YEAR,
    unit: 'Python Lists & Strings',
    layoutTag: 'Code Analysis',
    text: `Consider the following 4 lines of Python code. Now, consider the following 3 statements about the code above.

I. Line 1 has an error.
II. Line 2 has an error.
III. Line 3 has an error.

Which of the above 3 statements is/are **correct**?`,
    code: `x = [1, 'uom', [2, "mora", 3], 4]   # Line 0
x[2][1][1] = "k"                    # Line 1
y = x[1] + "abc"                    # Line 2
z = x[1] * 5                        # Line 3`,
    opts: [
      'I only.',
      'II only.',
      'III only.',
      'I and II only.',
      'All (I, II and III) are correct.',
    ],
    ans: 0,
    exp: 'Line 1 attempts item assignment on the string <code>"mora"</code> (<code>x[2][1]</code>), which raises a <code>TypeError</code> because strings are immutable. Line 2 (<code>\'uom\' + "abc"</code>) and Line 3 (<code>\'uom\' * 5</code>) are valid string operations.',
  },
  {
    id: 'cs25-q18',
    year: YEAR,
    unit: 'Python Expressions',
    layoutTag: 'Code Output',
    text: 'What will be the output of the following Python code?',
    code: `A = ["dog", "cat", "mouse"]
print("cat" in A and not "a" in "bat" or False)`,
    opts: ['True', 'False', '"cat"', 'None', 'An error message'],
    ans: 1,
    exp: '<code>"cat" in A</code> is <code>True</code>, and <code>"a" in "bat"</code> is <code>True</code>, so <code>not "a" in "bat"</code> is <code>False</code>. Thus <code>(True and False) or False</code> evaluates to <code>False</code>.',
  },
  {
    id: 'cs25-q19',
    year: YEAR,
    unit: 'Bitwise & Number Systems',
    layoutTag: 'Expression Evaluation',
    text: 'What will be the value of the following Python expression?',
    code: `(~0b0101 & 0o17) ^ (0xF >> 2)`,
    opts: ['-4', '3', '6', '9', '11'],
    ans: 3,
    exp: '<code>0b0101</code> is $5$, so <code>~5</code> is $-6$ (in two\'s complement, lower 4 bits are <code>1010</code>). Masking with <code>0o17</code> ($15 = \\texttt{1111}_2$) gives <code>0b1010</code> $= 10$. Meanwhile <code>0xF >> 2</code> $= 15 \\gg 2 = 3 = \\texttt{0011}_2$. Finally, $10 \\oplus 3 = \\texttt{1010}_2 \\oplus \\texttt{0011}_2 = \\texttt{1001}_2 = 9$.',
  },
  {
    id: 'cs25-q20',
    year: YEAR,
    unit: 'Exception Handling',
    layoutTag: 'Code Output',
    text: 'Consider the following Python code. Assume the file "data.txt" exists and is accessible to the program. What is the most likely **output or result** when the above code is executed?',
    code: `n = 0
try:
    f = open("data.txt", "r")
    content = f.read()
    m = 100/n
except FileNotFoundError:
    print("1 File not found")
except IOError:
    print("2 Error in file")
except:
    print("3 Some other error")
else:
    print("4 No errors")
finally:
    f.close()`,
    opts: [
      '"1 File not found"',
      '"2 Error in file"',
      '"3 Some other error"',
      '"4 No errors"',
      'None of the above',
    ],
    ans: 2,
    exp: 'Opening and reading <code>data.txt</code> succeeds, then <code>100 / n</code> raises <code>ZeroDivisionError</code>. It does not match <code>FileNotFoundError</code> or <code>IOError</code>, so the bare <code>except:</code> catches it and prints <code>3 Some other error</code>. The <code>finally</code> block then closes <code>f</code>.',
  },

  // ── Q21–Q27: Control Flow & Loops ────────────────────────────────────────────
  {
    id: 'cs25-q21',
    year: YEAR,
    unit: 'Control Flow & Loops',
    layoutTag: 'Code Output',
    text: 'What will be the output of the following Python code?',
    code: `total = 0
for num in range(1, 6):
    if num % 2 == 0:
        total += num
print(total)`,
    opts: ['4', '6', '10', '12', '15'],
    ans: 1,
    exp: '<code>range(1, 6)</code> yields 1, 2, 3, 4, 5. The even numbers are 2 and 4, whose sum is $2 + 4 = 6$.',
  },
  {
    id: 'cs25-q22',
    year: YEAR,
    unit: 'Control Flow & Loops',
    layoutTag: 'Code Output',
    text: 'What will be the output of the following Python code?',
    code: `for letter in 'Python':
    if letter == 'h':
        break
    print(letter, end="")`,
    opts: ['Python', 'Pyth', 'Pyt', 'Py', 'None of the above'],
    ans: 2,
    exp: 'The loop prints <code>P</code>, <code>y</code>, <code>t</code> without newlines, then encounters <code>\'h\'</code> and breaks before printing it, giving <code>Pyt</code>.',
  },
  {
    id: 'cs25-q23',
    year: YEAR,
    unit: 'Control Flow & Loops',
    layoutTag: 'Code Output',
    text: 'What will be the output of the following Python code?',
    code: `for i in range(3):
    for j in range(2):
        if i == j:
            continue
        print(f"i={i}, j={j}")`,
    opts: [
      'i=0, j=1<br/>i=1, j=0<br/>i=2, j=0<br/>i=2, j=1',
      'i=0, j=1<br/>i=1, j=0<br/>i=1, j=1<br/>i=2, j=0<br/>i=2, j=1',
      'i=0, j=0<br/>i=0, j=1<br/>i=1, j=0<br/>i=1, j=1<br/>i=2, j=0<br/>i=2, j=1',
      'i=1, j=0<br/>i=2, j=0<br/>i=2, j=1',
      'i=0, j=1<br/>i=1, j=0<br/>i=2, j=1',
    ],
    ans: 0,
    exp: 'Pairs $(i, j)$ for $i \\in \\{0,1,2\\}$ and $j \\in \\{0,1\\}$ skip $(0,0)$ and $(1,1)$ via <code>continue</code>, printing $(0,1)$, $(1,0)$, $(2,0)$, and $(2,1)$.',
  },
  {
    id: 'cs25-q24',
    year: YEAR,
    unit: 'Control Flow & Loops',
    layoutTag: 'Code Output',
    text: 'What will be the output of the following Python code?',
    code: `count = 0
while count < 3:
    print(count, end=" ")
    count += 1`,
    opts: [
      '0 1 2',
      '1 2 3',
      '0 1 2 3',
      'The loop runs infinitely.',
      'An error occurs.',
    ],
    ans: 0,
    exp: '<code>count</code> takes values 0, 1, 2 while <code>count < 3</code>, printing <code>0 1 2</code>.',
  },
  {
    id: 'cs25-q25',
    year: YEAR,
    unit: 'Control Flow & Loops',
    layoutTag: 'Code Output',
    text: 'What will be the output of the following Python code?',
    code: `x = 5
while x > 0:
    x -= 1
    if x == 2:
        continue
    print(x, end=" ")`,
    opts: ['5 4 3 2 1', '5 4 3 1 0', '4 3 2', '4 3 1 0', '4 3 1'],
    ans: 3,
    exp: '<code>x</code> is decremented before printing, so it takes values 4, 3, 2 (skipped by <code>continue</code>), 1, 0. Output: <code>4 3 1 0</code>.',
  },
  {
    id: 'cs25-q26',
    year: YEAR,
    unit: 'Control Flow & Loops',
    layoutTag: 'Code Output',
    text: 'What will be the output of the following Python code?',
    code: `for num in range(5):
    if num == 2:
        continue
    if num == 4:
        break
    print(num, end=" ")`,
    opts: ['0 1', '1 3', '0 1 3 4', '1 3 4', '0 1 3'],
    ans: 4,
    exp: 'For <code>num = 0, 1</code> it prints; for <code>2</code> it skips via <code>continue</code>; for <code>3</code> it prints; for <code>4</code> it exits via <code>break</code>. Output: <code>0 1 3</code>.',
  },
  {
    id: 'cs25-q27',
    year: YEAR,
    unit: 'Control Flow & Loops',
    layoutTag: 'Concept MCQ',
    text: `Consider the following statements regarding <code>for</code> and <code>while</code> loops in Python.

I. <code>for</code> loops are typically used when the number of iterations is known in advance.
II. <code>while</code> loops can lead to infinite loops more easily than for loops if not properly controlled.
III. <code>for</code> loops in Python always require a "<code>range()</code>" function to work.
IV. Both <code>for</code> and <code>while</code> loops can use "<code>break</code>" and "<code>continue</code>" statements to alter the control flow.

Which of the above statements are **correct**?`,
    opts: [
      'I and II only',
      'I, II and III',
      'I and III only',
      'I, II, and IV',
      'II and IV only',
    ],
    ans: 3,
    exp: 'Statements I, II, and IV are true. Statement III is false because Python <code>for</code> loops can iterate over any iterable (lists, strings, tuples, dicts, files, etc.), not just <code>range()</code>.',
  },

  // ── Q28–Q35: Lists & Strings ─────────────────────────────────────────────────
  {
    id: 'cs25-q28',
    year: YEAR,
    unit: 'Python Lists',
    layoutTag: 'Code Output',
    text: 'What will be the output of the following Python code?',
    code: `my_list = [10, 20, 30]
my_list.append([40, 50])
print(my_list)`,
    opts: [
      '[10, 20, 30, 40, 50]',
      '[10, 20, 30, [40, 50]]',
      '[10, 20, 30, 40]',
      '[10, 20, 30, 50]',
      'An error occurs.',
    ],
    ans: 1,
    exp: '<code>list.append(obj)</code> adds <code>obj</code> as a single element at the end of the list, producing a nested list <code>[10, 20, 30, [40, 50]]</code>.',
  },
  {
    id: 'cs25-q29',
    year: YEAR,
    unit: 'Python Lists',
    layoutTag: 'Code Output',
    text: 'What will be the output of the following Python code?',
    code: `numbers = [1, 2, 3, 4]
for i in range(len(numbers)):
    numbers[i] *= 2
print(numbers)`,
    opts: [
      '[1, 2, 3, 4]',
      '[1, 4, 9, 16]',
      '[1, 2, 3, 4, 1, 2, 3, 4]',
      '[2, 4, 6, 8]',
      'An error occurs.',
    ],
    ans: 3,
    exp: 'Each element <code>numbers[i]</code> is multiplied by 2 in place, yielding <code>[2, 4, 6, 8]</code>.',
  },
  {
    id: 'cs25-q30',
    year: YEAR,
    unit: 'Python Lists',
    layoutTag: 'Code Output',
    text: 'What will be the output of the following Python code?',
    code: `my_list = [10, 20, 30, 40, 50, 60]
print(my_list[-5:-1:2])`,
    opts: [
      '[20, 30, 40, 50]',
      '[20, 30, 50]',
      '[20, 40, 60]',
      '[10, 30, 50]',
      '[20, 40]',
    ],
    ans: 4,
    exp: 'For a 6-element list, index <code>-5</code> is index 1 (<code>20</code>) and index <code>-1</code> is index 5 (exclusive). Stepping by 2 selects indices 1 and 3: <code>[20, 40]</code>.',
  },
  {
    id: 'cs25-q31',
    year: YEAR,
    unit: 'Python Lists',
    layoutTag: 'Code Output',
    text: 'What will be the output of the following Python code?',
    code: `a = [1, 2]
b = a
c = a + b
b.append(3)
print(c)`,
    opts: [
      '[1, 2, 1, 2, 3]',
      '[1, 2, 3, 1, 2, 3]',
      '[1, 2, 1, 2]',
      '[1, 2, 1, 3]',
      'An error occurs.',
    ],
    ans: 2,
    exp: '<code>c = a + b</code> creates a brand-new list <code>[1, 2, 1, 2]</code> before <code>b.append(3)</code> mutates <code>a</code> and <code>b</code>. Thus <code>c</code> remains <code>[1, 2, 1, 2]</code>.',
  },
  {
    id: 'cs25-q32',
    year: YEAR,
    unit: 'Python Strings',
    layoutTag: 'Code Output',
    text: 'What will be the output of the following Python code?',
    code: `user_input = "  Hello World!  "
cleaned = user_input.strip().lower()
print(cleaned)`,
    opts: [
      'HELLO WORLD!',
      'Hello World!',
      'Hello World',
      'helloworld!',
      'hello world!',
    ],
    ans: 4,
    exp: '<code>strip()</code> removes leading and trailing spaces (preserving the internal space), and <code>lower()</code> converts letters to lowercase, giving <code>hello world!</code>.',
  },
  {
    id: 'cs25-q33',
    year: YEAR,
    unit: 'Python Strings',
    layoutTag: 'Code Output',
    text: 'What will be the output of the following Python code?',
    code: `product = "SmartPhone"
code = product[::-1][::2]
print(code)`,
    opts: ['eoPrm', 'enPhtrS', 'enPrto', 'eoaPm', 'Sathn'],
    ans: 0,
    exp: '<code>product[::-1]</code> reverses <code>"SmartPhone"</code> to <code>"enohPtramS"</code>. Taking every 2nd character (<code>[::2]</code>) gives indices 0, 2, 4, 6, 8: <code>eoPrm</code>.',
  },
  {
    id: 'cs25-q34',
    year: YEAR,
    unit: 'Python Strings',
    layoutTag: 'Code Output',
    text: 'What will be the output of the following Python code?',
    code: `sentence = "Python is fun"
words = sentence.split()
words[1] = words[1].upper()
result = "-".join(words)
print(result)`,
    opts: [
      'Python-is-fun',
      'Python-IS-fun',
      'Python is fun',
      "['Python', 'IS', 'fun']",
      'Python-IS-FUN',
    ],
    ans: 1,
    exp: '<code>words</code> becomes <code>[\'Python\', \'is\', \'fun\']</code>, then <code>words[1]</code> becomes <code>\'IS\'</code>, and joining with <code>"-"</code> gives <code>Python-IS-fun</code>.',
  },
  {
    id: 'cs25-q35',
    year: YEAR,
    unit: 'Python Strings',
    layoutTag: 'Code Output',
    text: 'What will be the output of the following Python code?',
    code: `value = 123.456789
print("1st: {:.2f}, 2nd: {:.3e}".format(value, value))`,
    opts: [
      '1st: 123.46, 2nd: 1.23e+02',
      '1st: 123.45, 2nd: 1.23e+02',
      '1st: 123.46, 2nd: 1.235e+02',
      '1st: 123.457, 2nd: 1.23e+02',
      '1st: 123.46, 2nd: 123.456e+02',
    ],
    ans: 2,
    exp: '<code>{:.2f}</code> rounds 123.456789 to 2 decimal places (<code>123.46</code>). <code>{:.3e}</code> formats in scientific notation with 3 digits after the decimal point (<code>1.235e+02</code>).',
  },

  // ── Q36–Q41: Functions & Scope ───────────────────────────────────────────────
  {
    id: 'cs25-q36',
    year: YEAR,
    unit: 'Functions & Scope',
    layoutTag: 'Code Output',
    text: 'What will be the output of the following Python code?',
    code: `def add_item(my_list):
    my_list.append(4)
    my_list = [1, 2, 3]
    return my_list

original = [0]
result = add_item(original)
print(original)`,
    opts: ['[0]', '[1, 2, 3]', '[0, 4]', '[4]', 'None'],
    ans: 2,
    exp: '<code>my_list.append(4)</code> mutates the list referenced by <code>original</code> to <code>[0, 4]</code>. Rebinding the local parameter <code>my_list = [1, 2, 3]</code> does not affect <code>original</code>.',
  },
  {
    id: 'cs25-q37',
    year: YEAR,
    unit: 'Functions & Scope',
    layoutTag: 'Code Output',
    text: 'What will be the output of the following Python code?',
    code: `def multiply(a, b=2):
    return a * b

print(multiply(3))`,
    opts: ['6', '9', '3', 'TypeError', 'None'],
    ans: 0,
    exp: '<code>a</code> receives <code>3</code> and <code>b</code> uses its default value <code>2</code>, returning $3 \\times 2 = 6$.',
  },
  {
    id: 'cs25-q38',
    year: YEAR,
    unit: 'Functions & Scope',
    layoutTag: 'Code Output',
    text: 'What will be the output of the following Python code?',
    code: `def combine_strings(a, b):
    return a + b

print(combine_strings("Hello", b="World"))`,
    opts: ['"HelloWorld"', '"Hello World"', '"Hello, World"', 'TypeError', 'None'],
    ans: 0,
    exp: 'Positional argument <code>"Hello"</code> binds to <code>a</code> and keyword argument <code>b="World"</code> binds to <code>b</code>. Concatenation yields <code>HelloWorld</code>.',
  },
  {
    id: 'cs25-q39',
    year: YEAR,
    unit: 'Functions & Scope',
    layoutTag: 'Code Output',
    text: 'What will be the output of the following Python code?',
    code: `y = 7
def scope_test():
    y = 3
    return y * y

print(scope_test())
print(y)`,
    opts: ['9 and 3', '49 and 7', '9 and 7', '3 and 3', 'None and 7'],
    ans: 2,
    exp: 'Assigning <code>y = 3</code> inside <code>scope_test()</code> creates a local variable, so <code>scope_test()</code> returns $3 \\times 3 = 9$ while the global <code>y</code> remains 7.',
  },
  {
    id: 'cs25-q40',
    year: YEAR,
    unit: 'Functions & Scope',
    layoutTag: 'Code Output',
    text: 'What will be the output of the following Python code?',
    code: `def modify(s):
    s = s.upper()
    return s

msg = "python"
modify(msg)
print(msg)`,
    opts: ['PYTHON', 'python', 'None', 'Python', 'PYTHONpython'],
    ans: 1,
    exp: 'Strings are immutable; <code>modify(msg)</code> returns <code>"PYTHON"</code>, which is discarded, leaving <code>msg</code> unchanged as <code>python</code>.',
  },
  {
    id: 'cs25-q41',
    year: YEAR,
    unit: 'Functions & Scope',
    layoutTag: 'Code Output',
    text: 'What will be the output of the following Python code?',
    code: `count = 10
def increment():
    global count
    count += 1
    return count

print(increment())
print(count)`,
    opts: ['11 and 10', '11 and 11', '10 and 10', 'An error message', 'None'],
    ans: 1,
    exp: 'The <code>global count</code> declaration binds <code>count</code> inside <code>increment()</code> to the global variable, so both <code>increment()</code> and the subsequent <code>print(count)</code> output <code>11</code>.',
  },

  // ── Q42–Q48: Data Representation & Number Systems ────────────────────────────
  {
    id: 'cs25-q42',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'Code Analysis',
    text: 'Consider the following Python code. When it is executed, the output is "False". What would be the reason?',
    code: `x = 0.3 - 0.2
y = 0.2 - 0.1
print(x == y)`,
    opts: [
      'Subtraction works in different ways with floating-point numbers in Python.',
      'The "==" operator does not work for floating-point numbers in Python.',
      'Due to floating-point precision errors, both x and y are stored as exact decimals, but the "==" operator compares their binary representations, which makes the result False.',
      'Due to floating-point precision errors, x and y are not exactly equal even though mathematically they should be.',
      'Depends on the Python version.',
    ],
    ans: 3,
    exp: 'Decimal fractions like 0.1, 0.2, and 0.3 cannot be represented exactly in binary IEEE 754 floating point, so <code>0.3 - 0.2</code> ($\\approx 0.09999999999999998$) and <code>0.2 - 0.1</code> ($0.1$) differ slightly.',
  },
  {
    id: 'cs25-q43',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'Number Systems',
    text: "What is the 4-bit two's complement representation of $-7$?",
    opts: ['1101', '1010', '1000', '0111', '1001'],
    ans: 4,
    exp: 'In 4-bit binary, $+7 = 0111_2$. Invert all bits to get $1000_2$, then add 1 to obtain $1001_2$ (check: $-8 + 1 = -7$).',
  },
  {
    id: 'cs25-q44',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'Number Systems',
    text: "A, B and C are 8-bit registers. A and B hold 8-bit two's complement numbers: $A = 01101010$, $B = 10110110$. $C = A + B$. What's the value in register C?",
    opts: [
      '00011100',
      '00000000',
      '11100000',
      '00100000',
      '10010000',
    ],
    ans: 3,
    exp: 'Adding binary $01101010_2$ ($+106$) and $10110110_2$ ($-74$) gives $1\\,00100000_2$. Discarding the carry out of the 8-bit register leaves $00100000_2$ ($+32 = 106 - 74$).',
  },
  {
    id: 'cs25-q45',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'IEEE 754',
    text: 'Which of the following IEEE 754 single-precision representations corresponds to the decimal number $-0.5$?',
    opts: [
      'Sign: 1, Exponent: 01111101, Mantissa: 00000000000000000000000',
      'Sign: 1, Exponent: 01111110, Mantissa: 10000000000000000000000',
      'Sign: 1, Exponent: 01111111, Mantissa: 00000000000000000000000',
      'Sign: 0, Exponent: 01111110, Mantissa: 10000000000000000000000',
      'Sign: 1, Exponent: 01111110, Mantissa: 00000000000000000000000',
    ],
    ans: 4,
    exp: '$-0.5 = -1.0 \\times 2^{-1}$. Sign bit = $1$ (negative); biased exponent = $-1 + 127 = 126 = 01111110_2$; fractional mantissa = all zeros ($00000000000000000000000_2$).',
  },
  {
    id: 'cs25-q46',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'Concept MCQ',
    text: 'Which of the following is true about ASCII and Unicode?',
    opts: [
      "ASCII supports multiple scripts, Unicode doesn't",
      'Unicode is a subset of ASCII',
      'Unicode characters require fewer bits',
      'Unicode can represent emojis, ASCII cannot',
      'ASCII is suitable for all modern applications',
    ],
    ans: 3,
    exp: 'ASCII is a 7-bit character set limited to 128 basic English/control characters (and is a subset of Unicode). Unicode supports global scripts, symbols, and emojis.',
  },
  {
    id: 'cs25-q47',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'Number Systems',
    text: 'Convert hexadecimal $\\text{2F.A}$ to decimal (rounded to 3 decimal places)',
    opts: ['47.312', '46.625', '47.625', '45.312', '47.75'],
    ans: 2,
    exp: '$\\text{2F.A}_{16} = 2 \\times 16^1 + 15 \\times 16^0 + 10 \\times 16^{-1} = 32 + 15 + 0.625 = 47.625$.',
  },
  {
    id: 'cs25-q48',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'Number Systems',
    text: "A system uses 8-bit two's complement representation to store and add numbers. When it receives the decimal inputs 100 and 40, and adds them, the result is -116. What is the reason for this observation?",
    opts: [
      'Sensor data is in ASCII format',
      'The above operation caused an overflow.',
      'The system has performed subtraction instead of addition',
      'Exponent bits are misaligned',
      'Input numbers have been mistakenly stored as floating-point values',
    ],
    ans: 1,
    exp: 'An 8-bit two\'s complement signed integer can represent values from $-128$ to $+127$. The true sum $100 + 40 = 140$ exceeds $+127$, causing signed overflow that wraps around to $140 - 256 = -116$.',
  },

  // ── Q49–Q58: Computer Architecture ───────────────────────────────────────────
  {
    id: 'cs25-q49',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Concept MCQ',
    text: 'A modern automobile may have tens of computers controlling each functional module. Which of the following communication techniques are used by these computers to share data among them?',
    opts: [
      'A WiFi network',
      'A Bluetooth network',
      'A Modbus network',
      'An ECU network',
      'A CAN bus network',
    ],
    ans: 4,
    exp: 'Modern vehicles interconnect Electronic Control Units (ECUs) using the Controller Area Network (CAN) bus protocol.',
  },
  {
    id: 'cs25-q50',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Concept MCQ',
    text: 'Which of the following tasks can be considered as a "sequence control instruction" in a CPU instruction set?',
    opts: [
      'Adding two numbers',
      'Comparing two numbers',
      'Incrementing the value of a register',
      'Add the values of two registers if the "Carry Flag" is set',
      'None of the above',
    ],
    ans: 4,
    exp: 'Sequence control (program control) instructions alter the Program Counter (PC), such as jump, branch, call, and return. Adding, comparing, incrementing, and conditional addition are ALU/data-processing operations, so None of the above.',
  },
  {
    id: 'cs25-q51',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Concept MCQ',
    text: 'Which of the following types of memory has the fastest access speed for the CPU instructions?',
    opts: [
      'Registers',
      'L1 Chache memory',
      'L2 Cache memory',
      'Main memory',
      'Peripheral memory',
    ],
    ans: 0,
    exp: 'CPU registers sit directly inside the processor core and provide the fastest access speed in the memory hierarchy, ahead of L1 cache, L2 cache, and main memory.',
  },
  {
    id: 'cs25-q52',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Concept MCQ',
    text: 'Which of the following statements is **NOT true** about non-volatile memory in a computer system?',
    opts: [
      'They usually contain startup code of the computer',
      'Their content can be written only when the memory chip is manufactured.',
      'They do not lose their content when the computer is powered down.',
      'In a typical PC they form only a small part of the total memory space.',
      'Certain types of non-volatile memory can be changed using special techniques.',
    ],
    ans: 1,
    exp: 'Only masked ROM is written solely at manufacture time; many non-volatile memories (PROM, EPROM, EEPROM, Flash) can be programmed or rewritten after manufacture. Thus (b) is NOT true.',
  },
  {
    id: 'cs25-q53',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Concept MCQ',
    text: 'Which of the following is **NOT** a function of the signals in a control bus of a computer?',
    opts: [
      'Notifying the memory when a valid address is present in the system bus during a memory access cycle.',
      'Informing whether the bus system contains a valid memory address or an IO port address.',
      'Specifying the address of the port from which the data is to be read.',
      'Requesting the CPU to hold when the memory is not ready to copy a data value being written to the memory.',
      'Providing a clock input to synchronize with external devices.',
    ],
    ans: 2,
    exp: 'Specifying the address of a memory location or I/O port is the job of the **address bus**, not the control bus.',
  },
  {
    id: 'cs25-q54',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Concept MCQ',
    text: 'Which of the following is **NOT** included in the OPERAND part of a CPU instruction?',
    opts: [
      'Address of a memory location where the data element is stored.',
      'Name of a CPU register.',
      'A data element to be used by the CPU instruction.',
      'An index to a memory location where the data can be found.',
      'Length of the instruction (i.e. how many bytes)',
    ],
    ans: 4,
    exp: 'Operands specify registers, immediate values, memory addresses, or index offsets. The instruction length is implied by the opcode/addressing mode, not stored as an operand.',
  },
  {
    id: 'cs25-q55',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Concept MCQ',
    text: 'Which of the following is **NOT** a function of the ALU in a CPU?',
    opts: [
      'Adding values stored in two registers',
      'Negating the value stored in a register',
      'Loading the operands from memory',
      'Updating the FLAG register-based status of arithmetic instructions.',
      'Computing the binary AND between two values.',
    ],
    ans: 2,
    exp: 'The ALU performs arithmetic and bitwise logic operations and updates status flags. Fetching/loading operands from memory is handled by the Control Unit and memory interface (MAR/MDR).',
  },
  {
    id: 'cs25-q56',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Concept MCQ',
    text: 'Which of the following is **NOT** a constraint found in the Von-Neumann architecture?',
    opts: [
      'Each instruction operates only on a single data element',
      'Every operation must be carried out through the CPU',
      'Each operation must load a new instruction from memory',
      'Every operation must be synchronized to the same clock signal',
      'All of the above are constraints in the Von-Neumann architecture',
    ],
    ans: 4,
    exp: 'In the classical Von-Neumann architecture (SISD, single shared bus/memory, synchronous CPU-centric execution), all four statements (a)–(d) are characteristic constraints.',
  },
  {
    id: 'cs25-q57',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Concept MCQ',
    text: 'Which of the following will **NOT** enhance the throughput of a CPU?',
    opts: [
      'Having SIMD instructions',
      'Multiplying clock rates to external components (e.g., memory)',
      'Instruction pre-fetching',
      'Instruction pipelining',
      'Using internal clock multipliers',
    ],
    ans: 1,
    exp: 'External components such as main memory run slower than the CPU core; you cannot simply multiply external clock rates to speed up the CPU (instead CPUs use internal clock multipliers, caches, pipelining, pre-fetching, and SIMD).',
  },
  {
    id: 'cs25-q58',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Memory Calculation',
    text: 'A microprocessor has a 16-bit address bus and 16-bit data bus. What is the maximum size of the memory that can be connected to the microprocessor?',
    opts: [
      '1 Mega-byte',
      '65535 bytes',
      '65,536 bytes',
      '131,072 bytes',
      '131,071 bytes',
    ],
    ans: 3,
    exp: 'A 16-bit address bus can address $2^{16} = 65{,}536$ distinct memory locations. With a 16-bit (2-byte) data bus per addressable location, the maximum memory size is $65{,}536 \\times 2 = 131{,}072$ bytes (128 KB).',
  },

  // ── Q59–Q63: Recursion & Divide-and-Conquer ──────────────────────────────────
  {
    id: 'cs25-q59',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Code Analysis',
    text: 'What is the function computed by the Python code shown below?',
    code: `def func1(a, b):
    if b == 0:
        return 0
    else:
        return a+func1(a, b-1)`,
    opts: [
      'Sum of numbers from a to b',
      'Fibonacci sequence from a to b',
      'Multiplication of a and b',
      'Exponentiation of a to the power of b',
      'Exponentiation of b to the power of a',
    ],
    ans: 2,
    exp: '<code>func1(a, b)</code> adds <code>a</code> to itself <code>b</code> times (for non-negative integer <code>b</code>), computing $a \\times b$.',
  },
  {
    id: 'cs25-q60',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Code Completion',
    text: 'The function <code>func2</code> is used to calculate the sum of elements in a numeric data array. The correct Python code at blank P for the recursive case should be:',
    code: `def func2(data, x, y):
    if x > y:
        return 0
    elif x == y:
        return data[x]
    z = (x + y) // 2
    return (..... P ......)`,
    opts: [
      '<code>func2(data, x, y) + func2(data, y, z)</code>',
      '<code>func2(data, x, y-1) + func2(data, y+1, z)</code>',
      '<code>func2(data, x, z) + func2(data, z, y)</code>',
      '<code>func2(data, x, z-1) + func2(data, z+1, y)</code>',
      '<code>func2(data, x, z) + func2(data, z+1, y)</code>',
    ],
    ans: 4,
    exp: 'With midpoint <code>z = (x + y) // 2</code>, the range <code>[x..y]</code> partitions cleanly without overlap or omission into <code>[x..z]</code> and <code>[z+1..y]</code>: <code>func2(data, x, z) + func2(data, z+1, y)</code>.',
  },
  {
    id: 'cs25-q61',
    year: YEAR,
    unit: 'Recursion & Complexity',
    layoutTag: 'Shared Code · Q61–Q62',
    sharedGroupId: 'cs25-func3',
    sharedTitle: 'Recursive Function · func3 (Q61 – Q62)',
    sharedContext: FUNC3_SHARED_CONTEXT,
    sharedCode: FUNC3_SHARED_CODE,
    text: 'What is the function computed by the Python code above for an input array "data" of numeric values?',
    opts: [
      'Sum of numbers in the array',
      'Sum of numbers from x to y',
      'Position of value x in the array',
      'Position of value y in the array',
      'Check if values x and y are in the array',
    ],
    ans: 3,
    exp: '<code>func3</code> recursively scans <code>data</code> starting from index <code>x</code>, returning the index <code>x</code> where <code>data[x] == y</code> (or <code>-1</code> if not found) — i.e., the position of value <code>y</code> in the array.',
  },
  {
    id: 'cs25-q62',
    year: YEAR,
    unit: 'Recursion & Complexity',
    layoutTag: 'Shared Code · Q61–Q62',
    sharedGroupId: 'cs25-func3',
    sharedTitle: 'Recursive Function · func3 (Q61 – Q62)',
    sharedContext: FUNC3_SHARED_CONTEXT,
    sharedCode: FUNC3_SHARED_CODE,
    text: 'What is the time complexity of the function <code>func3</code> for an input array of $n$ numeric values?',
    opts: ['$O(1)$', '$O(\\log n)$', '$O(n)$', '$O(n \\log n)$', '$O(n^2)$'],
    ans: 2,
    exp: '<code>func3</code> performs a recursive linear search, examining at most $n$ elements with $O(1)$ work per call, so its worst-case time complexity is $O(n)$.',
  },
  {
    id: 'cs25-q63',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Code Completion',
    text: 'The function <code>func5</code> shown below is used to calculate the exponentiation of $a$ to the power of $n$ (that is, $a^n$). The correct code at blank Q for the recursive case should be:',
    code: `def func5(a, n):
    if n == 0:
        return 1
    b = ..... Q .....   # recursive case
    c = b * b
    if (n % 2) == 1:
        c = c * a
    return c`,
    opts: [
      '<code>func5(a, n//2)</code>',
      '<code>func5(a, n-1)</code>',
      '<code>func5(a, n//a)</code>',
      '<code>func5(a, n-2)</code>',
      '<code>func5(a, (n-1)//2)</code>',
    ],
    ans: 0,
    exp: 'Binary exponentiation computes $b = a^{\\lfloor n/2 \\rfloor} = \\texttt{func5(a, n//2)}$, squares it ($c = b^2$), and multiplies by $a$ when $n$ is odd.',
  },

  // ── Q64–Q66: Circular Buffer ADT ─────────────────────────────────────────────
  {
    id: 'cs25-q64',
    year: YEAR,
    unit: 'Data Structures & ADTs',
    layoutTag: 'Shared Code · Q64–Q66',
    sharedGroupId: 'cs25-circbuf',
    sharedTitle: 'Circular Buffer ADT · CircBuffer (Q64 – Q66)',
    sharedContext: CIRCBUF_SHARED_CONTEXT,
    sharedCode: CIRCBUF_SHARED_CODE,
    text: 'The code at blank R to update the variable <code>head</code>, that points to the start of the contents of the circular buffer, should be:',
    opts: [
      '<code>self.head = (self.head + 1) // self.size</code>',
      '<code>self.head = (self.head - 1) // self.size</code>',
      '<code>self.head = (self.head + 1) % self.size</code>',
      '<code>self.head = (self.head - 1) % self.size</code>',
      '<code>self.head = (self.head + self.count) % self.size</code>',
    ],
    ans: 2,
    exp: 'After dequeuing from <code>self.head</code>, the head pointer advances by 1 and wraps around using modulo <code>self.size</code>: <code>(self.head + 1) % self.size</code>.',
  },
  {
    id: 'cs25-q65',
    year: YEAR,
    unit: 'Data Structures & ADTs',
    layoutTag: 'Shared Code · Q64–Q66',
    sharedGroupId: 'cs25-circbuf',
    sharedTitle: 'Circular Buffer ADT · CircBuffer (Q64 – Q66)',
    sharedContext: CIRCBUF_SHARED_CONTEXT,
    sharedCode: CIRCBUF_SHARED_CODE,
    text: 'The code at blank S to update the variable <code>tail</code> that points to the end of the contents of the circular buffer, should be:',
    opts: [
      '<code>tail = (self.head + self.count) // self.size</code>',
      '<code>tail = (self.head + self.count) % self.size</code>',
      '<code>tail = (self.head + self.size) // self.count</code>',
      '<code>tail = (self.head + self.size) % self.count</code>',
      '<code>tail = (self.head + self.count + 1) % self.size</code>',
    ],
    ans: 1,
    exp: 'The next free slot at the back of the queue is <code>self.count</code> positions ahead of <code>self.head</code> modulo <code>self.size</code>: <code>(self.head + self.count) % self.size</code>.',
  },
  {
    id: 'cs25-q66',
    year: YEAR,
    unit: 'Data Structures & ADTs',
    layoutTag: 'Shared Code · Q64–Q66',
    sharedGroupId: 'cs25-circbuf',
    sharedTitle: 'Circular Buffer ADT · CircBuffer (Q64 – Q66)',
    sharedContext: CIRCBUF_SHARED_CONTEXT,
    sharedCode: CIRCBUF_SHARED_CODE,
    text: 'When the program is executed, which of the following values will never get stored in the circular buffer?',
    opts: ['3', '4', '5', '6', 'None of the above'],
    ans: 0,
    exp: '<code>cb = CircBuffer(3)</code> has capacity 3. The loop <code>for i in range(4)</code> stores 0, 1, and 2, then <code>cb.put(3)</code> returns <code>False</code> because the buffer is full. Subsequent calls each <code>get()</code> one item before putting 4, 5, and 6, so 3 is never stored.',
  },

  // ── Q67–Q69: Undirected Graph ADT ────────────────────────────────────────────
  {
    id: 'cs25-q67',
    year: YEAR,
    unit: 'Graphs & ADTs',
    layoutTag: 'Shared Code · Q67–Q69',
    sharedGroupId: 'cs25-udgraph',
    sharedTitle: 'Undirected Graph ADT · UDGraph (Q67 – Q69)',
    sharedContext: UDGRAPH_SHARED_CONTEXT,
    sharedCode: UDGRAPH_SHARED_CODE,
    text: 'The code at blank T to initialize the graph to store <code>vert</code> number of vertices, should be:',
    opts: [
      '<code>self.matrix = [[0] * (vert-1) for _ in range(vert)]</code>',
      '<code>self.matrix = [[0] * vert for _ in range(vert-1)]</code>',
      '<code>self.matrix = [[0] * vert for _ in range(vert)]</code>',
      '<code>self.matrix = [[0] * (vert+1) for _ in range(vert)]</code>',
      '<code>self.matrix = [[0] * vert for _ in range(vert+1)]</code>',
    ],
    ans: 2,
    exp: 'An adjacency matrix for <code>vert</code> vertices is a $\\texttt{vert} \\times \\texttt{vert}$ 2D list of zeros: <code>[[0] * vert for _ in range(vert)]</code>.',
  },
  {
    id: 'cs25-q68',
    year: YEAR,
    unit: 'Graphs & ADTs',
    layoutTag: 'Shared Code · Q67–Q69',
    sharedGroupId: 'cs25-udgraph',
    sharedTitle: 'Undirected Graph ADT · UDGraph (Q67 – Q69)',
    sharedContext: UDGRAPH_SHARED_CONTEXT,
    sharedCode: UDGRAPH_SHARED_CODE,
    text: 'The code at blank U to perform a range check on adding an edge to the graph, should be:',
    opts: [
      '<code>(i >= 0) and (i < (self.vertices-1)) and (j >= 0) and (j < (self.vertices-1))</code>',
      '<code>(i > 0) and (i < (self.vertices+1)) and (j > 0) and (j < (self.vertices+1))</code>',
      '<code>(i >= 0) and (i < (self.vertices+1)) and (j >= 0) and (j < (self.vertices+1))</code>',
      '<code>(i > 0) and (i < (self.vertices-1)) and (j >= 0) and (j < (self.vertices-1))</code>',
      '<code>(i >= 0) and (i < self.vertices) and (j >= 0) and (j < self.vertices)</code>',
    ],
    ans: 4,
    exp: 'Valid 0-based vertex indices satisfy $0 \\le i < \\texttt{self.vertices}$ and $0 \\le j < \\texttt{self.vertices}$.',
  },
  {
    id: 'cs25-q69',
    year: YEAR,
    unit: 'Graphs & ADTs',
    layoutTag: 'Shared Code · Q67–Q69',
    sharedGroupId: 'cs25-udgraph',
    sharedTitle: 'Undirected Graph ADT · UDGraph (Q67 – Q69)',
    sharedContext: UDGRAPH_SHARED_CONTEXT,
    sharedCode: UDGRAPH_SHARED_CODE,
    text: 'The function <code>findPath</code> is used to calculate a path from start vertex to end vertex. The correct code at blank V for the recursive step should be:',
    opts: [
      '<code>newpath = self.findPath(startV, nextV, path)</code>',
      '<code>newpath = self.findPath(startV, nextV, path + endV)</code>',
      '<code>newpath = self.findPath(nextV, endV, startV + path)</code>',
      '<code>newpath = self.findPath(nextV, endV, path)</code>',
      '<code>newpath = self.findPath(nextV, endV, startV + [])</code>',
    ],
    ans: 3,
    exp: '<code>startV</code> has already been appended to <code>path</code>, so the recursive DFS call searches from <code>nextV</code> to <code>endV</code> passing the current <code>path</code>: <code>newpath = self.findPath(nextV, endV, path)</code>.',
  },

  // ── Q70: maxDistance ─────────────────────────────────────────────────────────
  {
    id: 'cs25-q70',
    year: YEAR,
    unit: 'Algorithms',
    layoutTag: 'Code Completion',
    text: "The function <code>maxDistance</code> shown below is used to calculate the maximum distance between two equal values in the input data array. For example, the execution of Python code <code>maxDistance([1, 0, 3, 3, 2, 0, 2, 5])</code> will return 4, because the maximum distance is between the two 0's and the distance is 4. The correct code at blank W for the condition should be:",
    code: `def maxDistance(data):
    maxd = 0
    for i in range(0, len(data) - 1):
        for j in range(i+1, len(data)):
            if data[i] == data[j]:
                if ..... W .....:  # condition
                    maxd = j-i
    return maxd`,
    opts: [
      '<code>maxd < ((i+j) // 2)</code>',
      '<code>maxd < ((i+j) % 2)</code>',
      '<code>maxd < (i-j)</code>',
      '<code>maxd < (j-i)</code>',
      '<code>maxd < j</code>',
    ],
    ans: 3,
    exp: 'Since <code>j > i</code>, the distance between the two equal elements is <code>j - i</code>. We update <code>maxd = j - i</code> whenever <code>maxd < (j - i)</code>.',
  },

  // ── Q71–Q72: equalContent ────────────────────────────────────────────────────
  {
    id: 'cs25-q71',
    year: YEAR,
    unit: 'Dictionaries & Hashing',
    layoutTag: 'Shared Code · Q71–Q72',
    sharedGroupId: 'cs25-equalcontent',
    sharedTitle: 'Array Equality · equalContent (Q71 – Q72)',
    sharedContext: EQUALCONTENT_SHARED_CONTEXT,
    sharedCode: EQUALCONTENT_SHARED_CODE,
    text: 'What is the purpose of the statement in <code>code line X</code>?',
    opts: [
      'Check if an item in the input array a is already in the dictionary <code>dict</code>',
      'To insert an item from the input array a into the dictionary <code>dict</code>',
      'To update the count of an item from the input array a in the dictionary <code>dict</code>',
      'To get an item from the dictionary <code>dict</code> and increment its value',
      'None of the above',
    ],
    ans: 2,
    exp: '<code>dict[x] = dict.get(x, 0) + 1</code> maintains a frequency map by updating (initializing to 1 or incrementing) the count of each item <code>x</code> from array <code>a</code> in <code>dict</code>.',
  },
  {
    id: 'cs25-q72',
    year: YEAR,
    unit: 'Dictionaries & Hashing',
    layoutTag: 'Shared Code · Q71–Q72',
    sharedGroupId: 'cs25-equalcontent',
    sharedTitle: 'Array Equality · equalContent (Q71 – Q72)',
    sharedContext: EQUALCONTENT_SHARED_CONTEXT,
    sharedCode: EQUALCONTENT_SHARED_CODE,
    text: 'What is the purpose of the statement in <code>code line Y</code>?',
    opts: [
      'To check if the value x is in array a but not in array b',
      'To check if the value x is in array b but not in array a',
      'To check if the value x is not in the dictionary',
      'To check if the value x is in the dictionary',
      'None of the above',
    ],
    ans: 2,
    exp: '<code>if x not in dict:</code> directly checks whether the value <code>x</code> is not present as a key in the dictionary <code>dict</code> (if so, <code>b</code> contains an element absent from <code>a</code> and the function returns <code>False</code>).',
  },

  // ── Q73–Q74: func6 ───────────────────────────────────────────────────────────
  {
    id: 'cs25-q73',
    year: YEAR,
    unit: 'Strings & Lists',
    layoutTag: 'Shared Code · Q73–Q74',
    sharedGroupId: 'cs25-func6',
    sharedTitle: 'Character Replacement · func6 (Q73 – Q74)',
    sharedContext: FUNC6_SHARED_CONTEXT,
    sharedCode: FUNC6_SHARED_CODE,
    text: 'The variable <code>u</code> is initialized as (in <code>code line Z</code>)',
    opts: [
      'an empty string',
      'an empty character array',
      'a string of spaces of length of string s',
      'a character array of spaces of length of string s',
      'None of the above',
    ],
    ans: 3,
    exp: '<code>[\' \' for _ in range(len(s))]</code> creates a list (character array) of <code>len(s)</code> single-space characters.',
  },
  {
    id: 'cs25-q74',
    year: YEAR,
    unit: 'Strings & Lists',
    layoutTag: 'Shared Code · Q73–Q74',
    sharedGroupId: 'cs25-func6',
    sharedTitle: 'Character Replacement · func6 (Q73 – Q74)',
    sharedContext: FUNC6_SHARED_CONTEXT,
    sharedCode: FUNC6_SHARED_CODE,
    text: "When the code <code>print(func6('test','t','T'))</code> is executed, the output will be",
    opts: [
      "<code>['t', 'e', 's', 't']</code>",
      "<code>['T', 'e', 's', 'T']</code>",
      '<code>test</code>',
      '<code>TesT</code>',
      'None of the above',
    ],
    ans: 1,
    exp: '<code>func6</code> copies each character of <code>\'test\'</code> into list <code>u</code>, replacing <code>\'t\'</code> with <code>\'T\'</code>, and returns the list <code>[\'T\', \'e\', \'s\', \'T\']</code>.',
  },

  // ── Q75: str2int ─────────────────────────────────────────────────────────────
  {
    id: 'cs25-q75',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Code Completion',
    text: 'The function <code>str2int</code> shown below is used to convert a number given as a string to an integer. For example, the execution of Python code <code>print(str2int("12345")+1)</code> will output <code>12346</code>. The correct code at blank A for the recursive step should be:',
    code: `def str2int(str, index=0):
    if index == len(str):
        return 0
    digit = int(str[index])
    return ..... A .....  # recursive step`,
    opts: [
      '<code>digit *(10 **(len(str) - index-2)) + str2int(str, index+1)</code>',
      '<code>digit *(10 **(len(str) - index-1)) + str2int(str, index+1)</code>',
      '<code>digit *(10 **(len(str) - index)) + str2int(str, index+1)</code>',
      '<code>digit *(10 **(len(str) - index+1)) + str2int(str, index+1)</code>',
      '<code>digit *(10 **(len(str) - index+2)) + str2int(str, index+1)</code>',
    ],
    ans: 1,
    exp: 'For <code>"12345"</code> (length 5), the digit at <code>index = 0</code> (<code>1</code>) has place value $10^{5 - 0 - 1} = 10^4$, and the last digit at <code>index = 4</code> has place value $10^0$. Hence <code>digit * (10 ** (len(str) - index - 1)) + str2int(str, index + 1)</code>.',
  },

  // ── Q76–Q78: Quick Sort ──────────────────────────────────────────────────────
  {
    id: 'cs25-q76',
    year: YEAR,
    unit: 'Sorting Algorithms',
    layoutTag: 'Shared Code · Q76–Q78',
    sharedGroupId: 'cs25-quicksort',
    sharedTitle: 'Sorting · quickSort (Q76 – Q78)',
    sharedContext: QUICKSORT_SHARED_CONTEXT,
    sharedCode: QUICKSORT_SHARED_CODE,
    text: 'What is the criteria used in selecting the <code>pivot</code> element in the <code>partition</code> function?',
    opts: [
      'Divide the array into roughly equal size partitions',
      'Select the value that is as close as possible to the mid value in the array',
      'Select a high value that is close to the left side of the array',
      'Select a low value that is close to the right side of the array',
      'None of the above',
    ],
    ans: 0,
    exp: 'The ideal criterion for pivot selection in quicksort is to divide the array into roughly equal-sized partitions so the recursion depth stays $O(\\log n)$ and overall time stays $O(n \\log n)$.',
  },
  {
    id: 'cs25-q77',
    year: YEAR,
    unit: 'Sorting Algorithms',
    layoutTag: 'Shared Code · Q76–Q78',
    sharedGroupId: 'cs25-quicksort',
    sharedTitle: 'Sorting · quickSort (Q76 – Q78)',
    sharedContext: QUICKSORT_SHARED_CONTEXT,
    sharedCode: QUICKSORT_SHARED_CODE,
    text: 'For the code at blank B to select the pivot element, what is the most preferable method from the given set of options below?',
    opts: [
      '<code>pivot = low</code>',
      '<code>pivot = high</code>',
      '<code>pivot = (low + high) // 2</code>',
      '<code>pivot = random.randint(low, high)</code>',
      '<code>pivot = random.randint((low // 2),(high // 2))</code>',
    ],
    ans: 3,
    exp: 'Choosing a random pivot in <code>[low, high]</code> via <code>random.randint(low, high)</code> avoids deterministic $O(n^2)$ worst-case behavior on already-sorted or reverse-sorted inputs.',
  },
  {
    id: 'cs25-q78',
    year: YEAR,
    unit: 'Sorting Algorithms',
    layoutTag: 'Shared Code · Q76–Q78',
    sharedGroupId: 'cs25-quicksort',
    sharedTitle: 'Sorting · quickSort (Q76 – Q78)',
    sharedContext: QUICKSORT_SHARED_CONTEXT,
    sharedCode: QUICKSORT_SHARED_CODE,
    text: 'The code at blank C, to recursively call the sorting function, should be:',
    opts: [
      '<code>quickSort(data, low, piv-1); quickSort(data, piv+1, high)</code>',
      '<code>quickSort(data, low, piv); quickSort(data, piv, high)</code>',
      '<code>quickSort(data, low, piv-1); quickSort(data, piv, high)</code>',
      '<code>quickSort(data, low, piv); quickSort(data, piv+1, high)</code>',
      'None of the above',
    ],
    ans: 0,
    exp: 'After <code>partition</code> places the pivot in its final sorted position <code>piv</code>, we recursively sort the left subarray <code>[low..piv-1]</code> and the right subarray <code>[piv+1..high]</code>.',
  },

  // ── Q79–Q80: Sorting Concepts ────────────────────────────────────────────────
  {
    id: 'cs25-q79',
    year: YEAR,
    unit: 'Sorting Algorithms',
    layoutTag: 'Concept MCQ',
    text: 'Which one of the following statements about quick sort is **incorrect**?',
    opts: [
      'It is an algorithm based on the divide-and-conquer paradigm',
      'It is efficient for large data sets',
      'It is memory efficient',
      'It is less efficient for small data sets',
      'It is an algorithm with high run-time efficiency due to the use of recursive calls',
    ],
    ans: 4,
    exp: 'Quick sort\'s efficiency comes from its divide-and-conquer partitioning ($O(n \\log n)$ average time) and good cache locality — recursive calls themselves add function-call overhead rather than causing high run-time efficiency.',
  },
  {
    id: 'cs25-q80',
    year: YEAR,
    unit: 'Sorting Algorithms',
    layoutTag: 'Concept MCQ',
    text: 'Which one of the following statements about merge sort is **incorrect**?',
    opts: [
      'It is an algorithm based on the divide-and-conquer paradigm',
      'It is efficient for large data sets',
      'It is not memory efficient',
      'It is less efficient for small data sets',
      'It is an algorithm with high run-time efficiency due to the use of recursive calls',
    ],
    ans: 4,
    exp: 'Just as with quick sort, merge sort\'s $O(n \\log n)$ efficiency comes from balanced divide-and-conquer merging, not from the use of recursive calls (which introduce stack/call overhead).',
  },
];

