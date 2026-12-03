/* =========================================================
   PYTHON QUICK START · 第 01 章
   py-01-11 · 类型转换
   ---------------------------------------------------------
   本章第 11 个小节。
   内容只用数据描述，具体渲染见：
       js/shared/content_blocks.js
       js/shared/content_renderer.js
========================================================= */
export const py_01_11 = {
    id: "py-01-11",
    title: "类型转换",
    description:
        "理解为什么需要类型转换，掌握 int()、float()、str()、bool() 等基本类型转换，并学会根据数据的用途选择合适的类型。",
    objectives: [
        "用 int()、float()、str() 完成类型转换",
        "判断什么时候需要转换、什么时候会报错",
        "根据数据的实际用途选择合适的类型",
    ],
    outcomes: [
        "解释 input() 返回字符串的原因，并识别字符串数字与数值的差别。"
    ],
    content: [
        {
            type: "paragraph",
            text:
                "前面我们已经认识了 int、float、str、bool 等基本数据类型。不同类型的数据可以进行的操作并不完全相同。例如，数字可以进行数学运算，字符串主要用于表示文本。"
        },
        {
            type: "paragraph",
            text:
                "但是在实际程序中，我们经常会遇到这样的情况：数据本身没有错，只是它当前的类型不适合接下来要做的操作。这时候，就需要进行类型转换。"
        },
        {
            type: "callout",
            title: "类型转换到底是为了解决什么？",
            content:
                "类型转换的核心不是“把数据变一下”，而是让数据变成适合当前操作的类型。例如字符串 \"18\" 不能直接参与 age + 1 这样的数学运算，就需要先把它转换成整数 18。"
        },
        {
            type: "heading",
            text: "为什么需要类型转换？"
        },
        {
            type: "paragraph",
            text:
                "最简单的例子就是字符串和数字。看起来 \"18\" 和 18 很像，但它们实际上是两种完全不同的数据。前者是字符串，后者是整数。"
        },
        {
            type: "code",
            language: "python",
            title: "字符串 18 和整数 18",
            content:
                `text = "18"
number = 18

print(text)
print(number)

print(type(text))
print(type(number))`
        },
        {
            type: "paragraph",
            text:
                "text 保存的是字符串 \"18\"，number 保存的是整数 18。它们打印出来看起来很接近，但 Python 对它们的处理方式不同。"
        },
        {
            type: "code",
            language: "python",
            title: "类型不同，运算结果也不同",
            content:
                `text = "18"
number = 18

print(text + "2")
print(number + 2)`
        },
        {
            type: "paragraph",
            text:
                "第一行是字符串拼接，得到 \"182\"；第二行是整数加法，得到 20。这就是为什么我们必须关注数据类型。"
        },
        {
            type: "callout",
            title: "一个非常重要的思维方式",
            content:
                "看到一个数据时，不仅要问“它是什么值”，还要问“它是什么类型”。值决定数据表示什么，类型决定它可以怎样被处理。"
        },
        {
            type: "heading",
            text: "str()、int()、float() 是什么？"
        },
        {
            type: "paragraph",
            text:
                "Python 提供了一些非常常用的类型转换函数。最基础的三个就是 str()、int() 和 float()。"
        },
        {
            type: "concepts",
            items: [
                {
                    title: "int()",
                    description:
                        "把符合条件的数据转换成整数。"
                },
                {
                    title: "float()",
                    description:
                        "把符合条件的数据转换成浮点数。"
                },
                {
                    title: "str()",
                    description:
                        "把数据转换成字符串。"
                },
                {
                    title: "bool()",
                    description:
                        "根据数据的真假规则得到 True 或 False。"
                }
            ]
        },
        {
            type: "paragraph",
            text:
                "这四个函数有个共同的写法：函数名后面跟一对括号，把要转换的数据放进括号里，返回值就是转换后的结果。它们本身不会修改原来的数据，而是给出一个新的对象。"
        },
        {
            type: "code",
            language: "python",
            title: "四个基本转换",
            content:
                `print(int("18"))
print(float("1.68"))
print(str(100))
print(bool(0))`
        },
        {
            type: "paragraph",
            text:
                "运行这段代码会依次得到 18、1.68、100 和 False。注意最后一行：数字 0 转换成布尔值是 False，而除 0 以外的数字都会得到 True。这是 bool() 自己的判断规则，后面会单独说明。"
        },
        {
            type: "note",
            title: "什么时候用哪个函数",
            content:
                "想要整数就用 int()，想要小数就用 float()，想要把数字拼进文字里就用 str()，想判断真假就用 bool()。判断依据不是“数字长什么样”，而是“接下来要对它做什么”。"
        },
        {
            type: "heading",
            text: "字符串转换成整数"
        },
        {
            type: "paragraph",
            text:
                "当我们手里有一个表示整数的字符串时，可以使用 int() 把它转换成真正的整数。"
        },
        {
            type: "code",
            language: "python",
            title: "字符串转整数",
            content:
                `age_text = "18"

age = int(age_text)

print(age)
print(type(age))

print(age + 1)`
        },
        {
            type: "paragraph",
            text:
                "int(age_text) 会创建一个整数，并把转换后的结果保存到 age。之后 age 就可以正常参与数学运算。"
        },
        {
            type: "animation",
            title:
                "int()：把数字文本转换成整数",
            duration:
                2600,
            html:
                `
                <div class="int-animation">

                    <div class="int-animation-value">
                        "18"
                    </div>

                    <div class="int-animation-label">
                        str
                    </div>

                    <div class="int-animation-arrow">
                        int()
                    </div>

                    <div class="int-animation-value result">
                        18
                    </div>

                    <div class="int-animation-label">
                        int
                    </div>

                </div>
                `,
            css:
                `
                .int-animation {
                    box-sizing: border-box;
                    width: 100%;
                    padding: 32px 20px;
                    background: #ffffff;
                    text-align: center;
                }

                .int-animation-value {
                    display: inline-block;
                    padding: 10px 16px;
                    border: 1px solid #dce4ec;
                    border-radius: 7px;
                    background: #f7f9fc;
                    color: #263544;
                    font-family: Consolas, monospace;
                    font-size: 16px;
                }

                .int-animation-value.result {
                    color: #3776ab;
                    opacity: 0;
                }

                .int-animation-label {
                    display: inline-block;
                    margin: 0 10px;
                    color: #7b8794;
                    font-size: 11px;
                }

                .int-animation-arrow {
                    display: inline-block;
                    margin: 0 12px;
                    color: #3776ab;
                    font-family: Consolas, monospace;
                    font-weight: 700;
                }
                `,
            js:
                `
                const result =
                    animationRoot.querySelector(
                        ".int-animation-value.result"
                    );

                setTimeout(
                    () => {
                        result.style.opacity = "1";
                    },
                    800
                );
                `
        },
        {
            type: "paragraph",
            text:
                "int() 并不是“很宽容地猜一个数字”。它只接受长得像整数的字符串：可以有正负号，前后可以有空格，但不能有小点、字母或者其他字符。否则它会直接拒绝，抛出 ValueError。"
        },
        {
            type: "code",
            language: "python",
            title: "int() 能接受什么，不能接受什么",
            content:
                `print(int("18"))        # 18
print(int(" 18 "))      # 18    前后空格会被忽略
print(int("-18"))       # -18
print(int("+18"))       # 18

# 下面这些都会报 ValueError
# int("18.5")           # 有小点
# int("abc")            # 不是数字
# int("")               # 空字符串`
        },
        {
            type: "paragraph",
            text:
                "这里有个细节值得注意：int(\"18.5\") 会报错，而不是变成 18。因为对 int() 来说，\"18.5\" 不是“整数的文本”，它不会替你先转成浮点再截断。真要这么做得写 int(float(\"18.5\"))，两步分开，意图也更清楚。"
        },
        {
            type: "code",
            language: "python",
            title: "先转 float 再转 int",
            content:
                `text = "18.5"

print(float(text))          # 18.5
print(int(float(text)))     # 18   截断小数部分

# int() 是截断，不是四舍五入
print(int(18.9))            # 18
print(round(18.9))          # 19`
        },
        {
            type: "attention",
            title: "int() 截断，round() 四舍五入",
            content:
                "int(18.9) 得到 18，不是 19。需要四舍五入时要用 round()，或者用 f-string 的格式化。这两个函数经常被混用，结果差 1，在金额计算里就是真金白银的差异。"
        },
        {
            type: "heading",
            text: "字符串转换成浮点数"
        },
        {
            type: "paragraph",
            text:
                "如果字符串表示的是带小数的数字，可以使用 float() 进行转换。"
        },
        {
            type: "code",
            language: "python",
            title: "字符串转浮点数",
            content:
                `price_text = "19.99"

price = float(price_text)

print(price)
print(type(price))

print(price * 2)`
        },
        {
            type: "paragraph",
            text:
                "转换完成以后，price 就是 float 类型，可以参与浮点数计算。"
        },
        {
            type: "code",
            language: "python",
            title: "int 和 float 的区别",
            content:
                `number_a = int("18")
number_b = float("18.5")

print(number_a)
print(type(number_a))

print(number_b)
print(type(number_b))`
        },
        {
            type: "heading",
            text: "数字转换成字符串"
        },
        {
            type: "paragraph",
            text:
                "类型转换并不只是把字符串转换成数字。有时候我们反过来也需要把数字转换成字符串。"
        },
        {
            type: "code",
            language: "python",
            title: "数字转字符串",
            content:
                `age = 18

text = str(age)

print(text)
print(type(text))`
        },
        {
            type: "paragraph",
            text:
                "str(age) 会得到字符串 \"18\"。这种转换在生成文本、拼接字符串以及组织输出内容时非常常见。"
        },
        {
            type: "code",
            language: "python",
            title: "把数字放进文本",
            content:
                `age = 18

message = "我的年龄是 " + str(age)

print(message)`
        },
        {
            type: "paragraph",
            text:
                "这里必须使用 str(age)，因为字符串只能和字符串进行这种拼接。如果直接把整数 age 和字符串相加，就会产生类型错误。"
        },
        {
            type: "heading",
            text: "bool()：把数据转换成布尔值"
        },
        {
            type: "paragraph",
            text:
                "除了 int()、float() 和 str()，Python 还有一个非常重要的转换函数 bool()。它可以根据 Python 的真假规则，把一个值转换成 True 或 False。"
        },
        {
            type: "code",
            language: "python",
            title: "bool() 的基本例子",
            content:
                `print(bool(1))
print(bool(0))

print(bool("hello"))
print(bool(""))

print(bool(100))
print(bool(None))`
        },
        {
            type: "paragraph",
            text:
                "在 Python 中，0、空字符串、None 等值通常会被视为假，而非空字符串以及大多数非零数字会被视为真。"
        },
        {
            type: "note",
            title: "先记住常见情况",
            content:
                "这一阶段可以先记住：bool(0) 是 False，bool(1) 是 True，bool(\"\") 是 False，bool(\"hello\") 是 True。更完整的真假规则会在条件判断章节中进一步学习。"
        },
        {
            type: "heading",
            text: "类型转换不是随便转换"
        },
        {
            type: "paragraph",
            text:
                "并不是任何数据都可以直接转换成任何类型。转换函数需要能够理解原来的数据，否则就会产生异常。"
        },
        {
            type: "code",
            language: "python",
            title: "无法转换的字符串",
            content:
                `text = "abc"

# 下面这一行无法把 abc 转换成整数
# number = int(text)

print(text)`
        },
        {
            type: "paragraph",
            text:
                "例如 int(\"abc\") 没有合理的整数结果，因此 Python 会产生异常。这里先记住这个现象即可，异常处理会在后面的章节系统学习。"
        },
        {
            type: "code",
            language: "python",
            title: "可以转换的情况",
            content:
                `print(int("18"))
print(int("-5"))

print(float("19.99"))
print(float("3.14"))`
        },
        {
            type: "heading",
            text: "不要把类型转换理解成“改变原来的数据”"
        },
        {
            type: "paragraph",
            text:
                "调用 int()、float() 或 str() 时，可以把它理解成根据原来的值创建一个符合目标类型的新结果。原来的变量不会因为调用转换函数而自动改变。"
        },
        {
            type: "code",
            language: "python",
            title: "转换结果需要保存",
            content:
                `text = "18"

int(text)

print(text)
print(type(text))`
        },
        {
            type: "paragraph",
            text:
                "上面的 int(text) 虽然执行了转换，但我们没有保存转换结果，所以 text 仍然是字符串。"
        },
        {
            type: "code",
            language: "python",
            title: "保存转换后的结果",
            content:
                `text = "18"

number = int(text)

print(text)
print(type(text))

print(number)
print(type(number))`
        },
        {
            type: "callout",
            title: "转换后的结果在哪里？",
            content:
                "int(text) 的结果需要保存到变量中，或者直接用于后面的表达式。类型转换函数不会偷偷改变原来的变量。"
        },
        {
            type: "heading",
            text: "类型转换不只用于用户输入"
        },
        {
            type: "paragraph",
            text:
                "类型转换经常出现在读取外部数据之后，但类型转换本身并不是为了某一种输入方式而存在的。只要数据的类型不符合计算要求，就可能需要转换。"
        },
        {
            type: "paragraph",
            text:
                "在真实程序中，数据可能来自很多地方：文件、数据库、网络接口、用户界面、配置文件、程序计算结果等。只要数据的类型和当前操作不匹配，就可能需要进行类型转换。"
        },
        {
            type: "image",
            html:
                `
                <div class="conversion-source-figure">

                    <div class="conversion-source-item">
                        文本
                    </div>

                    <div class="conversion-source-arrow">
                        →
                    </div>

                    <div class="conversion-source-item active">
                        类型转换
                    </div>

                    <div class="conversion-source-arrow">
                        →
                    </div>

                    <div class="conversion-source-item">
                        数字
                    </div>

                    <div class="conversion-source-arrow">
                        →
                    </div>

                    <div class="conversion-source-item">
                        计算
                    </div>

                </div>
                `,
            css:
                `
                .conversion-source-figure {
                    box-sizing: border-box;
                    width: 100%;
                    padding: 28px 15px;
                    background: #ffffff;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 10px;
                    flex-wrap: wrap;
                    color: #263544;
                    font-size: 13px;
                }

                .conversion-source-item {
                    padding: 9px 13px;
                    border: 1px solid #dce4ec;
                    border-radius: 7px;
                    background: #f7f9fc;
                }

                .conversion-source-item.active {
                    color: #3776ab;
                    border-color: #cbddea;
                    font-weight: 600;
                }

                .conversion-source-arrow {
                    color: #8a96a3;
                    font-size: 16px;
                }
                `,
            caption:
                "类型转换可以发生在程序处理数据的任何阶段，并不只和用户输入有关。"
        },
        {
            type: "attention",
            title: "本课程在线运行器的特别说明",
            content:
                "为了降低服务器端执行 Python 代码的安全风险，本课程的在线运行环境关闭了需要交互式终端或访问系统资源的功能。因此，本节示例使用已经存在的变量和固定数据，代码可以直接在在线运行器中学习和测试。"
        },
        {
            type: "paragraph",
            text:
                "这也是实际开发中很重要的一种思路：如果一个功能不是当前知识点的重点，就不要让它成为运行代码的额外依赖。本节真正要学习的是类型转换，因此我们直接使用 age_text = \"18\"、price_text = \"19.99\" 这样的数据来演示。"
        },
        {
            type: "heading",
            text: "类型转换的实际应用"
        },
        {
            type: "paragraph",
            text:
                "现在我们把前面的知识组合起来。假设程序中已经获得了一些文本数据，我们可以根据实际用途把它转换成数字，再进行计算。"
        },
        {
            type: "code",
            language: "python",
            title: "年龄计算",
            content:
                `birth_year_text = "2000"

birth_year = int(birth_year_text)

current_year = 2026

age = current_year - birth_year

print("出生年份：", birth_year)
print("年龄大约是：", age)`
        },
        {
            type: "code",
            language: "python",
            title: "购物计算器",
            content:
                `price_text = "19.99"
quantity_text = "3"

price = float(price_text)
quantity = int(quantity_text)

total = price * quantity

print("商品价格：", price)
print("购买数量：", quantity)
print("总价：", total)`
        },
        {
            type: "paragraph",
            text:
                "注意，这里的数据原本都是字符串，但我们根据后面的用途分别把它们转换成了 float 和 int。price 需要参与带小数的价格计算，因此使用 float；quantity 表示整数数量，因此使用 int。"
        },
        {
            type: "animation",
            title:
                "根据数据用途选择类型",
            duration:
                3000,
            html:
                `
                <div class="conversion-choice-animation">

                    <div class="conversion-choice-item">
                        <div class="conversion-choice-value">
                            "19.99"
                        </div>
                        <div class="conversion-choice-label">
                            商品价格
                        </div>
                        <div class="conversion-choice-type">
                            float
                        </div>
                    </div>

                    <div class="conversion-choice-item">
                        <div class="conversion-choice-value">
                            "3"
                        </div>
                        <div class="conversion-choice-label">
                            购买数量
                        </div>
                        <div class="conversion-choice-type">
                            int
                        </div>
                    </div>

                </div>
                `,
            css:
                `
                .conversion-choice-animation {
                    box-sizing: border-box;
                    width: 100%;
                    padding: 30px 20px;
                    display: flex;
                    justify-content: center;
                    gap: 24px;
                    background: #ffffff;
                }

                .conversion-choice-item {
                    min-width: 125px;
                    padding: 13px;
                    border: 1px solid #dce4ec;
                    border-radius: 8px;
                    background: #f7f9fc;
                    text-align: center;
                }

                .conversion-choice-value {
                    color: #263544;
                    font-family: Consolas, monospace;
                    font-weight: 600;
                }

                .conversion-choice-label {
                    margin-top: 7px;
                    color: #7b8794;
                    font-size: 11px;
                }

                .conversion-choice-type {
                    margin-top: 7px;
                    color: #3776ab;
                    font-size: 12px;
                    font-weight: 700;
                }
                `,
            js:
                `
                const items =
                    animationRoot.querySelectorAll(
                        ".conversion-choice-item"
                    );

                items.forEach(
                    item => {
                        item.style.opacity = "0.35";
                    }
                );

                setTimeout(
                    () => {
                        items[0].style.opacity = "1";
                    },
                    500
                );

                setTimeout(
                    () => {
                        items[1].style.opacity = "1";
                    },
                    1200
                );
                `
        },
        {
            type: "heading",
            text: "类型转换的基本规律"
        },
        {
            type: "paragraph",
            text:
                "学习类型转换时，不需要一开始就记住所有可能的转换规则。先掌握最常见的几种：字符串形式的整数可以转换成 int，字符串形式的小数可以转换成 float，数字可以转换成 str，很多值可以转换成 bool。"
        },
        {
            type: "code",
            language: "python",
            title: "常见类型转换",
            content:
                `print(int("18"))
print(float("19.99"))

print(str(2026))
print(str(3.14))

print(bool(0))
print(bool(1))
print(bool("")) 
print(bool("Python"))`
        },
        {
            type: "checklist",
            title: "本节重点",
            items: [
                "类型决定数据可以进行什么样的操作。",
                "类型转换的目的，是让数据变成适合当前操作的类型。",
                "int() 可以把符合条件的数据转换成整数。",
                "float() 可以把符合条件的数据转换成浮点数。",
                "str() 可以把数据转换成字符串。",
                "bool() 可以根据 Python 的真假规则得到 True 或 False。",
                "字符串 \"18\" 和整数 18 是不同的数据类型。",
                "类型转换的结果需要保存，或者直接用于后续表达式。",
                "不是所有数据都可以成功转换，例如 int(\"abc\") 会产生异常。",
                "类型转换并不只用于用户输入，数据可以来自很多不同来源。",
                "本课程示例使用固定数据，以便代码可以直接在服务器端安全运行。"
            ]
        },
        {
            type: "practice",
            title: "练习 28：年龄计算器",
            description:
                "将字符串形式的出生年份转换成整数，然后计算近似年龄。本练习使用固定数据，可以直接在在线运行器中执行。",
            starterCode:
                `birth_year_text = "2000"

birth_year = 0

current_year = 2026

age = current_year - birth_year

print("你的年龄大约是：", age)`,
            answer:
                `birth_year_text = "2000"
birth_year = int(birth_year_text)
current_year = 2026
age = current_year - birth_year
print("你的年龄大约是：", age)`
        },
        {
            type: "practice",
            title: "练习 29：BMI 计算器",
            description:
                "将字符串形式的身高和体重转换成浮点数，根据 BMI = weight / height² 计算 BMI。本练习使用固定数据。",
            starterCode:
                `height_text = "1.75"
weight_text = "65"

height = 0
weight = 0

bmi = weight / (height ** 2)

print("BMI：", bmi)`,
            answer:
                `height_text = "1.75"
weight_text = "65"
height = float(height_text)
weight = float(weight_text)
bmi = weight / (height ** 2)
print("BMI：", bmi)`
        },
        {
            type: "practice",
            title: "练习 30：圆面积",
            description:
                "将字符串形式的半径转换成浮点数，然后计算圆面积。本练习使用固定数据，可以直接在在线运行器中执行。",
            starterCode:
                `import math

radius_text = "5"

radius = 0

area = math.pi * radius ** 2

print("圆面积：", area)`,
            answer:
                `import math
radius_text = "5"
radius = float(radius_text)
area = math.pi * radius ** 2
print("圆面积：", area)`
        }
    ]
};
export default py_01_11;
