window.C_LANGUAGE_QUIZ_META = {
  title: "C 语言试卷综合题库",
 version: 1,
  sourceCount: 9
};

window.C_LANGUAGE_QUIZ_BANK = window.C_LANGUAGE_QUIZ_BANK || [];

window.C_LANGUAGE_QUIZ_BANK.push(
  {
    id: "basics-001",
    category: "程序基础与预处理",
    source: "综合卷",
    type: "single",
    difficulty: 1,
    prompt: "一个 C 程序通常从哪个函数开始执行，并在该函数结束时结束？",
    options: ["main 函数", "第一个自定义函数", "最后一个函数", "stdio.h 中的函数"],
    answer: 0,
    explanation: "C 程序的执行入口是 main 函数；普通函数只有在被调用时才会执行。"
  },
  {
    id: "basics-002",
    category: "程序基础与预处理",
    source: "2020-21 C",
    type: "single",
    difficulty: 1,
    prompt: "构成 C 语言程序的基本单位是（ ）。",
    options: ["函数", "顺序结构", "选择结构", "循环结构"],
    answer: 0,
    explanation: "C 程序由函数组成，函数是程序的基本组成单位。"
  },
  {
    id: "basics-003",
    category: "程序基础与预处理",
    source: "2020-21 C",
    type: "single",
    difficulty: 1,
    prompt: "下列关于 C 语言的说法中，错误的是（ ）。",
    options: [
      "程序经过编辑、编译、连接后才能运行",
      "被调用的函数必须在 main 函数中定义",
      "C 程序有三种基本结构：顺序、选择、循环",
      "一个 C 程序有且只有一个 main 函数"
    ],
    answer: 1,
    explanation: "函数可以定义在 main 前后，也可以定义在其他源文件中，并不要求定义在 main 函数内部。"
  },
  {
    id: "basics-004",
    category: "程序基础与预处理",
    source: "2019-20 C",
    type: "single",
    difficulty: 1,
    prompt: "关于 C 语言预处理命令，下列说法正确的是（ ）。",
    options: [
      "预处理命令都以 # 开头",
      "预处理命令行必须位于程序最前面",
      "程序必须包含 #include <stdio.h>",
      "预处理不能实现宏定义"
    ],
    answer: 0,
    explanation: "预处理命令以 # 开头，不必都放在文件第一行；是否包含某个头文件取决于程序是否使用对应声明。"
  },
  {
    id: "basics-005",
    category: "程序基础与预处理",
    source: "2019-20 C",
    type: "single",
    difficulty: 1,
    prompt: "结构化程序设计的基本原则不包括（ ）。",
    options: ["多态性", "自顶向下", "模块化", "逐步求精"],
    answer: 0,
    explanation: "多态性属于面向对象程序设计特征；自顶向下、模块化和逐步求精属于结构化设计思想。"
  },
  {
    id: "basics-006",
    category: "程序基础与预处理",
    source: "2013-14 软开",
    type: "single",
    difficulty: 1,
    prompt: "结构化程序设计的三种基本结构是（ ）。",
    options: [
      "嵌套、递归、顺序",
      "递归、循环、转移",
      "顺序、选择、循环",
      "模块、函数、过程"
    ],
    answer: 2,
    explanation: "顺序、选择和循环是结构化程序设计的三种基本控制结构。"
  },
  {
    id: "basics-007",
    category: "程序基础与预处理",
    source: "综合卷",
    type: "single",
    difficulty: 1,
    prompt: "以下内容中，不能作为 C 语言用户标识符的是（ ）。",
    options: ["j2_KEY", "Double", "4d", "_8_"],
    answer: 2,
    explanation: "标识符只能由字母、数字、下划线组成，且不能以数字开头；4d 以数字开头。"
  },
  {
    id: "basics-008",
    category: "程序基础与预处理",
    source: "2007-08 A",
    type: "single",
    difficulty: 1,
    prompt: "以下合法的用户标识符是（ ）。",
    options: ["j2*KEY", "4d", "Double", "%ag"],
    answer: 2,
    explanation: "Double 由字母组成且不是 C 语言关键字；C 语言区分大小写，Double 与 double 不同。"
  },
  {
    id: "basics-009",
    category: "程序基础与预处理",
    source: "2013-14 C",
    type: "single",
    difficulty: 1,
    prompt: "以下 C 语言数值常量中，不合法的是（ ）。",
    options: ["0.1e1", "2.0e2.5", "3.14e3", "3.14e-3"],
    answer: 1,
    explanation: "指数形式中 e 后面的指数必须是整数，2.0e2.5 的指数为小数，不合法。"
  },
  {
    id: "basics-010",
    category: "程序基础与预处理",
    source: "2014-15 C",
    type: "single",
    difficulty: 1,
    prompt: "下列可以正确表示字符型常量的是（ ）。",
    options: ["\"a\"", "'\\t'", "\"\\n\"", "18"],
    answer: 1,
    explanation: "字符常量用单引号括起；'\\t' 是合法的制表符转义字符，双引号形式表示字符串。"
  },
  {
    id: "basics-011",
    category: "程序基础与预处理",
    source: "综合卷",
    type: "single",
    difficulty: 1,
    prompt: "在 C 语言中，定义符号常量通常使用的预处理命令是（ ）。",
    options: ["#include", "#define", "#ifdef", "#pragma"],
    answer: 1,
    explanation: "#define 用于定义宏，常用来定义不带参数的符号常量。"
  },
  {
    id: "basics-012",
    category: "程序基础与预处理",
    source: "2014-15 C",
    type: "single",
    difficulty: 1,
    prompt: "判断：`#define PI=3.14159` 是定义符号常量 PI 的正确写法。",
    options: ["正确", "错误"],
    answer: 1,
    explanation: "宏定义中不使用等号，正确写法是 `#define PI 3.14159`。"
  },
  {
    id: "basics-013",
    category: "程序基础与预处理",
    source: "综合卷",
    type: "single",
    difficulty: 1,
    prompt: "C 语言源程序文件的常见扩展名是（ ）。",
    options: [".c", ".obj", ".exe", ".txt"],
    answer: 0,
    explanation: "C 源程序通常保存为 .c 文件；.obj 是目标文件，.exe 是可执行文件。"
  },
  {
    id: "basics-014",
    category: "程序基础与预处理",
    source: "2007-08 A",
    type: "single",
    difficulty: 2,
    prompt: "设有 `#define A 5` 和 `#define B A+1`，执行 `int a; a=B;` 后，变量 a 的值是（ ）。",
    options: ["出错", "5", "4", "6"],
    answer: 3,
    explanation: "宏进行文本替换，`a=B;` 展开为 `a=A+1;`，即 `a=5+1;`，所以结果为 6。"
  },
  {
    id: "basics-015",
    category: "程序基础与预处理",
    source: "综合卷",
    type: "fill",
    difficulty: 1,
    prompt: "C 语言中的单行注释通常以 ______ 开头。",
    accept: ["//", "双斜杠"],
    explanation: "单行注释使用 //；多行注释使用 /* ... */。"
  },
  {
    id: "basics-016",
    category: "程序基础与预处理",
    source: "2019-20 软开",
    type: "single",
    difficulty: 1,
    prompt: "判断：一个 C 源程序中至少应包括一个 main 函数。",
    options: ["正确", "错误"],
    answer: 0,
    explanation: "完整、可执行的 C 程序必须有一个 main 函数作为执行入口。"
  },
  {
    id: "basics-017",
    category: "程序基础与预处理",
    source: "2019-20 软开",
    type: "single",
    difficulty: 1,
    prompt: "判断：在 C 语言中，逗号运算符的优先级最低。",
    options: ["正确", "错误"],
    answer: 0,
    explanation: "在常用 C 运算符中，逗号运算符的优先级最低。"
  },
  {
    id: "basics-018",
    category: "程序基础与预处理",
    source: "2019-20 软开",
    type: "single",
    difficulty: 1,
    prompt: "判断：在 C 程序中，每行只能写一条语句。",
    options: ["正确", "错误"],
    answer: 1,
    explanation: "C 语言不要求每行只能写一条语句，可以通过分号分隔多条语句。"
  },
  {
    id: "basics-019",
    category: "程序基础与预处理",
    source: "2019-20 软开",
    type: "single",
    difficulty: 1,
    prompt: "判断：模块结构是结构化程序设计的三种基本结构之一。",
    options: ["正确", "错误"],
    answer: 1,
    explanation: "三种基本控制结构是顺序、选择、循环；模块化属于程序设计方法。"
  },
  {
    id: "basics-020",
    category: "程序基础与预处理",
    source: "2019-20 软开",
    type: "single",
    difficulty: 1,
    prompt: "判断：C 语言程序中的 float 和 double 类型统称为实型。",
    options: ["正确", "错误"],
    answer: 0,
    explanation: "float 为单精度实型，double 为双精度实型，二者都属于实型数据。"
  },
  {
    id: "data-001",
    category: "数据类型与表达式",
    source: "综合卷",
    type: "single",
    difficulty: 1,
    prompt: "C 语言最基本的数据类型包括（ ）。",
    options: [
      "整型、实型、逻辑型",
      "整型、实型、字符型",
      "整型、字符型、逻辑型",
      "整型、实型、逻辑型、字符型"
    ],
    answer: 1,
    explanation: "C 语言传统基本数据类型包括整数类型、实型（浮点型）和字符类型，不单独定义 boolean 基本类型。"
  },
  {
    id: "data-002",
    category: "数据类型与表达式",
    source: "2019-20 C",
    type: "single",
    difficulty: 1,
    prompt: "在常见的 VC 6.0 32 位环境中执行 `int A=10; double B=6; printf(\"%d,%d\",sizeof(A),sizeof(B));`，输出是（ ）。",
    options: ["10,6", "4,4", "2,4", "4,8"],
    answer: 3,
    explanation: "该环境中 int 占 4 字节，double 占 8 字节；sizeof 得到的是类型或对象的字节数。"
  },
  {
    id: "data-003",
    category: "数据类型与表达式",
    source: "2007-08 A",
    type: "single",
    difficulty: 2,
    prompt: "设 `int a=9,b=6,c;`，执行 `c=a/b+0.8;` 后，c 的值是（ ）。",
    options: ["2", "2.3", "1.8", "1"],
    answer: 3,
    explanation: "a/b 是整数除法，结果先得到 1；1+0.8=1.8，赋给 int 变量 c 时截去小数部分，得到 1。"
  },
  {
    id: "data-004",
    category: "数据类型与表达式",
    source: "2014-15 C",
    type: "single",
    difficulty: 1,
    prompt: "设有 `double x=2.4,y=3.56;`，则 `(int)(x+y)` 的值是（ ）。",
    options: ["5.56", "5.4", "5", "6"],
    answer: 2,
    explanation: "x+y=5.96，强制转换为 int 后截去小数部分，结果为 5。"
  },
  {
    id: "data-005",
    category: "数据类型与表达式",
    source: "2014-15 C",
    type: "single",
    difficulty: 1,
    prompt: "若有 `int k=2,x;`，能使 x 的值为 3 的表达式是（ ）。",
    options: ["x=5/k+0.5", "x=5/k+1", "x=x+k", "x=2*k--"],
    answer: 1,
    explanation: "5/k=5/2=2，2+1=3；A 中 5/k+0.5=2.5，赋给整型变量后截断为 2，因此只有 B 得到 3。"
  },
  {
    id: "data-006",
    category: "数据类型与表达式",
    source: "2007-08 A",
    type: "single",
    difficulty: 1,
    prompt: "C 程序作逻辑运算时，下列关于真假的表述正确的是（ ）。",
    options: ["-1 为假", "只有 1 为真", "0 为假，非 0 为真", "0 为真，非 0 为假"],
    answer: 2,
    explanation: "C 语言把 0 解释为假，任何非 0 值都解释为真。"
  },
  {
    id: "data-007",
    category: "数据类型与表达式",
    source: "2013-14 软开",
    type: "single",
    difficulty: 1,
    prompt: "当 flag 为整型变量时，表达式 `!flag` 等价于（ ）。",
    options: ["flag==0", "flag!=0", "flag==1", "flag!=1"],
    answer: 0,
    explanation: "逻辑非 !flag 在 flag 为 0 时结果为 1，在 flag 非 0 时结果为 0，与 flag==0 等价。"
  },
  {
    id: "data-008",
    category: "数据类型与表达式",
    source: "2007-08 A",
    type: "single",
    difficulty: 1,
    prompt: "表达式 `10%2` 的值是（ ）。",
    options: ["0", "1", "5", "5.0"],
    answer: 0,
    explanation: "% 是求余运算符，10 除以 2 的余数为 0。"
  },
  {
    id: "data-009",
    category: "数据类型与表达式",
    source: "2007-08 A",
    type: "single",
    difficulty: 2,
    prompt: "设 `int i=10;`，表达式 `30-i<=i<=9` 的值是（ ）。",
    options: ["0", "1", "9", "20"],
    answer: 1,
    explanation: "关系运算从左向右结合：先算 `30-i<=i`，即 `20<=10`，得到 0；再算 `0<=9`，得到 1。"
  },
  {
    id: "data-010",
    category: "数据类型与表达式",
    source: "2020-21 C",
    type: "fill",
    difficulty: 1,
    prompt: "设 `int a=1,b=2;`，执行 `int c=a++||b++;` 后，b 的值是 ______。",
    accept: ["2"],
    explanation: "a++ 先取 a 的旧值 1，结果为真；逻辑或发生短路，b++ 不执行，所以 b 仍为 2。"
  },
  {
    id: "data-011",
    category: "数据类型与表达式",
    source: "2014-15 C",
    type: "fill",
    difficulty: 2,
    prompt: "设所有变量均为整型，表达式 `(a=2,b=5,b++,a+b)` 的值是 ______。",
    accept: ["8"],
    explanation: "依次执行 a=2、b=5、b++，此时 b 变为 6；最后一个 a+b=2+6=8，逗号表达式的值为最后一项。"
  },
  {
    id: "data-012",
    category: "数据类型与表达式",
    source: "2020-21 C",
    type: "fill",
    difficulty: 1,
    prompt: "a 是整型变量，执行表达式 `a=25/3%3` 后，a 的值是 ______。",
    accept: ["2"],
    explanation: "25/3 做整数除法得到 8，8%3 得到 2。"
  },
  {
    id: "data-013",
    category: "数据类型与表达式",
    source: "2013-14 软开",
    type: "fill",
    difficulty: 2,
    prompt: "若 `i=5,j=2,k;`，计算 `k=(i=5,j=2*i,k=2*j)` 后，k 的值是 ______。",
    accept: ["20"],
    explanation: "逗号表达式依次执行：i=5、j=10、k=20，最后一项把 20 赋给 k。"
  },
  {
    id: "data-014",
    category: "数据类型与表达式",
    source: "2013-14 C",
    type: "fill",
    difficulty: 1,
    prompt: "已知 `x=2,y=3`，表达式 `x*=y+6` 的值是 ______。",
    accept: ["18"],
    explanation: "等价于 `x=x*(y+6)=2*(3+6)=18`。"
  },
  {
    id: "data-015",
    category: "数据类型与表达式",
    source: "2014-15 C",
    type: "fill",
    difficulty: 2,
    prompt: "执行 `x=(6*7%8+9)/3;` 后，x 的值是 ______。",
    accept: ["3"],
    explanation: "先算 6*7=42，42%8=2，2+9=11，11/3 做整数除法得到 3。"
  },
  {
    id: "data-016",
    category: "数据类型与表达式",
    source: "2014-15 C",
    type: "fill",
    difficulty: 1,
    prompt: "表达式 `3.5+1/2+56` 的值是 ______。",
    accept: ["59.5"],
    explanation: "1/2 是整数除法，结果为 0；因此原式为 3.5+0+56=59.5。"
  },
  {
    id: "data-017",
    category: "数据类型与表达式",
    source: "2019-20 C",
    type: "fill",
    difficulty: 1,
    prompt: "C 语言表达式 `5>2>7>6` 的值是 ______。",
    accept: ["0"],
    explanation: "从左向右算：5>2 得 1；1>7 得 0；0>6 得 0。"
  },
  {
    id: "data-018",
    category: "数据类型与表达式",
    source: "2007-08 B",
    type: "fill",
    difficulty: 1,
    prompt: "已知 'A' 的 ASCII 码为 65，且 t 为字符型，执行 `t='A'+'6'-'3';` 后 t 的值是 ______。",
    accept: ["D", "'D'", "68"],
    explanation: "'6'-'3' 等于数值 3，65+3=68，对应字符 'D'。"
  },
  {
    id: "data-019",
    category: "数据类型与表达式",
    source: "2007-08 B",
    type: "single",
    difficulty: 1,
    prompt: "下列运算符中，要求运算数必须是整型的是（ ）。",
    options: ["/", "%", "!=", "!"],
    answer: 1,
    explanation: "取余运算符 % 的两个操作数都必须是整型。"
  },
  {
    id: "data-020",
    category: "数据类型与表达式",
    source: "2020-21 C",
    type: "single",
    difficulty: 1,
    prompt: "设整型变量 `a=2`，下列赋值后浮点型变量 b 的值不为 0.5 的是（ ）。",
    options: ["b=1.0/a", "b=(float)(1/a)", "b=1/(float)a", "b=1/(a*1.0)"],
    answer: 1,
    explanation: "1/a 在强制转换前先按整数除法计算，1/2=0，转换为 float 后仍为 0.0。"
  },
  {
    id: "data-021",
    category: "数据类型与表达式",
    source: "2013-14 软开",
    type: "single",
    difficulty: 1,
    prompt: "能正确表示“x 的取值在开区间 (a,b) 内为真”的 C 表达式是（ ）。",
    options: ["x>a && x<b", "a<x<b", "x>a || x<b", "x<a && x>b"],
    answer: 0,
    explanation: "C 语言不能直接连写 `a<x<b`，应使用逻辑与连接两个独立关系表达式。"
  },
  {
    id: "data-022",
    category: "数据类型与表达式",
    source: "2019-20 软开",
    type: "single",
    difficulty: 2,
    prompt: "设 `b=m=n=2,a=1,c=3,d=4`，表达式 `(m=a>b)&&(n=c>d)` 执行后，n 的值是（ ）。",
    options: ["1", "2", "3", "4"],
    answer: 1,
    explanation: "a>b 为假，m 被赋值为 0，左操作数为假；逻辑与发生短路，右侧 `(n=c>d)` 不执行，所以 n 仍为 2。"
  }
);

