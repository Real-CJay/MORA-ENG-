import type { PlaygroundQuestion } from '../types';

const FIG1_SHARED_CONTEXT =
  'Consider the flowchart in Fig. 1 to answer the next four (4) questions. The algorithm takes as input two lists <code>L1</code> and <code>L2</code>. The starting index of a list is 0. The function <code>len()</code> returns the length of the argument. The “=” symbol checks equality.';

const POWER_SHARED_CONTEXT =
  'Consider the following algorithm to answer the next two (2) questions.\n\nThe algorithm is expected to take as input two positive integers $x$ and $n$ and output $x^n$, that is the $n$-th power of $x$. The algorithm is recursive and it uses the following properties:\n(1). If $n$ is odd: $x^n = (x * x)^{n/2} \\cdot x$ where $n/2$ denotes integer (floor) division.\n(2). If $n$ is even: $x^n = (x * x)^{n/2}$\nNote that “%” and “/” are modulo division and integer division operators, respectively.';

const POWER_SHARED_CODE = `Power (x, n)
BEGIN
    IF n=0
        RETURN 1
    ELSEIF (n%2=1)
        RETURN Power(x*x, n/2) * x
    ELSE
        RETURN Power(x*x, n/2)
    ENDIF
END`;

const IEEE_SHARED_CONTEXT =
  'The IEEE double-precision format for floating-point representation uses 64 bits, which is divided as follows:\n• sign → 1 bit\n• exponent → 11 bits\n• mantissa → 52 bits\n\nThe bias value for the exponent of the double precision format is 1023. Answer the next two (2) questions based on the IEEE-754 Double Precision format.';

const PRIME_SHARED_CONTEXT =
  'The code shown below implements a function to check if a number is a prime for numbers from 1 to 250,000. To test if a number is a prime, we divide it by all the primes up to the square root of that number and if it is not divisible by any of the primes, then we declare it to be a prime. Answer the next two (2) questions based on the code.';

const PRIME_SHARED_CODE = `import math

set_of_primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43,
                 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101,
                 103, 107, 109, 113, 127, 131, 137, 139, 149, 151,
                 157, 163, 167, 173, 179, 181, 191, 193, 197, 199,
                 211, 223, 227, 229, 233, 239, 241, 251, 257, 263,
                 269, 271, 277, 281, 283, 293, 307, 311, 313, 317,
                 331, 337, 347, 349, 353, 359, 367, 373, 379, 383,
                 389, 397, 401, 409, 419, 421, 431, 433, 439, 443,
                 449, 457, 461, 463, 467, 479, 487, 491, 499]

def isprime(n):
    limit = int(math.sqrt(n))
    for i in range(_____(P)_____):
        if _____(Q)_____:
            return False
        if set_of_primes [i] > limit:
            return True`;

const PARSER_SHARED_CONTEXT =
  'The code shown below implements an expression parser for simple mathematical expressions (for example, <code>"1 + 2 "</code>) to extract individual terms (for example, <code>1</code>, <code>\'+\'</code>, <code>2</code>). Answer the next two (2) questions, based on this code.';

const PARSER_SHARED_CODE = `def expressionParser(expr):
    operators = {'+','-','*','/','^'}
    termlist = []
    term = ''

    for c in expr:
        if (c != ' '):
            term = term+c
        else:
            if(_____(P)_____):
                termlist.append(term)
            elif('.' in term):
                termlist.append(float(term))
            else:
                termlist.append(int(term))
            term = ''

    return _____(Q)_____`;

const STACK_SHARED_CONTEXT =
  'The code shown below implements the abstract data type Stack using the abstract data type Linked List. This stack is designed to assign a sequence number to each data item pushed on to the stack so that when a data item is popped from the stack it is possible to determine the sequence number at which the data item has been pushed to the stack. Answer the next four (4) questions, based on this code.';

const STACK_SHARED_CODE = `class Node:
    def __init__(self,data):
        self.data = data
        self.next = None

    def show(self):
        print(self.data)

class Stack:
    def __init__(self):
        self.head = None
        self.size = 0
        self.counter = 0

    def isEmpty(self):
        return _____(P)_____

    def push(self,data):
        node = Node((self.counter,data))
        self.counter += 1
        if self.isEmpty():
            _____(Q)_____
        else:
            node.next = self.head
            _____(R)_____
        self.size += 1

    def pop(self):
        if self.isEmpty():
            raise Exception("Cannot pop from an empty stack")
        else:
            node = self.head
            _____(S)_____
            self.size -= 1
        return node

    def getSize(self):
        return self.size

    def getCounter(self):
        return self.counter`;

const RPN_SHARED_CONTEXT =
  'The code shown below implements a Reverse Polish Notation (RPN) calculator for simple mathematical expressions given in RPN (for example, <code>"1 2 + "</code>). The function <code>RPNCalculator</code> calls the function <code>evaluate</code> to do computations. The supported operators are addition, subtraction, multiplication, division, and exponentiation.\n\nAn expression can be evaluated by calling <code>RPNCalculator(expressionParser("990 1 2 + * "))</code>, which evaluates to 2970: Read 990, Read 1, Read 2, Read +, evaluate 2 + 1 and replace with 3, Read *, evaluate 3 * 990 and replace with 2970. Answer the next two (2) questions, based on this code.';

const RPN_SHARED_CODE = `def evaluate(_____(P)_____):
    result = 0
    if(opr == '+'):
        result = op1 + op2
    elif(opr == '-'):
        result = op1 - op2
    elif(opr == '*'):
        result = op1 * op2
    elif(opr == '/'):
        result = op1 / op2
    elif(opr == '^'):
        result = op1 ** op2
    else:
        print("illegal operator")
    return result

def RPNCalculator(expr):
    operators = {'+','-','*','/','^'}
    i=0
    while len(expr)>1:
        for term in expr:
            if term in operators:
                result = evaluate(_____(Q)_____)
                expr = expr[:i-2] + [result] + expr[i+1:]
                i = 0
                break
            i = i+1
    return result`;

const COMB_SHARED_CONTEXT =
  'The function <code>combinations</code> is designed to generate all the combinations of a given list of items. For example, for input <code>[1, 2, 3]</code>, it should output <code>[[], [1], [2], [2, 1], [3], [3, 1], [3, 2], [3, 2, 1]]</code>. Answer the next two (2) questions, based on this code.';

const COMB_SHARED_CODE = `def combinations(alist):
    if len(alist) == 0:
        return [[]]
    sublist = []
    for c in _____(P)_____:
        sublist = _____(Q)_____
    return sublist`;

