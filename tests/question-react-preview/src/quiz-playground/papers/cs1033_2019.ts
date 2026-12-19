import type { PlaygroundQuestion } from '../types';

const YEAR = '18 Batch · June 2019';

const MYATOI_ITER_CONTEXT =
  'Consider the following to answer the next four questions. The function <code>myatoi(string)</code> takes a string that represents a positive integer value (for example, <code>"1032"</code>) as the argument and returns the corresponding integer value (for example, <code>1032</code>). The following is a Python implementation of <code>myatoi()</code> as an <em>iterative function</em>. You are expected to determine suitable code to fill the four blanks <strong>(P)</strong>, <strong>(Q)</strong>, <strong>(R)</strong> and <strong>(S)</strong> in this function and write them as answers to the next four questions.';

const MYATOI_ITER_CODE = `def myatoi(string):
    a = ...(P)...
    b = ...(Q)...

    for i in xrange(...(R)...):
        a = ...(S)... + (ord(string[i]) - ord('0'))
    return a`;

const MYATOI_REC_CONTEXT =
  'Consider the following to answer the next two questions. The following is a Python implementation of <code>myatoi()</code> as a <em>recursive function</em>. Determine suitable code to fill the two blanks <strong>(T)</strong> and <strong>(U)</strong> and write them as answers to the next two questions.';

const MYATOI_REC_CODE = `def myatoi(string,n):
    if (n == 1):
        return (...(T)...)
    return (...(U)... + (ord(string[n-1]) - ord('0')))`;

const STACK_CONTEXT =
  'Consider the following to answer the next eight questions. A stack is an abstract data type with a LIFO behaviour. There are 8 blanks <strong>(A) – (H)</strong> in the following Python implementation of a <em>stack</em> using a <em>list</em>. Determine suitable code to fill the blanks and write them as answers to the next eight questions.';

const STACK_CODE = `stack = [0,0,0,0,0]
maxSize = ...(A)...
top = ...(B)...

def push(data):
    global top
    global stack

    if ...(C)...:
        return ("Stack Full!")

    ...(D)... = data
    top = ...(E)...
    return True

def pop():
    global top
    global stack

    if ...(F)...:
        return ("Stack Empty!")

    top = ...(G)...
    data = ...(H)...
    return data`;

const BTREE_CONTEXT =
  "Consider the following to answer the next two questions. The following is a Python implementation of a <em>binary tree traversal</em> where each node in the tree is a tuple of character value, left node and a right node. A leaf node is indicated by the character value <code>'X'</code>. There are two blanks <strong>(I)</strong> and <strong>(J)</strong> in the given code. Determine suitable code to fill the two blanks <strong>(I)</strong> and <strong>(J)</strong> so that the program output is <code>A E B G C F D</code> and write them as answers to the next two questions.";

const BTREE_CODE = `def traverse(root):
    if ...(I)...:
        ...(J)...
        print(root[0])
        traverse(root[2])

node1 = 'A', 'X', 'X',
node2 = 'B', 'X', 'X',
node3 = 'C', 'X', 'X',
node4 = 'D', 'X', 'X',
node5 = 'E', node1, node2
node6 = 'F', node3, node4
node7 = 'G', node5, node6

traverse(node7)`;

const ISORT_CONTEXT =
  'Consider the following to answer the next four questions. An array of data can be sorted efficiently using insertion sort. There are four blanks <strong>(K)</strong>, <strong>(L)</strong>, <strong>(M)</strong> and <strong>(N)</strong> in the following Python implementation of <em>insertion sort</em> that uses <em>recursion</em>. Determine suitable code to fill the blanks and write them as answers to the next four questions.';

const ISORT_CODE = `def sort(array,n):
    # base case
    if n <= 1:
        return
    # recursive step
    sort(...(K)...)
    # insert last element at correct position in sorted array
    last = ...(L)...
    j = n-2

    # move elements as required by insertion sort algorithm
    while (...(M)...):
        ...(N)...
        j = j-1

    array[j+1] = last`;

const FIG1_CONTEXT =
  'Consider the flowchart in Fig. 1 to answer the next three questions. The algorithm is to insert <em>even numbers</em> in the input into an initially empty list <code>L</code> and output the list <code>L</code> at the end. The starting index of <code>L</code> is 0. Two blanks <strong>(P)</strong> and <strong>(Q)</strong> are to be filled in.';

