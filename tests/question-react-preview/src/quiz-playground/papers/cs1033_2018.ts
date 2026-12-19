import type { PlaygroundQuestion } from '../types';

const YEAR = '17 Batch · June 2018';

const FIG1_SHARED_CONTEXT =
  'Consider the flowchart in Fig. 1 to answer the next two questions. The algorithm is to decide if the input $N$ ($N > 8$) is a prime number by checking it with integers up to $\\sqrt{N}$. An integer is a prime if it is divisible only by $1$ or itself.';

const STACK_SHARED_CONTEXT =
  'Consider the following scenario in answering the next three questions. There are three stacks <code>A</code>, <code>B</code> and <code>C</code>. All the stacks support only the standard <code>push</code> and <code>pop</code> operations and checking whether the stack is empty or not. Stack <code>A</code> contains a sequence of $n$ ($n \\ge 1$) numbers in sorted order, where the largest number is at the bottom of the stack and the smallest number is at the top of the stack. It is required to move $n$ numbers in the stack <code>A</code> to stack <code>B</code>. The numbers should appear in the stack <code>B</code> in the same order they appeared in stack <code>A</code>.';

const STACK_HANOI_SHARED_CONTEXT =
  'In addition to the above description, another constraint is imposed on the stacks that the numbers in all three stacks should be in sorted order (where the largest number is at the bottom of the stack and the smallest number is at the top of the stack) <strong>all the time</strong>. The following pseudocode is intended to move $n$ numbers in the stack <code>A</code> to stack <code>B</code> adhering to this constraint.';

const STACK_HANOI_SHARED_CODE = `MOVE (A, B, C, n):
    IF (n < 1)
        RETURN ERROR
    ENDIF

    IF (.........(P).........)
        temp = A.pop()
        .........(Q).........
    ELSE
        .........(R).........
        temp = A.pop()
        B.push(temp)
        .........(S).........
    ENDIF`;

const RECMAX_SHARED_CONTEXT =
  'Consider the following scenario in answering the next two questions. The following incomplete Python function is intended to return the maximum number in a given list of numbers, where the list may contain many nesting levels.';

const RECMAX_SHARED_CODE = `def RecMax(L):
    if((type(L) is not list) or (len(L) < 1)):
        return None
    if(len(L) == 1):
        if(type(L[0]) is list):
            return .........(T).........
        else:
            return L[0]
    else:
        if(type(L[0]) is list):
            return max(.........(U).........)
        else:
            return max(L[0], RecMax(L[1:]))`;

const PROCESSLIST2_SHARED_CONTEXT =
  'Consider the following Python code to answer the next three questions.';

const PROCESSLIST2_SHARED_CODE = `def ProcessList2(L):
    count = 0;
    keepgoing = True
    while(keepgoing):
        count = count + 1
        keepgoing = False
        for i in range(0, len(L)-1):
            if(L[i]>L[i+1]):
                keepgoing = True
                (L[i], L[i+1]) = (L[i+1], L[i])
    print(count)
L = [12, 7, 34, 10, 20]
ProcessList2(L)`;

