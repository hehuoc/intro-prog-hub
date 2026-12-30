const DEFAULT_DOCS = [
  {
    id: "d1",
    chapter: "Ch 1",
    title: "C/C++ Basics & Compilation",
    desc: "Structure of a C/C++ program, main(), #include, printf/scanf vs cin/cout, compiler workflow on macOS VS Code.",
    link: ""
  },
  {
    id: "d2",
    chapter: "Ch 2",
    title: "Data Types, ASCII & Bitwise Operators",
    desc: "Size of int/short/char, 8-bit two's complement, bit shifting (<<, >>), bitwise OR/AND/NOT, type promotion.",
    link: ""
  },
  {
    id: "d3",
    chapter: "Ch 3",
    title: "Conditional Statements (if/else & switch)",
    desc: "switch-case fall-through behavior, ternary operator (?:), operator precedence traps.",
    link: ""
  },
  {
    id: "d4",
    chapter: "Ch 4",
    title: "Loops (for, while, do-while)",
    desc: "Loop invariants, break/continue, nested loops, prime number checking algorithms.",
    link: ""
  },
  {
    id: "d5",
    chapter: "Ch 5",
    title: "Functions, Scope & Recursion",
    desc: "Pass-by-value vs pass-by-reference (&), #define macro side effects, recursive call-stack unwinding.",
    link: ""
  },
  {
    id: "d6",
    chapter: "Ch 6",
    title: "1D Arrays & 2D Matrices",
    desc: "Memory equivalence (arr, &arr[0], &arr), sorting/searching, matrix traversal.",
    link: ""
  },
  {
    id: "d7",
    chapter: "Ch 7",
    title: "C-Style Strings (char[])",
    desc: "Null terminator '\0', strlen, strcpy, strcmp, manual character manipulation.",
    link: ""
  },
  {
    id: "d8",
    chapter: "Ch 8",
    title: "Pointers & Structs",
    desc: "Pointer arithmetic, dynamic memory basics, defining and using struct arrays.",
    link: ""
  }
];

const DEFAULT_EXAMS = [
  {
    id: "e1",
    chapter: "Ch 4",
    title: "Sample Essay: Prime Number Check (C++)",
    desc: "Kiểm tra số nguyên tố tối ưu với vòng lặp đến sqrt(n).",
    status: "done",
    code: `bool isPrime(int n) {
  if (n < 2) return false;
  for (int i = 2; i * i <= n; i++) {
    if (n % i == 0) return false;
  }
  return true;
}`
  },
  {
    id: "e2",
    chapter: "Ch 5",
    title: "Sample Exam Trap: Recursive Binary Conversion",
    desc: "In dạng nhị phân của số nguyên dương bằng đệ quy (call stack unwinding).",
    status: "reviewing",
    code: `void printBinary(int n, int base) {
  if (n == 0) return;
  printBinary(n / base, base);
  cout << n % base;
}
// printBinary(10, 2) -> prints 1010`
  },
  {
    id: "e3",
    chapter: "Ch 5",
    title: "Sample Exam Trap: #define Macro Side Effect",
    desc: "Macro chỉ thay thế văn bản trực tiếp, dễ gây tăng biến 2 lần.",
    status: "todo",
    code: `#define MAX(a, b) ((a) > (b) ? (a) : (b))
// Be careful with MAX(++i, j++)!`
  }
];

const QUIZ_QUESTIONS = [
  {
    chapter: "Ch 2",
    question: "Which operator is used to shift bits to the left in C/C++?",
    options: ["A. >>", "B. <<", "C. ^", "D. ~"],
    answer: 1,
    explanation: "`<<` is the bitwise left shift operator (multiplying by 2^n for unsigned integers)."
  },
  {
    chapter: "Ch 3",
    question: "What happens in a C++ `switch` statement if a `case` block omits the `break` keyword?",
    options: [
      "A. Compile error",
      "B. Runtime exception",
      "C. Execution falls through to the next case",
      "D. The program exits immediately"
    ],
    answer: 2,
    explanation: "Without `break`, execution continues (falls through) into subsequent case labels."
  },
  {
    chapter: "Ch 5",
    question: "What is the output of calling `F(10, 2)` when `F(n, b)` recursively prints `n % b` after `F(n / b, b)`?",
    options: ["A. 0101", "B. 1010", "C. 10", "D. 2"],
    answer: 1,
    explanation: "Because printing occurs during stack unwinding, remainders are printed from MSB to LSB: 1010."
  },
  {
    chapter: "Ch 6",
    question: "For an array `int arr[5];`, which expressions share the same starting memory address?",
    options: [
      "A. Only arr and &arr[0]",
      "B. arr, &arr[0], and &arr",
      "C. arr and arr[0]",
      "D. None of the above"
    ],
    answer: 1,
    explanation: "`arr`, `&arr[0]`, and `&arr` evaluate to the same numerical address (though with different pointer types)."
  }
];