window.C_LANGUAGE_QUIZ_BANK.push(
  {
    id: "coding-001",
    category: "综合编程",
    source: "2007-08 A",
    type: "coding",
    difficulty: 2,
    prompt: "输出 100 以内不能被 7 整除的整数之和与个数。",
    helper: "先独立写出完整程序，再展开参考实现自评。",
    explanation: "核心是循环 1～100，用 `i % 7 != 0` 筛选，分别维护 sum 和 count。",
    reference: `#include <stdio.h>

int main(void) {
    int i, sum = 0, count = 0;
    for (i = 1; i <= 100; i++) {
        if (i % 7 != 0) {
            sum += i;
            count++;
        }
    }
    printf("sum=%d, count=%d\\n", sum, count);
    return 0;
}`
  },
  {
    id: "coding-002",
    category: "综合编程",
    source: "2007-08 A",
    type: "coding",
    difficulty: 3,
    prompt: "编写 fac(n) 求 n!，并计算 1/1! + 1/2! + … + 1/10!，结果保留 10 位小数。",
    helper: "注意阶乘增长很快，累加和应使用 double。",
    explanation: "每次调用 fac(i) 得到阶乘，再以 `1.0 / fac(i)` 进行浮点除法。",
    reference: `#include <stdio.h>

double fac(int n) {
    double result = 1.0;
    int i;
    for (i = 2; i <= n; i++)
        result *= i;
    return result;
}

int main(void) {
    int i;
    double sum = 0.0;
    for (i = 1; i <= 10; i++)
        sum += 1.0 / fac(i);
    printf("%.10f\\n", sum);
    return 0;
}`
  },
  {
    id: "coding-003",
    category: "综合编程",
    source: "2007-08 B",
    type: "coding",
    difficulty: 2,
    prompt: "从键盘输入 n 个整数，求其中的奇数平均值并输出。",
    helper: "要考虑没有奇数的情况，避免 0 作除数。",
    explanation: "逐个读入，判断 `x % 2 != 0`，累加奇数总和与个数；最后用 `(double)sum / count` 求平均值。",
    reference: `#include <stdio.h>

int main(void) {
    int n, i, x, count = 0, sum = 0;
    scanf("%d", &n);
    for (i = 0; i < n; i++) {
        scanf("%d", &x);
        if (x % 2 != 0) {
            sum += x;
            count++;
        }
    }
    if (count == 0) printf("no odd numbers\\n");
    else printf("%.2f\\n", (double)sum / count);
    return 0;
}`
  },
  {
    id: "coding-004",
    category: "综合编程",
    source: "2013-14 软开",
    type: "coding",
    difficulty: 2,
    prompt: "输出所有三位水仙花数。水仙花数的各位数字立方和等于该数本身。",
    helper: "三位数 num 的百位、十位、个位分别为 num/100、num/10%10、num%10。",
    explanation: "枚举 100～999，拆分各位并判断立方和。",
    reference: `#include <stdio.h>

int main(void) {
    int num, a, b, c;
    for (num = 100; num <= 999; num++) {
        a = num / 100;
        b = num / 10 % 10;
        c = num % 10;
        if (a*a*a + b*b*b + c*c*c == num)
            printf("%d ", num);
    }
    return 0;
}`
  },
  {
    id: "coding-005",
    category: "综合编程",
    source: "2019-20 C",
    type: "coding",
    difficulty: 1,
    prompt: "输入 10 个整数，统计其中正数、负数和零的个数并输出。",
    helper: "三个计数器应在循环前清零。",
    explanation: "使用 if / else if / else 将输入分成正数、负数、零三类。",
    reference: `#include <stdio.h>

int main(void) {
    int i, x, positive = 0, negative = 0, zero = 0;
    for (i = 0; i < 10; i++) {
        scanf("%d", &x);
        if (x > 0) positive++;
        else if (x < 0) negative++;
        else zero++;
    }
    printf("positive=%d, negative=%d, zero=%d\\n", positive, negative, zero);
    return 0;
}`
  },
  {
    id: "coding-006",
    category: "综合编程",
    source: "2019-20 C",
    type: "coding",
    difficulty: 2,
    prompt: "编写函数判断一个整数是否为素数，主函数输入一个数并输出判断结果。",
    helper: "小于 2 的整数不是素数；试除到平方根即可。",
    explanation: "若 2 到 sqrt(n) 之间存在能整除 n 的数，则 n 不是素数。",
    reference: `#include <stdio.h>
#include <math.h>

int isPrime(int n) {
    int i;
    if (n < 2) return 0;
    for (i = 2; i <= (int)sqrt((double)n); i++)
        if (n % i == 0) return 0;
    return 1;
}

int main(void) {
    int n;
    scanf("%d", &n);
    printf("%s\\n", isPrime(n) ? "Yes" : "No");
    return 0;
}`
  },
  {
    id: "coding-007",
    category: "综合编程",
    source: "2019-20 C",
    type: "coding",
    difficulty: 3,
    prompt: "有一分数序列 2/1、3/2、5/3、8/5、13/8……，求前 20 项之和。",
    helper: "分子和分母的下一项都来自前两项之和。",
    explanation: "维护 a 和 b 表示当前分子、分母，下一项分子为 a+b，分母变为原来的 a。",
    reference: `#include <stdio.h>

int main(void) {
    int i;
    double a = 2.0, b = 1.0, next, sum = 0.0;
    for (i = 0; i < 20; i++) {
        sum += a / b;
        next = a + b;
        b = a;
        a = next;
    }
    printf("%.6f\\n", sum);
    return 0;
}`
  },
  {
    id: "coding-008",
    category: "综合编程",
    source: "2019-20 C",
    type: "coding",
    difficulty: 2,
    prompt: "从键盘输入 n 个数存入数组，将最小值与第一个数交换，再输出数组。",
    helper: "先找出最小值的下标，再交换 a[0] 与 a[minIndex]。",
    explanation: "不能只保存最小值，必须保存其下标才能定位需要交换的元素。",
    reference: `#include <stdio.h>

int main(void) {
    int n, i, minIndex = 0, temp;
    int a[100];
    scanf("%d", &n);
    for (i = 0; i < n; i++) scanf("%d", &a[i]);
    for (i = 1; i < n; i++)
        if (a[i] < a[minIndex]) minIndex = i;
    temp = a[0];
    a[0] = a[minIndex];
    a[minIndex] = temp;
    for (i = 0; i < n; i++) printf("%d ", a[i]);
    return 0;
}`
  },
  {
    id: "coding-009",
    category: "综合编程",
    source: "2020-21 C",
    type: "coding",
    difficulty: 2,
    prompt: "输入正整数 n 和 n 个整数，用选择排序将它们从小到大排序后输出。",
    helper: "每轮从未排序区间选择最小元素，放到当前起点。",
    explanation: "外层 i 固定位置，内层 j 查找 i 到末尾的最小元素下标，再交换。",
    reference: `#include <stdio.h>

int main(void) {
    int n, i, j, k, temp;
    int a[100];
    scanf("%d", &n);
    for (i = 0; i < n; i++) scanf("%d", &a[i]);
    for (i = 0; i < n - 1; i++) {
        k = i;
        for (j = i + 1; j < n; j++)
            if (a[j] < a[k]) k = j;
        if (k != i) {
            temp = a[i]; a[i] = a[k]; a[k] = temp;
        }
    }
    for (i = 0; i < n; i++) printf("%d ", a[i]);
    return 0;
}`
  },
  {
    id: "coding-010",
    category: "综合编程",
    source: "2020-21 C",
    type: "coding",
    difficulty: 3,
    prompt: "输入 4 行 4 列矩阵，编写 `void convert(int *pt)` 实现转置并输出。",
    helper: "可以用一维方式访问 `pt[i * 4 + j]`，只交换对角线两侧元素。",
    explanation: "转置后位置 (i,j) 与 (j,i) 交换；只遍历 j>i 可避免交换两次。",
    reference: `#include <stdio.h>
#define N 4

void convert(int *pt) {
    int i, j, t;
    for (i = 0; i < N; i++)
        for (j = i + 1; j < N; j++) {
            t = pt[i * N + j];
            pt[i * N + j] = pt[j * N + i];
            pt[j * N + i] = t;
        }
}

int main(void) {
    int a[N][N], i, j;
    for (i = 0; i < N; i++)
        for (j = 0; j < N; j++) scanf("%d", &a[i][j]);
    convert(&a[0][0]);
    for (i = 0; i < N; i++) {
        for (j = 0; j < N; j++) printf("%d ", a[i][j]);
        printf("\\n");
    }
    return 0;
}`
  },
  {
    id: "coding-011",
    category: "综合编程",
    source: "2020-21 C",
    type: "coding",
    difficulty: 1,
    prompt: "读入 20 个整数，统计非负数的个数，并计算所有非负数之和。",
    helper: "非负数条件是 `x >= 0`。",
    explanation: "循环读入并用同一个条件同时更新 count 与 sum。",
    reference: `#include <stdio.h>

int main(void) {
    int i, x, count = 0, sum = 0;
    for (i = 0; i < 20; i++) {
        scanf("%d", &x);
        if (x >= 0) {
            count++;
            sum += x;
        }
    }
    printf("count=%d, sum=%d\\n", count, sum);
    return 0;
}`
  },
  {
    id: "coding-012",
    category: "综合编程",
    source: "2013-14 软开",
    type: "coding",
    difficulty: 2,
    prompt: "输入一个字符串和一个字符 ch，删除字符串中所有 ch 后输出。",
    helper: "使用双下标原地压缩：j 记录保留字符的下一个写入位置。",
    explanation: "遍历 i，仅当 s[i]!=ch 时把它写入 s[j] 并让 j 前进，最后补 '\\0'。",
    reference: `#include <stdio.h>

int main(void) {
    char s[200], ch;
    int i = 0, j = 0;
    fgets(s, sizeof(s), stdin);
    ch = getchar();
    while (s[i] != '\\0') {
        if (s[i] != ch && s[i] != '\\n')
            s[j++] = s[i];
        i++;
    }
    s[j] = '\\0';
    puts(s);
    return 0;
}`
  },
  {
    id: "coding-013",
    category: "综合编程",
    source: "2019-20 软开",
    type: "coding",
    difficulty: 2,
    prompt: "判断输入的字符串是否为回文，例如 level 是回文。",
    helper: "用左右两个指针相向移动，发现不同字符即可判定不是回文。",
    explanation: "左指针从开头、右指针从末尾向中间比较，直到二者相遇或交叉。",
    reference: `#include <stdio.h>
#include <string.h>

int main(void) {
    char s[200];
    int left = 0, right;
    gets(s);
    right = (int)strlen(s) - 1;
    while (left < right) {
        if (s[left] != s[right]) {
            printf("No\\n");
            return 0;
        }
        left++;
        right--;
    }
    printf("Yes\\n");
    return 0;
}`
  },
  {
    id: "coding-014",
    category: "综合编程",
    source: "2019-20 软开",
    type: "coding",
    difficulty: 3,
    prompt: "输入一个整数字符串，删除其中所有既不是字母也不是数字的字符，再输出结果。",
    helper: "可以使用 `<ctype.h>` 的 isalnum，也可以自行判断字符范围。",
    explanation: "遍历字符串，仅保留字母和数字，再用另一个下标写回数组。",
    reference: `#include <stdio.h>
#include <ctype.h>

int main(void) {
    char s[200], result[200];
    int i, j = 0;
    gets(s);
    for (i = 0; s[i] != '\\0'; i++)
        if (isalnum((unsigned char)s[i]))
            result[j++] = s[i];
    result[j] = '\\0';
    puts(result);
    return 0;
}`
  }
);