export const CS1033_2022_B21_QUESTIONS: PlaygroundQuestion[] = [
  {
    id: 'cs22b21-q1',
    year: '21 Batch · Dec 2022',
    unit: 'Algorithms & Flowcharts',
    layoutTag: 'Flowchart · Shared (1/4)',
    sharedGroupId: 'cs22b21-fig1-group',
    sharedTitle: 'Fig. 1 Flowchart — List Comparison',
    sharedContext: FIG1_SHARED_CONTEXT,
    diagram: 'cs22b21-fig1',
    diagramLabel: 'Fig. 1',
    text: 'If <code>L1=[3,7,9,5,1]</code> and <code>L2=[9,2,7,4,6,8]</code>, what will be the output?',
    opts: ['5', '2', '6', '11', '0'],
    ans: 1,
    exp: 'The nested loops compare every pair $(L1[i], L2[j])$ for $0 \\le i < N1$ and $0 \\le j < N2$, incrementing <code>count</code> on each match. The common elements between <code>[3,7,9,5,1]</code> and <code>[9,2,7,4,6,8]</code> are <code>7</code> and <code>9</code>, so <code>count</code> is $2$.',
  },
  {
    id: 'cs22b21-q2',
    year: '21 Batch · Dec 2022',
    unit: 'Algorithms & Flowcharts',
    layoutTag: 'Flowchart · Shared (2/4)',
    sharedGroupId: 'cs22b21-fig1-group',
    sharedTitle: 'Fig. 1 Flowchart — List Comparison',
    sharedContext: FIG1_SHARED_CONTEXT,
    diagram: 'cs22b21-fig1',
    diagramLabel: 'Fig. 1',
    text: 'The running time of this algorithm will be',
    opts: [
      'Proportional to N1',
      'Proportional to N2',
      'Proportional to N1+N2',
      'Proportional to N1×N2',
      'Independent of N1, N2',
    ],
    ans: 3,
    exp: 'The outer loop executes $N1$ times and for each iteration the inner loop executes $N2$ times, giving $N1 \\times N2$ comparisons.',
  },
  {
    id: 'cs22b21-q3',
    year: '21 Batch · Dec 2022',
    unit: 'Algorithms & Flowcharts',
    layoutTag: 'Flowchart · Shared (3/4)',
    sharedGroupId: 'cs22b21-fig1-group',
    sharedTitle: 'Fig. 1 Flowchart — List Comparison',
    sharedContext: FIG1_SHARED_CONTEXT,
    diagram: 'cs22b21-fig1',
    diagramLabel: 'Fig. 1',
    text: 'Consider the following statements regarding the algorithm in Fig. 1.\n\nI. The algorithm contains a nested loop.\nII. The algorithm will work even if we interchange i and j everywhere they appear.\nIII. The algorithm will work even if “Is i = N1?” is changed as “Is i > N1?”.\n\nWhich of the statements above is/are <b>correct</b>?',
    opts: ['I only', 'II only', 'III only', 'I and II only', 'All I, II and III'],
    ans: 3,
    exp: 'Statement I is true (inner $j$-loop inside outer $i$-loop). Statement II is true because renaming variables $i \\leftrightarrow j$ everywhere leaves the logic identical. Statement III is false because when $i = N1$, <code>i > N1</code> is still False, causing an out-of-bounds access <code>L1[N1]</code>.',
  },
  {
    id: 'cs22b21-q4',
    year: '21 Batch · Dec 2022',
    unit: 'Algorithms & Flowcharts',
    layoutTag: 'Flowchart · Shared (4/4)',
    sharedGroupId: 'cs22b21-fig1-group',
    sharedTitle: 'Fig. 1 Flowchart — List Comparison',
    sharedContext: FIG1_SHARED_CONTEXT,
    diagram: 'cs22b21-fig1',
    diagramLabel: 'Fig. 1',
    text: 'When three students were asked to express in pseudo-code the algorithm in Fig. 1, they came up with the following. Which of these three pseudo-code algorithms correctly express the algorithm in Fig. 1?',
    pseudoTable: [
      {
        label: 'I',
        code: `BEGIN
INPUT L1, L2
N1 ← len(L1)
N2 ← len(L2)
count ← 0
i ← 0
REPEAT
  j ← 0
  REPEAT
    IF L1[i]=L2[j]
      count ← count + 1
    ENDIF
  UNTIL j = N2
UNTIL i = N1
OUTPUT count
END`,
      },
      {
        label: 'II',
        code: `BEGIN
INPUT L1, L2
N1 ← len(L1)
N2 ← len(L2)
count ← 0
FOR i=0 TO N1-1
  FOR j=0 TO N2-1
    IF L1[i]=L2[j]
      count ← count + 1
    ENDIF
  ENDFOR
ENDFOR
OUTPUT count
END`,
      },
      {
        label: 'III',
        code: `BEGIN
INPUT L1, L2
N1 ← len(L1)
N2 ← len(L2)
count ← 0
i ← 0
WHILE i < N1
  j ← 0
  WHILE j < N2
    IF L1[i]=L2[j]
      count ← count + 1
    ENDIF
  ENDWHILE
ENDWHILE
OUTPUT count
END`,
      },
    ],
    opts: ['I only', 'II only', 'III only', 'I and II only', 'II and III only'],
    ans: 1,
    exp: 'Both I and III omit the loop counter increments (<code>j ← j + 1</code> and <code>i ← i + 1</code>), resulting in infinite loops. Only II uses <code>FOR</code> loops that automatically iterate $i$ from $0$ to $N1-1$ and $j$ from $0$ to $N2-1$.',
  },
  {
    id: 'cs22b21-q5',
    year: '21 Batch · Dec 2022',
    unit: 'Algorithms & Complexity',
    layoutTag: 'Text MCQ',
    text: 'Ama writes down a number between 1 and 1,000. Charith must identify that number by making a few guesses. For each guess, Ama will respond whether the guess is “too high”, “too low” or “correct”. Charith knows that Ama always tells the truth. If Charith aims to find the number as quickly as possible, then he will determine the answer at the end of exactly how many guesses in the worst case?',
    opts: ['1,000', '999', '500', '32', '10'],
    ans: 4,
    exp: 'Using binary search halves the search space on each guess. Since $2^9 = 512 < 1000 < 1024 = 2^{10}$, the worst-case number of guesses is $\\lceil \\log_2(1000) \\rceil = 10$.',
  },
  {
    id: 'cs22b21-q6',
    year: '21 Batch · Dec 2022',
    unit: 'Number Representation',
    layoutTag: 'Text MCQ',
    text: 'Which of the following decimal numbers has and exact representation in binary representation?',
    opts: ['0.5', '0.4', '0.3', '0.2', '0.1'],
    ans: 0,
    exp: 'Only $0.5 = 2^{-1} = 0.1_2$ is a finite sum of negative powers of $2$. The fractions $0.1, 0.2, 0.3, 0.4$ have denominator $5$ in reduced form and therefore repeat infinitely in binary.',
  },
  {
    id: 'cs22b21-q7',
    year: '21 Batch · Dec 2022',
    unit: 'Programming Concepts',
    layoutTag: 'Text MCQ',
    text: 'While developing a program, a programmer mistakenly inserts code to multiply two numbers where the requirement was to add them. Which tool can be used to detect this error automatically?',
    opts: [
      'The compiler or the interpreter',
      'The compiler only',
      'The interpreter only',
      'The editor or IDE',
      'None of the above',
    ],
    ans: 4,
    exp: 'Using multiplication instead of addition is a logical (semantic) error. The code is syntactically valid, so neither a compiler, an interpreter, nor an IDE can automatically detect it.',
  },
  {
    id: 'cs22b21-q8',
    year: '21 Batch · Dec 2022',
    unit: 'Programming Concepts',
    layoutTag: 'Text MCQ',
    text: 'Consider the following statements about program translation.\n\nI. Compilation and interpretation both cannot be used in a single translation operation.\nII. An interpreted program usually runs faster than a compiled program.\nIII. For some programming languages only the compilation option will work for program translation.\n\nWhich of the statements above is/are <b>correct</b>?',
    opts: ['I only', 'II only', 'III only', 'I and II only', 'None'],
    ans: 4,
    exp: 'I is false (hybrid systems like Python and Java compile to bytecode and then interpret it). II is false (compiled programs generally run faster). III is false (any programming language can in principle be either compiled or interpreted). Thus none are correct.',
  },
  {
    id: 'cs22b21-q9',
    year: '21 Batch · Dec 2022',
    unit: 'Algorithms & Complexity',
    layoutTag: 'Text MCQ',
    text: 'Suppose there are two algorithms A and B to solve a problem. Algorithm A is much longer (has more lines of code) than algorithm B. Consider the following statements.\n\nI. Algorithm A will always take more time to execute than algorithm B.\nII. A Python program based on algorithm A will generally have more lines of code than a Python program based on algorithm B.\nIII. For the same input, the outputs of algorithm A and B can be different.\n\nWhich of the statements above is/are <b>correct</b>?',
    opts: ['I only', 'II only', 'III only', 'I and II only', 'None'],
    ans: 1,
    exp: 'Code length does not determine execution time (I is false), and two correct algorithms for the same problem produce the same output for a given input (III is false). A longer algorithm will generally translate into a Python program with more lines of code (II is true).',
  },
  {
    id: 'cs22b21-q10',
    year: '21 Batch · Dec 2022',
    unit: 'Recursion',
    layoutTag: 'Pseudocode · Shared (1/2)',
    sharedGroupId: 'cs22b21-power-group',
    sharedTitle: 'Recursive Power(x, n) Algorithm',
    sharedContext: POWER_SHARED_CONTEXT,
    sharedCode: POWER_SHARED_CODE,
    text: 'How many multiplications are executed as a result of the call <code>Power(3, 8)</code>?',
    opts: ['8', '7', '6', '5', '4'],
    ans: 3,
    exp: 'Trace: <code>Power(3, 8)</code> computes <code>3*3</code> (1) → <code>Power(9, 4)</code> computes <code>9*9</code> (2) → <code>Power(81, 2)</code> computes <code>81*81</code> (3) → <code>Power(6561, 1)</code> computes <code>6561*6561</code> (4), calls <code>Power(..., 0)</code> returning <code>1</code>, then multiplies <code>1 * 6561</code> (5). Total = $5$ multiplications.',
  },
  {
    id: 'cs22b21-q11',
    year: '21 Batch · Dec 2022',
    unit: 'Recursion',
    layoutTag: 'Pseudocode · Shared (2/2)',
    sharedGroupId: 'cs22b21-power-group',
    sharedTitle: 'Recursive Power(x, n) Algorithm',
    sharedContext: POWER_SHARED_CONTEXT,
    sharedCode: POWER_SHARED_CODE,
    text: 'Consider the following statements about computing $x^n$ and the algorithm given above.\n\nI. An iterative algorithm can be developed based on the same two properties (1) and (2) corresponding to the cases where $n$ is odd and even.\nII. The given algorithm will compute $x^n$ with fewer number of multiplications than an algorithm that is based on the property $x^n = x \\cdot (x^{n-1})$.\nIII. The given algorithm will not work correctly if $x = 0$.\n\nWhich of the above is/are <b>correct</b>?',
    opts: ['I only.', 'II only.', 'III only.', 'I and II only.', 'I, II and III – all are correct.'],
    ans: 3,
    exp: 'I is true (iterative binary exponentiation). II is true ($O(\\log n)$ vs $O(n)$ multiplications). III is false because for $x = 0$ and any positive integer $n$, <code>Power(0, n)</code> correctly returns $0$.',
  },
  {
    id: 'cs22b21-q12',
    year: '21 Batch · Dec 2022',
    unit: 'Python Fundamentals',
    layoutTag: 'Code Trace',
    text: 'What will be the result when the following Python code is executed?',
    code: '5 ** (False == 2)',
    opts: ['1', '5', '10', '25', 'An error message'],
    ans: 0,
    exp: '<code>False == 2</code> evaluates to <code>False</code>, which has integer value <code>0</code>. Therefore <code>5 ** 0</code> evaluates to <code>1</code>.',
  },
  {
    id: 'cs22b21-q13',
    year: '21 Batch · Dec 2022',
    unit: 'Python Fundamentals',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code?',
    code: 'print((9%5)**len([2,3,4])+2)',
    opts: ['1', '3', '66', '1024', 'An error message'],
    ans: 2,
    exp: '<code>9 % 5</code> is <code>4</code> and <code>len([2,3,4])</code> is <code>3</code>. Thus <code>4 ** 3 + 2 = 64 + 2 = 66</code>.',
  },
  {
    id: 'cs22b21-q14',
    year: '21 Batch · Dec 2022',
    unit: 'Python Fundamentals',
    layoutTag: 'Code Trace',
    text: 'Consider the following Python code. Which of the following statements is correct about the result of execution of the code?',
    code: `a , b , c = 1050, 2050, 3050
a , b , c = b , a , 2*a+b`,
    opts: [
      'At the end: a =1050, b=2050 and c=3050.',
      'At the end: a =2050, b=1050 and c=3050.',
      'At the end: a =2050, b=1050 and c=5150.',
      'At the end: a =2050, b=1050 and c=4150.',
      'The code will result in an error.',
    ],
    ans: 3,
    exp: 'In tuple assignment, the entire right-hand side is evaluated before any target is bound: <code>b = 2050</code>, <code>a = 1050</code>, and <code>2*1050 + 2050 = 4150</code>. Hence <code>a = 2050</code>, <code>b = 1050</code>, <code>c = 4150</code>.',
  },
  {
    id: 'cs22b21-q15',
    year: '21 Batch · Dec 2022',
    unit: 'Python Objects & Types',
    layoutTag: 'Text MCQ',
    text: 'Consider the following statements about objects in Python.\n\nI. The operations that can be performed on an object depends on its identity.\nII. The identity of a mutable object can change.\nIII. There can be two objects having the same identity.\n\nWhich of the above statements is/are <b>correct</b>?',
    opts: ['I only.', 'II only.', 'I and II only.', 'III only.', 'None.'],
    ans: 4,
    exp: 'Operations depend on an object’s type (not identity), an object’s identity never changes once created, and two distinct live objects cannot share the same identity. All three statements are false.',
  },
  {
    id: 'cs22b21-q16',
    year: '21 Batch · Dec 2022',
    unit: 'Python Lists & Strings',
    layoutTag: 'Code Trace',
    text: 'Consider the following Python code. Which of the following is <b>correct</b> about the above 3 lines of code?',
    code: `x = [1,'football',[2, "cricket", 3, 4], 5]
x[2][1] = 5
x[1] = x[2] * 3`,
    opts: [
      'Code will be executed without a problem.',
      'The first line has an error; there is no other error.',
      'The second line has an error; there is no other error.',
      'The third line has an error; there is no other error.',
      'The second and third lines have errors; there is no other error.',
    ],
    ans: 0,
    exp: '<code>x[2]</code> is a mutable list, so <code>x[2][1] = 5</code> succeeds. <code>x[2] * 3</code> repeats the list three times, and assigning it to <code>x[1]</code> is valid. All 3 lines execute without error.',
  },
  {
    id: 'cs22b21-q17',
    year: '21 Batch · Dec 2022',
    unit: 'Python Lists & Strings',
    layoutTag: 'Code Trace',
    text: 'Consider the following Python code. Which of the following is <b>correct</b> about the above 4 lines of code?',
    code: `x = [1,'football',[2, "cricket", 3, 4], 5]
x[1][0] = "p"
x[2][1] += 3
x[2][1] *= 3`,
    opts: [
      'Code will be executed without a problem.',
      'The second line has an error; there is no other error.',
      'The third line has an error; there is no other error.',
      'The fourth line has an error; there is no other error.',
      'The second and third lines have errors; there is no other error.',
    ],
    ans: 4,
    exp: 'Line 2 fails with <code>TypeError</code> because strings (<code>x[1]</code>) are immutable. Line 3 fails with <code>TypeError</code> because an <code>int</code> cannot be added to a <code>str</code> (<code>"cricket" += 3</code>). Line 4 is valid string repetition (<code>"cricket" * 3</code>).',
  },
  {
    id: 'cs22b21-q18',
    year: '21 Batch · Dec 2022',
    unit: 'Python Operators',
    layoutTag: 'Code Trace',
    text: 'What will be the value of <code>c</code> after the following Python code is executed?',
    code: `x = [1,'football',[2, "cricket", 3, 4], 5]
a = 2
b = 'ball'
c = b in x and a in x or b in x[1]`,
    opts: ['True', 'False', "'ball'", "'football'", "'ball2football'"],
    ans: 0,
    exp: '<code>and</code> has higher precedence than <code>or</code>. <code>b in x</code> is <code>False</code>, so <code>b in x and a in x</code> is <code>False</code>. <code>b in x[1]</code> checks <code>\'ball\' in \'football\'</code>, which is <code>True</code>. Thus <code>False or True</code> is <code>True</code>.',
  },
  {
    id: 'cs22b21-q19',
    year: '21 Batch · Dec 2022',
    unit: 'Bitwise Operations',
    layoutTag: 'Code Trace',
    text: 'What will be the value of the following Python expression?',
    code: '(0b10111010 >> 0o3) ^ (~1 & 0xEE)',
    opts: ['6', '23', '238', '249', '255'],
    ans: 3,
    exp: '<code>0b10111010 >> 3</code> $= \\text{0b10111} = 23$. <code>~1</code> is $-2$ (all 1s except bit 0 is 0), and <code>0xEE</code> $= \\text{0b11101110} = 238$ already has bit 0 as 0, so <code>~1 & 0xEE = 238</code>. Finally, $23 \\oplus 238 = \\text{0b00010111} \\oplus \\text{0b11101110} = \\text{0b11111001} = 249$.',
  },
  {
    id: 'cs22b21-q20',
    year: '21 Batch · Dec 2022',
    unit: 'Python Lists & Strings',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code, if the input is “9 3 1 6 4”?',
    code: `ins = input('Enter your input: ')
s = ins.split()
s.sort()
print(s)`,
    opts: [
      '9 3 1 6 4',
      '1 3 4 6 9',
      "['9', '3', '1', '6', '4']",
      "['1', '3', '4', '6', '9']",
      "['9', '6', '4', '3', '1']",
    ],
    ans: 3,
    exp: '<code>ins.split()</code> produces the list of strings <code>[\'9\', \'3\', \'1\', \'6\', \'4\']</code>, and <code>s.sort()</code> sorts it in place in ascending order: <code>[\'1\', \'3\', \'4\', \'6\', \'9\']</code>.',
  },
  {
    id: 'cs22b21-q21',
    year: '21 Batch · Dec 2022',
    unit: 'Exception Handling',
    layoutTag: 'Fill-in-Blank Code',
    text: 'Consider the following Python code, with line numbers (not part of the code) shown on the left. The intention is to read data from a file and process the data. What should fill the blank (P) at the beginning of line 4 to make the code work?',
    code: `1    try:
2        fo = open('Data.txt', 'r')
3        s = fo.read()   # Read from file
4    _____(P)_____ IOError:
5        print('Error in file access.')
6    else:
7        print('Finished reading the file.')
8        ......   # close the file`,
    opts: ['if', 'else', 'except', 'finally', 'match'],
    ans: 2,
    exp: 'In Python exception handling, <code>except IOError:</code> catches an <code>IOError</code> raised inside the <code>try</code> block.',
  },
  {
    id: 'cs22b21-q22',
    year: '21 Batch · Dec 2022',
    unit: 'Control Flow',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code, if the input is ‘9’ ?',
    code: `num = int(input('Enter an integer: '))
match num:
    case 1: print("Red")
    case 2: print("Blue")
    case 3 | 4: print("Green")
    case _: print("Black")`,
    opts: ['Red', 'Blue', 'Green', 'Black', 'An error message or exception'],
    ans: 3,
    exp: 'In Python 3.10 structural pattern matching, <code>9</code> does not match <code>1</code>, <code>2</code>, or <code>3 | 4</code>, so it matches the wildcard <code>case _:</code> and prints <code>Black</code>.',
  },
  {
    id: 'cs22b21-q23',
    year: '21 Batch · Dec 2022',
    unit: 'Control Flow',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code, if the input is ‘111’ ?',
    code: `x = int(input('Enter x: '))
if (x > 100):
    if (x >= 200):
        k = x * 2
    elif (x < 300):
        k = x * 3
    else:
        k = x * 4
else:
    k = x * 5
print(k)`,
    opts: ['222', '333', '444', '555', 'An error message or exception'],
    ans: 1,
    exp: 'With <code>x = 111</code>, <code>x > 100</code> is True, <code>x >= 200</code> is False, and <code>x < 300</code> is True, so <code>k = 111 * 3 = 333</code>.',
  },
  {
    id: 'cs22b21-q24',
    year: '21 Batch · Dec 2022',
    unit: 'Control Flow',
    layoutTag: 'Code Trace',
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
    opts: ['21', '20', '40', '11', '12'],
    ans: 0,
    exp: 'The loop runs once (<code>total = 1</code>, <code>count = 12</code>) and terminates normally without <code>break</code>, so the <code>else</code> block executes (<code>total = 11</code>). Then <code>total = total + 10</code> gives <code>21</code>.',
  },
  {
    id: 'cs22b21-q25',
    year: '21 Batch · Dec 2022',
    unit: 'Control Flow',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code?',
    code: `total=0
for i in [1,0,1,0,1,0]:
    total += 2
    break
else:
    total += 1
print(total)`,
    opts: ['2', '1', '6', '12', '3'],
    ans: 0,
    exp: 'On the first iteration, <code>total</code> becomes <code>2</code> and <code>break</code> exits the loop immediately, skipping the <code>else</code> clause. Output is <code>2</code>.',
  },
  {
    id: 'cs22b21-q26',
    year: '21 Batch · Dec 2022',
    unit: 'Control Flow',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code?',
    code: `total = 0
for counter in range(0,11,2):
    total += counter
print(total)`,
    opts: ['20', '30', '55', '1', '32'],
    ans: 1,
    exp: '<code>range(0, 11, 2)</code> generates $0, 2, 4, 6, 8, 10$, whose sum is $30$.',
  },
  {
    id: 'cs22b21-q27',
    year: '21 Batch · Dec 2022',
    unit: 'Control Flow',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code?',
    code: `total=0
for i in range(3):
    for j in range(3):
        if i == j:
            pass
        total += i+j
print(total)`,
    opts: ['36', '12', '9', '54', '18'],
    ans: 4,
    exp: '<code>pass</code> is a no-op, so <code>total += i+j</code> executes for all $9$ pairs $(i, j) \\in \\{0,1,2\\}^2$. The sum is $3(0+1+2) + 3(0+1+2) = 9 + 9 = 18$.',
  },
  {
    id: 'cs22b21-q28',
    year: '21 Batch · Dec 2022',
    unit: 'Control Flow',
    layoutTag: 'Fill-in-Blank Code',
    text: 'How should we fill the blank (P) in the Code segment to produce the factorial of 5 which is 120?\nNote: Factorial of n is computed by n! = n * (n-1) * (n-2) * …* 2 * 1',
    code: `fact=1
for num in range(5):
    _____(P)_____
print("factorial of 5 is = ",fact)`,
    opts: [
      'fact *= num',
      'fact *= num-1',
      'fact *= num+1',
      'fact = num*(num-1)',
      'fact = num*(num+1)',
    ],
    ans: 2,
    exp: '<code>range(5)</code> yields $0, 1, 2, 3, 4$, so <code>num + 1</code> yields $1, 2, 3, 4, 5$. Multiplying <code>fact *= num + 1</code> produces $5! = 120$.',
  },
  {
    id: 'cs22b21-q29',
    year: '21 Batch · Dec 2022',
    unit: 'Control Flow',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code?',
    code: `i = 3
while (i < 10) :
    j = 0
    while j < i:
        if i != 5:
            j += 1
            continue
        print(9-j, end="")
        j += 1
    i += 1`,
    opts: ['9857', '01234', '12345', '1357', '98765'],
    ans: 4,
    exp: 'Nothing is printed unless <code>i == 5</code>. When <code>i == 5</code>, <code>j</code> takes values $0, 1, 2, 3, 4$ and prints <code>9 - j</code> without newlines, producing <code>98765</code>.',
  },
  {
    id: 'cs22b21-q30',
    year: '21 Batch · Dec 2022',
    unit: 'Python Lists & Strings',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code?',
    code: `myL = ['u', 'n', 'i', 'v', 'e','r','s','i','t','y']
myL[-6] = 6
print (myL[4])`,
    opts: ['6', 'e', '4', 'univ', 'r'],
    ans: 0,
    exp: '<code>myL</code> has length $10$, so index <code>-6</code> corresponds to index $10 - 6 = 4$. Setting <code>myL[-6] = 6</code> replaces <code>\'e\'</code> with <code>6</code> at <code>myL[4]</code>.',
  },
  {
    id: 'cs22b21-q31',
    year: '21 Batch · Dec 2022',
    unit: 'Python Lists & Strings',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code?',
    code: `p = "Prog Fundamentals"
print (p[5:-9])`,
    opts: ['p[5:-9]', 'Prog', 'mental', 'Fun', 'Ema'],
    ans: 3,
    exp: '<code>"Prog Fundamentals"</code> has length $17$. Index <code>-9</code> is $17 - 9 = 8$, so <code>p[5:8]</code> slices characters at indices 5, 6, 7: <code>"Fun"</code>.',
  },
  {
    id: 'cs22b21-q32',
    year: '21 Batch · Dec 2022',
    unit: 'Python Data Types',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code?',
    code: `c1 = complex(4)
c2 = complex(-2,-3)
print(c1-c2)`,
    opts: ['(4-2,-3j)', '(6,3j)', '(6+3j)', '(2-3j)', '(2+7j)'],
    ans: 2,
    exp: '<code>c1 = (4+0j)</code> and <code>c2 = (-2-3j)</code>, so <code>c1 - c2 = (4 - (-2)) + (0 - (-3))j = (6+3j)</code>.',
  },
  {
    id: 'cs22b21-q33',
    year: '21 Batch · Dec 2022',
    unit: 'Python Objects & Types',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code?',
    code: `a = 12
b = a
a += 0
print(id(a)==id(b))`,
    opts: ['True', 'False', '12', '0', 'ValueError'],
    ans: 0,
    exp: 'Small integers in Python (including <code>12</code>) are interned/cached, so <code>a += 0</code> resolves to the exact same integer object <code>12</code> as <code>b</code>. Therefore <code>id(a) == id(b)</code> is <code>True</code>.',
  },
  {
    id: 'cs22b21-q34',
    year: '21 Batch · Dec 2022',
    unit: 'String Formatting',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code?',
    code: 'print ("%x%x%x%x%x%x" % (13,14,12,0,13,14))',
    opts: ['decde', 'dec0de', 'facade', 'abc0ba', 'decode'],
    ans: 1,
    exp: '<code>%x</code> formats integers in lowercase hexadecimal: $13 \\to \\text{d}$, $14 \\to \\text{e}$, $12 \\to \\text{c}$, $0 \\to 0$, $13 \\to \\text{d}$, $14 \\to \\text{e}$, giving <code>dec0de</code>.',
  },
  {
    id: 'cs22b21-q35',
    year: '21 Batch · Dec 2022',
    unit: 'String Formatting',
    layoutTag: 'Code Trace',
    text: 'What will be printed as the output of the following Python code?',
    code: 'print("%6.2f"%(123456))',
    opts: ['0123456.0', '3456.00', '123456', '123456.00', '%6.2f 123456'],
    ans: 3,
    exp: 'In <code>%6.2f</code>, <code>6</code> is the minimum field width (not a maximum) and <code>.2f</code> prints 2 decimal places. Since <code>123456.00</code> has 9 characters, it is printed in full as <code>123456.00</code>.',
  },
  {
    id: 'cs22b21-q36',
    year: '21 Batch · Dec 2022',
    unit: 'Control Flow',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code?',
    code: `a=3
for i in range(a):
    print('*'*a)`,
    opts: ['***\n***\n***', '*\n**\n***', '*********', '***', '*** *** ***'],
    ans: 0,
    exp: 'The loop runs 3 times and each iteration prints <code>\'*\' * 3</code> (i.e. <code>***</code>) followed by a newline.',
  },
  {
    id: 'cs22b21-q37',
    year: '21 Batch · Dec 2022',
    unit: 'Python Lists & Strings',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code?',
    code: `a = [[[0, 1, 2],[3, 4, 5]],[[6, 7, 8], [9, 10, 11]]]
print (a[1][1][1])`,
    opts: ['01', '10', '11', '0', '111'],
    ans: 1,
    exp: '<code>a[1]</code> is <code>[[6, 7, 8], [9, 10, 11]]</code>, <code>a[1][1]</code> is <code>[9, 10, 11]</code>, and <code>a[1][1][1]</code> is <code>10</code>.',
  },
  {
    id: 'cs22b21-q38',
    year: '21 Batch · Dec 2022',
    unit: 'Functions',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code?',
    code: `def printMe(a="", b = "Computer", c = "Science"):
    print(a, b, c, sep="_", end="!!!")
    return

printMe(b = "Data")`,
    opts: [
      '_Data_Science!!!',
      'Data_Science!!!',
      '_Data_Science',
      '!!!Data!!!Science_',
      'None of the above',
    ],
    ans: 0,
    exp: '<code>a</code> defaults to <code>""</code>, <code>b</code> is <code>"Data"</code>, and <code>c</code> defaults to <code>"Science"</code>. Joining them with <code>sep="_"</code> and ending with <code>"!!!"</code> prints <code>_Data_Science!!!</code>.',
  },
  {
    id: 'cs22b21-q39',
    year: '21 Batch · Dec 2022',
    unit: 'Control Flow',
    layoutTag: 'Fill-in-Blank Code',
    text: 'How should we fill the blank (P) in the given code segment to produce a Christmas tree for a given positive integer? For example for an input of 4 the following should be printed.',
    code: `# Expected output for input 4:
#      *
#    * | *
#   ** | **
#  *** | ***
# **** | ****

h = int(input())
for a in range(h+1):
    stars='*'*a
    _____(P)_____
    print(spaces,end='')
    print(stars,end='')
    if (a>0):
        print(' | ',end='')
    else:
        print(' * ',end='')
    print(stars,end='')
    print(spaces)`,
    opts: ['pass', 'spaces *= h-a', "spaces = ' '*(h-a)", "spaces = ' '*h", 'spaces = a'],
    ans: 2,
    exp: 'On row <code>a</code> (from $0$ to $h$), there are <code>a</code> stars on each side and <code>h - a</code> leading/trailing spaces, so <code>spaces = \' \'*(h-a)</code>.',
  },
  {
    id: 'cs22b21-q40',
    year: '21 Batch · Dec 2022',
    unit: 'Functions',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code?',
    code: `def changeMe(value):
    value += 10

p = 190
changeMe(value=p)
print(p)`,
    opts: ['10', '190', '200', '190+10', 'None of the above'],
    ans: 1,
    exp: 'Integers are immutable in Python. <code>value += 10</code> rebinds only the local parameter <code>value</code> inside <code>changeMe</code>; <code>p</code> remains <code>190</code>.',
  },
  {
    id: 'cs22b21-q41',
    year: '21 Batch · Dec 2022',
    unit: 'Functions & Strings',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code?',
    code: `def printMe(name):
    NAME_STR = "name"
    print(f"My {NAME_STR} is {name}!")
    return

printMe("Alice")`,
    opts: [
      'My Alice is name!',
      'My name is Alice!',
      'My {name} is {Alice}!',
      'My {Alice} is {name}!',
      'None of the above',
    ],
    ans: 1,
    exp: 'In the f-string, <code>{NAME_STR}</code> evaluates to <code>"name"</code> and <code>{name}</code> evaluates to <code>"Alice"</code>, printing <code>My name is Alice!</code>.',
  },
  {
    id: 'cs22b21-q42',
    year: '21 Batch · Dec 2022',
    unit: 'Functions',
    layoutTag: 'Text MCQ',
    text: 'Which of the following statements is <b>true</b> about function definitions in Python?',
    opts: [
      'Function body can be empty (no statements).',
      'Convention is to use single quotation marks for denoting docstrings (documentation of the function).',
      'Without a return statement, it is not possible to access the outcome of executing a function from the main program.',
      'Return expressions are optional.',
      'Function begins with the keyword “func”.',
    ],
    ans: 3,
    exp: 'In Python, a <code>return</code> statement (and its expression) is optional — a function without one returns <code>None</code>. Function bodies cannot be empty (at least <code>pass</code> is needed), docstrings use triple double quotes, functions begin with <code>def</code>, and side effects can still be observed without <code>return</code>.',
  },
  {
    id: 'cs22b21-q43',
    year: '21 Batch · Dec 2022',
    unit: 'Functions',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code?',
    code: `def changeMe( myListInFunc ):
    myListInFunc.append([1,2,3,4])
    return

mylist= ['a', 'b', 'c']
print (changeMe(mylist))`,
    opts: [
      "['a', 'b', 'c']",
      "['a', 'b', 'c', [1, 2, 3, 4]]",
      "AttributeError: 'int' object has no attribute 'append'",
      'IndexError: list index out of range',
      'None',
    ],
    ans: 4,
    exp: '<code>changeMe</code> mutates <code>mylist</code> in place, but its bare <code>return</code> statement returns <code>None</code>. Therefore <code>print(changeMe(mylist))</code> prints <code>None</code>.',
  },
  {
    id: 'cs22b21-q44',
    year: '21 Batch · Dec 2022',
    unit: 'Functions',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code?',
    code: `def pass_by_ref(a):
    a[1]='c'
    return

x=[10,20,30]
pass_by_ref(x)
print(x)`,
    opts: ['None', 'IndexError: list index out of range', "[10, 'c', 30]", '[10, 20, 30]', '‘c’'],
    ans: 2,
    exp: 'Lists are mutable and passed by object reference, so <code>a[1] = \'c\'</code> modifies <code>x</code> in place. Printing <code>x</code> outputs <code>[10, \'c\', 30]</code>.',
  },
  {
    id: 'cs22b21-q45',
    year: '21 Batch · Dec 2022',
    unit: 'Functions',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code?',
    code: `def myFunc(a = 100, *b):
    for p in b:
        a += p
    return a

print (myFunc(10,20,30,40))`,
    opts: [
      '90',
      "TypeError: myFunct() got multiple values for argument 'b'",
      '100',
      'SyntaxError: positional argument follows keyword argument',
      "TypeError: myFunct() got multiple values for argument 'a'",
    ],
    ans: 2,
    exp: '<code>a</code> receives <code>10</code> and <code>b</code> collects the remaining positional arguments as <code>(20, 30, 40)</code>. The loop adds $20 + 30 + 40$ to $10$, returning <code>100</code>.',
  },
  {
    id: 'cs22b21-q46',
    year: '21 Batch · Dec 2022',
    unit: 'Number Representation',
    layoutTag: 'Text MCQ',
    text: 'What is the minimum length of the register (number of bits) that can be used to represent $-981_{10}$ in two’s complement?',
    opts: ['10', '9', '12', '11', '16'],
    ans: 3,
    exp: 'An $n$-bit two’s complement register represents $[-2^{n-1}, 2^{n-1}-1]$. For $n=10$, the minimum is $-512$; for $n=11$, the range is $[-1024, 1023]$, which fits $-981$.',
  },
  {
    id: 'cs22b21-q47',
    year: '21 Batch · Dec 2022',
    unit: 'Number Representation',
    layoutTag: 'Text MCQ',
    text: 'An integer is represented in 8-bit two’s complement notation as $10011001_2$. What is the correct decimal value of this integer?',
    opts: ['$-103_{10}$', '$103_{10}$', '$-102_{10}$', '$102_{10}$', '$-104_{10}$'],
    ans: 0,
    exp: 'In 8-bit two’s complement, the MSB has weight $-128$: $-128 + 16 + 8 + 1 = -103_{10}$.',
  },
  {
    id: 'cs22b21-q48',
    year: '21 Batch · Dec 2022',
    unit: 'Number Representation',
    layoutTag: 'Text MCQ',
    text: 'Which of the following statements is <b>false</b> about floating point representation using mantissa, base, and the exponent?',
    opts: [
      'The width of the mantissa defines the precision of the representation of the real number.',
      'Any real number can be precisely represented by this notation.',
      'Being constrained to use a finite number of digits for the mantissa is a practical problem encountered by computers.',
      'Any base can be used to represent an approximate value of a real number using the floating-point representation.',
      'Decimal (radix) point can be floated to the left or right based on the scaling given by the exponent.',
    ],
    ans: 1,
    exp: 'Finite-width floating-point formats can only represent a finite subset of rational numbers; irrational numbers (e.g. $\\pi$) and many fractions (e.g. $0.1$ in binary) cannot be represented precisely.',
  },
  {
    id: 'cs22b21-q49',
    year: '21 Batch · Dec 2022',
    unit: 'Number Representation',
    layoutTag: 'IEEE-754 · Shared (1/2)',
    sharedGroupId: 'cs22b21-ieee-group',
    sharedTitle: 'IEEE-754 Double Precision (64-bit)',
    sharedContext: IEEE_SHARED_CONTEXT,
    text: 'If the decimal number $25.25$ is represented in this format, what is the exponent?',
    opts: [
      '00000000100',
      '00000100',
      '10000000011',
      '10000000010',
      'None of the above.',
    ],
    ans: 2,
    exp: '$25.25_{10} = 11001.01_2 = 1.100101_2 \\times 2^4$. The biased exponent is $4 + 1023 = 1027 = 1024 + 3 = 10000000011_2$.',
  },
  {
    id: 'cs22b21-q50',
    year: '21 Batch · Dec 2022',
    unit: 'Number Representation',
    layoutTag: 'IEEE-754 · Shared (2/2)',
    sharedGroupId: 'cs22b21-ieee-group',
    sharedTitle: 'IEEE-754 Double Precision (64-bit)',
    sharedContext: IEEE_SHARED_CONTEXT,
    text: 'How many insignificant zero digits (trailing zeros) are there in the mantissa?',
    opts: ['46', '52', '45', '47', '6'],
    ans: 0,
    exp: 'From $1.100101_2 \\times 2^4$, the fractional part stored in the 52-bit mantissa begins with the 6 bits <code>100101</code>, followed by $52 - 6 = 46$ trailing zeros.',
  },
  {
    id: 'cs22b21-q51',
    year: '21 Batch · Dec 2022',
    unit: 'Data Representation',
    layoutTag: 'Text MCQ',
    text: 'Which of the following statements is <b>false</b> regarding representation of non-numeric data?',
    opts: [
      'Unicode can represent emojis and symbols.',
      'Unicode provides a unique code for every character but depending on the platform the code could be different (e.g.: Windows vs Linux).',
      'Unicode can use up to 32 bits to represent a given character.',
      'Unicode is designed in such a way to ensure that ASCII is a subset of Unicode.',
      'ASCII code can represent 128 characters only.',
    ],
    ans: 1,
    exp: 'Unicode assigns a unique, platform-independent code point to every character regardless of operating system (Windows, Linux, macOS, etc.).',
  },
  {
    id: 'cs22b21-q52',
    year: '21 Batch · Dec 2022',
    unit: 'Python Slicing',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code?',
    code: `data = [1,0,1,0,1,0,1,0,1,0]
sum = 0
for x in data[-1::]:
    sum += x
print(sum)`,
    opts: ['0', '1', '3', '4', '5'],
    ans: 0,
    exp: '<code>data[-1::]</code> starts at the last element (index $-1$) with default step $+1$, yielding <code>[0]</code>. The sum is <code>0</code>.',
  },
  {
    id: 'cs22b21-q53',
    year: '21 Batch · Dec 2022',
    unit: 'Python Slicing',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code?',
    code: `data = [1,0,1,0,1,0,1,0,1,0]
sum = 0
for x in data[::-1]:
    sum += x
print(sum)`,
    opts: ['0', '1', '3', '4', '5'],
    ans: 4,
    exp: '<code>data[::-1]</code> reverses the entire list, which contains five <code>1</code>s and five <code>0</code>s. Their sum is <code>5</code>.',
  },
  {
    id: 'cs22b21-q54',
    year: '21 Batch · Dec 2022',
    unit: 'Python Slicing',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code?',
    code: `data1 = [1,0,1,0,1,0,1,0,1,0]
data2 = [0,1]
sum = 0
for x in data1[1:-1]:
    sum += data2[x]
print(sum)`,
    opts: ['0', '1', '3', '4', '5'],
    ans: 3,
    exp: '<code>data1[1:-1]</code> drops the first element (<code>1</code>) and last element (<code>0</code>), leaving <code>[0,1,0,1,0,1,0,1]</code> (four <code>1</code>s). Since <code>data2[x] == x</code>, the sum is <code>4</code>.',
  },
  {
    id: 'cs22b21-q55',
    year: '21 Batch · Dec 2022',
    unit: 'Python Tuples',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code?',
    code: `data = (1,) * 3 + (2,) * 3
sum = 0
for x in data:
    sum += x
print(sum)`,
    opts: ['0', '3', '6', '9', '12'],
    ans: 3,
    exp: '<code>data</code> is <code>(1, 1, 1, 2, 2, 2)</code>, whose sum is $3(1) + 3(2) = 9$.',
  },
  {
    id: 'cs22b21-q56',
    year: '21 Batch · Dec 2022',
    unit: 'Python Tuples',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code?',
    code: `a = 1
b = 2
(a,b) = (b,a)
data = (a,) * 1 + (b,) * 2
sum = 0
for x in data:
    sum += x
print(sum)`,
    opts: ['0', '3', '4', '5', '6'],
    ans: 2,
    exp: 'After swapping, <code>a = 2</code> and <code>b = 1</code>. Thus <code>data = (2, 1, 1)</code>, and the sum is $2 + 1 + 1 = 4$.',
  },
  {
    id: 'cs22b21-q57',
    year: '21 Batch · Dec 2022',
    unit: 'Python Tuples',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code?',
    code: `a = 1
b = 2
data = (a,a) + (a,b) + (b,a) + (b,b)
sum = 0
for x in data[-7:-2]:
    sum += x
print(sum)`,
    opts: ['9', '2', '7', '11', '12'],
    ans: 2,
    exp: '<code>data</code> is <code>(1, 1, 1, 2, 2, 1, 2, 2)</code> (length 8). <code>data[-7:-2]</code> is <code>data[1:6]</code> $= (1, 1, 2, 2, 1)$, whose sum is $7$.',
  },
  {
    id: 'cs22b21-q58',
    year: '21 Batch · Dec 2022',
    unit: 'Python Sets',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code? (Consider left to right evaluation and standard logical operator precedence order.)',
    code: `A = {0,1,2,3,4,5}
B = {4,5,6,7,8,9}
print(A&B-A|B)`,
    opts: [
      '{0, 1, 2, 3, 4, 5, 6, 7, 8, 9}',
      '{0, 1, 2, 3, 6, 7, 8, 9}',
      '{0, 1, 2, 3, 4, 5}',
      '{4, 5, 6, 7, 8, 9}',
      '{4, 5}',
    ],
    ans: 3,
    exp: 'Operator precedence in Python is <code>-</code> > <code>&</code> > <code>|</code>. So <code>A & (B - A) | B</code> evaluates <code>B - A = {6,7,8,9}</code>, then <code>A & {6,7,8,9} = set()</code>, then <code>set() | B = {4, 5, 6, 7, 8, 9}</code>.',
  },
  {
    id: 'cs22b21-q59',
    year: '21 Batch · Dec 2022',
    unit: 'Python Sets',
    layoutTag: 'Code Trace',
    text: 'What will be the output of the following Python code? (Consider left to right evaluation and standard logical operator precedence order.)',
    code: `A = {0,1,2,3,4,5}
B = {4,5,6,7,8,9}
print(A|B-A&B)`,
    opts: [
      '{0, 1, 2, 3, 4, 5, 6, 7, 8, 9}',
      '{0, 1, 2, 3, 6, 7, 8, 9}',
      '{0, 1, 2, 3, 4, 5}',
      '{4, 5, 6, 7, 8, 9}',
      '{4, 5}',
    ],
    ans: 0,
    exp: 'By precedence (<code>-</code> > <code>&</code> > <code>|</code>), <code>A | ((B - A) & B)</code> evaluates <code>B - A = {6,7,8,9}</code>, <code>{6,7,8,9} & B = {6,7,8,9}</code>, and <code>A | {6,7,8,9} = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9}</code>.',
  },
  {
    id: 'cs22b21-q60',
    year: '21 Batch · Dec 2022',
    unit: 'Python Sets',
    layoutTag: 'Code Trace',
    text: 'Which of the following statements is <b>true</b> about the following Python code? (Consider left to right evaluation and standard logical operator precedence order.)',
    code: `C = A-B|A&B-A
D = A|B`,
    opts: [
      'C is a proper subset of D',
      'C is a subset of D',
      'C is a proper superset of D',
      'C is a superset of D',
      'C and D are disjoint',
    ],
    ans: 1,
    exp: 'By precedence, <code>C = (A - B) | (A & (B - A)) = (A - B) | set() = A - B</code>, while <code>D = A | B</code>. Thus $C \\subseteq D$ always holds (it is not necessarily a *proper* subset when $B = \\emptyset$).',
  },
  {
    id: 'cs22b21-q61',
    year: '21 Batch · Dec 2022',
    unit: 'Algorithms & Python',
    layoutTag: 'Fill-in-Blank · Shared (1/2)',
    sharedGroupId: 'cs22b21-prime-group',
    sharedTitle: 'Prime Checker (isprime)',
    sharedContext: PRIME_SHARED_CONTEXT,
    sharedCode: PRIME_SHARED_CODE,
    text: 'Select the appropriate code to fill the blank (P).',
    opts: ['n', 'limit', 'len(set_of_primes)', '500', '250000'],
    ans: 2,
    exp: '<code>i</code> indexes into <code>set_of_primes</code>, so the loop must iterate over <code>range(len(set_of_primes))</code>.',
  },
  {
    id: 'cs22b21-q62',
    year: '21 Batch · Dec 2022',
    unit: 'Algorithms & Python',
    layoutTag: 'Fill-in-Blank · Shared (2/2)',
    sharedGroupId: 'cs22b21-prime-group',
    sharedTitle: 'Prime Checker (isprime)',
    sharedContext: PRIME_SHARED_CONTEXT,
    sharedCode: PRIME_SHARED_CODE,
    text: 'Select the appropriate code to fill the blank (Q).',
    opts: [
      '(n/set_of_primes [i]) == 0',
      '(n%set_of_primes [i]) == 0',
      '(n/set_of_primes [i]) != 0',
      '(n%set_of_primes [i]) != 0',
      '(n%set_of_primes [i]) == 0 and limit != 0',
    ],
    ans: 1,
    exp: '<code>n</code> is divisible by <code>set_of_primes[i]</code> when the remainder <code>(n % set_of_primes[i]) == 0</code>, in which case <code>isprime</code> returns <code>False</code>.',
  },
  {
    id: 'cs22b21-q63',
    year: '21 Batch · Dec 2022',
    unit: 'Searching & Recursion',
    layoutTag: 'Fill-in-Blank Code',
    text: 'The code shown below implements a recursive function to sequentially search for an item in a list. Select the appropriate code to fill the blank (P).',
    code: `def search(alist, item):
    if len(alist) == 0:
        return False
    elif alist[0] == item:
        return True
    else:
        return _____(P)_____`,
    opts: [
      'search(alist[1:], item)',
      'search(alist[:-1], item)',
      'search(alist[1:-1], item)',
      'search(alist[:int(len(alist)/2)], item)',
      'search(alist[int(len(alist)/2):], item)',
    ],
    ans: 0,
    exp: 'After checking <code>alist[0]</code>, sequential search recursively checks the rest of the list: <code>search(alist[1:], item)</code>.',
  },
  {
    id: 'cs22b21-q64',
    year: '21 Batch · Dec 2022',
    unit: 'Sorting Algorithms',
    layoutTag: 'Text MCQ',
    text: 'When sorting a moderately sized collection of data items that are randomly arranged, what is the sorting algorithm that is likely to have the worst performance?',
    opts: ['Bubble sort', 'Insertion sort', 'Shell sort', 'Merge sort', 'Heap sort'],
    ans: 0,
    exp: 'Bubble sort performs $O(n^2)$ comparisons and frequent adjacent swaps, making it slower in practice than insertion sort, shell sort, merge sort, and heap sort on randomly arranged data.',
  },
  {
    id: 'cs22b21-q65',
    year: '21 Batch · Dec 2022',
    unit: 'Expression Parsing',
    layoutTag: 'Fill-in-Blank · Shared (1/2)',
    sharedGroupId: 'cs22b21-parser-group',
    sharedTitle: 'Expression Parser (expressionParser)',
    sharedContext: PARSER_SHARED_CONTEXT,
    sharedCode: PARSER_SHARED_CODE,
    text: 'Select the appropriate code to fill the blank (P).',
    opts: ['term in expr', 'c in operators', 'c in expr', 'term in operators', 'c in term'],
    ans: 3,
    exp: 'When a space is encountered, <code>term</code> holds the accumulated token. If <code>term in operators</code>, it is appended as a string operator; otherwise it is converted to <code>float</code> or <code>int</code>.',
  },
  {
    id: 'cs22b21-q66',
    year: '21 Batch · Dec 2022',
    unit: 'Expression Parsing',
    layoutTag: 'Fill-in-Blank · Shared (2/2)',
    sharedGroupId: 'cs22b21-parser-group',
    sharedTitle: 'Expression Parser (expressionParser)',
    sharedContext: PARSER_SHARED_CONTEXT,
    sharedCode: PARSER_SHARED_CODE,
    text: 'Select the appropriate code to fill the blank (Q).',
    opts: ['termlist[1:]', 'termlist[:-1]', 'termlist[1:-1]', 'termlist.append(c)', 'termlist[:]'],
    ans: 4,
    exp: '<code>termlist[:]</code> returns a copy of the entire parsed list of terms without dropping the first or last elements.',
  },
  {
    id: 'cs22b21-q67',
    year: '21 Batch · Dec 2022',
    unit: 'Data Structures — Stack & Linked List',
    layoutTag: 'Fill-in-Blank · Shared (1/4)',
    sharedGroupId: 'cs22b21-stack-group',
    sharedTitle: 'Linked-List Stack ADT',
    sharedContext: STACK_SHARED_CONTEXT,
    sharedCode: STACK_SHARED_CODE,
    text: 'Select the appropriate code to fill the blank (P).',
    opts: [
      'self.counter == 0',
      'self.counter == self.size',
      'self.size == 0',
      'self.counter == 0 and self.size == 0',
      'self.counter-self.size == 1',
    ],
    ans: 2,
    exp: '<code>self.counter</code> counts all items ever pushed (never decremented), whereas <code>self.size</code> tracks the current number of items in the stack. Thus the stack is empty iff <code>self.size == 0</code>.',
  },
  {
    id: 'cs22b21-q68',
    year: '21 Batch · Dec 2022',
    unit: 'Data Structures — Stack & Linked List',
    layoutTag: 'Fill-in-Blank · Shared (2/4)',
    sharedGroupId: 'cs22b21-stack-group',
    sharedTitle: 'Linked-List Stack ADT',
    sharedContext: STACK_SHARED_CONTEXT,
    sharedCode: STACK_SHARED_CODE,
    text: 'Select the appropriate code to fill the blank (Q).',
    opts: [
      'self.head = None',
      'self.next = node',
      'self.next = None',
      'self.head = self.next',
      'self.head = node',
    ],
    ans: 4,
    exp: 'When pushing onto an empty stack, the new <code>node</code> becomes the head: <code>self.head = node</code>.',
  },
  {
    id: 'cs22b21-q69',
    year: '21 Batch · Dec 2022',
    unit: 'Data Structures — Stack & Linked List',
    layoutTag: 'Fill-in-Blank · Shared (3/4)',
    sharedGroupId: 'cs22b21-stack-group',
    sharedTitle: 'Linked-List Stack ADT',
    sharedContext: STACK_SHARED_CONTEXT,
    sharedCode: STACK_SHARED_CODE,
    text: 'Select the appropriate code to fill the blank (R).',
    opts: [
      'self.head = None',
      'self.head = node',
      'self.next = node',
      'self.next = None',
      'self.head = self.next',
    ],
    ans: 1,
    exp: 'After linking <code>node.next = self.head</code>, the head pointer is updated to the new top node: <code>self.head = node</code>.',
  },
  {
    id: 'cs22b21-q70',
    year: '21 Batch · Dec 2022',
    unit: 'Data Structures — Stack & Linked List',
    layoutTag: 'Fill-in-Blank · Shared (4/4)',
    sharedGroupId: 'cs22b21-stack-group',
    sharedTitle: 'Linked-List Stack ADT',
    sharedContext: STACK_SHARED_CONTEXT,
    sharedCode: STACK_SHARED_CODE,
    text: 'Select the appropriate code to fill the blank (S).',
    opts: [
      'self.head = self.head.next',
      'self.next = self.head.next',
      'self.head = self.next.head',
      'self.next = self.next.head',
      'self.head = self.next',
    ],
    ans: 0,
    exp: 'When popping the top node, <code>self.head</code> advances to the next node in the linked list: <code>self.head = self.head.next</code>.',
  },
  {
    id: 'cs22b21-q71',
    year: '21 Batch · Dec 2022',
    unit: 'Reverse Polish Notation',
    layoutTag: 'Fill-in-Blank · Shared (1/2)',
    sharedGroupId: 'cs22b21-rpn-group',
    sharedTitle: 'RPN Calculator (evaluate & RPNCalculator)',
    sharedContext: RPN_SHARED_CONTEXT,
    sharedCode: RPN_SHARED_CODE,
    text: 'Select the appropriate code to fill the blank (P).',
    opts: ['op1, op2, opr', 'opr, op1, op2', 'op1, opr, op2', 'op2, op1, opr', 'opr, op2, op1'],
    ans: 0,
    exp: 'In RPN, an operator follows its two operands in order <code>op1, op2, opr</code> (so <code>op1 - op2</code>, <code>op1 / op2</code>, and <code>op1 ** op2</code> preserve operand order).',
  },
  {
    id: 'cs22b21-q72',
    year: '21 Batch · Dec 2022',
    unit: 'Reverse Polish Notation',
    layoutTag: 'Fill-in-Blank · Shared (2/2)',
    sharedGroupId: 'cs22b21-rpn-group',
    sharedTitle: 'RPN Calculator (evaluate & RPNCalculator)',
    sharedContext: RPN_SHARED_CONTEXT,
    sharedCode: RPN_SHARED_CODE,
    text: 'Select the appropriate code to fill the blank (Q).',
    opts: [
      'expr[i], expr[i-1], expr[i-2]',
      'expr[i-2], expr[i-1], expr[i]',
      'expr[i-1], expr[i], expr[i-2]',
      'expr[i-2], expr[i], expr[i-1]',
      'expr[i-1], expr[i-2], expr[i]',
    ],
    ans: 1,
    exp: 'Matching <code>evaluate(op1, op2, opr)</code>, the first operand is <code>expr[i-2]</code>, the second operand is <code>expr[i-1]</code>, and the operator is <code>expr[i]</code>.',
  },
  {
    id: 'cs22b21-q73',
    year: '21 Batch · Dec 2022',
    unit: 'Recursion',
    layoutTag: 'Fill-in-Blank · Shared (1/2)',
    sharedGroupId: 'cs22b21-comb-group',
    sharedTitle: 'Recursive Combinations Generator',
    sharedContext: COMB_SHARED_CONTEXT,
    sharedCode: COMB_SHARED_CODE,
    text: 'Select the appropriate code to fill the blank (P).',
    opts: [
      'combinations(alist[:])',
      'combinations(alist[:-1])',
      'combinations(alist[1:-1])',
      'combinations(alist[1:])',
      'combinations(alist[1:1])',
    ],
    ans: 3,
    exp: 'To recurse toward the base case <code>len(alist) == 0</code> while combining with <code>alist[0]</code>, we iterate over <code>combinations(alist[1:])</code>.',
  },
  {
    id: 'cs22b21-q74',
    year: '21 Batch · Dec 2022',
    unit: 'Recursion',
    layoutTag: 'Fill-in-Blank · Shared (2/2)',
    sharedGroupId: 'cs22b21-comb-group',
    sharedTitle: 'Recursive Combinations Generator',
    sharedContext: COMB_SHARED_CONTEXT,
    sharedCode: COMB_SHARED_CODE,
    text: 'Select the appropriate code to fill the blank (Q).',
    opts: [
      'sublist + [c + [alist[0]]]',
      'sublist + [c, [alist[0]]]',
      'sublist + [alist[0]]',
      'sublist + [c, c + [alist[0]]]',
      'sublist + [c]',
    ],
    ans: 3,
    exp: 'For each combination <code>c</code> of <code>alist[1:]</code>, we include both <code>c</code> (excluding <code>alist[0]</code>) and <code>c + [alist[0]]</code> (including <code>alist[0]</code>): <code>sublist + [c, c + [alist[0]]]</code>.',
  },
  {
    id: 'cs22b21-q75',
    year: '21 Batch · Dec 2022',
    unit: 'Computer Architecture',
    layoutTag: 'Text MCQ',
    text: 'Which of the following CPU operation is likely to be completed within the shortest possible time?',
    opts: [
      'NOP instruction',
      'ADD instruction',
      'MOV instruction',
      'JUMP instruction',
      'SUB instruction',
    ],
    ans: 0,
    exp: '<code>NOP</code> (No Operation) performs no computation, memory access, or branch, so it completes in the fewest clock cycles.',
  },
  {
    id: 'cs22b21-q76',
    year: '21 Batch · Dec 2022',
    unit: 'Computer Architecture',
    layoutTag: 'Text MCQ',
    text: 'The term MIPS is used to measure:',
    opts: [
      'How many instructions could the CPU support',
      'How fast can the CPU execute instructions',
      'The speed (frequency) of the CPU clock signal',
      'The voltage at which the CPU would operate',
      'None of the above',
    ],
    ans: 1,
    exp: 'MIPS stands for Millions of Instructions Per Second, a measure of instruction execution rate.',
  },
  {
    id: 'cs22b21-q77',
    year: '21 Batch · Dec 2022',
    unit: 'Computer Architecture',
    layoutTag: 'Text MCQ',
    text: 'The clock signal of a CPU would determine:',
    opts: [
      'The speed at which the internal operations of the CPU are carried out',
      'The speed at which the external operations of the CPU are carried out',
      'The speed at which both internal and external operations are carried out',
      'How many instructions are there in the CPU instruction set',
      'None of the above',
    ],
    ans: 0,
    exp: 'The CPU clock signal synchronizes and paces the internal operations of the CPU.',
  },
  {
    id: 'cs22b21-q78',
    year: '21 Batch · Dec 2022',
    unit: 'Computer Architecture',
    layoutTag: 'Text MCQ',
    text: 'The “volatile memory” is a type of memory:',
    opts: [
      'That would lose its content when the power is interrupted',
      'That is used to store the initial startup software of a computer',
      'That would retain its content even if the power supply is interrupted',
      'That is used to store usernames and passwords',
      'Of which the contents are written at the time of manufacture',
    ],
    ans: 0,
    exp: 'Volatile memory (such as RAM) requires continuous power and loses its stored contents when power is turned off.',
  },
  {
    id: 'cs22b21-q79',
    year: '21 Batch · Dec 2022',
    unit: 'Computer Architecture',
    layoutTag: 'Text MCQ',
    text: 'Which of the following is NOT an internal component of the Central Processing Unit?',
    opts: [
      'The control unit',
      'The Arithmetic and logic unit',
      'The Flag register',
      'Program Status Word register',
      'The power supply unit',
    ],
    ans: 4,
    exp: 'The power supply unit (PSU) is an external hardware component supplying electrical power to the system, not an internal component of the CPU.',
  },
  {
    id: 'cs22b21-q80',
    year: '21 Batch · Dec 2022',
    unit: 'Computer Architecture',
    layoutTag: 'Text MCQ',
    text: 'The memory sub-system in Processor A has a 16-bit address bus and 16-bit data bus. The memory sub-system of Processor B has a 16-bit address bus and an 8-bit data bus. Which of the following statement is NOT correct about the two processors?',
    opts: [
      'The maximum memory capacity of Processor A will be twice as that of Processor B',
      'The largest memory address in both processors will be the same',
      'The Processor A is likely to be able to read the memory faster than Processor B',
      'Internal registers of Processor A are likely to be 16-bit wide',
      'The clock speed of Processor A will be twice as fast as the clock speed of Processor B',
    ],
    ans: 4,
    exp: 'Bus widths do not determine CPU clock speed; having a 16-bit data bus instead of an 8-bit data bus does not mean Processor A runs at twice the clock frequency of Processor B.',
  },
  {
    id: 'cs22b21-q81',
    year: '21 Batch · Dec 2022',
    unit: 'Computer Architecture',
    layoutTag: 'Text MCQ',
    text: 'Which of the following is not an intended function of the general-purpose registers in a CPU?',
    opts: [
      'Store the address of the next instruction to be executed in the program',
      'To store intermediate outputs computed by the ALU',
      'To keep user data',
      'To store inputs to be used for ALU operations',
      'To function as operands for CPU instructions',
    ],
    ans: 0,
    exp: 'Storing the address of the next instruction to be executed is the dedicated role of the Program Counter (PC), a special-purpose register, not a general-purpose register.',
  },
  {
    id: 'cs22b21-q82',
    year: '21 Batch · Dec 2022',
    unit: 'Computer Architecture',
    layoutTag: 'Text MCQ',
    text: 'Which of the following is NOT an activity carried by the Bus Mater in a computer system?',
    opts: [
      'Drive the address bus of the system bus during a memory operation',
      'Drive the data bus of the system when reading from memory',
      'Drive the data bus of the system bus during a memory write',
      'Drive the control bus of the system during a memory operation',
      'Sample the data bus during a memory read operation',
    ],
    ans: 1,
    exp: 'During a memory read, the memory (bus slave) drives the data onto the data bus, and the bus master samples/reads it.',
  },
  {
    id: 'cs22b21-q83',
    year: '21 Batch · Dec 2022',
    unit: 'Computer Architecture',
    layoutTag: 'Text MCQ',
    text: 'Immediately after switching on power to a computer, its RAM will contain:',
    opts: [
      'The “Power On Self Test (POST)” software',
      'The “Basic Input Output Services (BIOS)” software',
      'The Operating system software',
      'System initialization software',
      'Random values',
    ],
    ans: 4,
    exp: 'RAM is volatile, so immediately after power-on it contains uninitialized random/garbage values (POST and BIOS reside in non-volatile ROM/flash).',
  },
  {
    id: 'cs22b21-q84',
    year: '21 Batch · Dec 2022',
    unit: 'Computer Architecture',
    layoutTag: 'Text MCQ',
    text: 'Running a Processor at a clock frequency higher than its rated value:',
    opts: [
      'Would make the processor to complete some of its tasks faster',
      'Would make the processor to consume more power',
      'Would make the processor to dissipate more heat',
      'Would result more wait-states in reading or writing to memory',
      'May result all the above',
    ],
    ans: 4,
    exp: 'Overclocking increases execution speed for CPU-bound tasks, increases power consumption and heat dissipation, and can require more memory wait-states.',
  },
  {
    id: 'cs22b21-q85',
    year: '21 Batch · Dec 2022',
    unit: 'Computer Architecture',
    layoutTag: 'Text MCQ',
    text: 'The OPCODE part of a CPU instruction would define:',
    opts: [
      'The nature of the operation carried by the instruction',
      'The type of operands needed for the instruction',
      'The length of the instruction',
      'Time (clock cycles) required to execute the instruction',
      'All of the above',
    ],
    ans: 4,
    exp: 'The opcode specifies the operation to perform, which in turn determines the expected operand types, instruction length, and execution cycle count.',
  },
  {
    id: 'cs22b21-q86',
    year: '21 Batch · Dec 2022',
    unit: 'Computer Architecture',
    layoutTag: 'Text MCQ',
    text: 'Two different processors, Processor A and Processor B have 16-bit ALUs. Processor A has a 16-bit data bus, but on Processor B, the data bus is only 8-bit. Suppose these processors are executing CPU instructions that add two integer values ranging between -32000 and +32000. Which of the following statement is correct?',
    opts: [
      'Processor B will require more memory access cycles to complete the task',
      'Processor B will require more internal ALU operations to complete the task',
      'Processor B will not be able to add the two numbers in a single instruction',
      'All of the above statements are correct',
      'None of the above statements are correct',
    ],
    ans: 0,
    exp: 'Values in $[-32000, +32000]$ fit in 16-bit signed integers. Both processors have 16-bit ALUs, so both can add them in one ALU operation, but Processor B’s 8-bit data bus requires two memory accesses per 16-bit value.',
  },
  {
    id: 'cs22b21-q87',
    year: '21 Batch · Dec 2022',
    unit: 'Computer Architecture',
    layoutTag: 'Text MCQ',
    text: 'Consider the following activities that occur when transferring data through the system bus.\n\nA. Placing the address on the Address Bus\nB. Setting the READ signal on the Control Bus\nC. Reading the value on the Data Bus\n\nWhat would be the correct order of above activities in a memory read cycle?',
    opts: ['A, B, C', 'A, C, B', 'B, A, C', 'C, B, A', 'All happens at the same time'],
    ans: 0,
    exp: 'In a memory read cycle, the CPU first places the target address on the Address Bus (A), then asserts the READ signal on the Control Bus (B), and finally reads the returned data from the Data Bus (C).',
  },
  {
    id: 'cs22b21-q88',
    year: '21 Batch · Dec 2022',
    unit: 'Computer Architecture',
    layoutTag: 'Text MCQ',
    text: 'Which of the following is not a CPU internal operation common to ALL CPU instructions?',
    opts: [
      'Incrementing the program counter',
      'Fetching the instruction',
      'Decoding the instruction',
      'Executing the instruction',
      'Fetching operands',
    ],
    ans: 4,
    exp: 'Every instruction is fetched, decoded, executed, and advances the program counter, whereas some instructions (such as <code>NOP</code> or <code>HLT</code>) have no operands to fetch.',
  },
  {
    id: 'cs22b21-q89',
    year: '21 Batch · Dec 2022',
    unit: 'Computer Architecture',
    layoutTag: 'Text MCQ',
    text: 'Which of the following is NOT a task of the bus master in a System bus?',
    opts: [
      'Driving the Address Bus content',
      'Controlling signals on the Control-Bus',
      'Sending the reset signal during a system startup',
      'Reading or writing to the Data bus',
      'Distributing power to all bus-connected devices',
    ],
    ans: 4,
    exp: 'Power distribution is handled by the power supply/motherboard power rails, not by the bus master.',
  },
  {
    id: 'cs22b21-q90',
    year: '21 Batch · Dec 2022',
    unit: 'Computer Architecture',
    layoutTag: 'Text MCQ',
    text: 'The CPU A is a RISC processor that runs at 1 GHz clock speed. CPU B is a CISC processor that runs at 2 GHz clock speed. Which of the following statements is NOT correct regarding the two CPUs?',
    opts: [
      'CPU B is likely to have more instructions in its instruction set compared to CPU A',
      'Instructions in CPU A will be optimized for more common operations',
      'CPU B will have several instructions performing similar operations',
      'CPU A may require more instructions to complete certain tasks compared to CPU B',
      'CPU B will always be faster in performing a task due to its higher clock speed',
    ],
    ans: 4,
    exp: 'Clock speed alone does not guarantee faster execution: execution time also depends on instruction count and cycles per instruction (CPI), and CISC instructions often take multiple clock cycles.',
  },
];
