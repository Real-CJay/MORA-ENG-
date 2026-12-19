import type { PlaygroundQuestion } from '../types';

const YEAR = '16 Batch · May 2017';

const FIG1_SHARED_CONTEXT =
  'Consider the flowchart in Fig 1 to answer the next two questions. Assume <code>A</code> is an array of 500 elements, where each element is a positive number; array index starts at 0. The flowchart is expected to output the largest element in array <code>A</code>.';

const NUM_REP_SHARED_CONTEXT =
  "<strong>Note on number representations:</strong> In Python, hexadecimal, octal and binary numbers are specified with the prefix <code>'0x'</code>, <code>'0'</code> and <code>'0b'</code>, respectively. For example, $19_{10}$ is represented in hexadecimal, octal and binary as <code>0x13</code>, <code>023</code> and <code>0b10011</code>, respectively.";

export const CS1033_2017_QUESTIONS: PlaygroundQuestion[] = [
  {
    id: 'cs17-q1',
    numberLabel: '1',
    year: YEAR,
    unit: 'Number Systems',
    layoutTag: 'MCQ',
    text: "An integer N is represented in 8-bit two's complement notation as $1111\\ 0011_2$. Which of the following is the <strong>correct</strong> decimal value of N?",
    opts: ['$243_{10}$', '$-13_{10}$', '$-125_{10}$', '$-243_{10}$'],
    ans: 1,
    exp: "The MSB is 1, so the number is negative. Inverting all bits of `1111 0011` gives `0000 1100` (12), and adding 1 gives `0000 1101` (13), so the value is $-13_{10}$.",
  },
  {
    id: 'cs17-q2',
    numberLabel: '2',
    year: YEAR,
    unit: 'Number Systems',
    layoutTag: 'Short Answer',
    kind: 'structured',
    marks: '1 mark',
    text: "What will be the 8-bit two's complement representation for $-124_{10}$?",
    opts: [],
    ans: -1,
    exp: 'Answer: `10000100` (or `1000 0100`) — $+124_{10} = 0111\\ 1100_2$. Inverting the bits gives `1000 0011`, and adding 1 yields `1000 0100` ($-128 + 4 = -124$).',
  },
  {
    id: 'cs17-q3',
    numberLabel: '3',
    year: YEAR,
    unit: 'Floating Point',
    layoutTag: 'Short Answer',
    kind: 'structured',
    marks: '1 mark',
    text: 'How will the number $45612.3789_{10}$ be represented in a decimal floating-point notation which has a 5-digit mantissa, the decimal point after the second digit from left and 10 as the base for the exponent?',
    opts: [],
    ans: -1,
    exp: 'Answer: `45.612 × 10^3` (or `45.612e+3`) — Shifting the decimal point 3 places to the left puts it after the second digit (`45.6123789 × 10^3`); rounding to a 5-digit mantissa gives $45.612 \\times 10^3$.',
  },
  {
    id: 'cs17-q4',
    numberLabel: '4',
    year: YEAR,
    unit: 'Floating Point',
    layoutTag: 'Short Answer',
    kind: 'structured',
    marks: '1 mark',
    text: 'The IEEE single-precision format for floating-point representation uses 32 bits, which is divided as follows: <code>sign -> 1 bit</code>, <code>mantissa -> 23 bits</code> and <code>exponent -> 8 bits</code>. If the decimal number $31.3125_{10}$ is represented in this format, what will be the 8-bit exponent?',
    opts: [],
    ans: -1,
    exp: 'Answer: `10000011` — $31.3125_{10} = 11111.0101_2 = 1.11110101_2 \\times 2^4$. With the IEEE-754 single-precision bias of 127, the biased exponent is $4 + 127 = 131_{10} = 10000011_2$.',
  },
  {
    id: 'cs17-q5',
    numberLabel: '5',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'Yes / No',
    text: 'Suppose you buy a new hard disk and the disk packaging says its capacity is 1 TB. Does this mean the disk has a capacity of $1024 \\times 2^{30}$ bytes?',
    opts: ['Yes', 'No'],
    ans: 1,
    exp: 'Hard disk manufacturers use decimal SI units, where $1\\text{ TB} = 10^{12}$ bytes, whereas $1024 \\times 2^{30} = 2^{40}$ bytes is $1\\text{ TiB}$ (tebibyte).',
  },
  {
    id: 'cs17-q6',
    numberLabel: '6',
    year: YEAR,
    unit: 'Python Loops',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `x = 0
for n in range(-10,100,20):
    for m in range(4):
        x += n*m
print x`,
    opts: [],
    ans: -1,
    exp: 'Answer: `1440` — `range(-10, 100, 20)` produces `[-10, 10, 30, 50, 70, 90]` (sum = 240) and `range(4)` produces `[0, 1, 2, 3]` (sum = 6). Therefore $x = 240 \\times 6 = 1440$.',
  },
  {
    id: 'cs17-q7',
    numberLabel: '7',
    year: YEAR,
    unit: 'Python Loops',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `count = 1
sum = 0
for count in range(10):
    sum += count
else:
    sum += 10
sum += 10
print sum`,
    opts: [],
    ans: -1,
    exp: 'Answer: `65` — `range(10)` sums $0 + 1 + \\dots + 9 = 45$. Since the loop completes normally without `break`, the `else` block adds 10 (`sum = 55`), and the following statement adds another 10 (`sum = 65`).',
  },
  {
    id: 'cs17-q8',
    numberLabel: '8',
    year: YEAR,
    unit: 'Python Loops',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `p = -5
q = 0
while (p < 4):
    p += 1
    if (p == 0): continue
    q += 12 / p
print q`,
    opts: [],
    ans: -1,
    exp: 'Answer: `0` — `p` takes values `-4, -3, -2, -1` (skipping `0`) and `1, 2, 3, 4`. In Python 2, `12 / p` is integer division, yielding `-3, -4, -6, -12, 12, 6, 4, 3`, which cancel symmetrically to `0`.',
  },
  {
    id: 'cs17-q9',
    numberLabel: '9',
    year: YEAR,
    unit: 'Python Lists',
    layoutTag: 'Yes / No',
    text: 'Is the following a valid Python list?',
    code: `pList = [[4.0,4.1,4.2], 5, 6, 7,"end"]`,
    opts: ['Yes', 'No'],
    ans: 0,
    exp: 'Python lists are heterogeneous and can contain elements of different types, including nested lists, integers, floats, and strings.',
  },
  {
    id: 'cs17-q10',
    numberLabel: '10',
    year: YEAR,
    unit: 'Python Loops',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `p = 5
q = 0
while (p > -4):
    p -= 1
    if (p == 0): break
    q += 12 / p
print q`,
    opts: [],
    ans: -1,
    exp: 'Answer: `25` — `p` takes values `4, 3, 2, 1` before hitting `p == 0` and breaking out of the loop. Thus `q = 12/4 + 12/3 + 12/2 + 12/1 = 3 + 4 + 6 + 12 = 25`.',
  },
  {
    id: 'cs17-q11',
    numberLabel: '11',
    year: YEAR,
    unit: 'Python Lists',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `list = [1, 2, 3, 4, 5, 6, 7, 8, 9]
print list[-6:5]`,
    opts: [],
    ans: -1,
    exp: 'Answer: `[4, 5]` — The list has length 9, so index `-6` corresponds to index `9 - 6 = 3`. Slicing `list[3:5]` returns elements at indices 3 and 4, which are `[4, 5]`.',
  },
  {
    id: 'cs17-q12',
    numberLabel: '12',
    year: YEAR,
    unit: 'Python Strings',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `c = "pythontutor"
word = c[1] + c[-2] + c[-4]
word += c[-3:-1] + c[0]
print word`,
    opts: [],
    ans: -1,
    exp: "Answer: `youtop` — For `'pythontutor'`: `c[1]='y'`, `c[-2]='o'`, `c[-4]='u'` -> `'you'`; `c[-3:-1]='to'`, `c[0]='p'` -> `'top'`. Concatenating gives `'youtop'`.",
  },
  {
    id: 'cs17-q13',
    numberLabel: '13',
    year: YEAR,
    unit: 'Python Objects',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `str1 = "xyz"
str2 = 'pqr'
a = str2
print (id(a) == id(str2))`,
    opts: [],
    ans: -1,
    exp: 'Answer: `True` — `a = str2` binds `a` to the exact same string object as `str2`, so `id(a)` equals `id(str2)`.',
  },
  {
    id: 'cs17-q14',
    numberLabel: '14',
    year: YEAR,
    unit: 'Python Functions',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `def myFunc( x ):
    x += 30
    return x
x = 20
print myFunc(x)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `50` — `myFunc(20)` adds 30 to its local parameter `x` and returns `50`.',
  },
  {
    id: 'cs17-q15',
    numberLabel: '15',
    year: YEAR,
    unit: 'Python Functions',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `def printname( f="University", s="of", t="Moratuwa" ):
    t = "Colombo"
    print f,s,t
    return

printname("Uni")`,
    opts: [],
    ans: -1,
    exp: 'Answer: `Uni of Colombo` — `f` is `"Uni"`, `s` uses default `"of"`, and `t` is overwritten with `"Colombo"` before `print f,s,t` outputs them space-separated.',
  },
  {
    id: 'cs17-q16',
    numberLabel: '16',
    year: YEAR,
    unit: 'Python Strings',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `print "%s%o" % ('K', 15)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `K17` — `%s` formats `\'K\'` as `K` and `%o` formats decimal `15` in octal ($15_{10} = 17_8$), producing `K17`.',
  },
  {
    id: 'cs17-q17',
    numberLabel: '17',
    year: YEAR,
    unit: 'Python Functions',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `d = 100
def add( arg2 , arg1=50):
    global d
    d = arg2 + arg1
    return d
add(200)
print d`,
    opts: [],
    ans: -1,
    exp: 'Answer: `250` — `add(200)` sets `arg2 = 200` and uses default `arg1 = 50`. Because `d` is declared `global`, `d` is updated to `200 + 50 = 250`.',
  },
  {
    id: 'cs17-q18',
    numberLabel: '18',
    year: YEAR,
    unit: 'Python Functions',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `def printinfo(arg1,*vartuple):
    total = 0;
    for var in vartuple:
        total += var
    print total
    return
printinfo(70,60,50,40,30,20)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `200` — `arg1` receives `70`, and `vartuple` receives `(60, 50, 40, 30, 20)`. The loop sums only `vartuple`: $60 + 50 + 40 + 30 + 20 = 200$.',
  },
  {
    id: 'cs17-q19',
    numberLabel: '19',
    year: YEAR,
    unit: 'Python Lists',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `def myList( inList ):
    return [i*2 for i in inList if i%2 == 1]
print sum(myList([7,4,2,9,1,0]))`,
    opts: [],
    ans: -1,
    exp: 'Answer: `34` — The odd elements in `[7, 4, 2, 9, 1, 0]` are `7, 9, 1`. Multiplying each by 2 gives `[14, 18, 2]`, whose sum is `34`.',
  },
  {
    id: 'cs17-q20',
    numberLabel: '20',
    year: YEAR,
    unit: 'Python Strings',
    layoutTag: 'Yes / No',
    text: 'Is the following Python code segment a valid code segment?',
    code: `word = "Help" + "Me"
word[4] = 'u'`,
    opts: ['Yes', 'No'],
    ans: 1,
    exp: 'Strings in Python are immutable; attempting item assignment `word[4] = \'u\'` raises a `TypeError`.',
  },
  {
    id: 'cs17-q21',
    numberLabel: '21',
    year: YEAR,
    unit: 'Python Lists',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `def f(x,y):
    for i in x:
        y.append(i)
    y.remove(2)
    return y
print sum(f([1,2],[3,2,1]))`,
    opts: [],
    ans: -1,
    exp: 'Answer: `7` — Appending `[1, 2]` to `[3, 2, 1]` gives `[3, 2, 1, 1, 2]`. `y.remove(2)` removes only the first occurrence of `2`, leaving `[3, 1, 1, 2]`, whose sum is `7`.',
  },
  {
    id: 'cs17-q22',
    numberLabel: '22',
    year: YEAR,
    unit: 'Python Lists',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `a='a'
print [a*x for x in [2,3]]`,
    opts: [],
    ans: -1,
    exp: "Answer: `['aa', 'aaa']` — String repetition `'a' * 2` gives `'aa'` and `'a' * 3` gives `'aaa'`.",
  },
  {
    id: 'cs17-q23',
    numberLabel: '23',
    year: YEAR,
    unit: 'Python Lists',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `a = [[1,2,3],[4,5,6],[7,8,9],[10,11,12,13,14]]
print a[3][4] + a[1][2]`,
    opts: [],
    ans: -1,
    exp: 'Answer: `20` — `a[3][4]` is `14` and `a[1][2]` is `6`, so `14 + 6 = 20`.',
  },
  {
    id: 'cs17-q24',
    numberLabel: '24',
    year: YEAR,
    unit: 'Python Control Flow',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `mark = 55
if (mark <= 39): grade = 'D'
elif( mark < 55 ): grade = 'C'
elif( mark < 70 ): grade = 'B'
else: grade = 'A'
print grade`,
    opts: [],
    ans: -1,
    exp: "Answer: `B` — `55 <= 39` is False and `55 < 55` is False, so the next branch `55 < 70` is True, setting `grade = 'B'`.",
  },
  {
    id: 'cs17-q25',
    numberLabel: '25',
    year: YEAR,
    unit: 'Python Lists',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code segment?',
    code: `a = [[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
print sum(a[3] + a[1])`,
    opts: [],
    ans: -1,
    exp: 'Answer: `48` — `a[3] + a[1]` concatenates `[10, 11, 12]` and `[4, 5, 6]` into `[10, 11, 12, 4, 5, 6]`, whose sum is `33 + 15 = 48`.',
  },
  {
    id: 'cs17-q26',
    numberLabel: '26',
    year: YEAR,
    unit: 'Sorting Algorithms',
    layoutTag: 'MCQ',
    text: 'What is the number of swaps that will happen in sorting the following list using bubble sort??',
    code: `[15, 5, 7, 2, 10]`,
    opts: ['4', '5', '6', 'None of the above'],
    ans: 2,
    exp: 'The number of swaps in bubble sort equals the number of inversions: `(15,5)`, `(15,7)`, `(15,2)`, `(15,10)`, `(5,2)`, `(7,2)` — 6 swaps in total.',
  },
  {
    id: 'cs17-q27',
    numberLabel: '27',
    year: YEAR,
    unit: 'Sorting Algorithms',
    layoutTag: 'MCQ',
    text: 'Which of the following list is <strong>not</strong> a possible intermediate resultant list after three iterations of bubble sort?',
    opts: [
      '`[2, 4, 5, 7, 11, 22, 33, 44, 55]`',
      '`[10, 60, 20, 30, 40, 50, 70, 80, 100]`',
      '`[15, 7, 55, 10, 2, 31, 40, 52, 68]`',
      '`[5, 25, 32, 15, 2, 20, 32, 64, 87]`',
    ],
    ans: 2,
    exp: 'After 3 iterations of bubble sort, the 3 largest elements must be in their final sorted positions at the end of the list. In (c), `55` is still before `40` and `52`, which is impossible after 3 passes.',
  },
  {
    id: 'cs17-q28',
    numberLabel: '28',
    year: YEAR,
    unit: 'Sorting Algorithms',
    layoutTag: 'MCQ',
    text: 'A list of numbers is to be sorted using selection sort. The list after the second iteration of the selection sort is shown below.<br/>What will be the list after the fifth iteration of the selection sort?',
    code: `[2, 4, 8, 33, 22, 12, 35, 15]`,
    opts: [
      '`[2, 4, 8, 12, 22, 33, 35, 15]`',
      '`[2, 4, 8, 12, 15, 33, 35, 22]`',
      '`[2, 4, 8, 12, 15, 22, 35, 33]`',
      'Answer cannot be determined from the given data',
    ],
    ans: 1,
    exp: 'Iteration 3 (index 2): `8` stays in place -> `[2, 4, 8, 33, 22, 12, 35, 15]`. Iteration 4 (index 3): swap `33` and `12` -> `[2, 4, 8, 12, 22, 33, 35, 15]`. Iteration 5 (index 4): swap `22` and `15` -> `[2, 4, 8, 12, 15, 33, 35, 22]`.',
  },
  {
    id: 'cs17-q29',
    numberLabel: '29',
    year: YEAR,
    unit: 'Algorithm Complexity',
    layoutTag: 'MCQ',
    text: 'Which of the following statements is/are <strong>correct</strong> regarding the complexity of algorithms?<br/><br/>I. The effort required to search for a number in a list of unsorted numbers with $n$ numbers in the list will be proportional to $n$.<br/>II. The effort required to search for a number in a sorted list of numbers with $n$ numbers in the list will be proportional to $\\log_2(n)$.<br/>III. In worst case scenario, the effort required by bubble sort is same as the effort required by selection sort.',
    opts: ['I and II only', 'I and III only', 'II and III only', 'All three'],
    ans: 3,
    exp: 'Linear search is $O(n)$ (I), binary search on a sorted list is $O(\\log_2 n)$ (II), and both bubble sort and selection sort have $O(n^2)$ worst-case complexity (III). All three are correct.',
  },
  {
    id: 'cs17-q30',
    numberLabel: '30',
    year: YEAR,
    unit: 'Searching Algorithms',
    layoutTag: 'MCQ',
    text: 'If binary search is carried out in the list <code>[2, 4, 6, 8, 10, 22, 44]</code> for the number 20, what numbers in the list would be compared during the execution?',
    opts: ['8, 22, 10', '8, 4, 22, 6, 10', '2, 4, 6, 8, 10, 22', 'None of the above'],
    ans: 0,
    exp: 'Indices 0..6: mid=3 (`8 < 20`) -> search 4..6: mid=5 (`22 > 20`) -> search 4..4: mid=4 (`10 < 20`) -> search ends. Elements compared: `8, 22, 10`.',
  },
  {
    id: 'cs17-q31',
    numberLabel: '31',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python program?',
    code: `def MyFun(num):
    if (num > 0):
        return MyFun(num/2) + str(num%2)
    return ""
print MyFun(14)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `1110` — In Python 2, `num/2` is integer division. `MyFun(14)` computes the binary representation of 14: `MyFun(7)+"0"` -> `MyFun(3)+"10"` -> `MyFun(1)+"110"` -> `MyFun(0)+"1110"` = `"1110"`.',
  },
  {
    id: 'cs17-q32',
    numberLabel: '32',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following python program?',
    code: `def MyFun(mylist):
    if (len(mylist) > 0):
        mid = len(mylist)/2
        if (mylist[mid] < 50):
            return MyFun(mylist[:mid-1]) + 1
        else:
            return MyFun(mylist[mid+1:]) + 1
    else:
        return 1
initlist = [12, 15, 72, 66, 23, 79, 35]
print MyFun(initlist)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `4` — Call 1: `len=7, mid=3, mylist[3]=66 >= 50` -> `MyFun([23, 79, 35]) + 1`. Call 2: `len=3, mid=1, mylist[1]=79 >= 50` -> `MyFun([35]) + 1`. Call 3: `len=1, mid=0, mylist[0]=35 < 50` -> `mylist[:-1] = []`, so `MyFun([]) + 1`. Call 4: `len=0` returns `1`. Total: `1 + 1 + 1 + 1 = 4`.',
  },
  {
    id: 'cs17-q33',
    numberLabel: '33',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Fill in Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'Consider the following incomplete Python code. The code is expected to compute $x^n$.<br/>What should fill the blank A to make it work?',
    code: `def MyPow(x, n):
    if (n == 0):
        return 1
    hp = MyPow(x, n/2)
    ret = hp*hp
    if (....(A)....):
        ret = ret * x
    return ret`,
    opts: [],
    ans: -1,
    exp: 'Answer: `n % 2 == 1` (or `n % 2 != 0`) — When $n$ is odd, integer division `n/2` drops the remainder 1, so we multiply `hp*hp` by an extra factor of `x`.',
  },
  {
    id: 'cs17-q34',
    numberLabel: '34',
    year: YEAR,
    unit: 'Algorithms',
    layoutTag: 'MCQ',
    text: 'Which of the following algorithms are divide and conquer algorithms?<br/><br/>I. Binary search<br/>II. Selection sort<br/>III. Bubble sort',
    opts: ['I only', 'I and II only', 'I and III only', 'II and III only'],
    ans: 0,
    exp: 'Binary search repeatedly divides the search interval in half (divide and conquer). Selection sort and bubble sort are iterative comparison sorts, not divide and conquer.',
  },
  {
    id: 'cs17-q35',
    numberLabel: '35',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'MCQ',
    text: 'The following incomplete algorithm is intended to solve the Towers of Hanoi problem. The "Move-Disks" function takes the number of disks to be moved (<code>Num_Disks</code>), source tower (<code>From_Tower</code>), destination tower (<code>To_Tower</code>) and the other/third tower (<code>Other_Tower</code>) as the input parameters and solves the problem.<br/>What will be the most suitable parts to fill the blanks A and B, respectively, so that the algorithm will solve the problem of Towers of Hanoi?',
    code: `Move-Disks (Num_Disks, From_Tower, To_Tower, Other_Tower)
if (Num_Disks == 1):
    Move the disk on the top of From_Tower to To_Tower
else:
    .......(A).......
    Move the disk on the top of From_Tower to To_Tower
    .......(B).......`,
    opts: [
      '`Move-Disks (Num_Disks-1, From_Tower, To_Tower, Other_Tower)` and `Move-Disks (Num_Disks-1, To_Tower, From_Tower, Other_Tower)`',
      '`Move-Disks (Num_Disks-1, From_Tower, Other_Tower, To_Tower)` and `Move-Disks (Num_Disks-1, Other_Tower, From_Tower, To_Tower)`',
      '`Move-Disks (Num_Disks-1, From_Tower, Other_Tower, To_Tower)` and `Move-Disks (Num_Disks-1, To_Tower, Other_Tower, From_Tower)`',
      'None of the above',
    ],
    ans: 3,
    exp: 'Blank (A) moves `Num_Disks - 1` disks from `From_Tower` to `Other_Tower` using `To_Tower`, and Blank (B) must move them from `Other_Tower` to `To_Tower` using `From_Tower`: `Move-Disks (Num_Disks-1, Other_Tower, To_Tower, From_Tower)`. None of (a)–(c) has the correct parameter order for (B), so (d) None of the above is correct.',
  },
  {
    id: 'cs17-q36',
    numberLabel: '36',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'MCQ',
    text: 'The following incomplete Python code is intended to flatten a nested list. A nested list is a list which can have lists as elements (and each such list element can be a nested list, recursively). A flattened list is a list that has no list as an element. When flattening a nested list, the flattened list must contain all the non-list elements in the original nested list. In the code, the input parameter is the original nested list and the function should return the flattened list.<br/>What will be the most suitable parts to fill the blanks A and B, respectively, so that the code will work correctly?',
    code: `def FlattenList(mylist):
    retlist = []
    if (len(mylist) == 0):
        return []
    elif (type(mylist[0]) is list):
        .......(A).......
    else:
        retlist.append(mylist[0])
    .......(B).......
    return retlist`,
    opts: [
      '`retlist.extend(FlattenList(mylist[0]))` and `retlist.extend(FlattenList(mylist[1:]))`',
      '`retlist.extend(mylist[0])` and `retlist.extend(FlattenList(mylist[1:]))`',
      '`retlist.append(mylist[0])` and `retlist.extend(FlattenList(mylist[1:]))`',
      '`retlist.append(mylist[0])` and `retlist.append(FlattenList(mylist[1:]))`',
    ],
    ans: 0,
    exp: 'When `mylist[0]` is a list, it must be recursively flattened and its elements added via `retlist.extend(FlattenList(mylist[0]))`. Then the rest of the list `mylist[1:]` is recursively flattened and extended via `retlist.extend(FlattenList(mylist[1:]))`.',
  },
  {
    id: 'cs17-q37',
    numberLabel: '37',
    year: YEAR,
    unit: 'Data Structures',
    layoutTag: 'MCQ',
    text: 'You are asked to develop a Python program that will accept a list of English words as the input and return the words appearing in the list and the number of times each word appears in the list. What will be the most suitable collection data type in Python that can be used for implementing your program?',
    opts: ['List', 'Tuple', 'Set', 'Dictionary'],
    ans: 3,
    exp: 'A dictionary naturally maps each unique word (key) to its occurrence count (value) with fast $O(1)$ average lookup and update.',
  },
  {
    id: 'cs17-q38',
    numberLabel: '38',
    year: YEAR,
    unit: 'Data Structures',
    layoutTag: 'MCQ',
    text: 'What will be the most suitable representation in Python for the matrix shown below?<br/><br/>$$\\begin{pmatrix} 2 & 0 & 0 & 0 & 5 & 0 & 0 \\\\ 0 & 0 & 0 & 3 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 & 0 & 0 & 6 \\\\ 0 & 8 & 0 & 0 & 0 & 0 & 0 \\\\ 4 & 0 & 0 & 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 & 0 & 1 & 0 \\end{pmatrix}$$',
    opts: [
      '`{(0, 0): 2, (0, 4): 5, (1, 3): 3, (2, 6): 6, (3, 1): 8, (4, 0):4, (6,6):1}`',
      '`[ [ 2, 0, 0, 0, 5, 0, 0 ], [ 0, 0, 0, 3, 0, 0, 0 ], [ 0, 0, 0, 0, 0, 0, 6 ], [ 0, 8, 0, 0, 0, 0, 0 ], [ 4, 0, 0, 0, 0, 0, 0 ], [ 0, 0, 0, 0, 0, 0, 0 ], [ 0, 0, 0, 0, 0, 1, 0 ] ]`',
      '`( ( 2, 0, 0, 0, 5, 0, 0 ), ( 0, 0, 0, 3, 0, 0, 0 ), ( 0, 0, 0, 0, 0, 0, 6 ), ( 0, 8, 0, 0, 0, 0, 0 ), ( 4, 0, 0, 0, 0, 0, 0 ), ( 0, 0, 0, 0, 0, 0, 0 ), ( 0, 0, 0, 0, 0, 1, 0 ) )`',
      '`[ ( 2, 0, 0, 0, 5, 0, 0 ), ( 0, 0, 0, 3, 0, 0, 0 ), ( 0, 0, 0, 0, 0, 0, 6 ), ( 0, 8, 0, 0, 0, 0, 0 ), ( 4, 0, 0, 0, 0, 0, 0 ), ( 0, 0, 0, 0, 0, 0, 0 ), ( 0, 0, 0, 0, 0, 1, 0 ) ]`',
    ],
    ans: 0,
    exp: 'The matrix is sparse (only 7 non-zero entries out of 49), so storing only the non-zero entries in a dictionary keyed by `(row, col)` tuples is the most memory-efficient representation.',
  },
  {
    id: 'cs17-q39',
    numberLabel: '39',
    year: YEAR,
    unit: 'Python Lists',
    layoutTag: 'MCQ',
    text: 'If list A is defined as <code>A = [2, 4, 6, [8, 10, 12], 8, 10, 12]</code>, which of the following Python statements will be evaluated to be <strong>True</strong>?<br/><br/>I. <code>A[3] == A[-3:]</code><br/>II. <code>A[-3:] == A[4:]</code><br/>III. <code>A[3] == A[4:]</code>',
    opts: ['I and II only', 'II and III only', 'I and III only', 'All three'],
    ans: 3,
    exp: '`A[3]` is `[8, 10, 12]`, `A[-3:]` is `[8, 10, 12]`, and `A[4:]` is `[8, 10, 12]`. All three equality comparisons evaluate to `True`.',
  },
  {
    id: 'cs17-q40',
    numberLabel: '40',
    year: YEAR,
    unit: 'Python Objects',
    layoutTag: 'MCQ',
    text: 'What will be the output of the following Python code?',
    code: `A = [2, 4, 6, 8, 10, 12]
RefA = A
NewA = A[:]
print (A == RefA), (A == NewA), (A is RefA), (A is NewA)`,
    opts: [
      '`True True True True`',
      '`True True True False`',
      '`True True False False`',
      '`True False False False`',
    ],
    ans: 1,
    exp: '`RefA` references the same list object as `A` (`A == RefA` and `A is RefA` are both `True`). `NewA = A[:]` creates a shallow copy with equal contents (`A == NewA` is `True`) but a different object identity (`A is NewA` is `False`).',
  },
  {
    id: 'cs17-q41',
    numberLabel: '41',
    year: YEAR,
    unit: 'Python Lists',
    layoutTag: 'MCQ',
    text: 'What does the following Python code do? Assume that the input is a list of numbers.',
    code: `def MyFun(SimpleList):
    while(len(SimpleList) > 1):
        SimpleList.append(SimpleList.pop() + SimpleList.pop())
    return SimpleList.pop()`,
    opts: [
      'It returns the first element in the input list',
      'It returns the last element in the input list',
      'It returns the largest element in the input list',
      'It returns the sum of all the numbers in the input list',
    ],
    ans: 3,
    exp: 'Each iteration pops two numbers from the list and appends their sum, preserving the total sum while reducing the list length by 1 until only the total sum remains.',
  },
  {
    id: 'cs17-q42',
    numberLabel: '42',
    year: YEAR,
    unit: 'Python Lists',
    layoutTag: 'MCQ',
    text: 'What will be the output of the following Python code?',
    code: `A = ['ESPN', 'BBC', 'AAB', 'XYZ', 'CNN', 'ITN', 'EFM']
def MyCmp(a, b):
    return cmp(a[1], b[1])
A.sort(MyCmp)
print A`,
    opts: [
      "`['ESPN', 'BBC', 'AAB', 'XYZ', 'CNN', 'ITN', 'EFM']`",
      "`['AAB', 'BBC', 'CNN', 'EFM', 'ESPN', 'ITN', 'XYZ']`",
      "`['AAB', 'BBC', 'EFM', 'CNN', 'ESPN', 'ITN', 'XYZ']`",
      'Error message',
    ],
    ans: 2,
    exp: 'In Python 2, `A.sort(MyCmp)` sorts `A` by each string\'s second character `s[1]`: `A` (`AAB`), `B` (`BBC`), `F` (`EFM`), `N` (`CNN`), `S` (`ESPN`), `T` (`ITN`), `Y` (`XYZ`).',
  },
  {
    id: 'cs17-q43',
    numberLabel: '43',
    year: YEAR,
    unit: 'Python Lists',
    layoutTag: 'MCQ',
    text: 'What does the following Python program do? Assume that the input is a list.',
    code: `def MyFun(SimList):
    last = len(SimList) - 1
    for i in range (0, len(SimList)/2):
        (SimList[i], SimList[last-i]) = (SimList[last-i], SimList[i])
    return SimList`,
    opts: [
      'It sorts the elements of the input list',
      'It reverses the elements of the input list',
      'It swaps the first and the last element of the input list',
      'None of the above',
    ],
    ans: 1,
    exp: 'The loop swaps `SimList[i]` with its mirror element `SimList[last-i]` for `i = 0` up to `len(SimList)/2 - 1`, reversing the list in place.',
  },
  {
    id: 'cs17-q44',
    numberLabel: '44',
    year: YEAR,
    unit: 'Python Dictionaries',
    layoutTag: 'MCQ',
    text: "Which of the following are valid declarations of dictionaries in Python?<br/><br/>I. <code>MyDict = {}</code><br/>II. <code>MyDict = {'one':'FirstItem', 'two':'SecondItem', 'three':'ThirdItem'}</code><br/>III. <code>MyDict = {[0,0]:'Item00', [0,1]:'Item01', [0,2]:'Item02', [1,0]:'Item10', [1,1]:'Item11', [1,2]:'Item12'}</code>",
    opts: ['I and II only', 'II and III only', 'I and III only', 'All three'],
    ans: 0,
    exp: 'I creates an empty dictionary and II uses immutable string keys. III is invalid because lists like `[0,0]` are mutable (unhashable) and cannot be dictionary keys.',
  },
  {
    id: 'cs17-q45',
    numberLabel: '45',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'MCQ',
    text: 'The following recursive Python function is intended to accept a positive decimal number as the input and return the number of digits in the input number.<br/>What will be the most suitable parts to fill the blanks A and B, respectively, so that the code will work correctly?',
    code: `def MyFun(num):
    if (num == 0):
        .......(A).......
    else:
        .......(B).......`,
    opts: [
      '`return 0` and `return MyFun(num/10)`',
      '`return 1` and `return MyFun(num/10)`',
      '`return 0` and `return 1 + MyFun(num/10)`',
      '`return 1` and `return 1 + MyFun(num/10)`',
    ],
    ans: 2,
    exp: 'Each recursive call strips one digit via integer division `num/10` and adds 1 (`return 1 + MyFun(num/10)`), with base case `num == 0` returning `0`.',
  },
  {
    id: 'cs17-q46',
    numberLabel: '46',
    year: YEAR,
    unit: 'Computer Organization',
    layoutTag: 'MCQ',
    text: 'Which of the following statements is incorrect with respect to computers?',
    opts: [
      'They are always built using digital electronic components',
      'They can understand and execute a fixed set of instructions',
      'They can follow a sequence of instructions stored inside them',
      'They can repeat a task with same accuracy over and over again',
    ],
    ans: 0,
    exp: 'Computers do not have to be built using digital electronic components — mechanical, analog, optical, and quantum computers also exist.',
  },
  {
    id: 'cs17-q47',
    numberLabel: '47',
    year: YEAR,
    unit: 'Computer Organization',
    layoutTag: 'MCQ',
    text: 'Which of the following is NOT a key component in a von Neumann machine?',
    opts: ['Input devices', 'Output devices', 'Central processing unit', 'Graphics accelerator'],
    ans: 3,
    exp: 'A von Neumann architecture consists of CPU (ALU + CU), memory, and I/O devices. A graphics accelerator (GPU) is not one of its core architectural components.',
  },
  {
    id: 'cs17-q48',
    numberLabel: '48',
    year: YEAR,
    unit: 'Computer Organization',
    layoutTag: 'MCQ',
    text: 'Which of the following is NOT a component in the system bus?',
    opts: ['Address bus', 'Universal serial bus', 'Data bus', 'Control bus'],
    ans: 1,
    exp: 'The system bus comprises the address bus, data bus, and control bus. USB (Universal Serial Bus) is an external peripheral interface.',
  },
  {
    id: 'cs17-q49',
    numberLabel: '49',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'MCQ',
    text: 'ASCII Code refers to (select the most appropriate answer)?',
    opts: [
      'Coding scheme that is used to store characters and numbers inside the computer memory',
      'Set of instructions that the computer can understand',
      'Coding scheme that is used to protect data from unauthorized access',
      'Method that can translate from English to computer programming languages',
    ],
    ans: 0,
    exp: 'ASCII (American Standard Code for Information Interchange) is a character encoding standard used to represent text characters and digits numerically in computer memory.',
  },
  {
    id: 'cs17-q50',
    numberLabel: '50',
    year: YEAR,
    unit: 'Memory Systems',
    layoutTag: 'MCQ',
    text: 'Which of the following is NOT a type of non-volatile memory?',
    opts: [
      'Programmable Read Only Memory (PROM)',
      'Electrically Erasable Programmable Read Only Memory (EEPROM)',
      'FLASH Memory',
      'Dynamic Random Access Memory (DRAM)',
    ],
    ans: 3,
    exp: 'DRAM is volatile memory — it loses its stored data when power is removed (and even requires periodic refreshing while powered).',
  },
  {
    id: 'cs17-q51',
    numberLabel: '51',
    year: YEAR,
    unit: 'Memory Systems',
    layoutTag: 'MCQ',
    text: 'Which of the following statement is <strong>correct</strong> with respect to data stored in a USB pen drive? (select the most appropriate answer)',
    opts: [
      'Data would be retained forever unless they are erased or overwritten',
      'Data would be lost when the power is removed from the device',
      'Data would be lost when the internal battery get discharged',
      'Data retention is guaranteed only for a specific period of time',
    ],
    ans: 3,
    exp: 'USB pen drives use non-volatile NAND flash memory, which retains data without power or a battery, but charge leakage means data retention is only guaranteed for a finite period (typically around 10 years).',
  },
  {
    id: 'cs17-q52',
    numberLabel: '52',
    year: YEAR,
    unit: 'Memory Systems',
    layoutTag: 'MCQ',
    text: 'Which of the following statement is <strong>correct</strong> with respect to DRAM and SRAM memories?',
    opts: [
      'DRAM is faster than SRAM',
      'DRAM consumes less power than SRAM',
      'DRAM is more expensive than SRAM',
      'DRAMs are made of transistors while SRAM are made of capacitors',
    ],
    ans: 1,
    exp: 'DRAM uses 1 transistor + 1 capacitor per cell and consumes less power (and is cheaper and denser) than SRAM, which uses 6-transistor flip-flops and is faster and more expensive.',
  },
  {
    id: 'cs17-q53',
    numberLabel: '53',
    year: YEAR,
    unit: 'Storage Systems',
    layoutTag: 'MCQ',
    text: 'Which of the following statement is <strong>incorrect</strong> with respect to SSD Hard Disk Drives?',
    opts: [
      'SSD Drives uses magnetic medium to store data',
      'SSD drives are faster than other types of hard disk drives',
      'SSD drives uses newer technology compared to other types of hard disk drives',
      'SSD drives are more expensive and have less capacity than other types of hard disk drives',
    ],
    ans: 0,
    exp: 'Solid-State Drives (SSDs) use solid-state flash memory, not magnetic platters.',
  },
  {
    id: 'cs17-q54',
    numberLabel: '54',
    year: YEAR,
    unit: 'Input/Output Devices',
    layoutTag: 'MCQ',
    text: 'Which of the following statements is <strong>incorrect</strong> with respect to computer keyboards?',
    opts: [
      'The keyboard is made of a series of switches arranged in a matrix order',
      'Every key in the keyboard is directly connected to the CPU',
      'The keyboard has its own processor that convert key-strokes in to their corresponding codes',
      'Keyboard is an input device',
    ],
    ans: 1,
    exp: 'Keys are wired in a row-column matrix scanned by the keyboard\'s own microcontroller, not directly connected individually to the CPU.',
  },
  {
    id: 'cs17-q55',
    numberLabel: '55',
    year: YEAR,
    unit: 'Input/Output Devices',
    layoutTag: 'MCQ',
    text: 'Which if the following statements best describes the function of a VGA card?',
    opts: [
      "It converts data stored in the computer's memory to signals that drive the monitor screen",
      'It generates the sound waves when a movie is played',
      'It is capable of capturing a digital photograph from the web-camera',
      'It is capable of performing arithmetic and logical operations in a computer',
    ],
    ans: 0,
    exp: 'A VGA (graphics/video) card reads frame-buffer data from memory and converts it into video signals that drive the display monitor.',
  },
  {
    id: 'cs17-q56',
    numberLabel: '56',
    year: YEAR,
    unit: 'Computer Organization',
    layoutTag: 'Short Answer',
    kind: 'structured',
    marks: '1 mark',
    text: 'Name two brands of microprocessors.',
    opts: [],
    ans: -1,
    exp: 'Answer: `Intel, AMD` — Any two valid microprocessor brands (e.g., Intel, AMD, ARM, Qualcomm, Apple, Motorola) are acceptable.',
  },
  {
    id: 'cs17-q57',
    numberLabel: '57',
    year: YEAR,
    unit: 'Memory Systems',
    layoutTag: 'Short Answer',
    kind: 'structured',
    marks: '1 mark',
    text: 'What does RAM stand for?',
    opts: [],
    ans: -1,
    exp: 'Answer: `Random Access Memory`.',
  },
  {
    id: 'cs17-q58',
    numberLabel: '58',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'Short Answer',
    kind: 'structured',
    marks: '1 mark',
    text: 'What does ASCII stand for?',
    opts: [],
    ans: -1,
    exp: 'Answer: `American Standard Code for Information Interchange`.',
  },
  {
    id: 'cs17-q59',
    numberLabel: '59',
    year: YEAR,
    unit: 'Memory Systems',
    layoutTag: 'Short Answer',
    kind: 'structured',
    marks: '1 mark',
    text: 'Name two types of volatile memory used in modern computers.',
    opts: [],
    ans: -1,
    exp: 'Answer: `SRAM, DRAM` — Static RAM (SRAM, used in cache) and Dynamic RAM (DRAM, used in main memory) are the two main types of volatile memory.',
  },
  {
    id: 'cs17-q60',
    numberLabel: '60',
    year: YEAR,
    unit: 'Computer Organization',
    layoutTag: 'Fill in Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'In a computer, different modules such as input devices, output devices and memory are connected to the CPU using .............. (fill the blank)',
    opts: [],
    ans: -1,
    exp: 'Answer: `system bus` (or `buses`) — The system bus (data, address, and control buses) interconnects the CPU, memory, and I/O modules.',
  },
  {
    id: 'cs17-q61',
    numberLabel: '61',
    year: YEAR,
    unit: 'Python Basics',
    layoutTag: 'Fill in Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'Violation of grammar rules of the Python language in a Python program will result in ......................... errors. (fill the blank)',
    opts: [],
    ans: -1,
    exp: 'Answer: `syntax` — Breaking the grammatical rules of a programming language causes syntax errors.',
  },
  {
    id: 'cs17-q62',
    numberLabel: '62',
    year: YEAR,
    unit: 'Algorithms',
    layoutTag: 'Fill in Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'A sequence of a ................... number of well-defined steps to solve a problem is called an algorithm. (fill the blank)',
    opts: [],
    ans: -1,
    exp: 'Answer: `finite` — By definition, an algorithm must consist of a finite number of well-defined steps.',
  },
  {
    id: 'cs17-q63',
    numberLabel: '63',
    year: YEAR,
    unit: 'Algorithms',
    layoutTag: 'Short Answer',
    kind: 'structured',
    marks: '1 mark',
    text: 'What is the output of the following algorithm?',
    code: `1. Start
2. P <- 1
3. A <- 5
4. If P > 100*A then go to step 8
5. P <- P * A
6. A <- A + 5
7. If A < 100 Go to step 4
8. Output P
9. Stop`,
    opts: [],
    ans: -1,
    exp: 'Answer: `15000` — Trace: (1) `P=1, A=5`: `1 > 500` False -> `P=5, A=10`; (2) `5 > 1000` False -> `P=50, A=15`; (3) `50 > 1500` False -> `P=750, A=20`; (4) `750 > 2000` False -> `P=15000, A=25`; (5) `15000 > 2500` True -> go to step 8 -> Output `15000`.',
  },
  {
    id: 'cs17-q64',
    numberLabel: '64',
    year: YEAR,
    unit: 'Flowcharts',
    layoutTag: 'Fill in Blank',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs17-fig1-group',
    sharedTitle: 'Questions 64–65 · Fig. 1 Max-in-Array Flowchart',
    sharedContext: FIG1_SHARED_CONTEXT,
    diagram: 'cs17-fig1',
    diagramLabel: 'Fig. 1',
    diagramAlt: 'Flowchart finding the largest element in array A of 500 positive numbers with blanks (P) and (Q)',
    text: 'For the algorithm to work as expected, what should be in blank (P) in Fig 1?',
    opts: [],
    ans: -1,
    exp: 'Answer: `M <- A[k]` (or `M = A[k]`) — When `A[k] > M` is true (Y branch), the current maximum `M` must be updated to `A[k]`.',
  },
  {
    id: 'cs17-q65',
    numberLabel: '65',
    year: YEAR,
    unit: 'Flowcharts',
    layoutTag: 'Fill in Blank',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs17-fig1-group',
    sharedTitle: 'Questions 64–65 · Fig. 1 Max-in-Array Flowchart',
    sharedContext: FIG1_SHARED_CONTEXT,
    diagram: 'cs17-fig1',
    diagramLabel: 'Fig. 1',
    diagramAlt: 'Flowchart finding the largest element in array A of 500 positive numbers with blanks (P) and (Q)',
    text: 'For the algorithm to work as expected, what should be in blank (Q) in Fig 1?',
    opts: [],
    ans: -1,
    exp: 'Answer: `Is k == 500 ?` (or `k == 500` / `k >= 500`) — Since array `A` has 500 elements indexed `0..499`, after incrementing `k`, the loop exits (Y branch to `Output M`) once `k` reaches `500`.',
  },
  {
    id: 'cs17-q66',
    numberLabel: '66',
    year: YEAR,
    unit: 'Python Data Types',
    layoutTag: 'MCQ',
    text: 'What will be the output of the following Python code?',
    code: `2j * (3 + 4j)`,
    opts: ['`(10j)`', '`(-8 + 6j)`', 'An error message', 'None of the above'],
    ans: 1,
    exp: 'In complex arithmetic, $2j(3 + 4j) = 6j + 8j^2 = -8 + 6j$, which Python outputs as `(-8+6j)`.',
  },
  {
    id: 'cs17-q67',
    numberLabel: '67',
    year: YEAR,
    unit: 'Python Expressions',
    layoutTag: 'MCQ',
    text: 'What will be the output of the following Python code?',
    code: `print 2 ** len('hello') + int(float("1.999"))`,
    opts: ['64', '34', '33', 'None of the above'],
    ans: 2,
    exp: "`len('hello')` is `5`, so `2 ** 5 = 32`. `int(float('1.999'))` truncates `1.999` to `1`. Therefore `32 + 1 = 33`.",
  },
  {
    id: 'cs17-q68',
    numberLabel: '68',
    year: YEAR,
    unit: 'Python Objects',
    layoutTag: 'MCQ',
    text: "Which of the following is/are <strong>correct</strong> about Python objects?<br/><br/>I. An object's identity is its address in memory.<br/>II. An object's identity can be found by calling the built-in function <code>id()</code>.<br/>III. An object's identity will change when it is assigned to a variable.",
    opts: ['I only', 'II only', 'I and II only', 'All'],
    ans: 2,
    exp: 'In CPython, an object\'s identity is its memory address (I) and is returned by `id()` (II). Assigning an object to a variable only creates a reference and never changes its identity (III is false).',
  },
  {
    id: 'cs17-q69',
    numberLabel: '69',
    year: YEAR,
    unit: 'Python Objects',
    layoutTag: 'MCQ',
    text: 'Which of the following is/are <strong>correct</strong> about Python objects?<br/><br/>I. The type of some objects can change.<br/>II. The value of some objects can change.<br/>III. An object can have multiple names.',
    opts: ['I only', 'II only', 'II and III only', 'All'],
    ans: 2,
    exp: 'An object\'s type is fixed (I is false), mutable objects (like lists and dicts) can change their value (II is true), and multiple variables can reference the same object (III is true).',
  },
  {
    id: 'cs17-q70',
    numberLabel: '70',
    year: YEAR,
    unit: 'Python Strings',
    layoutTag: 'Yes / No',
    text: 'Consider the following Python code.<br/>Will <code>x</code> be <code>"aBcd"</code> after the above two lines are executed?',
    code: `x = "abcd"
x[1] = "B"`,
    opts: ['Yes', 'No'],
    ans: 1,
    exp: 'Strings are immutable in Python, so `x[1] = "B"` raises a `TypeError` and `x` is not modified to `"aBcd"`.',
  },
  {
    id: 'cs17-q71',
    numberLabel: '71',
    year: YEAR,
    unit: 'Python Expressions',
    layoutTag: 'MCQ',
    text: 'Consider the following Python code.<br/>Which of the following is <strong>correct</strong> about the above 3 lines of code?',
    code: `x = "hello"
y = 3 + x
z = x + 5`,
    opts: [
      'Code will be executed without any problem.',
      'The second line has an error; there is no other error.',
      'The third line has an error; there is no other error.',
      'The second and third lines have errors.',
    ],
    ans: 3,
    exp: 'Python does not implicitly convert between `int` and `str` for `+`. Both `3 + "hello"` and `"hello" + 5` raise a `TypeError`.',
  },
  {
    id: 'cs17-q72',
    numberLabel: '72',
    year: YEAR,
    unit: 'Bitwise Operators',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs17-numrep-group',
    sharedTitle: 'Questions 72–73 · Number Representations',
    sharedContext: NUM_REP_SHARED_CONTEXT,
    text: 'What will be the output of the following Python code?',
    code: `print (0b1101 & ~1) | (033 >> 0x2)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `14` — `0b1101 & ~1` clears the LSB of `13` (`1101_2`) giving `12` (`1100_2`). Octal `033` is $27_{10}$ (`11011_2`), and `27 >> 2` is `6` (`0110_2`). Bitwise OR: `1100_2 | 0110_2 = 1110_2 = 14`.',
  },
  {
    id: 'cs17-q73',
    numberLabel: '73',
    year: YEAR,
    unit: 'Python Expressions',
    layoutTag: 'Short Answer',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs17-numrep-group',
    sharedTitle: 'Questions 72–73 · Number Representations',
    sharedContext: NUM_REP_SHARED_CONTEXT,
    text: 'What will be the value of <code>a</code> after the following Python code is executed?',
    code: `a = (0100 == 0b10 ** 0x6) and ('mora' not in 'thora')`,
    opts: [],
    ans: -1,
    exp: "Answer: `True` — In Python 2, octal `0100` is $64_{10}$, and `0b10 ** 0x6` is $2^6 = 64$, so `64 == 64` is `True`. Also `'mora' not in 'thora'` is `True`. `True and True` evaluates to `True`.",
  },
  {
    id: 'cs17-q74',
    numberLabel: '74',
    year: YEAR,
    unit: 'Python Expressions',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `x = 66.66
y = 2.2
x //= y + 1.1
print int(x) * (y + int(float('1.10')))`,
    opts: [],
    ans: -1,
    exp: "Answer: `64.0` — `y + 1.1 = 3.3`, so `x = 66.66 // 3.3 = 20.0`, and `int(x) = 20`. `int(float('1.10')) = 1`, so `y + 1 = 3.2`. Finally `20 * 3.2 = 64.0`.",
  },
  {
    id: 'cs17-q75',
    numberLabel: '75',
    year: YEAR,
    unit: 'Python I/O',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'Consider the following Python code.<br/>What will be the output, if the input is <code>[3*x for x in [1,2]]</code>?',
    code: `instring = input('Enter your input: ')
print instring`,
    opts: [],
    ans: -1,
    exp: 'Answer: `[3, 6]` — In Python 2, `input()` evaluates the entered expression as Python code, so `[3*x for x in [1,2]]` evaluates to the list `[3, 6]`.',
  },
  {
    id: 'cs17-q76',
    numberLabel: '76',
    year: YEAR,
    unit: 'Python File I/O',
    layoutTag: 'MCQ',
    text: 'Consider the following Python code of 5 lines, with line numbers (not part of the code) shown on the left. The objective is to read a file and display its contents on screen.<br/>What should fill the blank at line 2 to make the program complete?',
    code: `1    f = open('FileIn.txt', 'r')
2    ..............  # Reading the input
3    print 'File content is:', s
4    print 'Done; exiting...'
5    f.close()`,
    opts: ['`f.read(s)`', '`s = f.read()`', '`s = f.readline()`', 'None of the above'],
    ans: 1,
    exp: '`s = f.read()` reads the entire contents of the file into `s` so that line 3 can print it.',
  },
  {
    id: 'cs17-q77',
    numberLabel: '77',
    year: YEAR,
    unit: 'Structured Programming',
    layoutTag: 'MCQ',
    text: 'Out of the four control structures used in programs, which one is not essential to construct a program?',
    opts: ['sequence', 'selection', 'repetition', 'subprogram'],
    ans: 3,
    exp: 'By the structured program theorem (Böhm–Jacopini), sequence, selection, and repetition are sufficient to express any computable algorithm; subprograms are helpful for modularity but not strictly essential.',
  },
  {
    id: 'cs17-q78',
    numberLabel: '78',
    year: YEAR,
    unit: 'Python Built-ins',
    layoutTag: 'Yes / No',
    text: 'Will the following Python code result in an error?',
    code: `type(unichr(77))`,
    opts: ['Yes', 'No'],
    ans: 1,
    exp: "In Python 2, `unichr(77)` returns the Unicode string `u'M'` and `type(unichr(77))` returns `<type 'unicode'>` without any error.",
  },
  {
    id: 'cs17-q79',
    numberLabel: '79',
    year: YEAR,
    unit: 'Python Exceptions',
    layoutTag: 'Fill in Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'Consider the following Python code, with line numbers (not part of the code) shown on the left. The code is expected to write a string to a file.<br/>What should fill the blank at the beginning of line 1 to make it work?',
    code: `1    .........:
2        fo = open('FileOut.txt', 'w')
3        fo.write("Sample string....")   # Write a string
4    except IOError:
5        print 'Error in file access.'
6    else:
7        print 'Finished writing the file.'
8        fo.close()`,
    opts: [],
    ans: -1,
    exp: 'Answer: `try` — A `try` block is required to pair with the `except IOError:` and `else:` clauses.',
  },
  {
    id: 'cs17-q80',
    numberLabel: '80',
    year: YEAR,
    unit: 'Python Control Flow',
    layoutTag: 'MCQ',
    text: 'What will be the output of the following Python code, if the input is 100?',
    code: `x = int(raw_input('Enter x: '))
if (x >= 100):
    k = x / 2
    if (x >= 200):
        k = k * 3
    elif (k < 300):
        k = k * 4
    else:
        k = k * 5
else:
    k = x * 3
print k`,
    opts: ['300', '150', '200', '250'],
    ans: 2,
    exp: 'For `x = 100`, `x >= 100` is True, so `k = 100 / 2 = 50`. Then `x >= 200` is False, and `k < 300` (`50 < 300`) is True, so `k = 50 * 4 = 200`.',
  },
];