window.C_LANGUAGE_QUIZ_BANK.push(
  {
    id: "read-001",
    category: "程序阅读",
    source: "2007-08 A",
    type: "fill",
    difficulty: 2,
    prompt: "写出下列程序的输出结果。",
    code: "#include <stdio.h>\nint main(void) {\n    char *p, s[] = \"6543210\";\n    for (p = s; *p != '\\0'; ) {\n        printf(\"%s\\n\", p);\n        p++;\n        if (*p != '\\0') p++;\n        else break;\n    }\n    return 0;\n}",
    accept: [
      "6543210\n43210\n210\n0",
      "6543210 43210 210 0",
      "6543210,43210,210,0"
    ],
    explanation: "循环每次输出当前后缀，再让指针移动两个字符：6543210 → 43210 → 210 → 0。"
  },
  {
    id: "read-002",
    category: "程序阅读",
    source: "2013-14 C",
    type: "fill",
    difficulty: 2,
    prompt: "写出连续调用三次 fun() 后输出的数字。",
    code: "int fun(void) {\n    static int num = 1;\n    num = num + 1;\n    printf(\"%d\", num);\n}\nint main(void) {\n    fun();\n    fun();\n    fun();\n    return 0;\n}",
    accept: ["234"],
    explanation: "静态局部变量 num 只在第一次进入时初始化为 1，三次调用后依次变成 2、3、4。"
  },
  {
    id: "read-003",
    category: "程序阅读",
    source: "2007-08 B",
    type: "fill",
    difficulty: 2,
    prompt: "程序的输出结果是 ______。",
    code: "#include <stdio.h>\nint main(void) {\n    int h = 10, f = 30, count = 0;\n    while (2 * h != f) {\n        h++;\n        f++;\n        count++;\n    }\n    printf(\"%d\\n\", count);\n    return 0;\n}",
    accept: ["10"],
    explanation: "初始 2h-f=-10，每轮两式各增加 1，使差值增加 1；10 轮后 2h=f，count 为 10。"
  },
  {
    id: "read-004",
    category: "程序阅读",
    source: "2007-08 B",
    type: "fill",
    difficulty: 2,
    prompt: "程序的输出结果是 ______。",
    code: "int a[3][3] = {{1,2,3},{9,8,7},{-10,10,-5}};\nint i, j, s = 0;\nfor (i = 0; i <= 2; i++)\n    for (j = 0; j <= 2; j++)\n        if (i == j) s += a[i][j];\nprintf(\"%d\", s);",
    accept: ["4"],
    explanation: "累加主对角线元素 a[0][0]+a[1][1]+a[2][2]=1+8-5=4。"
  },
  {
    id: "read-005",
    category: "程序阅读",
    source: "2013-14 软开",
    type: "fill",
    difficulty: 3,
    prompt: "输入或初始化为相应字符串后，写出程序输出的两行内容。",
    code: "char s[2][6] = {\"34578\", \"24629\"};\nint j, c;\nfor (j = 4; j >= 0; j--) {\n    c = s[0][j] + s[1][j] - 2 * '0';\n    s[1][j] = c % 10 + '0';\n}\nfor (j = 0; j <= 1; j++) puts(s[j]);",
    accept: ["34578\n58197", "34578 58197", "3457858197"],
    explanation: "从右向左逐位求和并只保留个位，第二行 24629 变为 58197：3+2=5、4+4=8、5+6=11 取 1、7+2=9、8+9=17 取 7。"
  },
  {
    id: "read-006",
    category: "程序阅读",
    source: "2013-14 软开",
    type: "fill",
    difficulty: 2,
    prompt: "写出程序的完整输出。",
    code: "void f(int *n, int m) {\n    m = *n;\n    *n = 3 * m;\n    printf(\"*n=%d, m=%d\\n\", *n, m);\n}\nint main(void) {\n    int a = 2, b = 5;\n    f(&a, b);\n    printf(\"a=%d, b=%d\\n\", a, b);\n    return 0;\n}",
    accept: [
      "*n=6, m=2\na=6, b=5",
      "*n=6,m=2 a=6,b=5",
      "*n=6,m=2;a=6,b=5"
    ],
    explanation: "形参 m 是 b 的副本，但 n 指向 a；`*n=3*m` 把 a 改为 6，b 仍为 5。"
  },
  {
    id: "read-007",
    category: "程序阅读",
    source: "2013-14 软开",
    type: "fill",
    difficulty: 2,
    prompt: "写出函数 f 被调用三次后产生的三个返回值。",
    code: "int f(int a) {\n    int b = 3;\n    static int c = 5;\n    b++;\n    c++;\n    return a + b + c;\n}\n/* main 中依次调用 f(0), f(1), f(2) */",
    accept: ["10 11 12", "10,11,12", "101112"],
    explanation: "b 每次重建并加到 4；静态 c 依次变成 6、7、8，所以返回值依次为 10、11、12。"
  },
  {
    id: "read-008",
    category: "程序阅读",
    source: "2014-15 C",
    type: "fill",
    difficulty: 2,
    prompt: "程序的输出结果是 ______。",
    code: "#include <stdio.h>\nint main(void) {\n    int i;\n    for (i = 0; i < 3; i++) {\n        switch (i) {\n        case 1: printf(\"%d\", i);\n        case 2: printf(\"%d\", i); break;\n        default: printf(\"%d\", i);\n        }\n    }\n    return 0;\n}",
    accept: ["0112"],
    explanation: "i=0 走 default 输出 0；i=1 输出 1 后穿透到 case 2 再输出 1；i=2 输出 2 后 break，因此为 0112。"
  },
  {
    id: "read-009",
    category: "程序阅读",
    source: "2013-14 C",
    type: "fill",
    difficulty: 2,
    prompt: "写出程序输出结果。",
    code: "void fun(int n) {\n    static int num = 1;\n    num = num + n;\n    printf(\"%d\", num);\n}\nint main(void) {\n    fun(5);\n    fun(6);\n    printf(\"\\n\");\n    return 0;\n}",
    accept: ["612", "6 12", "6,12"],
    explanation: "第一次 num=1+5=6；第二次 num 保留为 6，再加 6 得 12，连续输出 612。"
  },
  {
    id: "read-010",
    category: "程序阅读",
    source: "2019-20 C",
    type: "fill",
    difficulty: 2,
    prompt: "写出程序输出结果。",
    code: "#include <stdio.h>\nint main(void) {\n    int x = 1, y = 0, a = 0, b = 0;\n    switch (x) {\n    case 1:\n        switch (y) {\n        case 0: a++; break;\n        case 1: b++; break;\n        }\n    case 2: a++; b++; break;\n    case 3: a++; b++;\n    }\n    printf(\"a=%d,b=%d\\n\", a, b);\n    return 0;\n}",
    accept: ["a=2,b=1", "2,1"],
    explanation: "内层 case 0 使 a=1，内层 break 只结束内层 switch；外层 case 1 没有 break，继续执行 case 2，使 a=2、b=1。"
  },
  {
    id: "read-011",
    category: "程序阅读",
    source: "2007-08 B",
    type: "fill",
    difficulty: 2,
    prompt: "程序的输出结果是 ______。",
    code: "int a[3][3]={{1,2,3},{9,8,7},{-10,10,-5}};\nint i,j,s=0;\nfor(i=0;i<=2;i++)\n    for(j=0;j<=2;j++)\n        if(i==j) s+=a[i][j];\nprintf(\"%d\",s);",
    accept: ["4"],
    explanation: "只累加 i==j 的元素：1+8+(-5)=4。"
  },
  {
    id: "read-012",
    category: "程序阅读",
    source: "2007-08 A",
    type: "fill",
    difficulty: 2,
    prompt: "写出程序两行输出。",
    code: "#include <stdio.h>\nint main(void) {\n    int a[3][3]={{1},{2},{3}};\n    int b[3][3]={1,2,3};\n    printf(\"%d\\n\", a[1][0]+b[0][1]);\n    printf(\"%d\\n\", a[0][1]+b[1][0]);\n    return 0;\n}",
    accept: ["4\n0", "4 0", "40"],
    explanation: "未初始化位置补 0：a[1][0]=2、b[0][1]=2，得到 4；a[0][1] 和 b[1][0] 都为 0。"
  },
  {
    id: "read-013",
    category: "程序阅读",
    source: "2013-14 C",
    type: "fill",
    difficulty: 1,
    prompt: "程序的输出结果是 ______。",
    code: "int i, sum = 0;\nfor (i = 1; i < 9; i += 2)\n    sum += i;\nprintf(\"%d\", sum);",
    accept: ["16"],
    explanation: "i 依次为 1、3、5、7，和为 16。"
  },
  {
    id: "read-014",
    category: "程序阅读",
    source: "2014-15 C",
    type: "fill",
    difficulty: 2,
    prompt: "程序的输出结果是 ______。",
    code: "int a[3][3]={{1,2,9},{3,4,8},{5,6,7}}, i, s=0;\nfor(i=0;i<3;i++)\n    s += a[0][i] + a[i][0];\nprintf(\"%d\", s);",
    accept: ["21"],
    explanation: "i=0 时为 1+1=2；i=1 时为 2+3=5；i=2 时为 9+5=14，总和 21。"
  },
  {
    id: "read-015",
    category: "程序阅读",
    source: "2014-15 C",
    type: "fill",
    difficulty: 2,
    prompt: "写出下列程序段运行后的 i 值。",
    code: "int i = 0, x = 1, s = 0;\nwhile (i < 10) {\n    if (i % 3 == 0) {\n        i++;\n        continue;\n    }\n    x += i;\n    i++;\n}\nprintf(\"%d\", i);",
    accept: ["10"],
    explanation: "continue 只跳过当前轮剩余语句，但循环继续运行；i 最终仍从 0 增到 10，循环结束。"
  },
  {
    id: "read-016",
    category: "程序阅读",
    source: "2020-21 C",
    type: "fill",
    difficulty: 2,
    prompt: "写出 3×3 矩阵的输出内容（三行）。",
    code: "#include <stdio.h>\nint main(void) {\n    int n[3][3], i, j;\n    for (i = 0; i < 3; i++) {\n        for (j = 0; j < 3; j++) {\n            n[i][j] = i + j;\n            printf(\"%d  \", n[i][j]);\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}",
    accept: [
      "0 1 2\n1 2 3\n2 3 4",
      "0  1  2\n1  2  3\n2  3  4",
      "012123234"
    ],
    explanation: "每个元素等于行下标加列下标，因此三行分别是 0 1 2、1 2 3、2 3 4。"
  },
  {
    id: "read-017",
    category: "程序阅读",
    source: "2020-21 C",
    type: "fill",
    difficulty: 2,
    prompt: "写出程序依次输出的 8 个数字。",
    code: "#include <stdio.h>\n#define N 4\nint main(void) {\n    int i;\n    int x1 = 1, x2 = 2;\n    for (i = 1; i <= N; i++) {\n        printf(\"%4d%4d\", x1, x2);\n        if (i % 2 == 0) printf(\"\\n\");\n        x1 = x1 + x2;\n        x2 = x2 + x1;\n    }\n    return 0;\n}",
    accept: ["1 2 3 5 8 13 21 34", "12358132134"],
    explanation: "每次同时更新 x1、x2，形成 1、2、3、5、8、13、21、34 的递推序列。"
  },
  {
    id: "read-018",
    category: "程序阅读",
    source: "2019-20 C",
    type: "fill",
    difficulty: 3,
    prompt: "写出程序输出结果。",
    code: "int fun(int x, int y) {\n    static int m = 0, i = 2;\n    i += m + 1;\n    m = i + x + y;\n    return m;\n}\nint main(void) {\n    int j = 1, m = 1, k;\n    k = fun(j, m); printf(\"%d,\", k);\n    k = fun(j, m); printf(\"%d\\n\", k);\n    return 0;\n}",
    accept: ["5,11", "5, 11", "5 11"],
    explanation: "第一次 i=3、m=5；第二次静态 i=3、m=5 保留，i+=6 得 9，m=9+1+1=11。"
  },
  {
    id: "read-019",
    category: "程序阅读",
    source: "2019-20 C",
    type: "fill",
    difficulty: 3,
    prompt: "写出数组 y 的四个输出值。",
    code: "#include <stdio.h>\n#define N 4\nvoid fun(int a[][N], int b[]) {\n    int i;\n    for (i = 0; i < N; i++)\n        b[i] = a[i][i] - a[i][N - 1 - i];\n}\nint main(void) {\n    int x[N][N]={{1,2,3,4},{5,6,7,8},{9,10,11,12},{13,14,15,16}}, y[N], i;\n    fun(x, y);\n    for (i = 0; i < N; i++) printf(\"%d,\", y[i]);\n    return 0;\n}",
    accept: ["-3,-1,3,3", "-3, -1, 3, 3", "-3-133"],
    explanation: "b[i] 保存第 i 行主对角线元素减副对角线元素：1-4=-3、6-7=-1、11-8=3、16-13=3。"
  },
  {
    id: "read-020",
    category: "程序阅读",
    source: "2019-20 C",
    type: "fill",
    difficulty: 1,
    prompt: "程序的输出结果是 ______。",
    code: "int main(void) {\n    int i, s = 0, t[] = {1,2,3,4,5,6,7,8,9};\n    for (i = 0; i < 9; i += 2)\n        s += *(t + i);\n    printf(\"%d\\n\", s);\n    return 0;\n}",
    accept: ["25"],
    explanation: "i 依次为 0、2、4、6、8，累加 t[0]+t[2]+t[4]+t[6]+t[8]=1+3+5+7+9=25。"
  }
);