export const CS1033_2019_QUESTIONS: PlaygroundQuestion[] = [
  {
    id: 'cs19-q1',
    numberLabel: '1',
    year: YEAR,
    unit: 'Python Operators',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `x = "asdqwemnb"
y = ['asd','qwe','mnb']
z = 'm'
print(z in y and z in x)`,
    opts: [],
    ans: -1,
    exp: "Answer: `False` — `z in y` checks if `'m'` is an element of the list `['asd', 'qwe', 'mnb']`, which is `False`. Although `'m' in x` is `True`, `False and True` evaluates to `False`.",
  },
  {
    id: 'cs19-q2',
    numberLabel: '2',
    year: YEAR,
    unit: 'Python Syntax & Types',
    layoutTag: 'Code Analysis',
    text: 'Consider the following Python code.<br/><br/>Which of the following is <strong>correct</strong> about the above 3 lines of code?<br/>I. The second line has one error.<br/>II. The second line has two errors.<br/>III. The third line has one error.',
    code: `myVar = 10
3lessVar = MYVAR - 3
print(myVar + "10")`,
    opts: [
      'None of them (there are no errors).',
      'I only.',
      'II only.',
      'III only.',
      'I and III only.',
      'II and III only.',
    ],
    ans: 5,
    exp: 'Line 2 has two errors: `3lessVar` is an invalid identifier (cannot start with a digit) and `MYVAR` is undefined (Python identifiers are case-sensitive, so `myVar` != `MYVAR`). Line 3 has one error: `TypeError` when adding `int` and `str`. Thus II and III only.',
  },
  {
    id: 'cs19-q3',
    numberLabel: '3',
    year: YEAR,
    unit: 'Bitwise Operations',
    layoutTag: 'Expression',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the value of the following Python expression?',
    code: `(0xF & ~0) ^ (0b1111 << 0o4)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `255` — `0xF` is $15$, `~0` is $-1$ (all 1-bits), so `0xF & ~0` = $15$. `0b1111 << 0o4` = $15 \\ll 4 = 240$. Finally, $15 \\oplus 240 = \\text{0b00001111} \\oplus \\text{0b11110000} = \\text{0b11111111} = 255$.',
  },
  {
    id: 'cs19-q4',
    numberLabel: '4',
    year: YEAR,
    unit: 'Math Module',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'If we import the <code>math</code> module in Python, we have access to math functions and constants. For example, <code>math.e</code> gives the mathematical constant $e = 2.71828\\ldots$ to available precision (it is the base of the natural logarithm), <code>math.ceil(x)</code> returns the ceiling of $x$ (the smallest integer greater than or equal to $x$) and <code>math.floor(x)</code> returns the floor of $x$ (the largest integer less than or equal to $x$). Assuming we have imported the <code>math</code> module, what will be the output of the following Python code?',
    code: `print (math.ceil(math.e) ** 2 // math.floor(math.e))`,
    opts: [],
    ans: -1,
    exp: 'Answer: `4` — `math.ceil(2.71828...)` is `3` and `math.floor(2.71828...)` is `2`. Evaluating $3^2 // 2 = 9 // 2 = 4$.',
  },
  {
    id: 'cs19-q5',
    numberLabel: '5',
    year: YEAR,
    unit: 'Strings & Lists',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code, if the input is <code>"c b e f a d"</code>?',
    code: `s = input('Enter your input: ')
mydata = s.split()
mydata.sort()
print(mydata)`,
    opts: [],
    ans: -1,
    exp: "Answer: `['a', 'b', 'c', 'd', 'e', 'f']` — `s.split()` splits on whitespace into `['c', 'b', 'e', 'f', 'a', 'd']`, and `mydata.sort()` sorts the list in-place in ascending alphabetical order.",
  },
  {
    id: 'cs19-q6',
    numberLabel: '6',
    year: YEAR,
    unit: 'File Handling',
    layoutTag: 'Fill-in-Code',
    text: 'Consider the following Python code of 4 lines, with line numbers (not part of the code) shown on the left. The objective is to write a string onto the file.<br/><br/>What should fill the blank at line 3 to make the code complete?',
    code: `1    f = open('Out.txt', 'w')
2    f.write("this is the string")
3    ...........
4    print('Done...')`,
    opts: [
      "f.close('Out.txt', 'w')",
      'f.close()',
      'close(f)',
      "close('Out.txt', 'w')",
    ],
    ans: 1,
    exp: 'In Python, a file object `f` is closed by calling its `close()` method with no arguments: `f.close()`.',
  },
  {
    id: 'cs19-q7',
    numberLabel: '7',
    year: YEAR,
    unit: 'Structured Programming',
    layoutTag: 'Concept',
    text: 'Out of the control structures used in programs, which of the following is <strong>not</strong> essential?',
    opts: ['sequence', 'selection', 'repetition', 'subprogram'],
    ans: 3,
    exp: 'By the structured program theorem (Böhm–Jacopini), sequence, selection, and repetition are sufficient to express any computable function; subprograms are helpful for modularity but not strictly essential.',
  },
  {
    id: 'cs19-q8',
    numberLabel: '8',
    year: YEAR,
    unit: 'Exception Handling',
    layoutTag: 'Fill-in-Code',
    kind: 'structured',
    marks: '1 mark',
    text: 'Consider the following Python code, with line numbers (not part of the code) shown on the left. The code is expected to read data from a file and display it on screen.<br/><br/>What should fill the blank at the beginning of line 4 to make it work?',
    code: `1    try:
2        fobj = open('Input.txt', 'r')
3        s = fobj.read() # Read from file
4    ..... IOError:
5        print('Error in file access.')
6    else:
7        print('Finished reading the file.')
8        ......   # close the file`,
    opts: [],
    ans: -1,
    exp: 'Answer: `except` — Python uses `except IOError:` to catch an `IOError` raised inside the `try` block.',
  },
  {
    id: 'cs19-q9',
    numberLabel: '9',
    year: YEAR,
    unit: 'Exception Handling',
    layoutTag: 'Code Analysis',
    text: 'Consider the following Python code.<br/><br/>Which of the following is/are <strong>correct</strong> about the code above?<br/>I. The code does not have any syntax errors.<br/>II. One type of exception could occur at run-time.<br/>III. More than one type of exception could occur at run-time.',
    code: `m = int(input('Enter an integer: '))
if (m < 1000):
    p = 2000 / m
print('p=' , p)`,
    opts: [
      'I only',
      'II only',
      'III only',
      'I and II only',
      'I and III only',
    ],
    ans: 4,
    exp: 'The code has valid Python syntax (I is true). At run-time, multiple exceptions can occur: `ValueError` (if non-integer input), `ZeroDivisionError` (if `m == 0`), or `NameError` (if `m >= 1000`, leaving `p` undefined). Thus I and III only.',
  },
  {
    id: 'cs19-q10',
    numberLabel: '10',
    year: YEAR,
    unit: 'Conditionals',
    layoutTag: 'Code Trace',
    text: "What will be the output of the following Python code, if the input is <code>'111'</code>?",
    code: `x = int(input('Enter x: '))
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
print(k)`,
    opts: ['333', '888', '666', '1110'],
    ans: 1,
    exp: '`x = 111 > 100` is True, so `k = 111 * 2 = 222`. `x >= 200` is False; `elif (k < 300)` is True (`222 < 300`), so `k = 222 * 4 = 888`.',
  },
  {
    id: 'cs19-q11',
    numberLabel: '11',
    year: YEAR,
    unit: 'Floating-Point Representation',
    layoutTag: 'Yes / No',
    text: 'Consider the following Python code.<br/><br/>Will the output of the above be <code>True</code>?',
    code: `s = 0.0
for i in range(10):
    s += 0.1
print(s == 1.0)`,
    opts: ['Yes', 'No'],
    ans: 1,
    exp: 'In binary floating-point (IEEE-754), `0.1` is a repeating fraction and cannot be represented exactly. Adding `0.1` ten times yields `0.9999999999999999`, so `s == 1.0` evaluates to `False`.',
  },
  {
    id: 'cs19-q12',
    numberLabel: '12',
    year: YEAR,
    unit: 'Number Systems',
    layoutTag: 'Yes / No',
    text: 'An integer $N$ is represented in 8-bit two\'s complement notation as $10001011_2$. Will the correct decimal value of $N$ be $-119_{10}$?',
    opts: ['Yes', 'No'],
    ans: 1,
    exp: 'In 8-bit two\'s complement, $10001011_2$ is negative. Inverting bits gives $01110100_2$; adding 1 gives $01110101_2 = 64 + 32 + 16 + 4 + 1 = 117$. So $N = -117_{10}$, not $-119_{10}$.',
  },
  {
    id: 'cs19-q13',
    numberLabel: '13',
    year: YEAR,
    unit: 'Number Systems',
    layoutTag: 'Yes / No',
    text: 'Will the 8-bit two\'s complement representation for $-15_{10}$ be $11110000_2$?',
    opts: ['Yes', 'No'],
    ans: 1,
    exp: '$+15_{10} = 00001111_2$. Inverting gives $11110000_2$, and adding 1 gives $11110001_2$. ($11110000_2$ represents $-16_{10}$.)',
  },
  {
    id: 'cs19-q14',
    numberLabel: '14',
    year: YEAR,
    unit: 'Floating-Point Representation',
    layoutTag: 'Short Answer',
    kind: 'structured',
    marks: '1 mark',
    text: 'How will the number $0.0456789123_{10}$ be represented in a decimal floating-point notation which has a 7-digit mantissa, the decimal point after the second digit from left and 10 as the base for the exponent?',
    opts: [],
    ans: -1,
    exp: 'Answer: `45.67891 × 10^-3` — Shifting the decimal point 3 places right puts it after the second significant digit (`45.67891`, 7 digits total), giving $45.67891 \\times 10^{-3}$.',
  },
  {
    id: 'cs19-q15',
    numberLabel: '15',
    year: YEAR,
    unit: 'IEEE-754',
    layoutTag: 'Short Answer',
    kind: 'structured',
    marks: '1 mark',
    text: 'The IEEE single-precision format for floating-point representation uses 32 bits, which is divided as follows: <code>sign -> 1 bit</code>, <code>mantissa -> 23 bits</code> and <code>exponent -> 8 bits</code>. If the decimal number $7.3125_{10}$ is represented in this format, what will be the correct mantissa? You may omit any trailing zeros in your answer (i.e., no need to write insignificant 0 digits).',
    opts: [],
    ans: -1,
    exp: 'Answer: `110101` — Converting $7.3125_{10}$ to binary: $7 = 111_2$ and $0.3125 = 5/16 = 0.0101_2$, so $7.3125_{10} = 111.0101_2 = 1.110101_2 \\times 2^2$. Dropping the implicit leading `1.`, the stored 23-bit mantissa (without trailing zeros) is `110101`.',
  },
  {
    id: 'cs19-q16',
    numberLabel: '16',
    year: YEAR,
    unit: 'Character Encoding',
    layoutTag: 'Yes / No',
    text: "Can we say that the 8-bit ASCII representation of the digit <code>'7'</code> is $00110111_2$, considering the following interaction with the Python interpreter?",
    code: `>>> ord('1')
49
>>> ord('8')
56`,
    opts: ['Yes', 'No'],
    ans: 0,
    exp: "Since digits are consecutive in ASCII and `ord('8')` is $56$, `ord('7')` is $55$. In 8-bit binary, $55 = 32 + 16 + 4 + 2 + 1 = 00110111_2$.",
  },
  {
    id: 'cs19-q17',
    numberLabel: '17',
    year: YEAR,
    unit: 'Loops',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `a=0
for b in range(-100,1000,5):
    for c in range(-1,2):
        a += c
print (a)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `0` — The inner loop iterates over `c = -1, 0, 1`, whose sum is $-1 + 0 + 1 = 0$ on every iteration of the outer loop.',
  },
  {
    id: 'cs19-q18',
    numberLabel: '18',
    year: YEAR,
    unit: 'Loops',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `count = 1
sum = 0
for count in range(0,10,2):
    sum = sum + 1
else:
    sum = sum + 10
sum = sum + 20
print (sum)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `35` — `range(0, 10, 2)` yields 5 values (`0, 2, 4, 6, 8`), so `sum` becomes `5`. Because the loop completes without `break`, the `else` block runs (`sum = 15`), followed by `sum = 15 + 20 = 35`.',
  },
  {
    id: 'cs19-q19',
    numberLabel: '19',
    year: YEAR,
    unit: 'Loops',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `i = 0
while i < 5:
    i += 1
    if i == 3:
        print(i)
        break
else:
    print(i)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `3` — When `i` reaches `3`, it prints `3` and executes `break`, which skips the `while...else` clause.',
  },
  {
    id: 'cs19-q20',
    numberLabel: '20',
    year: YEAR,
    unit: 'Loops',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `x=0
p = 2
while (p < 10):
    q = 2
    while (q < p):
        if not(p%q): q = p
        q += 1
    if (q > p) : x += p
    p += 1
print(x)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `27` — When `p` has a divisor `q < p` (i.e., `p` is composite), `q` is set to `p` and then incremented to `p + 1`, making `q > p` true so `p` is added to `x`. The composite numbers in $2..9$ are $4, 6, 8, 9$, and $4 + 6 + 8 + 9 = 27$.',
  },
  {
    id: 'cs19-q21',
    numberLabel: '21',
    year: YEAR,
    unit: 'Loops',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `a = 0
for i in range(5):
    if i == 2 : continue
    a += i
print (a)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `8` — Sums `0 + 1 + 3 + 4 = 8`, skipping `i = 2`.',
  },
  {
    id: 'cs19-q22',
    numberLabel: '22',
    year: YEAR,
    unit: 'Loops',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `a=0
i=0
while (i < 3):
    i += 1
    j = 0
    while (j < 3):
        j += 1
        if i == 2 : continue
        a += j
print (a)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `12` — For `i = 1`, `a` increases by $1 + 2 + 3 = 6$. For `i = 2`, `continue` skips `a += j`. For `i = 3`, `a` increases by $1 + 2 + 3 = 6$. Total `a = 12`.',
  },
  {
    id: 'cs19-q23',
    numberLabel: '23',
    year: YEAR,
    unit: 'Lists',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `list = ['a', 'b', 'c', 'd', 'e', 'f', 'g' ]
list[-3] = 'x'
print (list[3])`,
    opts: [],
    ans: -1,
    exp: "Answer: `d` — `list[-3]` modifies index `4` (`'e'` → `'x'`), leaving `list[3]` unchanged as `'d'`.",
  },
  {
    id: 'cs19-q24',
    numberLabel: '24',
    year: YEAR,
    unit: 'Strings',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `x = "University of Moratuwa"
print (x[6] + x[7] + x[-6:-4] + x[-14:-16])`,
    opts: [],
    ans: -1,
    exp: "Answer: `sira` — `x[6]` is `'s'`, `x[7]` is `'i'`, `x[-6:-4]` is `'ra'`, and `x[-14:-16]` is `''` (empty string because start index exceeds stop index with positive step). Concatenation gives `sira`.",
  },
  {
    id: 'cs19-q25',
    numberLabel: '25',
    year: YEAR,
    unit: 'Loops & Strings',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `for i in range(6,5,-1): print(str(i) * i)`,
    opts: [],
    ans: -1,
    exp: "Answer: `666666` — `range(6, 5, -1)` yields only `i = 6`, so `str(6) * 6` prints `666666`.",
  },
  {
    id: 'cs19-q26',
    numberLabel: '26',
    year: YEAR,
    unit: 'Functions & Mutability',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `def myFunc( a ):
    a[0] = 100
    return
x = [10,20,30]
myFunc(x)
print (x)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `[100, 20, 30]` — Lists are mutable and passed by object reference, so `a[0] = 100` mutates `x` in place.',
  },
  {
    id: 'cs19-q27',
    numberLabel: '27',
    year: YEAR,
    unit: 'Functions',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `def printme(a = "Moratuwa" , b = "University" ):
    print (a,b)
    return
printme(b="Campus")`,
    opts: [],
    ans: -1,
    exp: 'Answer: `Moratuwa Campus` — `a` takes its default `"Moratuwa"` while `b` is overridden by the keyword argument `"Campus"`.',
  },
  {
    id: 'cs19-q28',
    numberLabel: '28',
    year: YEAR,
    unit: 'Functions & Scope',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `dept = "C"
def sum( arg1 , arg2="E"):
    global dept
    dept += arg1 + arg2
    return
sum("S")
print (dept)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `CSE` — `global dept` allows `sum("S")` to append `"S" + "E"` to `"C"`, producing `"CSE"`.',
  },
  {
    id: 'cs19-q29',
    numberLabel: '29',
    year: YEAR,
    unit: 'Functions',
    layoutTag: 'Code Trace',
    text: 'What will be the result when the following Python code is run?',
    code: `def addnum( *q ):
    sum = 1
    for a in q:
        sum *= a
    return sum
print (addnum() * addnum(5,6,7))`,
    opts: [
      'Will print 210.',
      'Will print 18.',
      'Code will execute but will exit with an error.',
      'Code will not execute.',
    ],
    ans: 0,
    exp: '`addnum()` iterates over an empty tuple and returns `1`. `addnum(5, 6, 7)` returns $1 \\times 5 \\times 6 \\times 7 = 210$. Thus `1 * 210` prints `210`.',
  },
  {
    id: 'cs19-q30',
    numberLabel: '30',
    year: YEAR,
    unit: 'List Comprehensions',
    layoutTag: 'Code Analysis',
    text: 'What will be returned by the following Python function?',
    code: `def findList( inputList ):
    return [i for i in inputList if i%2 == 1 ]`,
    opts: [
      'a list of all the even numbers in the input list.',
      'a list of all the odd numbers in the input list.',
      'a list of all the numbers in the input list, sorted in ascending order.',
      'the number or two numbers in the middle of the input list.',
    ],
    ans: 1,
    exp: '`i % 2 == 1` filters for odd integers, returning a list of all odd numbers in `inputList`.',
  },
  {
    id: 'cs19-q31',
    numberLabel: '31',
    year: YEAR,
    unit: 'String Formatting',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `print ("%s%o" % ('age=', 15))`,
    opts: [],
    ans: -1,
    exp: 'Answer: `age=17` — `%s` formats `\'age=\'` as a string and `%o` formats $15_{10}$ in octal ($15_{10} = 17_8$).',
  },
  {
    id: 'cs19-q32',
    numberLabel: '32',
    year: YEAR,
    unit: 'Lists',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `x=[1,5,1,2,8,6,2]
x.remove(2)
y = 0
for i in x: y += i
print(y)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `23` — `x.remove(2)` removes only the first occurrence of `2`, leaving `[1, 5, 1, 8, 6, 2]`, whose sum is $1 + 5 + 1 + 8 + 6 + 2 = 23$.',
  },
  {
    id: 'cs19-q33',
    numberLabel: '33',
    year: YEAR,
    unit: 'Nested Lists',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `a = [[1,2],[3,4,5,6],[7,8,9],[10,11,12,13,14]]
print (a[3][1]+a[1][3])`,
    opts: [],
    ans: -1,
    exp: 'Answer: `17` — `a[3][1]` is `11` and `a[1][3]` is `6`; $11 + 6 = 17$.',
  },
  {
    id: 'cs19-q34',
    numberLabel: '34',
    year: YEAR,
    unit: 'Functions & Scope',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `def changeme( mylist ):
    myList = [1,2,3]
    return
myList = [10,20,30]
changeme( myList )
sum = 0
for i in myList: sum += i
print(sum)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `60` — Inside `changeme`, `myList = [1, 2, 3]` binds a local variable and does not affect the global `myList = [10, 20, 30]`. The sum is $10 + 20 + 30 = 60$.',
  },
  {
    id: 'cs19-q35',
    numberLabel: '35',
    year: YEAR,
    unit: 'Lists & Loops',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `numList = [1,2,4,7,3,4,2,1]
selectList = []
for i in numList:
    if (i%2==0) and (i not in selectList):
        selectList.append(i)
print (selectList)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `[2, 4]` — Collects unique even numbers from `numList` in order of first appearance.',
  },
  // Q36–Q39: Iterative myatoi
  {
    id: 'cs19-q36',
    numberLabel: '36',
    year: YEAR,
    unit: 'Algorithms',
    layoutTag: 'Fill-in-Code',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs19-myatoi-iter',
    sharedTitle: 'Questions 36 – 39 · Iterative myatoi()',
    sharedContext: MYATOI_ITER_CONTEXT,
    sharedCode: MYATOI_ITER_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(P)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `0` — `a` is the accumulator initialized to `0` before processing digits.',
  },
  {
    id: 'cs19-q37',
    numberLabel: '37',
    year: YEAR,
    unit: 'Algorithms',
    layoutTag: 'Fill-in-Code',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs19-myatoi-iter',
    sharedTitle: 'Questions 36 – 39 · Iterative myatoi()',
    sharedContext: MYATOI_ITER_CONTEXT,
    sharedCode: MYATOI_ITER_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(Q)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `len(string)` — `b` stores the number of characters in `string`.',
  },
  {
    id: 'cs19-q38',
    numberLabel: '38',
    year: YEAR,
    unit: 'Algorithms',
    layoutTag: 'Fill-in-Code',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs19-myatoi-iter',
    sharedTitle: 'Questions 36 – 39 · Iterative myatoi()',
    sharedContext: MYATOI_ITER_CONTEXT,
    sharedCode: MYATOI_ITER_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(R)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `b` (or `0, b`) — Iterates `i` from `0` to `b - 1` across every character of `string`.',
  },
  {
    id: 'cs19-q39',
    numberLabel: '39',
    year: YEAR,
    unit: 'Algorithms',
    layoutTag: 'Fill-in-Code',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs19-myatoi-iter',
    sharedTitle: 'Questions 36 – 39 · Iterative myatoi()',
    sharedContext: MYATOI_ITER_CONTEXT,
    sharedCode: MYATOI_ITER_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(S)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `10 * a` (or `a * 10`) — Shifts the accumulated decimal value left by one digit before adding the next digit.',
  },
  // Q40–Q41: Recursive myatoi
  {
    id: 'cs19-q40',
    numberLabel: '40',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Fill-in-Code',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs19-myatoi-rec',
    sharedTitle: 'Questions 40 – 41 · Recursive myatoi()',
    sharedContext: MYATOI_REC_CONTEXT,
    sharedCode: MYATOI_REC_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(T)</strong>.',
    opts: [],
    ans: -1,
    exp: "Answer: `ord(string[0]) - ord('0')` — Base case when `n == 1`: returns the integer value of the first digit.",
  },
  {
    id: 'cs19-q41',
    numberLabel: '41',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Fill-in-Code',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs19-myatoi-rec',
    sharedTitle: 'Questions 40 – 41 · Recursive myatoi()',
    sharedContext: MYATOI_REC_CONTEXT,
    sharedCode: MYATOI_REC_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(U)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `10 * myatoi(string, n - 1)` — Recursively converts the first `n - 1` digits, multiplies by 10, and adds the `n`-th digit.',
  },
  // Q42–Q49: Stack ADT
  {
    id: 'cs19-q42',
    numberLabel: '42',
    year: YEAR,
    unit: 'Data Structures (Stack)',
    layoutTag: 'Fill-in-Code',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs19-stack',
    sharedTitle: 'Questions 42 – 49 · Stack ADT',
    sharedContext: STACK_CONTEXT,
    sharedCode: STACK_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(A)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `len(stack)` (or `5`) — Sets `maxSize` to the capacity of the fixed-size `stack` list.',
  },
  {
    id: 'cs19-q43',
    numberLabel: '43',
    year: YEAR,
    unit: 'Data Structures (Stack)',
    layoutTag: 'Fill-in-Code',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs19-stack',
    sharedTitle: 'Questions 42 – 49 · Stack ADT',
    sharedContext: STACK_CONTEXT,
    sharedCode: STACK_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(B)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `0` — Initializes `top` to `0` (index of the next free slot, since `push` writes before incrementing `top` and `pop` decrements before reading).',
  },
  {
    id: 'cs19-q44',
    numberLabel: '44',
    year: YEAR,
    unit: 'Data Structures (Stack)',
    layoutTag: 'Fill-in-Code',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs19-stack',
    sharedTitle: 'Questions 42 – 49 · Stack ADT',
    sharedContext: STACK_CONTEXT,
    sharedCode: STACK_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(C)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `top >= maxSize` (or `top == maxSize`) — Checks whether the stack is full before pushing.',
  },
  {
    id: 'cs19-q45',
    numberLabel: '45',
    year: YEAR,
    unit: 'Data Structures (Stack)',
    layoutTag: 'Fill-in-Code',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs19-stack',
    sharedTitle: 'Questions 42 – 49 · Stack ADT',
    sharedContext: STACK_CONTEXT,
    sharedCode: STACK_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(D)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `stack[top]` — Stores `data` at the current `top` index.',
  },
  {
    id: 'cs19-q46',
    numberLabel: '46',
    year: YEAR,
    unit: 'Data Structures (Stack)',
    layoutTag: 'Fill-in-Code',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs19-stack',
    sharedTitle: 'Questions 42 – 49 · Stack ADT',
    sharedContext: STACK_CONTEXT,
    sharedCode: STACK_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(E)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `top + 1` — Advances `top` to the next free index after pushing (`top = top + 1`).',
  },
  {
    id: 'cs19-q47',
    numberLabel: '47',
    year: YEAR,
    unit: 'Data Structures (Stack)',
    layoutTag: 'Fill-in-Code',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs19-stack',
    sharedTitle: 'Questions 42 – 49 · Stack ADT',
    sharedContext: STACK_CONTEXT,
    sharedCode: STACK_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(F)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `top <= 0` (or `top == 0`) — Checks whether the stack is empty before popping.',
  },
  {
    id: 'cs19-q48',
    numberLabel: '48',
    year: YEAR,
    unit: 'Data Structures (Stack)',
    layoutTag: 'Fill-in-Code',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs19-stack',
    sharedTitle: 'Questions 42 – 49 · Stack ADT',
    sharedContext: STACK_CONTEXT,
    sharedCode: STACK_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(G)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `top - 1` — Decrements `top` to point to the most recently pushed element (`top = top - 1`).',
  },
  {
    id: 'cs19-q49',
    numberLabel: '49',
    year: YEAR,
    unit: 'Data Structures (Stack)',
    layoutTag: 'Fill-in-Code',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs19-stack',
    sharedTitle: 'Questions 42 – 49 · Stack ADT',
    sharedContext: STACK_CONTEXT,
    sharedCode: STACK_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(H)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `stack[top]` — Retrieves the element at the decremented `top` index to return.',
  },
  // Q50–Q51: Binary tree traversal
  {
    id: 'cs19-q50',
    numberLabel: '50',
    year: YEAR,
    unit: 'Data Structures (Trees)',
    layoutTag: 'Fill-in-Code',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs19-btree',
    sharedTitle: 'Questions 50 – 51 · Binary Tree Traversal',
    sharedContext: BTREE_CONTEXT,
    sharedCode: BTREE_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(I)</strong>.',
    opts: [],
    ans: -1,
    exp: "Answer: `root != 'X'` (or `root[0] != 'X'`) — Stops recursion when reaching a leaf sentinel `'X'`.",
  },
  {
    id: 'cs19-q51',
    numberLabel: '51',
    year: YEAR,
    unit: 'Data Structures (Trees)',
    layoutTag: 'Fill-in-Code',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs19-btree',
    sharedTitle: 'Questions 50 – 51 · Binary Tree Traversal',
    sharedContext: BTREE_CONTEXT,
    sharedCode: BTREE_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(J)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `traverse(root[1])` — Recursively traverses the left subtree before printing `root[0]` and traversing the right subtree, producing inorder output `A E B G C F D`.',
  },
  // Q52–Q55: Recursive insertion sort
  {
    id: 'cs19-q52',
    numberLabel: '52',
    year: YEAR,
    unit: 'Sorting Algorithms',
    layoutTag: 'Fill-in-Code',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs19-isort',
    sharedTitle: 'Questions 52 – 55 · Recursive Insertion Sort',
    sharedContext: ISORT_CONTEXT,
    sharedCode: ISORT_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(K)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `array, n - 1` — Recursively sorts the first `n - 1` elements.',
  },
  {
    id: 'cs19-q53',
    numberLabel: '53',
    year: YEAR,
    unit: 'Sorting Algorithms',
    layoutTag: 'Fill-in-Code',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs19-isort',
    sharedTitle: 'Questions 52 – 55 · Recursive Insertion Sort',
    sharedContext: ISORT_CONTEXT,
    sharedCode: ISORT_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(L)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `array[n - 1]` — Saves the last element of the `n`-element prefix to insert into the sorted subarray.',
  },
  {
    id: 'cs19-q54',
    numberLabel: '54',
    year: YEAR,
    unit: 'Sorting Algorithms',
    layoutTag: 'Fill-in-Code',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs19-isort',
    sharedTitle: 'Questions 52 – 55 · Recursive Insertion Sort',
    sharedContext: ISORT_CONTEXT,
    sharedCode: ISORT_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(M)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `j >= 0 and array[j] > last` — Continues shifting elements right while within bounds and `array[j]` is greater than `last`.',
  },
  {
    id: 'cs19-q55',
    numberLabel: '55',
    year: YEAR,
    unit: 'Sorting Algorithms',
    layoutTag: 'Fill-in-Code',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs19-isort',
    sharedTitle: 'Questions 52 – 55 · Recursive Insertion Sort',
    sharedContext: ISORT_CONTEXT,
    sharedCode: ISORT_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(N)</strong>.',
    opts: [],
    ans: -1,
    exp: 'Answer: `array[j + 1] = array[j]` — Shifts `array[j]` one position to the right to make room for `last`.',
  },
  // Q56–Q70: Computer Architecture & Arduino
  {
    id: 'cs19-q56',
    numberLabel: '56',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Concept',
    text: 'The instruction currently being executed is stored in',
    opts: [
      'Program Counter',
      'Instruction Register',
      'Accumulator',
      'Program Status Word Register',
    ],
    ans: 1,
    exp: 'The Instruction Register (IR) holds the current instruction fetched from memory while it is decoded and executed.',
  },
  {
    id: 'cs19-q57',
    numberLabel: '57',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Concept',
    text: 'During the execution of a program which register gets initialized first',
    opts: [
      'Program Counter',
      'Instruction Register',
      'Accumulator',
      'Program Status Word Register',
    ],
    ans: 0,
    exp: 'The Program Counter (PC) is initialized first with the memory address of the first instruction so the fetch-decode-execute cycle can begin.',
  },
  {
    id: 'cs19-q58',
    numberLabel: '58',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Concept',
    text: 'What characteristics of RAM memory makes it not suitable for permanent storage?',
    opts: ['Too slow', 'Unreliable', 'Volatile', 'None of the above'],
    ans: 2,
    exp: 'RAM is volatile: its contents are lost when power is turned off.',
  },
  {
    id: 'cs19-q59',
    numberLabel: '59',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Concept',
    text: 'Accumulator is being used to',
    opts: [
      'Store the status of the last operation carried out by ALU',
      'Store the address of the next instruction',
      'Store the result of ALU',
      'None of the above',
    ],
    ans: 2,
    exp: 'The Accumulator register stores intermediate arithmetic and logical results produced by the ALU.',
  },
  {
    id: 'cs19-q60',
    numberLabel: '60',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Concept',
    text: 'The digital information is stored on the hard disk by?',
    opts: [
      'Applying a suitable electric pulse',
      'Applying a suitable magnetic field',
      'Applying a suitable nuclear field',
      'Using optic waves',
    ],
    ans: 1,
    exp: 'Hard disk drives store bits by magnetizing tiny regions on ferromagnetic platters using a magnetic field.',
  },
  {
    id: 'cs19-q61',
    numberLabel: '61',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Concept',
    text: 'Which of the following is a CPU performance improvement technique?',
    opts: [
      'Instruction pipelining',
      'Compiler Loop unrolling',
      'Dead code elimination',
      'None of the above',
    ],
    ans: 0,
    exp: 'Instruction pipelining is a hardware CPU performance technique; loop unrolling and dead code elimination are compiler optimizations.',
  },
  {
    id: 'cs19-q62',
    numberLabel: '62',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Concept',
    text: 'Which of the following statements is <strong>correct</strong> with respect to main memory?',
    opts: [
      'Each memory location has a unique address',
      'A memory location can only be read a limited number of times',
      'Writing a new value to a memory location stores both new and the previous value of that location',
      'Above (a) and (c)',
    ],
    ans: 0,
    exp: 'Each main memory location has a unique address; reads are non-destructive and unlimited, while writes overwrite the previous value.',
  },
  {
    id: 'cs19-q63',
    numberLabel: '63',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Concept',
    text: "Which of the following statements is <strong>incorrect</strong> about limitations of Von Neumann's architecture?",
    opts: [
      'Each operation is carried out only by the CPU',
      'Every movement of data must be made via the CPU',
      'Memory is the only "Direct Access" storage device for the CPU',
      'Multiple operations can be carried out by the CPU at any time',
    ],
    ans: 3,
    exp: 'Classic Von Neumann architecture executes instructions sequentially through a single shared bus (Von Neumann bottleneck), not multiple operations simultaneously.',
  },
  {
    id: 'cs19-q64',
    numberLabel: '64',
    year: YEAR,
    unit: 'Memory Hierarchy',
    layoutTag: 'Concept',
    text: 'When considering the speed of access, which lists from the slowest to the fastest?',
    opts: [
      'Secondary Storage, Main Memory (RAM), L2 Cache, L1 Cache, Registers',
      'L1 Cache, L2 Cache, Secondary Storage, Registers, Main Memory (RAM)',
      'Main Memory (RAM), L1 Cache, L2 Cache, Registers, Secondary Storage',
      'Secondary Storage, Main Memory (RAM), Registers, L2 Cache, L1 Cache',
    ],
    ans: 0,
    exp: 'Access speed increases moving closer to the CPU: Secondary Storage < Main Memory (RAM) < L2 Cache < L1 Cache < Registers.',
  },
  {
    id: 'cs19-q65',
    numberLabel: '65',
    year: YEAR,
    unit: 'Pipelining',
    layoutTag: 'Calculation',
    kind: 'structured',
    marks: '1 mark',
    text: 'Suppose a CPU has 3 stage pipelining, i.e., fetching, decoding and executing. Fetching takes 1 ns, decoding takes 1.2 ns and executing takes 1ns. What is the time to execute 100 instructions if pipelining is used?',
    opts: [],
    ans: -1,
    exp: 'Answer: `122.4 ns` — The pipeline clock period is determined by the slowest stage: $T = \\max(1, 1.2, 1) = 1.2\\text{ ns}$. For $k = 3$ stages and $n = 100$ instructions, total time is $(k + n - 1) \\times T = (3 + 100 - 1) \\times 1.2 = 102 \\times 1.2 = 122.4\\text{ ns}$. (Note: some student keys compute $1 + 100 \\times 1.2 + 1 = 122\\text{ ns}$ or $121\\text{ ns}$ without synchronous stage clocking.)',
  },
  {
    id: 'cs19-q66',
    numberLabel: '66',
    year: YEAR,
    unit: 'Pipelining',
    layoutTag: 'Concept',
    text: 'Which of the following is <strong>incorrect</strong> about pipelining?',
    opts: [
      'Pipelining reduces the execution time of an instruction',
      'Pipelining increases the number of instructions that can be executed in a given time',
      'Multiple instructions can be in the instruction cycle at the same time',
      'Pipelining is an extension of the idea of instruction pre-fetching',
    ],
    ans: 0,
    exp: 'Pipelining increases instruction throughput (instructions per unit time), not the latency (execution time) of a single individual instruction.',
  },
  {
    id: 'cs19-q67',
    numberLabel: '67',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Concept',
    text: 'Which of the following statements is <strong>incorrect</strong>?',
    opts: [
      'Size of the instruction set is a factor that determines the processing capabilities of the CPU',
      'CPU Instructions typically include data movement, Arithmetic and logical operations',
      'Control Unit is responsible for decoding the instruction',
      'Every instruction requires operand fetch prior to executing it',
    ],
    ans: 3,
    exp: 'Not every instruction requires an operand fetch (e.g., `NOP`, `HALT`, or instructions operating on implicit registers).',
  },
  {
    id: 'cs19-q68',
    numberLabel: '68',
    year: YEAR,
    unit: 'Arduino',
    layoutTag: 'Concept',
    text: 'Which of the following is <strong>incorrect</strong> regarding the Arduino platform?',
    opts: [
      'Arduino projects can communicate with software running on a computer',
      'Cross-compiling can be used to download a program into the Arduino board',
      'The pinMode must be set before reading from analog ports',
      'None of the above',
    ],
    ans: 2,
    exp: 'In Arduino, `analogRead()` works directly on analog input pins without requiring a prior `pinMode()` call, so statement (c) is incorrect.',
  },
  {
    id: 'cs19-q69',
    numberLabel: '69',
    year: YEAR,
    unit: 'Arduino',
    layoutTag: 'Code Analysis',
    text: 'Consider the following Arduino program code.<br/><br/>Which of the following <strong>correctly</strong> describes the above code?',
    code: `void setup() {
    pinMode(13, OUTPUT);
}

void loop() {
    digitalWrite(13, HIGH);
    delay(1000);
    digitalWrite(13, LOW);
    delay(1000);
}`,
    opts: [
      'Turns on an LED for one second, then off for one second, repeatedly.',
      'Turns on 13 LEDs at once for one second, then off for one second, repeatedly',
      'Turns on an LED for one second and then turns it off for one time only.',
      'Turns on 13 LEDs at once for one second, then turn them off for one time only.',
    ],
    ans: 0,
    exp: 'Pin 13 is configured as an output (connected to the built-in LED), and `loop()` repeats indefinitely: HIGH for 1000 ms (1 s), then LOW for 1000 ms (1 s).',
  },
  {
    id: 'cs19-q70',
    numberLabel: '70',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Calculation',
    kind: 'structured',
    marks: '1 mark',
    text: 'A microprocessor has a 16-bit program counter register. What is the maximum number of memory addresses that can be connected to the microprocessor?',
    opts: [],
    ans: -1,
    exp: 'Answer: `65536` (or $2^{16}$) — A 16-bit program counter can address $2^{16} = 65536$ distinct memory locations.',
  },
  {
    id: 'cs19-q71',
    numberLabel: '71',
    year: YEAR,
    unit: 'Programming Errors',
    layoutTag: 'Fill-in-the-Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'During the execution of a program, unexpected termination will be caused by run-time errors and incorrect output will be caused by ............ errors. (fill the blank)',
    opts: [],
    ans: -1,
    exp: 'Answer: `logical` (or `logic` / `semantic`) — Logical errors allow a program to run to completion without crashing, but produce incorrect results.',
  },
  {
    id: 'cs19-q72',
    numberLabel: '72',
    year: YEAR,
    unit: 'Compilation Process',
    layoutTag: 'Fill-in-the-Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'In the last stage of translating source code in some high-level languages into machine code, the ............ combines the program object code with other required object code to produce an executable file that will be saved on disk. (fill the blank)',
    opts: [],
    ans: -1,
    exp: 'Answer: `linker` — The linker combines compiled object files and libraries into a final executable.',
  },
  {
    id: 'cs19-q73',
    numberLabel: '73',
    year: YEAR,
    unit: 'Algorithms',
    layoutTag: 'Algorithm Trace',
    kind: 'structured',
    marks: '1 mark',
    text: 'What is the output of the following algorithm if the inputs are <code>L=[5,2,4,9,6]</code> and <code>k=4</code>?',
    code: `1.  Start
2.  Input list L of N numbers  // list index starts at 0
3.  Input number k
4.  i <- 0 and T <- 0
5.  If L[i] <= k then go to step 7
6.  T <- T + L[i]
7.  i <- i + 1
8.  If i < N go to step 5
9.  Output T
10. Stop`,
    opts: [],
    ans: -1,
    exp: 'Answer: `20` — The algorithm sums all elements in `L` strictly greater than `k = 4`: $5 + 9 + 6 = 20$.',
  },
  // Q74–Q76: Fig. 1 flowchart
  {
    id: 'cs19-q74',
    numberLabel: '74',
    year: YEAR,
    unit: 'Flowcharts',
    layoutTag: 'Flowchart Blank',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs19-fig1-group',
    sharedTitle: 'Questions 74 – 76 · Fig. 1 Flowchart',
    sharedContext: FIG1_CONTEXT,
    diagram: 'cs19-fig1',
    diagramLabel: 'Fig. 1',
    diagramAlt: 'Flowchart inserting even numbers from input into list L',
    text: 'For the algorithm to work as expected, what should be in blank <strong>(P)</strong> in Fig. 1?',
    opts: [],
    ans: -1,
    exp: 'Answer: `X % 2 == 0` (or `X is even`) — Tests whether the input number `X` is even.',
  },
  {
    id: 'cs19-q75',
    numberLabel: '75',
    year: YEAR,
    unit: 'Flowcharts',
    layoutTag: 'Flowchart Blank',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs19-fig1-group',
    sharedTitle: 'Questions 74 – 76 · Fig. 1 Flowchart',
    sharedContext: FIG1_CONTEXT,
    diagram: 'cs19-fig1',
    diagramLabel: 'Fig. 1',
    diagramAlt: 'Flowchart inserting even numbers from input into list L',
    text: 'For the algorithm to work as expected, what should be in blank <strong>(Q)</strong> in Fig. 1?',
    opts: [],
    ans: -1,
    exp: 'Answer: `L.append(X)` (or `L[n] <- X`) — Inserts the even number `X` into list `L`.',
  },
  {
    id: 'cs19-q76',
    numberLabel: '76',
    year: YEAR,
    unit: 'Flowcharts',
    layoutTag: 'Flowchart Trace',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs19-fig1-group',
    sharedTitle: 'Questions 74 – 76 · Fig. 1 Flowchart',
    sharedContext: FIG1_CONTEXT,
    diagram: 'cs19-fig1',
    diagramLabel: 'Fig. 1',
    diagramAlt: 'Flowchart inserting even numbers from input into list L',
    text: 'Suppose 300 positive integers were input to the algorithm in Fig. 1 and there were equal number of even and odd numbers in every group of 100 inputs, in the sequential order of inputs. How many even numbers would be there in the output?',
    opts: [],
    ans: -1,
    exp: 'Answer: `100` — In Fig. 1, the `N` branch bypasses `n <- n + 1`, so `n` only increments when an even number is inserted. The loop runs until `n == 100` (reached after 200 inputs), outputting `100` even numbers.',
  },
  {
    id: 'cs19-q77',
    numberLabel: '77',
    year: YEAR,
    unit: 'Python Types',
    layoutTag: 'Code Output',
    text: 'What will be the output of the following Python code?',
    code: `type(100/4*int('1000'))`,
    opts: ["<class 'int'>", "<class 'str'>", "<class 'float'>", 'None of the above'],
    ans: 2,
    exp: "In Python 3, `/` always performs true division returning a `float` (`100 / 4 == 25.0`). Multiplying `25.0 * 1000` yields `25000.0`, whose type is `<class 'float'>`.",
  },
  {
    id: 'cs19-q78',
    numberLabel: '78',
    year: YEAR,
    unit: 'Python Operators',
    layoutTag: 'Code Output',
    text: 'What will be the output of the following Python code?',
    code: `print((10/5)**len("Moratuwa")-1)`,
    opts: ['255', "'255'", '255.0', 'None of the above'],
    ans: 2,
    exp: 'In Python 3, `10 / 5` is `2.0` (`float`) and `len("Moratuwa")` is `8`. Thus $2.0^8 - 1 = 256.0 - 1 = 255.0$.',
  },
  {
    id: 'cs19-q79',
    numberLabel: '79',
    year: YEAR,
    unit: 'Python Objects',
    layoutTag: 'Code Analysis',
    text: 'Consider the following Python code.<br/><br/>Which of the following is <strong>correct</strong> about the code above?',
    code: `a = b = 8
c, d = 8, 8`,
    opts: [
      '1 integer object is created',
      '2 integer objects are created',
      'More than 2 integer objects are created',
      'None of the above',
    ],
    ans: 0,
    exp: 'Python interns small integers (including `8`), so `a`, `b`, `c`, and `d` all reference the same single integer object `8`.',
  },
  {
    id: 'cs19-q80',
    numberLabel: '80',
    year: YEAR,
    unit: 'Lists & Strings',
    layoutTag: 'Code Analysis',
    text: 'Consider the following Python code.<br/><br/>Which of the following is <strong>correct</strong> about the above 4 lines of code?',
    code: `y = [1,[2,3],'earth']
x = "moon"
y[1][1] = 5
y[2] = y[2] + x`,
    opts: [
      'Code will be executed without a problem.',
      'The third line has an error; there is no other error.',
      'The fourth line has an error; there is no other error.',
      'The third and fourth lines have errors.',
    ],
    ans: 0,
    exp: 'Lists are mutable: `y[1][1] = 5` updates the nested list to `[2, 5]`, and `y[2] = y[2] + x` replaces `y[2]` with `"earthmoon"`. No errors occur.',
  },
];
