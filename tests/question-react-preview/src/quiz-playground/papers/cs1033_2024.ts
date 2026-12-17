import type { PlaygroundQuestion } from '../types';

const FIG1_SHARED_CONTEXT =
  'Consider the flowchart in Fig. 1 to answer the next four questions. The algorithm takes as input an $N \\times N$ integer matrix $A$. Assume $A$ is represented as a list of $N$ lists, each with $N$ integers (as nested lists in Python). The row and column numbers start with 0. The element at row $i$ and column $j$ is denoted by $A[i][j]$.';

const SEARCH_SHARED_CONTEXT =
  'The recursive algorithm <code>Search (A, i, k)</code> below expressed in pseudo-code takes as input a list <code>A</code>, an integer index $i$ and a value $k$. It scans list <code>A</code> searching for $k$; if $k$ is found it returns an index $i$ where $k$ is in <code>A</code> and returns $-1$ otherwise. List indexes start from 0. The function <code>len( )</code> returns the length of the argument, like in Python. The algorithm is initially called (invoked) as <code>Search (A, 0, k)</code>, i.e., with $i = 0$.';

const SEARCH_SHARED_CODE = `Search (A, i, k)
BEGIN
    IF i >= len(A)
        RETURN -1
    ENDIF
    IF A[i] == k
        RETURN i
    ENDIF
    RETURN Search(A, i+1, k)
END`;

const STACK_SHARED_CONTEXT =
  'This is an implementation of the Stack Abstract Data Type; you have to determine the correct code for the five blanks marked as T, U, V, W, X.';

const STACK_SHARED_CODE = `class Stack:
    def __init__(self,maxsize):
        ..... T .....
        self.ptr = 0
        self.size = maxsize

    def push(self, item):
        if ..... U .....:
            self.buffer.append(item)
            ..... V .....
        else:
            print("no more space available")

    def pop(self):
        if ..... W .....:
            ..... X .....
            return self.buffer.pop()
        else:
            print("no more items available")

    def isEmpty(self):
        return self.ptr == 0

    def isFull(self):
        return self.ptr == self.size`;

const TRANSPOSE_SHARED_CONTEXT =
  'It is an implementation of a matrix transpose operation with the <code>X</code> and <code>Y</code> as input and output matrices. You must determine the correct code for the two blanks marked as P and Q.';

const TRANSPOSE_SHARED_CODE = `def transpose(X,Y):
    for row in range(len(X)):
        for col in range(..... P .....):
            ..... Q .....

# When executed as:
A = [[0,1,2,],[3,4,5],[6,7,8],[9,'A','B']]
At = [[0,0,0,0],[0,0,0,0],[0,0,0,0]]
transpose(A,At)
print(At)

# The displayed output is:
# [[0, 3, 6, 9], [1, 4, 7, 'A'], [2, 5, 8, 'B']]`;

const BSEARCH_SHARED_CONTEXT =
  'It is an implementation of a binary search algorithm. You must determine the correct code for the two blanks marked as R and S.';

const BSEARCH_SHARED_CODE = `def search(buffer, item):
    print(buffer)
    if len(buffer) == 0:
        return False
    else:
        mid = len(buffer) // 2
        if buffer[mid] == item:
            return True
        else:
            if item < buffer[mid]:
                return search(..... R .....)
            else:
                return search(..... S .....)

# When executed as:
A = [1,2,3,5,7,11,13,17,19,23,29,31,37]
print(search(A,5))

# The displayed output is:
# [1, 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]
# [1, 2, 3, 5, 7, 11]
# True`;

const HEAPSORT_SHARED_CONTEXT =
  'It is an implementation of a heap sort algorithm. You must determine the correct code for the two blanks marked as T and U.';

const HEAPSORT_SHARED_CODE = `def heapify(buffer, n, i):
    largest = i
    left = 2 * i + 1
    right = 2 * i + 2

    if ..... T .....:
        largest = left

    if ..... U .....:
        largest = right

    if largest != i:
        (buffer[i], buffer[largest]) = (buffer[largest], buffer[i])
        heapify(buffer, n, largest)

def sort(buffer, n):
    for i in range(n, -1, -1):
        heapify(buffer, n, i)

    for i in range(n-1, 0, -1):
        (buffer[i], buffer[0]) = (buffer[0], buffer[i])
        heapify(buffer, i, 0)

    return buffer

# When executed as:
A = [12,11,13,5,6,7,19,31,23,43,67,37,97,83,3]
print(A)
sort(A,len(A))
print(A)

# The displayed output is:
# [12, 11, 13, 5, 6, 7, 19, 31, 23, 43, 67, 37, 97, 83, 3]
# [3, 5, 6, 7, 11, 12, 13, 19, 23, 31, 37, 43, 67, 83, 97]`;

const LINKEDLIST_SHARED_CONTEXT =
  'It is an implementation of a Linked List Abstract Data Structure with a Node having a tuple storing links to the previous node, the next node and the data stored at the node. You must determine the correct code for the four blanks marked as W, X, Y, Z.';

const LINKEDLIST_SHARED_CODE = `class Node:
    def __init__(self, data):
        (self.data,self.prev,self.next) = (data,None,None)

class LinkedList:
    def __init__(self):
        (self.head,self.tail) = (None,None)

    def insert(self, data):
        newNode = Node(data)
        if self.head is None:
            ..... W .....
        else:
            newNode.prev = self.tail
            ..... X .....
            self.tail = newNode
        return

    def update(self, oldData, newData):
        currNode = self.head
        while (currNode != None):
            if currNode.data == oldData:
                currNode.data = newData
            ..... Y .....

    def reverseprint(self):
        currNode = self.tail
        while (currNode != None):
            print(currNode.data,end=",")
            ..... Z .....
        print()

# When executed as:
llist = LinkedList()
llist.insert(28)
llist.insert("November")
llist.insert(2024)
llist.reverseprint()
llist.update("November","December")
llist.reverseprint()

# The displayed output is:
# 2024,November,28,
# 2024,December,28,`;

const PATHCHECK_SHARED_CONTEXT =
  'The function is used to check if an available path given as a list of tuples, where each tuple represents a path segment with starting position, ending position, and path length, is valid for a target path given with starting and ending positions. You must determine the correct code for the three blanks marked as R, S, T.';

const PATHCHECK_SHARED_CODE = `def pathCheck(path,startp,endp):
    if ..... R .....:
        return False
    prevp = startp
    for (p1,p2,c) in path:
        if p2 == endp:
            ..... S .....
        elif prevp == p1:
            prevp = p2
            print(p1,p2,end=",")
        else:
            ..... T .....
    return False

# When executed as:
pathAF = [('A','B',2),('B','C',3),('C','H',1),('H','D',11),('D','E',7),('E','G',3),('G','F',5)]
print(pathCheck(pathAF,'A','F'))

# The displayed output is:
# A B,B C,C H,H D,D E,E G,True`;