window.C_LANGUAGE_QUIZ_BANK.push(
  {
    id: "function-001",
    category: "函数与作用域",
    source: "2007-08 B",
    type: "single",
    difficulty: 1,
    prompt: "C 语言允许函数值类型缺省定义，此时函数返回值隐含的类型是（ ）。",
    options: ["char", "int", "void", "double"],
    answer: 1,
    explanation: "在传统 C 语言规则中，未明确写出函数返回值类型时默认为 int。现代 C 标准不建议依赖这一旧规则。"
  },
  {
    id: "function-002",
    category: "函数与作用域",
    source: "2020-21 C",
    type: "single",
    difficulty: 1,
    prompt: "C 语言中，函数返回值的类型主要由（ ）决定。",
    options: [
      "函数定义时指定的返回类型",
      "return 后表达式的类型",
      "实参类型",
      "形参类型"
    ],
    answer: 0,
    explanation: "函数调用产生的最终值类型以函数定义时声明的返回类型为准，return 表达式会按该类型转换。"
  },
  {
    id: "function-003",
    category: "函数与作用域",
    source: "综合卷",
    type: "single",
    difficulty: 1,
    prompt: "若要从被调用函数返回一个函数值，被调用函数中必须包含（ ）语句。",
    options: ["break", "continue", "return", "goto"],
    answer: 2,
    explanation: "return 语句用于结束当前函数并把结果返回给调用者。"
  },
  {
    id: "function-004",
    category: "函数与作用域",
    source: "2019-20 C",
    type: "single",
    difficulty: 1,
    prompt: "改变普通值传递函数中形参的值，不会改变对应实参的值。这是因为（ ）。",
    options: [
      "形参和实参通常占用不同的存储空间",
      "实参一定是常量",
      "形参不能修改",
      "函数不能传值"
    ],
    answer: 0,
    explanation: "值传递时，实参的值复制给形参；函数只修改自己的形参副本。若需要修改调用者变量，可传指针。"
  },
  {
    id: "function-005",
    category: "函数与作用域",
    source: "2019-20 C",
    type: "single",
    difficulty: 1,
    prompt: "在一个 C 源程序文件中定义的全局变量，其作用域是（ ）。",
    options: [
      "由定义位置和 extern 声明共同决定",
      "必然是程序的全部范围",
      "仅所在函数",
      "仅 main 函数"
    ],
    answer: 0,
    explanation: "全局变量默认从定义处到文件末尾可见，其他位置或文件可通过 extern 声明扩展访问；是否可在其他编译单元使用受声明限制。"
  },
  {
    id: "function-006",
    category: "函数与作用域",
    source: "2020-21 C",
    type: "single",
    difficulty: 1,
    prompt: "在 C 语言中，表示静态存储类别的关键字是（ ）。",
    options: ["auto", "register", "static", "extern"],
    answer: 2,
    explanation: "static 用于声明静态存储期对象，也可用于限制文件作用域标识符的链接属性。"
  },
  {
    id: "function-007",
    category: "函数与作用域",
    source: "2019-20 软开",
    type: "single",
    difficulty: 1,
    prompt: "函数中未指定存储类别的局部变量，隐含的存储类别是（ ）。",
    options: ["static", "auto", "extern", "register"],
    answer: 1,
    explanation: "普通局部变量默认具有自动存储期，相当于 auto；进入作用域时建立，离开时释放。"
  },
  {
    id: "function-008",
    category: "函数与作用域",
    source: "2019-20 软开",
    type: "single",
    difficulty: 1,
    prompt: "判断：一个静态局部变量的作用域和生命周期都是一样的。",
    options: ["正确", "错误"],
    answer: 1,
    explanation: "静态局部变量的作用域仍在所在函数内，但生命周期贯穿整个程序运行期间，两者不同。"
  },
  {
    id: "function-009",
    category: "函数与作用域",
    source: "2019-20 软开",
    type: "single",
    difficulty: 1,
    prompt: "判断：在函数调用时，主调函数的实参和被调函数对应的形参，类型可以不一致。",
    options: ["正确", "错误"],
    answer: 0,
    explanation: "类型不一致时，C 可按规则进行转换，但可能造成精度损失或未定义行为；原型检查有助于发现不匹配。"
  },
  {
    id: "function-010",
    category: "函数与作用域",
    source: "2019-20 软开",
    type: "single",
    difficulty: 1,
    prompt: "判断：如果函数的类型与返回值表达式类型不一致，以函数的声明类型为准进行转换。",
    options: ["正确", "错误"],
    answer: 0,
    explanation: "return 表达式会转换为函数声明的返回类型，因此最终函数值类型由函数类型决定。"
  },
  {
    id: "function-011",
    category: "函数与作用域",
    source: "2013-14 C",
    type: "single",
    difficulty: 1,
    prompt: "C 语言的函数不可以嵌套定义，但是可以（ ）。",
    options: ["嵌套调用", "重复定义 main", "在函数中赋值定义其他函数", "没有返回值"],
    answer: 0,
    explanation: "函数可在函数体内调用另一个函数，但不能在函数体内再定义函数。"
  },
  {
    id: "function-012",
    category: "函数与作用域",
    source: "2014-15 C",
    type: "single",
    difficulty: 1,
    prompt: "判断：在定义函数时，可以没有形参。",
    options: ["正确", "错误"],
    answer: 0,
    explanation: "函数参数列表可以为空，例如 `int getValue(void)` 或传统写法的 `int getValue()`。"
  },
  {
    id: "function-013",
    category: "函数与作用域",
    source: "2019-20 C",
    type: "single",
    difficulty: 1,
    prompt: "函数的（ ）调用是一个函数直接或间接地调用它自身。",
    options: ["嵌套", "递归", "链式", "并行"],
    answer: 1,
    explanation: "函数直接或间接调用自身称为递归调用。"
  },
  {
    id: "function-014",
    category: "函数与作用域",
    source: "2007-08 B",
    type: "single",
    difficulty: 1,
    prompt: "若 `int b[]={1,2,3,4}, *p=b, y;`，执行 `y=*p++;` 后，y 的值是（ ）。",
    options: ["2", "1", "3", "4"],
    answer: 1,
    explanation: "后缀 ++ 的优先级高于 *，表达式按 `*(p++)` 计算：先取 *p 的旧值 1 赋给 y，再让 p 指向下一个元素。"
  },
  {
    id: "function-015",
    category: "函数与作用域",
    source: "2007-08 A",
    type: "single",
    difficulty: 1,
    prompt: "有程序 `int y=1; static int z=4; z++; ++y; return(y*z);`，在 main 中连续调用三次，三次函数返回值依次是（ ）。",
    options: ["10、12、14", "10、10、10", "10、11、12", "9、10、11"],
    answer: 0,
    explanation: "z 是静态局部变量，调用之间保留值，每次从 5、6、7 递增；y 每次重新初始化为 1，自增后为 2，返回值依次为 10、12、14。"
  },
  {
    id: "function-016",
    category: "指针",
    source: "2007-08 B",
    type: "single",
    difficulty: 1,
    prompt: "变量的指针，其含义通常是指变量的（ ）。",
    options: ["值", "地址", "名称", "一个标志"],
    answer: 1,
    explanation: "指针保存的是对象在内存中的地址。"
  },
  {
    id: "function-017",
    category: "指针",
    source: "2013-14 软开",
    type: "single",
    difficulty: 1,
    prompt: "若有说明 `int a=3,*p1;`，则正确的赋值表达式是（ ）。",
    options: ["*p1=&a", "a=&p1", "p1=*a", "p1=&a"],
    answer: 3,
    explanation: "p1 是整型指针，可保存整型变量 a 的地址，因此写 `p1=&a`。"
  },
  {
    id: "function-018",
    category: "指针",
    source: "2020-21 C",
    type: "single",
    difficulty: 1,
    prompt: "若有 `int n=2,*p=&n,*q=p;`，下列非法赋值语句是（ ）。",
    options: ["p=q", "*p=*q", "n=*q", "p=n"],
    answer: 3,
    explanation: "p 是指针，n 是整数，不能把整数值直接赋给指针变量 p。"
  },
  {
    id: "function-019",
    category: "指针",
    source: "2014-15 C",
    type: "single",
    difficulty: 1,
    prompt: "定义函数 `int fun(int *p){return *p;}`，该函数的返回值是（ ）。",
    options: [
      "不确定值",
      "形参 p 中存放的地址",
      "p 所指向存储单元中的值",
      "形参 p 的地址"
    ],
    answer: 2,
    explanation: "*p 表示对 p 解引用，得到 p 指向的整数对象的值。"
  },
  {
    id: "function-020",
    category: "指针",
    source: "2013-14 C",
    type: "single",
    difficulty: 1,
    prompt: "有 `int m[]={2,4,6,8}; int *k=m;`，下列表达式的值为 6 的是（ ）。",
    options: ["*(k+2)", "k+2", "*k+2", "*k+=2"],
    answer: 0,
    explanation: "k+2 指向第 3 个元素 6，解引用后 `*(k+2)` 的值为 6。"
  },
  {
    id: "function-021",
    category: "指针",
    source: "2007-08 A",
    type: "single",
    difficulty: 2,
    prompt: "有 `int a[]={5,8,7,6,2,7,3}; int y,*p=&a[1]; y=(*--p)++;`，执行后 y 和 a[0] 分别为（ ）。",
    options: ["8 和 5", "5 和 6", "5 和 5", "6 和 5"],
    answer: 1,
    explanation: "p 原指向 a[1]；--p 后指向 a[0]；`(*p)++` 先把 a[0] 的旧值 5 赋给 y，再把 a[0] 增至 6。"
  },
  {
    id: "function-022",
    category: "指针",
    source: "2020-21 C",
    type: "fill",
    difficulty: 1,
    prompt: "有 `int b=5,*p=&b;`，若 b 的地址为 4000，则 `printf(\"%d,%d\",p,*p);` 输出 ______。",
    accept: ["4000,5", "4000，5"],
    explanation: "p 保存 b 的地址 4000；*p 解引用得到 b 的值 5。"
  },
  {
    id: "function-023",
    category: "指针",
    source: "2019-20 C",
    type: "fill",
    difficulty: 1,
    prompt: "将数组 a 的首地址赋给指针变量 p 的语句是 ______。",
    accept: ["p=a;", "p=a", "p=&a[0];", "p=&a[0]", "p = a;", "p = &a[0];"],
    explanation: "数组名在表达式中通常转换为首元素地址，可写 `p=a;`，也可写 `p=&a[0];`。"
  },
  {
    id: "function-024",
    category: "指针",
    source: "2007-08 A",
    type: "single",
    difficulty: 1,
    prompt: "若 `int a[]={1,2,3}, *p;`，下列赋值语句正确的是（ ）。",
    options: ["p=1;", "*(a+1)=a;", "p=a;", "*p=a;"],
    answer: 2,
    explanation: "a 表示首元素地址，p 是整型指针，因此 `p=a;` 合法。"
  },
  {
    id: "function-025",
    category: "结构体",
    source: "2007-08 B",
    type: "single",
    difficulty: 1,
    prompt: "有 `struct student{int age; int num;} std,*p; p=&std;`，下列引用 age 的方式不正确的是（ ）。",
    options: ["std.age", "p->age", "(*p).age", "*p.age"],
    answer: 3,
    explanation: "`.` 的优先级高于 `*`，`*p.age` 会被理解为 `*(p.age)`；应写 `(*p).age` 或 `p->age`。"
  }
);

