import type { PlaygroundQuestion } from '../types';

const FIG1_SHARED_CONTEXT =
  'Consider the flowchart in Fig. 1 to answer the next two questions. The algorithm takes as input first an integer $X$ and then a sequence of $M$ integers, one-by-one, each denoted by $Y$. The algorithm is expected to output the number of $Y$ integers (in the sequence of $M$ integers) that are greater than $X$. Two blanks **(P)** and **(Q)** are to be filled in.';

const UNIQUE_WORDS_SHARED_CONTEXT =
  'Consider the following algorithm to answer the next two questions. The algorithm is expected to take as input a list of words and output the number of unique (distinct) words in the input. `L` is an initially empty list. Two blanks **(R)** and **(S)** are to be filled in.';

const UNIQUE_WORDS_SHARED_CODE = `1.  Start
2.  Input the next word w; if no more inputs, go to Step 6
3.  If w is in L, _____(R)_____
4.  Append w to L
5.  _____(S)_____
6.  Output the number of words in L
7.  Stop`;

const QUEUE_EXPR_SHARED_CONTEXT =
  'Consider the following to answer the next eight questions.\n\nA queue is an abstract data type with a FIFO behaviour with data elements entering at the tail of the queue and data elements removed from the head of the queue.\n\nThe following Python implementation of a queue uses a list data structure that contains integer values and mathematical operators for addition (`+`), subtraction (`-`), multiplication (`*`), and integer division (`/`) to denote simple mathematical expressions that are evaluated left-to-right.\n\nAn example of a mathematical expression is `10+2*3/4-5` that evaluates to 4 left-to-right as `10+2*3/4-5 = 12*3/4-5 = 36/4-5 = 9-5 = 4`.\n\nFill the eight blanks (P), (Q), (R), (S), (T), (U), (V) and (W) in the following Python code and write them as answers to the next eight questions.';

const QUEUE_EXPR_SHARED_CODE = `queue = [0,0,0,0,0,0,0,0,0]
qsize = 9 # size of the queue
tail = 0 # initial index position of tail of the queue
head = 0 # index position of the head of the queue
qlength = 0 # current length of the queue
operators = {'+','-','*','/'} # set of mathematical operators
#----------------------------------
def enter(data):
    global queue
    global tail
    global qlength

    if _______(P)________:
        return("Queue is full")

    queue[tail] = data
    tail = _______(Q)________
    qlength = qlength + 1
    return True
#----------------------------------
def remove():
    global queue
    global tail
    global qlength

    if ______(R)________:
        return("Queue is empty")

    tail = ______(S)_______
    qlength = qlength - 1
    data = queue[head]

    # shift the data elements in queue forward
    for i ________(T)__________:
        queue[i] = queue[i+1]

    return data
#-------------------------------------------
def evaluate(operand1, operator, operand2):
    print(operand1, operator, operand2)

    if operator == '+':
        result = operand1 + operand2
    elif operator == '-':
        result = operand1 - operand2
    elif operator == '*':
        result = operand1 * operand2
    elif operator == '/':
        if __________(U)___________:
            return("Division by zero error")
        else:
            result = operand1 // operand2
    else:
        return("Unknown operator error")

    return result
#----------------------------------------
def evaluate_expression():
    global queue
    operand1 = remove()

    while qlength > 0:
        symbol = remove()
        # check for valid operator
        if _________(V)____________:
            operator = symbol
        else:
            return("Syntax error")

        operand2 = remove()
        result = ________(W)_________

        if (isinstance(result,int)):# check if result is int
            operand1 = result
        else:
            return("Expression evaluation failed")

    return result`;

const REVERSE_SHARED_CONTEXT =
  "Consider the following to answer the next five questions.\n\nThe Python function `reverse()` given below takes an array (a list) as input and returns it with the contents reversed. For example, for the input `['A', 'B', 'C', 'D']` it will return `['D', 'C', 'B', 'A']`.\n\nDetermine suitable code to fill the five blanks (J), (K), (L), (M) and (N) in the following Python code and write them as answers to the next five questions.";

const REVERSE_SHARED_CODE = `def reverse(data):
    # compute length of the input array
    n = len(data)

    # compute half of length of the input array
    halfn = ______(J)_______

    # loop through the array contents
    for i _________(K)________:

        # do reversing by switching two characters at a time
        temp = ________(L)_________
        ____________(M)____________
        ____________(N)____________

    return data`;

const BIN2DEC_SHARED_CONTEXT =
  'Consider the following to answer the next five questions.\n\nThe Python function `bin2dec()` given below takes an array (a list) of 1 and 0 values that represents a binary number as input and returns the equivalent decimal value.\n\nFor example, for the input `[1, 0, 1, 0, 1]` it will return `21` (because $10101_2 = 21_{10}$).\n\nFill the five blanks (A), (B), (C), (D) and (E) in the following Python code and write them as answers to the next five questions.';

const BIN2DEC_SHARED_CODE = `def bin2dec(data):
    # compute length of the input array
    n = len(data)

    # initialize variables
    mult = _________(A)__________
    value = ________(B)__________

    # loop through the array contents
    for i _________(C)___________:
        value = _________(D)____________
        mult = __________(E)____________

    return value`;

const FINDMAX_SHARED_CONTEXT =
  'Consider the following to answer the next five questions.\n\nThe recursive Python function `findmax()` given below takes an array (a list) as the first argument and returns the index of the maximum value in the array. When the function is called initially, the second argument will be `0` (the starting index, which is the left end of the array) and the third argument will be the last index which is the right end of the array.\n\nFor example, for the input array `[4,9,7,1,5,2]`, the function can be called initially as `findmax([4,9,7,1,5,2], 0, 5)` and it will return `1`, as the index of max value `9` is `1`.\n\nFill the five blanks (V), (W), (X), (Y) and (Z) in the following Python code and write them as answers to the next five questions.';

const FINDMAX_SHARED_CODE = `def findmax(data, left, right):
    # find the middle index of the current array segment
    mid = __________(V)____________

    # if the left side of array segment has
    # more than one element, recursively call findmax
    if mid > left:
        left_idx = ________(W)___________
    else:
        left_idx = _________(X)___________

    # if the right side of the array segment has
    # more than one element, recursively call findmax
    if (mid + 1) < right:
        right_idx = __________(Y)___________
    else:
        right_idx = __________(Z)___________

    # return the index position having the larger value
    if data[left_idx] > data[right_idx]:
        return left_idx
    else:
        return right_idx`;

const YEAR = '19 Batch · Sep 2020';