export const CS1033_2018_QUESTIONS: PlaygroundQuestion[] = [
  {
    id: 'cs18-q1',
    numberLabel: 'Q1',
    year: YEAR,
    unit: 'Computer Fundamentals',
    layoutTag: 'Short Answer',
    kind: 'structured',
    marks: '1 mark',
    text: 'What is the process of converting a computer program in a high-level language to low-level instructions that the CPU can understand?',
    opts: [],
    ans: -1,
    exp: 'Answer: `Program translation` (or `compilation`) — converting high-level source code into low-level machine instructions executable by the CPU.',
  },
  {
    id: 'cs18-q2',
    numberLabel: 'Q2',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Single MCQ',
    text: 'Which of the following is <strong>NOT</strong> a CPU register?',
    opts: [
      'Instruction Register',
      'Cache register',
      'Program Counter',
      'Accumulator',
    ],
    ans: 1,
    exp: 'Cache is a high-speed memory hierarchy level, not a CPU register. Instruction Register (IR), Program Counter (PC), and Accumulator (ACC) are standard CPU registers.',
  },
  {
    id: 'cs18-q3',
    numberLabel: 'Q3',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Short Answer',
    kind: 'structured',
    marks: '1 mark',
    text: 'To where are the results of Arithmetic and Logic Unit operation always written?',
    opts: [],
    ans: -1,
    exp: 'Answer: `Accumulator` — in the classic von Neumann CPU model, ALU operation results are stored in the Accumulator register.',
  },
  {
    id: 'cs18-q4',
    numberLabel: 'Q4',
    year: YEAR,
    unit: 'Computer Fundamentals',
    layoutTag: 'Fill in the Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'A computer screen image is made of tiny dots called .................... (fill the blank)',
    opts: [],
    ans: -1,
    exp: 'Answer: `pixels` — short for picture elements, the smallest addressable dots forming a screen image.',
  },
  {
    id: 'cs18-q5',
    numberLabel: 'Q5',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Single MCQ',
    text: 'Which of the following is <strong>NOT</strong> a CPU performance improvement technique?',
    opts: [
      'Instruction pre-fetching',
      'Loop unrolling',
      'Hyper threading',
      'Instruction pipelining',
    ],
    ans: 1,
    exp: 'Loop unrolling is a compiler/software optimization technique, whereas instruction pre-fetching, hyper-threading, and instruction pipelining are hardware CPU performance improvement techniques.',
  },
  {
    id: 'cs18-q6',
    numberLabel: 'Q6',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Single MCQ',
    text: 'Which of the following is <strong>NOT</strong> a component in the system bus?',
    opts: [
      'PCI Express bus',
      'Address bus',
      'Data bus',
      'Control bus',
    ],
    ans: 0,
    exp: 'The system bus consists of the Address bus, Data bus, and Control bus. PCI Express (PCIe) is an expansion/I/O bus, not part of the system bus.',
  },
  {
    id: 'cs18-q7',
    numberLabel: 'Q7',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Single MCQ',
    text: 'Which of the following is <strong>NOT</strong> a key component in a von-Neumann machine?',
    opts: [
      'Input devices',
      'Output devices',
      'Display controller',
      'Central processing unit',
    ],
    ans: 2,
    exp: 'The key components of a von Neumann architecture are CPU (control unit + ALU), memory, input devices, and output devices. A display controller is not a core von Neumann component.',
  },
  {
    id: 'cs18-q8',
    numberLabel: 'Q8',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Single MCQ',
    text: 'Which of the following statement is <strong>incorrect</strong> with respect to main memory?',
    opts: [
      'Each memory location has a unique address',
      'Each memory location can hold a single binary value of fixed length',
      'A memory location can only be read a limited number of times',
      'Writing a new value to a memory location replaces the previous value stored at that location',
    ],
    ans: 2,
    exp: 'Reading from main memory (RAM) is non-destructive and can be performed an unlimited number of times.',
  },
  {
    id: 'cs18-q9',
    numberLabel: 'Q9',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Fill in the Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'The .................... is responsible for decoding instructions inside the CPU. (fill the blank)',
    opts: [],
    ans: -1,
    exp: 'Answer: `Control Unit` — the Control Unit (CU) fetches and decodes instructions and directs the other components of the CPU.',
  },
  {
    id: 'cs18-q10',
    numberLabel: 'Q10',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Fill in the Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'A typical CPU instruction has two parts: an Operation code and an .................... (fill the blank)',
    opts: [],
    ans: -1,
    exp: 'Answer: `Operand` — an instruction consists of an opcode (operation code) specifying the operation and an operand specifying the data or memory address.',
  },
  {
    id: 'cs18-q11',
    numberLabel: 'Q11',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Short Answer',
    kind: 'structured',
    marks: '1 mark',
    text: 'Name two types of volatile memory used in modern computers.',
    opts: [],
    ans: -1,
    exp: 'Answer: `SRAM and DRAM` (Static RAM and Dynamic RAM; cache memory and main memory RAM are also accepted examples of volatile memory).',
  },
  {
    id: 'cs18-q12',
    numberLabel: 'Q12',
    year: YEAR,
    unit: 'Computer Architecture',
    layoutTag: 'Single MCQ',
    text: 'Which of the following statement is <strong>incorrect</strong> with respect to SSD Hard Disk Drives?',
    opts: [
      'SSD Drives uses magnetic medium to store data',
      'SSD drives are faster than other types of hard disk drives',
      'SSD drives uses newer technology compared to other types of hard disk drives',
      'SSD drives are more expensive and have less capacity than other types of hard disk drives',
    ],
    ans: 0,
    exp: 'Solid State Drives (SSDs) use NAND flash memory (semiconductor circuits), not a magnetic medium.',
  },
  {
    id: 'cs18-q13',
    numberLabel: 'Q13',
    year: YEAR,
    unit: 'Embedded Systems',
    layoutTag: 'Single MCQ',
    text: 'Which of the following is <strong>incorrect</strong> regarding the Arduino platform?',
    opts: [
      'Arduino platform can be considered as a "single-chip-computer" (or "single IC computer")',
      'Arduino platform consists of hardware components and some firmware components',
      'Arduino platform is capable of having both analog and digital inputs',
      'Programs stored in the Arduino platform get erased when power is disconnected',
    ],
    ans: 3,
    exp: 'Arduino programs (sketches) are stored in non-volatile Flash memory, so they are retained when power is disconnected.',
  },
  {
    id: 'cs18-q14',
    numberLabel: 'Q14',
    year: YEAR,
    unit: 'Embedded Systems',
    layoutTag: 'Single MCQ',
    text: 'Which of the following statements is <strong>incorrect</strong> with respect to a program written for Arduino platform (i.e., Arduino sketches)',
    opts: [
      'Code written under "Loop" section get repeated as far as power is applied',
      'Code written under "Setup" section is executed each time the microcontroller is re-started',
      'The pinMode must be set before reading or writing to any analog or digital ports',
      'Arduino platform can execute programs written in Python language',
    ],
    ans: 3,
    exp: 'Standard Arduino boards execute compiled C/C++ sketches, not native Python programs.',
  },
  {
    id: 'cs18-q15',
    numberLabel: 'Q15',
    year: YEAR,
    unit: 'Computer Fundamentals',
    layoutTag: 'Fill in the Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'The interpretation of a program in a high-level language is .................... than executing the program in machine code obtained by compilation. (fill the blank)',
    opts: [],
    ans: -1,
    exp: 'Answer: `slower` — an interpreter translates and executes statements one by one at runtime, which is slower than executing pre-compiled native machine code.',
  },
  {
    id: 'cs18-q16',
    numberLabel: 'Q16',
    year: YEAR,
    unit: 'Algorithms & Flowcharts',
    layoutTag: 'Fill in the Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'Flowcharts and .................... can be used to express algorithms. (fill the blank)',
    opts: [],
    ans: -1,
    exp: 'Answer: `pseudocode` — algorithms are commonly expressed using flowcharts or pseudocode.',
  },
  {
    id: 'cs18-q17',
    numberLabel: 'Q17',
    year: YEAR,
    unit: 'Algorithms & Flowcharts',
    layoutTag: 'Pseudocode Trace',
    kind: 'structured',
    marks: '1 mark',
    text: 'What does the following algorithm compute, as a function of inputs <code>a</code> and <code>b</code>?',
    code: `1.  Start
2.  Input a, b       // assume: a, b are integers; b > 0
3.  result <- 1
4.  i <- 1
5.  result <- result * a
6.  i <- i + 1
7.  If i <= b go to step 5
8.  Output result
9.  Stop`,
    opts: [],
    ans: -1,
    exp: 'Answer: `$a^b$` — starting with `result = 1`, the loop multiplies `result` by `a` exactly `b` times (`i = 1, 2, ..., b`), computing $a^b$.',
  },
  {
    id: 'cs18-q18',
    numberLabel: 'Q18',
    year: YEAR,
    unit: 'Algorithms & Flowcharts',
    layoutTag: 'Flowchart Blank',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs18-fig1-group',
    sharedTitle: 'Fig. 1 — Prime Number Check Flowchart (Q18–Q19)',
    sharedContext: FIG1_SHARED_CONTEXT,
    diagram: 'cs18-fig1',
    diagramLabel: 'Fig. 1',
    text: 'For the algorithm to work as expected, what should be in blank <strong>(P)</strong> in Fig. 1?',
    opts: [],
    ans: -1,
    exp: 'Answer: `N % k == 0` (or `N mod k = 0` / `N is divisible by k`) — if `N` is divisible by `k`, the Y branch immediately outputs `N is not prime`.',
  },
  {
    id: 'cs18-q19',
    numberLabel: 'Q19',
    year: YEAR,
    unit: 'Algorithms & Flowcharts',
    layoutTag: 'Flowchart Blank',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs18-fig1-group',
    sharedTitle: 'Fig. 1 — Prime Number Check Flowchart (Q18–Q19)',
    sharedContext: FIG1_SHARED_CONTEXT,
    diagram: 'cs18-fig1',
    diagramLabel: 'Fig. 1',
    text: 'For the algorithm to work as expected, what should be in blank <strong>(Q)</strong> in Fig. 1?',
    opts: [],
    ans: -1,
    exp: 'Answer: `k <- k + 1` (or `k = k + 1`) — when `k` does not divide `N`, increment `k` by 1 before testing whether $k > \\sqrt{N}$.',
  },
  {
    id: 'cs18-q20',
    numberLabel: 'Q20',
    year: YEAR,
    unit: 'Python Basics',
    layoutTag: 'Code Output MCQ',
    text: 'What will be the output of the following Python code?',
    code: `type((2+3j)==(1+1+3j))`,
    opts: [
      "<type 'complex'>",
      "<type 'bool'>",
      "<type 'int'>",
      'An error message',
    ],
    ans: 1,
    exp: 'The comparison `(2+3j) == (1+1+3j)` evaluates to `True`, whose type in Python 2 is `<type \'bool\'>`.',
  },
  {
    id: 'cs18-q21',
    numberLabel: 'Q21',
    year: YEAR,
    unit: 'Python Basics',
    layoutTag: 'Code Output MCQ',
    text: 'What will be the output of the following Python code?',
    code: `len([1,[2,3,4]])** len("UoM")+ 3L`,
    opts: [
      '9L',
      '67L',
      '11L',
      'An error message',
    ],
    ans: 2,
    exp: '`len([1,[2,3,4]])` is `2` (two top-level elements: `1` and `[2,3,4]`), and `len("UoM")` is `3`. So `2 ** 3 + 3L = 8 + 3L = 11L` in Python 2.',
  },
  {
    id: 'cs18-q22',
    numberLabel: 'Q22',
    year: YEAR,
    unit: 'Python Basics',
    layoutTag: 'Statement MCQ',
    text: 'Consider the following Python code.<br/><br/>Which of the following is/are <strong>correct</strong> <u>after the code above is executed</u>?<br/>I. Two integer objects will remain.<br/>II. The integer object whose value is 2 has two names.',
    code: `a = b = c = 2
a = 5
del a`,
    opts: [
      'I only',
      'II only',
      'Both I and II',
      'None',
    ],
    ans: 1,
    exp: 'After `a = b = c = 2`, all three names refer to `2`. Rebinding `a = 5` creates a second integer `5`, and `del a` removes the name `a` (leaving only one referenced integer object, `2`, which has two names: `b` and `c`). Thus only II is correct.',
  },
  {
    id: 'cs18-q23',
    numberLabel: 'Q23',
    year: YEAR,
    unit: 'Python Data Types',
    layoutTag: 'Code Analysis MCQ',
    text: 'Consider the following Python code.<br/><br/>Which of the following is <strong>correct</strong> about the above 3 lines of code?',
    code: `x = [0,1,'mora',3]
x[1] = 5
x[2][0]='t'`,
    opts: [
      'Code will be executed without a problem.',
      'The second line has an error; there is no other error.',
      'The third line has an error; there is no other error.',
      'The second and third lines have errors.',
    ],
    ans: 2,
    exp: 'Lists are mutable so `x[1] = 5` succeeds. However, `x[2]` is the string `\'mora\'`, and strings are immutable in Python, so `x[2][0] = \'t\'` raises a `TypeError`.',
  },
  {
    id: 'cs18-q24',
    numberLabel: 'Q24',
    year: YEAR,
    unit: 'Python Lists',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `y=['asd','zxc','mnb']
y.append("abc")
print min(y)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `abc` — after appending `"abc"`, `y` is `[\'asd\', \'zxc\', \'mnb\', \'abc\']`. Lexicographically, `min(y)` is `abc`.',
  },
  {
    id: 'cs18-q25',
    numberLabel: 'Q25',
    year: YEAR,
    unit: 'Python Basics',
    layoutTag: 'Code Analysis MCQ',
    text: 'Consider the following Python code.<br/><br/>Which of the following is <strong>correct</strong> about the above 2 lines of code?',
    code: `x = "abc" + "3"
y = x + str(float(4))`,
    opts: [
      'Code will be executed without any problem.',
      'The first line has an error; there is no other error.',
      'The second line has an error; there is no other error.',
      'The first and second lines have errors.',
    ],
    ans: 0,
    exp: 'Line 1 concatenates two strings (`x = "abc3"`). Line 2 converts `4` to `4.0`, then to `"4.0"`, and concatenates (`y = "abc34.0"`). Both lines execute without error.',
  },
  {
    id: 'cs18-q26',
    numberLabel: 'Q26',
    year: YEAR,
    unit: 'Bitwise Operators',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `print (0xAA ^ ~(-1)) & (0b111011 << 02)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `168` — in Python 2, `~(-1) == 0`, so `0xAA ^ 0 == 0xAA == 0b10101010`. Octal `02` is `2`, so `0b111011 << 2 == 0b11101100`. Bitwise AND gives `0b10101000` $= 128 + 32 + 8 = 168$.',
  },
  {
    id: 'cs18-q27',
    numberLabel: 'Q27',
    year: YEAR,
    unit: 'Python Operators',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be output of the following Python code?',
    code: `A = [3,4,[4,5],6]
B = 'hello'
print (([4] in A) or ('e' not in B)) and (020 == (0xF+1))`,
    opts: [],
    ans: -1,
    exp: 'Answer: `False` — `[4] in A` is `False` (the sublist is `[4,5]`), `\'e\' not in B` is `False`, and in Python 2 octal `020` equals `16 == 0xF + 1` (`True`). `(False or False) and True` evaluates to `False`.',
  },
  {
    id: 'cs18-q28',
    numberLabel: 'Q28',
    year: YEAR,
    unit: 'Python Operators',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'If we import the <code>math</code> module in our Python code, we have access to various math functions and constants. For example, <code>math.pi</code> gives the mathematical constant $\\pi = 3.141592\\ldots$ to available precision. Assuming we have imported the <code>math</code> module, what will be the output of the following Python code?',
    code: `r = 9.99
r += 0.01
print (math.pi * (r ** 2)) // (4*r % 25)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `20.0` — `r` becomes `10.0`. `math.pi * 100.0` $\\approx 314.159$, and `4 * 10.0 % 25 = 40.0 % 25 = 15.0`. Floor division `314.159... // 15.0` yields `20.0`.',
  },
  {
    id: 'cs18-q29',
    numberLabel: 'Q29',
    year: YEAR,
    unit: 'Python Strings & I/O',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code, if the input is <code>""a b c d e""</code>?',
    code: `instring = input('Enter your input: ')
mydata = instring.split()
print mydata`,
    opts: [],
    ans: -1,
    exp: 'Answer: `[\'a\', \'b\', \'c\', \'d\', \'e\']` — in Python 2, `input()` evaluates the quoted string literal `"a b c d e"`, and `.split()` splits on whitespace into the list of single-character strings.',
  },
  {
    id: 'cs18-q30',
    numberLabel: 'Q30',
    year: YEAR,
    unit: 'File Handling',
    layoutTag: 'Code Blank MCQ',
    text: 'Consider the following Python code of 4 lines, with line numbers (not part of the code) shown on the left. The objective is to write the string <code>"katubedda"</code> into a file.<br/><br/>What should fill the blank at line 2 to make the code complete?',
    code: `1    f = open('OutFile.txt', 'w')
2    ..................  # Writing the string
3    print 'Done; exiting...'
4    f.close()`,
    opts: [
      'f.write("katubedda")',
      'f = "katubedda"',
      'f.write = "katubedda"',
      'write.f("katubedda")',
    ],
    ans: 0,
    exp: 'To write a string to an open file object `f`, call its `write` method: `f.write("katubedda")`.',
  },
  {
    id: 'cs18-q31',
    numberLabel: 'Q31',
    year: YEAR,
    unit: 'Control Structures',
    layoutTag: 'Single MCQ',
    text: 'Out of the four control structures used in programs, a Python function is a:',
    opts: [
      'sequence',
      'selection',
      'repetition',
      'subprogram',
    ],
    ans: 3,
    exp: 'The four fundamental control structures are sequence, selection, repetition, and subprogram (functions/procedures).',
  },
  {
    id: 'cs18-q32',
    numberLabel: 'Q32',
    year: YEAR,
    unit: 'Exception Handling',
    layoutTag: 'Code Blank',
    kind: 'structured',
    marks: '1 mark',
    text: 'Consider the following Python code, with line numbers (not part of the code) shown on the left. The code is expected to read from a file.<br/><br/>What should fill the blank at the beginning of line 6 to make it work?',
    code: `1    try:
2        f = open('InFile.txt', 'r')
3        s = f.read()    # Read from file
4    except IOError:
5        print 'Error in file access.'
6    ......:
7        print 'Finished reading the file.'
8        f.close()`,
    opts: [],
    ans: -1,
    exp: 'Answer: `else` — the `else:` block runs only when the `try:` block succeeds without raising an `IOError`, safely printing the message and closing `f`.',
  },
  {
    id: 'cs18-q33',
    numberLabel: 'Q33',
    year: YEAR,
    unit: 'Exception Handling',
    layoutTag: 'Statement MCQ',
    text: 'Consider the following Python code.<br/><br/>Which of the following is/are <strong>correct</strong> about the code above?<br/>I. The code does not have any syntax errors.<br/>II. One type of exception could occur at run-time.<br/>III. More than one type of exception could occur at run-time.',
    code: `x = int(raw_input('Enter a number: '))
L = [1,2,3,5,7,11,13,17,19]
if (x is in L):
    y = "found: " + x
    z = 1.0 / x
print 'y=', y, 'z=', z`,
    opts: [
      'I only',
      'II only',
      'III only',
      'I and II only',
      'I and III only',
    ],
    ans: 2,
    exp: 'Statement I is false because `if (x is in L):` is a `SyntaxError` (`is in` is invalid; membership uses `x in L`). Multiple runtime exceptions can also occur (`ValueError` on non-integer input, `TypeError` on `"found: " + x`, `NameError` if `x` is not in `L`), making III the only correct statement.',
  },
  {
    id: 'cs18-q34',
    numberLabel: 'Q34',
    year: YEAR,
    unit: 'Python Basics',
    layoutTag: 'Yes / No',
    text: 'Will the following Python code display a Unicode character?',
    code: `print unichr(0x0d86)`,
    opts: ['Yes', 'No'],
    ans: 0,
    exp: 'In Python 2 (used by this paper), `unichr(0x0d86)` returns the Unicode character `U+0D86` (Sinhala letter Aayanna, `ආ`), so it displays a Unicode character. (Note: in Python 3, `unichr` was replaced by `chr`.)',
  },
  {
    id: 'cs18-q35',
    numberLabel: 'Q35',
    year: YEAR,
    unit: 'Python Conditionals',
    layoutTag: 'Code Output MCQ',
    text: 'What will be the output of the following Python code, if the input is <code>\'c\'</code>?<br/>Note that the Python built-in function <code>ord()</code> returns the value of the character argument. For example, <code>ord(\'a\')</code> returns the integer 97.',
    code: `c = raw_input('Enter a character: ')
if (c in "abcdefghhij"):
    k = ord(c)
    if (k >= 100):
        k = k * 3
    elif (k < 200):
        k = k * 4
    else:
        k = k * 5
else:
    k = (ord(c)-ord('a'))* 100
print k`,
    opts: ['200', '297', '396', '495'],
    ans: 2,
    exp: 'For `c = \'c\'`, `\'c\' in "abcdefghhij"` is `True` and `k = ord(\'c\') = 99`. Since `99 >= 100` is `False` and `99 < 200` is `True`, `k = 99 * 4 = 396`.',
  },
  {
    id: 'cs18-q36',
    numberLabel: 'Q36',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'Single MCQ',
    text: 'An integer $N$ is represented in 10-bit two\'s complement notation as $11\\ 1000\\ 0011_2$. Which of the following is the <strong>correct</strong> decimal value of $N$?',
    opts: [
      '$899_{10}$',
      '$-387_{10}$',
      '$-125_{10}$',
      '$-899_{10}$',
    ],
    ans: 2,
    exp: 'The MSB is `1`, so $N$ is negative. Inverting all 10 bits gives `00 0111 1100` $= 124$; adding 1 gives $125$. Hence $N = -125_{10}$.',
  },
  {
    id: 'cs18-q37',
    numberLabel: 'Q37',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'Short Answer',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the 8-bit two\'s complement representation for $-16_{10}$?',
    opts: [],
    ans: -1,
    exp: 'Answer: `11110000` — $+16_{10} = 00010000_2$; inverting gives `11101111`, and adding 1 gives `11110000`.',
  },
  {
    id: 'cs18-q38',
    numberLabel: 'Q38',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'Short Answer',
    kind: 'structured',
    marks: '1 mark',
    text: 'How will the number $654987.123_{10}$ be represented in a decimal floating-point notation which has a 6-digit mantissa, the decimal point after the first digit from left and 10 as the base for the exponent?',
    opts: [],
    ans: -1,
    exp: 'Answer: `$6.54987 \\times 10^5$` — shifting the decimal point 5 places left gives $6.54987123 \\times 10^5$; keeping a 6-digit mantissa yields $6.54987 \\times 10^5$.',
  },
  {
    id: 'cs18-q39',
    numberLabel: 'Q39',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'Short Answer',
    kind: 'structured',
    marks: '1 mark',
    text: 'The IEEE single-precision format for floating-point representation uses 32 bits, which is divided as follows: <code>sign -> 1 bit</code>, <code>mantissa -> 23 bits</code> and <code>exponent -> 8 bits</code>. If the decimal number $33.28125_{10}$ is represented in this format, what will be the 8-bit exponent?',
    opts: [],
    ans: -1,
    exp: 'Answer: `10000100` — $33.28125_{10} = 100001.01001_2 = 1.0000101001_2 \\times 2^5$. With bias 127, the biased exponent is $5 + 127 = 132_{10} = 10000100_2$.',
  },
  {
    id: 'cs18-q40',
    numberLabel: 'Q40',
    year: YEAR,
    unit: 'Data Representation',
    layoutTag: 'Yes / No',
    text: 'Suppose you buy a new RAM and the packaging says its capacity is 2 GB. Does this mean it has a capacity of $2 \\times 10^9$ bytes?',
    opts: ['Yes', 'No'],
    ans: 1,
    exp: 'RAM capacity is measured in binary powers of 2: $2\\text{ GB (GiB)} = 2 \\times 2^{30} = 2^{31} = 2{,}147{,}483{,}648$ bytes, not $2 \\times 10^9$ bytes.',
  },
  {
    id: 'cs18-q41',
    numberLabel: 'Q41',
    year: YEAR,
    unit: 'Python Loops',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `x=0
for n in range(-10,100,5):
    for m in range(0,2):
        x+=m
print x`,
    opts: [],
    ans: -1,
    exp: 'Answer: `22` — `range(-10, 100, 5)` has $(100 - (-10))/5 = 22$ values. For each, `m` takes `0` and `1`, adding `0 + 1 = 1` to `x`. Total `x = 22`.',
  },
  {
    id: 'cs18-q42',
    numberLabel: 'Q42',
    year: YEAR,
    unit: 'Python Loops',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `count = 1
sum = 0
for count in range(0,10,-1):
    sum += 1
else:
    sum += 10
sum += 10
print sum`,
    opts: [],
    ans: -1,
    exp: 'Answer: `20` — `range(0, 10, -1)` is empty, so the loop body does not execute, the `else:` clause runs (`sum = 10`), and then `sum += 10` makes `sum = 20`.',
  },
  {
    id: 'cs18-q43',
    numberLabel: 'Q43',
    year: YEAR,
    unit: 'Python Loops',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `sum = 0
while sum < 10:
    sum = sum + 2
else:
    sum *= 10
print sum`,
    opts: [],
    ans: -1,
    exp: 'Answer: `100` — the `while` loop increments `sum` to `2, 4, 6, 8, 10`, then exits normally and runs `else: sum *= 10`, giving `100`.',
  },
  {
    id: 'cs18-q44',
    numberLabel: 'Q44',
    year: YEAR,
    unit: 'Python Loops',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `a = 8
while (a < 10):
    b = 3
    while (b <= (a/b)):
        if not(a%b): break
        b += 1
    if (b > a/b) : print a,
    a += 1`,
    opts: [],
    ans: -1,
    exp: 'Answer: `8` — in Python 2 integer division, for `a = 8`, `b = 3 > 8/3 = 2`, so the inner loop is skipped and `8` is printed. For `a = 9`, `b = 3 <= 9/3 = 3` and `9 % 3 == 0` triggers `break`, so `3 > 3` is `False` and `9` is not printed.',
  },
  {
    id: 'cs18-q45',
    numberLabel: 'Q45',
    year: YEAR,
    unit: 'Python Lists',
    layoutTag: 'Yes / No',
    text: 'Do items in a Python list have to be of the same data type?',
    opts: ['Yes', 'No'],
    ans: 1,
    exp: 'Python lists are heterogeneous and can hold items of different data types (e.g., integers, strings, floats, and nested lists).',
  },
  {
    id: 'cs18-q46',
    numberLabel: 'Q46',
    year: YEAR,
    unit: 'Python Loops',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `a = 20
while (a < 30):
    a+=2
    if a%2 :continue
    a-=1
print a`,
    opts: [],
    ans: -1,
    exp: 'Answer: `31` — starting at `20`: `22` (even) $\\to 21$; `23` (odd, `continue`); `25` (odd, `continue`); `27` (odd, `continue`); `29` (odd, `continue`); `31` (odd, `continue`); loop terminates and prints `31`.',
  },
  {
    id: 'cs18-q47',
    numberLabel: 'Q47',
    year: YEAR,
    unit: 'Python Lists',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `list = [1, 2, 3, 4, 5, 6, 7 ]
list[4]=4
print list[-3]`,
    opts: [],
    ans: -1,
    exp: 'Answer: `4` — `list[4] = 4` changes the list to `[1, 2, 3, 4, 4, 6, 7]`. Index `-3` refers to index `4`, whose value is `4`.',
  },
  {
    id: 'cs18-q48',
    numberLabel: 'Q48',
    year: YEAR,
    unit: 'Python Data Types',
    layoutTag: 'Yes / No',
    text: 'Is the number data type immutable in Python?',
    opts: ['Yes', 'No'],
    ans: 0,
    exp: 'Numeric types (`int`, `long`, `float`, `complex`) are immutable in Python; modifying a numeric variable binds it to a new object.',
  },
  {
    id: 'cs18-q49',
    numberLabel: 'Q49',
    year: YEAR,
    unit: 'Python Strings',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `x = "Computer Science and Engineering"
print x[:3]+x[6]+x[9:12]+x[-11:-8]`,
    opts: [],
    ans: -1,
    exp: 'Answer: `ComeSciEng` — `x[:3] = "Com"`, `x[6] = "e"`, `x[9:12] = "Sci"`, and `x[-11:-8] = "Eng"`. Concatenating gives `ComeSciEng`.',
  },
  {
    id: 'cs18-q50',
    numberLabel: 'Q50',
    year: YEAR,
    unit: 'Python Loops',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `for i in range(3,2,-1): print '*'*i`,
    opts: [],
    ans: -1,
    exp: 'Answer: `***` — `range(3, 2, -1)` produces `[3]`, so `\'*\' * 3` prints `***`.',
  },
  {
    id: 'cs18-q51',
    numberLabel: 'Q51',
    year: YEAR,
    unit: 'Python Functions',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `def myFunc( x ):
    x=100
    return x
x=10
print myFunc(x)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `100` — `myFunc(x)` reassigns its local parameter `x` to `100` and returns `100`.',
  },
  {
    id: 'cs18-q52',
    numberLabel: 'Q52',
    year: YEAR,
    unit: 'Python Functions',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `def printname( fname,= "Mahela" lname = "Udawatte" ):
    print fname,lname
    return
printname( fname="Kusal",lname="Mendis");`,
    opts: [],
    ans: -1,
    exp: 'Answer: `Kusal Mendis` — keyword arguments override the default parameters and print `Kusal Mendis`. (Note: the printed paper has a small typo `fname,= "Mahela" lname` instead of `fname = "Mahela", lname`.)',
  },
  {
    id: 'cs18-q53',
    numberLabel: 'Q53',
    year: YEAR,
    unit: 'Python Functions',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `dept = "P"
def sum( arg1 , arg2="R"):
    global dept
    dept = arg1 + arg2
    return
sum("Q")
print dept`,
    opts: [],
    ans: -1,
    exp: 'Answer: `QR` — `sum("Q")` uses default `arg2 = "R"` and updates the `global dept` variable to `"Q" + "R" = "QR"`.',
  },
  {
    id: 'cs18-q54',
    numberLabel: 'Q54',
    year: YEAR,
    unit: 'Python Functions',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `def addnum( p=4, *q ):
    sum=p
    for a in q:
        sum*=a
    return sum
print addnum()+addnum(1,2,3)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `10` — `addnum()` uses `p = 4, q = ()` and returns `4`. `addnum(1, 2, 3)` computes `1 * 2 * 3 = 6`. Their sum is `4 + 6 = 10`.',
  },
  {
    id: 'cs18-q55',
    numberLabel: 'Q55',
    year: YEAR,
    unit: 'Python Lists',
    layoutTag: 'Code Analysis MCQ',
    text: 'What will be the output of the following Python function?',
    code: `def findList( inputList ):
    return [i for i in inputList if i%2 == 1]`,
    opts: [
      'Return a list of all the even numbers in the input list.',
      'Return a list of all the odd numbers in the input list.',
      'Return a list of all the numbers in the input list, sorted in ascending order.',
      'Return the number or two numbers in the middle of the input list.',
    ],
    ans: 1,
    exp: 'The list comprehension keeps every element `i` where `i % 2 == 1`, returning a list of all odd numbers in `inputList`.',
  },
  {
    id: 'cs18-q56',
    numberLabel: 'Q56',
    year: YEAR,
    unit: 'Python Strings',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `print "%s%x" % ('K', 15)`,
    opts: [],
    ans: -1,
    exp: 'Answer: `Kf` — `%s` formats `\'K\'` as `K`, and `%x` formats `15` in lowercase hexadecimal as `f`.',
  },
  {
    id: 'cs18-q57',
    numberLabel: 'Q57',
    year: YEAR,
    unit: 'Python Lists',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `def f(x,y):
    for i in y:
        x.append(i)
    x.remove(1)
    return x
print f([1,2],[3,2,1])`,
    opts: [],
    ans: -1,
    exp: 'Answer: `[2, 3, 2, 1]` — appending `[3, 2, 1]` to `[1, 2]` gives `[1, 2, 3, 2, 1]`; `x.remove(1)` removes only the first occurrence of `1`.',
  },
  {
    id: 'cs18-q58',
    numberLabel: 'Q58',
    year: YEAR,
    unit: 'Python Lists',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `a = [[1,2,3],[4,5,6],[7,8,9],[10,11,12,13,14]]
print a[1][1]+a[2][2]`,
    opts: [],
    ans: -1,
    exp: 'Answer: `14` — `a[1][1]` is `5` and `a[2][2]` is `9`; `5 + 9 = 14`.',
  },
  {
    id: 'cs18-q59',
    numberLabel: 'Q59',
    year: YEAR,
    unit: 'Python Lists',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `a = [[[1,2,3],[4,5,6]],
     [[7,8,9],[10,11,12]],
     [[13,14,15],[16,17,18]]]
print a[0][0][0]+a[1][1][1]`,
    opts: [],
    ans: -1,
    exp: 'Answer: `12` — `a[0][0][0]` is `1` and `a[1][1][1]` is `11`; `1 + 11 = 12`.',
  },
  {
    id: 'cs18-q60',
    numberLabel: 'Q60',
    year: YEAR,
    unit: 'Python Loops',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `i = 0
s=0
while i < 5:
    s += i
    i += 1
    if i == 3:
        break
else:
    s += 5
print s`,
    opts: [],
    ans: -1,
    exp: 'Answer: `3` — iterations add `i = 0, 1, 2` so `s = 3`, then `i == 3` triggers `break`, which skips the `else:` clause.',
  },
  {
    id: 'cs18-q61',
    numberLabel: 'Q61',
    year: YEAR,
    unit: 'Data Structures (Stacks)',
    layoutTag: 'Pseudocode Blank MCQ',
    sharedGroupId: 'cs18-stacks-group',
    sharedTitle: 'Three Stacks A, B, C (Q61–Q63)',
    sharedContext: STACK_SHARED_CONTEXT,
    text: 'The following pseudocode is intended to move all the numbers in the stack A to stack B so that, after moving, the numbers will be in stack B in the same order they appeared in stack A. It can use Stack C as well. What will be the appropriate values for <strong>X</strong>, <strong>Y</strong> and <strong>Z</strong> in the given pseudocode?',
    code: `MOVE (A, B, C):
    WHILE (stack A is not Empty):
        temp = A.pop()
        X.push(temp)
    ENDWHILE
    WHILE (Stack Y is not empty):
        temp = Y.pop()
        Z.push(temp)
    ENDWHILE`,
    opts: [
      'A, B and C respectively',
      'B, A and C respectively',
      'C, A and B respectively',
      'C, C and B respectively',
    ],
    ans: 3,
    exp: 'Popping all elements from `A` and pushing onto `C` (`X = C`) reverses their order; popping all from `C` (`Y = C`) and pushing onto `B` (`Z = B`) restores the original order.',
  },
  {
    id: 'cs18-q62',
    numberLabel: 'Q62',
    year: YEAR,
    unit: 'Data Structures (Stacks)',
    layoutTag: 'Pseudocode Blank MCQ',
    sharedGroupId: 'cs18-stacks-hanoi-group',
    sharedTitle: 'Sorted Stack Transfer — Tower of Hanoi (Q62–Q63)',
    sharedContext: STACK_HANOI_SHARED_CONTEXT,
    sharedCode: STACK_HANOI_SHARED_CODE,
    text: 'What will be the appropriate statements to fill the blanks <strong>(P)</strong> and <strong>(Q)</strong>?',
    opts: [
      '<code>n == 1</code> and <code>B.push(temp)</code>, respectively',
      '<code>n == 1</code> and <code>C.push(temp)</code>, respectively',
      '<code>Stack A is not empty</code> and <code>B.push(temp)</code>, respectively',
      '<code>Stack A is not empty</code> and <code>C.push(temp)</code>, respectively',
    ],
    ans: 0,
    exp: 'Base case of Tower of Hanoi: when `n == 1`, pop the single element from `A` and push it directly onto destination stack `B` (`B.push(temp)`).',
  },
  {
    id: 'cs18-q63',
    numberLabel: 'Q63',
    year: YEAR,
    unit: 'Data Structures (Stacks)',
    layoutTag: 'Pseudocode Blank MCQ',
    sharedGroupId: 'cs18-stacks-hanoi-group',
    sharedTitle: 'Sorted Stack Transfer — Tower of Hanoi (Q62–Q63)',
    sharedContext: STACK_HANOI_SHARED_CONTEXT,
    sharedCode: STACK_HANOI_SHARED_CODE,
    text: 'What will be the appropriate statements to fill the blanks <strong>(R)</strong> and <strong>(S)</strong>?',
    opts: [
      '<code>MOVE(A, C, B, n-1)</code> and <code>MOVE(C, B, A, n-1)</code>, respectively',
      '<code>MOVE(A, B, C, n-1)</code> and <code>MOVE(C, B, A, n-1)</code>, respectively',
      '<code>MOVE(A, C, B, n-1)</code> and <code>MOVE(A, B, C, n-1)</code>, respectively',
      '<code>MOVE(A, C, B, n)</code> and <code>MOVE(A, B, C, n)</code>, respectively',
    ],
    ans: 0,
    exp: 'Recursively move the top `n - 1` items from `A` to auxiliary `C` using `B` (`MOVE(A, C, B, n-1)`), move the bottom item from `A` to `B`, then move the `n - 1` items from `C` to `B` using `A` (`MOVE(C, B, A, n-1)`).',
  },
  {
    id: 'cs18-q64',
    numberLabel: 'Q64',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Code Blank',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs18-recmax-group',
    sharedTitle: 'Nested List Maximum — RecMax (Q64–Q65)',
    sharedContext: RECMAX_SHARED_CONTEXT,
    sharedCode: RECMAX_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(T)</strong> for completing the function.',
    opts: [],
    ans: -1,
    exp: 'Answer: `RecMax(L[0])` — when `L` has length 1 and its only element `L[0]` is itself a list, recursively find the maximum of `L[0]`.',
  },
  {
    id: 'cs18-q65',
    numberLabel: 'Q65',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Code Blank',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs18-recmax-group',
    sharedTitle: 'Nested List Maximum — RecMax (Q64–Q65)',
    sharedContext: RECMAX_SHARED_CONTEXT,
    sharedCode: RECMAX_SHARED_CODE,
    text: 'Write the appropriate code to fill the blank <strong>(U)</strong> for completing the function.',
    opts: [],
    ans: -1,
    exp: 'Answer: `RecMax(L[0]), RecMax(L[1:])` — when `L` has more than 1 element and `L[0]` is a nested list, return the maximum of `RecMax(L[0])` and `RecMax(L[1:])`.',
  },
  {
    id: 'cs18-q66',
    numberLabel: 'Q66',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python program?',
    code: `def ProcessString(S):
    if(len(S) <= 1):
        return S
    else:
        return ProcessString(S[1:]) + S[0]
print(ProcessString("TIME STAR"))`,
    opts: [],
    ans: -1,
    exp: 'Answer: `RATS EMIT` — `ProcessString` recursively reverses the string `"TIME STAR"` into `"RATS EMIT"`.',
  },
  {
    id: 'cs18-q67',
    numberLabel: 'Q67',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Code Output MCQ',
    text: 'What will be the output of the following Python code?',
    code: `def ProcessList(L):
    if(len(L) <= 1):
        return L
    else:
        NL = ProcessList(L[1:])
        NL.append(L[0])
        return NL
print(ProcessList([1, 2, [31, [321], 33], 4, 5]))`,
    opts: [
      '[1, 2, [31, [321], 33], 4, 5]',
      '[5, 4, [31, [321], 33], 2, 1]',
      '[5, 4, [33, [321], 31], 2, 1]',
      'None of the above',
    ],
    ans: 1,
    exp: '`ProcessList` reverses only the top-level elements of `L` without recursing into nested sublists, producing `[5, 4, [31, [321], 33], 2, 1]`.',
  },
  {
    id: 'cs18-q68',
    numberLabel: 'Q68',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Code Output MCQ',
    text: 'What will be the order of numbers printed by the following Python code?',
    code: `def PrintNumbers(i, n):
    if(i == n):
        print n
    else:
        print i
        PrintNumbers(i+1, n)
        print i
print(PrintNumbers(0, 5))`,
    opts: [
      '0, 1, 2, 3, 4, 5',
      '5, 4, 3, 2, 1, 0',
      '0, 1, 2, 3, 4, 5, 4, 3, 2, 1, 0',
      '0, 1, 2, 3, 4, 5, 5, 4, 3, 2, 1, 0',
    ],
    ans: 2,
    exp: 'On the way down it prints `0, 1, 2, 3, 4`; at base case `i == 5` it prints `5` once; on the way back up it prints `4, 3, 2, 1, 0`.',
  },
  {
    id: 'cs18-q69',
    numberLabel: 'Q69',
    year: YEAR,
    unit: 'Python Lists',
    layoutTag: 'Code Output MCQ',
    text: 'What will be the output of the following Python code?',
    code: `L1 = [1, 2, 3]
L2 = L1
L3 = L1[:]
print (L1 is L2 and L1 == L3), (L1 is L3 and L1 == L3)`,
    opts: [
      'True True',
      'True False',
      'False False',
      'False True',
    ],
    ans: 1,
    exp: '`L2` is an alias for `L1` (`L1 is L2` is `True`), whereas `L3 = L1[:]` is a shallow copy (`L1 is L3` is `False`, `L1 == L3` is `True`). Hence `True False`.',
  },
  {
    id: 'cs18-q70',
    numberLabel: 'Q70',
    year: YEAR,
    unit: 'Python Tuples',
    layoutTag: 'Code Analysis MCQ',
    text: 'Consider the following Python code.<br/><br/>What will be <code>M</code> after executing the above two lines?',
    code: `M = 'A', 'B', 'C'
M[1] = 'b'`,
    opts: [
      "('A', 'B', 'C')",
      "('A', 'b', 'C')",
      "('b', 'B', 'C')",
      'None of the above',
    ],
    ans: 3,
    exp: '`M` is a tuple `(\'A\', \'B\', \'C\')`, which is immutable. `M[1] = \'b\'` raises a `TypeError`, so none of the tuple outputs occur.',
  },
  {
    id: 'cs18-q71',
    numberLabel: 'Q71',
    year: YEAR,
    unit: 'Python Sets',
    layoutTag: 'Statement MCQ',
    text: 'Which of the following statements is/are <strong>correct</strong> about the Python expression <code>"set(S)"</code>, where <code>S</code> is a given string?<br/>I. It will generate a set which contains all the unique characters in string S.<br/>II. The order of characters in the set will be same as the order the characters appear in the input string.<br/>III. This expression will generate an error as the <code>set</code> function accepts only a collection of items as the input parameter and S is a string.',
    opts: [
      'I only',
      'II only',
      'III only',
      'None of the above',
    ],
    ans: 0,
    exp: 'A string is an iterable of characters, so `set(S)` produces a set of its unique characters (I is true). Sets are unordered (II is false), and no error occurs (III is false).',
  },
  {
    id: 'cs18-q72',
    numberLabel: 'Q72',
    year: YEAR,
    unit: 'Data Structures (Stacks)',
    layoutTag: 'Pseudocode Blank MCQ',
    text: 'The following incomplete pseudocode is intended to evaluate a postfix expression given as a list in the input parameter and return the answer.<br/><br/>What will be appropriate to fill the blanks <strong>(X)</strong> and <strong>(Y)</strong>, respectively, in the given pseudocode?',
    code: `EVALUATE_POSTFIX (P):
    Initialize S to an empty stack
    FOR EACH ELEMENT e IN P:
        IF(e is a number):
            S.push(s)
        ELSE IF (e is an operation):
            Operand2 = S.pop()
            Operand1 = S.pop()
            #Perform operation e on operands
            Result = Operand1 e Operand2
            ...(X)...
        ENDIF
    ENDFOR
    RETURN ...(Y)...`,
    opts: [
      '<code>S.pop()</code> and <code>S.pop()</code>',
      '<code>S.push(e)</code> and <code>Result</code>',
      '<code>S.push(e)</code> and <code>S.pop()</code>',
      '<code>S.push(Result)</code> and <code>S.pop()</code>',
    ],
    ans: 3,
    exp: 'After computing `Result = Operand1 e Operand2`, push `Result` back onto the stack (`S.push(Result)`). After the loop finishes, return the final value on the stack (`S.pop()`).',
  },
  {
    id: 'cs18-q73',
    numberLabel: 'Q73',
    year: YEAR,
    unit: 'Python Sets',
    layoutTag: 'Code Output MCQ',
    text: 'What will be the output of the following Python code?',
    code: `S = set((1, 2, (31, 32), 31, 32))
print len(S)`,
    opts: ['4', '5', '6', 'None of the above'],
    ans: 1,
    exp: 'The tuple has 5 distinct hashable elements: `1`, `2`, `(31, 32)`, `31`, and `32`. Thus `len(S)` is `5`.',
  },
  {
    id: 'cs18-q74',
    numberLabel: 'Q74',
    year: YEAR,
    unit: 'Sorting Algorithms',
    layoutTag: 'Code Trace',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs18-bubblesort-group',
    sharedTitle: 'Bubble Sort — ProcessList2 (Q74–Q76)',
    sharedContext: PROCESSLIST2_SHARED_CONTEXT,
    sharedCode: PROCESSLIST2_SHARED_CODE,
    text: 'What will be the contents of the list <code>L</code> after execution of the above Python code?',
    opts: [],
    ans: -1,
    exp: 'Answer: `[7, 10, 12, 20, 34]` — `ProcessList2` performs an in-place ascending bubble sort on `L`.',
  },
  {
    id: 'cs18-q75',
    numberLabel: 'Q75',
    year: YEAR,
    unit: 'Sorting Algorithms',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs18-bubblesort-group',
    sharedTitle: 'Bubble Sort — ProcessList2 (Q74–Q76)',
    sharedContext: PROCESSLIST2_SHARED_CONTEXT,
    sharedCode: PROCESSLIST2_SHARED_CODE,
    text: 'What will be the output of the above Python code?',
    opts: [],
    ans: -1,
    exp: 'Answer: `3` — Pass 1 yields `[7, 12, 10, 20, 34]` (swaps occurred); Pass 2 yields `[7, 10, 12, 20, 34]` (swap occurred); Pass 3 makes no swaps and exits with `count = 3`.',
  },
  {
    id: 'cs18-q76',
    numberLabel: 'Q76',
    year: YEAR,
    unit: 'Sorting Algorithms',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    sharedGroupId: 'cs18-bubblesort-group',
    sharedTitle: 'Bubble Sort — ProcessList2 (Q74–Q76)',
    sharedContext: PROCESSLIST2_SHARED_CONTEXT,
    sharedCode: PROCESSLIST2_SHARED_CODE,
    text: 'What will be the output of the above code if the list <code>L</code> is <code>[2, 3, 4, 5, 6, 7, 8, 9, 1]</code>?',
    opts: [],
    ans: -1,
    exp: 'Answer: `9` — the element `1` moves left by one position per pass, requiring 8 passes to reach index 0, plus 1 final pass with no swaps to terminate, so `count = 9`.',
  },
  {
    id: 'cs18-q77',
    numberLabel: 'Q77',
    year: YEAR,
    unit: 'Data Structures (Stacks)',
    layoutTag: 'Code Analysis MCQ',
    text: 'Consider the following Python function.<br/><br/>Which of the following input parameter will result in a return value of <code>"True"</code> in the above?',
    code: `def PerformTask(S):
    L = [];
    for i in range(0, len(S)):
        if(S[i] == "("):
            L.append(S[i])
        elif((S[i] == ")") and (len(L)>0)):
            L.pop()
        else:
            return False
    return True`,
    opts: [
      '<code>(()))</code>',
      '<code>(())()</code>',
      '<code>(()))()</code>',
      'None of the above',
    ],
    ans: 1,
    exp: '`(())()` never encounters a `)` when `L` is empty, so it finishes the loop and returns `True`. Both `(()))` and `(()))()` have an unmatched `)` that hits `else: return False`.',
  },
  {
    id: 'cs18-q78',
    numberLabel: 'Q78',
    year: YEAR,
    unit: 'Python Lists',
    layoutTag: 'Statement MCQ',
    text: 'If <code>L = [1, 2, 3, 4, 6, 7]</code>, which Python statement(s) will generate the output <code>[1, 3, 6]</code>?<br/>I. <code>print (L[::2])</code><br/>II. <code>print (L[-6::2])</code><br/>III. <code>print (L[[0, 1, 2]*2])</code>',
    opts: [
      'I only',
      'I and II only',
      'I and III only',
      'All three',
    ],
    ans: 1,
    exp: '`L[::2]` and `L[-6::2]` both slice from index `0` with step `2`, yielding `[1, 3, 6]`. Statement III passes a list as an index, which raises a `TypeError`.',
  },
  {
    id: 'cs18-q79',
    numberLabel: 'Q79',
    year: YEAR,
    unit: 'Recursion & Searching',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `def DoSomething(L, x, count):
    count = count + 1
    if(len(L)<2):
        return count
    i = len(L)/2
    if(L[i] == x):
        return count
    elif(L[i] < x):
        return DoSomething(L[i+1:], x, count)
    else:
        return DoSomething(L[:i-1], x, count)
print(DoSomething(range(1,15), 0, 0))`,
    opts: [],
    ans: -1,
    exp: 'Answer: `4` — `range(1, 15)` has length 14 (`[1..14]`). Call 1 (`count=1`, `i=7`, `L[7]=8 > 0`) recurses on `L[:6]` (len 6); Call 2 (`count=2`, `i=3`, `L[3]=4 > 0`) recurses on `L[:2]` (len 2); Call 3 (`count=3`, `i=1`, `L[1]=2 > 0`) recurses on `L[:0]` (`[]`, len 0); Call 4 increments `count=4`, sees `len(L) < 2`, and returns `4`.',
  },
  {
    id: 'cs18-q80',
    numberLabel: 'Q80',
    year: YEAR,
    unit: 'Recursion',
    layoutTag: 'Code Output',
    kind: 'structured',
    marks: '1 mark',
    text: 'What will be the output of the following Python code?',
    code: `def ProcessListElements(L, count):
    if(len(L)>0):
        if(L[0]>5):
            count = count + 1
        return ProcessListElements(L[1:], count)
    return count
print(ProcessListElements([1, 6, 12, 8, 4, 2, 22, 44], 0))`,
    opts: [],
    ans: -1,
    exp: 'Answer: `5` — the function recursively counts elements strictly greater than `5`: `6, 12, 8, 22, 44`, giving `5`.',
  },
];