window.C_LANGUAGE_QUIZ_BANK.push(
  {
    id: "string-001",
    category: "字符串",
    source: "2014-15 C",
    type: "single",
    difficulty: 1,
    prompt: "有定义 `char a[]=\"xyz\", b[]={'x','y','z'};`，下列叙述正确的是（ ）。",
    options: [
      "数组 a 和 b 长度相同",
      "a 的长度小于 b",
      "a 的长度大于 b",
      "无法比较"
    ],
    answer: 2,
    explanation: "字符串初始化会额外放入 '\\0'，所以 a 占 4 字节；b 只初始化 3 个字符，占 3 字节。"
  },
  {
    id: "string-002",
    category: "字符串",
    source: "2020-21 C",
    type: "single",
    difficulty: 1,
    prompt: "已知 `char x[]=\"hello\", y[]={'h','e','a','b','e'};`，关于两个数组长度的正确描述是（ ）。",
    options: ["相同", "x 大于 y", "x 小于 y", "以上都不对"],
    answer: 1,
    explanation: "x 使用字符串初始化，长度包括末尾 '\\0'，共 6；y 显式初始化 5 个字符，长度为 5。"
  },
  {
    id: "string-003",
    category: "字符串",
    source: "2013-14 软开",
    type: "single",
    difficulty: 1,
    prompt: "有 `char str[]=\"good\\0morning\\n\"; printf(\"%s\",str);`，输出是（ ）。",
    options: [
      "good\\0morning\\n",
      "good\\0morning",
      "good morning",
      "good"
    ],
    answer: 3,
    explanation: "%s 从给定地址开始输出，遇到第一个 '\\0' 就停止，因此只输出 good。"
  },
  {
    id: "string-004",
    category: "字符串",
    source: "综合卷",
    type: "single",
    difficulty: 1,
    prompt: "有 `char c[5]={'a','b','\\0','c','\\0'}; printf(\"%s\",c);`，输出是（ ）。",
    options: ["ab", "abc", "a b", "abc c"],
    answer: 0,
    explanation: "字符串输出在第一个 '\\0' 处结束，因此只显示 ab。"
  },
  {
    id: "string-005",
    category: "字符串",
    source: "2019-20 C",
    type: "fill",
    difficulty: 1,
    prompt: "已知 `char s[]={\"Hello!\"};`，数组 s 共含有 ______ 个元素。",
    accept: ["7"],
    explanation: "Hello! 有 6 个字符，字符串初始化还会存入结尾 '\\0'，共 7 个元素。"
  },
  {
    id: "string-006",
    category: "字符串",
    source: "综合卷",
    type: "single",
    difficulty: 1,
    prompt: "下列不正确的字符串常量是（ ）。",
    options: ["'abc'", "\"12'12\"", "\"0\"", "\"  \""],
    answer: 0,
    explanation: "字符串常量必须用双引号，`'abc'` 使用了单引号且包含多个字符，不合法。"
  },
  {
    id: "string-007",
    category: "字符串",
    source: "2007-08 A",
    type: "single",
    difficulty: 1,
    prompt: "有 `char a[20]=\"95\", b[]=\"windows\";`，执行 `printf(\"%s\",strcat(a,b));`，输出是（ ）。",
    options: ["95windows", "windows", "95", "windows95"],
    answer: 0,
    explanation: "strcat 把 b 连接到 a 的字符串末尾，结果保存在 a 中，因此输出 95windows。"
  },
  {
    id: "string-008",
    category: "字符串",
    source: "2007-08 B",
    type: "single",
    difficulty: 1,
    prompt: "若要求从键盘读入含有空格字符的字符串，试卷中通常应使用（ ）。",
    options: ["getc()", "gets()", "getchar()", "scanf(\"%d\")"],
    answer: 1,
    explanation: "在传统 C 考试中，gets 可读取整行并保留空格；现代 C 开发中不推荐使用 gets，因其无法限制输入长度。"
  },
  {
    id: "string-009",
    category: "字符串",
    source: "综合卷",
    type: "single",
    difficulty: 1,
    prompt: "要判断两个字符串 a 和 b 是否满足 a 大于 b，应使用（ ）。",
    options: ["if(a>b)", "if(strcmp(a,b))", "if(strcmp(b,a)>0)", "if(strcmp(a,b)>0)"],
    answer: 3,
    explanation: "字符数组名不能直接用 > 比较内容；strcmp(a,b)>0 表示 a 指向的字符串字典序大于 b。"
  },
  {
    id: "string-010",
    category: "字符串",
    source: "2013-14 C",
    type: "single",
    difficulty: 1,
    prompt: "不能把字符串 \"Hello!\" 赋给字符数组 b 的语句是（ ）。",
    options: [
      "char b[10]={'H','e','l','l','o','!'};",
      "char b[10]; b=\"Hello!\";",
      "char b[10]; strcpy(b,\"Hello!\");",
      "char b[10]=\"Hello!\";"
    ],
    answer: 1,
    explanation: "字符数组不能像普通变量那样整体赋值，应使用初始化或 strcpy 等函数。"
  },
  {
    id: "string-011",
    category: "字符串",
    source: "2019-20 C",
    type: "fill",
    difficulty: 1,
    prompt: "若输入字符串 `abcde` 后回车，则 `while((ch=getchar())!='\\n') printf(\"*\");` 的循环体执行 ______ 次。",
    accept: ["5"],
    explanation: "a、b、c、d、e 共 5 个字符会进入循环；读到回车时条件为假，循环结束。"
  },
  {
    id: "string-012",
    category: "字符串",
    source: "2014-15 C",
    type: "fill",
    difficulty: 1,
    prompt: "已知 i=5，则表达式 `(i>5)?0:1` 的值是 ______。",
    accept: ["1"],
    explanation: "i>5 为假，因此条件表达式取冒号后的值 1。"
  },
  {
    id: "string-013",
    category: "字符串",
    source: "综合卷",
    type: "single",
    difficulty: 1,
    prompt: "执行 `int a=24; printf(\"%o\",a);`，输出是（ ）。",
    options: ["24", "30", "18", "11000"],
    answer: 1,
    explanation: "%o 按八进制输出；十进制 24 等于八进制 30。"
  },
  {
    id: "string-014",
    category: "字符串",
    source: "2007-08 B",
    type: "single",
    difficulty: 2,
    prompt: "有程序段 `char ch1='a',ch2='b'; ch1=ch1-32; ch2=ch2-32; printf(\"%c %c\",ch1,ch2);`，输出是（ ）。",
    options: ["a b", "A B", "97 98", "AB"],
    answer: 1,
    explanation: "小写字母的 ASCII 值比对应大写字母大 32，减去 32 后分别变为 A、B，中间保留一个空格。"
  },
  {
    id: "string-015",
    category: "字符串",
    source: "2007-08 B",
    type: "fill",
    difficulty: 1,
    prompt: "已知 'A' 的 ASCII 值为 65，执行 `c2='a'+'6'-'3';` 后，c2 表示的字符是 ______。",
    accept: ["d", "'d'", "100"],
    explanation: "'a' 为 97，'6'-'3'=3，97+3=100，对应字符 d。"
  },
  {
    id: "string-016",
    category: "字符串",
    source: "2019-20 软开",
    type: "single",
    difficulty: 1,
    prompt: "判断：在 C 语言中，字符串常量是用双引号括起来的一串字符。",
    options: ["正确", "错误"],
    answer: 0,
    explanation: "字符串常量使用双引号；字符常量使用单引号。"
  },
  {
    id: "string-017",
    category: "字符串",
    source: "综合卷",
    type: "single",
    difficulty: 1,
    prompt: "引用标准库函数 `strlen`、`strcmp` 等时，通常需要包含的头文件是（ ）。",
    options: ["stdio.h", "string.h", "math.h", "stdlib.h"],
    answer: 1,
    explanation: "常见字符串处理函数的声明位于 <string.h>。"
  },
  {
    id: "string-018",
    category: "字符串",
    source: "2019-20 C",
    type: "fill",
    difficulty: 2,
    prompt: "有 `char a[]=\"Program\", *ptr;`，执行 `for(ptr=a;ptr<a+7;ptr+=2) putchar(*ptr);`，输出是 ______。",
    accept: ["Poga"],
    explanation: "依次取下标 0、2、4、6 的字符：P、o、g、a，输出 Poga。"
  }
);

