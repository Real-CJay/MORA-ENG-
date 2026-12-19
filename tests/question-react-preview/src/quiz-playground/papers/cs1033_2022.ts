import type { DataTableSpec, PlaygroundQuestion } from '../types';

const YEAR = '20 Batch · Jan 2022';

const FIG1_SHARED_CONTEXT =
  'Consider the flowchart in Fig. 1 to answer the next three questions. The algorithm takes inputs as a list <code>L</code> of positive integers and a positive integer $N$, where $N = \\text{length of } L$ and $N > 1$. The starting index of <code>L</code> is 0. The algorithm is expected to output the minimum and maximum elements in <code>L</code>. Three blanks <strong>(A)</strong>, <strong>(B)</strong> and <strong>(C)</strong> are to be filled in.';

const POWER_SHARED_CONTEXT =
  'Consider the following algorithm to answer the next three questions. The algorithm is expected to take as input two positive integers $x$ and $n$ and output $x^n$, that is the $n$-th power of $x$. Note that the algorithm uses the following two properties: (1) If $n$ is odd: $x^n = x \\cdot (x^{n/2}) \\cdot (x^{n/2})$; (2) If $n$ is even: $x^n = (x^{n/2}) \\cdot (x^{n/2})$. Two blanks <strong>(D)</strong> and <strong>(E)</strong> are to be filled in. Note that <code>*</code> is the multiplication operator.';

const POWER_SHARED_CODE = `1.  Start
2.  Input x and n
3.  P <- 1
4.  if n = 0 then go to Step 9
5.  if ....(D).... then P <- P * x
6.  x = x * x
7.  .... (E) ....
8.  Go to Step 4
9.  Output P
10. Stop`;

const IEEE754_SHARED_CONTEXT =
  'The IEEE single-precision format for floating-point representation uses 32 bits, which is divided as follows: <code>sign -> 1 bit</code>, <code>exponent -> 8 bits</code>, <code>mantissa -> 23 bits</code>. Answer the next two (2) questions based on the IEEE-754 Single Precision format.';

const DEQUE_SHARED_CONTEXT =
  'Consider the following abstract data type Deque implemented in Python to provide the behavior of a queue and stack simultaneously to answer the next three (3) questions. Fill the three blanks (P), (Q), and (R) in the following Python code and write them as answers to the next three (3) questions.';

const DEQUE_SHARED_CODE = `buffer = []
size = 0

def insert(data): # insert item to queue
    global buffer
    global size

    buffer.append(data)
    size += 1

def remove(): # remove item from queue
    global buffer
    global size

    if(size > 0):
        data = buffer[0]
        buffer = _____(P)_____
        size -= 1
        return data
    else:
        return None

def push(data): # push item to stack
    _____(Q)_____

def pop(): # pop item from stack
    global buffer
    global size

    if(size > 0):
        size -= 1
        data = buffer[size]
        buffer = _____(R)_____
        return data
    else:
        return None`;

const LINKEDLIST_SHARED_CONTEXT =
  'Consider the following abstract data type Linked List implemented in Python to provide the behavior of a dynamically growing list to answer the next three (3) questions. Fill the three blanks (P), (Q) and (R) in the following Python code and write them as answers to the next three (3) questions.';

const LINKEDLIST_SHARED_CODE = `class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None

    def insert(self,node): # insert new node at the end of list
        if self.head == None:
            _____(P)_____
        else:
            ptr = self.head
            while(_____(Q)_____):
                _____(R)_____
            ptr.next = node`;

const REC_MAX_SHARED_CONTEXT =
  'Consider the following recursive Python function for finding the maximum value in an array to answer the next three (3) questions. As an example, the function call <code>func([13, 19, 11, 17], 4)</code> will return the value <code>19</code>. Fill the three blanks (P), (Q), and (R) in the following Python code and write them as answers to the next three (3) questions.';

const REC_MAX_SHARED_CODE = `def func(a,n):
    # base case
    if(n == _____(P)_____):
        return a[0]
    # recursive case
    else:
        x = _____(Q)_____
        if(x > a[n - 1]):
            return x
        else:
            return _____(R)_____`;

const REC_POW_SHARED_CONTEXT =
  'Consider the following recursive Python function for computing the exponentiation $a^b$ to answer the next three (3) questions. As an example, the function call <code>func(2, 10)</code> will return the value <code>1024</code>. Fill the three blanks (P), (Q), and (R) in the following Python code and write them as answers to the next three (3) questions.';

const REC_POW_SHARED_CODE = `def func(a, b):
    # base case
    if (b == 0):
        return _____(P)_____

    # recursive case
    if (b % 2 == 0):
        return _____(Q)_____

    return _____(R)_____`;

const STR2INT_SHARED_CONTEXT =
  'Consider the following recursive Python function for converting a string to a number to answer the next three (3) questions. As an example, the function call <code>func("2021", 0)</code> will return the integer value <code>2021</code>. Fill the three blanks (P), (Q), and (R) in the following Python code and write them as answers to the next three (3) questions.';

const STR2INT_SHARED_CODE = `def func(s,n):

    # base case
    if len(s) == 1:
        return _____(P)_____

    # add the next value in the string to number
    n = (ord(s[0:1]) - ord('0')) + _____(Q)_____

    # recursive case
    return _____(R)_____`;

const BTREE_SHARED_CONTEXT =
  'To answer the next four (4) questions, consider the following divide-and-conquer paradigm based Python function for finding the total value of a binary tree in which each node stores a value. As an example, for the binary tree shown in the figure below, it will return the value <code>99</code>. Fill the four blanks (P), (Q), (R) and (S) in the following Python code and write them as answers to the next four (4) questions.';

const BTREE_SHARED_CODE = `class Node():
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

def getNodeValueTotal(root):
    if (root == None):
        return 0

    total = root.value
    # divide and conquer
    if (_____(P)_____):
        _____(Q)_____
    if(_____(R)_____):
        _____(S)_____
    return total`;

const HASHTABLE_SHARED_CONTEXT =
  'Consider the following hash table data structure implemented in Python that handles hash collisions by linear probing to answer the next four (4) questions. Fill the four blanks (P), (Q), (R) and (S) in the following Python code and write them as answers to the next four (4) questions.';

const HASHTABLE_SHARED_CODE = `hash_table = [None] * 10

# compute the hash code to be between 0 and
# the length of the hash table
def hash_code(key):
    return _____(P)_____

def insert(hash_table, key, value):
    hash_key = hash_code(key)
    if hash_table[hash_key] == None:
        hash_table[hash_key] = value
    else:
        inserted = False
        count = len(hash_table)
        while((not inserted) and (count > 0)):
            # update the hash_key to linearly probe for
            # a free slot in the table
            hash_key = (_____(Q)_____) % len(hash_table)
            count -= 1
            if _____(R)_____:
                hash_table[hash_key] = value
                inserted = True

        if(not inserted):
            print(value,'could not be inserted')

# add the ASCII values of the characters in the input string
# together to compute the key
def derive_key(str):
    key = 0
    for _____(S)_____:
        key += ord(str[i])
    return key`;

const CPU_ALU_SHARED_CONTEXT =
  'The illustration in the Figure below shows part of the CPU internal structure containing the ALU, a few registers and interconnections between them for data transfer. Note that arrows indicate the possible direction of data transfer through these connections. Based on the diagram, indicate which of the following CPU operations would be possible or not possible.';

const CPU_PERF_SHARED_CONTEXT =
  'Table 1 below shows the number of clock cycles required by two CPUs to carry out its internal operations (assume that 0 clock cycles are used for any operation not included in the table). The percentage of different types of instructions used in a particular machine language program that process a batch of data records is illustrated in Table 2 below.';

const CPU_PERF_TABLE: DataTableSpec = {
  caption: 'Table 1 (Clock cycles per operation) & Table 2 (Instruction mix in program)',
  headers: ['Operation / Instruction type', 'CPU Alpha (# cycles)', 'CPU Beta (# cycles)', 'Program % (Table 2)'],
  rows: [
    ['Loading from memory to an internal register', '6', '3', '40%'],
    ['Storing in memory from an internal register', '8', '4', '20%'],
    ['ALU / Arithmetical and logical operations', '4', '8', '10%'],
    ['Copying data between two internal registers', '2', '2', '20%'],
    ['Decoding an instruction (all instructions / No operations)', '2', '2', '10% (NOP)'],
  ],
};

