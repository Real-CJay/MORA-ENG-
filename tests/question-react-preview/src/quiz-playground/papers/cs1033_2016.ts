import type { PlaygroundQuestion } from '../types';

const YEAR = '15 Batch · June 2016';

const NUMBER_REP_NOTE =
  '<strong>Note on number representations:</strong> In Python, hexadecimal, octal and binary numbers are specified with the prefix <code>0x</code>, <code>0</code> and <code>0b</code>, respectively. For example, $19_{10}$ is represented in hexadecimal, octal and binary as <code>0x13</code>, <code>023</code> and <code>0b10011</code>, respectively.';

export const CS1033_2016_QUESTIONS: PlaygroundQuestion[] = [
  {
    id: 'cs16-q1',
    numberLabel: '1',
    year: YEAR,
    unit: 'Programming Basics',
    layoutTag: 'Short Answer · Fill in the blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'In some modern high-level languages, before execution, the source code is first converted into an intermediate code called ……………………… (fill the blank)',
    opts: [],
    ans: -1,
    exp: 'Answer: `bytecode` — Languages such as Python and Java compile source code into an intermediate representation called bytecode, which is then executed by a virtual machine.',
  },
  {
    id: 'cs16-q2',
    numberLabel: '2',
    year: YEAR,
    unit: 'Programming Basics',
    layoutTag: 'Short Answer · Fill in the blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'Today programs are coded using high-level languages by humans. But, before execution on a computer, such programs must be translated to ……………………… (fill the blank)',
    opts: [],
    ans: -1,
    exp: 'Answer: `machine code` — The CPU can only execute low-level binary instructions known as machine code (or machine language).',
  },
  {
    id: 'cs16-q3',
    numberLabel: '3',
    year: YEAR,
    unit: 'Algorithms & Flowcharts',
    layoutTag: 'Code Trace · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: 'What is the output of the following algorithm for the input <code>14 8 2 5 88 37 -1</code>?',
    code: `1.  Start
2.  M <- -1
3.  P <- next input
4.  If P = -1 , then go to step 7
5.  If P > M, then M <- P
6.  Go to step 3
7.  Output M
8.  Stop`,
    opts: [],
    ans: -1,
    exp: 'Answer: `88` — The algorithm reads inputs until the sentinel `-1` is encountered, updating `M` whenever `P > M`. Among `14, 8, 2, 5, 88, 37`, the maximum value is `88`.',
  },
  {
    id: 'cs16-q4',
    numberLabel: '4',
    year: YEAR,
    unit: 'Algorithms & Flowcharts',
    layoutTag: 'Flowchart · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: 'Consider the flowchart shown in Fig 1. Assume A is an array specified as <code>A={2, 0, 3, 0, 0, 5, 6}</code>, and array index starts at 0, that is <code>A[0]</code> is 2.<br><br>What is the output?',
    diagram: 'cs16-fig1',
    diagramLabel: 'Fig. 1',
    diagramAlt: 'Flowchart summing non-zero elements of array A for k from 0 to 6',
    opts: [],
    ans: -1,
    exp: 'Answer: `16` — For `k = 0, 1, ..., 6`, the flowchart skips elements where `A[k] = 0` and adds non-zero elements to `M`: $2 + 3 + 5 + 6 = 16$. When `k` becomes `7`, `k > 6` is true and it outputs `16`.',
  },
  {
    id: 'cs16-q5',
    numberLabel: '5',
    year: YEAR,
    unit: 'Python Basics',
    layoutTag: 'Code Output · MCQ',
    text: 'What will be the output of the following Python code?',
    code: `print type(200L)`,
    opts: ['200L', "<type 'long'>", "Letter 'L' printed 200 times", 'None of the above'],
    ans: 1,
    exp: "In Python 2, the `L` suffix denotes a `long` integer literal. Calling `type(200L)` returns `<type 'long'>`.",
  },
  {
    id: 'cs16-q6',
    numberLabel: '6',
    year: YEAR,
    unit: 'Python Basics',
    layoutTag: 'Code Output · MCQ',
    text: 'What will be the output of the following Python code?',
    code: `print 23 * float('1'+ str(len(''))) ** 1`,
    opts: ["'23.0'", "'230.0'", "'46.0'", 'None of the above'],
    ans: 3,
    exp: "`len('')` is `0`, `str(0)` is `'0'`, `'1' + '0'` is `'10'`, `float('10')` is `10.0`, `10.0 ** 1` is `10.0`, and `23 * 10.0` is `230.0` (a float, printed as `230.0` without quotes, not `'230.0'`). Hence None of the above.",
  },
  {
    id: 'cs16-q7',
    numberLabel: '7',
    year: YEAR,
    unit: 'Python Basics',
    layoutTag: 'Code Output · MCQ',
    text: 'What will be the output of the following Python code?',
    code: `print int(float(2*27)) + 45L`,
    opts: ['99L', '99.0', '5445L', 'None of the above'],
    ans: 3,
    exp: '`2*27` is `54`, `int(float(54))` is `54`, and `54 + 45L` evaluates to `99L`. In Python 2, `print 99L` prints `99` (without the `L` suffix), so None of the above matches.',
  },
  {
    id: 'cs16-q8',
    numberLabel: '8',
    year: YEAR,
    unit: 'Python Basics',
    layoutTag: 'Objects & Variables · MCQ',
    text: 'Consider the following Python code.<br><br>Which of the following is <strong>correct</strong> about the code above?',
    code: `a = b = 2
a = 5
b = 8`,
    opts: [
      '1 integer object is created',
      '2 integer objects are created',
      '3 integer objects are created',
      'None of the above',
    ],
    ans: 2,
    exp: 'Integers in Python are immutable. `a = b = 2` binds both names to the integer object `2`, `a = 5` binds `a` to a new integer object `5`, and `b = 8` binds `b` to a third integer object `8`.',
  },
  {
    id: 'cs16-q9',
    numberLabel: '9',
    year: YEAR,
    unit: 'Strings',
    layoutTag: 'Objects & Immutability · MCQ',
    text: 'Consider the following Python code.<br><br>The <code>replace(old, new)</code> method in string objects can be used to obtain a string with all the occurrences of the substring "old" replaced by the substring "new" of a given string. Which of the following is <strong>correct</strong> about the code above?',
    code: `x = "abcd"
y = x.replace("ab", "AB")`,
    opts: [
      "1 string object is created whose value is 'abcd'. It remains unchanged.",
      "2 string objects are created, the first one with value 'abcd' and the second with the value 'ABcd'. Both objects remain unchanged after creation.",
      "1 string object is created with value 'abcd' and it later gets changed into 'ABcd'.",
      "2 string objects are created. The first one with value 'abcd' and the second with value 'ABcd'. The first object later gets changed into 'ABcd'.",
    ],
    ans: 1,
    exp: "Strings in Python are immutable. `x = \"abcd\"` creates `'abcd'`, and `x.replace(\"ab\", \"AB\")` creates a new string object `'ABcd'` without modifying `'abcd'`.",
  },
  {
    id: 'cs16-q10',
    numberLabel: '10',
    year: YEAR,
    unit: 'Python Basics',
    layoutTag: 'Identifiers & Syntax · MCQ',
    text: 'Consider the following Python code.<br><br>Which of the following is <strong>correct</strong> about the above?',
    code: `firstVar = 4
2ndVar = 3 + firstVAR`,
    opts: [
      'Code will be executed; the result of the second line is an integer with value 7',
      'The second line has one error, on the left of the equal sign',
      'The second line has one error, on the right of the equal sign',
      'The second line has two errors, on the right and left of the equal sign',
    ],
    ans: 3,
    exp: 'On the left, `2ndVar` is an invalid identifier because variable names cannot start with a digit. On the right, `firstVAR` is undefined because Python identifiers are case-sensitive (`firstVar` was defined).',
  },
  {
    id: 'cs16-q11',
    numberLabel: '11',
    year: YEAR,
    unit: 'Operators & Bitwise',
    layoutTag: 'Code Output · Structured',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs16-numrep',
    sharedTitle: 'Number Representations Note (Q11–Q12)',
    sharedContext: NUMBER_REP_NOTE,
    text: 'What will be the output of the following Python code?',
    code: `print (~0 & 055) ^ (0xff >> 0b10)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `18` — `~0` is `-1` (all 1-bits), `055` (octal) is $5\\times 8 + 5 = 45$, so `~0 & 055` is `45` (`0b101101`). `0xff` is `255` and `0b10` is `2`, so `255 >> 2` is `63` (`0b111111`). Finally `45 ^ 63 = 0b010010 = 18`.',
  },
  {
    id: 'cs16-q12',
    numberLabel: '12',
    year: YEAR,
    unit: 'Operators & Bitwise',
    layoutTag: 'Code Output · Structured',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs16-numrep',
    sharedTitle: 'Number Representations Note (Q11–Q12)',
    sharedContext: NUMBER_REP_NOTE,
    text: 'What will be the output of the following Python code?',
    code: `print (0377 == 0xff) or not('b' in 'katubedda')`,
    opts: [],
    ans: -1,
    exp: "Answer: `True` — Octal `0377` equals $3\\times 64 + 7\\times 8 + 7 = 255$, which equals hexadecimal `0xff`. Thus `0377 == 0xff` is `True`, and `True or False` evaluates to `True`.",
  },
  {
    id: 'cs16-q13',
    numberLabel: '13',
    year: YEAR,
    unit: 'Operators & Expressions',
    layoutTag: 'Code Output · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: 'If we import the <code>math</code> module in our Python code, we have access to various math functions and constants. For example, <code>math.pi</code> gives the mathematical constant $\\pi = 3.141592\\dots$ to available precision. Assuming we have imported the math module, what will be the output of the following Python code?',
    code: `print ((73 % 15) // int(math.pi)) ** 0.5`,
    opts: [],
    ans: -1,
    exp: 'Answer: `2.0` — `73 % 15` is `13`, `int(math.pi)` is `3`, `13 // 3` is `4`, and `4 ** 0.5` is `2.0`.',
  },
  {
    id: 'cs16-q14',
    numberLabel: '14',
    year: YEAR,
    unit: 'Operators & Bitwise',
    layoutTag: 'Code Output · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `a = 37.2
b = 2.0
a //= b
print int(a) | int(b + float('4.0'))`,
    opts: [],
    ans: -1,
    exp: "Answer: `22` — `a //= b` sets `a` to `37.2 // 2.0 = 18.0`, so `int(a)` is `18` (`0b10010`). `int(b + float('4.0'))` is `int(6.0) = 6` (`0b00110`). Bitwise OR: `0b10010 | 0b00110 = 0b10110 = 22`.",
  },
  {
    id: 'cs16-q15',
    numberLabel: '15',
    year: YEAR,
    unit: 'Input / Output',
    layoutTag: 'Code Output · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code, if the input is <code>[2 == 3]</code>?',
    code: `instring = input('Enter your input: ')
print instring`,
    opts: [],
    ans: -1,
    exp: 'Answer: `[False]` — In Python 2, `input()` evaluates the user input as a Python expression. `[2 == 3]` evaluates to the list `[False]`.',
  },
  {
    id: 'cs16-q16',
    numberLabel: '16',
    year: YEAR,
    unit: 'File I/O',
    layoutTag: 'Code Completion · MCQ',
    text: 'Consider the following Python code of 5 lines, with line numbers (not part of the code) shown on the left. The objective is to read a file and display its contents on screen.<br><br>What should fill the blank at line 5 to make the program complete?',
    code: `1    fobj = open('FileIn.txt', 'r')
2    s = fobj.read()              # Reading the input
3    print 'File content is:', s
4    print 'Done; exiting...'
5    ....................`,
    opts: ['fobj.exit()', 'fobj.write("exit")', 'fobj.close()', 'close(fobj)'],
    ans: 2,
    exp: 'An open file object in Python is closed using its `.close()` method: `fobj.close()`.',
  },
  {
    id: 'cs16-q17',
    numberLabel: '17',
    year: YEAR,
    unit: 'Control Flow',
    layoutTag: 'Concept · MCQ',
    text: 'The order in which individual statements of a program are executed is called ……………………… (fill the blank)',
    opts: ['control flow', 'algorithm', 'recursion', 'repetition'],
    ans: 0,
    exp: 'Control flow (or flow of control) is the order in which individual statements, instructions, or function calls of a program are executed.',
  },
  {
    id: 'cs16-q18',
    numberLabel: '18',
    year: YEAR,
    unit: 'Exceptions & Control Flow',
    layoutTag: 'Code Analysis · MCQ',
    text: 'Consider the following Python code.<br><br>Which of the following is/are <strong>correct</strong> about the code above?<br>I. The code does not have any syntax errors.<br>II. One type of exception could occur at run-time.<br>III. More than one type of exception could occur at run-time.',
    code: `m = int(raw_input('Enter an integer: '))
if (m < 100):
    n = 2000 / m
    m = m // 2
print 'n =' , n`,
    opts: ['I only', 'I and II only', 'I and III only', 'II only', 'III only'],
    ans: 2,
    exp: 'The code has valid Python 2 syntax (I is true). At run-time, multiple exception types can occur: `ValueError` if non-integer input is entered, `ZeroDivisionError` if `m == 0`, and `NameError` if `m >= 100` (since `n` is never assigned). Thus I and III are correct.',
  },
  {
    id: 'cs16-q19',
    numberLabel: '19',
    year: YEAR,
    unit: 'Control Flow',
    layoutTag: 'Code Output · MCQ',
    text: 'What will be the output of the following Python code, if the input is 101?',
    code: `x = int(raw_input('Enter x: '))
if (x > 100):
    k = x * 2
    if (x >= 200):
        k = k * 3
    elif (k < 300):
        k = k * 4
    else:
        k = k * 5
else:
    k = x * 3
print k`,
    opts: ['k = 303', 'k = 808', 'k = 606', 'k = 1010'],
    ans: 1,
    exp: 'For `x = 101`: `x > 100` is true, so `k = 101 * 2 = 202`. Next `x >= 200` is false, `elif (k < 300)` is true (`202 < 300`), so `k = 202 * 4 = 808`.',
  },
  {
    id: 'cs16-q20',
    numberLabel: '20',
    year: YEAR,
    unit: 'Strings & Encoding',
    layoutTag: 'Yes / No',
    text: "In Python, are Unicode literals written as strings prefixed with the 'u' or 'U' character?",
    opts: ['Yes', 'No'],
    ans: 0,
    exp: "Yes — In Python (specifically Python 2, and supported again in Python 3.3+), Unicode string literals are prefixed with `'u'` or `'U'` (e.g., `u'hello'`).",
  },
  {
    id: 'cs16-q21',
    numberLabel: '21',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'Two’s Complement · MCQ',
    text: 'An integer N is represented in 8-bit two\'s complement notation as $1001\\ 1100_2$. Which of the following is the <strong>correct</strong> decimal value of N?',
    opts: ['$156_{10}$', '$-100_{10}$', '$-132_{10}$', '$-156_{10}$'],
    ans: 1,
    exp: 'The MSB is 1, so the number is negative. Inverting all bits of `1001 1100` gives `0110 0011`, and adding 1 gives `0110 0100` $= 64 + 32 + 4 = 100$. Therefore the value is $-100_{10}$.',
  },
  {
    id: 'cs16-q22',
    numberLabel: '22',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'Two’s Complement · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: "What will be the 8-bit two's complement representation for $-15_{10}$?",
    opts: [],
    ans: -1,
    exp: 'Answer: `1111 0001` — $+15_{10}$ in 8-bit binary is `0000 1111`. Inverting gives `1111 0000`; adding 1 gives `1111 0001`.',
  },
  {
    id: 'cs16-q23',
    numberLabel: '23',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'Floating Point · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: 'How will the number $0.0456781239_{10}$ be represented in a decimal floating-point notation which has a 7-digit mantissa, the decimal point after the first digit from left and 10 as the base for the exponent?',
    opts: [],
    ans: -1,
    exp: 'Answer: `4.567812 × 10^-2` — Shifting the decimal point 2 places right gives $4.56781239 \\times 10^{-2}$. Truncating/rounding to a 7-digit mantissa gives $4.567812 \\times 10^{-2}$.',
  },
  {
    id: 'cs16-q24',
    numberLabel: '24',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'IEEE 754 · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: 'The IEEE single-precision format for floating-point representation uses 32 bits, which is divided as follows: sign → 1 bit, mantissa → 23 bits and exponent → 8 bits. If the decimal number $6.125_{10}$ is represented in this format, what will be the correct mantissa? You may omit the trailing zeros in your answer (i.e., no need to write insignificant 0 digits).',
    opts: [],
    ans: -1,
    exp: 'Answer: `10001` — $6.125_{10} = 110.001_2 = 1.10001_2 \\times 2^2$. Dropping the implicit leading `1.`, the stored mantissa bits (without trailing zeros) are `10001`.',
  },
  {
    id: 'cs16-q25',
    numberLabel: '25',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'Floating Point · Yes / No',
    text: 'Consider the following Python code.<br><br>Will the output of the above be always <code>True</code>?',
    code: `sum = 0
for i in range(10):
    sum += 0.1
print (sum == 1.0)`,
    opts: ['Yes', 'No'],
    ans: 1,
    exp: 'No — `0.1` cannot be represented exactly in binary floating-point. Adding `0.1` ten times yields `0.9999999999999999`, so `sum == 1.0` evaluates to `False`.',
  },
  {
    id: 'cs16-q26',
    numberLabel: '26',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'ASCII · Yes / No',
    text: "Can we say that the 8-bit ASCII representation of the digit (character) '5' is $0011\\ 0101_2$, considering the following interaction with the Python interpreter?",
    code: `>>> ord('0')
48
>>> ord('9')
57`,
    opts: ['Yes', 'No'],
    ans: 0,
    exp: "Yes — Since `ord('0') = 48`, `ord('5') = 48 + 5 = 53`. In 8-bit binary, $53_{10} = 32 + 16 + 4 + 1 = 0011\\ 0101_2$.",
  },
  {
    id: 'cs16-q27',
    numberLabel: '27',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'Storage Units · Yes / No',
    text: 'Suppose you buy new RAM and the packaging says its capacity is 4 GB. Does this mean it has a capacity of $4 \\times 2^{30}$ bytes?',
    opts: ['Yes', 'No'],
    ans: 1,
    exp: 'No — Under SI/IEC standards, `GB` (gigabyte) denotes $10^9$ bytes ($4 \\times 10^9$), whereas $2^{30}$ bytes is `GiB` (gibibyte).',
  },
  {
    id: 'cs16-q28',
    numberLabel: '28',
    year: YEAR,
    unit: 'Software Engineering',
    layoutTag: 'Concept · Yes / No',
    text: '"When a software engineering team is facing a wicked problem, a significant amount of early planning will be required": Is this true?',
    opts: ['Yes', 'No'],
    ans: 1,
    exp: 'No — Wicked problems have incomplete, changing, or contradictory requirements that are only understood as solutions are attempted, so heavy upfront planning is ineffective; iterative/agile approaches are used instead.',
  },
  {
    id: 'cs16-q29',
    numberLabel: '29',
    year: YEAR,
    unit: 'Loops',
    layoutTag: 'Code Output · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `x=0
for n in range(-100,1000,200):
    for m in range(4):
        x += m
print x`,
    opts: [],
    ans: -1,
    exp: 'Answer: `36` — `range(-100, 1000, 200)` produces 6 values (`-100, 100, 300, 500, 700, 900`). In each iteration, `for m in range(4)` adds $0 + 1 + 2 + 3 = 6$ to `x`. Total: $6 \\times 6 = 36$.',
  },
  {
    id: 'cs16-q30',
    numberLabel: '30',
    year: YEAR,
    unit: 'Loops',
    layoutTag: 'Code Output · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `count = 1
sum = 0
while count < 5:
    sum += count
    count += 1
else:
    sum += 10
sum += 10
print sum`,
    opts: [],
    ans: -1,
    exp: 'Answer: `30` — The loop adds $1 + 2 + 3 + 4 = 10$ to `sum`. Because the `while` loop terminates normally (without `break`), the `else` block executes (`sum` becomes `20`), and then `sum += 10` makes it `30`.',
  },
  {
    id: 'cs16-q31',
    numberLabel: '31',
    year: YEAR,
    unit: 'Loops',
    layoutTag: 'Code Output · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `i = 0
p = 0
while (i < 5):
    j = 0
    while (j < 5):
        if (i <= j): break
        p = p+j
        j = j + 1
    i = i + 1
print p`,
    opts: [],
    ans: -1,
    exp: 'Answer: `10` — For each `i` from `0` to `4`, the inner loop adds `j` while `j < i`: `i=0`: 0; `i=1`: `0`; `i=2`: `0+1 = 1`; `i=3`: `0+1+2 = 3`; `i=4`: `0+1+2+3 = 6`. Total `p = 0 + 0 + 1 + 3 + 6 = 10`.',
  },
  {
    id: 'cs16-q32',
    numberLabel: '32',
    year: YEAR,
    unit: 'Loops',
    layoutTag: 'Code Output · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `i = 0
p = 0
while (i < 5):
    j = 0
    while (j < 5):
        j = j + 1
        if (i <= j): continue
        p = p+j
    i = i + 1
print p`,
    opts: [],
    ans: -1,
    exp: 'Answer: `10` — `j` takes values `1` to `5`, and `p += j` runs only when `j < i`: `i=2`: `1`; `i=3`: `1+2 = 3`; `i=4`: `1+2+3 = 6`. Total `p = 1 + 3 + 6 = 10`.',
  },
  {
    id: 'cs16-q33',
    numberLabel: '33',
    year: YEAR,
    unit: 'Lists',
    layoutTag: 'Yes / No',
    text: 'Is the following a valid Python list?',
    code: `pList = [1, 2, 3, 4, 5, 6, 7,[8.1,8.2]]`,
    opts: ['Yes', 'No'],
    ans: 0,
    exp: 'Yes — Python lists are heterogeneous and can contain nested lists (here `[8.1, 8.2]`) alongside integers.',
  },
  {
    id: 'cs16-q34',
    numberLabel: '34',
    year: YEAR,
    unit: 'Lists',
    layoutTag: 'Code Output · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `list = [1, 2, 3, 4, 5, 6, 7, 8, 9]
list[5] = 5
print list[-5:5]`,
    opts: [],
    ans: -1,
    exp: 'Answer: `[5]` — After `list[5] = 5`, `list` is `[1, 2, 3, 4, 5, 5, 7, 8, 9]` (length 9). Index `-5` corresponds to `9 - 5 = 4`, so `list[-5:5]` is `list[4:5]`, which is `[5]`.',
  },
  {
    id: 'cs16-q35',
    numberLabel: '35',
    year: YEAR,
    unit: 'Strings',
    layoutTag: 'Code Output · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `c = "moratuwa university"
word = c[-4]+c[-2]
word += c[1:3]+c[0]
print word`,
    opts: [],
    ans: -1,
    exp: "Answer: `storm` — `c[-4]` is `'s'`, `c[-2]` is `'t'` (`word = 'st'`), `c[1:3]` is `'or'`, and `c[0]` is `'m'`. Concatenating gives `'storm'`.",
  },
  {
    id: 'cs16-q36',
    numberLabel: '36',
    year: YEAR,
    unit: 'Strings',
    layoutTag: 'Code Output · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `print '*'+ '*'*3`,
    opts: [],
    ans: -1,
    exp: "Answer: `****` — Multiplication `*` has higher precedence than `+`, so `'*'*3` evaluates to `'***'`, and `'*' + '***'` gives `'****'`.",
  },
  {
    id: 'cs16-q37',
    numberLabel: '37',
    year: YEAR,
    unit: 'Functions & Scope',
    layoutTag: 'Code Output · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `def myFunc( x ):
    x += 30
    return x
x = 20
myFunc(x)
print x`,
    opts: [],
    ans: -1,
    exp: 'Answer: `20` — Rebinding the local parameter `x` inside `myFunc` does not modify the global variable `x`, and the return value of `myFunc(x)` is discarded. Thus `print x` outputs `20`.',
  },
  {
    id: 'cs16-q38',
    numberLabel: '38',
    year: YEAR,
    unit: 'Functions & Scope',
    layoutTag: 'Code Output · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `def printname( fn = "L", sn = "D", ln = "Shanaka" ):
    ln = "Mathews"
    print fn,sn,ln
    return
printname("A")`,
    opts: [],
    ans: -1,
    exp: 'Answer: `A D Mathews` — `fn` is passed `"A"`, `sn` defaults to `"D"`, and `ln` is overwritten with `"Mathews"`. Python 2 `print fn,sn,ln` separates items with spaces: `A D Mathews`.',
  },
  {
    id: 'cs16-q39',
    numberLabel: '39',
    year: YEAR,
    unit: 'Functions & Scope',
    layoutTag: 'Code Output · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `d = "M"
def add( arg2 , arg1 = "U" ):
    global d
    d += arg2 + arg1
    return
add("o")
print d`,
    opts: [],
    ans: -1,
    exp: 'Answer: `MoU` — `add("o")` binds `arg2 = "o"` and uses default `arg1 = "U"`. Because `d` is declared `global`, `d += "o" + "U"` updates `d` from `"M"` to `"MoU"`.',
  },
  {
    id: 'cs16-q40',
    numberLabel: '40',
    year: YEAR,
    unit: 'Functions & Scope',
    layoutTag: 'Code Output · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `def makeWord( c1 = "m", *c2 ):
    c = c1
    for a in c2:
        c += a
    return c
print makeWord("k","i","n","d")`,
    opts: [],
    ans: -1,
    exp: 'Answer: `kind` — `c1` receives `"k"` and `*c2` collects `("i", "n", "d")`. The loop appends each character to `c`, returning `"kind"`.',
  },
  {
    id: 'cs16-q41',
    numberLabel: '41',
    year: YEAR,
    unit: 'Lists',
    layoutTag: 'Code Output · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `def myList( inList ):
    return [i/2 for i in inList if i%2 == 0 ]
print myList([1,4,5,2,1,6])`,
    opts: [],
    ans: -1,
    exp: 'Answer: `[2, 1, 3]` — The list comprehension filters even elements (`4, 2, 6`) and performs Python 2 integer division `i/2` on each, yielding `[2, 1, 3]`.',
  },
  {
    id: 'cs16-q42',
    numberLabel: '42',
    year: YEAR,
    unit: 'Loops',
    layoutTag: 'Code Output · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `i = 140
while (i < 150):
    j = 2
    while (j <= (i/j)):
        if not(i%j): break
        j = j + 1
    if (j > i/j) : print i
    i = i + 1`,
    opts: [],
    ans: -1,
    exp: 'Answer: `149` — The loop prints every prime number `i` in `140 <= i < 150`. The only prime in that range is `149`.',
  },
  {
    id: 'cs16-q43',
    numberLabel: '43',
    year: YEAR,
    unit: 'Strings',
    layoutTag: 'Code Output · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `print "%x%s" %(12,'age')`,
    opts: [],
    ans: -1,
    exp: "Answer: `cage` — `%x` formats integer `12` in lowercase hexadecimal as `'c'`, and `%s` formats `'age'`, producing `cage`.",
  },
  {
    id: 'cs16-q44',
    numberLabel: '44',
    year: YEAR,
    unit: 'Lists & Functions',
    layoutTag: 'Code Output · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `def f(x,l):
    for i in range(x):
        l.append(i*i)
    print(l)
f(3,[3,2])`,
    opts: [],
    ans: -1,
    exp: 'Answer: `[3, 2, 0, 1, 4]` — Starting with `l = [3, 2]`, the loop appends `0*0 = 0`, `1*1 = 1`, and `2*2 = 4`, printing `[3, 2, 0, 1, 4]`.',
  },
  {
    id: 'cs16-q45',
    numberLabel: '45',
    year: YEAR,
    unit: 'Lists',
    layoutTag: 'Code Output · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `print [x**3 for x in range(3)]`,
    opts: [],
    ans: -1,
    exp: 'Answer: `[0, 1, 8]` — `range(3)` gives `0, 1, 2`, and cubing each produces `[0, 1, 8]`.',
  },
  {
    id: 'cs16-q46',
    numberLabel: '46',
    year: YEAR,
    unit: 'Lists',
    layoutTag: 'Code Output · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `a = [1,2,3,3,5]
a.remove(3)
print a`,
    opts: [],
    ans: -1,
    exp: 'Answer: `[1, 2, 3, 5]` — `list.remove(3)` removes only the first occurrence of `3`, leaving `[1, 2, 3, 5]`.',
  },
  {
    id: 'cs16-q47',
    numberLabel: '47',
    year: YEAR,
    unit: 'Lists',
    layoutTag: 'Code Output · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `a = [[1,2,3],[4,5,6],[7,8,9]]
print a[2][2]+a[1][2]`,
    opts: [],
    ans: -1,
    exp: 'Answer: `15` — `a[2][2]` is `9` and `a[1][2]` is `6`, so `9 + 6 = 15`.',
  },
  {
    id: 'cs16-q48',
    numberLabel: '48',
    year: YEAR,
    unit: 'Lists & Loops',
    layoutTag: 'Code Output · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `a = [[1,2],[3,4]]
b = [[5,6],[7,8]]
s = 0
for i in range(len(a)):
    for j in range(len(a[1])):
        s += a[i][j] * b[j][i]
print s`,
    opts: [],
    ans: -1,
    exp: 'Answer: `69` — Summing `a[i][j] * b[j][i]` over `i, j ∈ {0, 1}` gives $1\\times 5 + 2\\times 7 + 3\\times 6 + 4\\times 8 = 5 + 14 + 18 + 32 = 69$.',
  },
  {
    id: 'cs16-q49',
    numberLabel: '49',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Code Analysis · MCQ',
    text: 'What is the output (returned value) of the following function in terms of the inputs ($x$ and $y$, which are integers)?',
    code: `def recfun1(x, y):
    if(x <= 0):
        return y
    else:
        return recfun1 (x-1, x+y)`,
    opts: [
      '$x + y$',
      '$1 + 2 + 3 + \\dots + x$',
      '$1 + 2 + 3 + \\dots + x + y$',
      '$1 + 2 + 3 + \\dots + x * y$',
    ],
    ans: 2,
    exp: 'Each recursive call adds the current `x` to the accumulator `y` and decrements `x` until `x <= 0`. For positive integer `x`, it returns $y + x + (x-1) + \\dots + 1 = 1 + 2 + 3 + \\dots + x + y$.',
  },
  {
    id: 'cs16-q50',
    numberLabel: '50',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Code Output · MCQ',
    text: 'What will be the output if the following function is called with input parameter <strong>36</strong>?',
    code: `def recfun2(x):
    if(x == 0):
        return str(0)
    else:
        return (recfun2(x/2) + str(x%2))`,
    opts: ['100100', '0100100', '10001000', 'None of the above'],
    ans: 1,
    exp: 'In Python 2, `x/2` is integer division. $36_{10} = 100100_2$, and the base case `x == 0` returns `"0"`, prepending a leading `0` to give `"0100100"`.',
  },
  {
    id: 'cs16-q51',
    numberLabel: '51',
    year: YEAR,
    unit: 'Data Structures',
    layoutTag: 'Concept · MCQ',
    text: 'A string is called a <strong>palindrome</strong> if it reads the same from left to right and right to left (E.g., mom, level, noon, 1001, 11011). You are asked to write a Python program to check whether a given string is a palindrome. Out of the following, what is the most suitable data structure that can be used to solve this problem?',
    opts: ['Set', 'Stack', 'Queue', 'Dictionary'],
    ans: 1,
    exp: 'A Stack (LIFO) naturally reverses the order of characters pushed onto it, making it straightforward to compare the original string with its reverse.',
  },
  {
    id: 'cs16-q52',
    numberLabel: '52',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Concept · MCQ',
    text: 'Which of the following statements are <strong>correct</strong> regarding recursive programs?<br>I. Every recursive program can be transformed to an equivalent iterative program.<br>II. Non-recursive programs are always better than recursive programs.<br>III. Every recursive program must have exactly one terminating condition.',
    opts: ['I only', 'I and II only', 'II and III only', 'All three'],
    ans: 0,
    exp: 'Only I is true (any recursion can be converted to iteration using an explicit stack). II is false because recursion can be clearer and more natural for tree/divide-and-conquer problems. III is false because a recursive function can have multiple base cases.',
  },
  {
    id: 'cs16-q53',
    numberLabel: '53',
    year: YEAR,
    unit: 'Algorithms',
    layoutTag: 'Divide & Conquer · MCQ',
    text: 'Which of the following is <strong>not</strong> a divide-and-conquer algorithm?',
    opts: ['Bubble sort', 'Merge sort', 'Binary search', 'All three are divide-and-conquer algorithms'],
    ans: 0,
    exp: 'Merge sort and binary search are classic divide-and-conquer algorithms; bubble sort is a simple iterative comparison sort.',
  },
  {
    id: 'cs16-q54',
    numberLabel: '54',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Code Output · MCQ',
    text: 'What will be the output (return value) of the following function if the initial call is "<code>recfun3([11, 44, 33, 22, 66, 77], 0)</code>"?',
    code: `def recfun3(L, x):
    if(len(L) == 0):
        return x
    else:
        y = max(x, L[0])
        return recfun3(L[1:], y)`,
    opts: ['11', '22', '33', 'None of the above'],
    ans: 3,
    exp: '`recfun3` recursively computes the maximum element in `L` (initialized with `x = 0`), which is `77`. Since `77` is not listed, the answer is None of the above.',
  },
  {
    id: 'cs16-q55',
    numberLabel: '55',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Code Analysis · MCQ',
    text: 'What does the following recursive function do? (The input is a list of numbers).',
    code: `def recfun4(L):
    if(len(L) > 0):
        return L[0] + recfun4(L[1:])
    else:
        return 0`,
    opts: [
      'It calculates the cumulative sum of the numbers in the given list',
      'It calculates the sum of the first and the last numbers in the given list',
      'It calculates the sum of the first two numbers in the given list',
      'None of the above',
    ],
    ans: 0,
    exp: 'It adds `L[0]` to the recursive sum of the remaining elements `L[1:]` until the list is empty (returning `0`), computing the total/cumulative sum of all numbers in `L`.',
  },
  {
    id: 'cs16-q56',
    numberLabel: '56',
    year: YEAR,
    unit: 'Algorithms',
    layoutTag: 'Divide & Conquer · MCQ',
    text: 'Which of the following statements are <strong>correct</strong> regarding divide and conquer approach?<br>I. Divide and conquer solutions have three stages.<br>II. Divide and conquer approach is based on recursion.<br>III. In the conquer stage we solve a sub-set of sub-problems.',
    opts: ['I and II only', 'II and III only', 'I and III only', 'All three'],
    ans: 3,
    exp: 'Divide and conquer has three stages (divide, conquer, combine), is based on recursion, and solves sub-problems in the conquer stage (e.g., binary search solves a subset of the sub-problems). All three are considered correct in the official key.',
  },
  {
    id: 'cs16-q57',
    numberLabel: '57',
    year: YEAR,
    unit: 'Sorting & Lists',
    layoutTag: 'Code Output · MCQ',
    text: 'What will be the output of the following Python code?',
    code: `def my_compare(a, b):
    return cmp(a[1], b[1])
L2 = [[11, 22], [22, 44], [44, 3], [23, 123], [33, 55, 77]]
L2.sort(my_compare)
print L2`,
    opts: [
      '[[11, 22], [22, 44], [44, 3], [23, 123], [33, 55, 77]]',
      '[[44, 3], [11, 22], [22, 44], [33, 55, 77], [23, 123]]',
      '[[11, 22], [22, 44], [23, 123], [44, 3], [33, 55, 77]]',
      'None of the above',
    ],
    ans: 1,
    exp: '`my_compare` sorts the sublists by their second element (`index 1`): `3 < 22 < 44 < 55 < 123`, giving `[[44, 3], [11, 22], [22, 44], [33, 55, 77], [23, 123]]`.',
  },
  {
    id: 'cs16-q58',
    numberLabel: '58',
    year: YEAR,
    unit: 'Strings & Lists',
    layoutTag: 'Code Output · MCQ',
    text: 'What will be the output of the following Python code?',
    code: `print str(list("SRI"))`,
    opts: ["['S', 'R', 'I']", "'S', 'R', 'I'", "['SRI']", 'None of the above'],
    ans: 0,
    exp: "`list(\"SRI\")` creates `['S', 'R', 'I']`, and `str(...)` converts that list to its string representation `\"['S', 'R', 'I']\"`, which prints as `['S', 'R', 'I']`.",
  },
  {
    id: 'cs16-q59',
    numberLabel: '59',
    year: YEAR,
    unit: 'Lists & References',
    layoutTag: 'Code Analysis · MCQ',
    text: 'Consider the following Python code segment.<br><br>If executed after the above, which of the following Python statements will return <code>False</code>?',
    code: `L = [1, 2, 3]
L1 = L
L2 = L[:]`,
    opts: ['L == L1', 'L is L1', 'L == L2', 'L is L2'],
    ans: 3,
    exp: '`L1 = L` aliases the same list object (`L is L1` is `True`). `L2 = L[:]` creates a shallow copy with equal contents (`L == L2` is `True`) but a distinct object identity (`L is L2` is `False`).',
  },
  {
    id: 'cs16-q60',
    numberLabel: '60',
    year: YEAR,
    unit: 'Sorting',
    layoutTag: 'Concept · MCQ',
    text: 'Which of the following statements are <strong>correct</strong> regarding sorting algorithms?<br>I. Bubble sort is a faster sorting algorithm compared to selection sort.<br>II. In the worst case, the number of comparisons that would happen in selection sort is proportional to $n^2$, where $n$ is the size of the input array.<br>III. In the worst case, the number of comparisons that would happen in bubble sort is proportional to $n^2$, where $n$ is the size of the input array.',
    opts: ['I and II only', 'II and III only', 'I and III only', 'All three'],
    ans: 1,
    exp: 'Both selection sort and bubble sort have $O(n^2)$ worst-case comparisons (II and III are true). Bubble sort is generally slower than selection sort due to many swaps (I is false).',
  },
  {
    id: 'cs16-q61',
    numberLabel: '61',
    year: YEAR,
    unit: 'Sorting',
    layoutTag: 'Concept · MCQ',
    text: 'Which of the following statements are <strong>correct</strong> regarding sorting algorithms?<br>I. Selection sort requires $n-1$ iterations of the outer loop to sort an array with $n$ elements.<br>II. In selection sort, after three iterations of the outer loop, at least the three largest elements will be in sorted positions.<br>III. In bubble sort, after three iterations of the outer loop, at least the three largest elements will be in sorted positions.',
    opts: ['I and II only', 'II and III only', 'I and III only', 'All three'],
    ans: 2,
    exp: 'Selection sort requires $n-1$ outer-loop iterations (I is true) and standard selection sort places the smallest elements first, not the largest (II is false). Bubble sort bubbles the largest remaining element to the end on each pass, so after 3 iterations the 3 largest elements are in their final positions (III is true).',
  },
  {
    id: 'cs16-q62',
    numberLabel: '62',
    year: YEAR,
    unit: 'Sorting',
    layoutTag: 'Algorithm Trace · MCQ',
    text: 'The list <code>[14, 8, 12, 20, 2, 4, 22, 6]</code> is to be sorted using bubble sort. What will be the resultant list after the <strong>third</strong> iteration of the bubble sort execution?',
    opts: [
      '[8, 2, 4, 12, 6, 14, 20, 22]',
      '[8, 12, 2, 4, 6, 14, 20, 22]',
      '[2, 4, 6, 14, 8, 12, 20, 22]',
      '[2, 4, 6, 20, 14, 8, 22, 12]',
    ],
    ans: 0,
    exp: 'Pass 1: `[8, 12, 14, 2, 4, 20, 6, 22]`. Pass 2: `[8, 12, 2, 4, 14, 6, 20, 22]`. Pass 3: `[8, 2, 4, 12, 6, 14, 20, 22]`.',
  },
  {
    id: 'cs16-q63',
    numberLabel: '63',
    year: YEAR,
    unit: 'Lists',
    layoutTag: 'Code Output · MCQ',
    text: 'What will be the output of the following Python code?',
    code: `L = [1, [21, 22], 3]
L.reverse()
Print L`,
    opts: ['[1, [21, 22], 3]', '[3, [22, 21], 1]', '[3, [21, 22], 1]', 'None of the above'],
    ans: 2,
    exp: '`L.reverse()` reverses the top-level list in place without reversing nested lists, producing `[3, [21, 22], 1]`. (Note: `Print` in the exam paper is a typographical capitalization of `print`.)',
  },
  {
    id: 'cs16-q64',
    numberLabel: '64',
    year: YEAR,
    unit: 'Tuples',
    layoutTag: 'Code Analysis · MCQ',
    text: 'Consider the following Python code of 6 lines, with line numbers (not part of the code) shown on the left.<br><br>Which of the following statement is <strong>correct</strong> regarding the above code?',
    code: `1    a = 10
2    b = 20
3    c = 30
4    T = ("A","B","C")
5    (a,b,c) = (b,c,a)
6    T[1] = "b"`,
    opts: [
      'Execution of line number 5 will generate an error',
      'Execution of line number 6 will generate an error',
      'After execution of the above code, values of a, b, and c will be 10, 20 and 30, respectively',
      "After execution of the above code value of T will be ('A', 'b', 'C')",
    ],
    ans: 1,
    exp: 'Line 5 is valid tuple unpacking (`a=20, b=30, c=10`). Line 6 attempts item assignment on tuple `T`, which raises a `TypeError` because tuples are immutable.',
  },
  {
    id: 'cs16-q65',
    numberLabel: '65',
    year: YEAR,
    unit: 'Data Structures',
    layoutTag: 'Concept · MCQ',
    text: 'What is the most suitable Python data type for representing a sparse matrix??',
    opts: ['Set', 'List', 'Tuple', 'Dictionary'],
    ans: 3,
    exp: 'A Dictionary mapping `(row, col)` tuple keys to non-zero values efficiently stores a sparse matrix without wasting memory on zeros.',
  },
  {
    id: 'cs16-q66',
    numberLabel: '66',
    year: YEAR,
    unit: 'Data Structures',
    layoutTag: 'ADTs · MCQ',
    text: 'Which of the following statements are <strong>correct</strong> regarding abstract data types?<br>I. If we enqueue items 4, 5, and 6 into a queue that already contains three items and then perform dequeue operation four times, the items remaining in the queue will be 5 and 6.<br>II. If we push items 4, 5, and 6 into a stack that already contains three items and then perform pop operation four times, the items remaining in the stack will be 4 and 5.<br>III. In Python, a list can be used as a queue by using append operation for adding and pop operation with parameter 0 (<code>pop(0)</code>) for removing elements.',
    opts: ['II only', 'II and III only', 'I and III only', 'All three'],
    ans: 2,
    exp: 'I is true: dequeuing 4 items removes the 3 original items plus `4`, leaving `5` and `6`. II is false: popping 4 items from a stack removes `6, 5, 4` and one original item, leaving two original items. III is true: `append()` + `pop(0)` gives FIFO behavior.',
  },
  {
    id: 'cs16-q67',
    numberLabel: '67',
    year: YEAR,
    unit: 'Lists',
    layoutTag: 'Code Output · MCQ',
    text: 'What will be the output of the following Python code?',
    code: `M1 = [ [1, 2], [3, 4] ]
M2 = M1 * 2
Print M2`,
    opts: [
      'Error',
      '[[2, 4], [6, 8]]',
      '[[1, 2], [3, 4], [1, 2], [3, 4]]',
      'None of the above',
    ],
    ans: 2,
    exp: 'Multiplying a list by `2` repeats its elements twice: `[[1, 2], [3, 4], [1, 2], [3, 4]]`. (Note: `Print` in the exam paper is a typographical capitalization of `print`.)',
  },
  {
    id: 'cs16-q68',
    numberLabel: '68',
    year: YEAR,
    unit: 'Tuples',
    layoutTag: 'Code Output · MCQ',
    text: 'What will be the output of the following Python code?',
    code: `T1 = ( (1, 2), (3, 4) )
T2 = T1 + T1
Print T2`,
    opts: [
      'Error',
      '((2, 4), (6, 8))',
      '((1, 2), (3, 4), (1, 2), (3, 4))',
      'None of the above',
    ],
    ans: 2,
    exp: 'The `+` operator concatenates tuples, yielding `((1, 2), (3, 4), (1, 2), (3, 4))`. (Note: `Print` in the exam paper is a typographical capitalization of `print`.)',
  },
  {
    id: 'cs16-q69',
    numberLabel: '69',
    year: YEAR,
    unit: 'Computer Organization',
    layoutTag: 'Concept · MCQ',
    text: 'Which of the following is NOT a basic functional block in a computer system?',
    opts: [
      'Memory',
      'Input devices / Output devices',
      'System Bus',
      'Central Processing Unit',
      'Local Area Network',
    ],
    ans: 4,
    exp: 'The basic functional blocks of a computer system are the CPU, Memory, I/O devices, and System Bus. A Local Area Network (LAN) is an external networking infrastructure, not an internal functional block.',
  },
  {
    id: 'cs16-q70',
    numberLabel: '70',
    year: YEAR,
    unit: 'Computer Organization',
    layoutTag: 'Concept · MCQ',
    text: 'Which of the following NOT a component of the System Bus',
    opts: ['Address Bus', 'Data Bus', 'Universal Serial Bus', 'Control Bus'],
    ans: 2,
    exp: 'The system bus consists of the Address Bus, Data Bus, and Control Bus. Universal Serial Bus (USB) is an external peripheral interface.',
  },
  {
    id: 'cs16-q71',
    numberLabel: '71',
    year: YEAR,
    unit: 'Computer Organization',
    layoutTag: 'Performance · Structured',
    kind: 'structured',
    marks: '1 mark',
    text: 'CPU "ALPHA" requires an average of 5 clock cycles to complete one instruction while CPU "BETA" requires 20 clock cycles on average to complete one instruction. Both CPUs have the same instruction set and run at the same clock speed of 1 GHz. For a given software, which if the two CPU will execute faster?',
    opts: [],
    ans: -1,
    exp: 'Answer: `ALPHA` — With the same instruction count and clock rate, execution time is proportional to CPI (cycles per instruction). ALPHA has a lower CPI (5 vs 20), so ALPHA executes 4 times faster.',
  },
  {
    id: 'cs16-q72',
    numberLabel: '72',
    year: YEAR,
    unit: 'Computer Organization',
    layoutTag: 'Memory · MCQ',
    text: 'Which if the following is <strong>not</strong> used as memory of a modern computer?',
    opts: ['Bubble memory', 'SDRAM memory', 'DDR Memory', 'Flash memory'],
    ans: 0,
    exp: 'Bubble memory is an obsolete magnetic memory technology from the 1970s–1980s, whereas SDRAM, DDR, and Flash memory are widely used in modern computers.',
  },
  {
    id: 'cs16-q73',
    numberLabel: '73',
    year: YEAR,
    unit: 'Computer Organization',
    layoutTag: 'Embedded Systems · MCQ',
    text: 'Embedded computers are',
    opts: [
      'used to control other computers from a central server room',
      'computer systems integrated to other devices for the purpose of controlling them',
      'small, pocket size computers',
      'computers having a number of parallel processing units',
    ],
    ans: 1,
    exp: 'Embedded computers are dedicated computer systems integrated into larger mechanical or electrical devices to control their operation.',
  },
  {
    id: 'cs16-q74',
    numberLabel: '74',
    year: YEAR,
    unit: 'Computer Organization',
    layoutTag: 'Embedded Systems · MCQ',
    text: 'Which of the following is the most suitable description of an Arduino board?',
    opts: [
      'It is a single chip computer based on the Atmel processor',
      'It is an interface circuit that works with a PC',
      'It is an extension to the USB port in a computer',
      'It is a circuit that is used to connect LEDs to a PC',
    ],
    ans: 0,
    exp: 'An Arduino board is a microcontroller platform (single-chip computer) built around an Atmel (AVR) processor.',
  },
  {
    id: 'cs16-q75',
    numberLabel: '75',
    year: YEAR,
    unit: 'Computer Organization',
    layoutTag: 'CPU Registers · MCQ',
    text: 'Which if the following is <strong>not</strong> a Special Purpose Register inside the CPU?',
    opts: ['Register B', 'Accumulator', 'Instruction Register', 'Flags register'],
    ans: 0,
    exp: 'Register B is a general-purpose register, whereas the Accumulator, Instruction Register, and Flags register are special-purpose registers.',
  },
  {
    id: 'cs16-q76',
    numberLabel: '76',
    year: YEAR,
    unit: 'Computer Organization',
    layoutTag: 'CPU Registers · MCQ',
    text: 'Which of the following is used to keep the address of the next instruction to be executed?',
    opts: ['Program Counter', 'Instruction Register', 'Flags Register', 'Accumulator'],
    ans: 0,
    exp: 'The Program Counter (PC) holds the memory address of the next instruction to be fetched/executed, whereas the Instruction Register (IR) holds the currently executing instruction. (Note: the unofficial COL/2018 answer key marked `b*` with an asterisk, but `(a) Program Counter` is the standard correct answer.)',
  },
  {
    id: 'cs16-q77',
    numberLabel: '77',
    year: YEAR,
    unit: 'Computer Organization',
    layoutTag: 'CPU Registers · MCQ',
    text: 'Which of the following register is used by default to store results of ALU operations?',
    opts: ['Data Register', 'Register R', 'Accumulator', 'Instruction Register'],
    ans: 2,
    exp: 'The Accumulator is the special-purpose register used by default to store intermediate arithmetic and logic results from the ALU.',
  },
  {
    id: 'cs16-q78',
    numberLabel: '78',
    year: YEAR,
    unit: 'Computer Organization',
    layoutTag: 'CPU Architecture · MCQ',
    text: 'Which part of a CPU instruction specifies the operation to be carried out?',
    opts: ['Op Code', 'Operands', 'Instruction Address', 'Data Path'],
    ans: 0,
    exp: 'The Op Code (operation code) specifies which operation the CPU should perform, while operands specify the data or addresses.',
  },
  {
    id: 'cs16-q79',
    numberLabel: '79',
    year: YEAR,
    unit: 'Computer Organization',
    layoutTag: 'CPU Architecture · MCQ',
    text: 'Which of the following is <strong>correct</strong> with respect to instruction pre-fetching?',
    opts: [
      'It is a technique used to reduce the number of clock cycles required to execute a single instruction',
      'It refers to loading of an instruction to the CPU register just before it is executed',
      'It refers to overlapping of fetch and execute sub-cycles of two consecutive instructions',
      'It is a technique used to prevent CPUs from overheating',
    ],
    ans: 2,
    exp: 'Instruction pre-fetching overlaps the fetch sub-cycle of the next instruction with the execute sub-cycle of the current instruction to improve throughput.',
  },
  {
    id: 'cs16-q80',
    numberLabel: '80',
    year: YEAR,
    unit: 'Computer Organization',
    layoutTag: 'CPU Architecture · MCQ',
    text: 'When a program needs to do nothing and wait for some time',
    opts: [
      'it executes NOP (No operation) instruction repeatedly',
      'CPU clock is stopped',
      'power to the CPU is shut down',
      'Program Counter is reset to its initial value',
    ],
    ans: 0,
    exp: 'To idle/delay without changing state, a program executes `NOP` (No Operation) instructions repeatedly in a loop.',
  },
];