window.C_LANGUAGE_QUIZ_BANK.push(
  {
    id: "array-001",
    category: "数组",
    source: "2007-08 B",
    type: "single",
    difficulty: 1,
    prompt: "下列能正确定义一维数组的选项是（ ）。",
    options: [
      "int a[5]={0,1,2,3,4,5};",
      "char a[5]={0,1,2,3,4,5};",
      "char a={'A','B','C'};",
      "char a[5]=\"0123\";"
    ],
    answer: 3,
    explanation: "前两项初始值个数超过数组长度；第三项遗漏数组长度；`char a[5]=\"0123\"` 合法，并会自动在末尾放入 '\\0'。"
  },
  {
    id: "array-002",
    category: "数组",
    source: "2007-08 A",
    type: "single",
    difficulty: 1,
    prompt: "下列二维数组定义中，正确的是（ ）。",
    options: [
      "int x[][]={1,2,3,4,5,6};",
      "int x[2][]={1,2,3,4,5,6};",
      "int x[2,3]={1,2,3,4,5,6};",
      "int x[][3]={1,2,3,4,5,6};"
    ],
    answer: 3,
    explanation: "二维数组可以省略第一维大小，但必须给出列数；C 语言下标也不能写成 `x[2,3]`。"
  },
  {
    id: "array-003",
    category: "数组",
    source: "2007-08 B",
    type: "single",
    difficulty: 1,
    prompt: "下列二维数组定义中，错误的是（ ）。",
    options: [
      "int x[][3]={0};",
      "int x[2][3]={{1,2},{3,4},{5,6}};",
      "int x[][3]={{1,2,3},{4,5,6}};",
      "int x[2][3]={1,2,3,4,5,6};"
    ],
    answer: 1,
    explanation: "声明第一维大小为 2，却给出了 3 个初始化行，超出数组容量。"
  },
  {
    id: "array-004",
    category: "数组",
    source: "2020-21 C",
    type: "single",
    difficulty: 1,
    prompt: "有定义 `int a[][3]={{1,2,3},{4,5},{6,7}};`，数组 a 的第一维大小是（ ）。",
    options: ["2", "3", "4", "无确定值"],
    answer: 1,
    explanation: "初始化列表中共有 3 个子列表，因此第一维大小为 3。"
  },
  {
    id: "array-005",
    category: "数组",
    source: "综合卷",
    type: "single",
    difficulty: 1,
    prompt: "若有定义 `int a[3][5]={{2},{2,6},{2,6,2}};`，数组 a 共包含多少个元素？",
    options: ["6", "7", "15", "不确定"],
    answer: 2,
    explanation: "未显式初始化的元素自动补 0，但数组元素总数仍由声明决定：3×5=15。"
  },
  {
    id: "array-006",
    category: "数组",
    source: "2014-15 C",
    type: "single",
    difficulty: 1,
    prompt: "二维数组 a 有 m 行 n 列，在 `a[i][j]` 之前的元素个数是（ ）。",
    options: ["j*n+i", "i*n+j", "i*n+j-1", "i*n+j+1"],
    answer: 1,
    explanation: "二维数组按行连续存放，前 i 行共有 i*n 个元素，本行 a[i][j] 前面还有 j 个元素。"
  },
  {
    id: "array-007",
    category: "数组",
    source: "综合卷",
    type: "single",
    difficulty: 1,
    prompt: "若有说明 `int a[3][4];`，下列对数组元素的引用中非法的是（ ）。",
    options: ["a[0][2*1]", "a[1][3]", "a[4-2][0]", "a[0][4]"],
    answer: 3,
    explanation: "列下标有效范围是 0 到 3，`a[0][4]` 越界。"
  },
  {
    id: "array-008",
    category: "数组",
    source: "2013-14 C",
    type: "single",
    difficulty: 1,
    prompt: "下列能正确初始化一维数组的是（ ）。",
    options: ["int a[10]={0};", "int a[10]=0;", "int a[];", "int a[2]={1,2,3};"],
    answer: 0,
    explanation: "`int a[10]={0};` 合法，第一个元素为 0，其余元素自动补 0。"
  },
  {
    id: "array-009",
    category: "数组",
    source: "2019-20 C",
    type: "single",
    difficulty: 1,
    prompt: "在试卷采用的 C 语言环境中，下列定义数组的语句正确的是（ ）。",
    options: ["int N=10; int x[N];", "#define N 10  int x[N];", "int x[0......9];", "int x[];"],
    answer: 1,
    explanation: "数组长度必须是编译期可确定的整数常量表达式；宏 N 展开为常量 10，因此合法。"
  },
  {
    id: "array-010",
    category: "数组",
    source: "2014-15 C",
    type: "single",
    difficulty: 2,
    prompt: "有 `int k; int a[3][4]={1,2,3,4,5,6,7,8,9,10,11,12};`，执行 `for(k=0;k<3;k++) printf(\"%d\",a[k][k]);`，输出是（ ）。",
    options: ["149", "258", "1611", "3712"],
    answer: 2,
    explanation: "取 a[0][0]=1、a[1][1]=6、a[2][2]=11，连续输出为 1611。"
  },
  {
    id: "array-011",
    category: "数组",
    source: "2007-08 A",
    type: "single",
    difficulty: 2,
    prompt: "有 `int x[3][3]={1,2,3,4,5,6,7,8,9};`，执行 `for(i=0;i<3;i++) printf(\"%d\",x[i][2-i]);`，输出是（ ）。",
    options: ["147", "159", "369", "357"],
    answer: 3,
    explanation: "依次访问 x[0][2]=3、x[1][1]=5、x[2][0]=7，输出 357。"
  },
  {
    id: "array-012",
    category: "数组",
    source: "2014-15 C",
    type: "single",
    difficulty: 1,
    prompt: "在 `int a[10]={9,4,12,8,2,10,7,5,1,3};` 中，数值最小的元素下标是（ ）。",
    options: ["0", "4", "7", "8"],
    answer: 3,
    explanation: "最小值是 1，位于数组下标 8。"
  },
  {
    id: "array-013",
    category: "数组",
    source: "2014-15 C",
    type: "fill",
    difficulty: 1,
    prompt: "有 `int a[5]={1,3,5,7,9},*p; p=&a[2];`，表达式 `++(*p)` 的值是 ______。",
    accept: ["6"],
    explanation: "p 指向 a[2]=5，`++(*p)` 将 5 加 1，表达式的值为 6。"
  },
  {
    id: "array-014",
    category: "数组",
    source: "2014-15 C",
    type: "single",
    difficulty: 2,
    prompt: "有 `int a[8]={1,9,8,0,4,2,5,3};`，数值为 2 的表达式是（ ）。",
    options: ["*a", "a[6]", "*a+1", "*(a+1)+5"],
    answer: 2,
    explanation: "*a 是 a[0]=1，因此 *a+1 的值为 2；a[6]=5，*(a+1)+5=9+5=14。"
  },
  {
    id: "array-015",
    category: "数组",
    source: "2014-15 C",
    type: "fill",
    difficulty: 1,
    prompt: "有 `int a[5][5]`，则数组元素总数为 ______。",
    accept: ["25"],
    explanation: "5 行 5 列，共有 5×5=25 个元素。"
  },
  {
    id: "array-016",
    category: "数组",
    source: "2019-20 C",
    type: "fill",
    difficulty: 2,
    prompt: "有 `int a[3][2]={{1,2},{3,4},{5,6}},*p=a[0];`，执行 `printf(\"%d\",*(p+4));`，输出结果是 ______。",
    accept: ["5"],
    explanation: "二维数组按行连续存放，起始元素序列为 1,2,3,4,5,6；p+4 指向第 5 个元素，即 5。"
  },
  {
    id: "array-017",
    category: "数组",
    source: "2020-21 C",
    type: "fill",
    difficulty: 2,
    prompt: "有 `int a[2][3]={2,4,6,8,10,12};`，表达式 `*(&a[0][0]+5)` 的值是 ______。",
    accept: ["12"],
    explanation: "从 a[0][0] 连续向后移动 5 个整数，指向 a 的最后一个元素 12。"
  },
  {
    id: "array-018",
    category: "数组",
    source: "2020-21 C",
    type: "fill",
    difficulty: 2,
    prompt: "有 `int a[2][3]={2,4,6,8,10,12}; int (*p)[3]=a;`，则 `*(*(p+1)+1)` 的值是 ______。",
    accept: ["10"],
    explanation: "p 是指向含 3 个 int 的数组指针；p+1 指向第二行，再向后移动 1 个元素并解引用，得到 10。"
  },
  {
    id: "array-019",
    category: "数组",
    source: "2019-20 软开",
    type: "single",
    difficulty: 1,
    prompt: "语句 `int (*p)[5];` 定义的是（ ）。",
    options: ["5 个整型指针组成的数组", "指向含 5 个整数的数组的指针", "返回指针的函数", "指向整数的 5 级指针"],
    answer: 1,
    explanation: "圆括号使 p 先与 * 结合，因此 p 是指针；它指向类型为 `int[5]` 的数组。"
  },
  {
    id: "array-020",
    category: "数组",
    source: "2019-20 C",
    type: "single",
    difficulty: 1,
    prompt: "C 语言中数组名通常可以看作（ ），不能直接进行自增或赋值。",
    options: ["普通整型变量", "常量地址", "函数返回值", "字符串常量"],
    answer: 1,
    explanation: "数组名在多数表达式中转换为指向首元素的地址，是地址常量，不能被重新赋值或执行自增。"
  }
);