export const CS1033_2022_QUESTIONS: PlaygroundQuestion[] = [
  // ── Q1–Q3: Fig. 1 Min/Max Flowchart ─────────────────────────────────────────
  {
    id: 'cs22-q1',
    numberLabel: '1',
    year: YEAR,
    unit: 'Algorithms & Flowcharts',
    layoutTag: 'Short Answer · Flowchart',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-fig1-group',
    sharedTitle: 'Fig. 1 — Min & Max Flowchart (Q1–Q3)',
    sharedContext: FIG1_SHARED_CONTEXT,
    diagram: 'cs22-fig1',
    diagramLabel: 'Fig. 1 — Min / Max Flowchart',
    text: 'For the algorithm to work as expected, what should be in blank <strong>(A)</strong> in Fig. 1?',
    opts: [],
    ans: -1,
    exp: 'Answer: `min > L[x]` (or `L[x] < min`) — When the Yes branch executes `min <- L[x]`, we only want to update `min` if the current element `L[x]` is smaller than `min`.',
  },
  {
    id: 'cs22-q2',
    numberLabel: '2',
    year: YEAR,
    unit: 'Algorithms & Flowcharts',
    layoutTag: 'Short Answer · Flowchart',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-fig1-group',
    sharedTitle: 'Fig. 1 — Min & Max Flowchart (Q1–Q3)',
    sharedContext: FIG1_SHARED_CONTEXT,
    diagram: 'cs22-fig1',
    diagramLabel: 'Fig. 1 — Min / Max Flowchart',
    text: 'For the algorithm to work as expected, what should be in blank <strong>(B)</strong> in Fig. 1?',
    opts: [],
    ans: -1,
    exp: 'Answer: `max <- L[x]` — When `max < L[x]` is true (Yes branch), `max` must be updated to the larger element `L[x]`.',
  },
  {
    id: 'cs22-q3',
    numberLabel: '3',
    year: YEAR,
    unit: 'Algorithms & Flowcharts',
    layoutTag: 'Short Answer · Flowchart',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-fig1-group',
    sharedTitle: 'Fig. 1 — Min & Max Flowchart (Q1–Q3)',
    sharedContext: FIG1_SHARED_CONTEXT,
    diagram: 'cs22-fig1',
    diagramLabel: 'Fig. 1 — Min / Max Flowchart',
    text: 'For the algorithm to work as expected, what should be in blank <strong>(C)</strong> in Fig. 1?',
    opts: [],
    ans: -1,
    exp: 'Answer: `x < N` — Since indices run from $0$ to $N - 1$ and `x` is incremented before the check, the loop should continue (Yes branch) while `x < N`.',
  },

  // ── Q4–Q7: Programming Concepts ─────────────────────────────────────────────
  {
    id: 'cs22-q4',
    numberLabel: '4',
    year: YEAR,
    unit: 'Algorithms & Flowcharts',
    layoutTag: 'Fill in the Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'When we use flowcharts to express algorithms, the decision ($\\diamond$) symbol is used to implement the selection control structure and the ________________ control structure.',
    opts: [],
    ans: -1,
    exp: 'Answer: `repetition` (or `iteration` / `loop`) — A decision diamond branches either for selection (`if`/`else`) or for repetition/looping (`while`/`for`).',
  },
  {
    id: 'cs22-q5',
    numberLabel: '5',
    year: YEAR,
    unit: 'Programming Concepts',
    layoutTag: 'Fill in the Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'When a program has bugs (run-time or logic errors) that are difficult to find, using a software tool such as a __________ is generally the next step towards fixing the bugs.',
    opts: [],
    ans: -1,
    exp: 'Answer: `debugger` — A debugger allows stepping through code, setting breakpoints, and inspecting variable values to locate run-time or logic errors.',
  },
  {
    id: 'cs22-q6',
    numberLabel: '6',
    year: YEAR,
    unit: 'Programming Concepts',
    layoutTag: 'Fill in the Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'If we can code a program directly using the ____________ language, then a translation step that requires either a compiler or an interpreter will not be necessary before execution.',
    opts: [],
    ans: -1,
    exp: 'Answer: `machine` — Machine language consists of native binary CPU instructions that execute directly without a compiler or interpreter.',
  },
  {
    id: 'cs22-q7',
    numberLabel: '7',
    year: YEAR,
    unit: 'Programming Concepts',
    layoutTag: 'Yes / No',
    text: 'Suppose there are two Python programs A and B to solve a problem. If program A is much longer (has many more lines of code) than program B, then program A will always take more time to execute than program B.',
    opts: ['Yes', 'No'],
    ans: 1,
    exp: 'Execution time depends on algorithmic complexity, loops, and the number of operations executed at run-time—not simply on the number of lines of source code.',
  },

  // ── Q8–Q10: Fast Exponentiation Algorithm ───────────────────────────────────
  {
    id: 'cs22-q8',
    numberLabel: '8',
    year: YEAR,
    unit: 'Algorithms & Flowcharts',
    layoutTag: 'Short Answer · Pseudocode',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-power-group',
    sharedTitle: 'Computing $x^n$ Algorithm (Q8–Q10)',
    sharedContext: POWER_SHARED_CONTEXT,
    sharedCode: POWER_SHARED_CODE,
    text: 'In the above algorithm, what should be in the blank <strong>(D)</strong> for the algorithm to work as expected?',
    opts: [],
    ans: -1,
    exp: 'Answer: `n % 2 == 1` (or `n is odd` / `n % 2 != 0`) — Whenever the current exponent $n$ is odd, the accumulator $P$ is multiplied by the current base $x$.',
  },
  {
    id: 'cs22-q9',
    numberLabel: '9',
    year: YEAR,
    unit: 'Algorithms & Flowcharts',
    layoutTag: 'Short Answer · Pseudocode',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-power-group',
    sharedTitle: 'Computing $x^n$ Algorithm (Q8–Q10)',
    sharedContext: POWER_SHARED_CONTEXT,
    sharedCode: POWER_SHARED_CODE,
    text: 'In the above algorithm, what should be in the blank <strong>(E)</strong> for the algorithm to work as expected?',
    opts: [],
    ans: -1,
    exp: 'Answer: `n <- n // 2` (or `n = n // 2`) — After squaring $x$, $n$ must be integer-divided by 2 (floor division) to halve the remaining exponent.',
  },
  {
    id: 'cs22-q10',
    numberLabel: '10',
    year: YEAR,
    unit: 'Algorithms & Flowcharts',
    layoutTag: 'MCQ · Statements',
    sharedGroupId: 'cs22-power-group',
    sharedTitle: 'Computing $x^n$ Algorithm (Q8–Q10)',
    sharedContext: POWER_SHARED_CONTEXT,
    sharedCode: POWER_SHARED_CODE,
    text: 'Consider the following statements about the problem of computing $x^n$ and the algorithm given above.<br/>I. A recursive algorithm can be developed based on the same two properties (1) and (2) corresponding to the cases where $n$ is odd and even.<br/>II. A simpler alternative algorithm can be developed for computing $x^n$ using the property $x^n = x \\cdot (x^{n-1})$.<br/>III. The given algorithm will not work correctly if $n = 0$.<br/><br/>Which of the above is/are <strong>correct</strong>?',
    opts: ['I only.', 'II only.', 'III only.', 'I and II only.', 'I, II and III – all are correct.'],
    ans: 3,
    exp: 'I is correct (binary exponentiation can be written recursively, as in Q60–Q62). II is correct (simple repeated multiplication). III is false: if $n = 0$, Step 3 sets $P \\leftarrow 1$ and Step 4 immediately jumps to Step 9, outputting $1 = x^0$.',
  },

  // ── Q11–Q22: Python Basics, Expressions, Objects, Files & Conditionals ─────
  {
    id: 'cs22-q11',
    numberLabel: '11',
    year: YEAR,
    unit: 'Python Fundamentals',
    layoutTag: 'MCQ · Code Output',
    text: 'What will be the result when the following Python code is executed?',
    code: '2 ** (True * 5)',
    opts: ['1', '32', '10', 'An error message'],
    ans: 1,
    exp: 'In Python, `bool` is a subclass of `int` with `True == 1`. Thus `True * 5` is `5`, and `2 ** 5` evaluates to `32`.',
  },
  {
    id: 'cs22-q12',
    numberLabel: '12',
    year: YEAR,
    unit: 'Python Fundamentals',
    layoutTag: 'MCQ · Code Output',
    text: 'What will be the output of the following Python code?',
    code: 'print((3+2j) * int(2.45) ** len("UoM") - 0b011)',
    opts: ['21+16j', '3+2j', '-75+368j', '1+0j'],
    ans: 0,
    exp: '`int(2.45)` is `2`, `len("UoM")` is `3`, and `0b011` is `3`. Precedence gives `2 ** 3 = 8`, then `(3+2j) * 8 = 24+16j`, then `(24+16j) - 3 = 21+16j` (printed as `(21+16j)`).',
  },
  {
    id: 'cs22-q13',
    numberLabel: '13',
    year: YEAR,
    unit: 'Python Fundamentals',
    layoutTag: 'MCQ · Statements',
    text: 'Consider the following Python code:<br/><br/>Which of the following statements is/are <strong>correct</strong> <u>after the above code is executed</u>?<br/>I. Two integer objects will remain.<br/>II. The object whose value is 1500 has two names.<br/>III. Using the variable name "a" after this will generate an error.',
    code: `a = b = 1500
c = a
a = 2500
del a`,
    opts: ['I only.', 'II only.', 'III only.', 'I and II only.', 'I, II and III – all are correct.'],
    ans: 4,
    exp: 'Both `b` and `c` still refer to `1500` (II is true), and `del a` unbinds the name `a` so referencing `a` raises `NameError` (III is true). In the conceptual model taught in CS1033, `del a` removes the name binding while the `2500` object awaits garbage collection (I), matching option (e).',
  },
  {
    id: 'cs22-q14',
    numberLabel: '14',
    year: YEAR,
    unit: 'Python Fundamentals',
    layoutTag: 'MCQ · Statements',
    text: 'Consider the following statements about objects in Python.<br/>I. What operations can be performed on an object depends on its type.<br/>II. The type of a mutable object can change.<br/>III. There can be two objects having the same value but having no name.<br/><br/>Which of the above statements is/are <strong>correct</strong>?',
    opts: ['I only.', 'II only.', 'I and II only.', 'III only.', 'I and III only.'],
    ans: 4,
    exp: 'I is true (an object\'s type defines its valid operations). II is false (mutability means an object\'s value can change, not its type). III is true (e.g., elements inside a list or temporary/unreferenced objects can share the same value without having variable names).',
  },
  {
    id: 'cs22-q15',
    numberLabel: '15',
    year: YEAR,
    unit: 'Python Fundamentals',
    layoutTag: 'MCQ · Code Analysis',
    text: 'Consider the following Python code.<br/><br/>Which of the following is <strong>correct</strong> about the above 3 lines of code?',
    code: `a = [5, 6, [1, "UoM", 2], "xyz"]
b = a + 3
c = a[3] * 3`,
    opts: [
      'Code will be executed without a problem.',
      'The second line has an error; there is no other error.',
      'The third line has an error; there is no other error.',
      'The second and third lines have errors.',
    ],
    ans: 1,
    exp: 'Line 2 (`a + 3`) raises `TypeError: can only concatenate list (not "int") to list`. Line 3 (`a[3] * 3` = `"xyz" * 3` = `"xyzxyzxyz"`) is valid string repetition.',
  },
  {
    id: 'cs22-q16',
    numberLabel: '16',
    year: YEAR,
    unit: 'Python Fundamentals',
    layoutTag: 'MCQ · Code Analysis',
    text: 'Consider the following Python code.<br/><br/>Which of the following is <strong>correct</strong> about the above 3 lines of code?',
    code: `a = [5, 6, [1, "UoM", 2], "xyz"]
a[1] += 3
a[3][2] = "z"`,
    opts: [
      'Code will be executed without a problem.',
      'The second line has an error; there is no other error.',
      'The third line has an error; there is no other error.',
      'The second and third lines have errors.',
    ],
    ans: 2,
    exp: 'Line 2 updates `a[1]` from `6` to `9` (valid since lists are mutable). Line 3 attempts item assignment on `a[3]` (`"xyz"`), which raises `TypeError` because Python strings are immutable.',
  },
  {
    id: 'cs22-q17',
    numberLabel: '17',
    year: YEAR,
    unit: 'Python Fundamentals',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `a = [5, 6, [1, "UoM", 2], "xyz"]
b = 6
c = 'xy'
print(c in a and b in a or c in a[3])`,
    opts: [],
    ans: -1,
    exp: 'Answer: `True` — `c in a` is `False`, `b in a` is `True`, so `False and True` is `False`; then `c in a[3]` (`\'xy\' in "xyz"`) is `True`, and `False or True` evaluates to `True`.',
  },
  {
    id: 'cs22-q18',
    numberLabel: '18',
    year: YEAR,
    unit: 'Python Fundamentals',
    layoutTag: 'Yes / No',
    text: 'Is the following statement <strong>correct</strong>?<br/><br/>"In Python, comparison operators have a lower precedence than logical operators."',
    opts: ['Yes', 'No'],
    ans: 1,
    exp: 'No. In Python, comparison operators (`<`, `<=`, `==`, `in`, etc.) have a **higher** precedence than logical operators (`not`, `and`, `or`), so `x < 5 and y > 2` is parsed as `(x < 5) and (y > 2)`.',
  },
  {
    id: 'cs22-q19',
    numberLabel: '19',
    year: YEAR,
    unit: 'Python Fundamentals',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: 'print(0b01111011 & ~(0x91) | (0o114 >> 1))',
    opts: [],
    ans: -1,
    exp: 'Answer: `110` — `0b01111011` is `123`; `0x91` is `145` (`0b10010001`), so `~0x91` clears bits 7, 4, 0 giving `123 & ~145 = 0b01101010 = 106`; `0o114` is `76`, so `76 >> 1 = 38` (`0b00100110`). Finally `106 | 38 = 0b01101110 = 110`.',
  },
  {
    id: 'cs22-q20',
    numberLabel: '20',
    year: YEAR,
    unit: 'Python Fundamentals',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code, if the input is <code>"a b c d"</code>?',
    code: `instring = input('Enter your input: ')
s = instring.split()
print(s)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `[\'a\', \'b\', \'c\', \'d\']` — `str.split()` with no arguments splits on whitespace and returns a list of substrings.',
  },
  {
    id: 'cs22-q21',
    numberLabel: '21',
    year: YEAR,
    unit: 'Python Fundamentals',
    layoutTag: 'MCQ · Statements',
    text: 'The objective of the following Python code is to read a file and display its contents.<br/><br/>Consider the following statements about the above Python code:<br/>I. The code does not have any syntax errors.<br/>II. Code must be added to close the file.<br/>III. An exception could occur at run-time.<br/><br/>Which of the above statements is/are <strong>correct</strong> about the given Python code?',
    code: `with open('foo.txt', 'r') as fo:
    s = fo.read()
    print( "file contents:", s)`,
    opts: ['I only', 'II only', 'I and II only', 'III only', 'I and III only'],
    ans: 4,
    exp: 'I is true (valid Python 3 syntax). II is false because the `with` context manager automatically closes the file. III is true (e.g., `FileNotFoundError` if `foo.txt` does not exist).',
  },
  {
    id: 'cs22-q22',
    numberLabel: '22',
    year: YEAR,
    unit: 'Python Fundamentals',
    layoutTag: 'MCQ · Code Output',
    text: 'What will be the output of the following Python code, if the input is <code>\'LPGas\'</code>?',
    code: `x = len(input('Enter a word: '))
if (x >= 2):
    k = x ** 2
    if (x >= 4):
        k = k + 100
        if (x == 4):
            k = k + 200
        else:
            k = k + 300
    else:
        k = k + 500
else:
    k = x + 600
print(k)`,
    opts: ['410', '316', '425', '525'],
    ans: 2,
    exp: '`len(\'LPGas\')` is `5`. Since $x = 5 \\ge 2$, `k = 5 ** 2 = 25`; since $x \\ge 4$, `k = 125`; since $x \\neq 4$, the `else` branch adds `300`, giving `k = 425`.',
  },

  // ── Q23–Q28: Data Representation ────────────────────────────────────────────
  {
    id: 'cs22-q23',
    numberLabel: '23',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'Short Answer · Binary',
    kind: 'structured',
    marks: '1 mark',
    text: 'What is the minimum length of the register (number of bits) that can be used to represent $-253_{10}$ in two\'s complement?',
    opts: [],
    ans: -1,
    exp: 'Answer: `9` (9 bits) — An $n$-bit two\'s complement register represents $[-2^{n-1}, 2^{n-1}-1]$. 8 bits only goes down to $-128$, whereas 9 bits covers $[-256, 255]$, which includes $-253$.',
  },
  {
    id: 'cs22-q24',
    numberLabel: '24',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'MCQ · Binary',
    text: 'An integer is represented in 8-bit two\'s complement notation as $11011011_2$. What is the correct decimal value of this integer?',
    opts: ['$-37_{10}$', '$219_{10}$', '$218_{10}$', '$-38_{10}$'],
    ans: 0,
    exp: 'The sign bit is 1, so the value is negative: $-128 + 64 + 16 + 8 + 2 + 1 = -128 + 91 = -37_{10}$.',
  },
  {
    id: 'cs22-q25',
    numberLabel: '25',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'Short Answer · Floating Point',
    kind: 'structured',
    marks: '1 mark',
    text: 'How will the number $0.001456983952_{10}$ be represented in a decimal floating-point notation which has a 6-digit mantissa, the decimal point after the second digit from left and 10 as the base for the exponent?',
    opts: [],
    ans: -1,
    exp: 'Answer: `14.5698 × 10^-4` — Shifting the decimal point 4 places to the right places it after the second significant digit (`14.56983952 × 10^-4`), and truncating to a 6-digit mantissa gives `14.5698 × 10^-4`.',
  },
  {
    id: 'cs22-q26',
    numberLabel: '26',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'Short Answer · IEEE-754',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-ieee754-group',
    sharedTitle: 'IEEE-754 Single Precision (Q26–Q27)',
    sharedContext: IEEE754_SHARED_CONTEXT,
    text: 'If the decimal number $17.875$ is represented in this format, what is the exponent?',
    opts: [],
    ans: -1,
    exp: 'Answer: `10000011` ($131_{10}$) — $17.875_{10} = 10001.111_2 = 1.0001111_2 \\times 2^4$. With the IEEE-754 single-precision bias of $127$, the stored 8-bit exponent is $4 + 127 = 131_{10} = 10000011_2$.',
  },
  {
    id: 'cs22-q27',
    numberLabel: '27',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'Short Answer · IEEE-754',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-ieee754-group',
    sharedTitle: 'IEEE-754 Single Precision (Q26–Q27)',
    sharedContext: IEEE754_SHARED_CONTEXT,
    text: 'How many insignificant zero digits (trailing zeros) are there in the mantissa?',
    opts: [],
    ans: -1,
    exp: 'Answer: `16` — The fractional part of $1.0001111_2$ has 7 significant bits (`0001111`), leaving $23 - 7 = 16$ trailing zeros in the 23-bit mantissa.',
  },
  {
    id: 'cs22-q28',
    numberLabel: '28',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'MCQ · Concepts',
    text: 'Which of the following statements is <strong>false</strong> regarding representation of non-numeric data?',
    opts: [
      'An ASCII code can be represented by a 7-bit binary number.',
      'Unicode provides a unique code for every character irrespective of the platform, program, or the writing system.',
      'ASCII code can represent characters in any language or writing system on a given platform.',
      'Unicode can use up to 32 bits to represent a given character.',
    ],
    ans: 2,
    exp: 'Standard 7-bit ASCII only has 128 code points (English letters, digits, punctuation, and control characters) and cannot represent all languages or writing systems.',
  },

  // ── Q29–Q50: Loops, Lists, Strings, Functions, Formatting ──────────────────
  {
    id: 'cs22-q29',
    numberLabel: '29',
    year: YEAR,
    unit: 'Control Flow & Loops',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `count = 10
total = 0
while (count < 12):
    total = total + 1
    count += 2
else:
    total = total + 10
total = total + 10
print (total)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `21` — The `while` loop runs once (`total = 1`, `count = 12`), terminates normally so the `else` block runs (`total = 11`), and then `total = total + 10` gives `21`.',
  },
  {
    id: 'cs22-q30',
    numberLabel: '30',
    year: YEAR,
    unit: 'Control Flow & Loops',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `total=0
for i in range(10):
    total += 2
    break
else:
    total += 1
print(total)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `2` — On the first iteration `total` becomes `2` and `break` exits the loop immediately, skipping the `else` block.',
  },
  {
    id: 'cs22-q31',
    numberLabel: '31',
    year: YEAR,
    unit: 'Control Flow & Loops',
    layoutTag: 'MCQ · Code Output',
    text: 'What will be the output of the following Python code?',
    code: `total = 0
for counter in range(0,101,4):
    total += counter
print('total = ', total)`,
    opts: [
      'Will print the sum of all even numbers between 0 and 100.',
      'Will print the sum of all odd numbers between 0 and 100.',
      'Will print the sum of all the even numbers between 0 and 102.',
      'None of the other answers are correct.',
    ],
    ans: 3,
    exp: '`range(0, 101, 4)` steps by 4 (`0, 4, 8, ..., 100`), so it sums multiples of 4 between 0 and 100 (1300), not all even or odd numbers.',
  },
  {
    id: 'cs22-q32',
    numberLabel: '32',
    year: YEAR,
    unit: 'Control Flow & Loops',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `total=0
for i in range(3):
    for j in range(3):
        if i == j:
            continue
        total+=i+j
print(total)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `12` — Pairs with $i \\neq j$ are `(0,1), (0,2), (1,0), (1,2), (2,0), (2,1)`, whose sums $i+j$ are $1+2+1+3+2+3 = 12$.',
  },
  {
    id: 'cs22-q33',
    numberLabel: '33',
    year: YEAR,
    unit: 'Control Flow & Loops',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `for num in range(110,125):
    for i in range(2,num):
        if num%i == 0:
            break
    else:
        print(num)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `113` — The loop prints every prime number in `[110, 124]`. The only prime in that range is `113` ($117 = 9 \\times 13$, $119 = 7 \\times 17$, $121 = 11^2$, $123 = 3 \\times 41$).',
  },
  {
    id: 'cs22-q34',
    numberLabel: '34',
    year: YEAR,
    unit: 'Control Flow & Loops',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `i=3
while (i < 10) :
    j=0
    while j < i:
        if i!=5:
            j+=1
            continue
        print(j,end="")
        j+=1
    i+=1`,
    opts: [],
    ans: -1,
    exp: 'Answer: `01234` — Printing only happens when `i == 5`, for `j = 0, 1, 2, 3, 4` with `end=""` (no spaces or newlines).',
  },
  {
    id: 'cs22-q35',
    numberLabel: '35',
    year: YEAR,
    unit: 'Control Flow & Loops',
    layoutTag: 'MCQ · Code Completion',
    text: 'How should we replace the line of <code>CODE</code> in the Code segment 2 to also produce the same output as the Code segment 1?',
    code: `# Code segment 1
number = 1
while number < 10 :
    if number % 2 == 0:
        print("The number ",number," is even")
    number+=1

# Code segment 2
number = 1
while number < 10 :
    while number % 2 == 0:
        print("The number ", number," is even")
        CODE   # code to be replaced
    number+=1`,
    opts: ['exit', 'pass', 'break', 'continue'],
    ans: 2,
    exp: 'Using `break` exits the inner `while number % 2 == 0:` after printing once, making it behave identically to `if number % 2 == 0:`.',
  },
  {
    id: 'cs22-q36',
    numberLabel: '36',
    year: YEAR,
    unit: 'Lists & Strings',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `myList = ['a', 'b', 'c', 'd', 'e']
myList[-3] = 'x'
print (myList[1:-1])`,
    opts: [],
    ans: -1,
    exp: 'Answer: `[\'b\', \'x\', \'d\']` — `myList[-3]` is index 2 (`\'c\'`), replaced by `\'x\'`. Slicing `[1:-1]` takes indices 1, 2, 3.',
  },
  {
    id: 'cs22-q37',
    numberLabel: '37',
    year: YEAR,
    unit: 'Lists & Strings',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `x = "University of Moratuwa"
print (x[-8] + x[11] + x[5] + 'a')`,
    opts: [],
    ans: -1,
    exp: 'Answer: `Mora` — `x[-8]` is `\'M\'`, `x[11]` is `\'o\'`, `x[5]` is `\'r\'`, plus `\'a\'` gives `Mora`.',
  },
  {
    id: 'cs22-q38',
    numberLabel: '38',
    year: YEAR,
    unit: 'Python Fundamentals',
    layoutTag: 'MCQ · Code Output',
    text: 'What will be the output of the following Python code?',
    code: `c1=complex(-5,8)
c2=complex(8,-3)
print(c1+c2)`,
    opts: ['(12+11j)', '(3+5j)', '(3+8j-3j)', '(-5,8j)+(8,-3j)'],
    ans: 1,
    exp: `(-5 + 8j) + (8 - 3j) = (3+5j).`,
  },
  {
    id: 'cs22-q39',
    numberLabel: '39',
    year: YEAR,
    unit: 'Python Fundamentals',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `a = 1234.56
b = a
a+=1
print(id(a)==id(b))`,
    opts: [],
    ans: -1,
    exp: 'Answer: `False` — Floats are immutable, so `a += 1` binds `a` to a new float object (`1235.56`) with a different `id` from `b`.',
  },
  {
    id: 'cs22-q40',
    numberLabel: '40',
    year: YEAR,
    unit: 'Functions & Scope',
    layoutTag: 'MCQ · Code Output',
    text: 'What will be the output of the following Python code?',
    code: `def changeMe( p ):
    p+=10
    return
p=100
changeMe(p)
print(p)`,
    opts: ['10', '100', '110', '[10,100]'],
    ans: 1,
    exp: 'Integers are immutable and `p` inside `changeMe` is a local variable. Rebinding `p` inside the function does not affect the global `p = 100`.',
  },
  {
    id: 'cs22-q41',
    numberLabel: '41',
    year: YEAR,
    unit: 'Functions & Scope',
    layoutTag: 'MCQ · Code Output',
    text: 'What will be the output of the following Python code?',
    code: `def printme(a="", b = "Computer", c = "Science"):
    print(a,b,c)
    return
printme(b = "Data")`,
    opts: [
      'Will print "Computer Science".',
      'Will print " Data Science".',
      'Code will execute but will exit with an error.',
      'Code will not execute due to syntax error.',
    ],
    ans: 1,
    exp: '`a` defaults to `""`, `b` is `"Data"`, and `c` defaults to `"Science"`. `print("", "Data", "Science")` separates arguments with spaces, producing `" Data Science"`.',
  },
  {
    id: 'cs22-q42',
    numberLabel: '42',
    year: YEAR,
    unit: 'Functions & Scope',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `def myFunc(b):
    global a
    a = 50
    return b
myFunc(100)
print(a)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `50` — `global a` declares `a` in the global scope and assigns `50` to it when `myFunc(100)` is called.',
  },
  {
    id: 'cs22-q43',
    numberLabel: '43',
    year: YEAR,
    unit: 'Functions & Scope',
    layoutTag: 'MCQ · Code Output',
    text: 'What will be the output of the following Python code?',
    code: `def myMulti(a = 1, *b):
    for p in b:
        a *= p
    return a
print (myMulti() * myMulti(2) * myMulti(3,4,5))`,
    opts: [
      'Will print 120',
      'Will print 60',
      'Code will execute but will exit with an error.',
      'Code will not execute due to syntax error.',
    ],
    ans: 0,
    exp: '`myMulti()` returns `1`, `myMulti(2)` returns `2`, and `myMulti(3, 4, 5)` returns $3 \\times 4 \\times 5 = 60$. Their product is $1 \\times 2 \\times 60 = 120$.',
  },
  {
    id: 'cs22-q44',
    numberLabel: '44',
    year: YEAR,
    unit: 'Strings & Formatting',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: 'print ("%x%x%x%x" % (1,14,10,13))',
    opts: [],
    ans: -1,
    exp: 'Answer: `1ead` — `%x` formats integers in lowercase hexadecimal: `1 -> 1`, `14 -> e`, `10 -> a`, `13 -> d`.',
  },
  {
    id: 'cs22-q45',
    numberLabel: '45',
    year: YEAR,
    unit: 'Strings & Formatting',
    layoutTag: 'MCQ · Code Output',
    text: 'What will be printed as the output of the following Python code?',
    code: 'print("x%6.2fx"%(15))',
    opts: ['x 15.00x', 'x15.00x', 'x15x', 'Code will not execute due to syntax error.'],
    ans: 0,
    exp: '`%6.2f` formats `15` as `15.00` (5 characters) right-aligned in a field of width 6, adding one leading space: `x 15.00x`.',
  },
  {
    id: 'cs22-q46',
    numberLabel: '46',
    year: YEAR,
    unit: 'Functions & Scope',
    layoutTag: 'MCQ · Code Output',
    text: 'What will be the output of the following Python code?',
    code: `def myFunct(a = 100, *b):
    for p in b:
        a += p
    return a
print (myFunct(a=10,20,30,40))`,
    opts: [
      'Will print 200',
      'Will print 100',
      'Code will execute but will exit with an error.',
      'Code will not execute due to syntax error.',
    ],
    ans: 3,
    exp: 'In `myFunct(a=10, 20, 30, 40)`, positional arguments follow a keyword argument (`a=10`), which is a `SyntaxError` in Python.',
  },
  {
    id: 'cs22-q47',
    numberLabel: '47',
    year: YEAR,
    unit: 'Functions & Scope',
    layoutTag: 'MCQ · Concepts',
    text: 'What is <strong>correct</strong> about the "docstring" in a Python function?',
    opts: [
      'Without it you cannot write a function.',
      'It is used to return string arguments from the function to the main program.',
      'It is where we define all the string variables used in the function.',
      'It can be used by programmers to describe the functionality of the function.',
    ],
    ans: 3,
    exp: 'A docstring is an optional string literal placed as the first statement of a function/module/class to document its purpose and usage.',
  },
  {
    id: 'cs22-q48',
    numberLabel: '48',
    year: YEAR,
    unit: 'Lists & Strings',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: "print('*'*2)",
    opts: [],
    ans: -1,
    exp: 'Answer: `**` — Repeating the string `\'*\'` twice produces `**`.',
  },
  {
    id: 'cs22-q49',
    numberLabel: '49',
    year: YEAR,
    unit: 'Lists & Strings',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `a = [[[0, 1], [2, 3]], [[4, 5], [6, 7]]]
print (a[0][1][1])`,
    opts: [],
    ans: -1,
    exp: 'Answer: `3` — `a[0]` is `[[0, 1], [2, 3]]`, `a[0][1]` is `[2, 3]`, and `a[0][1][1]` is `3`.',
  },
  {
    id: 'cs22-q50',
    numberLabel: '50',
    year: YEAR,
    unit: 'Functions & Scope',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `a = 10
def myFunc(a, b):
    a,b=b,a
    return
b = 5
myFunc(a, b)
print(a - b)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `5` — Swapping local parameters `a` and `b` inside `myFunc` does not modify the global variables `a = 10` and `b = 5`, so `a - b` is `5`.',
  },

  // ── Q51–Q53: Deque ADT ──────────────────────────────────────────────────────
  {
    id: 'cs22-q51',
    numberLabel: '51',
    year: YEAR,
    unit: 'Abstract Data Types',
    layoutTag: 'Short Answer · ADT',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-deque-group',
    sharedTitle: 'Deque ADT Implementation (Q51–Q53)',
    sharedContext: DEQUE_SHARED_CONTEXT,
    sharedCode: DEQUE_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(P)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `buffer[1:]` — After reading `buffer[0]` from the front of the queue, slicing `buffer[1:]` removes the first element.',
  },
  {
    id: 'cs22-q52',
    numberLabel: '52',
    year: YEAR,
    unit: 'Abstract Data Types',
    layoutTag: 'Short Answer · ADT',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-deque-group',
    sharedTitle: 'Deque ADT Implementation (Q51–Q53)',
    sharedContext: DEQUE_SHARED_CONTEXT,
    sharedCode: DEQUE_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(Q)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `insert(data)` — Pushing onto the stack appends `data` to the end of `buffer` and increments `size`, which is identical to `insert(data)`.',
  },
  {
    id: 'cs22-q53',
    numberLabel: '53',
    year: YEAR,
    unit: 'Abstract Data Types',
    layoutTag: 'Short Answer · ADT',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-deque-group',
    sharedTitle: 'Deque ADT Implementation (Q51–Q53)',
    sharedContext: DEQUE_SHARED_CONTEXT,
    sharedCode: DEQUE_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(R)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `buffer[:-1]` (or `buffer[:size]`) — After decrementing `size` and reading `buffer[size]`, slicing `buffer[:-1]` removes the last element.',
  },

  // ── Q54–Q56: Linked List ADT ────────────────────────────────────────────────
  {
    id: 'cs22-q54',
    numberLabel: '54',
    year: YEAR,
    unit: 'Abstract Data Types',
    layoutTag: 'Short Answer · Linked List',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-ll-group',
    sharedTitle: 'Linked List ADT Implementation (Q54–Q56)',
    sharedContext: LINKEDLIST_SHARED_CONTEXT,
    sharedCode: LINKEDLIST_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(P)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `self.head = node` — If the list is empty (`self.head == None`), the new `node` becomes the head.',
  },
  {
    id: 'cs22-q55',
    numberLabel: '55',
    year: YEAR,
    unit: 'Abstract Data Types',
    layoutTag: 'Short Answer · Linked List',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-ll-group',
    sharedTitle: 'Linked List ADT Implementation (Q54–Q56)',
    sharedContext: LINKEDLIST_SHARED_CONTEXT,
    sharedCode: LINKEDLIST_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(Q)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `ptr.next != None` (or `ptr.next is not None` / `ptr.next`) — Traverse until `ptr` reaches the last node whose `next` is `None`.',
  },
  {
    id: 'cs22-q56',
    numberLabel: '56',
    year: YEAR,
    unit: 'Abstract Data Types',
    layoutTag: 'Short Answer · Linked List',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-ll-group',
    sharedTitle: 'Linked List ADT Implementation (Q54–Q56)',
    sharedContext: LINKEDLIST_SHARED_CONTEXT,
    sharedCode: LINKEDLIST_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(R)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `ptr = ptr.next` — Advance the pointer to the next node in the linked list.',
  },

  // ── Q57–Q59: Recursive Maximum ──────────────────────────────────────────────
  {
    id: 'cs22-q57',
    numberLabel: '57',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Short Answer · Recursion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-recmax-group',
    sharedTitle: 'Recursive Maximum Value (Q57–Q59)',
    sharedContext: REC_MAX_SHARED_CONTEXT,
    sharedCode: REC_MAX_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(P)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `1` — When `n == 1`, the subarray has a single element `a[0]`, which is the maximum.',
  },
  {
    id: 'cs22-q58',
    numberLabel: '58',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Short Answer · Recursion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-recmax-group',
    sharedTitle: 'Recursive Maximum Value (Q57–Q59)',
    sharedContext: REC_MAX_SHARED_CONTEXT,
    sharedCode: REC_MAX_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(Q)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `func(a, n - 1)` (or `func(a[:n - 1], n - 1)`) — Recursively find the maximum of the first `n - 1` elements.',
  },
  {
    id: 'cs22-q59',
    numberLabel: '59',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Short Answer · Recursion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-recmax-group',
    sharedTitle: 'Recursive Maximum Value (Q57–Q59)',
    sharedContext: REC_MAX_SHARED_CONTEXT,
    sharedCode: REC_MAX_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(R)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `a[n - 1]` — If `x` is not greater than `a[n - 1]`, then `a[n - 1]` is the maximum.',
  },

  // ── Q60–Q62: Recursive Exponentiation ───────────────────────────────────────
  {
    id: 'cs22-q60',
    numberLabel: '60',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Short Answer · Recursion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-recpow-group',
    sharedTitle: 'Recursive Exponentiation (Q60–Q62)',
    sharedContext: REC_POW_SHARED_CONTEXT,
    sharedCode: REC_POW_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(P)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `1` — Base case: $a^0 = 1$.',
  },
  {
    id: 'cs22-q61',
    numberLabel: '61',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Short Answer · Recursion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-recpow-group',
    sharedTitle: 'Recursive Exponentiation (Q60–Q62)',
    sharedContext: REC_POW_SHARED_CONTEXT,
    sharedCode: REC_POW_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(Q)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `func(a * a, b // 2)` (or `func(a, b // 2) * func(a, b // 2)`) — When $b$ is even, $a^b = (a^2)^{b/2} = a^{b/2} \\cdot a^{b/2}$.',
  },
  {
    id: 'cs22-q62',
    numberLabel: '62',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Short Answer · Recursion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-recpow-group',
    sharedTitle: 'Recursive Exponentiation (Q60–Q62)',
    sharedContext: REC_POW_SHARED_CONTEXT,
    sharedCode: REC_POW_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(R)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `a * func(a * a, b // 2)` (or `a * func(a, b - 1)`) — When $b$ is odd, $a^b = a \\cdot (a^2)^{\\lfloor b/2 \\rfloor}$.',
  },

  // ── Q63–Q65: Recursive String to Number ─────────────────────────────────────
  {
    id: 'cs22-q63',
    numberLabel: '63',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Short Answer · Recursion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-str2int-group',
    sharedTitle: 'Recursive String-to-Integer (Q63–Q65)',
    sharedContext: STR2INT_SHARED_CONTEXT,
    sharedCode: STR2INT_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(P)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `(ord(s) - ord(\'0\')) + 10 * n` — For the last digit (`len(s) == 1`), shift the accumulated value `n` left by one decimal place (`10 * n`) and add the final digit.',
  },
  {
    id: 'cs22-q64',
    numberLabel: '64',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Short Answer · Recursion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-str2int-group',
    sharedTitle: 'Recursive String-to-Integer (Q63–Q65)',
    sharedContext: STR2INT_SHARED_CONTEXT,
    sharedCode: STR2INT_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(Q)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `10 * n` — Multiply the previously accumulated value `n` by 10 before adding the next digit.',
  },
  {
    id: 'cs22-q65',
    numberLabel: '65',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Short Answer · Recursion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-str2int-group',
    sharedTitle: 'Recursive String-to-Integer (Q63–Q65)',
    sharedContext: STR2INT_SHARED_CONTEXT,
    sharedCode: STR2INT_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(R)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `func(s[1:], n)` — Recurse on the remaining substring `s[1:]` with the updated accumulator `n`.',
  },

  // ── Q66–Q69: Binary Tree Total Value ────────────────────────────────────────
  {
    id: 'cs22-q66',
    numberLabel: '66',
    year: YEAR,
    unit: 'Trees & Divide-and-Conquer',
    layoutTag: 'Short Answer · Binary Tree',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-btree-group',
    sharedTitle: 'Binary Tree Total Value (Q66–Q69)',
    sharedContext: BTREE_SHARED_CONTEXT,
    sharedCode: BTREE_SHARED_CODE,
    diagram: 'cs22-btree',
    diagramLabel: 'Binary Tree (Total = 99)',
    text: 'Write the appropriate code to fill the blank <strong>(P)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `root.left != None` (or `root.left`) — Check whether the current node has a left subtree.',
  },
  {
    id: 'cs22-q67',
    numberLabel: '67',
    year: YEAR,
    unit: 'Trees & Divide-and-Conquer',
    layoutTag: 'Short Answer · Binary Tree',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-btree-group',
    sharedTitle: 'Binary Tree Total Value (Q66–Q69)',
    sharedContext: BTREE_SHARED_CONTEXT,
    sharedCode: BTREE_SHARED_CODE,
    diagram: 'cs22-btree',
    diagramLabel: 'Binary Tree (Total = 99)',
    text: 'Write the appropriate code to fill the blank <strong>(Q)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `total += getNodeValueTotal(root.left)` — Add the total value of the left subtree to `total`.',
  },
  {
    id: 'cs22-q68',
    numberLabel: '68',
    year: YEAR,
    unit: 'Trees & Divide-and-Conquer',
    layoutTag: 'Short Answer · Binary Tree',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-btree-group',
    sharedTitle: 'Binary Tree Total Value (Q66–Q69)',
    sharedContext: BTREE_SHARED_CONTEXT,
    sharedCode: BTREE_SHARED_CODE,
    diagram: 'cs22-btree',
    diagramLabel: 'Binary Tree (Total = 99)',
    text: 'Write the appropriate code to fill the blank <strong>(R)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `root.right != None` (or `root.right`) — Check whether the current node has a right subtree.',
  },
  {
    id: 'cs22-q69',
    numberLabel: '69',
    year: YEAR,
    unit: 'Trees & Divide-and-Conquer',
    layoutTag: 'Short Answer · Binary Tree',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-btree-group',
    sharedTitle: 'Binary Tree Total Value (Q66–Q69)',
    sharedContext: BTREE_SHARED_CONTEXT,
    sharedCode: BTREE_SHARED_CODE,
    diagram: 'cs22-btree',
    diagramLabel: 'Binary Tree (Total = 99)',
    text: 'Write the appropriate code to fill the blank <strong>(S)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `total += getNodeValueTotal(root.right)` — Add the total value of the right subtree to `total`.',
  },

  // ── Q70–Q73: Hash Table with Linear Probing ─────────────────────────────────
  {
    id: 'cs22-q70',
    numberLabel: '70',
    year: YEAR,
    unit: 'Hash Tables',
    layoutTag: 'Short Answer · Hash Table',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-hash-group',
    sharedTitle: 'Hash Table with Linear Probing (Q70–Q73)',
    sharedContext: HASHTABLE_SHARED_CONTEXT,
    sharedCode: HASHTABLE_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(P)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `key % len(hash_table)` (or `derive_key(key) % len(hash_table)` if `key` is a string) — Modulo by `len(hash_table)` maps the key into `[0, len(hash_table) - 1]`.',
  },
  {
    id: 'cs22-q71',
    numberLabel: '71',
    year: YEAR,
    unit: 'Hash Tables',
    layoutTag: 'Short Answer · Hash Table',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-hash-group',
    sharedTitle: 'Hash Table with Linear Probing (Q70–Q73)',
    sharedContext: HASHTABLE_SHARED_CONTEXT,
    sharedCode: HASHTABLE_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(Q)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `hash_key + 1` — Linear probing checks the next sequential slot `(hash_key + 1) % len(hash_table)`.',
  },
  {
    id: 'cs22-q72',
    numberLabel: '72',
    year: YEAR,
    unit: 'Hash Tables',
    layoutTag: 'Short Answer · Hash Table',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-hash-group',
    sharedTitle: 'Hash Table with Linear Probing (Q70–Q73)',
    sharedContext: HASHTABLE_SHARED_CONTEXT,
    sharedCode: HASHTABLE_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(R)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `hash_table[hash_key] == None` — Insert into the probed slot once an empty (`None`) slot is found.',
  },
  {
    id: 'cs22-q73',
    numberLabel: '73',
    year: YEAR,
    unit: 'Hash Tables',
    layoutTag: 'Short Answer · Hash Table',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-hash-group',
    sharedTitle: 'Hash Table with Linear Probing (Q70–Q73)',
    sharedContext: HASHTABLE_SHARED_CONTEXT,
    sharedCode: HASHTABLE_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(S)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `i in range(len(str))` — Iterates `i` over all character indices of `str` so `ord(str[i])` sums their ASCII codes.',
  },

  // ── Q74–Q83: Computer Organization & Architecture ──────────────────────────
  {
    id: 'cs22-q74',
    numberLabel: '74',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'MCQ · Architecture',
    text: 'Which of the following is <strong>not</strong> a module in the logical organization of a computer system?',
    opts: ['CPU', 'Input devices', 'System bus', 'Cache memory'],
    ans: 3,
    exp: 'The classic logical organization consists of CPU, Main Memory, Input/Output devices, and the System Bus. Cache memory is a physical performance optimization, not a top-level logical module.',
  },
  {
    id: 'cs22-q75',
    numberLabel: '75',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'MCQ · Architecture',
    text: 'Which of the following is <strong>not</strong> part of an instruction cycle?',
    opts: ['Decode sub-cycle', 'Opcode Fetch sub-cycle', 'Operand fetch sub-cycle', 'ALU sub-cycle'],
    ans: 3,
    exp: 'The instruction cycle consists of Opcode Fetch, Decode, Operand Fetch, and Execute sub-cycles—there is no separate "ALU sub-cycle".',
  },
  {
    id: 'cs22-q76',
    numberLabel: '76',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'MCQ · Architecture',
    text: 'What would be the size of RAM installed in a desktop or notebook computer sold at present?',
    opts: ['About 4 GB', 'About 1 GB', 'About 4 KB', 'About 4 MB'],
    ans: 0,
    exp: 'Among the given choices, modern desktops/notebooks have gigabytes of RAM (at least about 4 GB, not KB or MB).',
  },
  {
    id: 'cs22-q77',
    numberLabel: '77',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'MCQ · Architecture',
    text: 'Which of the following is <strong>not</strong> a type of operation normally handled by the ALU of a Central Processing Unit?',
    opts: [
      'Addition and subtraction of numbers',
      'Converting between character values and their ASCII codes',
      'Comparing two numerical values',
      'Performing logical operations on binary-coded values',
    ],
    ans: 1,
    exp: 'The ALU performs arithmetic, comparison, and bitwise logical operations on binary values; character encoding/decoding is handled by software and I/O layers.',
  },
  {
    id: 'cs22-q78',
    numberLabel: '78',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'MCQ · Architecture',
    text: 'Which of the following is <strong>not</strong> a function of the Control Unit in a CPU?',
    opts: [
      'Decoding an instruction',
      'Decoding addresses in the Address bus',
      'Fetching instruction opcodes',
      'Activating ALU operations',
    ],
    ans: 1,
    exp: 'Address decoding on the address bus is performed by memory/I/O decoder circuitry outside the CPU, not by the CPU\'s Control Unit.',
  },
  {
    id: 'cs22-q79',
    numberLabel: '79',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'MCQ · Architecture',
    text: 'Consider the following operations carried by the CPU when working with the main memory of a computer:<br/>A. Send the address of the memory location through the address bus<br/>B. Read data from the data bus<br/>C. Activate the memory read control in the control bus<br/><br/>What will be the <strong>correct</strong> sequence of operation when the CPU is reading from memory?',
    opts: ['A, B, C', 'A, C, B', 'A, B only', 'None of the above'],
    ans: 1,
    exp: 'First place the target address on the address bus (A), then assert the memory read signal on the control bus (C), and finally read the data returned on the data bus (B).',
  },
  {
    id: 'cs22-q80',
    numberLabel: '80',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'MCQ · Architecture',
    text: 'Which of the following statements are <strong>false</strong> about the CPU\'s Program Counter (Instruction Pointer) register?',
    opts: [
      'It maintains the address of the next instruction to be executed',
      'It is not used to store data',
      'It is directly connected ALU of the CPU',
      'Each time an instruction is fetched, the register is incremented',
    ],
    ans: 2,
    exp: 'The Program Counter (PC) holds the next instruction address and increments on fetch, but it is not directly connected to the ALU.',
  },
  {
    id: 'cs22-q81',
    numberLabel: '81',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'MCQ · Architecture',
    text: 'The Flags register of a CPU is used to',
    opts: [
      'To store the results of operations carried by the ALU',
      'To maintain the status of the last instruction fetch operation',
      'To maintain the status of the last operation carried by the ALU',
      'To store the address of the last instruction',
    ],
    ans: 2,
    exp: 'The Flags (status) register records condition flags (Zero, Carry, Sign, Overflow, etc.) reflecting the status of the last ALU operation.',
  },
  {
    id: 'cs22-q82',
    numberLabel: '82',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'MCQ · Architecture',
    text: 'Most CPU instructions would need one or more data values for the instruction to be executed. Which part of the instruction cycle would load the data into the CPU?',
    opts: ['The Fetch sub-cycle', 'The Decode sub-cycle', 'The Operand fetch sub-cycle', 'The Execute sub-cycle'],
    ans: 2,
    exp: 'The Operand fetch sub-cycle loads the required data operands from memory or registers into the CPU before execution.',
  },
  {
    id: 'cs22-q83',
    numberLabel: '83',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'MCQ · Architecture',
    text: 'Which of the following instruction opcodes would <strong>not</strong> require any data for execution?',
    opts: ['LOAD', 'STORE', 'NOP', 'JUMP'],
    ans: 2,
    exp: '`NOP` (No Operation) performs no action and requires no data operand, unlike `LOAD`, `STORE`, and `JUMP`.',
  },

  // ── Q84–Q87: CPU ALU Datapath Diagram ───────────────────────────────────────
  {
    id: 'cs22-q84',
    numberLabel: '84',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Possible / Not possible',
    sharedGroupId: 'cs22-cpu-alu-group',
    sharedTitle: 'CPU ALU & Register Datapath (Q84–Q87)',
    sharedContext: CPU_ALU_SHARED_CONTEXT,
    diagram: 'cs22-cpu-alu',
    diagramLabel: 'CPU Internal Structure (ALU & Registers)',
    text: 'Write whether it is "possible" or "not possible" for the operation: Adding the contents of Register A to itself.',
    opts: ['Possible', 'Not possible'],
    ans: 1,
    exp: 'Not possible — Accumulator (A) can only send its value to Register D (left ALU input); there is no path from A to the vertical bus feeding the right ALU input.',
  },
  {
    id: 'cs22-q85',
    numberLabel: '85',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Possible / Not possible',
    sharedGroupId: 'cs22-cpu-alu-group',
    sharedTitle: 'CPU ALU & Register Datapath (Q84–Q87)',
    sharedContext: CPU_ALU_SHARED_CONTEXT,
    diagram: 'cs22-cpu-alu',
    diagramLabel: 'CPU Internal Structure (ALU & Registers)',
    text: 'Write whether it is "possible" or "not possible" for the operation: Subtracting register B from Register C and storing the result in Register A.',
    opts: ['Possible', 'Not possible'],
    ans: 1,
    exp: 'Not possible (in a single ALU operation) — Both Register B and Register C connect only to the same vertical bus feeding the right ALU input, so they cannot simultaneously supply both ALU inputs.',
  },
  {
    id: 'cs22-q86',
    numberLabel: '86',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Possible / Not possible',
    sharedGroupId: 'cs22-cpu-alu-group',
    sharedTitle: 'CPU ALU & Register Datapath (Q84–Q87)',
    sharedContext: CPU_ALU_SHARED_CONTEXT,
    diagram: 'cs22-cpu-alu',
    diagramLabel: 'CPU Internal Structure (ALU & Registers)',
    text: 'Write whether it is "possible" or "not possible" for the operation: Subtracting Register D from Register C and storing the result in Register A.',
    opts: ['Possible', 'Not possible'],
    ans: 0,
    exp: 'Possible — Register D feeds the left ALU input, Register C feeds the right ALU input via the vertical bus, and the ALU output feeds directly into Accumulator (A).',
  },
  {
    id: 'cs22-q87',
    numberLabel: '87',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Possible / Not possible',
    sharedGroupId: 'cs22-cpu-alu-group',
    sharedTitle: 'CPU ALU & Register Datapath (Q84–Q87)',
    sharedContext: CPU_ALU_SHARED_CONTEXT,
    diagram: 'cs22-cpu-alu',
    diagramLabel: 'CPU Internal Structure (ALU & Registers)',
    text: 'Write whether it is "possible" or "not possible" for the operation: Adding Register A to Register C and storing the result in Register D.',
    opts: ['Possible', 'Not possible'],
    ans: 1,
    exp: 'Not possible (in a single ALU operation) — Accumulator (A) does not directly connect to an ALU input, and the ALU output connects only to Accumulator (A), not directly to Register D.',
  },

  // ── Q88–Q90: CPU Performance Tables 1 & 2 ──────────────────────────────────
  {
    id: 'cs22-q88',
    numberLabel: '88',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Yes / No · Performance',
    sharedGroupId: 'cs22-cpu-perf-group',
    sharedTitle: 'CPU Alpha vs CPU Beta Performance (Q88–Q90)',
    sharedContext: CPU_PERF_SHARED_CONTEXT,
    dataTable: CPU_PERF_TABLE,
    text: 'If CPU Alpha runs at $2.0\\text{ MHz}$ and CPU Beta runs at $1.0\\text{ MHz}$ clock speeds, then CPU Alpha will be faster than CPU Beta in executing the program.',
    opts: ['Yes', 'No'],
    ans: 0,
    exp: 'Yes. Weighted cycles per instruction: Alpha = $2 + 0.4(6) + 0.2(8) + 0.1(4) + 0.2(2) = 6.8$ cycles (or $5.0$ if decode is counted only for NOP); Beta = $2 + 0.4(3) + 0.2(4) + 0.1(8) + 0.2(2) = 5.2$ cycles (or $3.4$). At $2.0\\text{ MHz}$, Alpha takes $6.8/2.0 = 3.4\\,\\mu\\text{s}$ per instruction vs Beta\'s $5.2/1.0 = 5.2\\,\\mu\\text{s}$ (similarly $2.5\\,\\mu\\text{s} < 3.4\\,\\mu\\text{s}$), so Alpha is faster.',
  },
  {
    id: 'cs22-q89',
    numberLabel: '89',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Yes / No · Performance',
    sharedGroupId: 'cs22-cpu-perf-group',
    sharedTitle: 'CPU Alpha vs CPU Beta Performance (Q88–Q90)',
    sharedContext: CPU_PERF_SHARED_CONTEXT,
    dataTable: CPU_PERF_TABLE,
    text: 'If both CPUs run at the same clock speed, then CPU Beta will be faster than CPU Alpha in executing the program.',
    opts: ['Yes', 'No'],
    ans: 0,
    exp: 'Yes. CPU Beta requires fewer average cycles per instruction than CPU Alpha ($5.2 < 6.8$, or $3.4 < 5.0$), so at the same clock speed CPU Beta finishes faster.',
  },
  {
    id: 'cs22-q90',
    numberLabel: '90',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Short Answer · Performance',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs22-cpu-perf-group',
    sharedTitle: 'CPU Alpha vs CPU Beta Performance (Q88–Q90)',
    sharedContext: CPU_PERF_SHARED_CONTEXT,
    dataTable: CPU_PERF_TABLE,
    text: 'If CPU Beta runs at $1.0\\text{ MHz}$ clock speed, what percentage of time will it spend on "No Operation" instructions?',
    opts: [],
    ans: -1,
    exp: 'Answer: `3.85%` (or `5.88%` if decode is counted only for NOP) — NOPs are 10% of instructions and require 2 decode cycles ($0.1 \\times 2 = 0.2$ cycles/instruction). Out of Beta\'s $5.2$ total cycles/instruction (with 2 decode cycles for every instruction), $0.2 / 5.2 \\times 100\\% \\approx 3.85\\%$ (if decode is only counted for NOP, $0.2 / 3.4 \\times 100\\% \\approx 5.88\\%$).',
  },
];
