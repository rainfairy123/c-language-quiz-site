window.C_LANGUAGE_QUIZ_META = {
  title: "C 语言题库",
  version: 2,
  sourceCount: 11
};

window.C_LANGUAGE_QUIZ_BANK = window.C_LANGUAGE_QUIZ_BANK || [];
window.C_LANGUAGE_QUIZ_BANK.push(...
[
  {
    "id": "basics-001",
    "category": "程序基础与预处理",
    "source": "综合卷",
    "type": "single",
    "difficulty": 1,
    "prompt": "一个 C 程序通常从哪个函数开始执行，并在该函数结束时结束？",
    "options": [
      "main 函数",
      "第一个自定义函数",
      "最后一个函数",
      "stdio.h 中的函数"
    ],
    "answer": 0,
    "explanation": "C 程序的执行入口是 main 函数；普通函数只有在被调用时才会执行。"
  },
  {
    "id": "basics-002",
    "category": "程序基础与预处理",
    "source": "2020-21 C",
    "type": "single",
    "difficulty": 1,
    "prompt": "构成 C 语言程序的基本单位是（ ）。",
    "options": [
      "函数",
      "顺序结构",
      "选择结构",
      "循环结构"
    ],
    "answer": 0,
    "explanation": "C 程序由函数组成，函数是程序的基本组成单位。"
  },
  {
    "id": "basics-003",
    "category": "程序基础与预处理",
    "source": "2020-21 C",
    "type": "single",
    "difficulty": 1,
    "prompt": "下列关于 C 语言的说法中，错误的是（ ）。",
    "options": [
      "程序经过编辑、编译、连接后才能运行",
      "被调用的函数必须在 main 函数中定义",
      "C 程序有三种基本结构：顺序、选择、循环",
      "一个 C 程序有且只有一个 main 函数"
    ],
    "answer": 1,
    "explanation": "函数可以定义在 main 前后，也可以定义在其他源文件中，并不要求定义在 main 函数内部。"
  },
  {
    "id": "basics-004",
    "category": "程序基础与预处理",
    "source": "2019-20 C",
    "type": "single",
    "difficulty": 1,
    "prompt": "关于 C 语言预处理命令，下列说法正确的是（ ）。",
    "options": [
      "预处理命令都以 # 开头",
      "预处理命令行必须位于程序最前面",
      "程序必须包含 #include <stdio.h>",
      "预处理不能实现宏定义"
    ],
    "answer": 0,
    "explanation": "预处理命令以 # 开头，不必都放在文件第一行；是否包含某个头文件取决于程序是否使用对应声明。"
  },
  {
    "id": "basics-005",
    "category": "程序基础与预处理",
    "source": "2019-20 C",
    "type": "single",
    "difficulty": 1,
    "prompt": "结构化程序设计的基本原则不包括（ ）。",
    "options": [
      "多态性",
      "自顶向下",
      "模块化",
      "逐步求精"
    ],
    "answer": 0,
    "explanation": "多态性属于面向对象程序设计特征；自顶向下、模块化和逐步求精属于结构化设计思想。"
  },
  {
    "id": "basics-007",
    "category": "程序基础与预处理",
    "source": "综合卷",
    "type": "single",
    "difficulty": 1,
    "prompt": "以下内容中，不能作为 C 语言用户标识符的是（ ）。",
    "options": [
      "j2_KEY",
      "Double",
      "4d",
      "_8_"
    ],
    "answer": 2,
    "explanation": "标识符只能由字母、数字、下划线组成，且不能以数字开头；4d 以数字开头。"
  },
  {
    "id": "basics-011",
    "category": "程序基础与预处理",
    "source": "综合卷",
    "type": "single",
    "difficulty": 1,
    "prompt": "在 C 语言中，定义符号常量通常使用的预处理命令是（ ）。",
    "options": [
      "#include",
      "#define",
      "#ifdef",
      "#pragma"
    ],
    "answer": 1,
    "explanation": "#define 用于定义宏，常用来定义不带参数的符号常量。"
  },
  {
    "id": "basics-013",
    "category": "程序基础与预处理",
    "source": "综合卷",
    "type": "single",
    "difficulty": 1,
    "prompt": "C 语言源程序文件的常见扩展名是（ ）。",
    "options": [
      ".c",
      ".obj",
      ".exe",
      ".txt"
    ],
    "answer": 0,
    "explanation": "C 源程序通常保存为 .c 文件；.obj 是目标文件，.exe 是可执行文件。"
  },
  {
    "id": "basics-015",
    "category": "程序基础与预处理",
    "source": "综合卷",
    "type": "fill",
    "difficulty": 1,
    "prompt": "C 语言中的单行注释通常以 ______ 开头。",
    "accept": [
      "//",
      "双斜杠"
    ],
    "explanation": "单行注释使用 //；多行注释使用 /* ... */。"
  },
  {
    "id": "basics-016",
    "category": "程序基础与预处理",
    "source": "2019-20 软开",
    "type": "single",
    "difficulty": 1,
    "prompt": "判断：一个 C 源程序中至少应包括一个 main 函数。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 0,
    "explanation": "完整、可执行的 C 程序必须有一个 main 函数作为执行入口。"
  },
  {
    "id": "basics-017",
    "category": "程序基础与预处理",
    "source": "2019-20 软开",
    "type": "single",
    "difficulty": 1,
    "prompt": "判断：在 C 语言中，逗号运算符的优先级最低。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 0,
    "explanation": "在常用 C 运算符中，逗号运算符的优先级最低。"
  },
  {
    "id": "basics-018",
    "category": "程序基础与预处理",
    "source": "2019-20 软开",
    "type": "single",
    "difficulty": 1,
    "prompt": "判断：在 C 程序中，每行只能写一条语句。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 1,
    "explanation": "C 语言不要求每行只能写一条语句，可以通过分号分隔多条语句。"
  },
  {
    "id": "basics-019",
    "category": "程序基础与预处理",
    "source": "2019-20 软开",
    "type": "single",
    "difficulty": 1,
    "prompt": "判断：模块结构是结构化程序设计的三种基本结构之一。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 1,
    "explanation": "三种基本控制结构是顺序、选择、循环；模块化属于程序设计方法。"
  },
  {
    "id": "basics-020",
    "category": "程序基础与预处理",
    "source": "2019-20 软开",
    "type": "single",
    "difficulty": 1,
    "prompt": "判断：C 语言程序中的 float 和 double 类型统称为实型。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 0,
    "explanation": "float 为单精度实型，double 为双精度实型，二者都属于实型数据。"
  },
  {
    "id": "data-001",
    "category": "数据类型与表达式",
    "source": "综合卷",
    "type": "single",
    "difficulty": 1,
    "prompt": "C 语言最基本的数据类型包括（ ）。",
    "options": [
      "整型、实型、逻辑型",
      "整型、实型、字符型",
      "整型、字符型、逻辑型",
      "整型、实型、逻辑型、字符型"
    ],
    "answer": 1,
    "explanation": "C 语言传统基本数据类型包括整数类型、实型（浮点型）和字符类型，不单独定义 boolean 基本类型。"
  },
  {
    "id": "data-002",
    "category": "数据类型与表达式",
    "source": "2019-20 C",
    "type": "single",
    "difficulty": 1,
    "prompt": "在常见的 VC 6.0 32 位环境中执行 `int A=10; double B=6; printf(\"%d,%d\",sizeof(A),sizeof(B));`，输出是（ ）。",
    "options": [
      "10,6",
      "4,4",
      "2,4",
      "4,8"
    ],
    "answer": 3,
    "explanation": "该环境中 int 占 4 字节，double 占 8 字节；sizeof 得到的是类型或对象的字节数。"
  },
  {
    "id": "data-010",
    "category": "数据类型与表达式",
    "source": "2020-21 C",
    "type": "fill",
    "difficulty": 1,
    "prompt": "设 `int a=1,b=2;`，执行 `int c=a++||b++;` 后，b 的值是 ______。",
    "accept": [
      "2"
    ],
    "explanation": "a++ 先取 a 的旧值 1，结果为真；逻辑或发生短路，b++ 不执行，所以 b 仍为 2。"
  },
  {
    "id": "data-012",
    "category": "数据类型与表达式",
    "source": "2020-21 C",
    "type": "fill",
    "difficulty": 1,
    "prompt": "a 是整型变量，执行表达式 `a=25/3%3` 后，a 的值是 ______。",
    "accept": [
      "2"
    ],
    "explanation": "25/3 做整数除法得到 8，8%3 得到 2。"
  },
  {
    "id": "data-017",
    "category": "数据类型与表达式",
    "source": "2019-20 C",
    "type": "fill",
    "difficulty": 1,
    "prompt": "C 语言表达式 `5>2>7>6` 的值是 ______。",
    "accept": [
      "0"
    ],
    "explanation": "从左向右算：5>2 得 1；1>7 得 0；0>6 得 0。"
  },
  {
    "id": "data-020",
    "category": "数据类型与表达式",
    "source": "2020-21 C",
    "type": "single",
    "difficulty": 1,
    "prompt": "设整型变量 `a=2`，下列赋值后浮点型变量 b 的值不为 0.5 的是（ ）。",
    "options": [
      "b=1.0/a",
      "b=(float)(1/a)",
      "b=1/(float)a",
      "b=1/(a*1.0)"
    ],
    "answer": 1,
    "explanation": "1/a 在强制转换前先按整数除法计算，1/2=0，转换为 float 后仍为 0.0。"
  },
  {
    "id": "data-022",
    "category": "数据类型与表达式",
    "source": "2019-20 软开",
    "type": "single",
    "difficulty": 2,
    "prompt": "设 `b=m=n=2,a=1,c=3,d=4`，表达式 `(m=a>b)&&(n=c>d)` 执行后，n 的值是（ ）。",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": 1,
    "explanation": "a>b 为假，m 被赋值为 0，左操作数为假；逻辑与发生短路，右侧 `(n=c>d)` 不执行，所以 n 仍为 2。"
  },
  {
    "id": "coding-005",
    "category": "综合编程",
    "source": "2019-20 C",
    "type": "coding",
    "difficulty": 1,
    "prompt": "输入 10 个整数，统计其中正数、负数和零的个数并输出。",
    "helper": "三个计数器应在循环前清零。",
    "explanation": "使用 if / else if / else 将输入分成正数、负数、零三类。",
    "reference": "#include <stdio.h>\n\nint main(void) {\n    int i, x, positive = 0, negative = 0, zero = 0;\n    for (i = 0; i < 10; i++) {\n        scanf(\"%d\", &x);\n        if (x > 0) positive++;\n        else if (x < 0) negative++;\n        else zero++;\n    }\n    printf(\"positive=%d, negative=%d, zero=%d\\n\", positive, negative, zero);\n    return 0;\n}"
  },
  {
    "id": "coding-006",
    "category": "综合编程",
    "source": "2019-20 C",
    "type": "coding",
    "difficulty": 2,
    "prompt": "编写函数判断一个整数是否为素数，主函数输入一个数并输出判断结果。",
    "helper": "小于 2 的整数不是素数；试除到平方根即可。",
    "explanation": "若 2 到 sqrt(n) 之间存在能整除 n 的数，则 n 不是素数。",
    "reference": "#include <stdio.h>\n#include <math.h>\n\nint isPrime(int n) {\n    int i;\n    if (n < 2) return 0;\n    for (i = 2; i <= (int)sqrt((double)n); i++)\n        if (n % i == 0) return 0;\n    return 1;\n}\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    printf(\"%s\\n\", isPrime(n) ? \"Yes\" : \"No\");\n    return 0;\n}"
  },
  {
    "id": "coding-007",
    "category": "综合编程",
    "source": "2019-20 C",
    "type": "coding",
    "difficulty": 3,
    "prompt": "有一分数序列 2/1、3/2、5/3、8/5、13/8……，求前 20 项之和。",
    "helper": "分子和分母的下一项都来自前两项之和。",
    "explanation": "维护 a 和 b 表示当前分子、分母，下一项分子为 a+b，分母变为原来的 a。",
    "reference": "#include <stdio.h>\n\nint main(void) {\n    int i;\n    double a = 2.0, b = 1.0, next, sum = 0.0;\n    for (i = 0; i < 20; i++) {\n        sum += a / b;\n        next = a + b;\n        b = a;\n        a = next;\n    }\n    printf(\"%.6f\\n\", sum);\n    return 0;\n}"
  },
  {
    "id": "coding-008",
    "category": "综合编程",
    "source": "2019-20 C",
    "type": "coding",
    "difficulty": 2,
    "prompt": "从键盘输入 n 个数存入数组，将最小值与第一个数交换，再输出数组。",
    "helper": "先找出最小值的下标，再交换 a[0] 与 a[minIndex]。",
    "explanation": "不能只保存最小值，必须保存其下标才能定位需要交换的元素。",
    "reference": "#include <stdio.h>\n\nint main(void) {\n    int n, i, minIndex = 0, temp;\n    int a[100];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    for (i = 1; i < n; i++)\n        if (a[i] < a[minIndex]) minIndex = i;\n    temp = a[0];\n    a[0] = a[minIndex];\n    a[minIndex] = temp;\n    for (i = 0; i < n; i++) printf(\"%d \", a[i]);\n    return 0;\n}"
  },
  {
    "id": "coding-009",
    "category": "综合编程",
    "source": "2020-21 C",
    "type": "coding",
    "difficulty": 2,
    "prompt": "输入正整数 n 和 n 个整数，用选择排序将它们从小到大排序后输出。",
    "helper": "每轮从未排序区间选择最小元素，放到当前起点。",
    "explanation": "外层 i 固定位置，内层 j 查找 i 到末尾的最小元素下标，再交换。",
    "reference": "#include <stdio.h>\n\nint main(void) {\n    int n, i, j, k, temp;\n    int a[100];\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    for (i = 0; i < n - 1; i++) {\n        k = i;\n        for (j = i + 1; j < n; j++)\n            if (a[j] < a[k]) k = j;\n        if (k != i) {\n            temp = a[i]; a[i] = a[k]; a[k] = temp;\n        }\n    }\n    for (i = 0; i < n; i++) printf(\"%d \", a[i]);\n    return 0;\n}"
  },
  {
    "id": "coding-010",
    "category": "综合编程",
    "source": "2020-21 C",
    "type": "coding",
    "difficulty": 3,
    "prompt": "输入 4 行 4 列矩阵，编写 `void convert(int *pt)` 实现转置并输出。",
    "helper": "可以用一维方式访问 `pt[i * 4 + j]`，只交换对角线两侧元素。",
    "explanation": "转置后位置 (i,j) 与 (j,i) 交换；只遍历 j>i 可避免交换两次。",
    "reference": "#include <stdio.h>\n#define N 4\n\nvoid convert(int *pt) {\n    int i, j, t;\n    for (i = 0; i < N; i++)\n        for (j = i + 1; j < N; j++) {\n            t = pt[i * N + j];\n            pt[i * N + j] = pt[j * N + i];\n            pt[j * N + i] = t;\n        }\n}\n\nint main(void) {\n    int a[N][N], i, j;\n    for (i = 0; i < N; i++)\n        for (j = 0; j < N; j++) scanf(\"%d\", &a[i][j]);\n    convert(&a[0][0]);\n    for (i = 0; i < N; i++) {\n        for (j = 0; j < N; j++) printf(\"%d \", a[i][j]);\n        printf(\"\\n\");\n    }\n    return 0;\n}"
  },
  {
    "id": "coding-011",
    "category": "综合编程",
    "source": "2020-21 C",
    "type": "coding",
    "difficulty": 1,
    "prompt": "读入 20 个整数，统计非负数的个数，并计算所有非负数之和。",
    "helper": "非负数条件是 `x >= 0`。",
    "explanation": "循环读入并用同一个条件同时更新 count 与 sum。",
    "reference": "#include <stdio.h>\n\nint main(void) {\n    int i, x, count = 0, sum = 0;\n    for (i = 0; i < 20; i++) {\n        scanf(\"%d\", &x);\n        if (x >= 0) {\n            count++;\n            sum += x;\n        }\n    }\n    printf(\"count=%d, sum=%d\\n\", count, sum);\n    return 0;\n}"
  },
  {
    "id": "coding-013",
    "category": "综合编程",
    "source": "2019-20 软开",
    "type": "coding",
    "difficulty": 2,
    "prompt": "判断输入的字符串是否为回文，例如 level 是回文。",
    "helper": "用左右两个指针相向移动，发现不同字符即可判定不是回文。",
    "explanation": "左指针从开头、右指针从末尾向中间比较，直到二者相遇或交叉。",
    "reference": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char s[200];\n    int left = 0, right;\n    gets(s);\n    right = (int)strlen(s) - 1;\n    while (left < right) {\n        if (s[left] != s[right]) {\n            printf(\"No\\n\");\n            return 0;\n        }\n        left++;\n        right--;\n    }\n    printf(\"Yes\\n\");\n    return 0;\n}"
  },
  {
    "id": "coding-014",
    "category": "综合编程",
    "source": "2019-20 软开",
    "type": "coding",
    "difficulty": 3,
    "prompt": "输入一个整数字符串，删除其中所有既不是字母也不是数字的字符，再输出结果。",
    "helper": "可以使用 `<ctype.h>` 的 isalnum，也可以自行判断字符范围。",
    "explanation": "遍历字符串，仅保留字母和数字，再用另一个下标写回数组。",
    "reference": "#include <stdio.h>\n#include <ctype.h>\n\nint main(void) {\n    char s[200], result[200];\n    int i, j = 0;\n    gets(s);\n    for (i = 0; s[i] != '\\0'; i++)\n        if (isalnum((unsigned char)s[i]))\n            result[j++] = s[i];\n    result[j] = '\\0';\n    puts(result);\n    return 0;\n}"
  },
  {
    "id": "read-010",
    "category": "程序阅读",
    "source": "2019-20 C",
    "type": "fill",
    "difficulty": 2,
    "prompt": "写出程序输出结果。",
    "code": "#include <stdio.h>\nint main(void) {\n    int x = 1, y = 0, a = 0, b = 0;\n    switch (x) {\n    case 1:\n        switch (y) {\n        case 0: a++; break;\n        case 1: b++; break;\n        }\n    case 2: a++; b++; break;\n    case 3: a++; b++;\n    }\n    printf(\"a=%d,b=%d\\n\", a, b);\n    return 0;\n}",
    "accept": [
      "a=2,b=1",
      "2,1"
    ],
    "explanation": "内层 case 0 使 a=1，内层 break 只结束内层 switch；外层 case 1 没有 break，继续执行 case 2，使 a=2、b=1。"
  },
  {
    "id": "read-016",
    "category": "程序阅读",
    "source": "2020-21 C",
    "type": "fill",
    "difficulty": 2,
    "prompt": "写出 3×3 矩阵的输出内容（三行）。",
    "code": "#include <stdio.h>\nint main(void) {\n    int n[3][3], i, j;\n    for (i = 0; i < 3; i++) {\n        for (j = 0; j < 3; j++) {\n            n[i][j] = i + j;\n            printf(\"%d  \", n[i][j]);\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}",
    "accept": [
      "0 1 2\n1 2 3\n2 3 4",
      "0  1  2\n1  2  3\n2  3  4",
      "012123234"
    ],
    "explanation": "每个元素等于行下标加列下标，因此三行分别是 0 1 2、1 2 3、2 3 4。"
  },
  {
    "id": "read-017",
    "category": "程序阅读",
    "source": "2020-21 C",
    "type": "fill",
    "difficulty": 2,
    "prompt": "写出程序依次输出的 8 个数字。",
    "code": "#include <stdio.h>\n#define N 4\nint main(void) {\n    int i;\n    int x1 = 1, x2 = 2;\n    for (i = 1; i <= N; i++) {\n        printf(\"%4d%4d\", x1, x2);\n        if (i % 2 == 0) printf(\"\\n\");\n        x1 = x1 + x2;\n        x2 = x2 + x1;\n    }\n    return 0;\n}",
    "accept": [
      "1 2 3 5 8 13 21 34",
      "12358132134"
    ],
    "explanation": "每次同时更新 x1、x2，形成 1、2、3、5、8、13、21、34 的递推序列。"
  },
  {
    "id": "read-018",
    "category": "程序阅读",
    "source": "2019-20 C",
    "type": "fill",
    "difficulty": 3,
    "prompt": "写出程序输出结果。",
    "code": "int fun(int x, int y) {\n    static int m = 0, i = 2;\n    i += m + 1;\n    m = i + x + y;\n    return m;\n}\nint main(void) {\n    int j = 1, m = 1, k;\n    k = fun(j, m); printf(\"%d,\", k);\n    k = fun(j, m); printf(\"%d\\n\", k);\n    return 0;\n}",
    "accept": [
      "5,11",
      "5, 11",
      "5 11"
    ],
    "explanation": "第一次 i=3、m=5；第二次静态 i=3、m=5 保留，i+=6 得 9，m=9+1+1=11。"
  },
  {
    "id": "read-019",
    "category": "程序阅读",
    "source": "2019-20 C",
    "type": "fill",
    "difficulty": 3,
    "prompt": "写出数组 y 的四个输出值。",
    "code": "#include <stdio.h>\n#define N 4\nvoid fun(int a[][N], int b[]) {\n    int i;\n    for (i = 0; i < N; i++)\n        b[i] = a[i][i] - a[i][N - 1 - i];\n}\nint main(void) {\n    int x[N][N]={{1,2,3,4},{5,6,7,8},{9,10,11,12},{13,14,15,16}}, y[N], i;\n    fun(x, y);\n    for (i = 0; i < N; i++) printf(\"%d,\", y[i]);\n    return 0;\n}",
    "accept": [
      "-3,-1,3,3",
      "-3, -1, 3, 3",
      "-3-133"
    ],
    "explanation": "b[i] 保存第 i 行主对角线元素减副对角线元素：1-4=-3、6-7=-1、11-8=3、16-13=3。"
  },
  {
    "id": "read-020",
    "category": "程序阅读",
    "source": "2019-20 C",
    "type": "fill",
    "difficulty": 1,
    "prompt": "程序的输出结果是 ______。",
    "code": "int main(void) {\n    int i, s = 0, t[] = {1,2,3,4,5,6,7,8,9};\n    for (i = 0; i < 9; i += 2)\n        s += *(t + i);\n    printf(\"%d\\n\", s);\n    return 0;\n}",
    "accept": [
      "25"
    ],
    "explanation": "i 依次为 0、2、4、6、8，累加 t[0]+t[2]+t[4]+t[6]+t[8]=1+3+5+7+9=25。"
  },
  {
    "id": "function-002",
    "category": "函数与作用域",
    "source": "2020-21 C",
    "type": "single",
    "difficulty": 1,
    "prompt": "C 语言中，函数返回值的类型主要由（ ）决定。",
    "options": [
      "函数定义时指定的返回类型",
      "return 后表达式的类型",
      "实参类型",
      "形参类型"
    ],
    "answer": 0,
    "explanation": "函数调用产生的最终值类型以函数定义时声明的返回类型为准，return 表达式会按该类型转换。"
  },
  {
    "id": "function-003",
    "category": "函数与作用域",
    "source": "综合卷",
    "type": "single",
    "difficulty": 1,
    "prompt": "若要从被调用函数返回一个函数值，被调用函数中必须包含（ ）语句。",
    "options": [
      "break",
      "continue",
      "return",
      "goto"
    ],
    "answer": 2,
    "explanation": "return 语句用于结束当前函数并把结果返回给调用者。"
  },
  {
    "id": "function-004",
    "category": "函数与作用域",
    "source": "2019-20 C",
    "type": "single",
    "difficulty": 1,
    "prompt": "改变普通值传递函数中形参的值，不会改变对应实参的值。这是因为（ ）。",
    "options": [
      "形参和实参通常占用不同的存储空间",
      "实参一定是常量",
      "形参不能修改",
      "函数不能传值"
    ],
    "answer": 0,
    "explanation": "值传递时，实参的值复制给形参；函数只修改自己的形参副本。若需要修改调用者变量，可传指针。"
  },
  {
    "id": "function-005",
    "category": "函数与作用域",
    "source": "2019-20 C",
    "type": "single",
    "difficulty": 1,
    "prompt": "在一个 C 源程序文件中定义的全局变量，其作用域是（ ）。",
    "options": [
      "由定义位置和 extern 声明共同决定",
      "必然是程序的全部范围",
      "仅所在函数",
      "仅 main 函数"
    ],
    "answer": 0,
    "explanation": "全局变量默认从定义处到文件末尾可见，其他位置或文件可通过 extern 声明扩展访问；是否可在其他编译单元使用受声明限制。"
  },
  {
    "id": "function-006",
    "category": "函数与作用域",
    "source": "2020-21 C",
    "type": "single",
    "difficulty": 1,
    "prompt": "在 C 语言中，表示静态存储类别的关键字是（ ）。",
    "options": [
      "auto",
      "register",
      "static",
      "extern"
    ],
    "answer": 2,
    "explanation": "static 用于声明静态存储期对象，也可用于限制文件作用域标识符的链接属性。"
  },
  {
    "id": "function-007",
    "category": "函数与作用域",
    "source": "2019-20 软开",
    "type": "single",
    "difficulty": 1,
    "prompt": "函数中未指定存储类别的局部变量，隐含的存储类别是（ ）。",
    "options": [
      "static",
      "auto",
      "extern",
      "register"
    ],
    "answer": 1,
    "explanation": "普通局部变量默认具有自动存储期，相当于 auto；进入作用域时建立，离开时释放。"
  },
  {
    "id": "function-008",
    "category": "函数与作用域",
    "source": "2019-20 软开",
    "type": "single",
    "difficulty": 1,
    "prompt": "判断：一个静态局部变量的作用域和生命周期都是一样的。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 1,
    "explanation": "静态局部变量的作用域仍在所在函数内，但生命周期贯穿整个程序运行期间，两者不同。"
  },
  {
    "id": "function-009",
    "category": "函数与作用域",
    "source": "2019-20 软开",
    "type": "single",
    "difficulty": 1,
    "prompt": "判断：在函数调用时，主调函数的实参和被调函数对应的形参，类型可以不一致。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 0,
    "explanation": "类型不一致时，C 可按规则进行转换，但可能造成精度损失或未定义行为；原型检查有助于发现不匹配。"
  },
  {
    "id": "function-010",
    "category": "函数与作用域",
    "source": "2019-20 软开",
    "type": "single",
    "difficulty": 1,
    "prompt": "判断：如果函数的类型与返回值表达式类型不一致，以函数的声明类型为准进行转换。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 0,
    "explanation": "return 表达式会转换为函数声明的返回类型，因此最终函数值类型由函数类型决定。"
  },
  {
    "id": "function-013",
    "category": "函数与作用域",
    "source": "2019-20 C",
    "type": "single",
    "difficulty": 1,
    "prompt": "函数的（ ）调用是一个函数直接或间接地调用它自身。",
    "options": [
      "嵌套",
      "递归",
      "链式",
      "并行"
    ],
    "answer": 1,
    "explanation": "函数直接或间接调用自身称为递归调用。"
  },
  {
    "id": "function-018",
    "category": "指针",
    "source": "2020-21 C",
    "type": "single",
    "difficulty": 1,
    "prompt": "若有 `int n=2,*p=&n,*q=p;`，下列非法赋值语句是（ ）。",
    "options": [
      "p=q",
      "*p=*q",
      "n=*q",
      "p=n"
    ],
    "answer": 3,
    "explanation": "p 是指针，n 是整数，不能把整数值直接赋给指针变量 p。"
  },
  {
    "id": "function-022",
    "category": "指针",
    "source": "2020-21 C",
    "type": "fill",
    "difficulty": 1,
    "prompt": "有 `int b=5,*p=&b;`，若 b 的地址为 4000，则 `printf(\"%d,%d\",p,*p);` 输出 ______。",
    "accept": [
      "4000,5",
      "4000，5"
    ],
    "explanation": "p 保存 b 的地址 4000；*p 解引用得到 b 的值 5。"
  },
  {
    "id": "function-023",
    "category": "指针",
    "source": "2019-20 C",
    "type": "fill",
    "difficulty": 1,
    "prompt": "将数组 a 的首地址赋给指针变量 p 的语句是 ______。",
    "accept": [
      "p=a;",
      "p=a",
      "p=&a[0];",
      "p=&a[0]",
      "p = a;",
      "p = &a[0];"
    ],
    "explanation": "数组名在表达式中通常转换为首元素地址，可写 `p=a;`，也可写 `p=&a[0];`。"
  },
  {
    "id": "string-002",
    "category": "字符串",
    "source": "2020-21 C",
    "type": "single",
    "difficulty": 1,
    "prompt": "已知 `char x[]=\"hello\", y[]={'h','e','a','b','e'};`，关于两个数组长度的正确描述是（ ）。",
    "options": [
      "相同",
      "x 大于 y",
      "x 小于 y",
      "以上都不对"
    ],
    "answer": 1,
    "explanation": "x 使用字符串初始化，长度包括末尾 '\\0'，共 6；y 显式初始化 5 个字符，长度为 5。"
  },
  {
    "id": "string-004",
    "category": "字符串",
    "source": "综合卷",
    "type": "single",
    "difficulty": 1,
    "prompt": "有 `char c[5]={'a','b','\\0','c','\\0'}; printf(\"%s\",c);`，输出是（ ）。",
    "options": [
      "ab",
      "abc",
      "a b",
      "abc c"
    ],
    "answer": 0,
    "explanation": "字符串输出在第一个 '\\0' 处结束，因此只显示 ab。"
  },
  {
    "id": "string-005",
    "category": "字符串",
    "source": "2019-20 C",
    "type": "fill",
    "difficulty": 1,
    "prompt": "已知 `char s[]={\"Hello!\"};`，数组 s 共含有 ______ 个元素。",
    "accept": [
      "7"
    ],
    "explanation": "Hello! 有 6 个字符，字符串初始化还会存入结尾 '\\0'，共 7 个元素。"
  },
  {
    "id": "string-006",
    "category": "字符串",
    "source": "综合卷",
    "type": "single",
    "difficulty": 1,
    "prompt": "下列不正确的字符串常量是（ ）。",
    "options": [
      "'abc'",
      "\"12'12\"",
      "\"0\"",
      "\"  \""
    ],
    "answer": 0,
    "explanation": "字符串常量必须用双引号，`'abc'` 使用了单引号且包含多个字符，不合法。"
  },
  {
    "id": "string-009",
    "category": "字符串",
    "source": "综合卷",
    "type": "single",
    "difficulty": 1,
    "prompt": "要判断两个字符串 a 和 b 是否满足 a 大于 b，应使用（ ）。",
    "options": [
      "if(a>b)",
      "if(strcmp(a,b))",
      "if(strcmp(b,a)>0)",
      "if(strcmp(a,b)>0)"
    ],
    "answer": 3,
    "explanation": "字符数组名不能直接用 > 比较内容；strcmp(a,b)>0 表示 a 指向的字符串字典序大于 b。"
  },
  {
    "id": "string-011",
    "category": "字符串",
    "source": "2019-20 C",
    "type": "fill",
    "difficulty": 1,
    "prompt": "若输入字符串 `abcde` 后回车，则 `while((ch=getchar())!='\\n') printf(\"*\");` 的循环体执行 ______ 次。",
    "accept": [
      "5"
    ],
    "explanation": "a、b、c、d、e 共 5 个字符会进入循环；读到回车时条件为假，循环结束。"
  },
  {
    "id": "string-013",
    "category": "字符串",
    "source": "综合卷",
    "type": "single",
    "difficulty": 1,
    "prompt": "执行 `int a=24; printf(\"%o\",a);`，输出是（ ）。",
    "options": [
      "24",
      "30",
      "18",
      "11000"
    ],
    "answer": 1,
    "explanation": "%o 按八进制输出；十进制 24 等于八进制 30。"
  },
  {
    "id": "string-016",
    "category": "字符串",
    "source": "2019-20 软开",
    "type": "single",
    "difficulty": 1,
    "prompt": "判断：在 C 语言中，字符串常量是用双引号括起来的一串字符。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 0,
    "explanation": "字符串常量使用双引号；字符常量使用单引号。"
  },
  {
    "id": "string-017",
    "category": "字符串",
    "source": "综合卷",
    "type": "single",
    "difficulty": 1,
    "prompt": "引用标准库函数 `strlen`、`strcmp` 等时，通常需要包含的头文件是（ ）。",
    "options": [
      "stdio.h",
      "string.h",
      "math.h",
      "stdlib.h"
    ],
    "answer": 1,
    "explanation": "常见字符串处理函数的声明位于 <string.h>。"
  },
  {
    "id": "string-018",
    "category": "字符串",
    "source": "2019-20 C",
    "type": "fill",
    "difficulty": 2,
    "prompt": "有 `char a[]=\"Program\", *ptr;`，执行 `for(ptr=a;ptr<a+7;ptr+=2) putchar(*ptr);`，输出是 ______。",
    "accept": [
      "Poga"
    ],
    "explanation": "依次取下标 0、2、4、6 的字符：P、o、g、a，输出 Poga。"
  },
  {
    "id": "array-004",
    "category": "数组",
    "source": "2020-21 C",
    "type": "single",
    "difficulty": 1,
    "prompt": "有定义 `int a[][3]={{1,2,3},{4,5},{6,7}};`，数组 a 的第一维大小是（ ）。",
    "options": [
      "2",
      "3",
      "4",
      "无确定值"
    ],
    "answer": 1,
    "explanation": "初始化列表中共有 3 个子列表，因此第一维大小为 3。"
  },
  {
    "id": "array-005",
    "category": "数组",
    "source": "综合卷",
    "type": "single",
    "difficulty": 1,
    "prompt": "若有定义 `int a[3][5]={{2},{2,6},{2,6,2}};`，数组 a 共包含多少个元素？",
    "options": [
      "6",
      "7",
      "15",
      "不确定"
    ],
    "answer": 2,
    "explanation": "未显式初始化的元素自动补 0，但数组元素总数仍由声明决定：3×5=15。"
  },
  {
    "id": "array-007",
    "category": "数组",
    "source": "综合卷",
    "type": "single",
    "difficulty": 1,
    "prompt": "若有说明 `int a[3][4];`，下列对数组元素的引用中非法的是（ ）。",
    "options": [
      "a[0][2*1]",
      "a[1][3]",
      "a[4-2][0]",
      "a[0][4]"
    ],
    "answer": 3,
    "explanation": "列下标有效范围是 0 到 3，`a[0][4]` 越界。"
  },
  {
    "id": "array-009",
    "category": "数组",
    "source": "2019-20 C",
    "type": "single",
    "difficulty": 1,
    "prompt": "在试卷采用的 C 语言环境中，下列定义数组的语句正确的是（ ）。",
    "options": [
      "int N=10; int x[N];",
      "#define N 10  int x[N];",
      "int x[0......9];",
      "int x[];"
    ],
    "answer": 1,
    "explanation": "数组长度必须是编译期可确定的整数常量表达式；宏 N 展开为常量 10，因此合法。"
  },
  {
    "id": "array-016",
    "category": "数组",
    "source": "2019-20 C",
    "type": "fill",
    "difficulty": 2,
    "prompt": "有 `int a[3][2]={{1,2},{3,4},{5,6}},*p=a[0];`，执行 `printf(\"%d\",*(p+4));`，输出结果是 ______。",
    "accept": [
      "5"
    ],
    "explanation": "二维数组按行连续存放，起始元素序列为 1,2,3,4,5,6；p+4 指向第 5 个元素，即 5。"
  },
  {
    "id": "array-017",
    "category": "数组",
    "source": "2020-21 C",
    "type": "fill",
    "difficulty": 2,
    "prompt": "有 `int a[2][3]={2,4,6,8,10,12};`，表达式 `*(&a[0][0]+5)` 的值是 ______。",
    "accept": [
      "12"
    ],
    "explanation": "从 a[0][0] 连续向后移动 5 个整数，指向 a 的最后一个元素 12。"
  },
  {
    "id": "array-018",
    "category": "数组",
    "source": "2020-21 C",
    "type": "fill",
    "difficulty": 2,
    "prompt": "有 `int a[2][3]={2,4,6,8,10,12}; int (*p)[3]=a;`，则 `*(*(p+1)+1)` 的值是 ______。",
    "accept": [
      "10"
    ],
    "explanation": "p 是指向含 3 个 int 的数组指针；p+1 指向第二行，再向后移动 1 个元素并解引用，得到 10。"
  },
  {
    "id": "array-019",
    "category": "数组",
    "source": "2019-20 软开",
    "type": "single",
    "difficulty": 1,
    "prompt": "语句 `int (*p)[5];` 定义的是（ ）。",
    "options": [
      "5 个整型指针组成的数组",
      "指向含 5 个整数的数组的指针",
      "返回指针的函数",
      "指向整数的 5 级指针"
    ],
    "answer": 1,
    "explanation": "圆括号使 p 先与 * 结合，因此 p 是指针；它指向类型为 `int[5]` 的数组。"
  },
  {
    "id": "array-020",
    "category": "数组",
    "source": "2019-20 C",
    "type": "single",
    "difficulty": 1,
    "prompt": "C 语言中数组名通常可以看作（ ），不能直接进行自增或赋值。",
    "options": [
      "普通整型变量",
      "常量地址",
      "函数返回值",
      "字符串常量"
    ],
    "answer": 1,
    "explanation": "数组名在多数表达式中转换为指向首元素的地址，是地址常量，不能被重新赋值或执行自增。"
  },
  {
    "id": "control-006",
    "category": "选择与循环",
    "source": "2019-20 软开",
    "type": "single",
    "difficulty": 1,
    "prompt": "在 C 语言中，do-while 与 while 循环的主要区别是（ ）。",
    "options": [
      "do-while 可以从外部转入循环体内",
      "while 的条件更严格",
      "do-while 的循环体至少执行一次",
      "do-while 的循环体不能是复合语句"
    ],
    "answer": 2,
    "explanation": "do-while 先执行循环体，再判断条件，因此循环体至少执行一次；while 先判断条件，可能一次也不执行。"
  },
  {
    "id": "control-007",
    "category": "选择与循环",
    "source": "2019-20 C",
    "type": "single",
    "difficulty": 1,
    "prompt": "下列 `for` 循环中，循环体一次也不执行的是（ ）。",
    "options": [
      "for(i=0;i<3;i++)",
      "for(i=4;i<4;i++)",
      "for(i=1;i==1;i++)",
      "for(i=0;i<=1;i++)"
    ],
    "answer": 1,
    "explanation": "i=4 时条件 i<4 已为假，循环体一次也不执行。"
  },
  {
    "id": "control-008",
    "category": "选择与循环",
    "source": "2019-20 软开",
    "type": "single",
    "difficulty": 1,
    "prompt": "对 `for(表达式1; ;表达式3)` 的正确理解是（ ）。",
    "options": [
      "等价于 for(表达式1;0;表达式3)",
      "缺少一个表达式，程序一定错误",
      "等价于 for(表达式1;1;表达式3)",
      "等价于 while(0)"
    ],
    "answer": 2,
    "explanation": "for 的第二个表达式省略时视为恒为真，即条件按 1 处理。"
  },
  {
    "id": "control-009",
    "category": "选择与循环",
    "source": "综合卷",
    "type": "single",
    "difficulty": 2,
    "prompt": "语句 `for(a=0,b=0;b!=100&&a<5;a++) scanf(\"%d\",&b);` 最多执行（ ）次。",
    "options": [
      "4",
      "6",
      "5",
      "1"
    ],
    "answer": 2,
    "explanation": "a 从 0 开始，每次循环后加 1；当 a 为 0、1、2、3、4 时共可进入 5 次，之后 a<5 为假。"
  },
  {
    "id": "control-013",
    "category": "选择与循环",
    "source": "综合卷",
    "type": "fill",
    "difficulty": 1,
    "prompt": "若 `int x=5;`，执行 `while(x>0) printf(\"%d\",x--);` 时，循环体执行 ______ 次。",
    "accept": [
      "5"
    ],
    "explanation": "x 依次以 5、4、3、2、1 判断，每次判断后减 1，共执行 5 次。"
  },
  {
    "id": "control-017",
    "category": "选择与循环",
    "source": "2019-20 软开",
    "type": "single",
    "difficulty": 2,
    "prompt": "当 `char *s1=\"abDeG\", *s2=\"AbdEg\";` 且都先执行 `s1+=2; s2+=2;` 后，`strcmp(s1,s2)` 的结果是（ ）。",
    "options": [
      "不确定",
      "正数",
      "零",
      "负数"
    ],
    "answer": 0,
    "explanation": "移动后 s1 指向 \"DeG\"，s2 指向 \"dEg\"；'D' 的 ASCII 值小于 'd'，前一个字符串小于后一个，strcmp 返回负数。"
  },
  {
    "id": "control-020",
    "category": "选择与循环",
    "source": "综合卷",
    "type": "single",
    "difficulty": 1,
    "prompt": "在循环中，`continue` 语句的作用是（ ）。",
    "options": [
      "结束整个程序",
      "结束本次循环，进入下一次判断",
      "结束整个循环",
      "只用于 switch"
    ],
    "answer": 1,
    "explanation": "continue 跳过本轮循环中余下的语句，直接进入下一次循环条件判断。"
  },
  {
    "id": "control-022",
    "category": "选择与循环",
    "source": "2019-20 软开",
    "type": "single",
    "difficulty": 1,
    "prompt": "关于 switch 后的括号内表达式，下列说法正确的是（ ）。",
    "options": [
      "可以是任意浮点表达式",
      "必须是逻辑值",
      "必须为整型或枚举等离散类型",
      "只能是字符常量"
    ],
    "answer": 2,
    "explanation": "switch 的控制表达式必须是整数类型（包括字符类型等可提升为整数的离散类型），不能是普通实型。"
  },
  {
    "id": "k125-s1-q1",
    "category": "数组",
    "source": "机考 125",
    "type": "single",
    "difficulty": 2,
    "prompt": "在C语言中，一维数组的定义方式为:类型说明符数组名（）。",
    "options": [
      "[常量表达式]",
      "[整型表达式]",
      "[整型常量]或[整型表达式]",
      "[整型常量]"
    ],
    "answer": 3,
    "explanation": "正确答案是 D。"
  },
  {
    "id": "k125-s1-q2",
    "category": "数组",
    "source": "机考 125",
    "type": "single",
    "difficulty": 2,
    "prompt": "下列定义数组的语句中正确的是（）。",
    "options": [
      "#define size 10\nchar str1[size],str2[size+2];",
      "char str[];",
      "int num['10'];",
      "int n=5;\nint a[n][n+2];"
    ],
    "answer": 0,
    "explanation": "正确答案是 A。"
  },
  {
    "id": "k125-s1-q3",
    "category": "数组",
    "source": "机考 125",
    "type": "single",
    "difficulty": 2,
    "prompt": "若有说明: int a[3][4]={0};则下面正确的叙述是（）。",
    "options": [
      "只有元素a[0][0]可得到初值0",
      "此说明语句不正确",
      "数组a中各元素都可得到初值,但其值不一定为0",
      "数组a中每个元素均可得到初值0"
    ],
    "answer": 3,
    "explanation": "正确答案是 D。"
  },
  {
    "id": "k125-s1-q4",
    "category": "数组",
    "source": "机考 125",
    "type": "single",
    "difficulty": 2,
    "prompt": "下列数组说明中，正确的是（）。",
    "options": [
      "int array[][4];",
      "int array[][];",
      "int array[][][5];",
      "int array[3][];"
    ],
    "answer": 0,
    "explanation": "正确答案是 A。"
  },
  {
    "id": "k125-s1-q5",
    "category": "字符串",
    "source": "机考 125",
    "type": "single",
    "difficulty": 2,
    "prompt": "以下程序段中，不能正确赋字符串（编译时系统会提示错误）的是（）。",
    "options": [
      "char s[10]=\"abcdefg\";",
      "char t[]=\"abcdefg\",*s=t;",
      "char s[10];s=\"abcdefg\";",
      "char s[10];strcpy(s,\"abcdefg\");"
    ],
    "answer": 2,
    "explanation": "正确答案是 C。"
  },
  {
    "id": "k125-s1-q6",
    "category": "数组",
    "source": "机考 125",
    "type": "single",
    "difficulty": 2,
    "prompt": "假定int类型变量占用两个字节，其有定义:int x[10]={0,2,4};，\n则数组x在内存中所占字节数是（）。",
    "options": [
      "3",
      "6",
      "10",
      "20"
    ],
    "answer": 3,
    "explanation": "正确答案是 D。"
  },
  {
    "id": "k125-s1-q7",
    "category": "数组",
    "source": "机考 125",
    "type": "single",
    "difficulty": 2,
    "prompt": "若有说明:int a[][3]={1,2,3,4,5,6,7};则a数组第一维的大小是（）。",
    "options": [
      "2",
      "3",
      "4",
      "无确定值"
    ],
    "answer": 1,
    "explanation": "正确答案是 B。"
  },
  {
    "id": "k125-s1-q8",
    "category": "数组",
    "source": "机考 125",
    "type": "single",
    "difficulty": 2,
    "prompt": "以下数组定义中不正确的是（）。",
    "options": [
      "int a[2][3];",
      "int b[][3]={0,1,2,3};",
      "int c[100][100]={0};",
      "int d[3][]={{1,2},{1,2,3},{1,2,3,4}};"
    ],
    "answer": 3,
    "explanation": "正确答案是 D。"
  },
  {
    "id": "k125-s1-q9",
    "category": "字符串",
    "source": "机考 125",
    "type": "single",
    "difficulty": 2,
    "prompt": "char a[10];不能将字符串\"abc\"存储在数组中的是（）。",
    "options": [
      "strcpy(a,\"abc\");",
      "a[0]=0;strcat(a,\"abc\");",
      "a=\"abc\";",
      "int i;for(i=0;i<3;i++)a[i]=i+97;a[i]=0;"
    ],
    "answer": 2,
    "explanation": "正确答案是 C。"
  },
  {
    "id": "k125-s1-q10",
    "category": "数据类型与表达式",
    "source": "机考 125",
    "type": "single",
    "difficulty": 2,
    "prompt": "经下列语句定义后，sizeof(x)，sizeof(y)，sizeof(a)，sizeof(b)在\n微机上的值分别为（）。\nchar  x=65;\nfloat  y=7.3;\nint  a=100;\ndouble  b=4.5;",
    "options": [
      "2,2,2,4",
      "1,2,2,4",
      "1,4,2,8",
      "2,4,2,8"
    ],
    "answer": 2,
    "explanation": "正确答案是 C。"
  },
  {
    "id": "k125-s2-q1",
    "category": "数组",
    "source": "机考 125",
    "type": "fill",
    "difficulty": 2,
    "prompt": "若有以下数组a,数组元素:a[0]~a[9],其值为  9  4  12  8  2  10  7  5  1  3 该数组可用的最大下标值是【1】.",
    "accept": [
      "9"
    ],
    "explanation": "可接受答案：9。"
  },
  {
    "id": "k125-s2-q2",
    "category": "数组",
    "source": "机考 125",
    "type": "fill",
    "difficulty": 2,
    "prompt": "若有以下数组a,数组元素:a[0]~a[9],其值为  9  4  12  8  2  10  7  5  1  3 该数组可用的最小下标值是【1】.",
    "accept": [
      "0"
    ],
    "explanation": "可接受答案：0。"
  },
  {
    "id": "k125-s2-q3",
    "category": "数组",
    "source": "机考 125",
    "type": "fill",
    "difficulty": 2,
    "prompt": "若有定义:char s[ ]=\"china\"; 则Turbo C系统为数组s开辟【1】个字节的内存单元.",
    "accept": [
      "6"
    ],
    "explanation": "可接受答案：6。"
  },
  {
    "id": "k125-s2-q4",
    "category": "数组",
    "source": "机考 125",
    "type": "fill",
    "difficulty": 2,
    "prompt": "C语言中,数组元素的下标下限为【1】.",
    "accept": [
      "0"
    ],
    "explanation": "可接受答案：0。"
  },
  {
    "id": "k125-s2-q5",
    "category": "数组",
    "source": "机考 125",
    "type": "fill",
    "difficulty": 2,
    "prompt": "static int a[3][3]={{1,2,3},{4,5,6},{7,8,9}};其中a[1][2]的值为【1】.",
    "accept": [
      "6"
    ],
    "explanation": "可接受答案：6。"
  },
  {
    "id": "k125-s2-q6",
    "category": "数组",
    "source": "机考 125",
    "type": "fill",
    "difficulty": 2,
    "prompt": "若有以下数组a,数组元素:a[0]~a[9],其值为  9  4  12  8  2  10  7  5  1  3 该数组的元素中,数值最大的元素的下标值是【1】.",
    "accept": [
      "2"
    ],
    "explanation": "可接受答案：2。"
  },
  {
    "id": "k125-s2-q7",
    "category": "数组",
    "source": "机考 125",
    "type": "fill",
    "difficulty": 2,
    "prompt": "若有以下数组a,数组元素:a[0]~a[9],其值为  9  4  12  8  2  10  7  5  1  3 该数组的元素中,数值最小的元素的下标值是【1】.",
    "accept": [
      "8"
    ],
    "explanation": "可接受答案：8。"
  },
  {
    "id": "k125-s2-q8",
    "category": "数组",
    "source": "机考 125",
    "type": "fill",
    "difficulty": 2,
    "prompt": "按内存排列顺序, 数组char a[2]中的所有元素是a[1]和【1】.",
    "accept": [
      "a[0]"
    ],
    "explanation": "可接受答案：a[0]。"
  },
  {
    "id": "k125-s2-q9",
    "category": "数组",
    "source": "机考 125",
    "type": "fill",
    "difficulty": 2,
    "prompt": "若有以下数组a,数组元素:a[0]~a[9],其值为  9  4  12  8  2  10  7  5  1  3\n该数组中下标最小的元素名字是【1】.",
    "accept": [
      "a[0]"
    ],
    "explanation": "可接受答案：a[0]。"
  },
  {
    "id": "k125-s2-q10",
    "category": "数组",
    "source": "机考 125",
    "type": "fill",
    "difficulty": 2,
    "prompt": "C语言中,数组名是一个不可变的【1】量,不能对它进行加减和赋值运算.",
    "accept": [
      "地址"
    ],
    "explanation": "可接受答案：地址。"
  },
  {
    "id": "k125-s3-q1",
    "category": "程序阅读",
    "source": "机考 125",
    "type": "reading",
    "difficulty": 2,
    "prompt": "以下程序用来判断一个4位整数是不是回文数，填空使程序完整。",
    "code": "#include<stdio.h>\nint main()\n{\nint  n,a,b,c,d;              /*定义整型变量*/\nprintf(\"Input n:\\n\");        /*输入提示*/\n①(\"%d\",&n);                 /*从键盘获取变量n*/\na=②;                /*将n的千位数赋值给a*/\nb=n%1000/100;        /*将n的百位数赋值给b*/\nc=③;                /*将n的十位数赋值给c*/\nd=④;                /*将n的个位数赋值给d*/\nif(⑤)                /*判断*/\nprintf(\"%d is a palindrome number\\n\",n);        /*输出*/\nelse\nprintf(\"%d is not a palindrome number\\n\",n);        /*输出*/\nreturn 0;\n}",
    "parts": [
      {
        "prompt": "①处应填写的是",
        "options": [
          "printf",
          "scanf",
          "print",
          "scan"
        ],
        "answer": 1
      },
      {
        "prompt": "②处应填写的是",
        "options": [
          "n/100",
          "n/10%10",
          "n%10",
          "n/1000"
        ],
        "answer": 3
      },
      {
        "prompt": "③处应填写的是",
        "options": [
          "n/100",
          "n/10%10",
          "n%10",
          "n/1000"
        ],
        "answer": 1
      },
      {
        "prompt": "④处应填写的是",
        "options": [
          "n/10",
          "n/10%10",
          "n%10",
          "n/1000"
        ],
        "answer": 2
      },
      {
        "prompt": "⑤处应填写的是",
        "options": [
          "a=d&&b=c",
          "a=d||b=c",
          "a==d&&b==c",
          "a==d||b==c"
        ],
        "answer": 2
      }
    ],
    "explanation": "各小题答案：1.B，2.D，3.B，4.C，5.C。"
  },
  {
    "id": "k125-s3-q2",
    "category": "程序阅读",
    "source": "机考 125",
    "type": "reading",
    "difficulty": 2,
    "prompt": "输入一个四位数。编写一个程序，将该数的每一位数字相加并显示结果。\n样例输入：1234\n样例输出：四位数各个位数之和是10",
    "code": "#include<stdio.h>\nvoid main()\n{\nint n;\nint sum=0;\nprintf(\"请输入一个四位数，按回车:\\n\");\nscanf(\"%d\",&n);\nsum=sum+n/1000; //加上个千位的和\nsum = sum+【1】; //加上百位的和\nsum = sum+【2】; //加上十位的和\nsum = sum+【3】; //加上个位的和\nprintf(\"四位数各个位数之和是%d\",sum);\n}",
    "parts": [
      {
        "prompt": "空位【1】应填",
        "options": [
          "(n%10)",
          "(n/10)",
          "(n%100)/10",
          "(n%100)%10",
          "(n/100)/10",
          "(n%1000)/100"
        ],
        "answer": 5
      },
      {
        "prompt": "空位【2】应填",
        "options": [
          "(n%10)",
          "(n/10)",
          "(n%100)/10",
          "(n%100)%10",
          "(n/100)/10",
          "(n%1000)/100"
        ],
        "answer": 2
      },
      {
        "prompt": "空位【3】应填",
        "options": [
          "(n%10)",
          "(n/10)",
          "(n%100)/10",
          "(n/100)%10",
          "(n/100)/10",
          "(n%1000)/100"
        ],
        "answer": 0
      }
    ],
    "explanation": "各小题答案：1.F，2.C，3.A。"
  },
  {
    "id": "k125-s4-q1",
    "category": "程序改错",
    "source": "机考 125",
    "type": "debug",
    "difficulty": 2,
    "prompt": "下列给定程序中函数fun的功能是：将长整型数中各位上为偶数的数依次取出，构\n成一个新数放在t中。高位仍在高位，低位仍在低位。\n例如：当s中的数为87653142时，t中的数：8642。",
    "code": "#include <stdio.h>\n\nvoid fun (long  s, long *t)\n{\n        int   d;\n        long  sl=1;\n        *t = 0;\n        while ( s > 0)\n        {\n                d = s%10;\n/***********FOUND***********/\n                if (d%2=0)\n                {\n                        *t=d* sl+ *t;\n                        sl *= 10;\n                }\n/***********FOUND***********/\n                s =/ 10;\n        }\n}\nmain()\n{\n        long   s, t;\n        printf(\"\\nPlease enter s:\");\n        scanf(\"%ld\", &s);\n        fun(s, &t);\n        printf(\"The result is: %ld\\n\", t);\n}",
    "slots": [
      {
        "label": "第1处",
        "original": "if (d%2=0)",
        "acceptable": [
          "if(d%2==0)",
          "if(!(d%2))"
        ]
      },
      {
        "label": "第2处",
        "original": "s =/ 10;",
        "acceptable": [
          "s/=10;",
          "s=s/10;"
        ]
      }
    ],
    "reference": "#include <stdio.h>\n\nvoid fun (long  s, long *t)\n{\n        int   d;\n        long  sl=1;\n        *t = 0;\n        while ( s > 0)\n        {\n                d = s%10;\n/***********FOUND***********/\nif(d%2==0)\n                {\n                        *t=d* sl+ *t;\n                        sl *= 10;\n                }\n/***********FOUND***********/\ns/=10;\n        }\n}\nmain()\n{\n        long   s, t;\n        printf(\"\\nPlease enter s:\");\n        scanf(\"%ld\", &s);\n        fun(s, &t);\n        printf(\"The result is: %ld\\n\", t);\n}",
    "explanation": "改正要点：第1处改为“if(d%2==0)”；第2处改为“s/=10;”。"
  },
  {
    "id": "k125-s4-q2",
    "category": "程序改错",
    "source": "机考 125",
    "type": "debug",
    "difficulty": 2,
    "prompt": "编写函数fun求整数n以内（不包括n）3的倍数之和,\n在main函数中由键盘输入n值，并输出运算结果。\n例如：若n值为500时，则结果为41583。\n请改正程序中的错误，使它能得出正确的结果。",
    "code": "#include <stdio.h>\nlong fun(int n)\n{  int i;\n/**********FOUND**********/\n   int s=0;\n   for(i=1;i<n;i++)\n/**********FOUND**********/\n   if(i%3=0)\n       s+=i;\n   return s;\n}\nvoid main()\n{\n  int n;\n  long int  result;\n  printf(\"Enter n: \");\n  scanf(\"%d\",&n);\n  result=fun(n);\n  printf(\"Result=%ld\\n\",result);\n}",
    "slots": [
      {
        "label": "第1处",
        "original": "int s=0;",
        "acceptable": [
          "long int s=0;",
          "long s=0;"
        ]
      },
      {
        "label": "第2处",
        "original": "if(i%3=0)",
        "acceptable": [
          "if(i%3==0)",
          "if(0==i%3)",
          "if(!(i%3))"
        ]
      }
    ],
    "reference": "#include <stdio.h>\nlong fun(int n)\n{  int i;\n/**********FOUND**********/\nlong int s=0;\n   for(i=1;i<n;i++)\n/**********FOUND**********/\nif(i%3==0)\n       s+=i;\n   return s;\n}\nvoid main()\n{\n  int n;\n  long int  result;\n  printf(\"Enter n: \");\n  scanf(\"%d\",&n);\n  result=fun(n);\n  printf(\"Result=%ld\\n\",result);\n}",
    "explanation": "改正要点：第1处改为“long int s=0;”；第2处改为“if(i%3==0)”。"
  },
  {
    "id": "k125-s5-q1",
    "category": "综合编程",
    "source": "机考 125",
    "type": "coding",
    "difficulty": 2,
    "prompt": "编写一个C程序，模拟一个简单的计算器，该计算器具有计算并输出任意\n输入的两个整数的算术运算（加、减、乘、除）、关系运算和逻辑运算的\n功能。输出结果格式如样张所示，标点符号为英文标点否则不得分。",
    "code": "#include<stdio.h>\n#include<stdlib.h>\nvoid fun(int a,int b)\n{\n    /**********Program**********/\n\n\n\n\n\n\n    /**********  End  **********/\n}\nint main()\n{\n    int a,b;\n    printf(\"Enter two numbers:\\n\");\n    scanf(\"%d%d\",&a,&b);\n    fun(a,b);\n\n    system(\"pause\");\n    return 0;\n}",
    "reference": "int  c,d,e,f,g,h,i;\nc=a+b;\nd=a-b;\ne=a*b;\nf=a/b;\ng=a&&b;\nh=a||b;\ni=!a;\nprintf(\"算术运算:sum=%d,sub=%d,prod=%d,quot=%d\\n\",c,d,e,f);\nif(a>b)\nprintf(\"关系运算:a>b\\n\");\nelse  if(a==b)\nprintf(\"关系运算:a=b\\n\");\nelse\nprintf(\"关系运算:a<b\\n\");\nprintf(\"逻辑与:%d\\n\",g);\nprintf(\"逻辑或:%d\\n\",h);\nprintf(\"逻辑非:%d\\n\",i);",
    "explanation": "参考实现见参考答案。"
  },
  {
    "id": "k125-s5-q2",
    "category": "综合编程",
    "source": "机考 125",
    "type": "coding",
    "difficulty": 1,
    "prompt": "求一个n位自然数的各位数字的积。（n 是小于1000的\n自然数）",
    "code": "#include <stdio.h>\n#include\"conio.h\"\n\nlong fun(long n)\n{\n  /**********Program**********/\n\n\n\n\n\n\n  /**********  End  **********/\n\n}\n\nmain()\n{\n  long  m;\n  printf(\"Enter m: \");\n  scanf(\"%ld\", &m);\n  printf(\"\\nThe result is %ld\\n\", fun(m));\n }",
    "reference": "long d,s=1;\nwhile (n>0)\n{d=n%10;\ns*=d;\nn/=10;\n}\nreturn s;",
    "explanation": "参考实现见参考答案。"
  },
  {
    "id": "k130-s1-q1",
    "category": "数组",
    "source": "机考 130",
    "type": "single",
    "difficulty": 2,
    "prompt": "以下标识符中，不能作为合法的C用户定义标识符的是（）。",
    "options": [
      "a3_b3",
      "void",
      "_123",
      "IF"
    ],
    "answer": 1,
    "explanation": "正确答案是 B。"
  },
  {
    "id": "k130-s1-q2",
    "category": "函数与作用域",
    "source": "机考 130",
    "type": "single",
    "difficulty": 2,
    "prompt": "以下程序的输出结果为（）。\nmain()\n{int a=1,b=2,c=3,d=4,e=5;\nprintf(\"%d\\n\",func((a+b,b+c,c+a),(d+e)));\n}\nint  func(int  x,int y)\n{\nreturn(x+y);\n}",
    "options": [
      "15",
      "13",
      "9",
      "函数调用出错"
    ],
    "answer": 1,
    "explanation": "正确答案是 B。"
  },
  {
    "id": "k130-s1-q3",
    "category": "数据类型与表达式",
    "source": "机考 130",
    "type": "single",
    "difficulty": 2,
    "prompt": "设有 int x=11; 则表达式 (x++ * 1/3) 的值是（）。",
    "options": [
      "3",
      "4",
      "11",
      "12"
    ],
    "answer": 0,
    "explanation": "正确答案是 A。"
  },
  {
    "id": "k130-s1-q4",
    "category": "数组",
    "source": "机考 130",
    "type": "single",
    "difficulty": 2,
    "prompt": "若有定义:int aa[ 8];则以下表达式中不能代表数组元aa[1]的\n地址的是（）。",
    "options": [
      "&aa[0]+1",
      "&aa[1]",
      "&aa[0]++",
      "aa+1"
    ],
    "answer": 2,
    "explanation": "正确答案是 C。"
  },
  {
    "id": "k130-s1-q5",
    "category": "选择与循环",
    "source": "机考 130",
    "type": "single",
    "difficulty": 2,
    "prompt": "C语言中 while 和 do-while 循环的主要区别是（）。",
    "options": [
      "do-while 的循环体至少无条件执行一次",
      "while的循环控制条件比 do-while的循环控制条件更严格",
      "do-while 允许从外部转到循环体内",
      "do-while 的循环体不能是复合语句"
    ],
    "answer": 0,
    "explanation": "正确答案是 A。"
  },
  {
    "id": "k130-s1-q6",
    "category": "数组",
    "source": "机考 130",
    "type": "single",
    "difficulty": 2,
    "prompt": "若有说明 int a[3][4];则对a数组元素的正确引用是（）。",
    "options": [
      "a[2][4]",
      "a[1,3]",
      "a[1+1][0]",
      "a(2)(1)"
    ],
    "answer": 2,
    "explanation": "正确答案是 C。"
  },
  {
    "id": "k130-s1-q7",
    "category": "函数与作用域",
    "source": "机考 130",
    "type": "single",
    "difficulty": 2,
    "prompt": "在C语言的函数中，下列正确的说法是（）。",
    "options": [
      "必须有形参",
      "形参必须是变量名",
      "可以有也可以没有形参",
      "数组名不能作形参"
    ],
    "answer": 2,
    "explanation": "正确答案是 C。"
  },
  {
    "id": "k130-s1-q8",
    "category": "字符串",
    "source": "机考 130",
    "type": "single",
    "difficulty": 2,
    "prompt": "putchar函数可以向终端输出一个（）。",
    "options": [
      "整型变量表达式值",
      "实型变量值",
      "字符串",
      "字符或字符型变量值"
    ],
    "answer": 3,
    "explanation": "正确答案是 D。"
  },
  {
    "id": "k130-s1-q9",
    "category": "函数与作用域",
    "source": "机考 130",
    "type": "single",
    "difficulty": 2,
    "prompt": "以下函数调用语句中实参的个数是（）。\nexce((v1,v2),(v3,v4,v5),v6);",
    "options": [
      "3",
      "4",
      "5",
      "6"
    ],
    "answer": 0,
    "explanation": "正确答案是 A。"
  },
  {
    "id": "k130-s1-q10",
    "category": "函数与作用域",
    "source": "机考 130",
    "type": "single",
    "difficulty": 2,
    "prompt": "当调用函数时，实参是一个数组名，则向函数传送的是（）。",
    "options": [
      "数组的长度",
      "数组的首地址",
      "数组每一个元素的地址",
      "数组每个元素中的值"
    ],
    "answer": 1,
    "explanation": "正确答案是 B。"
  },
  {
    "id": "k130-s2-q1",
    "category": "字符串",
    "source": "机考 130",
    "type": "fill",
    "difficulty": 2,
    "prompt": "字符串的结束标志是【1】.",
    "accept": [
      "\\0",
      "'\\0'",
      "0"
    ],
    "explanation": "可接受答案：\\0 / '\\0' / 0。"
  },
  {
    "id": "k130-s2-q2",
    "category": "选择与循环",
    "source": "机考 130",
    "type": "fill",
    "difficulty": 2,
    "prompt": "当a=3,b=2,c=1;时,执行以下程序段后 b=【1】.  if(a>b)  a=b;  if(b>c) b=c; else c=b; c=a;",
    "accept": [
      "1"
    ],
    "explanation": "可接受答案：1。"
  },
  {
    "id": "k130-s2-q3",
    "category": "数据类型与表达式",
    "source": "机考 130",
    "type": "fill",
    "difficulty": 2,
    "prompt": "设x=2.5,a=7,y=4.7,算术表达式x+a%3*(int)(x+y)%2/4的值为【1】.",
    "accept": [
      "2.5"
    ],
    "explanation": "可接受答案：2.5。"
  },
  {
    "id": "k130-s2-q4",
    "category": "数据类型与表达式",
    "source": "机考 130",
    "type": "fill",
    "difficulty": 2,
    "prompt": "int x=y=4,z=2;x=y==z; 则x的值为【1】.",
    "accept": [
      "0"
    ],
    "explanation": "可接受答案：0。"
  },
  {
    "id": "k130-s2-q5",
    "category": "程序基础与预处理",
    "source": "机考 130",
    "type": "fill",
    "difficulty": 2,
    "prompt": "设a、b、c为整型数, 且a=2、b=3、c=4, 则执行完以下语句: a*=16+(b++)-(++c); 后,a的值是 【1】.",
    "accept": [
      "28"
    ],
    "explanation": "可接受答案：28。"
  },
  {
    "id": "k130-s2-q6",
    "category": "数组",
    "source": "机考 130",
    "type": "fill",
    "difficulty": 2,
    "prompt": "C语言中,二维数组在内存中的存放方式为按【1】优先存放.",
    "accept": [
      "行"
    ],
    "explanation": "可接受答案：行。"
  },
  {
    "id": "k130-s2-q7",
    "category": "程序基础与预处理",
    "source": "机考 130",
    "type": "fill",
    "difficulty": 2,
    "prompt": "C语言中,【1】是程序的基本组成部分.",
    "accept": [
      "函数"
    ],
    "explanation": "可接受答案：函数。"
  },
  {
    "id": "k130-s2-q8",
    "category": "数组",
    "source": "机考 130",
    "type": "fill",
    "difficulty": 2,
    "prompt": "数组在内存中占一段连续的存储区,由【1】代表它的首地址.",
    "accept": [
      "数组名"
    ],
    "explanation": "可接受答案：数组名。"
  },
  {
    "id": "k130-s2-q9",
    "category": "程序基础与预处理",
    "source": "机考 130",
    "type": "fill",
    "difficulty": 2,
    "prompt": "设w=5;w+= -2;则w的值为【1】.",
    "accept": [
      "3"
    ],
    "explanation": "可接受答案：3。"
  },
  {
    "id": "k130-s2-q10",
    "category": "选择与循环",
    "source": "机考 130",
    "type": "fill",
    "difficulty": 2,
    "prompt": "若所用变量均已正确定义,则下面程序段的执行结果是【1】.  for(i=0;i<2;i++)  printf(\"YES\");",
    "accept": [
      "YESYES"
    ],
    "explanation": "可接受答案：YESYES。"
  },
  {
    "id": "k130-s3-q1",
    "category": "程序填空",
    "source": "机考 130",
    "type": "programfill",
    "difficulty": 2,
    "prompt": "百马百担问题：有100匹马，驮100担货，大马驮三担，中\n马驮2担，两匹小马驮一担，求大、中、小马各多少匹？",
    "code": "#include <stdio.h>\nmain()\n{\n  int hb,hm,hl,n=0;\n  for(hb=0;hb<=100;hb+=【?】)\n    for(hm=0;hm<=100-hb;hm+=【?】)\n    {\n      hl=100-hb-【?】;\n      if(hb/3+hm/2+2*【?】==100)\n      {\n        n++;\n        printf(\"hb=%d,hm=%d,hl=%d\\n\",hb/3,hm/2,2*hl);\n      }\n    }\n  printf(\"n=%d\\n\",n);\n}",
    "spaces": [
      {
        "label": "第1空",
        "acceptable": [
          "3"
        ]
      },
      {
        "label": "第2空",
        "acceptable": [
          "2"
        ]
      },
      {
        "label": "第3空",
        "acceptable": [
          "hm"
        ]
      },
      {
        "label": "第4空",
        "acceptable": [
          "hl"
        ]
      }
    ],
    "explanation": "参考答案：第1空 3；第2空 2；第3空 hm；第4空 hl。"
  },
  {
    "id": "k130-s3-q2",
    "category": "程序填空",
    "source": "机考 130",
    "type": "programfill",
    "difficulty": 2,
    "prompt": "下面函数为二分法查找key值。数组中元素已递增排序，\n若找到key则返回对应的下标，否则返回-1。",
    "code": "#include <stdio.h>\nfun(int a[],int n,int key)\n{\n  int low,high,mid;\n  low=0;\n  high=n-1;\n  while(【?】)\n  {\n    mid=(low+high)/2;\n  if(key<a[mid])\n    【?】;\n  else if(key>a[mid])\n  【?】;\n  else\n    【?】;\n  }\n  return -1;\n}\nmain()\n{\n  int a[10]={1,2,3,4,5,6,7,8,9,10};\n  int b,c;\n  b=4;\n  c=fun(a,10,b);\n  if(c==1)\n     printf(\"not found\");\n  else\n     printf(\"position %d\\n\",c);\n}",
    "spaces": [
      {
        "label": "第1空",
        "acceptable": [
          "low<=high",
          "high>=low"
        ]
      },
      {
        "label": "第2空",
        "acceptable": [
          "high=mid-1"
        ]
      },
      {
        "label": "第3空",
        "acceptable": [
          "low=mid+1"
        ]
      },
      {
        "label": "第4空",
        "acceptable": [
          "return mid",
          "return (mid)"
        ]
      }
    ],
    "explanation": "参考答案：第1空 low<=high；第2空 high=mid-1；第3空 low=mid+1；第4空 return mid。"
  },
  {
    "id": "k130-s4-q1",
    "category": "程序改错",
    "source": "机考 130",
    "type": "debug",
    "difficulty": 2,
    "prompt": "将s所指字符串中最后一次出现的、t1所指子串替换成t2所\n指子串，所形成的新串放在w所指的数组中。在此处，要求\nt1和t2所指字符串的长度相同。\n例如：当s所指字符串中的内容为：\"abcdabfabc\"，t1所指子串中\n的内容为：\"ab\"，t2所指子串中的内容为：\"99\"时， 结果，\n在w所指的数组中的内容应为：\"abcdabf99c\"。",
    "code": "#include <conio.h>\n#include <stdio.h>\n#include <string.h>\n\nvoid fun (char *s, char *t1, char *t2 , char *w)\n{\n  char *p , *r, *a;\n  strcpy( w, s );\n  /**********FOUND**********/\n  while ( w )\n  {\n    p = w; r = t1;\n    while ( *r )\n      /**********FOUND**********/\n      if ( *r != *p )\n      {\n        r++;\n        p++;\n      }\n      else\n        break;\n    /**********FOUND**********/\n    if ( *r ='\\0' ) a = w;\n    w++;\n  }\n  r = t2;\n  while ( *r )\n  {\n    *a = *r;\n    a++;\n    r++;\n  }\n}\n\nmain()\n{\n  char s[100], t1[100], t2[100], w[100];\n  printf(\"\\nPlease enter string S:\"); scanf(\"%s\", s);\n  printf(\"\\nPlease enter substring t1:\"); scanf(\"%s\", t1);\n  printf(\"\\nPlease enter substring t2:\"); scanf(\"%s\", t2);\n  if ( strlen(t1)==strlen(t2) )\n  {\n    fun( s, t1, t2, w);\n    printf(\"\\nThe result is : %s\\n\", w);\n  }\n  else\n    printf(\"\\nError : strlen(t1) != strlen(t2)\\n\");\n}",
    "slots": [
      {
        "label": "第1处",
        "original": "while ( w )",
        "acceptable": [
          "while (*w)"
        ]
      },
      {
        "label": "第2处",
        "original": "if ( *r != *p )",
        "acceptable": [
          "if(*r == *p)"
        ]
      },
      {
        "label": "第3处",
        "original": "if ( *r ='\\0' ) a = w;",
        "acceptable": [
          "if ( *r == '\\0' ) a = w;"
        ]
      }
    ],
    "reference": "#include <conio.h>\n#include <stdio.h>\n#include <string.h>\n\nvoid fun (char *s, char *t1, char *t2 , char *w)\n{\n  char *p , *r, *a;\n  strcpy( w, s );\n  /**********FOUND**********/\nwhile (*w)\n  {\n    p = w; r = t1;\n    while ( *r )\n      /**********FOUND**********/\nif(*r == *p)\n      {\n        r++;\n        p++;\n      }\n      else\n        break;\n    /**********FOUND**********/\nif ( *r == '\\0' ) a = w;\n    w++;\n  }\n  r = t2;\n  while ( *r )\n  {\n    *a = *r;\n    a++;\n    r++;\n  }\n}\n\nmain()\n{\n  char s[100], t1[100], t2[100], w[100];\n  printf(\"\\nPlease enter string S:\"); scanf(\"%s\", s);\n  printf(\"\\nPlease enter substring t1:\"); scanf(\"%s\", t1);\n  printf(\"\\nPlease enter substring t2:\"); scanf(\"%s\", t2);\n  if ( strlen(t1)==strlen(t2) )\n  {\n    fun( s, t1, t2, w);\n    printf(\"\\nThe result is : %s\\n\", w);\n  }\n  else\n    printf(\"\\nError : strlen(t1) != strlen(t2)\\n\");\n}",
    "explanation": "改正要点：第1处改为“while (*w)”；第2处改为“if(*r == *p)”；第3处改为“if ( *r == '\\0' ) a = w;”。"
  },
  {
    "id": "k130-s4-q2",
    "category": "程序改错",
    "source": "机考 130",
    "type": "debug",
    "difficulty": 2,
    "prompt": "求0-7这8个数字所能组成的奇数个数。",
    "code": "#include <stdio.h>\n\nmain()\n{\n  /**********FOUND**********/\n  long sum=4;s=4;\n  int j;\n  for(j=2;j<=8;j++)\n  {\n    /**********FOUND**********/\n    printf(\"\\n%d\",sum);\n    /**********FOUND**********/\n    if(j<2)\n      s*=7;\n    else\n      s*=8;\n    sum+=s;\n  }\n  printf(\"\\nsum=%ld\",sum);\n}",
    "slots": [
      {
        "label": "第1处",
        "original": "long sum=4;s=4;",
        "acceptable": [
          "long sum=4,s=4;"
        ]
      },
      {
        "label": "第2处",
        "original": "printf(\"\\n%d\",sum);",
        "acceptable": [
          "printf(\"\\n%ld\",sum);"
        ]
      },
      {
        "label": "第3处",
        "original": "if(j<2)",
        "acceptable": [
          "if(j<=2)",
          "if(j<3)"
        ]
      }
    ],
    "reference": "#include <stdio.h>\n\nmain()\n{\n  /**********FOUND**********/\nlong sum=4,s=4;\n  int j;\n  for(j=2;j<=8;j++)\n  {\n    /**********FOUND**********/\nprintf(\"\\n%ld\",sum);\n    /**********FOUND**********/\nif(j<=2)\n      s*=7;\n    else\n      s*=8;\n    sum+=s;\n  }\n  printf(\"\\nsum=%ld\",sum);\n}",
    "explanation": "改正要点：第1处改为“long sum=4,s=4;”；第2处改为“printf(\"\\n%ld\",sum);”；第3处改为“if(j<=2)”。"
  },
  {
    "id": "k130-s5-q1",
    "category": "综合编程",
    "source": "机考 130",
    "type": "coding",
    "difficulty": 3,
    "prompt": "编写函数求3!+6!+9!+12!+15+18!+21!。",
    "code": "#include <stdio.h>\nvoid  wwjt();\n\nfloat sum(int n)\n{\n  /**********Program**********/\n\n\n\n\n\n\n  /**********  End  **********/\n}\n\nmain()\n{\n  printf(\"this sum=%e\\n\",sum(21));\n  wwjt();\n}\n\nvoid wwjt()\n{\n  FILE *IN,*OUT;\n  int i;\n  float o;\n  IN=fopen(\"in.dat\",\"r\");\n  if(IN==NULL)\n  {\n    printf(\"Read FILE Error\");\n  }\n  OUT=fopen(\"out.dat\",\"w\");\n  if(OUT==NULL)\n  {\n    printf(\"Write FILE Error\");\n  }\n  fscanf(IN,\"%d\",&i);\n  o=sum(i);\n  fprintf(OUT,\"%f\\n\",o);\n  fclose(IN);\n  fclose(OUT);\n}",
    "reference": "int i,j;\nfloat t,s=0;\nfor(i=3;i<=n;i=i+3)\n{t=1;\nfor(j=1;j<=i;j++)\nt=t*j;\ns=s+t;}\nreturn(s);",
    "explanation": "参考实现见参考答案。"
  },
  {
    "id": "k130-s5-q2",
    "category": "综合编程",
    "source": "机考 130",
    "type": "coding",
    "difficulty": 2,
    "prompt": "找出一个大于给定整数且紧随这个整数的素数，并\n作为函数值返回。",
    "code": "#include <stdio.h>\n#include\"conio.h\"\nvoid  wwjt();\n\nint fun(int n)\n{\n  /**********Program**********/\n\n\n\n\n\n\n  /**********  End  **********/\n\n}\n\nmain()\n{\n  int  m;\n  printf(\"Enter m: \");\n  scanf(\"%d\", &m);\n  printf(\"\\nThe result is %d\\n\", fun(m));\n  wwjt();\n}\n\nvoid wwjt()\n{\n  FILE *IN,*OUT;\n  int s ;\n  int t;\n  int o;\n\n  IN=fopen(\"in.dat\",\"r\");\n  if(IN==NULL)\n  {\n    printf(\"Read FILE Error\");\n  }\n  OUT=fopen(\"out.dat\",\"w\");\n  if(OUT==NULL)\n  {\n    printf(\"Write FILE Error\");\n  }\n  for(s=1;s<=5;s++)\n  {\n    fscanf(IN,\"%d\",&t);\n    o=fun(t);\n    fprintf(OUT,\"%d\\n\",o);\n  }\n  fclose(IN);\n  fclose(OUT);\n}",
    "reference": "int i,k;\nfor(i=n+1;;i++){\nfor(k=2;k<i;k++)\nif(i%k==0)\nbreak;\nif(k==i)\nreturn(i);\n}",
    "explanation": "参考实现见参考答案。"
  },
  {
    "id": "k132-s1-q1",
    "category": "选择与循环",
    "source": "机考 132",
    "type": "single",
    "difficulty": 2,
    "prompt": "若有int i=6, j=0;则执行完语句\nif(j=0) i++; else i--; ⅰ的值为7。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 1,
    "explanation": "该说法错误。"
  },
  {
    "id": "k132-s1-q2",
    "category": "数组",
    "source": "机考 132",
    "type": "single",
    "difficulty": 2,
    "prompt": "如果想使一个数组中全部元素的值为0，可以写成\nint a[10]={0*10};",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 0,
    "explanation": "该说法正确。"
  },
  {
    "id": "k132-s1-q3",
    "category": "数据类型与表达式",
    "source": "机考 132",
    "type": "single",
    "difficulty": 2,
    "prompt": "若 a=3,b=2,c=1 则关系表达式\"(a>b)==c\" 的值为\"真\"。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 0,
    "explanation": "该说法正确。"
  },
  {
    "id": "k132-s1-q4",
    "category": "程序基础与预处理",
    "source": "机考 132",
    "type": "single",
    "difficulty": 2,
    "prompt": "若i =3，则printf(\"%d\",-i++);输出的值为 -4。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 1,
    "explanation": "该说法错误。"
  },
  {
    "id": "k132-s1-q5",
    "category": "选择与循环",
    "source": "机考 132",
    "type": "single",
    "difficulty": 2,
    "prompt": "int i=20;switch(i/10){case 2:printf(\"A\");\ncase 1:printf(\"B\");}的输出结果为A。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 1,
    "explanation": "该说法错误。"
  },
  {
    "id": "k132-s1-q6",
    "category": "函数与作用域",
    "source": "机考 132",
    "type": "single",
    "difficulty": 2,
    "prompt": "如果函数值的类型和return语句中表达式的值不一致，则以\n函数类型为准。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 0,
    "explanation": "该说法正确。"
  },
  {
    "id": "k132-s1-q7",
    "category": "字符串",
    "source": "机考 132",
    "type": "single",
    "difficulty": 2,
    "prompt": "如果有一个字符串，其中第十个字符为'\\n'，则此字符串的\n有效字符为9个。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 1,
    "explanation": "该说法错误。"
  },
  {
    "id": "k132-s1-q8",
    "category": "指针",
    "source": "机考 132",
    "type": "single",
    "difficulty": 2,
    "prompt": "int i,*p=&i;是正确的C说明。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 0,
    "explanation": "该说法正确。"
  },
  {
    "id": "k132-s1-q9",
    "category": "数据类型与表达式",
    "source": "机考 132",
    "type": "single",
    "difficulty": 2,
    "prompt": "关系运算符<= 与 == 的优先级相同。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 1,
    "explanation": "该说法错误。"
  },
  {
    "id": "k132-s1-q10",
    "category": "程序基础与预处理",
    "source": "机考 132",
    "type": "single",
    "difficulty": 2,
    "prompt": "进行宏定义时，宏名必须使用大写字母表示。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 1,
    "explanation": "该说法错误。"
  },
  {
    "id": "k132-s2-q1",
    "category": "程序阅读",
    "source": "机考 132",
    "type": "reading",
    "difficulty": 2,
    "prompt": "从键盘输入5个整数的无序数列，将其按照从小到大的顺序排序。\n再从键盘输入一个整数x，将其插入此有序数列中，且数列仍然有序。",
    "code": "#include<stdio.h>\n#define N 5\nint main()\n{\nint num[①],i,j,flag,temp,x;\nprintf(\"Input %d numbers:\\n\",N);\nfor(i=0;i<N;i++)\nscanf(\"%d\",&num[i]);/*从键盘输入N个整数*/\nprintf(\"Input x:\\n\");\nscanf(\"%d\",&x);/*从键盘输入要插入的数x*/\nfor(j=1;②;j++)/*冒泡排序。N个数进行N-1轮比较*/\n{\nflag=0;/*在每一轮开始时，交换标记清零*/\nfor(i=0;③;i++)/*每一轮比较N-j次*/\nif(num[i]>num[i+1])/*若前面的数大于邻近的后面的数*/\n{\ntemp=num[i];\nnum[i]=④;\nnum[i+1]=temp;/*两个数交换*/\nflag=1;/*交换标记置1*/\n}\nif(flag==0)\nbreak;\n/*若一轮比较结束，没有数据交换，则排序已经完成，跳出循环*/\n}\nfor(i=0;i<N;i++)\nprintf(\"%d\\t\",num[i]);/*输出排序好的数据*/\nfor(i=0;i<N;i++)/*查找x要插入的位置i*/\nif(⑤)\nbreak;\nfor(j=N;j>i;j--)/*将位置i以后的数往后挪一个位置*/\nnum[j]=num[j-1];\nnum[i]=x;/*插入x*/\nputchar('\\n');/*输出回车以区分*/\nfor(i=0;i<N+1;i++)\nprintf(\"%d\\t\",num[i]);/*输出已经插入x的数据*/\nreturn 0;\n}",
    "parts": [
      {
        "prompt": "①处应填写的是",
        "options": [
          "N",
          "N+1",
          "N-1",
          "5"
        ],
        "answer": 1
      },
      {
        "prompt": "②处应填写的是",
        "options": [
          "j<=N-1",
          "j<N-1",
          "j>=N-1",
          "j>N-1"
        ],
        "answer": 0
      },
      {
        "prompt": "③处应填写的是",
        "options": [
          "i<=N-j",
          "i<N-j",
          "i>=N-j",
          "i>N-j"
        ],
        "answer": 1
      },
      {
        "prompt": "④处应填写的是",
        "options": [
          "temp",
          "num[i+1]",
          "flag",
          "i"
        ],
        "answer": 1
      },
      {
        "prompt": "⑤处应填写的是",
        "options": [
          "num[i]>=x",
          "num[i]<=x",
          "num[i]==x",
          "x"
        ],
        "answer": 0
      }
    ],
    "explanation": "各小题答案：1.B，2.A，3.B，4.B，5.A。"
  },
  {
    "id": "k132-s2-q2",
    "category": "程序阅读",
    "source": "机考 132",
    "type": "reading",
    "difficulty": 2,
    "prompt": "下面程序的功能是求算式xyz+yzz=532中x,y,z的值（其中xyz和yzz分别表示一个三位数）。\n样例：\n输出结果为: 321 + 211 =532\nx=3,y=2,z=1",
    "code": "#include<stdio.h>\nvoid main()\n{\nint x,y,z,a,b;\nfor(x=1;x<10;x++)\nfor(y=1;y<10;y++)\nfor(【1】;z<10;z++)\n{\na=100*x+10*y+z;\nb=【2】;\nif(【3】)\nprintf(\"x=%d,y=%d,z=%d\\n\",x,y,z);\n}\n}\n请回答以下三个题",
    "parts": [
      {
        "prompt": "空位【1】应填",
        "options": [
          "z=1",
          "z=0",
          "100*y+10*z+z",
          "100*z+10*y+x",
          "a+b=532",
          "a+b==532"
        ],
        "answer": 1
      },
      {
        "prompt": "空位【2】应填",
        "options": [
          "z=1",
          "z=0",
          "100*y+10*z+z",
          "100*z+10*y+x",
          "a+b=532",
          "a+b==532"
        ],
        "answer": 2
      },
      {
        "prompt": "空位【3】应填",
        "options": [
          "z=1",
          "z=0",
          "100*y+10*z+z",
          "100*z+10*y+x",
          "a+b=532",
          "a+b==532"
        ],
        "answer": 5
      }
    ],
    "explanation": "各小题答案：1.B，2.C，3.F。"
  },
  {
    "id": "k132-s3-q1",
    "category": "程序填空",
    "source": "机考 132",
    "type": "programfill",
    "difficulty": 2,
    "prompt": "已知10个数的序列，用选择法对其进行由小到大的排序。",
    "code": "#include <stdio.h>\nvoid main()\n{\n  【?】;\n   int i,j,k;\n   int a[10]={8,-9,15,48,25,52,17,-11,36,3};\n   for(i=0;i<9;i++)\n   {\n      【?】;\n      for(j=i+1;j<10;j++)\n      if(【?】) k=j;\n      if(k!=i)\n      {\n           t=a[k];\n           a[k]=a[i];\n           a[i]=t;\n      }\n   }\n   for(【?】 )\n     printf(\"%5d\",a[i]);\n   printf(\"\\n\");\n}",
    "spaces": [
      {
        "label": "第1空",
        "acceptable": [
          "int t"
        ]
      },
      {
        "label": "第2空",
        "acceptable": [
          "k=i"
        ]
      },
      {
        "label": "第3空",
        "acceptable": [
          "a[k]>a[j]",
          "a[j]<a[k]"
        ]
      },
      {
        "label": "第4空",
        "acceptable": [
          "i=0;i<10;i++",
          "i=0;10>i;i++",
          "i=0;i<=9;i+=1",
          "i=0;9>=i;i++",
          "i=0;i<10;i+=1",
          "i=0;10>i;i+=1",
          "i=0;i<=9;i++",
          "i=0;9>=i;i+=1",
          "i=0;i<10;++i",
          "i=0;10>i;++i",
          "i=0;9>=i;++i",
          "i=0;i<=9;++i"
        ]
      }
    ],
    "explanation": "参考答案：第1空 int t；第2空 k=i；第3空 a[k]>a[j]；第4空 i=0;i<10;i++。"
  },
  {
    "id": "k132-s3-q2",
    "category": "程序填空",
    "source": "机考 132",
    "type": "programfill",
    "difficulty": 2,
    "prompt": "将十进制数转换成十六进制数。",
    "code": "#include <stdio.h>\n#include \"string.h\"\n\nc10_16(char p[],int b)\n{\n  int j,i=0;\n  while (【?】)\n  {\n    j=b%16;\n    if(j>=0&&j<=9)\n      【?】;\n    else p[i]=j+55;\n      b=b/16;\n    i++;\n  }\n  【?】;\n}\n\nmain ()\n{\n  int a,i;\n  char s[20];\n  printf(\"input a integer:\\n\");\n  scanf(\"%d\",&a);\n  c10_16(s,a);\n  for(【?】;i>=0;i--)\n    printf(\"%c\",s[i]);\n  printf(\"\\n\");\n}",
    "spaces": [
      {
        "label": "第1空",
        "acceptable": [
          "b>0",
          "0<b",
          "b!=0",
          "0!=b",
          "b"
        ]
      },
      {
        "label": "第2空",
        "acceptable": [
          "p[i]=j+'0'",
          "p[i]=j+48",
          "*(p+i)=j+'0'",
          "*(p+i)=j+48"
        ]
      },
      {
        "label": "第3空",
        "acceptable": [
          "p[i]='\\0'",
          "p[i]=0",
          "p[i]=NULL",
          "*(p+i)='\\0'",
          "*(p+i)=0",
          "*(p+i)=NULL"
        ]
      },
      {
        "label": "第4空",
        "acceptable": [
          "i=strlen(s)-1",
          "i=-1+strlen(s)"
        ]
      }
    ],
    "explanation": "参考答案：第1空 b>0；第2空 p[i]=j+'0'；第3空 p[i]='\\0'；第4空 i=strlen(s)-1。"
  },
  {
    "id": "k132-s4-q1",
    "category": "程序改错",
    "source": "机考 132",
    "type": "debug",
    "difficulty": 2,
    "prompt": "将 m（1≤m≤10）个字符串连接起来，组成一个新串，放\n入pt所指字符串中。\n例如：把3个串：\"abc\",\"CD\",\"EF\"串连起来，结果是\n\"The result is: abcCDEF\"。",
    "code": "#include <conio.h>\n#include <stdio.h>\n#include <string.h>\n\nvoid fun ( char str[][10], int m, char *pt )\n{\n  /**********FOUND**********/\n  int k, q, i\n  for ( k = 0; k < m; k++ )\n  {\n    q = strlen ( str [k] );\n    for (i=0; i<q; i++)\n      /**********FOUND**********/\n      pt[i] = str[k,i] ;\n    /**********FOUND**********/\n    pt = q ;\n    pt[0] = 0 ;\n  }\n}\n\nmain( )\n{\n  int m, h ;\n  char s[10][10], p[120] ;\n  printf( \"\\nPlease enter m:\" ) ;\n  scanf(\"%d\", &m) ; gets(s[0]) ;\n  printf( \"\\nPlease enter %d string:\\n\", m ) ;\n  for ( h = 0; h < m; h++ ) gets( s[h]) ;\n  fun(s, m, p) ;\n  printf( \"\\nThe result is : %s\\n\", p) ;\n}",
    "slots": [
      {
        "label": "第1处",
        "original": "int k, q, i",
        "acceptable": [
          "int k, q, i;"
        ]
      },
      {
        "label": "第2处",
        "original": "pt[i] = str[k,i] ;",
        "acceptable": [
          "pt[i] = str[k][i] ;"
        ]
      },
      {
        "label": "第3处",
        "original": "pt = q ;",
        "acceptable": [
          "pt += q ;",
          "pt=pt+q;"
        ]
      }
    ],
    "reference": "#include <conio.h>\n#include <stdio.h>\n#include <string.h>\n\nvoid fun ( char str[][10], int m, char *pt )\n{\n  /**********FOUND**********/\nint k, q, i;\n  for ( k = 0; k < m; k++ )\n  {\n    q = strlen ( str [k] );\n    for (i=0; i<q; i++)\n      /**********FOUND**********/\npt[i] = str[k][i] ;\n    /**********FOUND**********/\npt += q ;\n    pt[0] = 0 ;\n  }\n}\n\nmain( )\n{\n  int m, h ;\n  char s[10][10], p[120] ;\n  printf( \"\\nPlease enter m:\" ) ;\n  scanf(\"%d\", &m) ; gets(s[0]) ;\n  printf( \"\\nPlease enter %d string:\\n\", m ) ;\n  for ( h = 0; h < m; h++ ) gets( s[h]) ;\n  fun(s, m, p) ;\n  printf( \"\\nThe result is : %s\\n\", p) ;\n}",
    "explanation": "改正要点：第1处改为“int k, q, i;”；第2处改为“pt[i] = str[k][i] ;”；第3处改为“pt += q ;”。"
  },
  {
    "id": "k132-s4-q2",
    "category": "程序改错",
    "source": "机考 132",
    "type": "debug",
    "difficulty": 1,
    "prompt": "输入一个圆的半径，计算圆的周长和面积并输出。",
    "code": "#include<stdio.h>\n#define PI 3.1415926\n/**********FOUND**********/\nvoid maie()\n{\n  double r,l,s;\n  /**********FOUND**********/\n  scanf(\"%lf\",r);\n  l=2*PI*r;\n  s=PI*r*r;\n  printf(\"%6.2f,%6.2f\\n\",l,s);\n}",
    "slots": [
      {
        "label": "第1处",
        "original": "void maie()",
        "acceptable": [
          "void main()"
        ]
      },
      {
        "label": "第2处",
        "original": "scanf(\"%lf\",r);",
        "acceptable": [
          "scanf(\"%lf\",&r);",
          "scanf(\"%f\",&r);"
        ]
      }
    ],
    "reference": "#include<stdio.h>\n#define PI 3.1415926\n/**********FOUND**********/\nvoid main()\n{\n  double r,l,s;\n  /**********FOUND**********/\nscanf(\"%lf\",&r);\n  l=2*PI*r;\n  s=PI*r*r;\n  printf(\"%6.2f,%6.2f\\n\",l,s);\n}",
    "explanation": "改正要点：第1处改为“void main()”；第2处改为“scanf(\"%lf\",&r);”。"
  },
  {
    "id": "k132-s5-q1",
    "category": "综合编程",
    "source": "机考 132",
    "type": "coding",
    "difficulty": 2,
    "prompt": "求一个四位数的各位数字的立方和",
    "code": "#include <stdio.h>\nvoid wwjt();\n\nint fun(int n)\n{\n\n  /**********Program**********/\n\n\n\n\n\n\n  /**********  End  **********/\n\n}\n\nmain()\n{\n  int k;\n  k=fun(1234);\n  printf(\"k=%d\\n\",k);\n  wwjt();\n}\n\nvoid wwjt()\n{\n  FILE *IN,*OUT;\n  int iIN,iOUT,i;\n  IN=fopen(\"22.IN\",\"r\");\n  if(IN==NULL)\n  {\n    printf(\"Please Verify The Currernt Dir..it May Be Changed\");\n  }\n  OUT=fopen(\"22.out\",\"w\");\n  if(OUT==NULL)\n  {\n    printf(\"Please Verify The Current Dir.. it May Be Changed\");\n  }\n  for(i=0;i<10;i++)\n  {\n    fscanf(IN,\"%d\",&iIN);\n    iOUT=fun(iIN);\n    fprintf(OUT,\"%d\\n\",iOUT);\n  }\n  fclose(IN);\n  fclose(OUT);\n}",
    "reference": "int d,k,s=0;\nwhile (n>0)\n{d=n%10;\ns+=d*d*d;\nn/=10;\n}\nreturn s;",
    "explanation": "参考实现见参考答案。"
  },
  {
    "id": "k132-s5-q2",
    "category": "综合编程",
    "source": "机考 132",
    "type": "coding",
    "difficulty": 2,
    "prompt": "输入5个整数x，输出其中正整数的累加和sum与正整数的平均值ave，输入输出格式\n如以下示例。\n如输入：10  0  20  -5  31\n则输出：Sum=61, Average=20.3",
    "code": "#include <stdio.h>\nmain()\n{\n    int  i, x, n, sum;\n\n/**********Program**********/\n\n\n\n/**********  End  **********/\n}",
    "reference": "float  ave;\nsum = 0;\nn = 0;\nfor ( i=0; i<5; i++ )\n{\nscanf( \"%d\", &x );\nif ( x>0 )\n{\nsum += x;\nn++;\n}\n}\nave = (float)sum / n;\nprintf( \"Sum=%d, Average=%4.1f\\n\", sum, ave );",
    "explanation": "参考实现见参考答案。"
  },
  {
    "id": "k136-s1-q1",
    "category": "程序填空",
    "source": "机考 136",
    "type": "programfill",
    "difficulty": 2,
    "prompt": "计算并输出500以内最大的10个能被13或17整除的自然数之和。",
    "code": "#include <conio.h>\n#include <stdio.h>\nint fun(【?】 )\n{\n  int m=0,  mc=0;\n  while (k >= 2 && 【?】)\n  {\n    if (k%13 == 0 || 【?】)\n    {\n       m=m+k;\n       mc++;\n    }\n    k--;\n  }\n  【?】;\n}\nmain ( )\n{\n  printf(\"%d\\n\", fun (500));\n}",
    "spaces": [
      {
        "label": "第1空",
        "acceptable": [
          "int  k"
        ]
      },
      {
        "label": "第2空",
        "acceptable": [
          "mc < 10",
          "10 > mc",
          "mc <= 9",
          "9 >= mc",
          "mc<10",
          "mc< 10",
          "10>mc",
          "mc<=9",
          "9>=mc"
        ]
      },
      {
        "label": "第3空",
        "acceptable": [
          "k%17 == 0",
          "!(k%17)",
          "k/17*17==k",
          "k%17==0",
          "(k/17)*17==k",
          "((k/17)*17)==k"
        ]
      },
      {
        "label": "第4空",
        "acceptable": [
          "return m",
          "return (m)"
        ]
      }
    ],
    "explanation": "参考答案：第1空 int  k；第2空 mc < 10；第3空 k%17 == 0；第4空 return m。"
  },
  {
    "id": "k136-s1-q2",
    "category": "程序填空",
    "source": "机考 136",
    "type": "programfill",
    "difficulty": 2,
    "prompt": "计算一元二次方程的根。",
    "code": "#include <stdio.h>\n#include 【?】\nmain()\n{\n  double x1,x2,imagpart;\n  float a,b,c,disc,realpart;\n  scanf(\"%f%f%f\",&a,&b,&c);\n  printf(\"the equation\");\n  if(【?】<=1e-6)\n    printf(\"is not quadratic\\n\");\n  else\n    disc=b*b-4*a*c;\n  if(fabs(disc)<=1e-6)\n    printf(\"has two equal roots:%-8.4f\\n\",-b/(2*a));\n  else if(【?】)\n  {\n    x1=(-b+sqrt(disc))/(2*a);\n    x2=(-b-sqrt(disc))/(2*a);\n    printf(\"has distinct real roots:%8.4f and %.4f\\n\",x1,x2);\n  }\n  else\n  {\n    realpart=-b/(2*a);\n    imagpart=sqrt(-disc)/(2*a);\n    printf(\"has complex roots:\\n\");\n    printf(\"%8.4f=%.4fi\\n\",realpart,imagpart);\n    printf(\"%8.4f-%.4fi\\n\",realpart,imagpart);\n  }\n}",
    "spaces": [
      {
        "label": "第1空",
        "acceptable": [
          "<math.h>"
        ]
      },
      {
        "label": "第2空",
        "acceptable": [
          "fabs(a)"
        ]
      },
      {
        "label": "第3空",
        "acceptable": [
          "fabs(disc) > 1e-6",
          "1e-6<fabs(disc)"
        ]
      }
    ],
    "explanation": "参考答案：第1空 <math.h>；第2空 fabs(a)；第3空 fabs(disc) > 1e-6。"
  },
  {
    "id": "k136-s1-q3",
    "category": "程序填空",
    "source": "机考 136",
    "type": "programfill",
    "difficulty": 2,
    "prompt": "先将在字符串s中的字符按正序存放到t串中，然后把s中的\n字符按逆序连接到t串的后面。",
    "code": "#include <conio.h>\n#include <stdio.h>\n#include <string.h>\n\nvoid fun (char *s, char *t)\n{\n  int i, sl;\n  sl = 【?】;\n  for(i=0; i<sl; i++)\n    t[i] = s[i];\n  for (i=0; i<sl; i++)\n    t[sl+i] = 【?】;\n  t[sl+i]=【?】;\n}\n\nmain()\n{\n  char s[100], t[100];\n  printf(\"\\nPlease enter string s:\"); 【?】(\"%s\",s);\n  fun(s, t);\n  printf(\"The result is: %s\\n\", t);\n}",
    "spaces": [
      {
        "label": "第1空",
        "acceptable": [
          "strlen(s)"
        ]
      },
      {
        "label": "第2空",
        "acceptable": [
          "s[sl-i-1]"
        ]
      },
      {
        "label": "第3空",
        "acceptable": [
          "'\\0'",
          "0"
        ]
      },
      {
        "label": "第4空",
        "acceptable": [
          "scanf"
        ]
      }
    ],
    "explanation": "参考答案：第1空 strlen(s)；第2空 s[sl-i-1]；第3空 '\\0'；第4空 scanf。"
  },
  {
    "id": "k136-s2-q1",
    "category": "程序改错",
    "source": "机考 136",
    "type": "debug",
    "difficulty": 1,
    "prompt": "编写函数fun计算下列分段函数的值：\nx*x+x      x<0且x≠-3\nf(x)= x*x+5x     0≤x<10且x≠2及x≠3\nx*x+x-1      其它",
    "code": "#include <stdio.h>\n\ndouble fun(float x)\n{\n  /**********FOUND**********/\n  double y\n  /**********FOUND**********/\n  if (x<0 ||x!=-3.0)\n    y=x*x+x;\n  else if(x>=0 && x<10.0 && x!=2.0 && x!=3.0)\n    y=x*x+5*x;\n  else\n    y=x*x+x-1;\n  /**********FOUND**********/\n  return x;\n}\n\nmain()\n{\n  double f;\n  float x;\n  printf(\"input x=\");\n  scanf(\"%f\",&x);\n  f=fun(x);\n  printf(\"x=%f,f(x)=%f\\n\",x,f);\n\n}",
    "slots": [
      {
        "label": "第1处",
        "original": "double y",
        "acceptable": [
          "float y;"
        ]
      },
      {
        "label": "第2处",
        "original": "if (x<0 ||x!=-3.0)",
        "acceptable": [
          "if (x<0 && x!=-3.0)"
        ]
      },
      {
        "label": "第3处",
        "original": "return x;",
        "acceptable": [
          "return y;"
        ]
      }
    ],
    "reference": "#include <stdio.h>\n\ndouble fun(float x)\n{\n  /**********FOUND**********/\nfloat y;\n  /**********FOUND**********/\nif (x<0 && x!=-3.0)\n    y=x*x+x;\n  else if(x>=0 && x<10.0 && x!=2.0 && x!=3.0)\n    y=x*x+5*x;\n  else\n    y=x*x+x-1;\n  /**********FOUND**********/\nreturn y;\n}\n\nmain()\n{\n  double f;\n  float x;\n  printf(\"input x=\");\n  scanf(\"%f\",&x);\n  f=fun(x);\n  printf(\"x=%f,f(x)=%f\\n\",x,f);\n\n}",
    "explanation": "改正要点：第1处改为“float y;”；第2处改为“if (x<0 && x!=-3.0)”；第3处改为“return y;”。"
  },
  {
    "id": "k136-s2-q2",
    "category": "程序改错",
    "source": "机考 136",
    "type": "debug",
    "difficulty": 2,
    "prompt": "输入两个双精度数，函数返回它们的平方和的平方根值。\n例如：输入：22.936 和 14.121，输出为：y = 26.934415。",
    "code": "#include <stdio.h>\n#include <conio.h>\n#include <math.h>\n\n/**********FOUND**********/\n double fun (double *a, *b)\n{\n  double c;\n  /**********FOUND**********/\n  c = sqr(a*a + b*b);\n  /**********FOUND**********/\n  return *c;\n}\n\nmain ( )\n{\n  double a, b, y;\n  printf ( \"Enter a, b : \");\n  scanf (\"%lf%lf\", &a, &b );\n  y = fun (&a, &b);\n  printf (\"y = %f \\n\", y );\n}",
    "slots": [
      {
        "label": "第1处",
        "original": "double fun (double *a, *b)",
        "acceptable": [
          "double fun (double *a, double *b)"
        ]
      },
      {
        "label": "第2处",
        "original": "c = sqr(a*a + b*b);",
        "acceptable": [
          "c = sqrt(*a * *a + *b * *b);"
        ]
      },
      {
        "label": "第3处",
        "original": "return *c;",
        "acceptable": [
          "return c;"
        ]
      }
    ],
    "reference": "#include <stdio.h>\n#include <conio.h>\n#include <math.h>\n\n/**********FOUND**********/\ndouble fun (double *a, double *b)\n{\n  double c;\n  /**********FOUND**********/\nc = sqrt(*a * *a + *b * *b);\n  /**********FOUND**********/\nreturn c;\n}\n\nmain ( )\n{\n  double a, b, y;\n  printf ( \"Enter a, b : \");\n  scanf (\"%lf%lf\", &a, &b );\n  y = fun (&a, &b);\n  printf (\"y = %f \\n\", y );\n}",
    "explanation": "改正要点：第1处改为“double fun (double *a, double *b)”；第2处改为“c = sqrt(*a * *a + *b * *b);”；第3处改为“return c;”。"
  },
  {
    "id": "k136-s2-q3",
    "category": "程序改错",
    "source": "机考 136",
    "type": "debug",
    "difficulty": 1,
    "prompt": "编写函数fun计算下列分段函数的值：\nx*20      x<0且x≠-3\nf(x)= sin(x)     0≤x<10且x≠2及x≠3\nx*x+x-1      其它",
    "code": "#include <math.h>\n#include <stdio.h>\n\ndouble fun(double x)\n{\n  /**********FOUND**********/\n  double y\n  /**********FOUND**********/\n  if (x<0 || x!=-3.0)\n     y=x*20;\n  else if(x>=0 && x<10.0 && x!=2.0 && x!=3.0)\n     y=sin(x);\n  else\n     y=x*x+x-1;\n  /**********FOUND**********/\n  return x;\n}\n\nmain()\n{\n  double x,f;\n  printf(\"input x=\");\n  scanf(\"%f\",&x);\n  f=fun(x);\n  printf(\"x=%f,f(x)=%f\\n\",x,f);\n}",
    "slots": [
      {
        "label": "第1处",
        "original": "double y",
        "acceptable": [
          "double y;"
        ]
      },
      {
        "label": "第2处",
        "original": "if (x<0 || x!=-3.0)",
        "acceptable": [
          "if (x<0 && x!=-3.0)"
        ]
      },
      {
        "label": "第3处",
        "original": "return x;",
        "acceptable": [
          "return y;"
        ]
      }
    ],
    "reference": "#include <math.h>\n#include <stdio.h>\n\ndouble fun(double x)\n{\n  /**********FOUND**********/\ndouble y;\n  /**********FOUND**********/\nif (x<0 && x!=-3.0)\n     y=x*20;\n  else if(x>=0 && x<10.0 && x!=2.0 && x!=3.0)\n     y=sin(x);\n  else\n     y=x*x+x-1;\n  /**********FOUND**********/\nreturn y;\n}\n\nmain()\n{\n  double x,f;\n  printf(\"input x=\");\n  scanf(\"%f\",&x);\n  f=fun(x);\n  printf(\"x=%f,f(x)=%f\\n\",x,f);\n}",
    "explanation": "改正要点：第1处改为“double y;”；第2处改为“if (x<0 && x!=-3.0)”；第3处改为“return y;”。"
  },
  {
    "id": "k136-s3-q1",
    "category": "综合编程",
    "source": "机考 136",
    "type": "coding",
    "difficulty": 2,
    "prompt": "求一个四位数的各位数字的立方和",
    "code": "#include <stdio.h>\nvoid wwjt();\n\nint fun(int n)\n{\n\n  /**********Program**********/\n\n\n\n\n\n\n  /**********  End  **********/\n\n}\n\nmain()\n{\n  int k;\n  k=fun(1234);\n  printf(\"k=%d\\n\",k);\n  wwjt();\n}\n\nvoid wwjt()\n{\n  FILE *IN,*OUT;\n  int iIN,iOUT,i;\n  IN=fopen(\"22.IN\",\"r\");\n  if(IN==NULL)\n  {\n    printf(\"Please Verify The Currernt Dir..it May Be Changed\");\n  }\n  OUT=fopen(\"22.out\",\"w\");\n  if(OUT==NULL)\n  {\n    printf(\"Please Verify The Current Dir.. it May Be Changed\");\n  }\n  for(i=0;i<10;i++)\n  {\n    fscanf(IN,\"%d\",&iIN);\n    iOUT=fun(iIN);\n    fprintf(OUT,\"%d\\n\",iOUT);\n  }\n  fclose(IN);\n  fclose(OUT);\n}",
    "reference": "int d,k,s=0;\nwhile (n>0)\n{d=n%10;\ns+=d*d*d;\nn/=10;\n}\nreturn s;",
    "explanation": "参考实现见参考答案。"
  },
  {
    "id": "k136-s3-q2",
    "category": "综合编程",
    "source": "机考 136",
    "type": "coding",
    "difficulty": 2,
    "prompt": "调用函数fun判断一个三位数是否\"水仙花数\"。\n在main函数中从键盘输入一个三位数，并输\n出判断结果。请编写fun函数。\n说明：所谓\"水仙花数\"是指一3位数，其各位数字立方和\n等于该数本身。\n例如：153是一个水仙花数，因为153=1+125+27。",
    "code": "#include <stdio.h>\nvoid wwjt();\n\nint fun(int n)\n{\n\n  /**********Program**********/\n\n\n\n\n\n\n  /**********  End  **********/\n\n\n}\n\nmain()\n{\n  int n,flag;\n  scanf(\"%d\",&n);\n  flag=fun(n);\n  if(flag)\n    printf(\"%d 是水仙花数\\n\",n);\n  else\n    printf(\"%d 不是水仙花数\\n\",n);\n  wwjt();\n}\nvoid wwjt()\n{\n  FILE *IN,*OUT;\n  int iIN,i;\n  int iOUT;\n  IN=fopen(\"in.dat\",\"r\");\n  if(IN==NULL)\n  {\n    printf(\"Please Verify The Currernt Dir..it May Be Changed\");\n  }\n  OUT=fopen(\"out.dat\",\"w\");\n  if(OUT==NULL)\n  {\n    printf(\"Please Verify The Current Dir.. it May Be Changed\");\n  }\n  for(i=0;i<10;i++)\n  {\n    fscanf(IN,\"%d\",&iIN);\n    iOUT=fun(iIN);\n    fprintf(OUT,\"%d\\n\",iOUT);\n  }\n  fclose(IN);\n  fclose(OUT);\n}",
    "reference": "int bw,sw,gw;\nbw=n/100;sw=(n-bw*100)/10;gw=n%10;\nif(n==bw*bw*bw+sw*sw*sw+gw*gw*gw) return 1;\nelse return 0;",
    "explanation": "参考实现见参考答案。"
  },
  {
    "id": "k136-s3-q3",
    "category": "综合编程",
    "source": "机考 136",
    "type": "coding",
    "difficulty": 3,
    "prompt": "用辗转相除法求两个整数的最大公约数。",
    "code": "#include<stdio.h>\nvoid  wwjt();\n\nint gcd(int n,int m)\n{\n  /**********Program**********/\n\n\n\n\n\n\n  /**********  End  **********/\n}\n\nmain()\n{\n  int n,m,result;\n  scanf(\"%d%d\",&n,&m);\n  result=gcd(n,m);\n  printf(\"the gcd is %d\\n\",result);\n  wwjt();\n}\n\nvoid wwjt()\n{\n  FILE *IN,*OUT;\n  int m,n;\n  int i[2];\n  int o;\n  IN=fopen(\"in.dat\",\"r\");\n  if(IN==NULL)\n  {\n    printf(\"Read FILE Error\");\n  }\n  OUT=fopen(\"out.dat\",\"w\");\n  if(OUT==NULL)\n  {\n    printf(\"Write FILE Error\");\n  }\n  for(n=0;n<6;n++)\n  {\n    for(m=0;m<2;m++)\n    {\n      fscanf(IN,\"%d\",&i[m]);\n    }\n    o=gcd(i[0],i[1]);\n    fprintf(OUT,\"%d\\n\",o);\n  }\n  fclose(IN);\n  fclose(OUT);\n}",
    "reference": "int r,t;\nif(n<m) { t=n;n=m;m=t;}\nr=n%m;\nwhile(r!=0)\n{ n=m;m=r;r=n%m;}\nreturn(m);",
    "explanation": "参考实现见参考答案。"
  },
  {
    "id": "k136-s3-q4",
    "category": "综合编程",
    "source": "机考 136",
    "type": "coding",
    "difficulty": 2,
    "prompt": "对长度为7个字符的字符串，除首、尾字符外，将其\n余5个字符按降序排列。\n例如：原来的字符串为CEAedca,排序后输出为CedcEAa。",
    "code": "#include<stdio.h>\n#include<ctype.h>\n#include<conio.h>\nvoid  wwjt();\n\nvoid fun(char *s,int num)\n{\n  /**********Program**********/\n\n\n\n\n\n\n  /**********  End  **********/\n}\n\nmain()\n{\n  char s[10];\n  printf(\"输入7个字符的字符串:\");\n  gets(s);\n  fun(s,7);\n  printf(\"\\n%s\",s);\n  wwjt();\n}\n\nvoid wwjt()\n{\n\n  int i;\n  char a[100];\n  FILE *rf, *wf ;\n  rf = fopen(\"in.dat\", \"r\") ;\n  wf = fopen(\"out.dat\", \"w\") ;\n  for(i=0;i<3;i++)\n  {\n    fscanf(rf, \"%s\", &a);\n    fun(a,7);\n    fprintf(wf, \"%s\", a);\n    fprintf(wf, \"\\n\");\n  }\n\n  fclose(rf);\n  fclose(wf);\n}",
    "reference": "int i,j;\nchar t;\nfor(i=1;i<num-1;i++)\nfor(j=i+1;j<num-1;j++)\nif(s[i]<s[j])\n{ t=s[i];s[i]=s[j];s[j]=t;}",
    "explanation": "参考实现见参考答案。"
  },
  {
    "id": "k137-s1-q1",
    "category": "数组",
    "source": "机考 137",
    "type": "single",
    "difficulty": 2,
    "prompt": "以下不正确的定义语句是（）。",
    "options": [
      "double x[5]={2.0,4.0,6.0,8.0,10.0};",
      "int y[5]={0,1,3,5,7,9};",
      "char c1[]={'1','2','3','4','5'};",
      "char c2[]={'\\x10','\\xa','\\x8'};"
    ],
    "answer": 1,
    "explanation": "正确答案是 B。"
  },
  {
    "id": "k137-s1-q2",
    "category": "字符串",
    "source": "机考 137",
    "type": "single",
    "difficulty": 2,
    "prompt": "char a1[]=\"abc\",a2[80]=\"1234\";将a1串连接到a2串后面的语句是（）。",
    "options": [
      "strcat(a2,a1);",
      "strcpy(a2,a1);",
      "strcat(a1,a2);",
      "strcpy(a1,a2);"
    ],
    "answer": 0,
    "explanation": "正确答案是 A。"
  },
  {
    "id": "k137-s1-q3",
    "category": "数组",
    "source": "机考 137",
    "type": "single",
    "difficulty": 2,
    "prompt": "若有定义:int aa[ 8];则以下表达式中不能代表数组元aa[1]的\n地址的是（）。",
    "options": [
      "&aa[0]+1",
      "&aa[1]",
      "&aa[0]++",
      "aa+1"
    ],
    "answer": 2,
    "explanation": "正确答案是 C。"
  },
  {
    "id": "k137-s1-q4",
    "category": "数组",
    "source": "机考 137",
    "type": "single",
    "difficulty": 2,
    "prompt": "设有数组定义: char array [ ]=\"China\"; 则数组 array所占的\n空间为（）。",
    "options": [
      "4个字节",
      "5个字节",
      "6个字节",
      "7个字节"
    ],
    "answer": 2,
    "explanation": "正确答案是 C。"
  },
  {
    "id": "k137-s1-q5",
    "category": "数组",
    "source": "机考 137",
    "type": "single",
    "difficulty": 2,
    "prompt": "int a[10]; 给数组a的所有元素分别赋值为1、2、3、……的语句是（）。",
    "options": [
      "for(i=1;i<11;i++)a[i]=i;",
      "for(i=1;i<11;i++)a[i-1]=i;",
      "for(i=1;i<11;i++)a[i+1]=i;",
      "for(i=1;i<11;i++)a[0]=1;"
    ],
    "answer": 1,
    "explanation": "正确答案是 B。"
  },
  {
    "id": "k137-s1-q6",
    "category": "数组",
    "source": "机考 137",
    "type": "single",
    "difficulty": 2,
    "prompt": "下列定义数组的语句中正确的是（）。",
    "options": [
      "#define size 10\nchar str1[size],str2[size+2];",
      "char str[];",
      "int num['10'];",
      "int n=5;\nint a[n][n+2];"
    ],
    "answer": 0,
    "explanation": "正确答案是 A。"
  },
  {
    "id": "k137-s1-q7",
    "category": "指针",
    "source": "机考 137",
    "type": "single",
    "difficulty": 2,
    "prompt": "若二维数组a有m列,则在a[i][j]前的元素个数为（）。",
    "options": [
      "j*m+i",
      "i*m+j",
      "i*m+j-1",
      "i*m+j+1"
    ],
    "answer": 1,
    "explanation": "正确答案是 B。"
  },
  {
    "id": "k137-s1-q8",
    "category": "数组",
    "source": "机考 137",
    "type": "single",
    "difficulty": 2,
    "prompt": "若有说明 int a[3][4];则对a数组元素的正确引用是（）。",
    "options": [
      "a[2][4]",
      "a[1,3]",
      "a[1+1][0]",
      "a(2)(1)"
    ],
    "answer": 2,
    "explanation": "正确答案是 C。"
  },
  {
    "id": "k137-s1-q9",
    "category": "字符串",
    "source": "机考 137",
    "type": "single",
    "difficulty": 2,
    "prompt": "若char a[10];已正确定义，以下语句中不能从键盘上给a数组的\n所有元素输入值的语句是（）。",
    "options": [
      "gets(a);",
      "scanf(\"%s\",a);",
      "for(i=0;i<10;i++)a[i]=getchar();",
      "a=getchar();"
    ],
    "answer": 3,
    "explanation": "正确答案是 D。"
  },
  {
    "id": "k137-s1-q10",
    "category": "指针",
    "source": "机考 137",
    "type": "single",
    "difficulty": 2,
    "prompt": "若有int a[10]={0,1,2,3,4,5,6,7,8,9},*p=a;则输出结果不为5\n的语句为（）。",
    "options": [
      "printf(\"%d\",*(a+5));",
      "printf(\"%d\",p[5]);",
      "printf(\"%d\",*(p+5));",
      "printf(\"%d\",*p[5]);"
    ],
    "answer": 3,
    "explanation": "正确答案是 D。"
  },
  {
    "id": "k137-s2-q1",
    "category": "数组",
    "source": "机考 137",
    "type": "fill",
    "difficulty": 2,
    "prompt": "若有以下数组a,数组元素:a[0]~a[9],其值为  9  4  12  8  2  10  7  5  1  3\n该数组中下标最小的元素名字是【1】.",
    "accept": [
      "a[0]"
    ],
    "explanation": "可接受答案：a[0]。"
  },
  {
    "id": "k137-s2-q2",
    "category": "数组",
    "source": "机考 137",
    "type": "fill",
    "difficulty": 2,
    "prompt": "static int a[3][3]={{1,2,3},{4,5,6},{7,8,9}};其中a[1][2]的值为【1】.",
    "accept": [
      "6"
    ],
    "explanation": "可接受答案：6。"
  },
  {
    "id": "k137-s2-q3",
    "category": "数组",
    "source": "机考 137",
    "type": "fill",
    "difficulty": 2,
    "prompt": "C程序在执行过程中,不检查数组下标是否【1】.",
    "accept": [
      "越界"
    ],
    "explanation": "可接受答案：越界。"
  },
  {
    "id": "k137-s2-q4",
    "category": "字符串",
    "source": "机考 137",
    "type": "fill",
    "difficulty": 2,
    "prompt": "字符串的结束标志是【1】.",
    "accept": [
      "\\0",
      "'\\0'",
      "0"
    ],
    "explanation": "可接受答案：\\0 / '\\0' / 0。"
  },
  {
    "id": "k137-s2-q5",
    "category": "指针",
    "source": "机考 137",
    "type": "fill",
    "difficulty": 2,
    "prompt": "执行语句char s[3]=\"ab\",*p;p=3;*(p+2)的值是【1】.",
    "accept": [
      "\\0'"
    ],
    "explanation": "可接受答案：\\0'。"
  },
  {
    "id": "k137-s2-q6",
    "category": "数组",
    "source": "机考 137",
    "type": "fill",
    "difficulty": 2,
    "prompt": "C语言中,数组元素的下标下限为【1】.",
    "accept": [
      "0"
    ],
    "explanation": "可接受答案：0。"
  },
  {
    "id": "k137-s2-q7",
    "category": "数组",
    "source": "机考 137",
    "type": "fill",
    "difficulty": 2,
    "prompt": "若有定义:char s[ ]=\"china\"; 则Turbo C系统为数组s开辟【1】个字节的内存单元.",
    "accept": [
      "6"
    ],
    "explanation": "可接受答案：6。"
  },
  {
    "id": "k137-s2-q8",
    "category": "数组",
    "source": "机考 137",
    "type": "fill",
    "difficulty": 2,
    "prompt": "C语言中,数组名是一个不可变的【1】量,不能对它进行加减和赋值运算.",
    "accept": [
      "地址"
    ],
    "explanation": "可接受答案：地址。"
  },
  {
    "id": "k137-s2-q9",
    "category": "数据类型与表达式",
    "source": "机考 137",
    "type": "fill",
    "difficulty": 2,
    "prompt": "若有定义:char c='\\010'; 则变量C中包含的字符个数为【1】.",
    "accept": [
      "1"
    ],
    "explanation": "可接受答案：1。"
  },
  {
    "id": "k137-s2-q10",
    "category": "数组",
    "source": "机考 137",
    "type": "fill",
    "difficulty": 2,
    "prompt": "若有以下数组a,数组元素:a[0]~a[9],其值为  9  4  12  8  2  10  7  5  1  3\n该数组中下标最大的元素的值是【1】.",
    "accept": [
      "3"
    ],
    "explanation": "可接受答案：3。"
  },
  {
    "id": "k137-s3-q1",
    "category": "程序阅读",
    "source": "机考 137",
    "type": "reading",
    "difficulty": 2,
    "prompt": "下列程序实现判断一个三位数正整数是否是回文数。所谓回文数就是指该数的每一位从左到右和从右到左相同。例如121、252为回文数。",
    "code": "#include <stdio.h>\nvoid main( )\n{\nint i;\nint a,b;\nscanf(\"%d\",&i);\nif(   【1】    )\n{\na=i/100;\n【2】 ;\nif(a==b)\n{\nprintf(\"数值%d是回文数!\",i);\n}\nelse\n{\nprintf(\"数值%d不是回文数!\",i);\n}\n}\nelse\n{\nprintf(\"输入的值不是三位数正整数值！\");\n}\n}",
    "parts": [
      {
        "prompt": "空位【1】应填",
        "options": [
          "0<i/100<10",
          "1<=i/100&&i/100<=9",
          "b=i/10",
          "b=i%10",
          "b=i%100"
        ],
        "answer": 1
      },
      {
        "prompt": "空位【2】应填",
        "options": [
          "0<i/100<10",
          "1<=i/100&&i/100<=9",
          "b=i/10",
          "b=i%10",
          "b=i%100"
        ],
        "answer": 3
      }
    ],
    "explanation": "各小题答案：1.B，2.D。"
  },
  {
    "id": "k137-s3-q2",
    "category": "程序阅读",
    "source": "机考 137",
    "type": "reading",
    "difficulty": 2,
    "prompt": "从键盘输入5个整数的无序数列，将其按照从小到大的顺序排序。\n再从键盘输入一个整数x，将其插入此有序数列中，且数列仍然有序。",
    "code": "#include<stdio.h>\n#define N 5\nint main()\n{\nint num[①],i,j,flag,temp,x;\nprintf(\"Input %d numbers:\\n\",N);\nfor(i=0;i<N;i++)\nscanf(\"%d\",&num[i]);/*从键盘输入N个整数*/\nprintf(\"Input x:\\n\");\nscanf(\"%d\",&x);/*从键盘输入要插入的数x*/\nfor(j=1;②;j++)/*冒泡排序。N个数进行N-1轮比较*/\n{\nflag=0;/*在每一轮开始时，交换标记清零*/\nfor(i=0;③;i++)/*每一轮比较N-j次*/\nif(num[i]>num[i+1])/*若前面的数大于邻近的后面的数*/\n{\ntemp=num[i];\nnum[i]=④;\nnum[i+1]=temp;/*两个数交换*/\nflag=1;/*交换标记置1*/\n}\nif(flag==0)\nbreak;\n/*若一轮比较结束，没有数据交换，则排序已经完成，跳出循环*/\n}\nfor(i=0;i<N;i++)\nprintf(\"%d\\t\",num[i]);/*输出排序好的数据*/\nfor(i=0;i<N;i++)/*查找x要插入的位置i*/\nif(⑤)\nbreak;\nfor(j=N;j>i;j--)/*将位置i以后的数往后挪一个位置*/\nnum[j]=num[j-1];\nnum[i]=x;/*插入x*/\nputchar('\\n');/*输出回车以区分*/\nfor(i=0;i<N+1;i++)\nprintf(\"%d\\t\",num[i]);/*输出已经插入x的数据*/\nreturn 0;\n}",
    "parts": [
      {
        "prompt": "①处应填写的是",
        "options": [
          "N",
          "N+1",
          "N-1",
          "5"
        ],
        "answer": 1
      },
      {
        "prompt": "②处应填写的是",
        "options": [
          "j<=N-1",
          "j<N-1",
          "j>=N-1",
          "j>N-1"
        ],
        "answer": 0
      },
      {
        "prompt": "③处应填写的是",
        "options": [
          "i<=N-j",
          "i<N-j",
          "i>=N-j",
          "i>N-j"
        ],
        "answer": 1
      },
      {
        "prompt": "④处应填写的是",
        "options": [
          "temp",
          "num[i+1]",
          "flag",
          "i"
        ],
        "answer": 1
      },
      {
        "prompt": "⑤处应填写的是",
        "options": [
          "num[i]>=x",
          "num[i]<=x",
          "num[i]==x",
          "x"
        ],
        "answer": 0
      }
    ],
    "explanation": "各小题答案：1.B，2.A，3.B，4.B，5.A。"
  },
  {
    "id": "k137-s4-q1",
    "category": "程序改错",
    "source": "机考 137",
    "type": "debug",
    "difficulty": 3,
    "prompt": "求广义菲玻那契级数的第n项。广义菲玻那契级数的前n\n项为： 1，1，1，3，5，9，17，31，……\n项值通过函数值返回 main ( )函数。\n例如：若 n = 15，则应输出：The value is: 2209。",
    "code": "#include <conio.h>\n#include <stdio.h>\n\nlong fun ( int n )\n{\n  long a=1, b=1, c=1, d=1, k;\n  /**********FOUND**********/\n  for (k=4; k<n; k++)\n  {\n    d = a+b+c;\n    /**********FOUND**********/\n    a=b\n    b=c;\n    c=d;\n  }\n  /**********FOUND**********/\n  return k;\n}\n\nmain( )\n{\n  int n = 15;\n  printf( \"The value is: %ld\\n\", fun ( n ) );\n}",
    "slots": [
      {
        "label": "第1处",
        "original": "for (k=4; k<n; k++)",
        "acceptable": [
          "for (k=4; k<=n; k++)"
        ]
      },
      {
        "label": "第2处",
        "original": "a=b",
        "acceptable": [
          "a=b;"
        ]
      },
      {
        "label": "第3处",
        "original": "return k;",
        "acceptable": [
          "return d;"
        ]
      }
    ],
    "reference": "#include <conio.h>\n#include <stdio.h>\n\nlong fun ( int n )\n{\n  long a=1, b=1, c=1, d=1, k;\n  /**********FOUND**********/\nfor (k=4; k<=n; k++)\n  {\n    d = a+b+c;\n    /**********FOUND**********/\na=b;\n    b=c;\n    c=d;\n  }\n  /**********FOUND**********/\nreturn d;\n}\n\nmain( )\n{\n  int n = 15;\n  printf( \"The value is: %ld\\n\", fun ( n ) );\n}",
    "explanation": "改正要点：第1处改为“for (k=4; k<=n; k++)”；第2处改为“a=b;”；第3处改为“return d;”。"
  },
  {
    "id": "k137-s4-q2",
    "category": "程序改错",
    "source": "机考 137",
    "type": "debug",
    "difficulty": 2,
    "prompt": "输入10个整数给数组score，计算数组score中所有元素的平均值并输出。",
    "code": "#include <stdio.h>\nvoid main( )\n{\n  int score[10],i,sum=0;\n  double aver ;\n  printf(\"请输入10个整数:\\n\");\n  for(i=0;i<10;i++)\n  /***********FOUND***********/\n    scanf(\"%d\",score);\n  printf(\"\\n\");\n  /***********FOUND***********/\n  sum=0;\n  for(i=1;i<10;i++)\n    sum=sum+score[i];\n  aver=sum/10.0;\n  printf(\"平均值是：%5.2f\\n\",aver);\n}",
    "slots": [
      {
        "label": "第1处",
        "original": "scanf(\"%d\",score);",
        "acceptable": [
          "scanf(\"%d\",&score[i]);",
          "scanf(\"%d\",score+i);"
        ]
      },
      {
        "label": "第2处",
        "original": "sum=0;",
        "acceptable": [
          "sum=score[0];",
          "sum=*(score+0);",
          "sum=*score;"
        ]
      }
    ],
    "reference": "#include <stdio.h>\nvoid main( )\n{\n  int score[10],i,sum=0;\n  double aver ;\n  printf(\"请输入10个整数:\\n\");\n  for(i=0;i<10;i++)\n  /***********FOUND***********/\nscanf(\"%d\",&score[i]);\n  printf(\"\\n\");\n  /***********FOUND***********/\nsum=score[0];\n  for(i=1;i<10;i++)\n    sum=sum+score[i];\n  aver=sum/10.0;\n  printf(\"平均值是：%5.2f\\n\",aver);\n}",
    "explanation": "改正要点：第1处改为“scanf(\"%d\",&score[i]);”；第2处改为“sum=score[0];”。"
  },
  {
    "id": "k137-s5-q1",
    "category": "综合编程",
    "source": "机考 137",
    "type": "coding",
    "difficulty": 3,
    "prompt": "学生记录由学号和成绩组成，N名学生的数据已放入主函数中的结构体数组中，请\n编写函数fun，其功能是：把分数最低的学生数据放入b所指的数组中，注意：分数\n最低的学生可能不止一个，函数返回分数最低的学生人数。",
    "code": "#include <stdio.h>\n\n#define   N   16\n\n\ntypedef  struct\n{\n        char  num[10];\n        int   s;\n} STREC;\nint  fun( STREC  *a, STREC *b )\n{\n/**********Program**********/\n\n\n\n\n\n/**********  End  **********/\n}\n\nvoid main()\n{\n        STREC  s[N]={{\"GA05\",85},{\"GA03\",76},{\"GA02\",69},{\"GA04\",85},\n                {\"GA01\",91},{\"GA07\",72},{\"GA08\",64},{\"GA06\",87},\n                {\"GA015\",85},{\"GA013\",91},{\"GA012\",64},{\"GA014\",91},\n                {\"GA011\",91},{\"GA017\",64},{\"GA018\",64},{\"GA016\",72}};\n        STREC  h[N];\n        int  i,n;\n        n=fun( s,h );\n        printf(\"The %d lowest score :\\n\",n);\n        for(i=0;i<n; i++)\n                printf(\"%s  %4d\\n\",h[i].num,h[i].s);\n        printf(\"\\n\");\n\n}",
    "reference": "int i,j=0,min=a[0].s;\nfor(i=0;i<N;i++)\nif(min>a[i].s)\nmin=a[i].s;    /*找出最小值*/\nfor(i=0;i<N;i++)\nif(min==a[i].s)\nb[j++]=a[i];  /*找出成绩与min相等的学生的记录，存入结构体b中*/\nreturn j;",
    "explanation": "参考实现见参考答案。"
  },
  {
    "id": "k137-s5-q2",
    "category": "综合编程",
    "source": "机考 137",
    "type": "coding",
    "difficulty": 3,
    "prompt": "主函数main()的char s[]中为测试数据，保存了形如\n\"  59,63  83,85   94,74  100,80  99,95   77,81 \"字符\n串。将字符串中类似\"59,63\"这样的子串视为一个学生的语文\n和数学成绩，将其转换为整数59和63，其中59为语文成绩，\n63为数学成绩。将这两个成绩分别保存在二维数组score的第\n一列和第二列。并根据总成绩和语文成绩的大小，对score数\n组进行降序排序。\n编写函数：\n1.编写函数int abstract(char s[],int score[][2])，将s\n字符串中类似\"59,63\"这样的子串转换成两个整数，分别存放\n在score数组第一列和第二列，函数返回这样的子串个数(即\n学生的人数)。\n2.编写函数void sort(int score[][2],int n)，对score数\n组中n个成绩进行降序排序，排序依据是:先按总成绩降序排\n序，如总成绩相同,则再按语文成绩降序排序。",
    "code": "#include<stdio.h>\n#include<ctype.h>\n#include<stdlib.h>\n#include<conio.h>\nint abstract(char s[],int score[][2])\n{\n/**********Program**********/\n\n\n\n\n/**********  End  **********/\n}\nvoid sort(int score[][2],int n)\n{\n/**********Program**********/\n\n\n\n\n/**********  End  **********/\n}\nint main(){\n    char s[]=\"  59,63  83,85   94,74  100,80  99,95   77,81 \";\n    int score[10][2],i,n;\n    FILE *fp;\n\n    if((fp=fopen(\"DATA.TXT\",\"w\"))==NULL)\n    {\n        printf(\"File open error\\n\");\n        exit(0);\n    }\n    n=abstract(s,score);\n    sort(score,n);\n    for(i=0;i<n;i++){\n        printf(\"%5d%5d%5d\\n\",score[i][0],score[i][1],score[i][0]+score[i][1]);\n        fprintf(fp,\"%5d%5d%5d\\n\",score[i][0],score[i][1],score[i][0]+score[i][1]);\n    }\n    printf(\"\\n\");\n    fprintf(fp,\"\\n\");\n    fclose(fp);\n    return 0;\n}",
    "reference": "int i,k,sum;\nfor(k=i=0;s[i];i++)\n{\nif(isdigit(s[i]))\n{\nsum=0;\nfor(;isdigit(s[i]);i++)\nsum=sum*10+s[i]-'0';\nif(s[i]==',')\nscore[k][0]=sum;\nelse\nscore[k++][1]=sum;\n}\n}\nreturn k;\nint i,j,t;\nint s1,s2;\nfor(i=0;i<n-1;i++)\nfor(j=0;j<n-1-i;j++)\n{\ns1=score[j][0]+score[j][1];\ns2=score[j+1][0]+score[j+1][1];\nif(s1<s2 || s1==s2 && score[j][0]<score[j+1][0])\n{\nt=score[j][0];score[j][0]=score[j+1][0];score[j+1][0]=t;\nt=score[j][1];score[j][1]=score[j+1][1];score[j+1][1]=t;\n}\n}",
    "explanation": "参考实现见参考答案。"
  },
  {
    "id": "k138-s1-q1",
    "category": "程序填空",
    "source": "机考 138",
    "type": "programfill",
    "difficulty": 2,
    "prompt": "计算某日是当年的第几天。",
    "code": "#include <stdio.h>\n\nstruct\n{\n  int year;\n  int month;\n  int day;\n}data;    /* 定义一个结构并声明对象为data */\n\nvoid main()\n{\n  int days;\n  printf(\"请输入日期(年,月,日)：\");\n  scanf(\"%d, %d, %d\", &data.year, &data.month, &data.day);\n  switch(data.month)\n  {\n    case 1:days = data.day;\n           break;\n    case 2:days = data.day+【?】;\n           break;\n    case 3:days = data.day+59;\n           break;\n    case 4:days = data.day+90;\n           break;\n    case 5:days = data.day+【?】;\n           break;\n    case 6:days = data.day+151;\n           break;\n    case 7:days = data.day+181;\n           break;\n    case 8:days = data.day+212;\n           break;\n    case 9:days = data.day+243;\n           break;\n   case 10:days = data.day+273;\n           break;\n   case 11:days = data.day+304;\n           break;\n   case 12:days = data.day+334;\n           break;\n  }\n  if(data.year%4==0&&data.year%100!=0【?】data.year%400==0)\n    if(data.month>=3)\n      days =【?】;\n  printf(\"%d月%d日是%d年的第%d天.\\n\", data.month, data.day, data.year, days);\n}",
    "spaces": [
      {
        "label": "第1空",
        "acceptable": [
          "31"
        ]
      },
      {
        "label": "第2空",
        "acceptable": [
          "120"
        ]
      },
      {
        "label": "第3空",
        "acceptable": [
          "||"
        ]
      },
      {
        "label": "第4空",
        "acceptable": [
          "days + 1",
          "1+days",
          "++days"
        ]
      }
    ],
    "explanation": "参考答案：第1空 31；第2空 120；第3空 ||；第4空 days + 1。"
  },
  {
    "id": "k138-s1-q2",
    "category": "程序填空",
    "source": "机考 138",
    "type": "programfill",
    "difficulty": 1,
    "prompt": "计算S=1+3+5+7+…+999的和。结果如样张所示。",
    "code": "#include<stdio.h>\nvoid main()\n{\n    int i,s;\n    i=1;\n    s=0;\n    while(【?】)\n    {\n        【?】;\n        i=【?】;\n    }\n    printf(\"s=%d\\n\",s);\n}",
    "spaces": [
      {
        "label": "第1空",
        "acceptable": [
          "i<=999",
          "i<1000",
          "999>=i",
          "1000>i"
        ]
      },
      {
        "label": "第2空",
        "acceptable": [
          "s=s+i",
          "s+=i",
          "s=i+s"
        ]
      },
      {
        "label": "第3空",
        "acceptable": [
          "i+2"
        ]
      }
    ],
    "explanation": "参考答案：第1空 i<=999；第2空 s=s+i；第3空 i+2。"
  },
  {
    "id": "k138-s1-q3",
    "category": "程序填空",
    "source": "机考 138",
    "type": "programfill",
    "difficulty": 2,
    "prompt": "下面程序输出数组中最大值，由s 指针指向该元素，则在if\n语句中判断表达式应该是什么，请填空。",
    "code": "#include<stdio.h>\nmain()\n{  int a[10]={6,7,2,9,1,10,5,8,4,3},*p,*s;\n   for(p=a,s=a;p-a<10;p++)\n     if  (【?】)\n         s=p;\n   printf(\"The max:%d\",【?】);  }",
    "spaces": [
      {
        "label": "第1空",
        "acceptable": [
          "*p>*s",
          "*s<*p"
        ]
      },
      {
        "label": "第2空",
        "acceptable": [
          "*s"
        ]
      }
    ],
    "explanation": "参考答案：第1空 *p>*s；第2空 *s。"
  },
  {
    "id": "k138-s2-q1",
    "category": "程序改错",
    "source": "机考 138",
    "type": "debug",
    "difficulty": 1,
    "prompt": "输入一行字符，分别统计出其中英文字母、空格、数字和\n其它字符的个数。",
    "code": "#include <stdio.h>\n\nmain()\n{\n  char c;\n  int letters=0,space=0,digit=0,others=0;\n  printf(\"please input some characters\\n\");\n  /**********FOUND**********/\n  while((c=getchar())=='\\n')\n  {\n    /**********FOUND**********/\n    if(c>='a'&&c<='z'&&c>='A'&&c<='Z')\n      letters++;\n    /**********FOUND**********/\n    else if(c=!' ')\n      space++;\n    else if(c>='0'&&c<='9')\n      digit++;\n    else\n      others++;\n  }\n  printf(\"all in all:char=%d space=%d digit=%d others=%d\\n\",letters,\n  space,digit,others);\n}",
    "slots": [
      {
        "label": "第1处",
        "original": "while((c=getchar())=='\\n')",
        "acceptable": [
          "while((c=getchar())!='\\n')"
        ]
      },
      {
        "label": "第2处",
        "original": "if(c>='a'&&c<='z'&&c>='A'&&c<='Z')",
        "acceptable": [
          "if(c>='a'&&c<='z'||c>='A'&&c<='Z')",
          "if(c<='z'&&c>='a'||c>='A'&&c<='Z')"
        ]
      },
      {
        "label": "第3处",
        "original": "else if(c=!' ')",
        "acceptable": [
          "else if(c==' ')"
        ]
      }
    ],
    "reference": "#include <stdio.h>\n\nmain()\n{\n  char c;\n  int letters=0,space=0,digit=0,others=0;\n  printf(\"please input some characters\\n\");\n  /**********FOUND**********/\nwhile((c=getchar())!='\\n')\n  {\n    /**********FOUND**********/\nif(c>='a'&&c<='z'||c>='A'&&c<='Z')\n      letters++;\n    /**********FOUND**********/\nelse if(c==' ')\n      space++;\n    else if(c>='0'&&c<='9')\n      digit++;\n    else\n      others++;\n  }\n  printf(\"all in all:char=%d space=%d digit=%d others=%d\\n\",letters,\n  space,digit,others);\n}",
    "explanation": "改正要点：第1处改为“while((c=getchar())!='\\n')”；第2处改为“if(c>='a'&&c<='z'||c>='A'&&c<='Z')”；第3处改为“else if(c==' ')”。"
  },
  {
    "id": "k138-s2-q2",
    "category": "程序改错",
    "source": "机考 138",
    "type": "debug",
    "difficulty": 1,
    "prompt": "输入一个圆的半径，计算圆的周长和面积并输出。",
    "code": "#include<stdio.h>\n#define PI 3.1415926\n/**********FOUND**********/\nvoid maie()\n{\n  double r,l,s;\n  /**********FOUND**********/\n  scanf(\"%lf\",r);\n  l=2*PI*r;\n  s=PI*r*r;\n  printf(\"%6.2f,%6.2f\\n\",l,s);\n}",
    "slots": [
      {
        "label": "第1处",
        "original": "void maie()",
        "acceptable": [
          "void main()"
        ]
      },
      {
        "label": "第2处",
        "original": "scanf(\"%lf\",r);",
        "acceptable": [
          "scanf(\"%lf\",&r);",
          "scanf(\"%f\",&r);"
        ]
      }
    ],
    "reference": "#include<stdio.h>\n#define PI 3.1415926\n/**********FOUND**********/\nvoid main()\n{\n  double r,l,s;\n  /**********FOUND**********/\nscanf(\"%lf\",&r);\n  l=2*PI*r;\n  s=PI*r*r;\n  printf(\"%6.2f,%6.2f\\n\",l,s);\n}",
    "explanation": "改正要点：第1处改为“void main()”；第2处改为“scanf(\"%lf\",&r);”。"
  },
  {
    "id": "k138-s2-q3",
    "category": "程序改错",
    "source": "机考 138",
    "type": "debug",
    "difficulty": 1,
    "prompt": "编写一个程序模拟袖珍计算器的加、减、乘、除四则运算。\n例如：输入3+5＝或5－2＝或3*4＝或4/2＝，求表达式结果。",
    "code": "#include<stdio.h>\n\nvoid main()\n{\n  float x,y;\n  char operate1;\n  printf(\"Arithmetic expression\\n\");\n  /**********FOUND**********/\n  scanf(\"%f\",x);\n  /**********FOUND**********/\n  while((operate1==getchar())!='=')\n  {\n    printf(\"result=\");\n    scanf(\"%f\",&y);\n    /**********FOUND**********/\n    switch(y)\n    {\n      case '+':\n               x+=y;\n               break;\n     case '-':\n               x-=y;\n               break;\n     case '*':\n               x*=y;\n               break;\n     case '/':\n               x/=y;\n               break;\n    }\n  }\n  printf(\"%f\",x);\n}",
    "slots": [
      {
        "label": "第1处",
        "original": "scanf(\"%f\",x);",
        "acceptable": [
          "scanf(\"%f\",&x);"
        ]
      },
      {
        "label": "第2处",
        "original": "while((operate1==getchar())!='=')",
        "acceptable": [
          "while((operate1=getchar())!='=')"
        ]
      },
      {
        "label": "第3处",
        "original": "switch(y)",
        "acceptable": [
          "switch(operate1)"
        ]
      }
    ],
    "reference": "#include<stdio.h>\n\nvoid main()\n{\n  float x,y;\n  char operate1;\n  printf(\"Arithmetic expression\\n\");\n  /**********FOUND**********/\nscanf(\"%f\",&x);\n  /**********FOUND**********/\nwhile((operate1=getchar())!='=')\n  {\n    printf(\"result=\");\n    scanf(\"%f\",&y);\n    /**********FOUND**********/\nswitch(operate1)\n    {\n      case '+':\n               x+=y;\n               break;\n     case '-':\n               x-=y;\n               break;\n     case '*':\n               x*=y;\n               break;\n     case '/':\n               x/=y;\n               break;\n    }\n  }\n  printf(\"%f\",x);\n}",
    "explanation": "改正要点：第1处改为“scanf(\"%f\",&x);”；第2处改为“while((operate1=getchar())!='=')”；第3处改为“switch(operate1)”。"
  },
  {
    "id": "k138-s3-q1",
    "category": "综合编程",
    "source": "机考 138",
    "type": "coding",
    "difficulty": 3,
    "prompt": "求一分数序列2/1，3/2，5/3，8/5，13/8，21/13…\n的前n项之和。\n说明：每一分数的分母是前两项的分母之和，每一分数的\n分子是前两项的分子之和\n例如：求前20项之和的值为32.660259。",
    "code": "#include <stdio.h>\nvoid  wwjt();\n\nfloat fun(int n)\n{\n\n  /**********Program**********/\n\n\n\n\n\n\n  /**********  End  **********/\n\n}\n\nmain()\n{\n  float y;\n  y=fun(20);\n  printf(\"y=%f\\n\",y);\n  wwjt();\n}\n\nvoid wwjt()\n{\n  FILE *IN,*OUT;\n  int iIN,i;\n  float fOUT;\n  IN=fopen(\"in.dat\",\"r\");\n  if(IN==NULL)\n  {\n    printf(\"Please Verify The Currernt Dir..it May Be Changed\");\n  }\n  OUT=fopen(\"out.dat\",\"w\");\n  if(OUT==NULL)\n  {\n    printf(\"Please Verify The Current Dir.. it May Be Changed\");\n  }\n  for(i=0;i<5;i++)\n  {\n    fscanf(IN,\"%d\",&iIN);\n    fOUT=fun(iIN);\n    fprintf(OUT,\"%f\\n\",fOUT);\n  }\n  fclose(IN);\n  fclose(OUT);\n}",
    "reference": "int i;\nfloat f1=1,f2=1,f3,s=0;\nfor(i=1;i<=n;i++)\n{f3=f1+f2;\nf1=f2;\nf2=f3;\ns=s+f2/f1;\n}\nreturn s;",
    "explanation": "参考实现见参考答案。"
  },
  {
    "id": "k138-s3-q2",
    "category": "综合编程",
    "source": "机考 138",
    "type": "coding",
    "difficulty": 3,
    "prompt": "主函数main()中由数字与字母组成的字符串s和t为测试数据，程\n序首先将未在字符串s中出现、而在字符串t中出现的字符，生成\n一个新的字符串a；然后计算字符串a中所有数字子串对应的整数，\n找出其平方数中有连续的三位数字就是该数本身的整数。\n例如：当s=\"AB148\"，t=\"E250A148C259G376\"时，字符串a为\n\"E250C259G376\"。a中数字子串\"250\"，其对应整数平方数为\n62500，250便是所要找的一个满足条件的整数。\n编写程序：\n1. 编写函数void GenStr(char s[],char t[],char a[])，将未在\n字符串s中出现、而在字符串t中出现的字符保存在字符数组a中。\n2. 编写函数int Calculate(char a[],int b[]),计算字符串a中数\n字子串，按上述要求找出所要的整数，结果保存在整数数组b中，\n函数返回整数个数。",
    "code": "#include<stdio.h>\n#include<stdlib.h>\n#include<conio.h>\n#include<ctype.h>\n#include<string.h>\n#define N 80\n\nvoid  GenStr(char s[],char t[],char a[])\n{\n/**********Program**********/\n\n\n\n\n/**********  End  **********/\n}\n\nint Calculate(char a[],int b[])\n{\n/**********Program**********/\n\n\n\n\n/**********  End  **********/\n}\n\nint main()\n{\n    char s[]=\"AB148\";\n    char t[]=\"E250A148C259G376\";\n    char a[N];\n    int b[N]={0};\n    int num=0,i=0;\n\n    FILE *fp;\n    if((fp=fopen(\"DATA.TXT\",\"w\"))==NULL)\n    {\n        printf(\"File open error\\n\");\n        exit(0);\n    }\n\n    GenStr(s,t,a);\n    printf(\"The string a is: %s\\n\",a);\n    fprintf(fp,\"The string is: %s\\n\",a);\n\n    num=Calculate(a,b);\n    printf(\"The integer list is: \");\n    fprintf(fp,\"The integer list is: \");\n    for(i=0;i<num;i++)\n    {\n        printf(\"%d \",b[i]);\n        fprintf(fp,\"%d \",b[i]);\n    }\n\n    printf(\"\\n\");\n    fprintf(fp,\"\\n\");\n\n    fclose(fp);\n    getch();\n    return 0;\n}",
    "reference": "void  GenStr(char s[],char t[],char a[])\n{\nint i=0,j=0,num=0;\nint sameflag=0;\nwhile(t[i])\n{\nsameflag=0;\nj=0;\nwhile(s[j])\n{\nif(t[i]==s[j])\n{\nsameflag=1;\nbreak;\n}\nj++;\n}\nif(!sameflag)\n{\na[num]=t[i];\nnum++;\n}\ni++;\n}\na[num]='\\0';\n}\nint  Calculcate(char a[],int b[ ])\n{\nint i=0,num=0;\nlong n=0,sum=0;\nwhile(a[i])\n{\nif('0'<=a[i] && a[i]<='9')\n{\nsum=0;\nn=0;\nwhile('0'<=a[i] && a[i]<='9')\n{\nsum=sum*10 + a[i] -'0';\ni++;\n}\nn=sum*sum;\nwhile(n>=sum)\n{\nif(n%1000==sum)\nbreak;\nn=n/10;\n}\nif(n>=sum)\n{\nb[num++]=sum;\n}\n}\nelse\n{\ni++;\n}\n}\nreturn num;\n}",
    "explanation": "参考实现见参考答案。"
  },
  {
    "id": "k138-s3-q3",
    "category": "综合编程",
    "source": "机考 138",
    "type": "coding",
    "difficulty": 2,
    "prompt": "下面程序的功能是求1000以内的所有完全数。说明：一个数如果恰好等于它的因子\n之和（除自身外），则称该数为完全数。例如：6＝1+2+3，则6是完数。\n程序运行结果为：\n6    28    496",
    "code": "#include <stdio.h>\nvoid main()\n{\n    int a,i,m;\n    for(a=1;a<=1000;a++)\n    {\n        /**********Program**********/\n\n\n\n\n\n        /**********  End  **********/\n    }\n        printf(\"\\n\");\n}",
    "reference": "m=0;\nfor(i=1;i<=a/2;i++)\nif(!(a%i))\nm=m+i;\nif(m==a)  printf(\"%4d\",a);",
    "explanation": "参考实现见参考答案。"
  },
  {
    "id": "k138-s3-q4",
    "category": "综合编程",
    "source": "机考 138",
    "type": "coding",
    "difficulty": 1,
    "prompt": "下面程序的功能是输入一个正整数，求该数各位上的数字之和。\n样例：\n若输入：2314\n则输出：s=10",
    "code": "#include<stdio.h>\nvoid main()\n{\n    int i,n,s=0;\n    scanf(\"%d\",&n);\n    /**********Program**********/\n\n\n\n\n\n\n    /**********  End  **********/\n    printf(\"s=%d\\n\",s);\n}",
    "reference": "while(n)\n{\ns=s+n%10;\nn=n/10;\n}",
    "explanation": "参考实现见参考答案。"
  },
  {
    "id": "k139-s1-q1",
    "category": "程序填空",
    "source": "机考 139",
    "type": "programfill",
    "difficulty": 3,
    "prompt": "不用第三个变量，实现两个数的对调操作。",
    "code": "#include <stdio.h>\nmain()\n{\n  int a,b;\n  scanf(\"%d %d\",&a,&b);\n  printf(\"a=%d,b=%d\\n\",a,b);\n  a= 【?】 ;\n  b= 【?】 ;\n  a= 【?】 ;\n  printf(\"a=%d,b=%d\\n\",a,b);\n}",
    "spaces": [
      {
        "label": "第1空",
        "acceptable": [
          "a+b"
        ]
      },
      {
        "label": "第2空",
        "acceptable": [
          "a-b"
        ]
      },
      {
        "label": "第3空",
        "acceptable": [
          "a-b"
        ]
      }
    ],
    "explanation": "参考答案：第1空 a+b；第2空 a-b；第3空 a-b。"
  },
  {
    "id": "k139-s1-q2",
    "category": "程序填空",
    "source": "机考 139",
    "type": "programfill",
    "difficulty": 2,
    "prompt": "统计一个字符串中的字母、数字、空格和其它字符的个数并输出。",
    "code": "#include <stdio.h>\n\nvoid fun(char s[],int b[])\n{\n  int i;\n  for (i=0;s[i]!='\\0';i++)\n  if ('a'<=s[i]&&s[i]<='z'||'A'<=s[i]&&s[i]<='Z')\n    b[0]++;            //字母个数\n  else if (【?】)\n    b[1]++;            //数字字符个数\n  else if (【?】 )\n    b[2]++;            //空格个数\n      else\n        b[3]++;        //其它字符个数\n}\n\nmain ()\n{\n  char s1[80];\n  int a[4]={0};  //存储各种字符个数\n  【?】;\n  gets(s1);\n  【?】;     //函数调用\n  for(k=0;k<4;k++)\n    printf(\"%4d\",a[k]);\n}",
    "spaces": [
      {
        "label": "第1空",
        "acceptable": [
          "'0'<=s[i]&&s[i]<='9'",
          "s[i]>='0'&&s[i]<='9'",
          "'0'<=s[i]&&'9'>=s[i]",
          "s[i]>='0'&&'9'>=s[i]",
          "48<=s[i]&&s[i]<=57",
          "s[i]>=48&&s[i]<=57",
          "48<=s[i]&&57>=s[i]",
          "s[i]>=48&&57>=s[i]",
          "!(s[i]<48||s[i]>57)",
          "!(s[i]<'0'||s[i]>'9')"
        ]
      },
      {
        "label": "第2空",
        "acceptable": [
          "s[i]==' '",
          "s[i]==32"
        ]
      },
      {
        "label": "第3空",
        "acceptable": [
          "int k",
          "int k=0"
        ]
      },
      {
        "label": "第4空",
        "acceptable": [
          "fun(s1,a)"
        ]
      }
    ],
    "explanation": "参考答案：第1空 '0'<=s[i]&&s[i]<='9'；第2空 s[i]==' '；第3空 int k；第4空 fun(s1,a)。"
  },
  {
    "id": "k139-s1-q3",
    "category": "程序填空",
    "source": "机考 139",
    "type": "programfill",
    "difficulty": 2,
    "prompt": "用条件编译方法实现以下功能。输入一行电报文字,可以任\n选两种方式输出，一种为原文输出；另一种将字母变成下\n一个字母（如a变成b，C变成D，其他字符不变）输出。",
    "code": "#include <stdio.h>\n#define CHANGE\nmain()\n{\n  char str[80],【?】=str;\n  printf(\"input string:\");\n  gets【?】;\n  printf(\"Output string:\");\n  #ifdef CHANGE\n    for(;*s!='\\0';s++)\n    {\n      if(*s>='a'&&*s<='z'||*s>='A'&&*s<='Z')\n      {\n        (*s)++;\n        if(*s>'Z'&&*s<'Z'+2)\n          【?】;\n        if(*s>'z')\n          *s=【?】;\n       }\n     }\n     printf(\"%s\\n\",str);\n  #else\n    printf(\"%s\\n\",str);\n  #endif\n}",
    "spaces": [
      {
        "label": "第1空",
        "acceptable": [
          "*s"
        ]
      },
      {
        "label": "第2空",
        "acceptable": [
          "(str)",
          "(s)"
        ]
      },
      {
        "label": "第3空",
        "acceptable": [
          "*s='A'"
        ]
      },
      {
        "label": "第4空",
        "acceptable": [
          "'a'"
        ]
      }
    ],
    "explanation": "参考答案：第1空 *s；第2空 (str)；第3空 *s='A'；第4空 'a'。"
  },
  {
    "id": "k139-s2-q1",
    "category": "程序改错",
    "source": "机考 139",
    "type": "debug",
    "difficulty": 2,
    "prompt": "将长整型数中每一位上为奇数的数依次取出，构成一个新\n数放在t中。高位仍在高位，低位仍在低位。\n例如：当s中的数为：87653142时，t中的数为： 7531。",
    "code": "#include <conio.h>\n#include <stdio.h>\nvoid fun (long s, long *t)\n{\n  int d;\n  long sl=1;\n/**********FOUND**********/\n  t = 0;\n  while ( s > 0)\n  {\n    d = s%10;\n    /**********FOUND**********/\n    if (d%2 == 0)\n    {\n      *t = d * sl + *t;\n      sl *= 10;\n    }\n    /**********FOUND**********/\n    s =/ 10;\n  }\n}\n\nmain()\n{\n  long s, t;\n  printf(\"\\nPlease enter s:\"); scanf(\"%ld\", &s);\n  fun(s, &t);\n  printf(\"The result is: %ld\\n\", t);\n}",
    "slots": [
      {
        "label": "第1处",
        "original": "t = 0;",
        "acceptable": [
          "*t = 0;"
        ]
      },
      {
        "label": "第2处",
        "original": "if (d%2 == 0)",
        "acceptable": [
          "if(d%2)",
          "if(d%2!=0)",
          "if((d%2)!=0)"
        ]
      },
      {
        "label": "第3处",
        "original": "s =/ 10;",
        "acceptable": [
          "s /= 10;",
          "s=s/10;"
        ]
      }
    ],
    "reference": "#include <conio.h>\n#include <stdio.h>\nvoid fun (long s, long *t)\n{\n  int d;\n  long sl=1;\n/**********FOUND**********/\n*t = 0;\n  while ( s > 0)\n  {\n    d = s%10;\n    /**********FOUND**********/\nif(d%2)\n    {\n      *t = d * sl + *t;\n      sl *= 10;\n    }\n    /**********FOUND**********/\ns /= 10;\n  }\n}\n\nmain()\n{\n  long s, t;\n  printf(\"\\nPlease enter s:\"); scanf(\"%ld\", &s);\n  fun(s, &t);\n  printf(\"The result is: %ld\\n\", t);\n}",
    "explanation": "改正要点：第1处改为“*t = 0;”；第2处改为“if(d%2)”；第3处改为“s /= 10;”。"
  },
  {
    "id": "k139-s2-q2",
    "category": "程序改错",
    "source": "机考 139",
    "type": "debug",
    "difficulty": 2,
    "prompt": "根据以下公式求π值，并作为函数值返回。\n例如：给指定精度的变量eps输入0.0005时，应当输出Pi=3.140578。\nπ       1    1    2    1    2    3    1    2    3    4\n- = 1 + - + - x - + - x - x - + - x - x - x - + ...\n2        3    3    5    3    5    7    3    5    7    9",
    "code": "#include <stdio.h>\ndouble fun(double eps)\n{\n  double s,t;\n  int n=1;\n  s=0.0;\n  t=1;\n  /**********FOUND**********/\n  while(t<=eps)\n  {\n    s+=t;\n    /**********FOUND**********/\n    t=n/(2*n+1)*t;\n    n++;\n  }\n  /**********FOUND**********/\n return s;\n}\n\nmain()\n{\n  double x;\n  scanf(\"%lf\",&x);\n  printf(\"\\neps=%lf,Pi=%lf\\n\\n\",x,fun(x));\n}",
    "slots": [
      {
        "label": "第1处",
        "original": "while(t<=eps)",
        "acceptable": [
          "while(t>eps)",
          "while(eps<t)",
          "while(t>=eps)",
          "while(eps<=t)",
          "while (t>eps)",
          "while (eps<t)",
          "while (t>=eps)",
          "while (eps<=t)"
        ]
      },
      {
        "label": "第2处",
        "original": "t=n/(2*n+1)*t;",
        "acceptable": [
          "t=t*n/(2*n+1);",
          "t=1.0*n/(2*n+1)*t;",
          "t=n/(2*n+1.0)*t;",
          "t=n/(2.0*n+1)*t;",
          "t=n/(2.0*n+1.0)*t;",
          "t=1.0*n/(2.0*n+1.0)*t;"
        ]
      },
      {
        "label": "第3处",
        "original": "return s;",
        "acceptable": [
          "return 2*s;",
          "return (2*s);",
          "return(2*s);",
          "return (s*2);",
          "return(s*2);"
        ]
      }
    ],
    "reference": "#include <stdio.h>\ndouble fun(double eps)\n{\n  double s,t;\n  int n=1;\n  s=0.0;\n  t=1;\n  /**********FOUND**********/\nwhile(t>eps)\n  {\n    s+=t;\n    /**********FOUND**********/\nt=t*n/(2*n+1);\n    n++;\n  }\n  /**********FOUND**********/\nreturn 2*s;\n}\n\nmain()\n{\n  double x;\n  scanf(\"%lf\",&x);\n  printf(\"\\neps=%lf,Pi=%lf\\n\\n\",x,fun(x));\n}",
    "explanation": "改正要点：第1处改为“while(t>eps)”；第2处改为“t=t*n/(2*n+1);”；第3处改为“return 2*s;”。"
  },
  {
    "id": "k139-s2-q3",
    "category": "程序改错",
    "source": "机考 139",
    "type": "debug",
    "difficulty": 2,
    "prompt": "将整型数组中所有小于0的元素放到所有大于0的元素的前\n面（要求只能扫描数组一次）。",
    "code": "#include<stdio.h>\n#define Max 100\n\nvoid fun(int a[],int n)\n{\n  /**********FOUND**********/\n  int i=5;j=n-1,temp;\n  while(i<j)\n  {\n    while(a[i]<0)\n    i++;\n    while(a[j]>=0)\n      /**********FOUND**********/\n      j++;\n    /**********FOUND**********/\n    if(i>j)\n    {\n      temp=a[i];\n      a[i]=a[j];\n      a[j]=temp;\n    }\n  }\n}\n\nvoid main()\n{\n  static a[]={1,-3,-1,3,2,4,-4,5,-5,-2},n=10,i;\n  fun(a,n);\n  for(i=0;i<10;i++)\n  printf(\"%d \",a[i]);\n}",
    "slots": [
      {
        "label": "第1处",
        "original": "int i=5;j=n-1,temp;",
        "acceptable": [
          "int i=0,j=n-1,temp;"
        ]
      },
      {
        "label": "第2处",
        "original": "j++;",
        "acceptable": [
          "j--;"
        ]
      },
      {
        "label": "第3处",
        "original": "if(i>j)",
        "acceptable": [
          "if(i<j)"
        ]
      }
    ],
    "reference": "#include<stdio.h>\n#define Max 100\n\nvoid fun(int a[],int n)\n{\n  /**********FOUND**********/\nint i=0,j=n-1,temp;\n  while(i<j)\n  {\n    while(a[i]<0)\n    i++;\n    while(a[j]>=0)\n      /**********FOUND**********/\nj--;\n    /**********FOUND**********/\nif(i<j)\n    {\n      temp=a[i];\n      a[i]=a[j];\n      a[j]=temp;\n    }\n  }\n}\n\nvoid main()\n{\n  static a[]={1,-3,-1,3,2,4,-4,5,-5,-2},n=10,i;\n  fun(a,n);\n  for(i=0;i<10;i++)\n  printf(\"%d \",a[i]);\n}",
    "explanation": "改正要点：第1处改为“int i=0,j=n-1,temp;”；第2处改为“j--;”；第3处改为“if(i<j)”。"
  },
  {
    "id": "k139-s3-q1",
    "category": "综合编程",
    "source": "机考 139",
    "type": "coding",
    "difficulty": 3,
    "prompt": "求出菲波那契数列的前一项与后一项之比的极限的\n近似值。\n例如：当误差为0.0001时，函数值为0.618056。",
    "code": "#include <stdio.h>\n#include <math.h>\n#include<stdlib.h>\n\nfloat fun()\n{\n/**********Program**********/\n\n\n\n\n\n/**********  End  **********/\n}\n\nmain()\n{\n        printf(\"y=%f\\n\",fun());\n        system(\"pause\");\n}",
    "reference": "float f1=1,f2=1,f3;\nfloat r1=2,r2;\ndo\n{r2=r1;\nr1=f1/f2;\nf3=f1+f2;\nf1=f2;\nf2=f3;\n}while(fabs(r1-r2)>1e-4);\nreturn r1;",
    "explanation": "参考实现见参考答案。"
  },
  {
    "id": "k139-s3-q2",
    "category": "综合编程",
    "source": "机考 139",
    "type": "coding",
    "difficulty": 1,
    "prompt": "用函数实现字符串的复制, 不允许用strcpy()函数。",
    "code": "#include <stdio.h>\nvoid  wwjt();\n\nvoid copy(char str1[],char str2[])\n{\n  /**********Program**********/\n\n\n\n\n\n\n  /**********  End  **********/\n}\n\nmain()\n{\n  void copy();\n  char c1[40],c2[40];\n  gets(c1);\n  copy(c1,c2);\n  puts(c2);\n  wwjt();\n}\n\n\nvoid wwjt()\n{\n  FILE *IN,*OUT;\n  char i[100];\n  char o[100];\n  IN=fopen(\"in.dat\",\"r\");\n  if(IN==NULL)\n  {\n    printf(\"Read FILE Error\");\n  }\n  OUT=fopen(\"out.dat\",\"w\");\n  if(OUT==NULL)\n  {\n    printf(\"Write FILE Error\");\n  }\n  fscanf(IN,\"%s\",i);\n  copy(i,o);\n  fprintf(OUT,\"%s\\n\",o);\n  fclose(IN);\n  fclose(OUT);\n}",
    "reference": "int i;\nfor(i=0;str1[i]!='\\0';i++)\nstr2[i]=str1[i];\nstr2[i]='\\0';",
    "explanation": "参考实现见参考答案。"
  },
  {
    "id": "k139-s3-q3",
    "category": "综合编程",
    "source": "机考 139",
    "type": "coding",
    "difficulty": 2,
    "prompt": "求一个四位数的各位数字的立方和",
    "code": "#include <stdio.h>\nvoid wwjt();\n\nint fun(int n)\n{\n\n  /**********Program**********/\n\n\n\n\n\n\n  /**********  End  **********/\n\n}\n\nmain()\n{\n  int k;\n  k=fun(1234);\n  printf(\"k=%d\\n\",k);\n  wwjt();\n}\n\nvoid wwjt()\n{\n  FILE *IN,*OUT;\n  int iIN,iOUT,i;\n  IN=fopen(\"22.IN\",\"r\");\n  if(IN==NULL)\n  {\n    printf(\"Please Verify The Currernt Dir..it May Be Changed\");\n  }\n  OUT=fopen(\"22.out\",\"w\");\n  if(OUT==NULL)\n  {\n    printf(\"Please Verify The Current Dir.. it May Be Changed\");\n  }\n  for(i=0;i<10;i++)\n  {\n    fscanf(IN,\"%d\",&iIN);\n    iOUT=fun(iIN);\n    fprintf(OUT,\"%d\\n\",iOUT);\n  }\n  fclose(IN);\n  fclose(OUT);\n}",
    "reference": "int d,k,s=0;\nwhile (n>0)\n{d=n%10;\ns+=d*d*d;\nn/=10;\n}\nreturn s;",
    "explanation": "参考实现见参考答案。"
  },
  {
    "id": "k139-s3-q4",
    "category": "综合编程",
    "source": "机考 139",
    "type": "coding",
    "difficulty": 1,
    "prompt": "找出一批正整数中的最大的偶数。",
    "code": "#include <stdio.h>\nvoid wwjt();\n\nint fun(int a[],int n)\n{\n\n  /**********Program**********/\n\n\n\n\n\n\n  /**********  End  **********/\n\n}\n\nmain()\n{\n  int a[]={1,2,9,24,35,18},k;\n  k=fun(a,6);\n  printf(\"max=%d\\n\",k);\n  wwjt();\n}\n\nvoid wwjt()\n{\n  FILE *IN,*OUT;\n  int iIN[10],iOUT,i,j;\n  IN=fopen(\"28.IN\",\"r\");\n  if(IN==NULL)\n  {\n    printf(\"Please Verify The Currernt Dir..it May Be Changed\");\n  }\n  OUT=fopen(\"28.out\",\"w\");\n  if(OUT==NULL)\n  {\n    printf(\"Please Verify The Current Dir.. it May Be Changed\");\n  }\n  for(j=0;j<10;j++)\n  {\n    for(i=0;i<10;i++)\n      fscanf(IN,\"%d\",&iIN[i]);\n    iOUT=fun(iIN,10);\n    fprintf(OUT,\"%d\\n\",iOUT);\n  }\n  fclose(IN);\n  fclose(OUT);\n}",
    "reference": "int i,amax=-1;\nfor(i=0;i<n;i++)\nif(a[i]%2==0)\nif (a[i]>amax) amax=a[i];\nreturn amax;",
    "explanation": "参考实现见参考答案。"
  }
]
);