export const CS1033_2020_QUESTIONS: PlaygroundQuestion[] = [
  {
    id: 'cs20-q1',
    numberLabel: '1',
    year: YEAR,
    unit: 'Algorithms & Flowcharts',
    layoutTag: 'Short Answer · Flowchart',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs20-fig1-group',
    sharedTitle: 'Flowchart — Fig. 1 (Q1–Q2)',
    sharedContext: FIG1_SHARED_CONTEXT,
    diagram: 'cs20-fig1',
    diagramLabel: 'Fig. 1 — Counting Y > X Flowchart',
    diagramAlt: 'Flowchart with blanks (P) and (Q) counting how many of M inputs Y exceed X',
    text: 'For the algorithm to work as expected, what should be in blank **(P)** in Fig. 1?',
    opts: [],
    ans: -1,
    exp: 'Answer: `k ← k + 1` (increment `k` by 1) — After each `Input Y`, the loop counter `k` must be incremented by 1 so the loop terminates once `k = M` integers have been read.',
  },
  {
    id: 'cs20-q2',
    numberLabel: '2',
    year: YEAR,
    unit: 'Algorithms & Flowcharts',
    layoutTag: 'Short Answer · Flowchart',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs20-fig1-group',
    sharedTitle: 'Flowchart — Fig. 1 (Q1–Q2)',
    sharedContext: FIG1_SHARED_CONTEXT,
    diagram: 'cs20-fig1',
    diagramLabel: 'Fig. 1 — Counting Y > X Flowchart',
    diagramAlt: 'Flowchart with blanks (P) and (Q) counting how many of M inputs Y exceed X',
    text: 'For the algorithm to work as expected, what should be in blank **(Q)** in Fig. 1?',
    opts: [],
    ans: -1,
    exp: 'Answer: `count ← count + 1` (increment `count` by 1) — Blank (Q) lies on the Yes (`Y`) branch of `Is Y > X ?`, so it increments `count` whenever the current input $Y$ is greater than $X$.',
  },
  {
    id: 'cs20-q3',
    numberLabel: '3',
    year: YEAR,
    unit: 'Algorithms & Problem Solving',
    layoutTag: 'Short Answer · Fill in the Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'For each of the next three questions, find the most suitable word or words to fill the blank.\n\nAn algorithm is a ________________ well-defined sequence of steps for solving a computational problem.',
    opts: [],
    ans: -1,
    exp: 'Answer: `finite` — An algorithm must consist of a finite sequence of well-defined steps that terminates after a finite number of operations.',
  },
  {
    id: 'cs20-q4',
    numberLabel: '4',
    year: YEAR,
    unit: 'Algorithms & Problem Solving',
    layoutTag: 'Short Answer · Fill in the Blank',
    kind: 'structured',
    marks: '1 mark',
    text: '_____________ development is often the most difficult step in the process of developing a program.',
    opts: [],
    ans: -1,
    exp: 'Answer: `Algorithm` — Algorithm development (designing the logical solution) is typically the most challenging step in program development.',
  },
  {
    id: 'cs20-q5',
    numberLabel: '5',
    year: YEAR,
    unit: 'Compilers & Languages',
    layoutTag: 'Short Answer · Fill in the Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'When compiling a program in the C language, ________________ errors in the program would prevent the generation of object code from the source code.',
    opts: [],
    ans: -1,
    exp: 'Answer: `syntax` — Syntax errors violate the grammar rules of C and stop the compiler from producing object code.',
  },
  {
    id: 'cs20-q6',
    numberLabel: '6',
    year: YEAR,
    unit: 'Compilers & Languages',
    layoutTag: 'Yes / No',
    text: 'Are there any programming languages that use both compilation and interpretation in translating source code into machine code before execution?',
    opts: ['Yes', 'No'],
    ans: 0,
    exp: 'Yes — Languages such as Java and Python first compile source code into intermediate bytecode, which is then interpreted (or JIT-compiled) by a virtual machine.',
  },
  {
    id: 'cs20-q7',
    numberLabel: '7',
    year: YEAR,
    unit: 'Algorithms & Pseudocode',
    layoutTag: 'Short Answer · Pseudocode',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs20-unique-words-group',
    sharedTitle: 'Unique Words Algorithm (Q7–Q8)',
    sharedContext: UNIQUE_WORDS_SHARED_CONTEXT,
    sharedCode: UNIQUE_WORDS_SHARED_CODE,
    text: 'In the above algorithm, what should be in the blank **(R)** for the algorithm to work as expected?',
    opts: [],
    ans: -1,
    exp: 'Answer: `go to Step 2` — If the word `w` is already in `L`, we skip Step 4 (appending `w` to `L`) and jump back to Step 2 to read the next word.',
  },
  {
    id: 'cs20-q8',
    numberLabel: '8',
    year: YEAR,
    unit: 'Algorithms & Pseudocode',
    layoutTag: 'Short Answer · Pseudocode',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs20-unique-words-group',
    sharedTitle: 'Unique Words Algorithm (Q7–Q8)',
    sharedContext: UNIQUE_WORDS_SHARED_CONTEXT,
    sharedCode: UNIQUE_WORDS_SHARED_CODE,
    text: 'In the above algorithm, what should be in the blank **(S)** for the algorithm to work as expected?',
    opts: [],
    ans: -1,
    exp: 'Answer: `go to Step 2` — After appending a new distinct word `w` to `L` in Step 4, control loops back to Step 2 to read the next input word.',
  },
  {
    id: 'cs20-q9',
    numberLabel: '9',
    year: YEAR,
    unit: 'Python Types & Expressions',
    layoutTag: 'MCQ · Code Output',
    text: 'What will be the output of the following Python code?',
    code: 'type(len(str(0xab))* "127.8")',
    opts: ["<class 'int'>", "<class 'str'>", "<class 'float'>", 'None of the above'],
    ans: 1,
    exp: "`0xab` is $171_{10}$, so `str(0xab)` is `'171'` and `len('171')` is `3`. Multiplying an integer by a string (`3 * \"127.8\"`) repeats the string, producing `'127.8127.8127.8'`, whose type is `<class 'str'>`.",
  },
  {
    id: 'cs20-q10',
    numberLabel: '10',
    year: YEAR,
    unit: 'Python Types & Expressions',
    layoutTag: 'MCQ · Code Output',
    text: 'What will be the output of the following Python code?',
    code: 'print((10.0//3)**int(0.3))',
    opts: ['1.0', '3.0', '1', 'None of the above'],
    ans: 0,
    exp: '`10.0 // 3` evaluates to `3.0` (a `float`), and `int(0.3)` evaluates to `0`. Raising a float to the power `0` gives `3.0 ** 0 = 1.0`.',
  },
  {
    id: 'cs20-q11',
    numberLabel: '11',
    year: YEAR,
    unit: 'Python Objects & Memory',
    layoutTag: 'MCQ · Statements',
    text: 'Consider the following statements about Python objects:\n\nI. An object’s memory address can be found by calling the built-in function `id()`\nII. An object’s identity will change when a variable is assigned to it.\nIII. An object can have multiple names.\nIV. The value of an integer object can be changed by assigning a new value.\n\nWhich of the above is/are **correct**?',
    opts: ['I only.', 'III only.', 'I and III only.', 'II and IV only.'],
    ans: 2,
    exp: 'Statements I and III are correct: `id()` returns an object’s identity (its memory address in CPython), and multiple variables can reference the same object. II is false because an object’s identity never changes; IV is false because `int` objects are immutable.',
  },
  {
    id: 'cs20-q12',
    numberLabel: '12',
    year: YEAR,
    unit: 'Python Lists',
    layoutTag: 'MCQ · Code Analysis',
    text: 'Consider the following Python code.\n\nWhich of the following is **correct** about the above 4 lines of code?',
    code: `a = "pqr"
b = [8, 3, a, [5, a], 2]
b[2] = "xyz"
b[3].append("abc")`,
    opts: [
      'Code will be executed without a problem.',
      'The third line has an error; there is no other error.',
      'The fourth line has an error; there is no other error.',
      'The third and fourth lines have errors.',
    ],
    ans: 0,
    exp: '`b` is a mutable list whose element `b[3]` is also a mutable list `[5, "pqr"]`. Reassigning `b[2] = "xyz"` and calling `b[3].append("abc")` are both valid, so all 4 lines execute without error.',
  },
  {
    id: 'cs20-q13',
    numberLabel: '13',
    year: YEAR,
    unit: 'Python Lists & Membership',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `a = "zxc"
b = ['zxc','qwe',[23,'mnb', 4.32], 'jkl']
c = 'mnb'
print(c in a or c in b)`,
    opts: [],
    ans: -1,
    exp: "Answer: `False` — `'mnb'` is not a substring of `'zxc'` (`c in a` is `False`), and `'mnb'` is inside a nested sublist rather than a top-level element of `b` (`c in b` is `False`), so `False or False` prints `False`.",
  },
  {
    id: 'cs20-q14',
    numberLabel: '14',
    year: YEAR,
    unit: 'Python Strings',
    layoutTag: 'Yes / No',
    text: 'Consider the following Python code.\n\nWill `p` be `"Mora"` after executing the above two lines of code?',
    code: `p = "mora"
p[0] = "M"`,
    opts: ['Yes', 'No'],
    ans: 1,
    exp: 'No — Python strings are immutable, so `p[0] = "M"` raises a `TypeError: \'str\' object does not support item assignment`.',
  },
  {
    id: 'cs20-q15',
    numberLabel: '15',
    year: YEAR,
    unit: 'Python Types & Expressions',
    layoutTag: 'MCQ · Code Analysis',
    text: 'Consider the following Python code.\n\nWhich of the following is **correct** about the above 3 lines of code?',
    code: `a = "Covid"
b = a + str(int(19.0))
c = 19 + a`,
    opts: [
      'Code will be executed without a problem.',
      'The second line has an error; there is no other error.',
      'The third line has an error; there is no other error.',
      'The second and third lines have errors.',
    ],
    ans: 2,
    exp: 'Line 2 is valid (`"Covid" + "19"` gives `"Covid19"`). Line 3 attempts `19 + "Covid"`, which raises a `TypeError` because an `int` and a `str` cannot be added with `+`.',
  },
  {
    id: 'cs20-q16',
    numberLabel: '16',
    year: YEAR,
    unit: 'Bitwise Operations',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the value of the following Python expression?',
    code: '(0xDE & ~(0o3) | (31 << 3))',
    opts: [],
    ans: -1,
    exp: 'Answer: `252` — `0xDE = 222 = 11011110_2`, `~(0o3) = ~3 = ...11111100_2`, so `0xDE & ~3 = 11011100_2 = 220`. Also `31 << 3 = 248 = 11111000_2`. Bitwise OR gives `11011100_2 | 11111000_2 = 11111100_2 = 252`.',
  },
  {
    id: 'cs20-q17',
    numberLabel: '17',
    year: YEAR,
    unit: 'Python Standard Library',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'If we import the `math` module in Python, we have access to math functions and constants. For example, `math.e` gives the mathematical constant $e = 2.718281828459045$ to available precision (it is the base of the natural logarithm) and `math.frexp(x)` returns the *mantissa* and *exponent* of `x` as the pair `(m, e)`, where `m` is a float and `e` is an integer such that `x == m * 2**e` exactly. Assuming we have imported the `math` module, what will be the output of the following Python code, if `math.frexp(math.e)` returns the value of `m` as `0.6795704571147613`?',
    code: `m, e = math.frexp(math.e)
// m gets the value 0.6795704571147613
print(e)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `2` — Since $m = 0.6795704571147613$ and $m \\times 2^2 = 0.6795704571147613 \\times 4 = 2.718281828459045 = e$, the exponent `e` is `2`.',
  },
  {
    id: 'cs20-q18',
    numberLabel: '18',
    year: YEAR,
    unit: 'Python Lists',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code, if the input is “we he me she”?',
    code: `s = input('Enter your input: ').split()
s.remove('me')
del s[2]
s.append('be')
s.sort()
print(s)`,
    opts: [],
    ans: -1,
    exp: "Answer: `['be', 'he', 'we']` — `split()` gives `['we', 'he', 'me', 'she']`; `remove('me')` gives `['we', 'he', 'she']`; `del s[2]` removes `'she'` leaving `['we', 'he']`; `append('be')` gives `['we', 'he', 'be']`; `sort()` sorts alphabetically to `['be', 'he', 'we']`.",
  },
  {
    id: 'cs20-q19',
    numberLabel: '19',
    year: YEAR,
    unit: 'File Handling',
    layoutTag: 'MCQ · Statements',
    text: 'The objective of the following Python code is to read a file and display its contents on screen.\n\nConsider the following statements about the above Python code:\nI. The code will execute correctly (the objective will be achieved).\nII. As a good programming practice, code must be added to close the file.\nIII. The code will not work due to one or more errors in it.\n\nWhich of the above statements is/are **correct** about the given Python code?',
    code: `with open('foo.txt', 'r') as infile:
    for line in infile:
        print(line , end="")`,
    opts: ['I only', 'I and II only', 'III only', 'II and III only'],
    ans: 0,
    exp: 'Statement I only is correct. Using `with open(...)` automatically closes the file when the block exits, so adding an explicit `close()` (Statement II) is unnecessary.',
  },
  {
    id: 'cs20-q20',
    numberLabel: '20',
    year: YEAR,
    unit: 'Exception Handling',
    layoutTag: 'Short Answer · Fill in the Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'Consider the following Python function, with line numbers (not part of the code) shown on the left. The function is expected to divide `x` by `y` and display the result on screen.\n\nWhat should fill the blank after `except` on line 4 to make it work?',
    code: `1    def divide(x, y):
2        try:
3            result = x / y
4        except _____________:
5            print('division by zero!')
6        else:
7            print('result=', result)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `ZeroDivisionError` — Dividing by zero in Python raises `ZeroDivisionError`, which must be caught in the `except` clause.',
  },
  {
    id: 'cs20-q21',
    numberLabel: '21',
    year: YEAR,
    unit: 'Python Syntax & Control Flow',
    layoutTag: 'MCQ · Code Analysis',
    text: 'Consider the following Python code.\n\nWhich of the following is **correct** about the code above? Select the most suitable choice.',
    code: `p = int(input('Enter an integer between 1 and 100: '))
q = int(input('Enter an integer between 25 and 50: '))
if (p > q) then:
    p = p / q
else:
    p = q`,
    opts: [
      'One type of exception could occur at run-time',
      'More than one type of exception could occur at run-time',
      'The code has a syntax error',
      'None of the above',
    ],
    ans: 2,
    exp: 'Python does not use the keyword `then` in `if` statements. `if (p > q) then:` causes a `SyntaxError`.',
  },
  {
    id: 'cs20-q22',
    numberLabel: '22',
    year: YEAR,
    unit: 'Control Flow',
    layoutTag: 'MCQ · Code Output',
    text: 'What will be the output of the following Python code, if the input is `‘80’`?',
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
    opts: ['50.0', '60.0', '70.0', '80.0'],
    ans: 2,
    exp: 'With `x = 80.0`, `x >= 50.0` is True, so `k = 80.0 / 2 = 40.0`. Neither `x > 100` nor `k == 100` is True, so the inner `else` runs: `k = 40.0 + 30 = 70.0`.',
  },
  {
    id: 'cs20-q23',
    numberLabel: '23',
    year: YEAR,
    unit: 'Floating-Point Representation',
    layoutTag: 'Yes / No',
    text: 'Consider the following Python code.\n\nWill the output of the above be `True`?',
    code: 'print(0.1 + 0.1 + 0.1 == 0.3)',
    opts: ['Yes', 'No'],
    ans: 1,
    exp: 'No — Because `0.1` cannot be represented exactly in binary floating-point, `0.1 + 0.1 + 0.1` evaluates to `0.30000000000000004`, which is not equal to `0.3`, so it prints `False`.',
  },
  {
    id: 'cs20-q24',
    numberLabel: '24',
    year: YEAR,
    unit: 'Number Systems',
    layoutTag: 'Yes / No',
    text: "An integer $N$ is represented in 8-bit two's complement notation as $11010110_2$. Will the correct decimal value of $N$ be $-42_{10}$?",
    opts: ['Yes', 'No'],
    ans: 0,
    exp: 'Yes — The sign bit is 1 (negative). Inverting the bits gives $00101001_2$ and adding 1 gives $00101010_2 = 32 + 8 + 2 = 42$, so $N = -42_{10}$.',
  },
  {
    id: 'cs20-q25',
    numberLabel: '25',
    year: YEAR,
    unit: 'Number Systems',
    layoutTag: 'Yes / No',
    text: "Will the **6-bit** two's complement representation for $-23_{10}$ be $101011_2$?",
    opts: ['Yes', 'No'],
    ans: 1,
    exp: 'No — In 6 bits, $+23_{10} = 010111_2$. Inverting gives $101000_2$ and adding 1 gives $101001_2$ (whereas $101011_2$ represents $-21_{10}$).',
  },
  {
    id: 'cs20-q26',
    numberLabel: '26',
    year: YEAR,
    unit: 'Floating-Point Representation',
    layoutTag: 'Short Answer · Number Systems',
    kind: 'structured',
    marks: '1 mark',
    text: 'How will the number $0.000453987216_{10}$ be represented in a decimal floating-point notation which has a 6-digit mantissa, the decimal point after the third digit from left and 10 as the base for the exponent?',
    opts: [],
    ans: -1,
    exp: 'Answer: `453.987 × 10^-6` — Shifting the decimal point 6 places to the right places it after the third significant digit (`453.987216 × 10^-6`); keeping a 6-digit mantissa gives $453.987 \\times 10^{-6}$.',
  },
  {
    id: 'cs20-q27',
    numberLabel: '27',
    year: YEAR,
    unit: 'Floating-Point Representation',
    layoutTag: 'Short Answer · IEEE 754',
    kind: 'structured',
    marks: '1 mark',
    text: 'The IEEE single-precision format for floating-point representation uses 32 bits, which is divided as follows: sign → 1 bit, mantissa → 23 bits and exponent → 8 bits. If the decimal number $35.1875_{10}$ is represented in this format, what will be the correct mantissa? You may omit any trailing zeros in your answer (i.e., no need to write insignificant 0 digits).',
    opts: [],
    ans: -1,
    exp: 'Answer: `000110011` — $35_{10} = 100011_2$ and $0.1875_{10} = \\frac{3}{16} = 0.0011_2$, so $35.1875_{10} = 100011.0011_2 = 1.000110011_2 \\times 2^5$. Dropping the implicit leading 1 gives the mantissa `000110011`.',
  },
  {
    id: 'cs20-q28',
    numberLabel: '28',
    year: YEAR,
    unit: 'Unicode & Strings',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: "In newer Python versions, the function `unichr()` is not available; instead, `chr()` provides the same functionality and `chr(i)` returns the string representing a character whose Unicode code point is the integer `i`. For example, `chr(97)` returns the string `'a'`, `chr(3461)` returns the string with the Sinhala character `'අ'` and `chr(2994)` returns the string with the Tamil character `'ல'`.\n\nWhat will be the output of the following code?",
    code: 'print( chr(0x0D85) + chr(0x0BB2) )',
    opts: [],
    ans: -1,
    exp: "Answer: `අல` — `0x0D85` is $13 \\times 256 + 8 \\times 16 + 5 = 3461$ (`'අ'`) and `0x0BB2` is $11 \\times 256 + 11 \\times 16 + 2 = 2994$ (`'ல'`). Concatenating them outputs `අல`.",
  },
  {
    id: 'cs20-q29',
    numberLabel: '29',
    year: YEAR,
    unit: 'Loops',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `a=0
for b in range(-100,10,10):
    for c in range(-2,2):
        a += c
print (a)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `-22` — `range(-100, 10, 10)` has 11 values (`-100, -90, ..., 0`). For each iteration, `c` takes `-2, -1, 0, 1`, whose sum is `-2`. Thus `a = 11 × (-2) = -22`.',
  },
  {
    id: 'cs20-q30',
    numberLabel: '30',
    year: YEAR,
    unit: 'Loops',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `count = 10
sum = 2
while (count < 10):
    sum = sum + 1
    count += 2
else:
    sum = sum + 10
sum = sum + 10
print (sum)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `22` — The `while` condition `10 < 10` is immediately `False`, so the loop finishes normally (without `break`) and its `else` block runs (`sum = 2 + 10 = 12`). Then `sum = sum + 10` gives `22`.',
  },
  {
    id: 'cs20-q31',
    numberLabel: '31',
    year: YEAR,
    unit: 'Loops',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `i = 0
while i < 5:
    i += 1
    break
else:
    i += 2
print(i)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `1` — On the first iteration, `i` becomes `1` and `break` exits the loop, skipping the `else` block. `print(i)` outputs `1`.',
  },
  {
    id: 'cs20-q32',
    numberLabel: '32',
    year: YEAR,
    unit: 'Loops',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `x=0
p = 2
while (p < 7):
    q = 2
    while (q < p):
        if not(p%q): q = p
        q += 1
    if (q > p) : x += p
    p += 1
print(x)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `10` — When `p` has a divisor `q < p`, `q` is set to `p` and then incremented to `p + 1`, making `q > p` true and adding composite `p` to `x`. For `p` in `2..6`, the composite numbers are `4` and `6`, so `x = 4 + 6 = 10`.',
  },
  {
    id: 'cs20-q33',
    numberLabel: '33',
    year: YEAR,
    unit: 'Loops',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `a = 0
for i in range(10):
    if i%2 == 0 : continue
    a += i
print (a)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `25` — Even numbers are skipped via `continue`, so `a` sums the odd integers from 0 to 9: $1 + 3 + 5 + 7 + 9 = 25$.',
  },
  {
    id: 'cs20-q34',
    numberLabel: '34',
    year: YEAR,
    unit: 'Loops',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `a=0
i=0
while (i < 2):
    i += 1
    j = 0
    while (j < 3):
        j += 1
        if i == 2 : break
        a += j
print (a)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `6` — When `i = 1`, `j` runs through `1, 2, 3` and `a` becomes $1 + 2 + 3 = 6$. When `i = 2`, the inner loop breaks immediately before adding `j`, so `a` remains `6`.',
  },
  {
    id: 'cs20-q35',
    numberLabel: '35',
    year: YEAR,
    unit: 'Loops',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `a=0
i=0
for i in range(10,2):
    a += 1
else: a += 3
print (a)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `3` — `range(10, 2)` is empty (default step is `+1`), so the loop body never executes, the `else` clause runs (`a += 3`), and `3` is printed.',
  },
  {
    id: 'cs20-q36',
    numberLabel: '36',
    year: YEAR,
    unit: 'Loops',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `for i in range(1,6):
    for j in range(0,i):
        if i!=3: continue
        print("*",end="")
    if i!=3: continue
    print("")`,
    opts: [],
    ans: -1,
    exp: 'Answer: `***` — Both `continue` statements skip all printing whenever `i != 3`. When `i == 3`, `j` takes `0, 1, 2`, printing `*` three times on one line followed by a newline.',
  },
  {
    id: 'cs20-q37',
    numberLabel: '37',
    year: YEAR,
    unit: 'Loops',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `i = 90
while (i < 100):
    j = 2
    while (j <= (i/j)):
        if not(i%j): break
        j += 1
    if (j > i/j) : print(i)
    i += 1`,
    opts: [],
    ans: -1,
    exp: 'Answer: `97` — The code tests each integer `i` from 90 to 99 for primality by checking divisors `j` up to $\\sqrt{i}$. The only prime number between 90 and 99 is `97`.',
  },
  {
    id: 'cs20-q38',
    numberLabel: '38',
    year: YEAR,
    unit: 'Python Lists & Slicing',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `list = ['a', 'b', 'c', 'd', 'e', 'f', 'g' ]
list[-3] = 'x'
print (list[3:-3])`,
    opts: [],
    ans: -1,
    exp: "Answer: `['d']` — `list[-3]` is index 4 (`'e'`), which is changed to `'x'`. The slice `list[3:-3]` is `list[3:4]`, which contains only `['d']`.",
  },
  {
    id: 'cs20-q39',
    numberLabel: '39',
    year: YEAR,
    unit: 'Python Strings & Indexing',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `x = "Computer Science and Engineering"
print ('B' + x[-5] + x[9] + x[5])`,
    opts: [],
    ans: -1,
    exp: "Answer: `BeSt` — In `\"Computer Science and Engineering\"`, `x[-5]` is `'e'`, `x[9]` is `'S'`, and `x[5]` is `'t'`, so `'B' + 'e' + 'S' + 't'` outputs `BeSt`.",
  },
  {
    id: 'cs20-q40',
    numberLabel: '40',
    year: YEAR,
    unit: 'Python Lists & Loops',
    layoutTag: 'MCQ · Code Output',
    text: 'What will be the output of the following Python code?',
    code: `numList = [1,2,4,6,8,3,4,2,1]
myList = []
for i in numList:
    if not(i%2==0):
        myList.append(i)
print(myList)`,
    opts: ['[1, 3, 1]', '[1, 3]', '[2, 4, 6, 8]', 'Code will not execute.'],
    ans: 0,
    exp: 'The loop appends every odd element (`not(i%2==0)`) from `numList` in order, including duplicates: `[1, 3, 1]`.',
  },
  {
    id: 'cs20-q41',
    numberLabel: '41',
    year: YEAR,
    unit: 'Python Data Types',
    layoutTag: 'MCQ · Code Output',
    text: 'What will be the output of the following Python code?',
    code: `i = 3
j = 5
k = 1 + complex(i, j)
print(k)`,
    opts: ['(4+5j)', '(3+5j)', '(1+3+5j)', '(8j)'],
    ans: 0,
    exp: '`complex(3, 5)` creates `(3+5j)`. Adding `1` adds to the real part, giving `(4+5j)`.',
  },
  {
    id: 'cs20-q42',
    numberLabel: '42',
    year: YEAR,
    unit: 'Python Objects & Memory',
    layoutTag: 'MCQ · Concept',
    text: 'What is **not correct** about the value returned by the `id()` function in Python?',
    opts: [
      'The `id()` function will return an integer value.',
      'The value returned by the `id()` function is guaranteed to be unique.',
      'The `id()` function may return the same value for two objects.',
      'The `id()` function may return two different values for the same object during the lifetime of the object.',
    ],
    ans: 3,
    exp: "An object's `id()` is guaranteed to be constant throughout its entire lifetime, so (d) is not correct. (Two objects with non-overlapping lifetimes may reuse the same `id()`.)",
  },
  {
    id: 'cs20-q43',
    numberLabel: '43',
    year: YEAR,
    unit: 'Functions & Scope',
    layoutTag: 'MCQ · Code Output',
    text: 'What will be the output of the following Python code?',
    code: `def myFunc( a ):
    a=100
    return
x=10
myFunc(x)
print(x)`,
    opts: ['10', '100', '110', '[10,100]'],
    ans: 0,
    exp: 'Rebinding the local parameter `a = 100` inside `myFunc` does not modify the caller’s variable `x`, so `print(x)` outputs `10`.',
  },
  {
    id: 'cs20-q44',
    numberLabel: '44',
    year: YEAR,
    unit: 'Functions & Arguments',
    layoutTag: 'MCQ · Code Analysis',
    text: 'What will be the output of the following Python code?',
    code: `def printme(a, b = "Moratuwa", c = "University"):
    print(a,b,c)
    return
printme(c = "Campus")`,
    opts: [
      'Will print “Moratuwa University”.',
      'Will print “Moratuwa Campus”.',
      'Code will execute but will exit with an error.',
      'Code will not execute due to syntax error.',
    ],
    ans: 2,
    exp: 'The function definition is syntactically valid, so the code starts executing, but calling `printme(c = "Campus")` omits the required positional argument `a`, raising a `TypeError` at runtime.',
  },
  {
    id: 'cs20-q45',
    numberLabel: '45',
    year: YEAR,
    unit: 'Functions & Scope',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `a = 100
def sum(arg1, arg2 = 10):
    global a
    a += arg1 + arg2
    return
sum(a)
print(a)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `210` — `sum(a)` passes `arg1 = 100` and uses default `arg2 = 10`. Because `global a` is declared, `a += 100 + 10` updates global `a` to `210`.',
  },
  {
    id: 'cs20-q46',
    numberLabel: '46',
    year: YEAR,
    unit: 'Functions & Arguments',
    layoutTag: 'MCQ · Code Output',
    text: 'What will be the output of the following Python code?',
    code: `def myFunc(p = 10, *q):
    for a in q:
        p *= a
    return p
print (myFunc() + myFunc(2,3,4))`,
    opts: [
      'Will print 250.',
      'Will print 34.',
      'Code will execute but will exit with an error.',
      'Code will not execute due to syntax error.',
    ],
    ans: 1,
    exp: '`myFunc()` uses default `p = 10` and empty `q = ()`, returning `10`. `myFunc(2, 3, 4)` sets `p = 2` and `q = (3, 4)`, returning `2 * 3 * 4 = 24`. Their sum is `10 + 24 = 34`.',
  },
  {
    id: 'cs20-q47',
    numberLabel: '47',
    year: YEAR,
    unit: 'String Formatting',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: 'print ("%x%x%x%x%x" % (15,10,12,14,11))',
    opts: [],
    ans: -1,
    exp: 'Answer: `faceb` — `%x` formats integers in lowercase hexadecimal: `15 → f`, `10 → a`, `12 → c`, `14 → e`, `11 → b`, producing `faceb`.',
  },
  {
    id: 'cs20-q48',
    numberLabel: '48',
    year: YEAR,
    unit: 'Python Lists & Slicing',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `x = [1, 5, 1, 2, 8, 6, 2]
del x[2:-2]
y = 1
for i in x: y *= i
print(y)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `60` — `del x[2:-2]` removes elements at indices 2, 3, 4 (`1, 2, 8`), leaving `x = [1, 5, 6, 2]`. The product is $1 \\times 5 \\times 6 \\times 2 = 60$.',
  },
  {
    id: 'cs20-q49',
    numberLabel: '49',
    year: YEAR,
    unit: 'Functions & Documentation',
    layoutTag: 'MCQ · Concept',
    text: 'What is **not correct** about the “docstring” in a Python function?',
    opts: [
      'It is optional.',
      'It can be used to provide details about the function.',
      'It is where we define all the string variables used in the function.',
      'It can be used by programmers to understand the function.',
    ],
    ans: 2,
    exp: 'A docstring is an optional string literal at the start of a function used to document its purpose and usage—it is not where string variables are defined.',
  },
  {
    id: 'cs20-q50',
    numberLabel: '50',
    year: YEAR,
    unit: 'Python Strings',
    layoutTag: 'MCQ · Code Analysis',
    text: 'What will be the output of the following Python code?',
    code: `a = "BSC"
a[0] = 'C'
a[2] = 'E'
print(a)`,
    opts: [
      'Will print “CSE”.',
      'Will print “BSC”.',
      'Code will execute but will exit with an error.',
      'Code will not execute due to syntax error.',
    ],
    ans: 2,
    exp: 'Strings are immutable in Python. The code is syntactically valid, so it begins executing and then exits with a `TypeError` on `a[0] = \'C\'`.',
  },
  {
    id: 'cs20-q51',
    numberLabel: '51',
    year: YEAR,
    unit: 'Nested Lists',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `a = [[[1, 2], [3, 4]], [[5, 6], [7, 8]]]
print (a[1][1][0])`,
    opts: [],
    ans: -1,
    exp: 'Answer: `7` — `a[1]` is `[[5, 6], [7, 8]]`, `a[1][1]` is `[7, 8]`, and `a[1][1][0]` is `7`.',
  },
  {
    id: 'cs20-q52',
    numberLabel: '52',
    year: YEAR,
    unit: 'Functions & Scope',
    layoutTag: 'Short Answer · Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `a = 5
def mySwap(x, y):
    z = x
    x = y
    y = z
    return
b = 10
mySwap(a, b)
print(a - b)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `-5` — `mySwap` only swaps its local parameters `x` and `y`; `a` remains `5` and `b` remains `10`, so `a - b = 5 - 10 = -5`.',
  },
  {
    id: 'cs20-q53',
    numberLabel: '53',
    year: YEAR,
    unit: 'Data Structures · Queue',
    layoutTag: 'Short Answer · Code Completion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs20-queue-expr-group',
    sharedTitle: 'Queue Expression Evaluator (Q53–Q60)',
    sharedContext: QUEUE_EXPR_SHARED_CONTEXT,
    sharedCode: QUEUE_EXPR_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank **(P)**.',
    opts: [],
    ans: -1,
    exp: 'Answer: `qlength >= qsize` (or `qlength == qsize`) — Before inserting into `queue`, check whether the queue is already full.',
  },
  {
    id: 'cs20-q54',
    numberLabel: '54',
    year: YEAR,
    unit: 'Data Structures · Queue',
    layoutTag: 'Short Answer · Code Completion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs20-queue-expr-group',
    sharedTitle: 'Queue Expression Evaluator (Q53–Q60)',
    sharedContext: QUEUE_EXPR_SHARED_CONTEXT,
    sharedCode: QUEUE_EXPR_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank **(Q)**.',
    opts: [],
    ans: -1,
    exp: 'Answer: `tail + 1` — After placing `data` at `queue[tail]`, advance `tail` by 1 to the next free slot.',
  },
  {
    id: 'cs20-q55',
    numberLabel: '55',
    year: YEAR,
    unit: 'Data Structures · Queue',
    layoutTag: 'Short Answer · Code Completion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs20-queue-expr-group',
    sharedTitle: 'Queue Expression Evaluator (Q53–Q60)',
    sharedContext: QUEUE_EXPR_SHARED_CONTEXT,
    sharedCode: QUEUE_EXPR_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank **(R)**.',
    opts: [],
    ans: -1,
    exp: 'Answer: `qlength <= 0` (or `qlength == 0`) — Before removing an element from `queue`, check whether the queue is empty.',
  },
  {
    id: 'cs20-q56',
    numberLabel: '56',
    year: YEAR,
    unit: 'Data Structures · Queue',
    layoutTag: 'Short Answer · Code Completion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs20-queue-expr-group',
    sharedTitle: 'Queue Expression Evaluator (Q53–Q60)',
    sharedContext: QUEUE_EXPR_SHARED_CONTEXT,
    sharedCode: QUEUE_EXPR_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank **(S)**.',
    opts: [],
    ans: -1,
    exp: 'Answer: `tail - 1` — Because elements are shifted forward on removal, `tail` moves back by 1.',
  },
  {
    id: 'cs20-q57',
    numberLabel: '57',
    year: YEAR,
    unit: 'Data Structures · Queue',
    layoutTag: 'Short Answer · Code Completion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs20-queue-expr-group',
    sharedTitle: 'Queue Expression Evaluator (Q53–Q60)',
    sharedContext: QUEUE_EXPR_SHARED_CONTEXT,
    sharedCode: QUEUE_EXPR_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank **(T)**.',
    opts: [],
    ans: -1,
    exp: 'Answer: `in range(head, qlength)` (or `in range(qlength)`) — Since `qlength` has already been decremented by 1, shifting `queue[i] = queue[i+1]` for `i` in `0 .. qlength - 1` moves all remaining elements forward by one position.',
  },
  {
    id: 'cs20-q58',
    numberLabel: '58',
    year: YEAR,
    unit: 'Data Structures · Queue',
    layoutTag: 'Short Answer · Code Completion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs20-queue-expr-group',
    sharedTitle: 'Queue Expression Evaluator (Q53–Q60)',
    sharedContext: QUEUE_EXPR_SHARED_CONTEXT,
    sharedCode: QUEUE_EXPR_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank **(U)**.',
    opts: [],
    ans: -1,
    exp: 'Answer: `operand2 == 0` — Before performing integer division `operand1 // operand2`, check whether the divisor `operand2` is zero.',
  },
  {
    id: 'cs20-q59',
    numberLabel: '59',
    year: YEAR,
    unit: 'Data Structures · Queue',
    layoutTag: 'Short Answer · Code Completion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs20-queue-expr-group',
    sharedTitle: 'Queue Expression Evaluator (Q53–Q60)',
    sharedContext: QUEUE_EXPR_SHARED_CONTEXT,
    sharedCode: QUEUE_EXPR_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank **(V)**.',
    opts: [],
    ans: -1,
    exp: 'Answer: `symbol in operators` — Checks whether the dequeued `symbol` belongs to the `operators` set `{\'+\', \'-\', \'*\', \'/\'}`.',
  },
  {
    id: 'cs20-q60',
    numberLabel: '60',
    year: YEAR,
    unit: 'Data Structures · Queue',
    layoutTag: 'Short Answer · Code Completion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs20-queue-expr-group',
    sharedTitle: 'Queue Expression Evaluator (Q53–Q60)',
    sharedContext: QUEUE_EXPR_SHARED_CONTEXT,
    sharedCode: QUEUE_EXPR_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank **(W)**.',
    opts: [],
    ans: -1,
    exp: 'Answer: `evaluate(operand1, operator, operand2)` — Calls `evaluate()` with the current `operand1`, `operator`, and `operand2` to compute the intermediate result.',
  },
  {
    id: 'cs20-q61',
    numberLabel: '61',
    year: YEAR,
    unit: 'Algorithms · Array Reversal',
    layoutTag: 'Short Answer · Code Completion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs20-reverse-group',
    sharedTitle: 'Array Reversal — reverse() (Q61–Q65)',
    sharedContext: REVERSE_SHARED_CONTEXT,
    sharedCode: REVERSE_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank **(J)**.',
    opts: [],
    ans: -1,
    exp: 'Answer: `n // 2` — Integer division gives the number of symmetric pairs to swap.',
  },
  {
    id: 'cs20-q62',
    numberLabel: '62',
    year: YEAR,
    unit: 'Algorithms · Array Reversal',
    layoutTag: 'Short Answer · Code Completion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs20-reverse-group',
    sharedTitle: 'Array Reversal — reverse() (Q61–Q65)',
    sharedContext: REVERSE_SHARED_CONTEXT,
    sharedCode: REVERSE_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank **(K)**.',
    opts: [],
    ans: -1,
    exp: 'Answer: `in range(halfn)` — Iterates `i` from `0` to `halfn - 1` so each pair is swapped once.',
  },
  {
    id: 'cs20-q63',
    numberLabel: '63',
    year: YEAR,
    unit: 'Algorithms · Array Reversal',
    layoutTag: 'Short Answer · Code Completion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs20-reverse-group',
    sharedTitle: 'Array Reversal — reverse() (Q61–Q65)',
    sharedContext: REVERSE_SHARED_CONTEXT,
    sharedCode: REVERSE_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank **(L)**.',
    opts: [],
    ans: -1,
    exp: 'Answer: `data[i]` — Saves the left-side element in `temp` before overwriting `data[i]`.',
  },
  {
    id: 'cs20-q64',
    numberLabel: '64',
    year: YEAR,
    unit: 'Algorithms · Array Reversal',
    layoutTag: 'Short Answer · Code Completion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs20-reverse-group',
    sharedTitle: 'Array Reversal — reverse() (Q61–Q65)',
    sharedContext: REVERSE_SHARED_CONTEXT,
    sharedCode: REVERSE_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank **(M)**.',
    opts: [],
    ans: -1,
    exp: 'Answer: `data[i] = data[n - 1 - i]` (or `data[i] = data[-i - 1]`) — Copies the corresponding right-side element into position `i`.',
  },
  {
    id: 'cs20-q65',
    numberLabel: '65',
    year: YEAR,
    unit: 'Algorithms · Array Reversal',
    layoutTag: 'Short Answer · Code Completion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs20-reverse-group',
    sharedTitle: 'Array Reversal — reverse() (Q61–Q65)',
    sharedContext: REVERSE_SHARED_CONTEXT,
    sharedCode: REVERSE_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank **(N)**.',
    opts: [],
    ans: -1,
    exp: 'Answer: `data[n - 1 - i] = temp` (or `data[-i - 1] = temp`) — Places the saved left-side element into the mirrored right-side position.',
  },
  {
    id: 'cs20-q66',
    numberLabel: '66',
    year: YEAR,
    unit: 'Algorithms · Binary Conversion',
    layoutTag: 'Short Answer · Code Completion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs20-bin2dec-group',
    sharedTitle: 'Binary to Decimal — bin2dec() (Q66–Q70)',
    sharedContext: BIN2DEC_SHARED_CONTEXT,
    sharedCode: BIN2DEC_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank **(A)**.',
    opts: [],
    ans: -1,
    exp: 'Answer: `2**(n - 1)` (alternative: `n - 1` if using `2**mult` in (D)) — The most significant bit in an `n`-bit binary array has place value $2^{n-1}$.',
  },
  {
    id: 'cs20-q67',
    numberLabel: '67',
    year: YEAR,
    unit: 'Algorithms · Binary Conversion',
    layoutTag: 'Short Answer · Code Completion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs20-bin2dec-group',
    sharedTitle: 'Binary to Decimal — bin2dec() (Q66–Q70)',
    sharedContext: BIN2DEC_SHARED_CONTEXT,
    sharedCode: BIN2DEC_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank **(B)**.',
    opts: [],
    ans: -1,
    exp: 'Answer: `0` — Initializes the accumulated decimal value to `0`.',
  },
  {
    id: 'cs20-q68',
    numberLabel: '68',
    year: YEAR,
    unit: 'Algorithms · Binary Conversion',
    layoutTag: 'Short Answer · Code Completion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs20-bin2dec-group',
    sharedTitle: 'Binary to Decimal — bin2dec() (Q66–Q70)',
    sharedContext: BIN2DEC_SHARED_CONTEXT,
    sharedCode: BIN2DEC_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank **(C)**.',
    opts: [],
    ans: -1,
    exp: 'Answer: `in data` — Iterates through each bit `i` in `data` from left (MSB) to right (LSB).',
  },
  {
    id: 'cs20-q69',
    numberLabel: '69',
    year: YEAR,
    unit: 'Algorithms · Binary Conversion',
    layoutTag: 'Short Answer · Code Completion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs20-bin2dec-group',
    sharedTitle: 'Binary to Decimal — bin2dec() (Q66–Q70)',
    sharedContext: BIN2DEC_SHARED_CONTEXT,
    sharedCode: BIN2DEC_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank **(D)**.',
    opts: [],
    ans: -1,
    exp: 'Answer: `value + i * mult` (alternative: `value + i * 2**mult` if `mult` holds the exponent) — Adds the current bit multiplied by its place value.',
  },
  {
    id: 'cs20-q70',
    numberLabel: '70',
    year: YEAR,
    unit: 'Algorithms · Binary Conversion',
    layoutTag: 'Short Answer · Code Completion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs20-bin2dec-group',
    sharedTitle: 'Binary to Decimal — bin2dec() (Q66–Q70)',
    sharedContext: BIN2DEC_SHARED_CONTEXT,
    sharedCode: BIN2DEC_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank **(E)**.',
    opts: [],
    ans: -1,
    exp: 'Answer: `mult // 2` (alternative: `mult - 1` if `mult` holds the exponent) — Moves to the next lower power of 2.',
  },
  {
    id: 'cs20-q71',
    numberLabel: '71',
    year: YEAR,
    unit: 'Recursion · Divide and Conquer',
    layoutTag: 'Short Answer · Code Completion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs20-findmax-group',
    sharedTitle: 'Recursive Maximum Index — findmax() (Q71–Q75)',
    sharedContext: FINDMAX_SHARED_CONTEXT,
    sharedCode: FINDMAX_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank **(V)**.',
    opts: [],
    ans: -1,
    exp: 'Answer: `(left + right) // 2` — Computes the midpoint index of the current segment `[left, right]`.',
  },
  {
    id: 'cs20-q72',
    numberLabel: '72',
    year: YEAR,
    unit: 'Recursion · Divide and Conquer',
    layoutTag: 'Short Answer · Code Completion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs20-findmax-group',
    sharedTitle: 'Recursive Maximum Index — findmax() (Q71–Q75)',
    sharedContext: FINDMAX_SHARED_CONTEXT,
    sharedCode: FINDMAX_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank **(W)**.',
    opts: [],
    ans: -1,
    exp: 'Answer: `findmax(data, left, mid)` — Recursively finds the index of the maximum value in the left half `[left, mid]`.',
  },
  {
    id: 'cs20-q73',
    numberLabel: '73',
    year: YEAR,
    unit: 'Recursion · Divide and Conquer',
    layoutTag: 'Short Answer · Code Completion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs20-findmax-group',
    sharedTitle: 'Recursive Maximum Index — findmax() (Q71–Q75)',
    sharedContext: FINDMAX_SHARED_CONTEXT,
    sharedCode: FINDMAX_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank **(X)**.',
    opts: [],
    ans: -1,
    exp: 'Answer: `left` — Base case: when `mid == left`, the left half has only one element at index `left`.',
  },
  {
    id: 'cs20-q74',
    numberLabel: '74',
    year: YEAR,
    unit: 'Recursion · Divide and Conquer',
    layoutTag: 'Short Answer · Code Completion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs20-findmax-group',
    sharedTitle: 'Recursive Maximum Index — findmax() (Q71–Q75)',
    sharedContext: FINDMAX_SHARED_CONTEXT,
    sharedCode: FINDMAX_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank **(Y)**.',
    opts: [],
    ans: -1,
    exp: 'Answer: `findmax(data, mid + 1, right)` — Recursively finds the index of the maximum value in the right half `[mid + 1, right]`.',
  },
  {
    id: 'cs20-q75',
    numberLabel: '75',
    year: YEAR,
    unit: 'Recursion · Divide and Conquer',
    layoutTag: 'Short Answer · Code Completion',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs20-findmax-group',
    sharedTitle: 'Recursive Maximum Index — findmax() (Q71–Q75)',
    sharedContext: FINDMAX_SHARED_CONTEXT,
    sharedCode: FINDMAX_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank **(Z)**.',
    opts: [],
    ans: -1,
    exp: 'Answer: `right` — Base case: when `mid + 1 == right`, the right half has only one element at index `right`.',
  },
  {
    id: 'cs20-q76',
    numberLabel: '76',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Short Answer · Fill in the Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'The common set of communication pathways that interconnect different components inside a computer is called the ________________.',
    opts: [],
    ans: -1,
    exp: 'Answer: `system bus` — The system bus (address, data, and control buses) interconnects the CPU, memory, and I/O devices.',
  },
  {
    id: 'cs20-q77',
    numberLabel: '77',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Short Answer · Fill in the Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'The result of an arithmetic or logical operation carried by the CPU is always stored in a register referred to as ________________.',
    opts: [],
    ans: -1,
    exp: 'Answer: `accumulator` — In a classic accumulator-based CPU architecture, the ALU stores arithmetic and logic results in the accumulator register.',
  },
  {
    id: 'cs20-q78',
    numberLabel: '78',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Short Answer · Fill in the Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'Address of the next instruction to be executed is stored in a special register within the CPU referred to as the ________________.',
    opts: [],
    ans: -1,
    exp: 'Answer: `program counter` (or `instruction pointer`) — The program counter (PC) holds the memory address of the next instruction to fetch.',
  },
  {
    id: 'cs20-q79',
    numberLabel: '79',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Short Answer · Fill in the Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'The component in the CPU that is made of a collection of circuits capable in carrying out arithmetic and logical operation is referred to as the _________________.',
    opts: [],
    ans: -1,
    exp: 'Answer: `ALU` / `Arithmetic and Logic Unit` — The ALU performs arithmetic and bitwise/logical operations inside the CPU.',
  },
  {
    id: 'cs20-q80',
    numberLabel: '80',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Short Answer · Fill in the Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'The status of the last executed arithmetic or logical instruction within a CPU is available at the register known as ________________.',
    opts: [],
    ans: -1,
    exp: 'Answer: `flag register` (or `status register`) — The flag/status register holds condition flags such as zero, carry, sign, and overflow.',
  },
  {
    id: 'cs20-q81',
    numberLabel: '81',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Short Answer · Fill in the Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'Part of a CPU instruction that specifies the action / operation to be carried out is called the ________________.',
    opts: [],
    ans: -1,
    exp: 'Answer: `opcode` — The opcode (operation code) identifies the specific operation the CPU should execute.',
  },
  {
    id: 'cs20-q82',
    numberLabel: '82',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Short Answer · Fill in the Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'Part of a CPU instruction that specifies where relevant data can be found is known as the ________________.',
    opts: [],
    ans: -1,
    exp: 'Answer: `operands` (or `operand`) — The operand field specifies the data or the memory/register location of the data to be operated on.',
  },
  {
    id: 'cs20-q83',
    numberLabel: '83',
    year: YEAR,
    unit: 'Computer Hardware',
    layoutTag: 'Short Answer · Fill in the Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'The smallest unit that can be displayed in a graphic display unit (monitor) is known as a ________________.',
    opts: [],
    ans: -1,
    exp: 'Answer: `pixel` — A pixel (picture element) is the smallest addressable point on a display screen.',
  },
  {
    id: 'cs20-q84',
    numberLabel: '84',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Short Answer · Fill in the Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'The ability to load the next instruction before the current one completes its execution is referred to as ________________.',
    opts: [],
    ans: -1,
    exp: 'Answer: `pre-fetching` (or `instruction pre-fetching`) — Pre-fetching overlaps fetching the next instruction with executing the current one.',
  },
  {
    id: 'cs20-q85',
    numberLabel: '85',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'MCQ · Concept',
    text: 'Which of the following is **not** part of the system bus?',
    opts: ['Address bus', 'Power bus', 'Data bus', 'Control bus'],
    ans: 1,
    exp: 'The system bus consists of the Address bus, Data bus, and Control bus. Power bus is not part of the system bus.',
  },
  {
    id: 'cs20-q86',
    numberLabel: '86',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'MCQ · Concept',
    text: 'Instruction pipelining helps the CPU to',
    opts: [
      'Reduce the time required for execution of a single instruction',
      'Allow instructions to be executed without loading them into the CPU',
      'Reduce the average time required for execution of a group of instructions',
      'Have instructions capable of handling complex tasks',
    ],
    ans: 2,
    exp: 'Pipelining overlaps stages of multiple instructions, increasing throughput and reducing the average execution time per instruction across a group of instructions (though a single instruction’s latency is not reduced).',
  },
  {
    id: 'cs20-q87',
    numberLabel: '87',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'MCQ · Concept',
    text: 'Which of the following sequence is **correct** when writing data into the memory?',
    opts: [
      'Put Address on address bus, put Data on data bus, activate Write signal',
      'Activate Write signal, put Data on data bus, put Address on address bus',
      'Put Data on data bus, put Address on address bus, activate Write signal',
      'None of the above',
    ],
    ans: 0,
    exp: 'During a memory write cycle, the CPU first places the target address on the address bus, places the data on the data bus, and then activates the Write control signal.',
  },
  {
    id: 'cs20-q88',
    numberLabel: '88',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'MCQ · Concept',
    text: 'Which of the following is **not** a part of a typical instruction cycle?',
    opts: [
      'Fetching an instruction from the memory',
      'Decoding an instruction stored in the Instruction Register',
      'Incrementing the Instruction Pointer',
      'Incrementing the Accumulator',
    ],
    ans: 3,
    exp: 'A typical instruction cycle fetches the instruction, increments the Instruction Pointer (PC), and decodes/executes the instruction. Incrementing the Accumulator is not a standard part of every instruction cycle.',
  },
  {
    id: 'cs20-q89',
    numberLabel: '89',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'MCQ · Concept',
    text: 'Instruction pre-fetching is a technique to:',
    opts: [
      'Reduce the number of clock cycles required to complete each instruction',
      'Improve CPU throughput by overlapping fetching and execution of instructions',
      'Improve performance of frequently used instructions',
      'Reduce power consumption of a CPU',
    ],
    ans: 1,
    exp: 'Instruction pre-fetching improves CPU throughput by fetching the next instruction while the current instruction is being executed.',
  },
  {
    id: 'cs20-q90',
    numberLabel: '90',
    year: YEAR,
    unit: 'Embedded Systems',
    layoutTag: 'MCQ · Concept',
    text: 'The term “Arduino” refers to a',
    opts: [
      'Software utility used for programming computers',
      'High performance computer system',
      'Small computer built using a microcontroller',
      'Network of computers in a building',
    ],
    ans: 2,
    exp: 'Arduino is an open-source hardware/software platform centered on a small computer board built around a microcontroller.',
  },
];