window.C_LANGUAGE_QUIZ_BANK.push(
  {
    id: "control-001",
    category: "选择与循环",
    source: "2007-08 B",
    type: "single",
    difficulty: 1,
    prompt: "在嵌套使用 if 语句时，C 语言规定 else 总是与（ ）配对。",
    options: [
      "之前与其缩进相同的 if",
      "之前最近的 if",
      "之前最近的且尚未配对的 if",
      "之前的第一个 if"
    ],
    answer: 2,
    explanation: "else 遵循“就近配对”原则，与它之前最近的、尚未配对的 if 配对；缩进不决定配对关系。"
  },
  {
    id: "control-002",
    category: "选择与循环",
    source: "2007-08 A",
    type: "single",
    difficulty: 2,
    prompt: "有程序段：`int x=1,a=0,b=0,s=0; switch(x){case 1:a++; case 2:b++; printf(\"%d\",b); case 3:a++;b++;break; case 4:a++;b++;} printf(\"s=%d\",a+b);`，输出是（ ）。",
    options: ["1s=1", "1s=4", "11s=2", "输出不确定"],
    answer: 1,
    explanation: "case 1 执行 a++ 后因没有 break 继续执行 case 2，b 变为 1 并输出 1；随后穿透到 case 3，a、b 再各加 1，得到 a=2、b=2，s=4。"
  },
  {
    id: "control-003",
    category: "选择与循环",
    source: "2014-15 C",
    type: "single",
    difficulty: 1,
    prompt: "关于 switch 语句和 break 语句，下列说法正确的是（ ）。",
    options: [
      "switch 中必须使用 break",
      "break 只能用于 switch",
      "switch 中可根据需要使用或不使用 break",
      "break 是 switch 语句的一部分"
    ],
    answer: 2,
    explanation: "break 用来结束当前 switch 分支或循环；不使用 break 时会继续执行后续 case，形成穿透。"
  },
  {
    id: "control-004",
    category: "选择与循环",
    source: "2007-08 B",
    type: "single",
    difficulty: 2,
    prompt: "有程序段：`int x=1,y=0,a=0,b=0; switch(x){case 1:switch(y){case 0:a++;break;case 1:b++;break;} case 2:a++;b++;break; case 3:a++;b++;}`，输出是（ ）。",
    options: ["a=2,b=1", "a=1,b=1", "a=2,b=2", "a=1,b=2"],
    answer: 0,
    explanation: "外层 case 1 中，内层 case 0 执行 a++；内层 break 只结束内层 switch。外层 case 1 没 break，继续执行 case 2，a++、b++ 后得到 a=2、b=1。"
  },
  {
    id: "control-005",
    category: "选择与循环",
    source: "2013-14 C",
    type: "single",
    difficulty: 1,
    prompt: "若 `a=-14,b=3`，条件表达式 `a<b ? a : b+1` 的值是（ ）。",
    options: ["-14", "-13", "3", "4"],
    answer: 0,
    explanation: "a<b 为真，条件运算取冒号前的值 a，因此结果为 -14。"
  },
  {
    id: "control-006",
    category: "选择与循环",
    source: "2019-20 软开",
    type: "single",
    difficulty: 1,
    prompt: "在 C 语言中，do-while 与 while 循环的主要区别是（ ）。",
    options: [
      "do-while 可以从外部转入循环体内",
      "while 的条件更严格",
      "do-while 的循环体至少执行一次",
      "do-while 的循环体不能是复合语句"
    ],
    answer: 2,
    explanation: "do-while 先执行循环体，再判断条件，因此循环体至少执行一次；while 先判断条件，可能一次也不执行。"
  },
  {
    id: "control-007",
    category: "选择与循环",
    source: "2019-20 C",
    type: "single",
    difficulty: 1,
    prompt: "下列 `for` 循环中，循环体一次也不执行的是（ ）。",
    options: [
      "for(i=0;i<3;i++)",
      "for(i=4;i<4;i++)",
      "for(i=1;i==1;i++)",
      "for(i=0;i<=1;i++)"
    ],
    answer: 1,
    explanation: "i=4 时条件 i<4 已为假，循环体一次也不执行。"
  },
  {
    id: "control-008",
    category: "选择与循环",
    source: "2019-20 软开",
    type: "single",
    difficulty: 1,
    prompt: "对 `for(表达式1; ;表达式3)` 的正确理解是（ ）。",
    options: [
      "等价于 for(表达式1;0;表达式3)",
      "缺少一个表达式，程序一定错误",
      "等价于 for(表达式1;1;表达式3)",
      "等价于 while(0)"
    ],
    answer: 2,
    explanation: "for 的第二个表达式省略时视为恒为真，即条件按 1 处理。"
  },
  {
    id: "control-009",
    category: "选择与循环",
    source: "综合卷",
    type: "single",
    difficulty: 2,
    prompt: "语句 `for(a=0,b=0;b!=100&&a<5;a++) scanf(\"%d\",&b);` 最多执行（ ）次。",
    options: ["4", "6", "5", "1"],
    answer: 2,
    explanation: "a 从 0 开始，每次循环后加 1；当 a 为 0、1、2、3、4 时共可进入 5 次，之后 a<5 为假。"
  },
  {
    id: "control-010",
    category: "选择与循环",
    source: "2013-14 C",
    type: "single",
    difficulty: 1,
    prompt: "执行 `for(k=-1;k<0;k++) printf(\"****\\n\");`，循环体执行（ ）。",
    options: ["一次", "两次", "一次也不执行", "无限次"],
    answer: 0,
    explanation: "第一次 k=-1 满足 k<0；执行后 k 变为 0，条件为假，因此只执行一次。"
  },
  {
    id: "control-011",
    category: "选择与循环",
    source: "2014-15 C",
    type: "single",
    difficulty: 1,
    prompt: "执行 `int n; for(n=1;n<=10;n++){if(n%3==0) break; printf(\"%d\",n);}`，输出是（ ）。",
    options: ["123", "12", "1245678910", "不输出"],
    answer: 1,
    explanation: "n=1、2 时依次输出 1、2；n=3 时遇到 break，立即结束整个循环，不再输出。"
  },
  {
    id: "control-012",
    category: "选择与循环",
    source: "2014-15 C",
    type: "fill",
    difficulty: 1,
    prompt: "语句 `for(i=1; i==1; i++);` 的循环次数是 ______。",
    accept: ["1", "一次"],
    explanation: "第一次条件为真，空循环体执行并执行 i++，i 变为 2；再次判断条件为假，循环结束。"
  },
  {
    id: "control-013",
    category: "选择与循环",
    source: "综合卷",
    type: "fill",
    difficulty: 1,
    prompt: "若 `int x=5;`，执行 `while(x>0) printf(\"%d\",x--);` 时，循环体执行 ______ 次。",
    accept: ["5"],
    explanation: "x 依次以 5、4、3、2、1 判断，每次判断后减 1，共执行 5 次。"
  },
  {
    id: "control-014",
    category: "选择与循环",
    source: "2013-14 C",
    type: "single",
    difficulty: 2,
    prompt: "有程序段 `int a=-2,b=0; while(a++&&++b); printf(\"%d,%d\",a,b);`，输出是（ ）。",
    options: ["1,3", "0,2", "0,3", "1,2"],
    answer: 3,
    explanation: "前两次判断时 a++ 的旧值分别为 -2、-1，均为真，&& 继续计算 ++b；第三次 a++ 旧值为 0，逻辑短路，同时 a 增至 1。最终 a=1,b=2。"
  },
  {
    id: "control-015",
    category: "选择与循环",
    source: "2007-08 B",
    type: "single",
    difficulty: 1,
    prompt: "有程序段 `int i=2,j=4,k=8; if(k=i+j) printf(\"yes\"); else printf(\"no\");`，输出是（ ）。",
    options: ["yes", "no", "编译错误", "不确定"],
    answer: 0,
    explanation: "条件表达式 `k=i+j` 是赋值表达式，结果是 6；6 非 0，按真处理，因此输出 yes。"
  },
  {
    id: "control-016",
    category: "选择与循环",
    source: "2013-14 C",
    type: "single",
    difficulty: 1,
    prompt: "C 语言的三种循环结构是（ ）。",
    options: ["if、for、while", "for、while、do-while", "switch、for、do-while", "while、do-until、for"],
    answer: 1,
    explanation: "C 语言提供 for、while 和 do-while 三种循环语句。"
  },
  {
    id: "control-017",
    category: "选择与循环",
    source: "2019-20 软开",
    type: "single",
    difficulty: 2,
    prompt: "当 `char *s1=\"abDeG\", *s2=\"AbdEg\";` 且都先执行 `s1+=2; s2+=2;` 后，`strcmp(s1,s2)` 的结果是（ ）。",
    options: ["不确定", "正数", "零", "负数"],
    answer: 0,
    explanation: "移动后 s1 指向 \"DeG\"，s2 指向 \"dEg\"；'D' 的 ASCII 值小于 'd'，前一个字符串小于后一个，strcmp 返回负数。"
  },
  {
    id: "control-018",
    category: "选择与循环",
    source: "2007-08 A",
    type: "single",
    difficulty: 2,
    prompt: "有程序段 `int a=0,y=10; if(a=0)y--; else if(a>0)y++; else y+=y; printf(\"%d\",y);`，输出是（ ）。",
    options: ["9", "10", "20", "0"],
    answer: 2,
    explanation: "`a=0` 是赋值表达式且值为 0，所以条件为假，不进入第一个 if；a>0 也为假，最后执行 y+=y，得到 20。"
  },
  {
    id: "control-019",
    category: "选择与循环",
    source: "2014-15 C",
    type: "fill",
    difficulty: 1,
    prompt: "表达式 `!(a-b)+c-1&&b+c/2` 中，已知 `a=6,b=4,c=2`，其值是 ______。",
    accept: ["1"],
    explanation: "!(6-4)=!2=0，前半部分为 0+2-1=1，为真；&& 右侧 b+c/2=4+1=5，为真，整个逻辑表达式为 1。"
  },
  {
    id: "control-020",
    category: "选择与循环",
    source: "综合卷",
    type: "single",
    difficulty: 1,
    prompt: "在循环中，`continue` 语句的作用是（ ）。",
    options: ["结束整个程序", "结束本次循环，进入下一次判断", "结束整个循环", "只用于 switch"],
    answer: 1,
    explanation: "continue 跳过本轮循环中余下的语句，直接进入下一次循环条件判断。"
  },
  {
    id: "control-021",
    category: "选择与循环",
    source: "2013-14 C",
    type: "single",
    difficulty: 1,
    prompt: "判断：do-while 和 for 循环都是先执行循环体，再判断循环条件。",
    options: ["正确", "错误"],
    answer: 1,
    explanation: "do-while 先执行后判断；for 和 while 都是先判断条件，条件为真时才执行循环体。"
  },
  {
    id: "control-022",
    category: "选择与循环",
    source: "2019-20 软开",
    type: "single",
    difficulty: 1,
    prompt: "关于 switch 后的括号内表达式，下列说法正确的是（ ）。",
    options: ["可以是任意浮点表达式", "必须是逻辑值", "必须为整型或枚举等离散类型", "只能是字符常量"],
    answer: 2,
    explanation: "switch 的控制表达式必须是整数类型（包括字符类型等可提升为整数的离散类型），不能是普通实型。"
  }
);

