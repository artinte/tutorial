/* =========================================================
   PYTHON QUICK START · 第 01 章
   py-01-07 · 运算符与表达式
   ---------------------------------------------------------
   本章第 7 个小节。
   内容只用数据描述，具体渲染见：
       js/shared/content_blocks.js
       js/shared/content_renderer.js
========================================================= */
export const py_01_07 = {
    id: "py-01-07",
    title: "运算符与表达式",
    description:
        "学习 Python 中最基本的算术运算，理解运算符、表达式和结果之间的关系，并开始建立程序计算过程的思维。",
    objectives: [
        "用 + - * / // % ** 完成算术运算",
        "理解运算符优先级，必要时用括号表达意图",
        "把一个实际计算写成表达式",
    ],
    outcomes: [
        "使用算术运算符完成简单计算，并解释运算顺序。"
    ],
    content: [
        {
            type: "paragraph",
            text:
                "前面我们已经认识了变量、整数、浮点数和布尔值。现在，我们让这些数据真正“动起来”。Python 最重要的能力之一，就是根据我们写出的表达式进行计算，并产生新的结果。"
        },
        {
            type: "paragraph",
            text:
                "例如，10 + 20 会产生 30，price * quantity 会产生商品总价，而 age >= 18 会产生 True 或 False。这些能够计算出结果的代码，就是表达式。"
        },
        {
            type: "callout",
            title: "一个非常重要的概念",
            content:
                "表达式（expression）就是一段能够产生一个结果的代码。运算符负责描述“怎么计算”，操作数则是参与计算的数据。"
        },
        {
            type: "heading",
            text: "什么是运算符？"
        },
        {
            type: "paragraph",
            text:
                "运算符可以理解成告诉 Python“要做什么”的符号。例如 + 表示加法，- 表示减法，* 表示乘法。参与运算的数据叫做操作数。"
        },
        {
            type: "code",
            language: "python",
            title: "最简单的表达式",
            content:
                `10 + 20

10 - 3

10 * 5`
        },
        {
            type: "paragraph",
            text:
                "这些代码没有保存到变量中，但 Python 依然可以计算它们。每一个表达式都会产生一个结果。"
        },
        {
            type: "paragraph",
            text:
                "这里要区分两个概念：表达式和语句。表达式是“能算出一个值的东西”，比如 10 + 20；语句是“让程序做一件事的完整指令”，比如 print(10)。后面你会看到 if 语句、for 语句——它们本身不产生值，只是告诉程序该做什么。入门阶段不用刻意记这两个术语，但心里有这根线，读文档时会轻松很多。"
        },
        {
            type: "paragraph",
            text:
                "还有一个很容易被忽略的事实：同一个符号，作用可能完全不同。+ 对数字是加法，对字符串却是拼接。这叫做“运算符重载”——符号的意思由它两边的东西决定，不由符号自己决定。"
        },
        {
            type: "code",
            language: "python",
            title: "同一个 + ，不同的意思",
            content:
                `print(5 + 3)          # 8        数字相加
print("5" + "3")      # 53       字符串拼接

print("ab" * 3)       # ababab   * 对字符串是重复`
        },
        {
            type: "attention",
            title: "符号一样，规则要看类型",
            content:
                "\"5\" + \"3\" 得到的是 \"53\" 而不是 8。所以看到 + 时，先确认两边是什么类型，再判断结果。这也是为什么前面反复强调类型——类型决定了运算符该怎么作用。"
        },
        {
            type: "animation",
            title:
                "表达式是怎么产生结果的？",
            duration: 1800,
            html:
                `
                <div class="expression-animation">

                    <div class="expression-title">
                        Python 计算
                    </div>

                    <div class="expression-row">

                        <div class="expression-item">
                            10
                        </div>

                        <div class="expression-operator">
                            +
                        </div>

                        <div class="expression-item">
                            20
                        </div>

                        <div class="expression-arrow">
                            →
                        </div>

                        <div class="expression-result">
                            30
                        </div>

                    </div>

                </div>
                `,
            css:
                `
                .expression-animation {
                    box-sizing: border-box;
                    min-height: 170px;
                    padding: 34px 24px;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                }

                .expression-title {
                    margin-bottom: 22px;
                    color: #7b8794;
                    font-size: 12px;
                    font-weight: 600;
                }

                .expression-row {
                    display: flex;
                    align-items: center;
                    gap: 14px;
                }

                .expression-item,
                .expression-result,
                .expression-operator {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    min-width: 48px;
                    height: 48px;
                    padding: 0 12px;
                    border-radius: 8px;
                    background: #ffffff;
                    border: 1px solid #dce4ec;
                    color: #263544;
                    font-size: 18px;
                    font-weight: 600;
                }

                .expression-operator {
                    min-width: 32px;
                    border: none;
                    background: transparent;
                    color: #3776AB;
                }

                .expression-arrow {
                    color: #9aa8b5;
                    font-size: 22px;
                    opacity: 0;
                    transform: translateX(-8px);
                }

                .expression-result {
                    color: #3776AB;
                    opacity: 0;
                    transform: scale(0.8);
                }
                `,
            js:
                `
                const arrow =
                    animationRoot.querySelector(
                        ".expression-arrow"
                    );

                const result =
                    animationRoot.querySelector(
                        ".expression-result"
                    );

                setTimeout(() => {

                    arrow.style.opacity = "1";
                    arrow.style.transform =
                        "translateX(0)";
                    arrow.style.transition =
                        "all 300ms ease";

                }, 500);

                setTimeout(() => {

                    result.style.opacity = "1";
                    result.style.transform =
                        "scale(1)";
                    result.style.transition =
                        "all 400ms ease";

                }, 1000);
                `
        },
        {
            type: "heading",
            text: "Python 的基本算术运算"
        },
        {
            type: "paragraph",
            text:
                "Python 提供了一组非常直观的算术运算符。它们和我们在数学中接触到的运算非常接近，但其中有几个运算符值得特别注意。"
        },
        {
            type: "code",
            language: "python",
            title: "基本算术",
            content:
                `a = 10
b = 3

print(a + b)
print(a - b)
print(a * b)
print(a / b)
print(a // b)
print(a % b)
print(a ** b)`
        },
        {
            type: "concepts",
            items: [
                "+：加法",
                "-：减法",
                "*：乘法",
                "/：普通除法，结果通常为 float",
                "//：整除，得到整除后的结果",
                "%：取余数",
                "**：幂运算"
            ]
        },
        {
            type: "paragraph",
            text:
                "其中 /、// 和 % 很值得认真理解。它们都和“除法”有关，但得到的结果完全不同。"
        },
        {
            type: "paragraph",
            text:
                "除了运算符本身，还要留意结果的类型。整数和整数做加法、减法、乘法、整除、取余，结果仍然是整数；但只要出现一个浮点数，或者是 / 运算，结果就会变成浮点数。这条规则会一路影响后面的输出格式和精度判断。"
        },
        {
            type: "code",
            language: "python",
            title: "运算结果是什么类型",
            content:
                `print(type(10 + 3))      # int
print(type(10 * 3))      # int
print(type(10 / 3))      # float

print(type(10 + 3.0))    # float   只要有一个浮点数就是 float
print(1 + 2.0)           # 3.0

print(2 ** 0.5)          # 1.4142135623730951  开平方也是浮点数`
        },
        {
            type: "paragraph",
            text:
                "这里还藏着一个 Python 的设计细节：布尔值其实是整数的一种特例。True 在内部就是 1，False 是 0，所以 True + True 会得到 2。知道这一点，以后看到“布尔值可以参与算术”就不会觉得奇怪了——但实际写代码时不要这么用，它会让读代码的人困惑。"
        },
        {
            type: "code",
            language: "python",
            title: "布尔值其实也是数字",
            content:
                `print(True + True)      # 2
print(True * 10)        # 10
print(False + 1)        # 1

print(isinstance(True, int))   # True`
        },
        {
            type: "heading",
            text:
                "普通除法 /"
        },
        {
            type: "code",
            language: "python",
            title: "普通除法",
            content:
                `print(10 / 3)
print(10 / 2)

print(type(10 / 3))
print(type(10 / 2))`
        },
        {
            type: "paragraph",
            text:
                "在 Python 中，/ 表示普通除法。即使两个整数能够整除，结果通常也会是 float。例如 10 / 2 得到 5.0，而不是整数 5。"
        },
        {
            type: "paragraph",
            text:
                "这一点是 Python 3 刻意做的设计决定。它认为“除法就是除法”，不该偷偷帮你取整——因为一旦自动取整，10 / 3 得到 3，那剩下的 0.333 就悄悄丢了，而程序不会有任何提示。宁可多给你一个浮点数，也要保证算的是真正的除法。想要取整，请显式写 //，这样意图很明确。"
        },
        {
            type: "paragraph",
            text:
                "这个决定在当年引起过不小的震动。Python 2 里 10 / 3 确实等于 3，因为两个整数相除会做“整除”。大量老代码依赖这个行为，所以 Python 3 改成真实除法时，成了一次著名的“不兼容升级”。今天你学的 Python 3 只有一种除法规则，但在读旧代码或旧教材时，要留意这个历史差异。"
        },
        {
            type: "code",
            language: "python",
            title: "结果是不是整数，一眼就能看出来",
            content:
                `print(10 / 2)                # 5.0
print(type(10 / 2))          # <class 'float'>
print((10 / 2).is_integer()) # True   值上是整数，类型仍是 float

print(10 / 3)                # 3.3333333333333335
print(10 // 3)               # 3`
        },
        {
            type: "paragraph",
            text:
                "5.0 和 5 在数学上相等，但在 Python 里类型不同。5.0 == 5 的结果是 True，可是 print(5.0) 会显示小数点。如果你希望输出不带小数点的样子，可以用 int() 转换，或者用 f-string 的格式化来控制显示——后者更好，因为它只改“怎么显示”，不改数值本身。"
        },
        {
            type: "heading",
            text:
                "整除 //"
        },
        {
            type: "code",
            language: "python",
            title: "整除",
            content:
                `print(10 // 3)
print(10 // 2)

print(17 // 5)`
        },
        {
            type: "paragraph",
            text:
                "// 可以理解为“除法以后只保留整除结果”。例如 17 除以 5，结果是 3 余 2，所以 17 // 5 得到 3。"
        },
        {
            type: "paragraph",
            text:
                "这个名字容易让人以为它只是“把小数点后面砍掉”。对正数确实是这样，但对负数就不是了。这是 Python 和其它语言一个很容易踩坑的差异，值得单独讲清楚。"
        },
        {
            type: "code",
            language: "python",
            title: "负数整除会往下走",
            content:
                `print(7 // 2)      # 3
print(-7 // 2)     # -4  ← 不是 -3

print(7 // -2)     # -4
print(-7 // -2)    # 3`
        },
        {
            type: "paragraph",
            text:
                "为什么 -7 // 2 得到 -4 而不是 -3？因为 // 的规则是“向下取整”，也就是往数轴上更小的方向走。-3.5 向下取整是 -4。可以用一个很直观的说法：// 找的是“不超过真实结果的最大整数”。在 C 语言里同样的算式会得到 -3，因为它选择把小数部分直接截断。两种做法都能自圆其说，但混用就会出错，所以看到负数整除时，先确认语言用的是哪一种。"
        },
        {
            type: "note",
            title: "一个记住它的小方法",
            content:
                "把 // 读成“最多能完整装下几份”，而不是“去掉小数”。7 块钱能买 2 块钱的东西 3 份，还余 1 块；欠 7 块钱要还 2 块的债，至少得还 4 次才能还清（第 4 次还多了一点），所以是 -4。"
        },
        {
            type: "heading",
            text:
                "取余 %"
        },
        {
            type: "paragraph",
            text:
                "% 不关心商是多少，而关心除法之后“还剩多少”。这在很多实际问题中非常有用。"
        },
        {
            type: "code",
            language: "python",
            title: "取余",
            content:
                `print(10 % 3)
print(17 % 5)
print(20 % 4)`
        },
        {
            type: "paragraph",
            text:
                "例如 17 除以 5，可以完整分成 3 组，每组 5 个，最后还剩 2 个，所以 17 % 5 的结果是 2。"
        },
        {
            type: "paragraph",
            text:
                "// 和 % 是同一件事的两面。它们之间有一条永远成立的等式：被除数 = 商 × 除数 + 余数。写成 Python 就是 a == (a // b) * b + a % b。这条等式对正数负数都成立，可以拿它验证自己对结果的理解。"
        },
        {
            type: "code",
            language: "python",
            title: "成对取回商和余数",
            content:
                `a = 17
b = 5

print(a // b)          # 3
print(a % b)           # 2

# 一次拿到两个值
print(divmod(a, b))    # (3, 2)

# 负数同样成立
print(divmod(-7, 2))   # (-4, 1)
print(-7 == (-7 // 2) * 2 + (-7 % 2))   # True`
        },
        {
            type: "paragraph",
            text:
                "divmod() 是 Python 内置函数，一次返回商和余数，比写两行 // 和 % 更清楚，也少算一次除法。处理分页、进制转换、时间拆分时，它经常比单独用两个符号更好读。"
        },
        {
            type: "paragraph",
            text:
                "取余经常用于判断一个数字是否能够被另一个数字整除。例如判断一个数字是不是偶数，就可以检查它除以 2 后的余数是不是 0。"
        },
        {
            type: "code",
            language: "python",
            title: "判断奇偶数",
            content:
                `number = 10

print(number % 2 == 0)`
        },
        {
            type: "paragraph",
            text:
                "除了判断奇偶，% 还能解决一类看起来完全无关的问题：让一组编号循环使用 3 个颜色。0、1、2、3、4 分别对应颜色 0、1、2、0、1，正好是编号除以 3 的余数。轮播图、任务轮询、环形缓冲区，本质上都是这个用法。这里用到的“逐个取编号”要等学了循环才方便写，现在先理解这个规律就够了。"
        },
        {
            type: "code",
            language: "python",
            title: "用取余做循环与分页",
            content:
                `# 循环使用 3 个颜色
for i in range(5):
    print(i, "→ 颜色", i % 3)

# 23 条数据，每页 5 条
total = 23
per_page = 5

print("完整页数:", total // per_page)          # 4
print("最后一页条数:", total % per_page)        # 3
print("总共需要页数:", (total + per_page - 1) // per_page)   # 5`
        },
        {
            type: "attention",
            title: "最后一页不满时容易少算一页",
            content:
                "23 条数据每页 5 条，23 // 5 = 4，但实际需要 5 页，因为还剩 3 条要单独占一页。所以算总页数要用 (total + per_page - 1) // per_page，这个写法叫“向上取整的整数版”。如果直接写 4，最后一页的数据就会丢掉。"
        },
        {
            type: "heading",
            text:
                "幂运算 **"
        },
        {
            type: "code",
            language: "python",
            title: "幂运算",
            content:
                `print(2 ** 3)
print(5 ** 2)
print(10 ** 0)`
        },
        {
            type: "paragraph",
            text:
                "** 表示幂运算。2 ** 3 就是 2 的 3 次方，也就是 2 × 2 × 2。"
        },
        {
            type: "paragraph",
            text:
                "幂运算就是重复相乘。上面三个式子分别会得到 8、25 和 1。最后一行值得留意：任何数的 0 次方都等于 1，这是数学上的约定，Python 也遵守它。"
        },
        {
            type: "code",
            language: "python",
            title: "幂运算的实际用途",
            content:
                `# 边长 3 的正方形面积
print(3 ** 2)

# 边长 2 的正方体体积
print(2 ** 3)

# 1.05 连续增长 3 年
print(1.05 ** 3)`
        },
        {
            type: "attention",
            title: "** 和 ^ 不是一回事",
            content:
                "数学里常用 ^ 表示乘方，但在 Python 中 ^ 是另一种运算（按位异或），不是乘方。写成 2 ^ 3 不但得不到 8，反而会得到 1。乘方一律用两个星号 **。"
        },
        {
            type: "heading",
            text: "表达式会产生结果"
        },
        {
            type: "paragraph",
            text:
                "理解运算符之后，更重要的是理解“表达式”。表达式可以看成一个计算过程：Python 执行它之后，会得到一个结果。"
        },
        {
            type: "code",
            language: "python",
            title: "表达式",
            content:
                `10 + 20

price = 100
quantity = 3

total = price * quantity

print(total)`
        },
        {
            type: "paragraph",
            text:
                "price * quantity 本身就是一个表达式。它先读取 price 和 quantity 当前引用的对象，然后执行乘法，最后得到 300。"
        },
        {
            type: "animation",
            title:
                "变量 → 运算 → 结果",
            duration: 2200,
            html:
                `
                <div class="calculation-animation">

                    <div class="calculation-card price">
                        <span class="calculation-label">
                            price
                        </span>
                        <strong>100</strong>
                    </div>

                    <div class="calculation-symbol">
                        ×
                    </div>

                    <div class="calculation-card quantity">
                        <span class="calculation-label">
                            quantity
                        </span>
                        <strong>3</strong>
                    </div>

                    <div class="calculation-symbol arrow">
                        →
                    </div>

                    <div class="calculation-card total">
                        <span class="calculation-label">
                            total
                        </span>
                        <strong>300</strong>
                    </div>

                </div>
                `,
            css:
                `
                .calculation-animation {
                    box-sizing: border-box;
                    min-height: 180px;
                    padding: 30px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;
                }

                .calculation-card {
                    width: 92px;
                    padding: 14px 10px;
                    border: 1px solid #dce4ec;
                    border-radius: 8px;
                    background: #ffffff;
                    text-align: center;
                    opacity: 0;
                    transform: translateY(8px);
                }

                .calculation-label {
                    display: block;
                    margin-bottom: 6px;
                    color: #7b8794;
                    font-size: 11px;
                }

                .calculation-card strong {
                    color: #263544;
                    font-size: 20px;
                }

                .calculation-symbol {
                    color: #3776AB;
                    font-size: 20px;
                    font-weight: 600;
                    opacity: 0;
                }

                .calculation-card.total {
                    border-color: #cbddea;
                }

                .calculation-card.total strong {
                    color: #3776AB;
                }
                `,
            js:
                `
                const price =
                    animationRoot.querySelector(
                        ".calculation-card.price"
                    );

                const quantity =
                    animationRoot.querySelector(
                        ".calculation-card.quantity"
                    );

                const symbols =
                    animationRoot.querySelectorAll(
                        ".calculation-symbol"
                    );

                const total =
                    animationRoot.querySelector(
                        ".calculation-card.total"
                    );

                setTimeout(() => {

                    price.style.opacity = "1";
                    price.style.transform =
                        "translateY(0)";
                    price.style.transition =
                        "all 300ms ease";

                }, 300);

                setTimeout(() => {

                    quantity.style.opacity = "1";
                    quantity.style.transform =
                        "translateY(0)";
                    quantity.style.transition =
                        "all 300ms ease";

                }, 700);

                setTimeout(() => {

                    symbols[0].style.opacity = "1";
                    symbols[0].style.transition =
                        "opacity 250ms ease";

                }, 1050);

                setTimeout(() => {

                    symbols[1].style.opacity = "1";
                    symbols[1].style.transition =
                        "opacity 250ms ease";

                }, 1350);

                setTimeout(() => {

                    total.style.opacity = "1";
                    total.style.transform =
                        "translateY(0)";
                    total.style.transition =
                        "all 350ms ease";

                }, 1700);
                `
        },
        {
            type: "code",
            language: "python",
            title: "把表达式保存起来",
            content:
                `price = 100
quantity = 3

total = price * quantity

print(total)

discount = 0.8

final_price = total * discount

print(final_price)`
        },
        {
            type: "paragraph",
            text:
                "这里实际上发生了两次计算。第一次计算 price * quantity，得到 300，并把结果保存到 total。第二次计算 total * discount，得到最终价格 240。"
        },
        {
            type: "paragraph",
            text:
                "这也是程序和普通计算器非常相似的地方：我们可以把一个计算过程拆成多个步骤，并使用变量保存中间结果，让程序更容易理解和修改。"
        },
        {
            type: "heading",
            text: "运算优先级"
        },
        {
            type: "paragraph",
            text:
                "当一个表达式中出现多个运算符时，Python 需要知道先计算哪一部分。这就是运算优先级。"
        },
        {
            type: "code",
            language: "python",
            title: "运算优先级",
            content:
                `result1 = 2 + 3 * 4
result2 = (2 + 3) * 4

print(result1)
print(result2)`
        },
        {
            type: "paragraph",
            text:
                "第一行不是从左到右简单计算。乘法的优先级高于加法，所以 Python 会先计算 3 * 4，然后再加 2，结果是 14。"
        },
        {
            type: "paragraph",
            text:
                "如果你希望明确告诉 Python 哪一部分应该先计算，可以使用括号。括号不仅可以改变计算顺序，也可以让代码更加容易阅读。"
        },
        {
            type: "code",
            language: "python",
            title: "使用括号明确计算顺序",
            content:
                `result1 = 2 + 3 * 4
result2 = (2 + 3) * 4

print(result1)
print(result2)`
        },
        {
            type: "callout",
            title: "实际编程中的建议",
            content:
                "即使你记得运算符优先级，也建议在复杂表达式中适当使用括号。括号可以让代码的意图更加清楚，也能减少阅读和修改代码时产生误解的可能。"
        },
        {
            type: "paragraph",
            text:
                "优先级之上还有一个容易被忽略的规则：结合性。同级运算符遇到一起时，先算左边还是先算右边？加减乘除是左结合，10 - 3 - 2 等于 (10 - 3) - 2 = 5，而不是 10 - (3 - 2)。但幂运算偏偏相反，它是右结合：2 ** 3 ** 2 等于 2 ** 9 = 512，不是 64。"
        },
        {
            type: "code",
            language: "python",
            title: "结合性：同级运算符的方向",
            content:
                `print(10 - 3 - 2)        # 5   左结合
print(2 ** 3 ** 2)       # 512 右结合，等于 2 ** 9
print((2 ** 3) ** 2)     # 64  加了括号才是这个

print(-2 ** 2)           # -4  负号比幂运算低一级
print((-2) ** 2)         # 4`
        },
        {
            type: "paragraph",
            text:
                "最后两行是另一个经典陷阱。-2 ** 2 被理解成 -(2 ** 2)，所以得到 -4；想表达“负二的平方”必须写成 (-2) ** 2。这类地方没有“谁笨谁聪明”的问题，纯粹是规则，所以真正稳妥的做法还是加括号——括号既不会算错，也让人一眼看懂你想做什么。"
        },
        {
            type: "note",
            title: "不用背完整的优先级表",
            content:
                "Python 的运算符有十几级优先级，全部背下来既不现实也没必要。实际写代码时只需要记住两条：括号最先算；拿不准就加括号。真正需要留心的只有几个高频组合：先乘除后加减、比较在算术之后、and 比 or 先算。"
        },
        {
            type: "heading",
            text: "运算结果也有类型"
        },
        {
            type: "paragraph",
            text:
                "表达式产生的不只是一个数字，它产生的结果同样具有类型。理解这一点非常重要。"
        },
        {
            type: "code",
            language: "python",
            title: "观察运算结果的类型",
            content:
                `print(10 + 3)
print(type(10 + 3))

print(10 / 3)
print(type(10 / 3))

print(10 == 3)
print(type(10 == 3))`
        },
        {
            type: "paragraph",
            text:
                "10 + 3 得到整数，10 / 3 得到浮点数，而 10 == 3 是一个比较表达式，因此得到的是布尔值 False。"
        },
        {
            type: "callout",
            title: "把这一点记住",
            content:
                "表达式 → 产生结果 → 结果本身也有类型。程序其实就是不断地对数据进行计算、转换和组合。"
        },
        {
            type: "heading",
            text: "把运算和现实问题联系起来"
        },
        {
            type: "paragraph",
            text:
                "学习运算符最好的方式，不是死记符号，而是把它们放到真实问题中。购物、时间转换、统计数据、游戏积分、文件大小等问题，都可以转换成数学表达式。"
        },
        {
            type: "code",
            language: "python",
            title: "购物计算",
            content:
                `price = 29.9
quantity = 5
discount = 0.8

total = price * quantity
final_price = total * discount

print("原价：", total)
print("折后：", final_price)`
        },
        {
            type: "paragraph",
            text:
                "这里的程序其实就是把现实中的购物过程转换成数学计算：单价 × 数量 = 原价，原价 × 折扣 = 折后价格。"
        },
        {
            type: "heading",
            text: "另一个非常实用的例子：时间转换"
        },
        {
            type: "paragraph",
            text:
                "假设我们有一个总秒数 3661，现在希望把它转换成小时、分钟和秒。这个问题正好可以使用 // 和 %。"
        },
        {
            type: "code",
            language: "python",
            title: "秒数转换",
            content:
                `total_seconds = 3661

hours = total_seconds // 3600

remaining_seconds = total_seconds % 3600

minutes = remaining_seconds // 60

seconds = remaining_seconds % 60

print(hours, "小时")
print(minutes, "分钟")
print(seconds, "秒")`
        },
        {
            type: "paragraph",
            text:
                "第一步用 // 计算完整的小时数；第二步用 % 得到除去小时以后剩余的秒数；然后继续计算分钟和最后剩余的秒数。"
        },
        {
            type: "animation",
            title:
                "3661 秒是怎么拆开的？",
            duration: 2800,
            html:
                `
                <div class="time-animation">

                    <div class="time-total">
                        3661 秒
                    </div>

                    <div class="time-flow">

                        <div class="time-item hours">
                            <strong>1</strong>
                            <span>小时</span>
                        </div>

                        <div class="time-plus">
                            +
                        </div>

                        <div class="time-item minutes">
                            <strong>1</strong>
                            <span>分钟</span>
                        </div>

                        <div class="time-plus">
                            +
                        </div>

                        <div class="time-item seconds">
                            <strong>1</strong>
                            <span>秒</span>
                        </div>

                    </div>

                </div>
                `,
            css:
                `
                .time-animation {
                    box-sizing: border-box;
                    min-height: 190px;
                    padding: 30px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                }

                .time-total {
                    margin-bottom: 24px;
                    color: #263544;
                    font-size: 20px;
                    font-weight: 600;
                }

                .time-flow {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }

                .time-item {
                    min-width: 72px;
                    padding: 10px 12px;
                    border: 1px solid #dce4ec;
                    border-radius: 8px;
                    background: #ffffff;
                    text-align: center;
                    opacity: 0;
                    transform: translateY(8px);
                }

                .time-item strong {
                    display: block;
                    color: #3776AB;
                    font-size: 20px;
                }

                .time-item span {
                    display: block;
                    margin-top: 3px;
                    color: #7b8794;
                    font-size: 11px;
                }

                .time-plus {
                    color: #9aa8b5;
                    font-size: 18px;
                    opacity: 0;
                }
                `,
            js:
                `
                const items =
                    animationRoot.querySelectorAll(
                        ".time-item"
                    );

                const pluses =
                    animationRoot.querySelectorAll(
                        ".time-plus"
                    );

                items.forEach(
                    (item, index) => {

                        setTimeout(() => {

                            item.style.opacity = "1";
                            item.style.transform =
                                "translateY(0)";
                            item.style.transition =
                                "all 300ms ease";

                        }, 500 + index * 600);

                    }
                );

                pluses.forEach(
                    (plus, index) => {

                        setTimeout(() => {

                            plus.style.opacity = "1";
                            plus.style.transition =
                                "opacity 250ms ease";

                        }, 800 + index * 600);

                    }
                );
                `
        },
        {
            type: "heading",
            text: "写程序时的一个重要思维"
        },
        {
            type: "paragraph",
            text:
                "看到一个现实问题时，可以尝试把它拆成几个简单的计算步骤。不要一开始就想着写一大段复杂代码，而是先问自己：我有哪些数据？我要计算什么？每一步会得到什么结果？"
        },
        {
            type: "code",
            language: "python",
            title: "把问题拆成步骤",
            content:
                `price = 29.9
quantity = 5
discount = 0.8

total = price * quantity
final_price = total * discount

print("商品总价：", total)
print("最终价格：", final_price)`
        },
        {
            type: "paragraph",
            text:
                "这种“先拆问题，再写表达式”的思维，会贯穿整个 Python 学习过程。以后学习条件判断、循环、函数甚至数据分析时，我们仍然会不断使用这种方法。"
        },
        {
            type: "heading",
            text: "小结"
        },
        {
            type: "checklist",
            title: "本节重点",
            items: [
                "运算符告诉 Python 应该进行什么操作。",
                "表达式是一段能够产生结果的代码。",
                "+、-、*、/ 是最基本的算术运算符。",
                "// 用于整除，% 用于取得余数。",
                "** 用于幂运算。",
                "复杂表达式可以使用括号明确计算顺序。",
                "表达式产生的结果本身也具有类型。",
                "比较表达式通常会产生 bool 类型。",
                "现实问题可以拆解成多个计算步骤。",
                "编程的重要思维之一，就是把现实问题转换成数据和表达式。"
            ]
        },
        {
            type: "practice",
            title: "练习 16：购物计算",
            description:
                "一个商品价格为 29.9 元，购买 5 个，打 8 折。计算原价和折后价格。",
            starterCode:
                `price = 29.9
quantity = 5
discount = 0.8

total = 0
final_price = 0

print("原价：", total)
print("折后：", final_price)`,
            answer:
                `price = 29.9
quantity = 5
discount = 0.8
total = price * quantity
final_price = total * discount
print("原价：", total)
print("折后：", final_price)`
        },
        {
            type: "practice",
            title: "练习 17：秒数转换",
            description:
                "给定总秒数，把它转换成“小时、分钟、秒”。例如 3661 秒应该得到 1 小时 1 分钟 1 秒。",
            starterCode:
                `total_seconds = 3661

hours = 0
minutes = 0
seconds = 0

print(hours, "小时")
print(minutes, "分钟")
print(seconds, "秒")`,
            answer:
                `total_seconds = 3661
hours = total_seconds // 3600
minutes = (total_seconds % 3600) // 60
seconds = total_seconds % 60
print(hours, "小时")
print(minutes, "分钟")
print(seconds, "秒")`
        },
        {
            type: "practice",
            title: "练习 18：判断一个数字是不是偶数",
            description:
                "创建一个 number 变量，使用取余运算判断它是否能够被 2 整除，并把结果保存到 is_even 变量中。",
            starterCode:
                `number = 18

is_even = False

print(is_even)`,
            answer:
                `number = 18
is_even = number % 2 == 0
print(is_even)`
        }
    ]
};
export default py_01_07;