export const CS1033_2024_QUESTIONS: PlaygroundQuestion[] = [
  {
    id: 'CS24-Q1',
    numberLabel: 'Q1',
    year: '2023 Intake · Nov 2024',
    unit: 'Flowcharts',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Fig. 1 · Flowchart Trace (1/4)',
    diagram: 'cs23-fig1',
    diagramLabel: 'Fig. 1 · Matrix Scan Flowchart',
    diagramAlt: 'Flowchart scanning lower-triangular entries j <= i of an N x N matrix A and counting elements strictly greater than N.',
    sharedGroupId: 'cs23_fig1_flowchart',
    sharedTitle: 'Questions 1–4 · Fig. 1 Matrix Scan Flowchart',
    sharedContext: FIG1_SHARED_CONTEXT,
    text: 'If $A = [[9,8,7],[6,5,4],[3,2,1]]$, what will be the output?',
    opts: ['0', '3', '4', '5', '6'],
    ans: 1,
    hints: [
      'Determine N from the 3 × 3 matrix A: here N = 3.',
      'The inner loop condition "Is j ≤ i ?" visits only the lower triangle including the main diagonal: A[0][0], A[1][0], A[1][1], A[2][0], A[2][1], A[2][2].',
      'Count how many of those six values (9, 6, 5, 3, 2, 1) are strictly greater than N = 3.'
    ],
    exp: 'Here $N = 3$. Tracing all entries with $0 \\le j \\le i < 3$:<br>• Row 0: $A[0][0] = 9 > 3$ (✓)<br>• Row 1: $A[1][0] = 6 > 3$ (✓), $A[1][1] = 5 > 3$ (✓)<br>• Row 2: $A[2][0] = 3$ (not $> 3$), $A[2][1] = 2$, $A[2][2] = 1$<br><br>Total count = <strong>3</strong>.'
  },
  {
    id: 'CS24-Q2',
    numberLabel: 'Q2',
    year: '2023 Intake · Nov 2024',
    unit: 'Complexity',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Fig. 1 · Time Complexity (2/4)',
    diagram: 'cs23-fig1',
    diagramLabel: 'Fig. 1 · Matrix Scan Flowchart',
    diagramAlt: 'Flowchart scanning lower-triangular entries j <= i of an N x N matrix A.',
    sharedGroupId: 'cs23_fig1_flowchart',
    sharedTitle: 'Questions 1–4 · Fig. 1 Matrix Scan Flowchart',
    sharedContext: FIG1_SHARED_CONTEXT,
    text: 'Which of the following statements is/are <strong>correct</strong> about the running time $T$ of the algorithm?\nI. $T$ is proportional to $N$.\nII. $T$ depends on the values in $A$.\nIII. $T$ is proportional to $N^2$.',
    opts: ['I only', 'I and II only', 'III only', 'II and III only', 'None of them'],
    ans: 2,
    hints: [
      'Count the total number of inner-loop checks for rows i = 0, 1, …, N − 1.',
      'The number of iterations is 1 + 2 + … + N = N(N + 1)/2, which grows quadratically with N.',
      'Because there is no early exit, the loop always visits every lower-triangular cell regardless of the values in A.'
    ],
    exp: 'The inner loop executes $1 + 2 + \\dots + N = \\frac{N(N+1)}{2} = \\Theta(N^2)$ times with no early termination, so running time $T$ is proportional to $N^2$ and asymptotically independent of the values in $A$. Only <strong>III</strong> is correct.'
  },
  {
    id: 'CS24-Q3',
    numberLabel: 'Q3',
    year: '2023 Intake · Nov 2024',
    unit: 'Flowcharts',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Fig. 1 · Algorithm Properties (3/4)',
    diagram: 'cs23-fig1',
    diagramLabel: 'Fig. 1 · Matrix Scan Flowchart',
    diagramAlt: 'Flowchart scanning lower-triangular entries j <= i of an N x N matrix A.',
    sharedGroupId: 'cs23_fig1_flowchart',
    sharedTitle: 'Questions 1–4 · Fig. 1 Matrix Scan Flowchart',
    sharedContext: FIG1_SHARED_CONTEXT,
    text: 'Consider the following statements regarding the algorithm in Fig. 1.\nI. The output will be $N$ if the main diagonal elements of $A$ are greater than $N$.\nII. The algorithm will work even if we interchange $i$ and $j$ everywhere they appear.\nIII. The algorithm will work even if “Is $j \\le i$?” is changed as “Is $j < i$?”.\nWhich of the statements above is/are <strong>correct</strong>?',
    opts: [
      'I only',
      'II only',
      'III only',
      'II and III only',
      'All (I, II and III) are correct'
    ],
    ans: 1,
    hints: [
      'For I, test what happens if both the main diagonal AND an element below the diagonal are greater than N.',
      'For II, think about uniformly renaming loop variables i and j everywhere (including in A[i][j] → A[j][i] and j ≤ i → i ≤ j).',
      'For III, changing j ≤ i to j < i skips the entire main diagonal A[i][i], changing the output of the algorithm.'
    ],
    exp: '<strong>I — False:</strong> Elements strictly below the main diagonal ($j < i$) are also checked, so the count can exceed $N$.<br><strong>II — True:</strong> Consistently swapping variable names $i$ and $j$ everywhere preserves exact program semantics.<br><strong>III — False:</strong> Changing $j \\le i$ to $j < i$ omits all main-diagonal entries $A[i][i]$, producing a different (incorrect) result.<br><br>Only <strong>II</strong> is correct.'
  },
  {
    id: 'CS24-Q4',
    numberLabel: 'Q4',
    year: '2023 Intake · Nov 2024',
    unit: 'Pseudocode',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Fig. 1 · 3-Col Pseudocode (4/4)',
    diagram: 'cs23-fig1',
    diagramLabel: 'Fig. 1 · Matrix Scan Flowchart',
    diagramAlt: 'Flowchart compared against three pseudocode algorithms I, II, and III.',
    sharedGroupId: 'cs23_fig1_flowchart',
    sharedTitle: 'Questions 1–4 · Fig. 1 Matrix Scan Flowchart',
    sharedContext: FIG1_SHARED_CONTEXT,
    text: 'Three students expressed in pseudo-code the algorithm in Fig. 1 as shown below.\nWhich of the three pseudo-code algorithms <strong>correctly</strong> express the algorithm in Fig. 1?',
    pseudoTable: [
      {
        label: 'I',
        code: `BEGIN
INPUT A
N ← len(A)
count ← 0
FOR i=0 TO N
  FOR j=0 TO i-1
    IF A[i][j] > N
      count ← count + 1
    ENDIF
  ENDFOR
ENDFOR
OUTPUT count
END`
      },
      {
        label: 'II',
        code: `BEGIN
INPUT A
N ← len(A)
count ← 0
i ← 0
WHILE i < N
  j ← 0
  WHILE j ≤ i
    IF A[i][j] > N
      count ← count + 1
    ENDIF
    j ← j + 1
  ENDWHILE
  i ← i + 1
ENDWHILE
OUTPUT count
END`
      },
      {
        label: 'III',
        code: `BEGIN
INPUT A
N ← len(A)
count ← 0
i ← 0
REPEAT
  j ← 0
  REPEAT
    IF A[i][j] > N
      count ← count + 1
    ENDIF
    j ← j + 1
  UNTIL j > i
  i ← i + 1
UNTIL i = N
OUTPUT count
END`
      }
    ],
    opts: ['I only', 'II only', 'III only', 'II and III only', 'None of them'],
    ans: 3,
    hints: [
      'Check the loop bounds in I: does 0 TO N stay within valid 0-indexed rows, and does 0 TO i-1 include j = i?',
      'Column II translates the pre-test decisions "Is i < N ?" and "Is j ≤ i ?" directly into nested WHILE loops.',
      'Column III uses post-test REPEAT…UNTIL loops with exact negated exit conditions (j > i and i = N), which visit the exact same cells for any N × N matrix (N ≥ 1).'
    ],
    exp: '<strong>I — Incorrect:</strong> <code>FOR i=0 TO N</code> runs out of bounds at $i = N$, and <code>FOR j=0 TO i-1</code> skips the diagonal $j = i$.<br><strong>II — Correct:</strong> Direct <code>WHILE</code> translation of Fig. 1.<br><strong>III — Correct:</strong> Equivalent <code>REPEAT…UNTIL</code> loops with exit conditions <code>j > i</code> and <code>i = N</code> for any $N \\times N$ matrix ($N \\ge 1$).'
  },
  {
    id: 'CS24-Q5',
    numberLabel: 'Q5',
    year: '2023 Intake · Nov 2024',
    unit: 'Programming Basics',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Text-Only 5-Opt · Program Errors',
    text: 'What is the <strong>best</strong> term to describe an error in a computer program that causes it to produce an incorrect result?',
    opts: [
      'Performance bug',
      'Syntax error',
      'Compilation error',
      'Run-time error',
      'Logic error'
    ],
    ans: 4,
    hints: [
      'Syntax and compilation errors prevent a program from compiling or starting at all.',
      'A run-time error crashes or raises an exception during execution.',
      'When a program runs to completion without crashing yet computes the wrong output, that is a logic error.'
    ],
    exp: 'A <strong>Logic error</strong> occurs when a program is syntactically valid and executes without crashing, but a flaw in its algorithm or logic causes it to produce an incorrect result.'
  },
  {
    id: 'CS24-Q6',
    numberLabel: 'Q6',
    year: '2023 Intake · Nov 2024',
    unit: 'Translators',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Statements · Compilation vs Interpretation',
    text: 'Consider the following statements on program translation, compilation and interpretation.\nI. Compiled programs typically run faster than interpreted programs because they are translated directly into machine code before execution.\nII. Java is platform independent because it uses a purely interpreted approach to program translation.\nIII. Interpreted programs require translation at runtime, while compiled programs do not.\nWhich of the statements above is/are <strong>correct</strong>?',
    opts: [
      'I only',
      'II only',
      'III only',
      'I and III only',
      'All (I, II and III) are correct.'
    ],
    ans: 3,
    hints: [
      'Think about how Java source code (.java) is turned into .class files before running on the JVM.',
      'Java uses a hybrid model (compiled to bytecode first, then interpreted/JIT-compiled on the JVM), NOT a purely interpreted model.',
      'Both I and III accurately contrast ahead-of-time compiled machine code with runtime-translated interpreted code.'
    ],
    exp: '<strong>I — True:</strong> Compiled code is already translated into native machine code before execution, avoiding runtime translation overhead.<br><strong>II — False:</strong> Java uses a <strong>hybrid</strong> approach—source code is first compiled into bytecode, which is then executed by the JVM (interpretation + JIT compilation).<br><strong>III — True:</strong> Interpreters translate code at runtime, whereas compiled binaries are pre-translated.'
  },
  {
    id: 'CS24-Q7',
    numberLabel: 'Q7',
    year: '2023 Intake · Nov 2024',
    unit: 'Dev Tools',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Text-Only 5-Opt · IDE Role',
    text: 'Which of the following <strong>best</strong> describes the role of an Integrated Development Environment (IDE) in program development?',
    opts: [
      'An IDE combines code editing, debugging, and testing tools to streamline program development.',
      'An IDE is a tool that translates source code into machine code for execution.',
      'An IDE is a compiler specifically designed for low-level programming languages.',
      'An IDE functions as a text editor optimized for writing code.',
      'An IDE ensures programs are automatically optimized for performance without any user input.'
    ],
    ans: 0,
    hints: [
      'Focus on the word "Integrated" in Integrated Development Environment.',
      'A compiler translates source code to machine code, and a plain editor only edits text.',
      'An IDE bundles an editor, debugger, build/run tools, and testing utilities in one workspace.'
    ],
    exp: 'An <strong>IDE</strong> integrates multiple software-development tools—such as a source-code editor, debugger, build/compiler integration, and testing tools—into a single environment to streamline development.'
  },
  {
    id: 'CS24-Q8',
    numberLabel: 'Q8',
    year: '2023 Intake · Nov 2024',
    unit: 'Recursion',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Shared Code · Search Trace (1/3)',
    sharedGroupId: 'cs23_search_recursion',
    sharedTitle: 'Questions 8–10 · Recursive Search(A, i, k)',
    sharedContext: SEARCH_SHARED_CONTEXT,
    sharedCode: SEARCH_SHARED_CODE,
    text: 'What will be the result returned by the algorithm if <code>A = [2,4,3,-1,0,3]</code> and <code>k=3</code>?',
    opts: ['-1', '0', '2', '4', '5'],
    ans: 2,
    hints: [
      'The initial call is Search(A, 0, 3), scanning left to right from index 0.',
      'Check A[0] = 2, A[1] = 4, A[2] = 3.',
      'As soon as A[i] == k holds, it returns i immediately without searching further for later duplicates.'
    ],
    exp: 'Starting at $i = 0$: <code>A[0] = 2</code>, <code>A[1] = 4</code>, and <code>A[2] = 3 == k</code>. The function immediately returns index <strong>2</strong> (the first occurrence of 3).'
  },
  {
    id: 'CS24-Q9',
    numberLabel: 'Q9',
    year: '2023 Intake · Nov 2024',
    unit: 'Recursion',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Shared Code · Call Count (2/3)',
    sharedGroupId: 'cs23_search_recursion',
    sharedTitle: 'Questions 8–10 · Recursive Search(A, i, k)',
    sharedContext: SEARCH_SHARED_CONTEXT,
    sharedCode: SEARCH_SHARED_CODE,
    text: 'How many times, overall, does <code>Search (A, i, k)</code> get called if <code>A = [2,4,3,-1,0,3]</code> and <code>k=5</code>? Include the initial call also in your count.',
    opts: ['1', '2', '3', '5', '7'],
    ans: 4,
    hints: [
      'Notice that k = 5 is NOT in the list A of length 6.',
      'List every value of i passed to Search(A, i, 5), starting from i = 0.',
      'Calls happen for i = 0, 1, 2, 3, 4, 5 AND one final base-case call with i = 6 (where i >= len(A) returns -1).'
    ],
    exp: 'Since <code>5</code> is not in <code>A</code> (length 6), <code>Search</code> is invoked for $i = 0, 1, 2, 3, 4, 5$, and finally $i = 6$ (where <code>6 &gt;= 6</code> triggers <code>RETURN -1</code>). Total calls = $6 + 1 = \\mathbf{7}$.'
  },
  {
    id: 'CS24-Q10',
    numberLabel: 'Q10',
    year: '2023 Intake · Nov 2024',
    unit: 'Complexity',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Shared Code · Complexity (3/3)',
    sharedGroupId: 'cs23_search_recursion',
    sharedTitle: 'Questions 8–10 · Recursive Search(A, i, k)',
    sharedContext: SEARCH_SHARED_CONTEXT,
    sharedCode: SEARCH_SHARED_CODE,
    text: 'Consider the following statements about the algorithm <code>Search (A, i, k)</code> given above. Assume the length of <code>A</code> is $n$.\nI. An iterative algorithm for this will take a worst-case time proportional to $n$.\nII. The time taken in the worst-case by this algorithm will be proportional to $n^2$.\nIII. Binary search that takes less time in the worst-case can be used for this task.\nWhich of the above is/are <strong>correct</strong>?',
    opts: [
      'I only.',
      'II only.',
      'III only.',
      'I and III only.',
      'All (I, II and III) are correct.'
    ],
    ans: 0,
    hints: [
      'Both iterative and recursive linear search check each of the n elements at most once.',
      'Because each recursive call does O(1) work and advances i by 1, worst-case time is proportional to n, NOT n².',
      'Check whether list A is guaranteed to be sorted—binary search only works on sorted lists.'
    ],
    exp: '<strong>I — True:</strong> Iterative linear search takes $O(n)$ worst-case time.<br><strong>II — False:</strong> The recursive linear search also makes at most $n + 1$ calls of $O(1)$ work each, so its worst-case time is $O(n)$, not $O(n^2)$.<br><strong>III — False:</strong> Binary search requires a <strong>sorted</strong> list, whereas <code>A</code> is an arbitrary (unsorted) list.<br><br>Only <strong>I</strong> is correct.'
  },
  {
    id: 'CS24-Q11',
    numberLabel: 'Q11',
    year: '2023 Intake · Nov 2024',
    unit: 'Data Types',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code · Nested Indexing Type',
    code: `B = [1, True, "12345", [3.5]]
type(B[2][3])`,
    text: 'What will be the result when the following Python code is executed?',
    opts: [
      "<code>&lt;class 'float'&gt;</code>",
      "<code>&lt;class 'int'&gt;</code>",
      "<code>&lt;class 'bool'&gt;</code>",
      "<code>&lt;class 'str'&gt;</code>",
      "<code>&lt;class 'list'&gt;</code>"
    ],
    ans: 3,
    hints: [
      'Remember Python lists are 0-indexed: B[0]=1, B[1]=True, B[2]="12345", B[3]=[3.5].',
      'B[2] is the string "12345", NOT an integer.',
      'Indexing into a string with [3] returns the single-character string "4", whose type is str.'
    ],
    exp: '<code>B[2]</code> is the string <code>"12345"</code>. Indexing at position 3 yields the 1-character string <code>"4"</code>, so <code>type(B[2][3])</code> evaluates to <code>&lt;class \'str\'&gt;</code>.'
  },
  {
    id: 'CS24-Q12',
    numberLabel: 'Q12',
    year: '2023 Intake · Nov 2024',
    unit: 'Operators & Expressions',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Expression · Floor Div & Power',
    expressionBox: 'print((9//4)**(len("abcdef")-2))',
    text: 'What will be the output of the following Python code?',
    opts: ['64', '64.0', '16', '16.0', 'None of the above'],
    ans: 2,
    hints: [
      'Compute 9 // 4 using integer floor division (gives an int, not a float).',
      'Compute len("abcdef") - 2 = 6 - 2 = 4.',
      'Evaluate 2 ** 4; since both operands are ints and the exponent is non-negative, the result is an int.'
    ],
    exp: '<code>9 // 4</code> is integer <code>2</code>, and <code>len("abcdef") - 2</code> is <code>6 - 2 = 4</code>. Therefore <code>2 ** 4 = 16</code> (an <code>int</code>, printed as <strong>16</strong>).'
  },
  {
    id: 'CS24-Q13',
    numberLabel: 'Q13',
    year: '2023 Intake · Nov 2024',
    unit: 'Operators & Expressions',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Expression · Precedence & Complex',
    expressionBox: 'print((4j) * int(2.123) ** 0b010 + 0xF)',
    text: 'What will be the output of the following Python code?',
    opts: [
      '<code>31j</code>',
      '<code>15 + 16j</code>',
      '<code>15 + 4096j</code>',
      '<code>0xF+10j</code>',
      'None of the above'
    ],
    ans: 1,
    hints: [
      'Convert each literal: int(2.123) = 2, 0b010 = 2 (binary), and 0xF = 15 (hex).',
      'Apply operator precedence: ** first, then *, then +.',
      '2 ** 2 = 4; (4j) * 4 = 16j; 16j + 15 = 15 + 16j.'
    ],
    exp: 'Evaluating by precedence (<code>**</code> &gt; <code>*</code> &gt; <code>+</code>):<br>1. <code>int(2.123) = 2</code>, <code>0b010 = 2</code>, <code>0xF = 15</code>.<br>2. <code>2 ** 2 = 4</code>.<br>3. <code>(4j) * 4 = 16j</code>.<br>4. <code>16j + 15 = 15 + 16j</code>.<br><br>Matching option: <strong><code>15 + 16j</code></strong> (note: Python’s <code>print()</code> formats complex numbers as <code>(15+16j)</code>).'
  },
  {
    id: 'CS24-Q14',
    numberLabel: 'Q14',
    year: '2023 Intake · Nov 2024',
    unit: 'Python Objects',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Statements · Python Data Model',
    text: 'Consider the following statements about objects in Python.\nI. The mutability of an object depends on its type.\nII. The values that an object can have depend on its identity.\nIII. The <code>del</code> keyword removes (deletes) objects.\nWhich of the above statements is/are <strong>correct</strong>?',
    opts: ['I only.', 'II only.', 'III only.', 'I and II only.', 'None.'],
    ans: 0,
    hints: [
      'Every Python object has three properties: identity, type, and value.',
      'An object’s type (e.g., list vs tuple/str/int) determines both its mutability and its allowed values—not its identity.',
      'The del statement unbinds a variable name (or removes a container item); it does not directly delete an object if other references still point to it.'
    ],
    exp: '<strong>I — True:</strong> Mutability is determined by an object’s type (e.g., <code>list</code>/<code>dict</code> are mutable; <code>int</code>/<code>str</code>/<code>tuple</code> are immutable).<br><strong>II — False:</strong> The possible values an object can hold depend on its <strong>type</strong>, not its identity.<br><strong>III — False:</strong> <code>del</code> removes a name binding/reference (not the object directly; garbage collection reclaims an object only when no references remain).<br><br>Only <strong>I</strong> is correct.'
  },
  {
    id: 'CS24-Q15',
    numberLabel: 'Q15',
    year: '2023 Intake · Nov 2024',
    unit: 'Lists & Strings',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code + Statements · List Ops',
    code: `x = [2, ["abc", 3, 4.5], 5]     # Line 0
x[1][0] = [6,7]                 # Line 1
x[1] = x[1] * 3 + ["pqr"]       # Line 2
y = x + 7                       # Line 3`,
    text: 'Consider the following 4 lines of Python code.\nNow, consider the following 3 statements about the code above.\nI. Line 1 has an error.\nII. Line 2 has an error.\nIII. Line 3 has an error.\nWhich of the above 3 statements is/are <strong>correct</strong>?',
    opts: [
      'I only.',
      'II only.',
      'III only.',
      'II and III only.',
      'All (I, II and III) are correct.'
    ],
    ans: 2,
    hints: [
      'Line 1 assigns a new element [6, 7] into index 0 of the inner list x[1]—lists are mutable, so this succeeds.',
      'Line 2 repeats the list x[1] three times (* 3) and concatenates it with ["pqr"] (+ list)—both are valid list operations.',
      'Line 3 tries to add an int (7) to a list (x) using +, which raises a TypeError.'
    ],
    exp: '<strong>Line 1:</strong> Valid—replaces <code>"abc"</code> in the mutable list <code>x[1]</code> with <code>[6, 7]</code>.<br><strong>Line 2:</strong> Valid—list repetition (<code>* 3</code>) and list concatenation (<code>+ ["pqr"]</code>).<br><strong>Line 3:</strong> Raises <code>TypeError</code> because an <code>int</code> cannot be concatenated to a <code>list</code> with <code>+</code>.<br><br>Only <strong>III</strong> is correct.'
  },
  {
    id: 'CS24-Q16',
    numberLabel: 'Q16',
    year: '2023 Intake · Nov 2024',
    unit: 'Lists & Strings',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code + Statements · Type Errors',
    code: `x = [2, ["abc", 3, 4.5], 5]     # Line 0
x[1][0][1] = "p"                # Line 1
y = x[0] + "pqr"                # Line 2
z = x[1][0] * 7                 # Line 3`,
    text: 'Consider the following 4 lines of Python code.\nNow, consider the following 3 statements about the code above.\nI. Line 1 has an error.\nII. Line 2 has an error.\nIII. Line 3 has an error.\nWhich of the above 3 statements is/are <strong>correct</strong>?',
    opts: [
      'I only.',
      'II only.',
      'III only.',
      'I and II only.',
      'All (I, II and III) are correct.'
    ],
    ans: 3,
    hints: [
      'In Line 1, x[1][0] is the string "abc". Can you assign to a character index of a Python string?',
      'In Line 2, x[0] is integer 2 and "pqr" is a string. Can Python add int + str directly?',
      'In Line 3, x[1][0] * 7 is "abc" * 7, which is valid string repetition.'
    ],
    exp: '<strong>Line 1 — Error:</strong> <code>x[1][0]</code> is <code>"abc"</code> (immutable <code>str</code>), so item assignment raises <code>TypeError</code>.<br><strong>Line 2 — Error:</strong> <code>2 + "pqr"</code> raises <code>TypeError</code> (cannot add <code>int</code> and <code>str</code>).<br><strong>Line 3 — Valid:</strong> <code>"abc" * 7</code> repeats the string 7 times.<br><br>Therefore <strong>I and II only</strong> are correct.'
  },
  {
    id: 'CS24-Q17',
    numberLabel: 'Q17',
    year: '2023 Intake · Nov 2024',
    unit: 'Operators & Expressions',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code · Membership & Boolean Ops',
    code: `x = [2, ["abc", 3, 4.5], 5]
a = 3
b = "ab"
print (a in x and b in x[1] or b in x[1][0])`,
    text: 'What will be the output of the following Python code?',
    opts: [
      '<code>True</code>',
      '<code>False</code>',
      '<code>3True</code>',
      "<code>3and'ab'or'ab'</code>",
      '<code>False and False or True</code>'
    ],
    ans: 0,
    hints: [
      'Evaluate each membership check separately: is 3 a top-level element of x? Is "ab" an element of x[1]?',
      'Now check b in x[1][0]: x[1][0] is the string "abc", so "ab" in "abc" tests substring membership.',
      'Operator precedence evaluates (False and False) or True → True.'
    ],
    exp: '<code>a in x</code> is <code>False</code> (3 is nested inside <code>x[1]</code>), and <code>b in x[1]</code> is <code>False</code>. However, <code>x[1][0]</code> is <code>"abc"</code>, so <code>"ab" in "abc"</code> is <code>True</code>. Thus <code>(False and False) or True</code> prints <strong><code>True</code></strong>.'
  },
  {
    id: 'CS24-Q18',
    numberLabel: 'Q18',
    year: '2023 Intake · Nov 2024',
    unit: 'Bitwise Operations',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Expression · Bitwise & Bases',
    expressionBox: '(0b01101001 & ~(0xBC) | (0o273 << 2))',
    text: 'What will be the value of the following Python expression?',
    opts: ['111', '617', '685', '748', '749'],
    ans: 4,
    hints: [
      'Write 0xBC in 8-bit binary: B = 1011, C = 1100 → 10111100. Its bitwise NOT has low 8 bits 01000011.',
      'Compute 0b01101001 & 0b01000011 = 0b01000001 = 65.',
      'Convert octal 0o273 to binary (010 111 011 = 187), shift left by 2 (187 × 4 = 748 = 0b1011101100), then OR with 0b01000001.'
    ],
    exp: '• <code>0xBC</code> $= \\texttt{10111100}_2 \\implies \\sim(\\texttt{0xBC})$ has low 8 bits $\\texttt{01000011}_2$.<br>• $\\texttt{01101001}_2 \\mathbin{\\&} \\texttt{01000011}_2 = \\texttt{01000001}_2 = 65$.<br>• <code>0o273</code> $= 2(64) + 7(8) + 3 = 187 = \\texttt{10111011}_2$; shifting left by 2 gives $187 \\times 4 = 748 = \\texttt{1011101100}_2$.<br>• Bitwise OR: $\\texttt{0001000001}_2 \\mid \\texttt{1011101100}_2 = \\texttt{1011101101}_2 = 748 + 1 = \\mathbf{749}$.'
  },
  {
    id: 'CS24-Q19',
    numberLabel: 'Q19',
    year: '2023 Intake · Nov 2024',
    unit: 'Exception Handling',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code + Statements · File I/O Exceptions',
    code: `try:
    with open('data.txt', 'r') as file:
        content = file.read()
except NameError:
    print("Error encountered")`,
    text: 'Consider the following Python code intended to read a file while handling exceptions.\nConsider the following statements about the above Python code.\nI. The code will correctly read the file contents if there are no exceptions.\nII. The <code>NameError</code> exception is unrelated to file opening and reading.\nIII. Code needs to be added to catch exceptions during file opening and reading.\nWhich of the above statements is/are <strong>correct</strong> about the given Python code?',
    opts: [
      'I only',
      'III only',
      'I and II only',
      'I and III only',
      'All (I, II and III) are correct.'
    ],
    ans: 4,
    hints: [
      'Check the happy path first: is with open("data.txt", "r") as file: content = file.read() valid Python?',
      'What exceptions do open() and read() raise when a file is missing or unreadable? (FileNotFoundError / OSError, not NameError.)',
      'Because only NameError is caught, file I/O exceptions will go unhandled unless proper except clauses are added.'
    ],
    exp: '<strong>I — True:</strong> The <code>with open(...)</code> block properly reads <code>data.txt</code> when no exception occurs.<br><strong>II — True:</strong> <code>NameError</code> is raised for undefined variable names, unrelated to file I/O errors (such as <code>FileNotFoundError</code> or <code>OSError</code>).<br><strong>III — True:</strong> Handlers for file-related exceptions (e.g., <code>FileNotFoundError</code> / <code>OSError</code>) must be added to catch file errors.<br><br>All three statements are correct.'
  },
  {
    id: 'CS24-Q20',
    numberLabel: 'Q20',
    year: '2023 Intake · Nov 2024',
    unit: 'Control Flow',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code + Statements · match-case',
    code: `num = int(input('Enter a number: '))
match num:
    case 1: print("A")
    case 2 | 3 | 4: print("B")
    case 5 | 6: print("C")
    case _: print("D")`,
    text: 'Consider the following Python code that uses the <code>match-case</code> construct.\nConsider the following statements about the above Python code.\nI. The same functionality cannot be implemented using <code>if-elif-else</code> construct.\nII. The output will be B if the input is ‘3’.\nIII. The output will be D if the input is ‘5.5’.\nWhich of the above statements is/are <strong>correct</strong> about the given Python code?',
    opts: [
      'I only',
      'II only',
      'III only',
      'II and III only',
      'All (I, II and III) are correct'
    ],
    ans: 1,
    hints: [
      'For I, any simple value-matching match-case can trivially be written using if / elif / else.',
      'For II, int("3") produces 3, which matches case 2 | 3 | 4 and prints B.',
      'For III, test what int("5.5") does in Python before the match statement is even reached!'
    ],
    exp: '<strong>I — False:</strong> The same logic can easily be written with <code>if</code>/<code>elif</code>/<code>else</code>.<br><strong>II — True:</strong> <code>int("3")</code> yields <code>3</code>, matching <code>case 2 | 3 | 4:</code> and printing <code>B</code>.<br><strong>III — False:</strong> <code>int("5.5")</code> raises a <code>ValueError</code> immediately before reaching <code>match</code>.<br><br>Only <strong>II</strong> is correct.'
  },
  {
    id: 'CS24-Q21',
    numberLabel: 'Q21',
    year: '2023 Intake · Nov 2024',
    unit: 'Loops',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code · for Loop & continue',
    code: `for i in range(1, 11):
    if i % 2 == 0:
        continue
    print(i)`,
    text: 'What will be the output of the following Python code?',
    opts: [
      'All even numbers from 1 to 10',
      'All odd numbers from 1 to 10',
      'All odd numbers from 1 to 11',
      'There will be an error as the ‘range’ function is not defined correctly.',
      'There will be no output.'
    ],
    ans: 1,
    hints: [
      'range(1, 11) generates integers from 1 up to 10 (11 is excluded).',
      'When i % 2 == 0 (even numbers), continue skips the print(i) statement.',
      'Only the odd integers in 1..10 (1, 3, 5, 7, 9) are printed.'
    ],
    exp: '<code>range(1, 11)</code> produces <code>1, 2, ..., 10</code>. Whenever <code>i</code> is even (<code>i % 2 == 0</code>), <code>continue</code> skips <code>print(i)</code>, leaving <strong>all odd numbers from 1 to 10</strong> (1, 3, 5, 7, 9).'
  },
  {
    id: 'CS24-Q22',
    numberLabel: 'Q22',
    year: '2023 Intake · Nov 2024',
    unit: 'Loops',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code · while Loop & break',
    code: `i = 1
while i <= 5:
    print(i)
    i += 1
    if i == 3:
        break`,
    text: 'What will be the output of the following Python code?',
    opts: [
      '<code>1<br>2</code>',
      '<code>1<br>2<br>3</code>',
      '<code>1<br>2<br>3<br>4<br>5</code>',
      'The code will result in an infinite loop',
      'There will be no output'
    ],
    ans: 0,
    hints: [
      'Trace the order inside the loop: print(i) happens BEFORE i += 1 and BEFORE the break check.',
      'Iteration 1: prints 1, i becomes 2 (not 3). Iteration 2: prints 2, i becomes 3.',
      'As soon as i becomes 3, if i == 3 triggers break, so 3 is never printed.'
    ],
    exp: 'Iteration 1 prints <code>1</code> and increments <code>i</code> to <code>2</code>. Iteration 2 prints <code>2</code> and increments <code>i</code> to <code>3</code>, which triggers <code>break</code> immediately before printing 3. Output is <strong>1</strong> then <strong>2</strong>.'
  },
  {
    id: 'CS24-Q23',
    numberLabel: 'Q23',
    year: '2023 Intake · Nov 2024',
    unit: 'Loops',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code · Nested Loops Table',
    code: `for i in range(1, 4):
    for j in range(1, 4):
        print(i*j, end=' ')
    print()`,
    text: 'What will be the output of the following Python code?',
    opts: [
      '<code>1 1 1<br>2 2 2<br>3 3 3</code>',
      '<code>1 2 3<br>4 5 6<br>7 8 9</code>',
      '<code>1 2 3<br>2 4 6<br>3 6 9</code>',
      '<code>1 2 3<br>1 4 9<br>1 8 27</code>',
      'There will be an error due to the incorrect usage of the ‘print’ function.'
    ],
    ans: 2,
    hints: [
      'Both i and j take the values 1, 2, 3.',
      'The inner loop prints i*j on the same line separated by spaces, and print() starts a new line after each row.',
      'Row 1 (i=1): 1 2 3; Row 2 (i=2): 2 4 6; Row 3 (i=3): 3 6 9.'
    ],
    exp: 'For each outer $i \\in \\{1, 2, 3\\}$, the inner loop prints $i \\times 1,\\; i \\times 2,\\; i \\times 3$ on one line, followed by a newline from <code>print()</code>:<br><code>1 2 3</code><br><code>2 4 6</code><br><code>3 6 9</code>'
  },
  {
    id: 'CS24-Q24',
    numberLabel: 'Q24',
    year: '2023 Intake · Nov 2024',
    unit: 'Loops',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code · pass Statement',
    code: `for i in range(1, 6):
    if i == 3:
        pass
    print(i, end=' ')
print()`,
    text: 'What will be the output of the following Python code?',
    opts: ['1 2 3', '1 2 3 4', '1 2 4 5', '1 2 4 5 6', '1 2 3 4 5'],
    ans: 4,
    hints: [
      'Recall the difference between continue and pass in Python.',
      'pass is a null operation (does nothing) and does NOT skip the rest of the loop body.',
      'Therefore print(i, end=" ") runs for every value in range(1, 6): 1, 2, 3, 4, 5.'
    ],
    exp: '<code>pass</code> is a no-op placeholder—unlike <code>continue</code>, it does not skip subsequent statements in the loop body. Thus all values in <code>range(1, 6)</code> are printed: <strong><code>1 2 3 4 5</code></strong>.'
  },
  {
    id: 'CS24-Q25',
    numberLabel: 'Q25',
    year: '2023 Intake · Nov 2024',
    unit: 'Loops',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Text-Only 5-Opt · Loop Control',
    text: 'Which of the following statements is used to skip the current iteration of a loop and move to the next one?',
    opts: ['<code>break</code>', '<code>continue</code>', '<code>pass</code>', '<code>exit</code>', '<code>return</code>'],
    ans: 1,
    hints: [
      'break terminates the entire loop immediately, while pass does nothing.',
      'return exits the enclosing function, and exit terminates the program.',
      'continue skips the remainder of the current iteration and jumps straight to the next iteration.'
    ],
    exp: 'The <strong><code>continue</code></strong> statement skips the remaining code in the current loop iteration and proceeds directly to the next iteration.'
  },
  {
    id: 'CS24-Q26',
    numberLabel: 'Q26',
    year: '2023 Intake · Nov 2024',
    unit: 'Loops',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code · while Trace Trap',
    code: `x = 10
while x > 0:
    x -= 2
    if x % 3 == 0:
        continue
    print(x, end=' ')
print()`,
    text: 'What will be the output of the following Python code?',
    opts: ['9 6 3 0', '9 6 3', '8 5 2 1', '8 5 2', 'None of the above.'],
    ans: 4,
    hints: [
      'Notice x decreases by 2 each iteration: 8, 6, 4, 2, 0.',
      'Check which of those values are divisible by 3 (x % 3 == 0) and get skipped by continue: 6 and 0.',
      'The printed numbers are 8 4 2—check whether 8 4 2 appears among options (a)–(d)!'
    ],
    exp: 'Tracing <code>x</code> after <code>x -= 2</code>:<br>• <code>x = 8</code> (not divisible by 3) → prints <code>8</code><br>• <code>x = 6</code> (<code>6 % 3 == 0</code>) → skipped<br>• <code>x = 4</code> → prints <code>4</code><br>• <code>x = 2</code> → prints <code>2</code><br>• <code>x = 0</code> (<code>0 % 3 == 0</code>) → skipped, then loop ends.<br><br>Actual output is <code>8 4 2</code>, which is not listed, so <strong>None of the above.</strong>'
  },
  {
    id: 'CS24-Q27',
    numberLabel: 'Q27',
    year: '2023 Intake · Nov 2024',
    unit: 'Lists',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code · list.copy()',
    code: `list1 = [1, 2, 3]
list2 = list1.copy()
list2.append(4)
print(list1, list2)`,
    text: 'What will be the output of the following Python code?',
    opts: [
      '<code>[1, 2, 3] [1, 2, 3]</code>',
      '<code>[1, 2, 3, 4] [1, 2, 3, 4]</code>',
      '<code>[1, 2, 3] [1, 2, 3, 4]</code>',
      '<code>[1, 2, 3, 4] [1, 2, 3]</code>',
      'None of the above.'
    ],
    ans: 2,
    hints: [
      'list1.copy() creates a separate shallow copy of list1 rather than an alias.',
      'Appending 4 to list2 mutates only list2.',
      'list1 stays [1, 2, 3] while list2 becomes [1, 2, 3, 4].'
    ],
    exp: '<code>list1.copy()</code> creates a new independent list object. Calling <code>list2.append(4)</code> modifies only <code>list2</code>, so the output is <strong><code>[1, 2, 3] [1, 2, 3, 4]</code></strong>.'
  },
  {
    id: 'CS24-Q28',
    numberLabel: 'Q28',
    year: '2023 Intake · Nov 2024',
    unit: 'Lists',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code · List Slicing Copy',
    code: `list1 = [1, 2, 3, 4, 5]
list2 = list1[1:4]
list1[2] = 10
print(list1, list2)`,
    text: 'What will be the output of the following Python code?',
    opts: [
      '<code>[1, 2, 3, 4, 5] [2, 3, 4]</code>',
      '<code>[1, 2, 3, 4, 5] [2, 10, 4]</code>',
      '<code>[1, 2, 10, 4, 5] [2, 10, 4]</code>',
      '<code>[1, 2, 10, 4, 5] [2, 3, 4]</code>',
      'None of the above.'
    ],
    ans: 3,
    hints: [
      'Slicing list1[1:4] extracts indices 1, 2, 3 → [2, 3, 4] into a brand-new list object.',
      'Changing list1[2] = 10 updates index 2 of list1 (replacing 3 with 10).',
      'Because list2 is a separate list created by slicing, list2 remains [2, 3, 4].'
    ],
    exp: '<code>list1[1:4]</code> creates a new list <code>[2, 3, 4]</code>. Updating <code>list1[2] = 10</code> mutates only <code>list1</code> to <code>[1, 2, 10, 4, 5]</code>, leaving <code>list2</code> unchanged as <code>[2, 3, 4]</code>.'
  },
  {
    id: 'CS24-Q29',
    numberLabel: 'Q29',
    year: '2023 Intake · Nov 2024',
    unit: 'Lists',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code · Slice Reverse vs reverse()',
    code: `list1 = [1, 2, 3, 4, 5]
list2 = list1[::-1]
list1.reverse()
print(list1, list2)`,
    text: 'What will be the output of the following Python code?',
    opts: [
      '<code>[5, 4, 3, 2, 1] [5, 4, 3, 2, 1]</code>',
      '<code>[5, 4, 3, 2, 1] [1, 2, 3, 4, 5]</code>',
      '<code>[1, 2, 3, 4, 5] [5, 4, 3, 2, 1]</code>',
      '<code>[1, 2, 3, 4, 5] [1, 2, 3, 4, 5]</code>',
      'None of the above.'
    ],
    ans: 0,
    hints: [
      'list1[::-1] returns a new reversed copy [5, 4, 3, 2, 1] without changing list1.',
      'list1.reverse() reverses list1 in place to [5, 4, 3, 2, 1].',
      'Both list1 and list2 end up containing [5, 4, 3, 2, 1].'
    ],
    exp: '<code>list2 = list1[::-1]</code> creates a reversed copy <code>[5, 4, 3, 2, 1]</code>. Then <code>list1.reverse()</code> reverses <code>list1</code> in place to <code>[5, 4, 3, 2, 1]</code>. Both print <strong><code>[5, 4, 3, 2, 1] [5, 4, 3, 2, 1]</code></strong>.'
  },
  {
    id: 'CS24-Q30',
    numberLabel: 'Q30',
    year: '2023 Intake · Nov 2024',
    unit: 'Lists',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code · List Concatenation',
    code: `list1 = [1, 2, 3]
list2 = [4, 5, 6]
list3 = list1 + list2 + [7, 8, 9]
print(list3)`,
    text: 'What will be the output of the following Python code?',
    opts: [
      '<code>[1, 2, 3, 4, 5, 6]</code>',
      '<code>[[1, 2, 3], [4, 5, 6], [7, 8, 9]]</code>',
      '<code>[1, 2, 3, [4, 5, 6], [7, 8, 9]]</code>',
      '<code>[1, 2, 3, 4, 5, 6, 7, 8, 9]</code>',
      'There will be an error as at least one of the operations in the code is not allowed.'
    ],
    ans: 3,
    hints: [
      'The + operator between Python lists concatenates them flatly into one list.',
      'It does NOT nest lists inside each other (unlike append()).',
      'Concatenating [1, 2, 3], [4, 5, 6], and [7, 8, 9] yields [1, 2, 3, 4, 5, 6, 7, 8, 9].'
    ],
    exp: 'The <code>+</code> operator concatenates lists into a single flat list: <strong><code>[1, 2, 3, 4, 5, 6, 7, 8, 9]</code></strong>.'
  },
  {
    id: 'CS24-Q31',
    numberLabel: 'Q31',
    year: '2023 Intake · Nov 2024',
    unit: 'String Formatting',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code · printf Float Format',
    code: `number = 56446.75482
print("%5.3f"%(number))`,
    text: 'What will be the output of the following Python code?',
    opts: ['56446.75', '56446.74', '56446.754', '56446.755', 'None of the above.'],
    ans: 3,
    hints: [
      'In "%5.3f", the 5 is the MINIMUM field width (never truncates integer digits) and .3 specifies 3 digits after the decimal point.',
      'Look at the 4th decimal digit of 56446.75482: it is 8 (≥ 5), so the 3rd decimal digit rounds up.',
      '56446.75482 rounded to 3 decimal places is 56446.755.'
    ],
    exp: 'In <code>"%5.3f"</code>, <code>5</code> is the minimum total width and <code>.3f</code> formats the float rounded to 3 decimal places. Since the 4th decimal digit is <code>8</code>, <code>56446.75482</code> rounds to <strong><code>56446.755</code></strong>.'
  },
  {
    id: 'CS24-Q32',
    numberLabel: 'Q32',
    year: '2023 Intake · Nov 2024',
    unit: 'String Formatting',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Expression · str.format Base Specs',
    expressionBox: "print('The sum of {0:b} and {1:x} is {2:o}'.format(2, 10, 12))",
    text: 'What will be the output of the following Python code?',
    opts: [
      'The sum of 2 and 10 is 12',
      'The sum of 10 and a is 14',
      'The sum of 10 and a is c',
      'The sum of 10 and 10 is 20',
      'There will be an error.'
    ],
    ans: 1,
    hints: [
      'Recall the format type specifiers: :b is binary, :x is lowercase hexadecimal, and :o is octal.',
      'Convert each argument: 2 in binary is 10; 10 in lowercase hex is a.',
      'Convert 12 to octal (base 8): 12 = 1 × 8 + 4 → 14.'
    ],
    exp: '• <code>{0:b}</code> formats <code>2</code> in binary → <code>10</code>.<br>• <code>{1:x}</code> formats <code>10</code> in lowercase hexadecimal → <code>a</code>.<br>• <code>{2:o}</code> formats <code>12</code> in octal → <code>14</code> ($1\\times 8 + 4$).<br><br>Output: <strong>The sum of 10 and a is 14</strong>.'
  },
  {
    id: 'CS24-Q33',
    numberLabel: 'Q33',
    year: '2023 Intake · Nov 2024',
    unit: 'Strings',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code · split() & Indexing',
    code: `input_str = 'Saman Perera'
items = input_str.split()
print(items[0][0],items[1][0])`,
    text: 'What will be the output of the following Python code?',
    opts: [
      "<code>['Saman','Perera']</code>",
      "<code>['Saman Perera']</code>",
      '<code>S P</code>',
      "<code>['S', 'P']</code>",
      '<code>Saman Perera</code>'
    ],
    ans: 2,
    hints: [
      'input_str.split() splits on whitespace, producing ["Saman", "Perera"].',
      'items[0][0] is the first character of "Saman" ("S"), and items[1][0] is the first character of "Perera" ("P").',
      'print(a, b) separates its arguments with a space and prints without list brackets or quotes.'
    ],
    exp: '<code>items</code> is <code>[\'Saman\', \'Perera\']</code>. Thus <code>items[0][0]</code> is <code>\'S\'</code> and <code>items[1][0]</code> is <code>\'P\'</code>, and <code>print()</code> outputs <strong><code>S P</code></strong>.'
  },
  {
    id: 'CS24-Q34',
    numberLabel: 'Q34',
    year: '2023 Intake · Nov 2024',
    unit: 'Strings',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code · find(), Slice & split()',
    code: `input_str = 'On 18 Oct 2024, at 6:33 AM, Piyal Perera <piyal.perera@gmail.com> wrote:'
x = input_str.find('<')+1
y = input_str.find('@')
items = input_str[x:y].split('.')

print(items[0],items[1])`,
    text: 'What will be the output of the following Python code?',
    opts: [
      "<code>['Piyal', 'Perera']</code>",
      "<code>['piyal', 'perera']</code>",
      '<code>Piyal Perera</code>',
      '<code>p p</code>',
      '<code>piyal perera</code>'
    ],
    ans: 4,
    hints: [
      'x is the index right after "<", and y is the index of "@".',
      'So input_str[x:y] slices out the lowercase email local-part "piyal.perera".',
      'Splitting "piyal.perera" on "." gives ["piyal", "perera"]; print(items[0], items[1]) prints piyal perera.'
    ],
    exp: '<code>input_str[x:y]</code> extracts the substring between <code>&lt;</code> and <code>@</code>, which is <code>\'piyal.perera\'</code> (all lowercase). Splitting on <code>\'.\'</code> gives <code>[\'piyal\', \'perera\']</code>, so <code>print(items[0], items[1])</code> displays <strong><code>piyal perera</code></strong>.'
  },
  {
    id: 'CS24-Q35',
    numberLabel: 'Q35',
    year: '2023 Intake · Nov 2024',
    unit: 'Functions & Scope',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code · Mutable Parameter Mutation vs Rebind',
    code: `def modify_data(data):
    data[0] = 99
    data = [1, 2, 3]
    return data

my_list = [5, 10, 15]
result = modify_data(my_list)
print(my_list)`,
    text: 'What will be the output of the following Python code?',
    opts: [
      '<code>[5, 10, 15]</code>',
      '<code>[99, 10, 15]</code>',
      '<code>[1, 2, 3]</code>',
      '<code>[99, 2, 3]</code>',
      '<code>TypeError</code>'
    ],
    ans: 1,
    hints: [
      'When modify_data(my_list) is called, parameter data initially refers to the same list object as my_list.',
      'data[0] = 99 mutates that shared list in place, changing 5 to 99.',
      'The next line data = [1, 2, 3] only rebinds the local variable data—it does NOT replace my_list!'
    ],
    exp: '<code>data[0] = 99</code> mutates the list referenced by <code>my_list</code> in place to <code>[99, 10, 15]</code>. Rebinding local parameter <code>data = [1, 2, 3]</code> only changes the local reference; <code>print(my_list)</code> outputs <strong><code>[99, 10, 15]</code></strong>.'
  },
  {
    id: 'CS24-Q36',
    numberLabel: 'Q36',
    year: '2023 Intake · Nov 2024',
    unit: 'Functions & Scope',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code · Missing Positional Arg',
    code: `def calculate_area(length, width):
    return length * width

print(calculate_area(5))`,
    text: 'What will be the output of the following Python code?',
    opts: [
      '<code>25</code>',
      '<code>None</code>',
      '<code>TypeError</code>',
      '<code>InvalidArgumentError</code>',
      '<code>5</code>'
    ],
    ans: 2,
    hints: [
      'Count how many required parameters calculate_area defines (2: length and width) vs how many arguments are passed (1).',
      'Neither parameter has a default value.',
      'In Python, calling a function with missing required arguments raises TypeError.'
    ],
    exp: '<code>calculate_area</code> requires two positional arguments (<code>length</code> and <code>width</code>), but only one (<code>5</code>) is supplied. Python raises <strong><code>TypeError</code></strong> (<code>missing 1 required positional argument: \'width\'</code>).'
  },
  {
    id: 'CS24-Q37',
    numberLabel: 'Q37',
    year: '2023 Intake · Nov 2024',
    unit: 'Functions & Scope',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code · Keyword Arguments & f-string',
    code: `def greet(first_name, last_name):
    return f"Hello, {first_name} {last_name}!"

print(greet(last_name="Smith", first_name="John"))`,
    text: 'What will be the output of the following Python code?',
    opts: [
      '<code>"Hello, Smith John!"</code>',
      '<code>"Hello, John Smith!"</code>',
      '<code>"Hello, first_name last_name!"</code>',
      '<code>TypeError</code>',
      '<code>"Hello, None None!"</code>'
    ],
    ans: 1,
    hints: [
      'Keyword arguments bind values by parameter name, independent of argument order.',
      'Here first_name="John" and last_name="Smith".',
      'Substitute into the f-string f"Hello, {first_name} {last_name}!" → "Hello, John Smith!".'
    ],
    exp: 'Keyword arguments match parameters by name regardless of order, so <code>first_name = "John"</code> and <code>last_name = "Smith"</code>. The f-string evaluates to <strong><code>"Hello, John Smith!"</code></strong>.'
  },
  {
    id: 'CS24-Q38',
    numberLabel: 'Q38',
    year: '2023 Intake · Nov 2024',
    unit: 'Functions & Scope',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code · Local vs Global Variable',
    code: `x = 5

def multiply_by_two():
    x = 10
    return x * 2

print(multiply_by_two())
print(x)`,
    text: 'What will be the output of the following Python code?',
    opts: ['20 and 10', '10 and 5', '20 and 5', '10 and 10', 'None and 5'],
    ans: 2,
    hints: [
      'Inside multiply_by_two(), x = 10 creates a NEW local variable x (no global keyword is used).',
      'multiply_by_two() returns 10 * 2 = 20.',
      'The outer global variable x remains unchanged at 5.'
    ],
    exp: 'Assigning <code>x = 10</code> inside <code>multiply_by_two()</code> creates a local variable without modifying the global <code>x = 5</code>. The first <code>print</code> outputs <code>20</code> and the second outputs <code>5</code> → <strong>20 and 5</strong>.'
  },
  {
    id: 'CS24-Q39',
    numberLabel: 'Q39',
    year: '2023 Intake · Nov 2024',
    unit: 'Functions & Scope',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code · Immutable String Param',
    code: `def append_to_string(s):
    s += " world"
    return s

text = "hello"
result = append_to_string(text)
print(text)`,
    text: 'What will be the output of the following Python code?',
    opts: [
      '<code>"hello world"</code>',
      '<code>"hello"</code>',
      '<code>None</code>',
      '<code>" world"</code>',
      '<code>"None world"</code>'
    ],
    ans: 1,
    hints: [
      'Remember that Python strings are immutable objects.',
      'Inside append_to_string, s += " world" creates a new string "hello world" and binds it to local variable s (returned into result).',
      'The code prints text, NOT result—and text still refers to "hello".'
    ],
    exp: 'Strings are immutable in Python: <code>s += " world"</code> creates a new string bound to local parameter <code>s</code> (stored in <code>result</code>), leaving <code>text</code> unchanged as <strong><code>"hello"</code></strong>.'
  },
  {
    id: 'CS24-Q40',
    numberLabel: 'Q40',
    year: '2023 Intake · Nov 2024',
    unit: 'Functions & Scope',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code · global Keyword',
    code: `x = 10
def modify_variable():
    global x
    x = 20
    return x

print(modify_variable())
print(x)`,
    text: 'What will be the output of the following Python code?',
    opts: ['10 and 10', '20 and 10', '10 and 20', '20 and 20', 'None and 20'],
    ans: 3,
    hints: [
      'Notice the global x declaration inside modify_variable().',
      'Because of global x, x = 20 updates the global variable x from 10 to 20.',
      'Both modify_variable() and the subsequent print(x) evaluate to 20.'
    ],
    exp: 'Declaring <code>global x</code> instructs Python to modify the module-level variable <code>x</code> directly. Setting <code>x = 20</code> updates global <code>x</code> and returns <code>20</code>, so both prints output <strong>20 and 20</strong>.'
  },
  {
    id: 'CS24-Q41',
    numberLabel: 'Q41',
    year: '2023 Intake · Nov 2024',
    unit: 'Number Systems',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Text-Only 5-Opt · Two’s Complement',
    text: 'What is the two’s complement representation of $-5$ in 4-bit binary?',
    opts: ['1011', '1101', '1110', '1001', '1010'],
    ans: 0,
    hints: [
      'Write +5 in 4-bit binary first: 0101.',
      'Invert every bit (one’s complement): 0101 → 1010.',
      'Add 1 to get two’s complement: 1010 + 1 = 1011 (check: −8 + 2 + 1 = −5).'
    ],
    exp: 'Start with $+5 = \\texttt{0101}_2$. Invert all bits to get $\\texttt{1010}_2$, then add 1 to obtain <strong><code>1011</code></strong> (weighted sum: $-8 + 0 + 2 + 1 = -5$).'
  },
  {
    id: 'CS24-Q42',
    numberLabel: 'Q42',
    year: '2023 Intake · Nov 2024',
    unit: 'Number Systems',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Long Stem · 8-Bit Overflow',
    text: "You are designing a system that processes 8-bit sensor readings in two's complement representation. The sensor outputs temperatures between $-120^\\circ\\text{C}$ and $+120^\\circ\\text{C}$. The system adds two temperature readings to calculate the average temperature during a specific interval. During testing, when the readings are $90^\\circ\\text{C}$ and $60^\\circ\\text{C}$ the system produces an incorrect result of $-106^\\circ\\text{C}$. What is the most likely reason for this issue, and how should it be addressed?",
    opts: [
      "The inputs are not encoded correctly in two's complement. Correct the encoding method.",
      'The subtraction operation is being performed instead of addition. Correct the operation in the code.',
      'There is a hardware issue in the sensor causing data corruption. Replace the sensor.',
      "The incorrect result occurs because the sum exceeds the 8-bit two's complement range.",
      'None of the above.'
    ],
    ans: 3,
    hints: [
      'Find the signed range of an 8-bit two’s complement integer: −128 to +127.',
      'Add 90 + 60 = 150, which is larger than +127.',
      'In 8-bit two’s complement wrap-around, 150 − 256 = −106—a classic signed integer overflow!'
    ],
    exp: 'An 8-bit two’s complement integer can only represent values in $[-128, +127]$. Adding $90 + 60 = 150$ overflows the positive limit and wraps around modulo $256$: $150 - 256 = -106$. Thus the error occurs because <strong>the sum exceeds the 8-bit two’s complement range</strong> (addressable by widening the accumulator, e.g., to 16 bits).'
  },
  {
    id: 'CS24-Q43',
    numberLabel: 'Q43',
    year: '2023 Intake · Nov 2024',
    unit: 'Floating Point',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Text-Only 5-Opt · IEEE 754 Single',
    text: 'What is the binary representation of $0.75_{10}$ in IEEE single-precision format (assuming only the sign, exponent, and mantissa)?',
    opts: [
      'Sign: 0, Exponent: 01111111, Mantissa: 11000000000000000000000',
      'Sign: 0, Exponent: 01111111, Mantissa: 01000000000000000000000',
      'Sign: 1, Exponent: 01111110, Mantissa: 01000000000000000000000',
      'Sign: 0, Exponent: 01111110, Mantissa: 11000000000000000000000',
      'Sign: 0, Exponent: 01111110, Mantissa: 10000000000000000000000'
    ],
    ans: 4,
    hints: [
      'Convert 0.75 to binary: 0.75 = 1/2 + 1/4 = 0.11₂ = 1.1₂ × 2⁻¹.',
      'For single precision, bias = 127, so biased exponent = −1 + 127 = 126 = 01111110₂.',
      'The leading 1 before the binary point is implicit, leaving fractional mantissa bits 10000000000000000000000 (and sign = 0).'
    ],
    exp: 'Normalize $0.75_{10} = 0.11_2 = 1.1_2 \\times 2^{-1}$:<br>• <strong>Sign:</strong> <code>0</code> (positive)<br>• <strong>Exponent:</strong> $-1 + 127 = 126 = \\texttt{01111110}_2$<br>• <strong>Mantissa (fraction after implicit 1.):</strong> <code>10000000000000000000000</code>'
  },
  {
    id: 'CS24-Q44',
    numberLabel: 'Q44',
    year: '2023 Intake · Nov 2024',
    unit: 'Character Encoding',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Text-Only 5-Opt · Unicode vs ASCII',
    text: 'Which of the following is an advantage of using Unicode over ASCII?',
    opts: [
      'Unicode requires fewer bits per character.',
      'Unicode is more suitable for English characters.',
      'Unicode can represent characters from multiple languages and scripts.',
      'Most computer systems are not compatible with ASCII.',
      'ASCII is more complex than Unicode.'
    ],
    ans: 2,
    hints: [
      'Standard ASCII uses only 7 bits (128 code points), mainly covering basic English letters, digits, and punctuation.',
      'Unicode defines over a million code points covering scripts worldwide (Sinhala, Tamil, Arabic, Chinese, emoji, symbols, etc.).',
      'Match that capability to the choices.'
    ],
    exp: 'Standard ASCII is limited to 128 characters (primarily English), whereas <strong>Unicode can represent characters from multiple languages and scripts</strong> worldwide (as well as mathematical symbols and emoji).'
  },
  {
    id: 'CS24-Q45',
    numberLabel: 'Q45',
    year: '2023 Intake · Nov 2024',
    unit: 'Number Systems',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Text-Only 5-Opt · Fractional Hex to Dec',
    text: 'The hexadecimal number $\\text{A.2C}_{16}$ needs to be converted to its decimal equivalent. What is the result, rounded to 3 decimal places?',
    opts: ['10.156', '10.172', '10.250', '10.175', 'None of the above'],
    ans: 1,
    hints: [
      'Recall hex digit values: A = 10 and C = 12.',
      'Expand place values in powers of 16: 10 × 16⁰ + 2 × 16⁻¹ + 12 × 16⁻².',
      'Compute 10 + 2/16 + 12/256 = 10 + 0.125 + 0.046875 = 10.171875 ≈ 10.172.'
    ],
    exp: '$$\\text{A.2C}_{16} = 10 + \\frac{2}{16} + \\frac{12}{256} = 10 + 0.125 + 0.046875 = 10.171875 \\approx \\mathbf{10.172}$$'
  },
  {
    id: 'CS24-Q46',
    numberLabel: 'Q46',
    year: '2023 Intake · Nov 2024',
    unit: 'Floating Point',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code · Binary Float Precision',
    code: `x = 0.1 + 0.2
print(x == 0.3)`,
    text: 'What would be the output of the following python code and why?',
    opts: [
      'True, because 0.1 + 0.2 = 0.3',
      'False, because of floating-point precision errors.',
      'True, because Python handles floating-point precision perfectly.',
      'Error, because floating-point arithmetic is not supported for comparison.',
      'False, because the result of 0.1 + 0.2 is slightly less than 0.3'
    ],
    ans: 1,
    hints: [
      '0.1 and 0.2 are repeating fractions in base 2, so IEEE 754 binary floats store slight approximations.',
      'In IEEE 754 double precision, 0.1 + 0.2 evaluates to 0.30000000000000004 (slightly GREATER than 0.3, not less!).',
      'That rules out (e) and leaves (b).'
    ],
    exp: 'Neither <code>0.1</code> nor <code>0.2</code> has an exact finite binary floating-point representation. In IEEE 754 double precision, <code>0.1 + 0.2</code> evaluates to <code>0.30000000000000004</code> (slightly <em>greater</em> than <code>0.3</code>), so <code>x == 0.3</code> prints <strong>False, because of floating-point precision errors.</strong>'
  },
  {
    id: 'CS24-Q47',
    numberLabel: 'Q47',
    year: '2023 Intake · Nov 2024',
    unit: 'Recursion',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code · Recursive GCD Blank',
    code: `def GCD (a, b):
    if b == 0:
        return a
    else:
        return GCD (.... P .....)`,
    text: 'The following recursive function is used to compute the Greatest Common Divisor.\nThe parameters (arguments) passed to the function call at blank P should be:',
    opts: [
      '<code>a, a / b</code>',
      '<code>a, a % b</code>',
      '<code>b, a / b</code>',
      '<code>b, a % b</code>',
      'None of the above'
    ],
    ans: 3,
    hints: [
      'Recall Euclid’s algorithm: gcd(a, b) = gcd(b, a mod b) with base case gcd(a, 0) = a.',
      'In Python, the remainder (modulo) operator is %, not /.',
      'Pass b as the new first argument and a % b as the new second argument.'
    ],
    exp: 'By Euclid’s algorithm, $\\gcd(a, b) = \\gcd(b,\\, a \\bmod b)$ until $b = 0$. Therefore blank P must be <strong><code>b, a % b</code></strong>.'
  },
  {
    id: 'CS24-Q48',
    numberLabel: 'Q48',
    year: '2023 Intake · Nov 2024',
    unit: 'Recursion',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code · Recursive Factorial Blank',
    code: `def fact (n):
    if n == 0:
        return 1
    else:
        return (.... Q ....)`,
    text: 'The following recursive function is used to compute the Factorial.\nThe code at blank Q should be:',
    opts: [
      '<code>n + fact (n-1)</code>',
      '<code>2*n + fact (n-1)</code>',
      '<code>2*n * fact (n-1)</code>',
      '<code>n * fact (n-1)</code>',
      'None of the above'
    ],
    ans: 3,
    hints: [
      'Write the recursive definition of factorial: 0! = 1 and n! = n × (n − 1)! for n > 0.',
      'The base case n == 0 returns 1.',
      'The recursive step multiplies n by fact(n-1).'
    ],
    exp: 'Factorial is defined recursively by $0! = 1$ and $n! = n \\times (n - 1)!$. Hence blank Q should be <strong><code>n * fact (n-1)</code></strong>.'
  },
  {
    id: 'CS24-Q49',
    numberLabel: 'Q49',
    year: '2023 Intake · Nov 2024',
    unit: 'Recursion',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code · Recursive Geometric Sum',
    code: `def geoSum (n):
    if n == 0:
        return 1
    ans = ..... R .....
    return ans`,
    text: 'The following recursive function is used to compute the geometric summation (the sum of all the terms) of the geometric sequence $1,\\; 1/3,\\; 1/9,\\; 1/27,\\; \\dots,\\; 1/(3^n)$.\nThe code at blank R should be:',
    opts: [
      '<code>(1.0 / (3**n)) + geoSum(n - 1)</code>',
      '<code>(1.0 / (n**3)) + geoSum(n - 1)</code>',
      '<code>(1.0 / (n**3)) * geoSum(n - 1)</code>',
      '<code>(1.0 / (3**n)) * geoSum(n - 1)</code>',
      'None of the above'
    ],
    ans: 0,
    hints: [
      'Check the n-th term of the sequence: it is 1 / (3^n), NOT 1 / (n^3).',
      'Because this is a summation (sum of all terms), combine the current term with geoSum(n - 1) using +, not *.',
      'Check n = 1: (1.0 / 3**1) + geoSum(0) = 1/3 + 1.'
    ],
    exp: 'The $n$-th term is $\\frac{1}{3^n} = \\texttt{1.0 / (3**n)}$, and the summation adds it to the sum of the preceding terms <code>geoSum(n - 1)</code>: <strong><code>(1.0 / (3**n)) + geoSum(n - 1)</code></strong>.'
  },
  {
    id: 'CS24-Q50',
    numberLabel: 'Q50',
    year: '2023 Intake · Nov 2024',
    unit: 'Recursion',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code · Recursive Factors Blank',
    code: `def factors(n, i):
    if i <= n:
        if n % i == 0:
            print(i, end = " ")
        factors(..... S .....)

# When executed as factors(36,1), the displayed output is:
# 1 2 3 4 6 9 12 18 36`,
    text: 'The following recursive function is used to compute the factors of a number starting from a given value.\nWhen executed as <code>factors(36,1)</code>, the displayed output is: <code>1 2 3 4 6 9 12 18 36</code>\nThe code at blank S (arguments passed to the function call) should be:',
    opts: [
      '<code>n, i + 1</code>',
      '<code>n - 1, i + 1</code>',
      '<code>n, i * 2</code>',
      '<code>n-1, i * 2</code>',
      'None of the above'
    ],
    ans: 0,
    hints: [
      'The number n whose factors we are testing (36) must stay constant across every recursive call.',
      'Candidate divisor i starts at 1 and must check every integer 1, 2, 3, …, n (not just powers of 2 like i * 2, which would miss 3, 6, 9, 12, 18, 36).',
      'Therefore pass n unchanged and increment i by 1: n, i + 1.'
    ],
    exp: 'To test every candidate divisor $i = 1, 2, \\dots, n$ of the fixed number $n$, <code>n</code> must remain unchanged and <code>i</code> must increment by 1 on each recursive call: <strong><code>n, i + 1</code></strong>.'
  },
  {
    id: 'CS24-Q51',
    numberLabel: 'Q51',
    year: '2023 Intake · Nov 2024',
    unit: 'Stack ADT',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Shared Code · Stack Init (1/5)',
    sharedGroupId: 'cs23_stack_adt',
    sharedTitle: 'Questions 51–55 · Stack Abstract Data Type',
    sharedContext: STACK_SHARED_CONTEXT,
    sharedCode: STACK_SHARED_CODE,
    text: 'The code at blank T, to get the buffer initialized in the list data structure, should be:',
    opts: [
      '<code>for i in range(maxsize):<br>&nbsp;&nbsp;&nbsp;&nbsp;self.buffer[i] = 0</code>',
      '<code>for i in range(maxsize):<br>&nbsp;&nbsp;&nbsp;&nbsp;self.buffer[i] = None</code>',
      '<code>self.buffer = [None]</code>',
      '<code>self.buffer = []</code>',
      'None of the above'
    ],
    ans: 3,
    hints: [
      'Look at push() and pop(): they use self.buffer.append(item) and self.buffer.pop().',
      'Options (a) and (b) raise AttributeError because self.buffer has not been created yet, and (c) starts with an unwanted None element.',
      'An initially empty Python list self.buffer = [] matches append() and pop() cleanly.'
    ],
    exp: 'Because <code>push()</code> appends to <code>self.buffer</code> and <code>pop()</code> pops from the end of <code>self.buffer</code>, the buffer must start as an empty list: <strong><code>self.buffer = []</code></strong>. (Options (a) and (b) fail because <code>self.buffer</code> does not exist yet, and (c) pre-populates the stack with <code>None</code>.)'
  },
  {
    id: 'CS24-Q52',
    numberLabel: 'Q52',
    year: '2023 Intake · Nov 2024',
    unit: 'Stack ADT',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Shared Code · Stack Push Cond (2/5)',
    sharedGroupId: 'cs23_stack_adt',
    sharedTitle: 'Questions 51–55 · Stack Abstract Data Type',
    sharedContext: STACK_SHARED_CONTEXT,
    sharedCode: STACK_SHARED_CODE,
    text: 'The code at blank U, the conditional expression for the push operation, should be:',
    opts: [
      '<code>self.ptr &gt; 0</code>',
      '<code>self.ptr == 0</code>',
      '<code>self.ptr &lt; self.size</code>',
      '<code>self.ptr == self.size</code>',
      'None of the above'
    ],
    ans: 2,
    hints: [
      'Check isEmpty() and isFull(): self.ptr tracks the current number of items, starting at 0 up to self.size.',
      'A push should succeed only when the stack is NOT full (otherwise print "no more space available").',
      'Not full means self.ptr < self.size.'
    ],
    exp: '<code>self.ptr</code> counts the items currently on the stack (from <code>0</code> up to <code>self.size</code>). Pushing is allowed only while space remains, i.e., <strong><code>self.ptr &lt; self.size</code></strong>.'
  },
  {
    id: 'CS24-Q53',
    numberLabel: 'Q53',
    year: '2023 Intake · Nov 2024',
    unit: 'Stack ADT',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Shared Code · Stack Push Ptr (3/5)',
    sharedGroupId: 'cs23_stack_adt',
    sharedTitle: 'Questions 51–55 · Stack Abstract Data Type',
    sharedContext: STACK_SHARED_CONTEXT,
    sharedCode: STACK_SHARED_CODE,
    text: 'The code at blank V, for the pointer variable update after each push, should be:',
    opts: [
      '<code>self.ptr -= 1</code>',
      '<code>self.ptr += 1</code>',
      '<code>self.maxsize -= 1</code>',
      '<code>self.maxsize += 1</code>',
      'None of the above'
    ],
    ans: 1,
    hints: [
      'After appending one item to the stack, the item count / stack pointer self.ptr increases by 1.',
      'self.maxsize is not even an attribute of Stack (the capacity attribute is self.size, and capacity never changes).',
      'Therefore blank V is self.ptr += 1.'
    ],
    exp: 'After pushing a new item onto the stack, the stack pointer/count must be incremented by 1: <strong><code>self.ptr += 1</code></strong>.'
  },
  {
    id: 'CS24-Q54',
    numberLabel: 'Q54',
    year: '2023 Intake · Nov 2024',
    unit: 'Stack ADT',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Shared Code · Stack Pop Cond (4/5)',
    sharedGroupId: 'cs23_stack_adt',
    sharedTitle: 'Questions 51–55 · Stack Abstract Data Type',
    sharedContext: STACK_SHARED_CONTEXT,
    sharedCode: STACK_SHARED_CODE,
    text: 'The code at blank W, the conditional expression for the pop operation, should be:',
    opts: [
      '<code>self.ptr &gt; 0</code>',
      '<code>self.ptr == 0</code>',
      '<code>self.ptr &lt; self.size</code>',
      '<code>self.ptr == self.size</code>',
      'None of the above'
    ],
    ans: 0,
    hints: [
      'Check the else branch of pop(): it prints "no more items available".',
      'So the if condition must check that the stack is NOT empty.',
      'Since isEmpty() is self.ptr == 0, non-empty is self.ptr > 0.'
    ],
    exp: 'An item can be popped only when the stack is non-empty, which corresponds to <strong><code>self.ptr &gt; 0</code></strong>.'
  },
  {
    id: 'CS24-Q55',
    numberLabel: 'Q55',
    year: '2023 Intake · Nov 2024',
    unit: 'Stack ADT',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Shared Code · Stack Pop Ptr (5/5)',
    sharedGroupId: 'cs23_stack_adt',
    sharedTitle: 'Questions 51–55 · Stack Abstract Data Type',
    sharedContext: STACK_SHARED_CONTEXT,
    sharedCode: STACK_SHARED_CODE,
    text: 'The code at blank X, for the pointer variable update after each pop, should be:',
    opts: [
      '<code>self.ptr -= 1</code>',
      '<code>self.ptr += 1</code>',
      '<code>self.maxsize -= 1</code>',
      '<code>self.maxsize += 1</code>',
      'None of the above'
    ],
    ans: 0,
    hints: [
      'Removing an item from the stack reduces the number of stored items by 1.',
      'Notice X executes right before return self.buffer.pop().',
      'Decrement the pointer variable with self.ptr -= 1.'
    ],
    exp: 'Removing an item reduces the stack count by 1, so blank X must decrement the pointer before returning the popped element: <strong><code>self.ptr -= 1</code></strong>.'
  },
  {
    id: 'CS24-Q56',
    numberLabel: 'Q56',
    year: '2023 Intake · Nov 2024',
    unit: 'Matrices',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Shared Code · Transpose Loop Bound (1/2)',
    sharedGroupId: 'cs23_matrix_transpose',
    sharedTitle: 'Questions 56–57 · Matrix Transpose',
    sharedContext: TRANSPOSE_SHARED_CONTEXT,
    sharedCode: TRANSPOSE_SHARED_CODE,
    text: 'The code at blank P, for the range delimiter of the for-loop, should be:',
    opts: [
      '<code>len(X)</code>',
      '<code>len(X[0])</code>',
      '<code>len(Y[0])</code>',
      '<code>len(X)+len(Y)</code>',
      'None of the above'
    ],
    ans: 1,
    hints: [
      'A is a 4 × 3 matrix: len(X) = 4 (number of rows), while each row X[0] has 3 columns.',
      'The outer loop iterates row over 0..len(X)-1 (the 4 rows of X).',
      'The inner loop must iterate col over the number of columns in X, which is len(X[0]) = 3.'
    ],
    exp: 'For input matrix <code>X</code> of dimensions $4 \\times 3$, <code>len(X)</code> is the number of rows (4) and <strong><code>len(X[0])</code></strong> is the number of columns (3), which bounds the inner <code>col</code> loop.'
  },
  {
    id: 'CS24-Q57',
    numberLabel: 'Q57',
    year: '2023 Intake · Nov 2024',
    unit: 'Matrices',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Shared Code · Transpose Assignment (2/2)',
    sharedGroupId: 'cs23_matrix_transpose',
    sharedTitle: 'Questions 56–57 · Matrix Transpose',
    sharedContext: TRANSPOSE_SHARED_CONTEXT,
    sharedCode: TRANSPOSE_SHARED_CODE,
    text: 'The code at blank Q, for the assignment operation, should be:',
    opts: [
      '<code>X[col][row] = Y[row][col]</code>',
      '<code>Y[col][row] = X[row][col]</code>',
      '<code>X[row][col] = Y[col][row]</code>',
      '<code>Y[row][col] = X[col][row]</code>',
      'None of the above'
    ],
    ans: 1,
    hints: [
      'X is the input matrix and Y is the output matrix, so Y must be on the left-hand side of =.',
      'row ranges over X’s rows (0..3) and col ranges over X’s columns (0..2), so we read X[row][col].',
      'In the transpose, row and column indices swap, so we write into Y[col][row].'
    ],
    exp: 'Transposing writes entry $(r, c)$ of input matrix <code>X</code> into entry $(c, r)$ of output matrix <code>Y</code>: <strong><code>Y[col][row] = X[row][col]</code></strong>.'
  },
  {
    id: 'CS24-Q58',
    numberLabel: 'Q58',
    year: '2023 Intake · Nov 2024',
    unit: 'Searching',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Shared Code · Binary Search Left (1/2)',
    sharedGroupId: 'cs23_binary_search',
    sharedTitle: 'Questions 58–59 · Binary Search',
    sharedContext: BSEARCH_SHARED_CONTEXT,
    sharedCode: BSEARCH_SHARED_CODE,
    text: 'The code at blank R, for the arguments passed to the first function call, should be:',
    opts: [
      '<code>buffer[:mid-1],item</code>',
      '<code>buffer[mid+1:],item</code>',
      '<code>buffer[mid+2:],item</code>',
      '<code>buffer[:mid],item</code>',
      'None of the above'
    ],
    ans: 3,
    hints: [
      'Check the displayed output: A has 13 elements, so mid = 13 // 2 = 6 (A[6] = 13).',
      'Since 5 < 13, the second printed buffer is [1, 2, 3, 5, 7, 11], which consists of indices 0..5.',
      'Remember Python slice upper bounds are exclusive, so indices 0..mid-1 are given by buffer[:mid].'
    ],
    exp: 'When <code>item &lt; buffer[mid]</code>, we search the left half strictly before index <code>mid</code> (indices $0$ through $\\text{mid} - 1$). Because Python slices exclude the stop index, this is <strong><code>buffer[:mid],item</code></strong> (producing <code>[1, 2, 3, 5, 7, 11]</code> on the second call).'
  },
  {
    id: 'CS24-Q59',
    numberLabel: 'Q59',
    year: '2023 Intake · Nov 2024',
    unit: 'Searching',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Shared Code · Binary Search Right (2/2)',
    sharedGroupId: 'cs23_binary_search',
    sharedTitle: 'Questions 58–59 · Binary Search',
    sharedContext: BSEARCH_SHARED_CONTEXT,
    sharedCode: BSEARCH_SHARED_CODE,
    text: 'The code at blank S, for the arguments passed to the second function call, should be:',
    opts: [
      '<code>buffer[:mid-1],item</code>',
      '<code>buffer[mid+1:],item</code>',
      '<code>buffer[:mid],item</code>',
      '<code>buffer[mid+2:],item</code>',
      'None of the above'
    ],
    ans: 1,
    hints: [
      'Blank S runs in the else branch when item > buffer[mid] (since == and < were already handled).',
      'We already know buffer[mid] != item, so we exclude index mid and search everything to its right.',
      'Indices mid+1 through the end are sliced as buffer[mid+1:].'
    ],
    exp: 'When <code>item &gt; buffer[mid]</code>, we discard <code>buffer[mid]</code> and everything to its left, searching indices $\\text{mid} + 1$ to the end: <strong><code>buffer[mid+1:],item</code></strong>.'
  },
  {
    id: 'CS24-Q60',
    numberLabel: 'Q60',
    year: '2023 Intake · Nov 2024',
    unit: 'Sorting',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Shared Code · Heapify Left Child (1/2)',
    sharedGroupId: 'cs23_heap_sort',
    sharedTitle: 'Questions 60–61 · Heap Sort',
    sharedContext: HEAPSORT_SHARED_CONTEXT,
    sharedCode: HEAPSORT_SHARED_CODE,
    text: 'The code at blank T, for the test for the left child being greater than the root, should be:',
    opts: [
      '<code>(buffer[largest] &lt; buffer[left]) and (left &lt; n)</code>',
      '<code>(buffer[largest] &lt; buffer[left]) and (left &gt; n)</code>',
      '<code>(left &lt; n) and (buffer[largest] &lt; buffer[left])</code>',
      '<code>(left &gt; n) and (buffer[largest] &lt; buffer[left])</code>',
      'None of the above'
    ],
    ans: 2,
    hints: [
      'First check the valid index bound: left must be strictly less than heap size n (left < n).',
      'Think about Python short-circuit evaluation of "and": what happens if buffer[left] is evaluated BEFORE checking left < n?',
      'Putting (left < n) FIRST prevents an IndexError whenever node i has no left child inside the heap.'
    ],
    exp: 'The bounds check <code>(left &lt; n)</code> <strong>must come first</strong> so Python’s short-circuit <code>and</code> avoids indexing <code>buffer[left]</code> out of bounds (which would raise <code>IndexError</code> in option (a)). Thus blank T is <strong><code>(left &lt; n) and (buffer[largest] &lt; buffer[left])</code></strong>.'
  },
  {
    id: 'CS24-Q61',
    numberLabel: 'Q61',
    year: '2023 Intake · Nov 2024',
    unit: 'Sorting',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Shared Code · Heapify Right Child (2/2)',
    sharedGroupId: 'cs23_heap_sort',
    sharedTitle: 'Questions 60–61 · Heap Sort',
    sharedContext: HEAPSORT_SHARED_CONTEXT,
    sharedCode: HEAPSORT_SHARED_CODE,
    text: 'The code at blank U, for the test for the right child being greater than the root, should be:',
    opts: [
      '<code>(buffer[largest] &lt; buffer[right]) and (right &lt; n)</code>',
      '<code>(buffer[largest] &lt; buffer[right]) and (right &gt; n)</code>',
      '<code>(right &gt; n) and (buffer[largest] &lt; buffer[right])</code>',
      '<code>(right &lt; n) and (buffer[largest] &lt; buffer[right])</code>',
      'None of the above'
    ],
    ans: 3,
    hints: [
      'Just like blank T, we must check that right is a valid index inside the heap (right < n) before accessing buffer[right].',
      'Check the option order carefully—(c) and (d) are swapped compared to Q60!',
      'Option (d) places (right < n) first and compares buffer[largest] < buffer[right].'
    ],
    exp: 'For the same short-circuit bounds safety as blank T, <code>(right &lt; n)</code> must precede indexing <code>buffer[right]</code>. Matching option (d): <strong><code>(right &lt; n) and (buffer[largest] &lt; buffer[right])</code></strong>.'
  },
  {
    id: 'CS24-Q62',
    numberLabel: 'Q62',
    year: '2023 Intake · Nov 2024',
    unit: 'Linked Lists',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Shared Code · Empty List Insert (1/4)',
    sharedGroupId: 'cs23_linked_list',
    sharedTitle: 'Questions 62–65 · Doubly Linked List ADT',
    sharedContext: LINKEDLIST_SHARED_CONTEXT,
    sharedCode: LINKEDLIST_SHARED_CODE,
    text: 'The code at blank W, for inserting a new node to an empty linked list, should be:',
    opts: [
      '<code>(self.head,self.tail) = (NewNode,None)</code>',
      '<code>(self.head,self.tail) = (None,newNode)</code>',
      '<code>(self.head,self.tail) = (newNode,newNode)</code>',
      '<code>(self.head,self.tail) = (None,None)</code>',
      'None of the above'
    ],
    ans: 2,
    hints: [
      'When inserting the very first node into an empty doubly linked list, that single node is BOTH the first node (head) and the last node (tail).',
      'Check the exact variable name created on the line above: newNode (lowercase n).',
      'Therefore (self.head, self.tail) = (newNode, newNode).'
    ],
    exp: 'In a single-element list, both <code>self.head</code> and <code>self.tail</code> must point to <code>newNode</code>: <strong><code>(self.head,self.tail) = (newNode,newNode)</code></strong>.'
  },
  {
    id: 'CS24-Q63',
    numberLabel: 'Q63',
    year: '2023 Intake · Nov 2024',
    unit: 'Linked Lists',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Shared Code · Append Node Link (2/4)',
    sharedGroupId: 'cs23_linked_list',
    sharedTitle: 'Questions 62–65 · Doubly Linked List ADT',
    sharedContext: LINKEDLIST_SHARED_CONTEXT,
    sharedCode: LINKEDLIST_SHARED_CODE,
    text: 'The code at blank X, for inserting a new node to a non-empty linked list, should be:',
    opts: [
      '<code>newNode.next = self.tail.next</code>',
      '<code>newNode.next = self.tail.prev</code>',
      '<code>self.tail.next = newNode</code>',
      '<code>self.tail.prev = newNode</code>',
      'None of the above'
    ],
    ans: 2,
    hints: [
      'Look at the two lines around blank X: newNode.prev = self.tail links backward from newNode to the current tail, and self.tail = newNode advances tail.',
      'What forward link is still missing before self.tail is updated?',
      'The current tail’s next pointer must point forward to newNode: self.tail.next = newNode.'
    ],
    exp: 'To append <code>newNode</code> after the current tail in a doubly linked list, we set <code>newNode.prev = self.tail</code>, link forward with <strong><code>self.tail.next = newNode</code></strong>, and then update <code>self.tail = newNode</code>.'
  },
  {
    id: 'CS24-Q64',
    numberLabel: 'Q64',
    year: '2023 Intake · Nov 2024',
    unit: 'Linked Lists',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Shared Code · Forward Traversal (3/4)',
    sharedGroupId: 'cs23_linked_list',
    sharedTitle: 'Questions 62–65 · Doubly Linked List ADT',
    sharedContext: LINKEDLIST_SHARED_CONTEXT,
    sharedCode: LINKEDLIST_SHARED_CODE,
    text: 'The code at blank Y, for searching the list by moving from node to node, should be:',
    opts: [
      '<code>currNode = prev</code>',
      '<code>currNode = next</code>',
      '<code>currNode = currNode.prev</code>',
      '<code>currNode = currNode.next</code>',
      'none of the above'
    ],
    ans: 3,
    hints: [
      'Check where update() starts: currNode = self.head.',
      'To walk forward from head toward tail, follow each node’s .next attribute.',
      'Bare next is a Python built-in function, not the attribute; you must write currNode = currNode.next.'
    ],
    exp: '<code>update()</code> starts at <code>self.head</code> and traverses forward toward the tail by advancing <strong><code>currNode = currNode.next</code></strong>.'
  },
  {
    id: 'CS24-Q65',
    numberLabel: 'Q65',
    year: '2023 Intake · Nov 2024',
    unit: 'Linked Lists',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Shared Code · Reverse Traversal (4/4)',
    sharedGroupId: 'cs23_linked_list',
    sharedTitle: 'Questions 62–65 · Doubly Linked List ADT',
    sharedContext: LINKEDLIST_SHARED_CONTEXT,
    sharedCode: LINKEDLIST_SHARED_CODE,
    text: 'The code at blank Z, for traversing the list by moving from node to node, should be:',
    opts: [
      '<code>currNode = prev</code>',
      '<code>currNode = next</code>',
      '<code>currNode = currNode.prev</code>',
      '<code>currNode = currNode.next</code>',
      'none of the above'
    ],
    ans: 2,
    hints: [
      'Check where reverseprint() starts: currNode = self.tail.',
      'To print in reverse order (2024, November, 28), we must move backward from tail toward head.',
      'Follow each node’s backward link: currNode = currNode.prev.'
    ],
    exp: '<code>reverseprint()</code> begins at <code>self.tail</code> and walks backward toward <code>self.head</code> using <strong><code>currNode = currNode.prev</code></strong>.'
  },
  {
    id: 'CS24-Q66',
    numberLabel: 'Q66',
    year: '2023 Intake · Nov 2024',
    unit: 'String Algorithms',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code · Palindrome Negative Index',
    code: `def palindrome(str):
    i = -1
    for c in str:
        if ..... P .....:
            return False
        i = i-1
    return True

# When executed as:
s = "racecar"
print(palindrome(s))

# The displayed output is: True`,
    text: 'The following function is used to check if a given string is a palindrome. (A palindrome is a word or phrase that reads the same backwards as forwards; e.g., racecar).\nThe code at blank P, for testing if the given string is a palindrome, should be:',
    opts: [
      '<code>c != str[i:]</code>',
      '<code>c != str[:i]</code>',
      '<code>c != str[i]</code>',
      '<code>c != str[i:i+1]</code>',
      'None of the above'
    ],
    ans: 2,
    hints: [
      'As c iterates left-to-right (indices 0, 1, 2, …), i steps right-to-left using negative indices (-1, -2, -3, …).',
      'Watch out for option (d): when i = -1, str[-1:0] is the empty string "" rather than the last character!',
      'Direct single-character indexing str[i] compares c against the mirrored character from the end.'
    ],
    exp: '<code>c</code> scans forward while <code>i = -1, -2, ...</code> indexes from the end of <code>str</code>. Comparing single characters requires <strong><code>c != str[i]</code></strong>. (Note that <code>str[i:i+1]</code> fails immediately at <code>i = -1</code> because <code>str[-1:0]</code> evaluates to <code>""</code>.)'
  },
  {
    id: 'CS24-Q67',
    numberLabel: 'Q67',
    year: '2023 Intake · Nov 2024',
    unit: 'String Algorithms',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Code · Substring Match Counter',
    code: `def substring(fullstr,substr):
    j = 0
    for i in range(len(fullstr)):
        if fullstr[i] == substr[j]:
            j +=1
            if ..... Q .....:
                return True
        else:
            j = 0
    return False

# When executed as:
print(substring("programmingfundamentals","fun"))
print(substring("programmingfundamentals","funds"))

# The displayed output is:
# True
# False`,
    text: 'The following function is used to check if a given string contains the target substring.\nThe code at blank Q, for testing if the substring search has been successful, should be:',
    opts: [
      '<code>i == len(substr)</code>',
      '<code>j == len(substr)</code>',
      '<code>i == len(fullstr)</code>',
      '<code>j == len(fullstr)</code>',
      'None of the above'
    ],
    ans: 1,
    hints: [
      'Track what each index represents: i is the position in fullstr, while j counts how many consecutive characters of substr have matched.',
      'After matching the last character of substr (index len(substr) - 1), j += 1 increments j to len(substr).',
      'Therefore the match succeeds as soon as j == len(substr).'
    ],
    exp: '<code>j</code> tracks how many consecutive characters of <code>substr</code> have been matched so far. Once all characters match and <code>j += 1</code> runs, <strong><code>j == len(substr)</code></strong> becomes <code>True</code> and the function returns <code>True</code>.'
  },
  {
    id: 'CS24-Q68',
    numberLabel: 'Q68',
    year: '2023 Intake · Nov 2024',
    unit: 'Path Validation',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Shared Code · Path Start Check (1/3)',
    sharedGroupId: 'cs23_path_check',
    sharedTitle: 'Questions 68–70 · Path Validation (pathCheck)',
    sharedContext: PATHCHECK_SHARED_CONTEXT,
    sharedCode: PATHCHECK_SHARED_CODE,
    text: 'The code at blank R, for the conditional test to verify the starting position of the available path and indicated starting point of the target path are the same, should be:',
    opts: [
      '<code>(startp,endp,None) != path[0]</code>',
      '<code>(startp,endp) != (path[0][0],path[0][1])</code>',
      '<code>startp != path[0][0]</code>',
      '<code>startp != path[1][1]</code>',
      'None of the above'
    ],
    ans: 2,
    hints: [
      'Each tuple in path has the form (p1, p2, c) = (segment start, segment end, length).',
      'The starting position of the entire available path is the first element of the first tuple: path[0][0] (here "A").',
      'Because the if block returns False on mismatch, test startp != path[0][0].'
    ],
    exp: 'The first segment of <code>path</code> is <code>path[0] = (\'A\', \'B\', 2)</code>, whose starting position is <code>path[0][0]</code>. Returning <code>False</code> when it does not match <code>startp</code> requires <strong><code>startp != path[0][0]</code></strong>.'
  },
  {
    id: 'CS24-Q69',
    numberLabel: 'Q69',
    year: '2023 Intake · Nov 2024',
    unit: 'Path Validation',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Shared Code · Path Goal Reached (2/3)',
    sharedGroupId: 'cs23_path_check',
    sharedTitle: 'Questions 68–70 · Path Validation (pathCheck)',
    sharedContext: PATHCHECK_SHARED_CONTEXT,
    sharedCode: PATHCHECK_SHARED_CODE,
    text: 'The code at blank S, if the conditional statement is true, should be:',
    opts: [
      '<code>return True</code>',
      '<code>return False</code>',
      '<code>prevp = p1</code>',
      '<code>prevp = p2</code>',
      'None of the above'
    ],
    ans: 0,
    hints: [
      'Look at the displayed output: A B,B C,C H,H D,D E,E G,True.',
      'When the loop reaches the final tuple ("G", "F", 5), p2 == endp ("F" == "F") is True, and the function immediately returns True without printing "G F,".',
      'Therefore blank S must be return True.'
    ],
    exp: 'When the segment’s endpoint matches the target destination (<code>p2 == endp</code>, here <code>\'F\'</code>), the function terminates and returns <strong><code>return True</code></strong>, matching the printed output <code>A B,B C,C H,H D,D E,E G,True</code>.'
  },
  {
    id: 'CS24-Q70',
    numberLabel: 'Q70',
    year: '2023 Intake · Nov 2024',
    unit: 'Path Validation',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Shared Code · Path Discontinuity (3/3)',
    sharedGroupId: 'cs23_path_check',
    sharedTitle: 'Questions 68–70 · Path Validation (pathCheck)',
    sharedContext: PATHCHECK_SHARED_CONTEXT,
    sharedCode: PATHCHECK_SHARED_CODE,
    text: 'The code at blank T, for the else clause, should be:',
    opts: [
      '<code>return True</code>',
      '<code>return False</code>',
      '<code>prevp = p1</code>',
      '<code>prevp = p2</code>',
      'None of the above'
    ],
    ans: 1,
    hints: [
      'The else clause runs only when p2 != endp AND prevp != p1.',
      'If prevp != p1, the next segment does NOT connect to where the previous segment ended—the path is broken!',
      'A disconnected/invalid path should immediately return False.'
    ],
    exp: 'If neither <code>p2 == endp</code> nor <code>prevp == p1</code> holds, the path is disconnected (invalid), so the <code>else</code> branch must immediately execute <strong><code>return False</code></strong>.'
  },
  {
    id: 'CS24-Q71',
    numberLabel: 'Q71',
    year: '2023 Intake · Nov 2024',
    unit: 'CPU Architecture',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Text-Only 5-Opt · Single CPU Instructions',
    text: 'Which of the following is not a typical task that a CPU would perform using a single instruction?',
    opts: [
      'Add an 8-bit integer in memory to the accumulator and store its value in the accumulator.',
      'Add an 8-bit integer in memory to another 8-bit integer in one register and store the result in another general-purpose register.',
      'Add the value stored in the accumulator to itself and store the result in the accumulator.',
      'Transfer a value in the register to a memory location.',
      'Transfer a value in one register to another register.'
    ],
    ans: 1,
    hints: [
      'Options (a), (c), (d), and (e) are standard 1-operand or 2-operand machine instructions (ADD mem, ADD A, STORE, MOV).',
      'Look closely at option (b): it combines a memory read, a source register, AND a separate third destination register in a single instruction.',
      'Typical RISC load/store CPUs and classic 2-operand CPUs break (b) into multiple instructions (e.g., load from memory, then add).'
    ],
    exp: 'Standard single instructions handle accumulator-memory addition (a), doubling the accumulator (c), register-to-memory store (d), and register-to-register move (e). Adding a memory operand to one register and storing the result in a <strong>different</strong> third general-purpose register (b) is a 3-operand memory-register-register operation not performed as a single instruction on typical CPUs.'
  },
  {
    id: 'CS24-Q72',
    numberLabel: 'Q72',
    year: '2023 Intake · Nov 2024',
    unit: 'CPU Architecture',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Text-Only 5-Opt · RISC High-Performance CPUs',
    text: 'Which of the following is a feature seen in high-performance CPU’s?',
    opts: [
      'Large instruction set with a separate instruction to support almost every type of mathematical or data transfer task.',
      'A small instruction set that is optimized to support the most frequently used tasks.',
      'A very small memory address space.',
      'Ability to work under different clock speeds.',
      'Ability to work with lower supply voltages.'
    ],
    ans: 1,
    hints: [
      'Compare options (a) and (b): they represent the classic CISC vs RISC design contrast.',
      'High-performance CPUs prioritize fast decoding, pipelining, and high throughput on common operations.',
      'A small, streamlined instruction set optimized for the most frequently used tasks (RISC principle) enables deep pipelining and higher performance.'
    ],
    exp: 'Modern high-performance CPU design follows the <strong>RISC principle</strong>: <strong>a small instruction set that is optimized to support the most frequently used tasks</strong>, enabling simpler decoding, faster clock rates, and efficient pipelining (even modern CISC x86 processors translate instructions internally into RISC-like micro-ops).'
  },
  {
    id: 'CS24-Q73',
    numberLabel: 'Q73',
    year: '2023 Intake · Nov 2024',
    unit: 'CPU Architecture',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Text-Only 5-Opt · OPCODE Function',
    text: 'Which of the following is a function of the OPCODE part of a CPU instruction?',
    opts: [
      'Specify the action to be performed with the CPU instruction.',
      'Specify the location of the next instruction to be executed by the CPU.',
      'Specify from where the data for the instructions are to be fetched.',
      'All of the above.',
      'None of the above'
    ],
    ans: 0,
    hints: [
      'OPCODE stands for "Operation Code".',
      'The location of the next instruction is held by the Program Counter (PC), and data locations are given by the operand/address fields.',
      'The OPCODE tells the Control Unit which operation (e.g., ADD, LOAD, JUMP) to execute.'
    ],
    exp: 'The <strong>OPCODE</strong> (Operation Code) field of a machine instruction <strong>specifies the action/operation to be performed</strong> (e.g., ADD, SUB, LOAD, STORE). Data locations are given by operand/address fields, and the next instruction address is tracked by the Program Counter.'
  },
  {
    id: 'CS24-Q74',
    numberLabel: 'Q74',
    year: '2023 Intake · Nov 2024',
    unit: 'CPU Architecture',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Text-Only 5-Opt · Basic Computer Architecture',
    text: 'Which of the following components is not an essential part in the basic computer architecture?',
    opts: [
      'The Central Processing Unit',
      'The system bus',
      'General purpose registers',
      'Input devices',
      'Output Devices'
    ],
    ans: 2,
    hints: [
      'Notice the core blocks of basic Von Neumann computer architecture: CPU, Memory, Input/Output devices, and the System Bus connecting them.',
      'Options (d) Input devices and (e) Output Devices are symmetric essential I/O blocks.',
      'Think of accumulator-based or stack-based basic CPUs: they can operate without general-purpose registers.'
    ],
    exp: 'The essential subsystems of basic computer architecture are the <strong>CPU</strong>, <strong>memory</strong>, <strong>input/output devices</strong>, and the <strong>system bus</strong>. <strong>General purpose registers</strong> are not strictly essential—basic accumulator-based (e.g., classic Von Neumann/IAS) and stack-based architectures operate without them.'
  },
  {
    id: 'CS24-Q75',
    numberLabel: 'Q75',
    year: '2023 Intake · Nov 2024',
    unit: 'CPU Architecture',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Text-Only 5-Opt · Instruction Cycle',
    text: 'Which of the following is NOT part of the instruction cycle?',
    opts: [
      'Fetch cycle',
      'Decode Cycle',
      'Execute Cycle',
      'Program Counter Increment Cycle',
      'Operand Fetch cycle'
    ],
    ans: 3,
    hints: [
      'Recall the standard stages of an instruction cycle: Fetch, Decode, (Operand Fetch / Effective Address), Execute, and Store/Write-back.',
      'When does the Program Counter get incremented?',
      'Incrementing the Program Counter occurs internally during the Fetch cycle—it is not a separate cycle of its own.'
    ],
    exp: 'The instruction cycle consists of <strong>Fetch</strong>, <strong>Decode</strong>, <strong>Operand Fetch</strong>, and <strong>Execute</strong> (and write-back). Updating the PC happens as a micro-operation inside the Fetch cycle, so there is no separate <strong>Program Counter Increment Cycle</strong>.'
  },
  {
    id: 'CS24-Q76',
    numberLabel: 'Q76',
    year: '2023 Intake · Nov 2024',
    unit: 'System Bus',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Text-Only 5-Opt · Bus Master Role',
    text: 'Which of the following is a function of the bus-master in a system bus?',
    opts: [
      'To tell other devices when they can read or write to the system bus',
      'Drive the data lines in the system bus',
      'Drive the control lines in the system bus',
      'Act as a buffer when transferring data between devices in the system bus',
      'To tell other devices when they can get control over the system-bus'
    ],
    ans: 2,
    hints: [
      'Distinguish the bus master from the bus arbiter (which decides which device gets control of the bus) and bus slaves.',
      'During a read operation, the slave (e.g., RAM) drives the data lines—not the bus master.',
      'To initiate and direct bus transactions (reads/writes), the active bus master drives the address and control lines.'
    ],
    exp: 'A <strong>bus master</strong> (typically the CPU or an active DMA controller) initiates bus transactions by placing the target address on the address bus and <strong>driving the control lines in the system bus</strong> (such as Read/Write and memory/I/O strobes). Granting bus ownership to other devices (e) is the job of the <em>bus arbiter</em>, while slaves drive the data lines during read cycles.'
  },
  {
    id: 'CS24-Q77',
    numberLabel: 'Q77',
    year: '2023 Intake · Nov 2024',
    unit: 'CPU Architecture',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Text-Only 5-Opt · CPU Manufacturers',
    text: 'Which of the following is NOT a CPU manufacturer?',
    opts: [
      'International Business Machines',
      'Intel',
      'Core I7',
      'Advanced Micro Devices',
      'Zilog'
    ],
    ans: 2,
    hints: [
      'Expand the abbreviations: International Business Machines = IBM, Advanced Micro Devices = AMD.',
      'Zilog is the famous manufacturer of the Z80 microprocessor.',
      'Core i7 is a processor brand/product family made by Intel, not a company!'
    ],
    exp: 'IBM, Intel, AMD (Advanced Micro Devices), and Zilog (maker of the Z80) are all CPU manufacturers. <strong>Core I7</strong> is a processor product line manufactured by Intel, not a manufacturer itself.'
  },
  {
    id: 'CS24-Q78',
    numberLabel: 'Q78',
    year: '2023 Intake · Nov 2024',
    unit: 'CPU Performance',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Text-Only 5-Opt · Clock Speed vs CPI',
    text: 'The CPU “A” runs at 1 MHz clock speed and most of its instructions would require 5 clock cycles to execute. The CPU “B” runs at 2Mhz clock speed but most of its instructions require 10 clock cycles to be executed. If both CPUs execute the same program with the same inputs, which of the following statements <strong>best</strong> describes their performance?',
    opts: [
      'Both are likely to complete the program within the same time window',
      'CPU “B” will complete the program faster since it runs at a faster clock speed.',
      'CPU “A” will complete the program much faster since it requires less clock cycles to execute one instruction.',
      'Either CPU “A” or CPU “B” will complete the program faster, due to other factors.',
      'None of the above.'
    ],
    ans: 0,
    hints: [
      'Use the CPU execution time formula: Time per instruction = CPI / Clock Rate.',
      'For CPU A: 5 cycles / 1 MHz = 5 µs per instruction (0.2 MIPS).',
      'For CPU B: 10 cycles / 2 MHz = 5 µs per instruction (0.2 MIPS)—identical average instruction rate!'
    ],
    exp: 'Using $\\text{Time/instruction} = \\frac{\\text{CPI}}{f}$:<br>• <strong>CPU A:</strong> $\\frac{5}{1\\text{ MHz}} = 5\\,\\mu\\text{s/instruction}$<br>• <strong>CPU B:</strong> $\\frac{10}{2\\text{ MHz}} = 5\\,\\mu\\text{s/instruction}$<br><br>Because CPU B’s $2\\times$ faster clock is exactly offset by its $2\\times$ higher CPI, <strong>both are likely to complete the program within the same time window</strong>.'
  },
  {
    id: 'CS24-Q79',
    numberLabel: 'Q79',
    year: '2023 Intake · Nov 2024',
    unit: 'CPU Architecture',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Text-Only 5-Opt · Control Unit Registers',
    text: 'Which of the following registers are not directly associated with the control unit of a CPU?',
    opts: [
      'Instruction Register',
      'Program counter',
      'Flag register',
      'Accumulator',
      'All of the above'
    ],
    ans: 3,
    hints: [
      'The Instruction Register (IR) feeds the Control Unit decoder, and the Program Counter (PC) is controlled by the CU to sequence instruction fetches.',
      'The Flag (status) register feeds condition bits directly into the Control Unit for conditional branches.',
      'Which register belongs directly to the ALU data path for holding arithmetic operands and results?'
    ],
    exp: 'The <strong>Instruction Register (IR)</strong>, <strong>Program Counter (PC)</strong>, and <strong>Flag (status) register</strong> interact directly with the Control Unit for instruction decoding, sequencing, and conditional branching. The <strong>Accumulator</strong> is an ALU data register holding arithmetic/logic operands and results, not directly associated with the Control Unit.'
  },
  {
    id: 'CS24-Q80',
    numberLabel: 'Q80',
    year: '2023 Intake · Nov 2024',
    unit: 'Memory Addressing',
    section: 'CS1033 · Multiple Choice',
    layoutTag: 'Text-Only 5-Opt · Address & Data Bus Size',
    text: 'A microprocessor has a 16-bit address bus and a 16-bit data bus. What is the maximum size of the memory that can be connected to the microprocessor?',
    opts: [
      '1 Mega-byte',
      '65535 bytes',
      '65,536 bytes',
      '131,071 bytes',
      '131,072 bytes'
    ],
    ans: 4,
    hints: [
      'A 16-bit address bus can uniquely address 2¹⁶ = 65,536 memory locations (addresses 0 through 65,535).',
      'With a 16-bit data bus, each addressable word transfers 16 bits = 2 bytes.',
      'Multiply 65,536 addressable locations × 2 bytes per location = 131,072 bytes (128 KB).'
    ],
    exp: 'A 16-bit address bus provides $2^{16} = 65{,}536$ distinct memory locations. With a 16-bit ($2\\text{-byte}$) data bus, each addressable memory location can store 2 bytes (one 16-bit word), giving a maximum directly addressable memory capacity of: $$2^{16} \\times 2\\text{ bytes} = 65{,}536 \\times 2 = \\mathbf{131{,}072\\text{ bytes}}\\text{ (128 KB)}$$ <em>(Note: if the system were strictly byte-addressable with 1 byte per address, the addressable space would be 65,536 bytes.)</em>'
  }
];
