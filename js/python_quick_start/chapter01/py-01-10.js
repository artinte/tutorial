/* =========================================================
   PYTHON QUICK START · 第 01 章
   py-01-10 · input()：让程序和用户交互
   ---------------------------------------------------------
   本章第 10 个小节。
   内容只用数据描述，具体渲染见：
       js/shared/content_blocks.js
       js/shared/content_renderer.js
========================================================= */
export const py_01_10 = {
    id: "py-01-10",
    title: "input()：让程序和用户交互",
    description:
        "让程序从用户获取数据，理解 input() 的工作方式，并第一次写出能够根据用户输入产生不同结果的程序。",
    objectives: [
        "用 input() 读取用户输入",
        "说明 input() 的返回值为什么总是字符串",
        "写出一个根据输入产生不同输出的程序",
    ],
    outcomes: [
        "使用 input() 收集多项用户信息，并将输入保存到变量中。"
    ],
    content: [
        {
            type: "paragraph",
            text:
                "到目前为止，我们写的大多数程序都是自己准备好数据，然后让 Python 执行。例如，我们可以把 name = \"Alice\" 直接写进程序里。但真正的软件通常不能只处理程序员提前写好的数据，而是需要让用户告诉程序自己想做什么。"
        },
        {
            type: "paragraph",
            text:
                "例如，登录程序需要用户输入账号和密码；计算器需要用户输入数字；问卷程序需要用户填写答案。Python 提供了 input() 函数，让程序可以从用户那里获取输入。"
        },
        {
            type: "attention",
            title: "特别提醒：本网站的 Python 运行环境",
            content:
                "本课程中的 Python 代码是在服务器端的受限运行环境中执行的。为了防止恶意代码影响服务器，运行环境关闭了很多需要直接访问操作系统、终端或进行交互式输入的功能，其中包括 input()。因此，下面的 input() 示例主要用于学习 Python 语法和程序设计思想，在当前网站的在线运行器中可能无法正常等待你输入。遇到这种情况不是你的代码写错了。"
        },
        {
            type: "paragraph",
            text:
                "在自己的电脑上安装 Python 后，直接运行 .py 文件时，input() 是可以正常使用的。也就是说，我们需要区分“Python 本身支持什么”和“当前网站为了安全允许什么”。"
        },
        {
            type: "callout",
            title: "理解一个重要概念",
            content:
                "Python 支持 input()，但服务器端的安全运行环境可以选择禁止 input()。程序语言的能力和运行环境允许的能力，并不是完全相同的事情。"
        },
        {
            type: "callout",
            title: "本章只有这一节使用 input()",
            content:
                "从下一节开始，本章所有示例、实战和练习都使用固定数据，保证可以直接在在线运行器中运行。这里专门讲 input()，是为了帮助你理解交互式程序的工作方式；在本地 Python 环境中运行这些示例时，再把固定数据替换成 input()。"
        },
        {
            type: "heading",
            text: "最简单的 input()"
        },
        {
            type: "paragraph",
            text:
                "input() 的作用非常直接：让程序读取用户输入的一行文本。最简单的写法是直接调用 input()。"
        },
        {
            type: "code",
            language: "python",
            title: "读取用户输入",
            content:
                `name = input("请输入你的名字：")

print("你好，", name)`
        },
        {
            type: "paragraph",
            text:
                "程序运行到 input() 时，会显示括号里的提示文字，然后等待用户输入。用户输入内容并按下回车后，input() 会把这段内容交给程序。"
        },
        {
            type: "animation",
            title:
                "input() 是怎样工作的？",
            duration:
                3000,
            html:
                `
                <div class="input-flow-animation">

                    <div class="input-flow-program">
                        input("请输入你的名字：")
                    </div>

                    <div class="input-flow-arrow">
                        ↓
                    </div>

                    <div class="input-flow-user">
                        用户输入：Alice
                    </div>

                    <div class="input-flow-arrow">
                        ↓
                    </div>

                    <div class="input-flow-result">
                        name = "Alice"
                    </div>

                </div>
                `,
            css:
                `
                .input-flow-animation {
                    box-sizing: border-box;
                    width: 100%;
                    padding: 30px 20px;
                    background: #ffffff;
                    text-align: center;
                }

                .input-flow-program,
                .input-flow-user,
                .input-flow-result {
                    display: inline-block;
                    padding: 10px 16px;
                    border: 1px solid #dce4ec;
                    border-radius: 7px;
                    color: #263544;
                    font-family:
                        Consolas,
                        monospace;
                    font-size: 13px;
                    background: #f7f9fc;
                }

                .input-flow-user {
                    color: #3776ab;
                }

                .input-flow-result {
                    color: #263544;
                }

                .input-flow-arrow {
                    margin: 8px 0;
                    color: #8a96a3;
                    font-size: 18px;
                    opacity: 0;
                }

                .input-flow-animation.active
                    .input-flow-arrow {
                    opacity: 1;
                }
                `,
            js:
                `
                const arrows =
                    animationRoot.querySelectorAll(
                        ".input-flow-arrow"
                    );

                setTimeout(
                    () => {
                        arrows[0]
                            .style.opacity = "1";
                    },
                    600
                );

                setTimeout(
                    () => {
                        arrows[1]
                            .style.opacity = "1";
                    },
                    1500
                );
                `
        },
        {
            type: "paragraph",
            text:
                "括号里的那句话叫提示语，它是给我们自己看的，不是数据的一部分。提示语的目的是告诉用户“现在该输入什么”，所以应该写得具体一点：写“请输入：”远不如写“请输入你的名字：”有用。"
        },
        {
            type: "paragraph",
            text:
                "还有一个容易被忽略的行为：input() 会让程序停下来等。程序执行到这一行，就像被按了暂停键，一直到用户敲下回车才继续。这叫做“阻塞”。理解这一点，就能明白为什么交互式程序的执行顺序总是和代码的书写顺序一致——因为每次 input() 都强制程序等你一下。"
        },
        {
            type: "code",
            language: "python",
            title: "三次输入，三次等待",
            content:
                `print("开始")

name = input("名字：")
city = input("城市：")

print(name, "来自", city)
print("结束")`
        },
        {
            type: "paragraph",
            text:
                "运行这段代码时，你会先看到“开始”，然后程序停住；输入名字回车后，它才问城市；再回车才会输出结果。如果把三次输入改成一次输入三个值，程序就只需要停一次——这就是“多问几次”和“一次问完”的区别，后面讲多种输入格式时会再用到。"
        },
        {
            type: "note",
            title: "用户什么都没输入会怎样？",
            content:
                "直接按回车，input() 不会报错，而是返回一个空字符串 \"\"。所以如果程序后面要求“名字不能为空”，就需要自己加判断。这类“空值检查”在真实程序里非常常见，只是它要用到后面才学的条件判断。"
        },
        {
            type: "heading",
            text: "input() 返回什么？"
        },
        {
            type: "paragraph",
            text:
                "这里有一个非常重要的知识点：input() 返回的是字符串。无论用户输入看起来像什么，Python 默认都会把输入内容作为字符串返回。"
        },
        {
            type: "paragraph",
            text:
                "为什么必须这样设计？因为 input() 拿到的只是键盘敲进来的一串字符，它并不知道你想把它当成什么。用户输入 18，可能是年龄（数字），也可能是门牌号（文本），还可能是密码的一部分。既然程序没有这个信息，最安全的做法就是一律当成字符串，把“怎么解释”的决定权交给写代码的人。"
        },
        {
            type: "code",
            language: "python",
            title: "input() 返回字符串",
            content:
                `age = input("请输入年龄：")

print(age)
print(type(age))`
        },
        {
            type: "paragraph",
            text:
                "如果用户输入 18，input() 得到的并不是整数 18，而是字符串 \"18\"。这一区别非常重要，因为字符串和数字可以进行的操作并不一样。"
        },
        {
            type: "code",
            language: "python",
            title: "看起来一样，其实不一样",
            content:
                `age = input("请输入年龄：")     # 用户输入 18

print(age == 18)        # False
print(age == "18")      # True

# print(age + 1)        # 会报错：字符串不能加数字
print(age + "1")        # "181"  字符串拼接，不是加法`
        },
        {
            type: "animation",
            title:
                "输入 18，并不等于得到整数 18",
            duration:
                2600,
            html:
                `
                <div class="input-type-animation">

                    <div class="input-type-user">
                        用户输入：18
                    </div>

                    <div class="input-type-arrow">
                        ↓
                    </div>

                    <div class="input-type-string">
                        "18"
                    </div>

                    <div class="input-type-label">
                        str
                    </div>

                </div>
                `,
            css:
                `
                .input-type-animation {
                    box-sizing: border-box;
                    width: 100%;
                    padding: 32px 20px;
                    text-align: center;
                    background: #ffffff;
                }

                .input-type-user,
                .input-type-string {
                    display: inline-block;
                    padding: 10px 18px;
                    border-radius: 7px;
                    border: 1px solid #dce4ec;
                    background: #f7f9fc;
                    color: #263544;
                    font-family:
                        Consolas,
                        monospace;
                    font-size: 15px;
                }

                .input-type-string {
                    color: #3776ab;
                    font-weight: 600;
                }

                .input-type-arrow {
                    margin: 8px 0;
                    color: #8a96a3;
                    font-size: 18px;
                }

                .input-type-label {
                    margin-top: 9px;
                    color: #7b8794;
                    font-size: 12px;
                }
                `,
            js:
                `
                const stringBox =
                    animationRoot.querySelector(
                        ".input-type-string"
                    );

                stringBox.style.opacity = "0";

                setTimeout(
                    () => {
                        stringBox.style.opacity = "1";
                    },
                    800
                );
                `
        },
        {
            type: "heading",
            text: "为什么输入的数字还是字符串？"
        },
        {
            type: "paragraph",
            text:
                "想象一下用户在键盘上输入了一串字符：1 和 8。对于 input() 来说，它首先接收到的是用户输入的文本，而不是一个已经完成数学意义解析的整数。"
        },
        {
            type: "paragraph",
            text:
                "因此，input() 会返回字符串 \"18\"。如果程序需要把它当成数字使用，就需要主动进行类型转换。"
        },
        {
            type: "code",
            language: "python",
            title: "把输入转换成整数",
            content:
                `age = input("请输入年龄：")

age = int(age)

print(age)
print(type(age))`
        },
        {
            type: "paragraph",
            text:
                "这里实际上发生了两步操作：第一步，input() 得到字符串；第二步，int() 尝试把这个字符串转换成整数。"
        },
        {
            type: "code",
            language: "python",
            title: "也可以直接写在一起",
            content:
                `age = int(
    input("请输入年龄：")
)

print(age + 1)`
        },
        {
            type: "callout",
            title: "非常常见的写法",
            content:
                "int(input(...)) 可以理解为：先获取用户输入，再把输入的字符串转换成整数。这种写法以后会非常常见。"
        },
        {
            type: "heading",
            text: "字符串不能直接当数字计算"
        },
        {
            type: "code",
            language: "python",
            title: "字符串和数字不能直接相加",
            content:
                `age = input("请输入年龄：")

# 下面这一行会出错
# print(age + 1)

print("你输入的是：", age)`
        },
        {
            type: "paragraph",
            text:
                "如果用户输入 18，那么 age 实际上保存的是字符串 \"18\"。字符串和整数不是同一种类型，因此不能直接执行 \"18\" + 1 这样的运算。"
        },
        {
            type: "code",
            language: "python",
            title: "正确的写法",
            content:
                `age = input("请输入年龄：")

age = int(age)

print("明年你将是：", age + 1, "岁")`
        },
        {
            type: "paragraph",
            text:
                "这个错误的信息值得学会读：can only concatenate str (not \"int\") to str。翻译过来是“只能把字符串接到字符串上，不能接整数”。它其实在告诉你：左边是字符串，右边是整数，两边类型不匹配。Python 在这里拒绝猜你的意图——是想要 \"181\" 的拼接，还是想要 19 的加法？它不做决定，把决定权留给你。"
        },
        {
            type: "paragraph",
            text:
                "这种“严格”其实是在帮你。如果 Python 偷偷把 \"18\" 当成 18 算加法，那 \"10\" + \"5\" 到底该是 15 还是 \"105\"？一旦它自作主张，程序里就会出现很难发现的错误。类型不匹配时报错，远比默默给你一个奇怪的答案要好。"
        },
        {
            type: "code",
            language: "python",
            title: "三个容易混淆的结果",
            content:
                `age = "18"

print(age + "1")      # 181   字符串拼接
print(age * 3)        # 181818  字符串重复

number = int(age)
print(number + 1)     # 19    真正的加法`
        },
        {
            type: "note",
            title: "* 对字符串不是乘法",
            content:
                "\"18\" * 3 得到 181818，因为对字符串来说 * 表示“重复几次”，不是“相乘”。同两个符号，作用完全由类型决定——这也是为什么必须先搞清楚类型，再决定怎么运算。"
        },
        {
            type: "heading",
            text: "input() 不一定只输入数字"
        },
        {
            type: "paragraph",
            text:
                "虽然我们经常用 input() 获取年龄、数量等数字，但 input() 本身并不知道用户准备输入什么。它可以读取名字、城市、职业、商品名称等各种文本。"
        },
        {
            type: "code",
            language: "python",
            title: "读取不同类型的信息",
            content:
                `name = input("姓名：")
city = input("城市：")
job = input("职业：")

print("姓名：", name)
print("城市：", city)
print("职业：", job)`
        },
        {
            type: "paragraph",
            text:
                "这些内容本身就是文本，因此不需要转换成 int。什么时候需要转换，取决于程序后面要对数据做什么。"
        },
        {
            type: "paragraph",
            text:
                "判断标准其实只有一条：这个数据要参与数学计算吗？要算，就转成数字；只是保存、显示、比较是否相同，就保持字符串。年龄要加 1，所以转；姓名要拼接，所以不转。"
        },
        {
            type: "paragraph",
            text:
                "有一类数据特别容易被误转——它们由数字组成，却根本不是“数量”。电话号码、身份证号、邮政编码、订单编号都属于这一类。把它们转成 int 会出两个问题：前导的 0 会消失（\"007\" 变成 7），而且超长的数字失去了“编号”的语义。"
        },
        {
            type: "code",
            language: "python",
            title: "看起来是数字，其实是文本",
            content:
                `phone = "01012345678"

print(phone)              # 01012345678  保留前导 0
print(int(phone))         # 1012345678   前导 0 消失了

code = "007"
print(code, int(code))    # 007 7

# 这类数据应该保持字符串
print(phone[0:3])         # 010  区号`
        },
        {
            type: "attention",
            title: "转成数字前先问一句：它会参与计算吗？",
            content:
                "年龄、数量、价格、分数要算，转数字。电话、身份证、邮编、订单号、房间号不用算，保持字符串。判断错了不会立刻报错，但会在很久以后以“为什么前导零没了”“为什么尾号对不上”的形式暴露出来，非常难查。"
        },
        {
            type: "heading",
            text: "input() 和变量结合起来"
        },
        {
            type: "paragraph",
            text:
                "input() 真正有用的地方，是可以把用户输入保存到变量中。这样后面的程序就可以继续使用用户提供的数据。"
        },
        {
            type: "animation",
            title:
                "用户输入 → 变量 → 程序继续执行",
            duration:
                3000,
            html:
                `
                <div class="input-variable-animation">

                    <div class="input-variable-step">
                        用户输入
                        <strong>Alice</strong>
                    </div>

                    <div class="input-variable-arrow">
                        ↓
                    </div>

                    <div class="input-variable-step">
                        name
                        <strong>"Alice"</strong>
                    </div>

                    <div class="input-variable-arrow">
                        ↓
                    </div>

                    <div class="input-variable-step">
                        print("你好，", name)
                    </div>

                </div>
                `,
            css:
                `
                .input-variable-animation {
                    box-sizing: border-box;
                    width: 100%;
                    padding: 30px 20px;
                    background: #ffffff;
                    text-align: center;
                }

                .input-variable-step {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    padding: 10px 15px;
                    border: 1px solid #dce4ec;
                    border-radius: 7px;
                    background: #f7f9fc;
                    color: #263544;
                    font-family:
                        Consolas,
                        monospace;
                    font-size: 13px;
                }

                .input-variable-step strong {
                    color: #3776ab;
                }

                .input-variable-arrow {
                    margin: 8px 0;
                    color: #8a96a3;
                    font-size: 18px;
                }
                `,
            js:
                `
                const steps =
                    animationRoot.querySelectorAll(
                        ".input-variable-step"
                    );

                steps.forEach(
                    step => {
                        step.style.opacity = "0.35";
                    }
                );

                steps.forEach(
                    (step, index) => {

                        setTimeout(
                            () => {
                                step.style.opacity = "1";
                            },
                            index * 750
                        );

                    }
                );
                `
        },
        {
            type: "paragraph",
            text:
                "这种写法可以用一个固定的句式记住：变量 = input(提示语)。等号左边是你自己起的名字，右边是 input() 拿到的内容。程序运行到这一行时会停下来等用户输入，用户按下回车以后，输入的文字就会存进左边的变量，程序再继续往下执行。"
        },
        {
            type: "code",
            language: "python",
            title: "保存后再使用",
            content:
                `name = input("请输入你的名字：")

print("你好，", name)
print("欢迎开始学习 Python。")`
        },
        {
            type: "paragraph",
            text:
                "注意变量名要能说明数据的含义。存名字就叫 name，存城市就叫 city，存年龄就叫 age。如果都叫 a、b、c，过几行代码以后你自己也记不清哪个是哪个。同一段程序里可以多次调用 input()，每次都会读取一行新的输入。"
        },
        {
            type: "code",
            language: "python",
            title: "连续读取两个输入",
            content:
                `city = input("请输入所在城市：")
job = input("请输入职业：")

print(city, job)`
        },
        {
            type: "heading",
            text: "输入之后还可以继续处理"
        },
        {
            type: "paragraph",
            text:
                "用户输入的数据并不是程序的终点。通常我们会先读取输入，然后进行判断、计算、转换或者格式化，最后得到程序结果。"
        },
        {
            type: "code",
            language: "python",
            title: "根据年龄计算结果",
            content:
                `age = int(
    input("请输入年龄：")
)

next_age = age + 1

print(
    "明年你将是：",
    next_age,
    "岁"
)`
        },
        {
            type: "paragraph",
            text:
                "这已经开始接近真正程序的结构了：获取数据 → 保存数据 → 处理数据 → 输出结果。后面学习条件判断和循环以后，这种结构会越来越常见。"
        },
        {
            type: "heading",
            text: "输入数字时要注意类型转换"
        },
        {
            type: "code",
            language: "python",
            title: "整数输入",
            content:
                `count = int(
    input("数量：")
)

print(count * 2)`
        },
        {
            type: "code",
            language: "python",
            title: "小数输入",
            content:
                `price = float(
    input("价格：")
)

print(price * 2)`
        },
        {
            type: "paragraph",
            text:
                "如果需要输入整数，可以使用 int()；如果需要输入带小数的数字，可以使用 float()。但要注意，如果用户输入的内容不能转换成对应类型，Python 会产生错误。"
        },
        {
            type: "code",
            language: "python",
            title: "输入必须符合预期格式",
            content:
                `age = int(
    input("请输入年龄：")
)

print(age)`
        },
        {
            type: "paragraph",
            text:
                "例如用户输入 abc，就无法转换成整数。现在我们还没有学习异常处理，因此暂时只需要知道：类型转换不是万能的，输入内容必须符合程序预期。"
        },
        {
            type: "heading",
            text: "从 input() 理解程序的交互过程"
        },
        {
            type: "paragraph",
            text:
                "到这里，我们可以把一个简单的交互式程序理解成一个完整的过程：程序提出问题，用户提供数据，程序保存数据，然后继续执行。"
        },
        {
            type: "image",
            html:
                `
                <div class="input-process-figure">

                    <div>
                        程序
                    </div>

                    <div class="input-process-arrow">
                        ↓
                    </div>

                    <div>
                        input()
                    </div>

                    <div class="input-process-arrow">
                        ↓
                    </div>

                    <div>
                        用户输入
                    </div>

                    <div class="input-process-arrow">
                        ↓
                    </div>

                    <div>
                        变量
                    </div>

                    <div class="input-process-arrow">
                        ↓
                    </div>

                    <div>
                        程序处理
                    </div>

                </div>
                `,
            css:
                `
                .input-process-figure {
                    box-sizing: border-box;
                    width: 100%;
                    padding: 28px 20px;
                    background: #ffffff;
                    text-align: center;
                    color: #263544;
                    font-size: 13px;
                }

                .input-process-figure > div:not(
                    .input-process-arrow
                ) {
                    display: inline-block;
                    min-width: 130px;
                    padding: 9px 14px;
                    border: 1px solid #dce4ec;
                    border-radius: 7px;
                    background: #f7f9fc;
                }

                .input-process-arrow {
                    margin: 6px 0;
                    color: #8a96a3;
                }
                `,
            caption:
                "一个简单的交互式程序通常经历：获取输入、保存数据、处理数据、输出结果。"
        },
        {
            type: "paragraph",
            text:
                "把这个过程落到代码上，就是四行到八行的事情：先问，再存，然后算，最后输出。下面的程序按这个顺序走了一遍，把输入的年龄加 1 之后输出。"
        },
        {
            type: "code",
            language: "python",
            title: "一次完整的交互",
            content:
                `age_text = input("请输入你的年龄：")

age = int(age_text)
next_age = age + 1

print("明年你就", next_age, "岁了")`
        },
        {
            type: "paragraph",
            text:
                "这段代码里每一行都能对上流程图里的一个框：input() 是获取输入，age_text 是保存数据，int() 和 age + 1 是处理数据，print() 是输出结果。以后写更复杂的程序时，也可以先用这种方式把流程画出来，再一段一段翻译成代码。"
        },
        {
            type: "thinking",
            title: "如果跳过保存这一步会怎样？",
            description:
                "把 int(age_text) 的结果直接写进 print()，程序也能运行。但一旦以后想多次使用这个数字（比如同时输出明年的年龄和后年的年龄），就必须反复调用 input()，用户就会被问两遍。把数据先存进变量，是让程序可以反复使用同一份输入的关键。"
        },
        {
            type: "heading",
            text: "为什么网站上的 input() 不能使用？"
        },
        {
            type: "paragraph",
            text:
                "这一点需要特别说明。你现在看到的 Python 代码不是直接在自己的电脑终端中运行，而是发送到服务器，由服务器上的 Python 运行环境执行。"
        },
        {
            type: "paragraph",
            text:
                "如果服务器允许任意代码直接访问终端、操作系统资源或者等待交互式输入，就可能给服务器带来安全风险。因此，我们的在线 Python 运行器会运行在受限制的环境中，并主动关闭一些高风险或不适合服务器端执行的功能。"
        },
        {
            type: "attention",
            title: "再次提醒：input() 在本网站中不能作为在线练习运行",
            content:
                "学习 input() 的代码没有问题，但当前服务器端 Python Runner 已经关闭了 input()。因此，不要因为这里的示例无法等待输入，就认为 Python 的 input() 不能使用。你可以把这些代码复制到自己的电脑 Python 环境中运行。"
        },
        {
            type: "callout",
            title: "Python 本身 ≠ 当前运行环境",
            content:
                "Python 是一门编程语言，运行环境则决定程序能够访问哪些资源。为了服务器安全，本课程的在线运行器会限制部分功能。这是 Web 在线执行代码时非常重要的安全设计。"
        },
        {
            type: "heading",
            text: "把多个输入组合起来"
        },
        {
            type: "code",
            language: "python",
            title: "个人信息程序",
            content:
                `name = input("姓名：")
city = input("城市：")
job = input("职业：")

print()
print("个人信息")
print("姓名：", name)
print("城市：", city)
print("职业：", job)`
        },
        {
            type: "paragraph",
            text:
                "这个程序已经具备了一个非常基本的交互式程序结构：先向用户提出问题，再把用户的回答保存到变量中，最后把这些数据组织起来输出。"
        },
        {
            type: "checklist",
            title: "本节重点",
            items: [
                "input() 用来获取用户输入。",
                "input() 默认返回字符串。",
                "用户输入的 18 得到的是字符串 \"18\"，不是整数 18。",
                "需要进行数学计算时，可以使用 int() 或 float() 进行类型转换。",
                "input() 获取的数据可以保存到变量中。",
                "输入数据之后，可以继续进行计算、判断和处理。",
                "用户输入必须符合程序预期的格式，否则类型转换可能失败。",
                "Python 本身支持 input()，但运行环境可以限制 input()。",
                "本课程使用服务器端 Python Runner，为了安全关闭了 input() 等部分功能。",
                "在线运行器无法使用 input() 不代表 Python 本身不支持 input()。"
            ]
        },
        {
            type: "practice",
            title: "练习 26：个人信息程序",
            description:
                "分别读取姓名、城市和职业，然后输出完整介绍。注意：本网站的在线运行器已经关闭 input()，因此可以先阅读并理解代码，再复制到本地 Python 环境运行。",
            starterCode:
                `name = input("姓名：")
city = input("城市：")
job = input("职业：")

# 把上面三个变量组织成一段介绍并输出
# 可以用 print() 多行输出，也可以用 f-string 拼成一句话

`,
            answer:
                `name = input("姓名：")
city = input("城市：")
job = input("职业：")
print("个人信息")
print("姓名：", name)
print("城市：", city)
print("职业：", job)`
        },
        {
            type: "practice",
            title: "练习 27：年龄计算",
            description:
                "读取用户年龄，将输入转换成整数，然后计算明年年龄。注意：input() 在本网站的在线运行器中不可用。",
            starterCode:
                `age = int(
    input("请输入年龄：")
)

next_age = age + 1

print("明年你将是：", next_age, "岁")`,
            answer:
                `age = int(input("请输入年龄："))
next_age = age + 1
print("明年你将是：", next_age, "岁")`
        }
    ]
};
export default py_01_10;