window.C_LANGUAGE_QUIZ_BANK.push(
  {
    id: "debug-001",
    category: "程序改错",
    source: "2007-08 A",
    type: "coding",
    difficulty: 2,
    prompt: "找出下面程序中的 4 处错误并给出改正后的完整程序。程序功能：输入 n 个数，求其中偶数之和。",
    helper: "从预处理命令、输入地址、相等判断和输出函数大小写四处检查。",
    code: "include \"stdio.h\"\nmain()\n{\n    int a,i,n,sum=0;\n    scanf(\"%d\",n);\n    for(i=1;i<=n;i++)\n    {\n        scanf(\"%d\",&a);\n        if(a%2=0)\n            sum+=a;\n    }\n    Printf(\"%d\\n\",sum);\n}",
    explanation: "应改为 `#include <stdio.h>`、`scanf(\"%d\",&n)`、`if(a%2==0)`、`printf(...)`。",
    reference: `#include <stdio.h>

int main(void) {
    int a, i, n, sum = 0;
    scanf("%d", &n);
    for (i = 1; i <= n; i++) {
        scanf("%d", &a);
        if (a % 2 == 0)
            sum += a;
    }
    printf("%d\\n", sum);
    return 0;
}`
  },
  {
    id: "debug-002",
    category: "程序改错",
    source: "2007-08 B",
    type: "coding",
    difficulty: 3,
    prompt: "找出下面程序中的错误并按题意改正。程序功能：计算 1 + 1/2 + 1/3 + … + 1/n。",
    helper: "重点检查实参变量、函数定义后的分号、累加初值与整数除法、输出格式符。",
    code: "double fun(int m);\n{\n    double sum;\n    int i;\n    for(i=1;i<=m;i++)\n        sum+=1/i;\n    return sum;\n}\nmain()\n{\n    int n;\n    scanf(\"%d\",&n);\n    printf(\"sum=%lf\",fun(m));\n}",
    explanation: "函数定义后不能加分号；sum 应初始化为 0.0；`1/i` 应改为 `1.0/i`；调用实参 m 应改为 n。",
    reference: `#include <stdio.h>

double fun(int m) {
    double sum = 0.0;
    int i;
    for (i = 1; i <= m; i++)
        sum += 1.0 / i;
    return sum;
}

int main(void) {
    int n;
    scanf("%d", &n);
    printf("sum=%lf\\n", fun(n));
    return 0;
}`
  }
);
