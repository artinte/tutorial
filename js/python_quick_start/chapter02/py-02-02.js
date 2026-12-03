/* PYTHON QUICK START · 第 02 章 · py-02-02 */
import {
    lesson,
    paragraph,
    heading,
    code,
    practice,
    thinking,
    note,
    callout,
    concepts,
    checklist,
    diagram,
    formula,
    list,
    animation,
    figure
} from "../../shared/content_blocks.js";

const section = lesson(
    "py-02-02",
    "if / elif / else",
    "让程序根据不同条件选择不同的执行路径。学会 if、elif、else、缩进和条件嵌套，让程序第一次真正拥有根据情况做决定的能力。",
    [

                paragraph(
                    "到这里，你已经完成了一个非常重要的转变。前面我们学习了变量、数据、比较运算和布尔逻辑，现在程序终于可以真正开始“做决定”了。"
                ),

                paragraph(
                    "现实世界中的很多事情，本质上都是条件判断：如果下雨，就带伞；如果余额不足，就提示用户充值；如果考试成绩达到要求，就通过考试。程序也是一样，它需要根据当前的数据决定下一步应该执行什么。"
                ),

                {
                    type: "animation",

                    title:
                        "程序第一次学会做决定",

                    duration: 3200,

                    html:
                        `
                <div class="if-decision-animation">

                    <div class="if-input">
                        score = 86
                    </div>

                    <div class="if-arrow">
                        →
                    </div>

                    <div class="if-condition">
                        score >= 60 ?
                    </div>

                    <div class="if-arrow">
                        →
                    </div>

                    <div class="if-result">
                        True
                    </div>

                    <div class="if-arrow">
                        →
                    </div>

                    <div class="if-action">
                        执行代码
                    </div>

                </div>
                `,

                    css:
                        `
                .if-decision-animation {
                    box-sizing: border-box;
                    min-height: 200px;
                    padding: 30px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 10px;
                    flex-wrap: wrap;
                    font-family:
                        -apple-system,
                        BlinkMacSystemFont,
                        "Segoe UI",
                        sans-serif;
                }

                .if-input,
                .if-condition,
                .if-result,
                .if-action {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    min-width: 90px;
                    height: 50px;
                    padding: 0 13px;
                    border: 1px solid #dce4ec;
                    border-radius: 8px;
                    background: #ffffff;
                    color: #263544;
                    font-family:
                        "SFMono-Regular",
                        Consolas,
                        monospace;
                    font-size: 13px;
                    font-weight: 600;
                    opacity: 0;
                    transform: translateY(8px);
                }

                .if-condition {
                    min-width: 120px;
                    color: #3776AB;
                    background: #f5f9fc;
                }

                .if-result {
                    min-width: 65px;
                    color: #16834b;
                    background: #f4fbf7;
                    border-color: #cfe8da;
                }

                .if-action {
                    color: #3776AB;
                    background: #f5f9fc;
                }

                .if-arrow {
                    color: #9aa8b5;
                    font-size: 20px;
                    opacity: 0;
                }
                `,

                    js:
                        `
                const input =
                    animationRoot.querySelector(
                        ".if-input"
                    );

                const condition =
                    animationRoot.querySelector(
                        ".if-condition"
                    );

                const result =
                    animationRoot.querySelector(
                        ".if-result"
                    );

                const action =
                    animationRoot.querySelector(
                        ".if-action"
                    );

                const arrows =
                    animationRoot.querySelectorAll(
                        ".if-arrow"
                    );


                setTimeout(() => {

                    input.style.opacity = "1";
                    input.style.transform =
                        "translateY(0)";
                    input.style.transition =
                        "all 300ms ease";

                }, 250);


                setTimeout(() => {

                    arrows[0].style.opacity = "1";
                    arrows[0].style.transition =
                        "opacity 250ms ease";

                }, 650);


                setTimeout(() => {

                    condition.style.opacity = "1";
                    condition.style.transform =
                        "translateY(0)";
                    condition.style.transition =
                        "all 300ms ease";

                }, 900);


                setTimeout(() => {

                    arrows[1].style.opacity = "1";
                    arrows[1].style.transition =
                        "opacity 250ms ease";

                }, 1350);


                setTimeout(() => {

                    result.style.opacity = "1";
                    result.style.transform =
                        "translateY(0)";
                    result.style.transition =
                        "all 300ms ease";

                }, 1600);


                setTimeout(() => {

                    arrows[2].style.opacity = "1";
                    arrows[2].style.transition =
                        "opacity 250ms ease";

                }, 2050);


                setTimeout(() => {

                    action.style.opacity = "1";
                    action.style.transform =
                        "translateY(0)";
                    action.style.transition =
                        "all 300ms ease";

                }, 2300);
                `
                },


                paragraph(
                    "if 语句会先检查一个条件。如果条件的结果是 True，就执行缩进后的代码；如果条件是 False，就跳过这一段代码。"
                ),


                code(
                    `score = 86

if score >= 60:
    print("考试通过")`,
                    "最简单的 if"
                ),


                paragraph(
                    "注意这里最后的冒号。Python 使用冒号告诉程序：接下来会开始一个新的代码块。而下面缩进的代码，就是这个 if 条件成立以后需要执行的内容。"
                ),


                {
                    type: "animation",

                    title:
                        "if 到底是怎样工作的？",

                    duration: 3000,

                    html:
                        `
                <div class="if-flow-animation">

                    <div class="if-flow-condition">
                        age >= 18
                    </div>

                    <div class="if-flow-arrow">
                        →
                    </div>

                    <div class="if-flow-true">
                        True
                    </div>

                    <div class="if-flow-arrow">
                        →
                    </div>

                    <div class="if-flow-code">
                        print("可以进入")
                    </div>

                </div>
                `,

                    css:
                        `
                .if-flow-animation {
                    box-sizing: border-box;
                    min-height: 180px;
                    padding: 30px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;
                    flex-wrap: wrap;
                }

                .if-flow-condition,
                .if-flow-true,
                .if-flow-code {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    min-width: 105px;
                    height: 50px;
                    padding: 0 13px;
                    border: 1px solid #dce4ec;
                    border-radius: 8px;
                    background: #ffffff;
                    color: #263544;
                    font-family:
                        "SFMono-Regular",
                        Consolas,
                        monospace;
                    font-size: 13px;
                    font-weight: 600;
                    opacity: 0;
                    transform: translateY(8px);
                }

                .if-flow-true {
                    min-width: 65px;
                    color: #16834b;
                    background: #f4fbf7;
                    border-color: #cfe8da;
                }

                .if-flow-code {
                    min-width: 145px;
                    color: #3776AB;
                    background: #f5f9fc;
                }

                .if-flow-arrow {
                    color: #9aa8b5;
                    font-size: 20px;
                    opacity: 0;
                }
                `,

                    js:
                        `
                const condition =
                    animationRoot.querySelector(
                        ".if-flow-condition"
                    );

                const result =
                    animationRoot.querySelector(
                        ".if-flow-true"
                    );

                const codeBox =
                    animationRoot.querySelector(
                        ".if-flow-code"
                    );

                const arrows =
                    animationRoot.querySelectorAll(
                        ".if-flow-arrow"
                    );


                setTimeout(() => {

                    condition.style.opacity = "1";
                    condition.style.transform =
                        "translateY(0)";
                    condition.style.transition =
                        "all 300ms ease";

                }, 300);


                setTimeout(() => {

                    arrows[0].style.opacity = "1";
                    arrows[0].style.transition =
                        "opacity 250ms ease";

                }, 800);


                setTimeout(() => {

                    result.style.opacity = "1";
                    result.style.transform =
                        "translateY(0)";
                    result.style.transition =
                        "all 300ms ease";

                }, 1050);


                setTimeout(() => {

                    arrows[1].style.opacity = "1";
                    arrows[1].style.transition =
                        "opacity 250ms ease";

                }, 1550);


                setTimeout(() => {

                    codeBox.style.opacity = "1";
                    codeBox.style.transform =
                        "translateY(0)";
                    codeBox.style.transition =
                        "all 300ms ease";

                }, 1800);
                `
                },


                paragraph(
                    "Python 使用缩进表示代码块。通常使用 4 个空格进行缩进。这里一定要注意：缩进不是单纯为了让代码看起来整齐，而是 Python 语法的一部分。"
                ),


                code(
                    `age = 20

if age >= 18:
    print("你已经成年了")
    print("可以继续执行这里的代码")

print("这句话不属于 if")`,
                    "理解缩进"
                ),


                paragraph(
                    "上面的两个 print 都属于 if，因为它们进行了相同层级的缩进。而最后一个 print 没有缩进，所以它属于 if 外面的代码。"
                ),


                {
                    type: "callout",

                    title:
                        "一个非常重要的习惯",

                    text:
                        "看到冒号以后，就要想到“下面可能会出现一个代码块”；看到缩进以后，就要想到“这段代码属于上面的结构”。"
                },


                {
                    type: "heading",

                    text:
                        "elif：继续检查其他条件"
                },


                paragraph(
                    "现实中的判断通常不只有一种情况。例如考试成绩可能是优秀、良好、及格或者不及格。这时候我们可以使用 elif，让 Python 在前一个条件不成立时继续检查下一个条件。"
                ),


                code(
                    `score = 86

if score >= 90:
    print("优秀")
elif score >= 80:
    print("良好")
elif score >= 60:
    print("及格")
else:
    print("不及格")`,
                    "if / elif / else"
                ),


                {
                    type: "animation",

                    title:
                        "成绩判断会怎样一路向下检查？",

                    duration: 3600,

                    html:
                        `
                <div class="grade-flow-animation">

                    <div class="grade-item">
                        <span class="grade-condition">
                            score >= 90
                        </span>
                        <span class="grade-result">
                            False
                        </span>
                    </div>

                    <div class="grade-line">
                        ↓
                    </div>

                    <div class="grade-item">
                        <span class="grade-condition">
                            score >= 80
                        </span>
                        <span class="grade-result success">
                            True
                        </span>
                    </div>

                    <div class="grade-line">
                        ↓
                    </div>

                    <div class="grade-final">
                        良好
                    </div>

                </div>
                `,

                    css:
                        `
                .grade-flow-animation {
                    box-sizing: border-box;
                    min-height: 260px;
                    padding: 24px 30px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                }

                .grade-item {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    opacity: 0;
                    transform: translateY(8px);
                }

                .grade-condition,
                .grade-result,
                .grade-final {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    height: 42px;
                    padding: 0 14px;
                    border: 1px solid #dce4ec;
                    border-radius: 7px;
                    background: #ffffff;
                    font-family:
                        "SFMono-Regular",
                        Consolas,
                        monospace;
                    font-size: 13px;
                    font-weight: 600;
                }

                .grade-condition {
                    color: #263544;
                }

                .grade-result {
                    color: #b34a4a;
                    background: #fff7f7;
                    border-color: #efd1d1;
                }

                .grade-result.success {
                    color: #16834b;
                    background: #f4fbf7;
                    border-color: #cfe8da;
                }

                .grade-line {
                    color: #9aa8b5;
                    font-size: 18px;
                    opacity: 0;
                }

                .grade-final {
                    min-width: 90px;
                    color: #3776AB;
                    background: #f5f9fc;
                    border-color: #d7e6f0;
                    opacity: 0;
                    transform: translateY(8px);
                    font-family:
                        -apple-system,
                        BlinkMacSystemFont,
                        "Segoe UI",
                        sans-serif;
                }
                `,

                    js:
                        `
                const items =
                    animationRoot.querySelectorAll(
                        ".grade-item"
                    );

                const lines =
                    animationRoot.querySelectorAll(
                        ".grade-line"
                    );

                const final =
                    animationRoot.querySelector(
                        ".grade-final"
                    );


                setTimeout(() => {

                    items[0].style.opacity = "1";
                    items[0].style.transform =
                        "translateY(0)";
                    items[0].style.transition =
                        "all 300ms ease";

                }, 300);


                setTimeout(() => {

                    lines[0].style.opacity = "1";
                    lines[0].style.transition =
                        "opacity 220ms ease";

                }, 850);


                setTimeout(() => {

                    items[1].style.opacity = "1";
                    items[1].style.transform =
                        "translateY(0)";
                    items[1].style.transition =
                        "all 300ms ease";

                }, 1100);


                setTimeout(() => {

                    lines[1].style.opacity = "1";
                    lines[1].style.transition =
                        "opacity 220ms ease";

                }, 1650);


                setTimeout(() => {

                    final.style.opacity = "1";
                    final.style.transform =
                        "translateY(0)";
                    final.style.transition =
                        "all 300ms ease";

                }, 1900);
                `
                },


                paragraph(
                    "这里有一个非常重要的规则：一旦 if 或某一个 elif 条件成立，Python 就会执行对应的代码块，然后跳过后面的 elif 和 else。"
                ),


                paragraph(
                    "所以如果 score = 95，score >= 90 已经成立，程序输出“优秀”以后，就不会继续检查 score >= 80、score >= 60，也不会执行 else。"
                ),


                {
                    type: "concepts",

                    items: [

                        "if：第一个条件判断",

                        "elif：前面的条件不成立时继续判断",

                        "else：前面的所有条件都不成立时执行",

                        "一个 if 可以有多个 elif",

                        "else 是可选的",

                        "条件成立后会执行对应代码块，并跳过后面的分支",

                        "代码块通过缩进表示"

                    ]
                },


                {
                    type: "heading",

                    text:
                        "嵌套 if"
                },


                paragraph(
                    "条件判断还可以嵌套。也就是说，在一个 if 里面还可以继续写另一个 if。这在处理多个层级的条件时非常有用。"
                ),


                code(
                    `age = 22
has_id = True

if age >= 18:
    if has_id:
        print("可以进入")
    else:
        print("年龄符合，但缺少证件")
else:
    print("年龄不符合")`,
                    "嵌套 if"
                ),


                paragraph(
                    "这段代码的逻辑是先判断年龄。如果年龄符合要求，再继续判断有没有证件。这样就形成了两层判断。"
                ),


                {
                    type: "callout",

                    title:
                        "不要让嵌套越来越深",

                    text:
                        "嵌套 if 虽然可以解决问题，但如果层数太深，代码会越来越难读。很多时候，可以使用 and、or 等逻辑运算符把条件组合起来，让代码更加清晰。"
                },


                code(
                    `age = 22
has_id = True

if age >= 18 and has_id:
    print("可以进入")
else:
    print("不能进入")`,
                    "使用逻辑运算简化条件"
                ),


                {
                    type: "heading",

                    text:
                        "条件表达式"
                },


                paragraph(
                    "Python 还提供了一种把简单的 if / else 写成一行的方式，叫做条件表达式。它特别适合非常简单的二选一场景。"
                ),


                code(
                    `age = 20

message = "成年人" if age >= 18 else "未成年人"

print(message)`,
                    "条件表达式"
                ),


                paragraph(
                    "这句话可以理解成：如果 age >= 18 成立，就把“成年人”赋值给 message，否则就把“未成年人”赋值给 message。"
                ),


                note(
                    "学习建议",
                    "条件表达式适合非常简单的情况。如果条件复杂，优先使用普通的 if / else，不要为了少写几行代码而牺牲可读性。"
                ),


                {
                    type: "heading",

                    text:
                        "你已经开始真正控制程序了"
                },


                {
                    type: "paragraph",

                    text:
                        "如果你能走到这里，说明你已经跨过了 Python 学习中非常重要的一道门槛。前面的变量、字符串、数字、比较运算和布尔逻辑，看起来可能都是一个个零散的知识点，而 if / elif / else 会第一次把它们真正连接起来。"
                },


                {
                    type: "paragraph",

                    text:
                        "从这一刻开始，你写出的程序已经不再只是从第一行执行到最后一行。它可以根据不同的数据，选择不同的路径。数据不同，程序最终产生的结果也可能完全不同。"
                },


                {
                    type: "animation",

                    title:
                        "从“执行代码”到“选择路径”",

                    duration: 3000,

                    html:
                        `
                <div class="path-choice-animation">

                    <div class="path-start">
                        开始
                    </div>

                    <div class="path-arrow">
                        →
                    </div>

                    <div class="path-condition">
                        条件？
                    </div>

                    <div class="path-branch">

                        <div class="path-yes">
                            True
                        </div>

                        <div class="path-no">
                            False
                        </div>

                    </div>

                </div>
                `,

                    css:
                        `
                .path-choice-animation {
                    box-sizing: border-box;
                    min-height: 220px;
                    padding: 30px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;
                    font-family:
                        -apple-system,
                        BlinkMacSystemFont,
                        "Segoe UI",
                        sans-serif;
                }

                .path-start,
                .path-condition {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    min-width: 90px;
                    height: 48px;
                    padding: 0 14px;
                    border: 1px solid #dce4ec;
                    border-radius: 8px;
                    background: #ffffff;
                    color: #263544;
                    font-weight: 600;
                    opacity: 0;
                    transform: translateY(8px);
                }

                .path-condition {
                    min-width: 100px;
                    color: #3776AB;
                    background: #f5f9fc;
                }

                .path-arrow {
                    color: #9aa8b5;
                    font-size: 20px;
                    opacity: 0;
                }

                .path-branch {
                    display: flex;
                    gap: 14px;
                }

                .path-yes,
                .path-no {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    min-width: 76px;
                    height: 44px;
                    padding: 0 12px;
                    border-radius: 7px;
                    font-weight: 700;
                    opacity: 0;
                    transform: translateY(8px);
                }

                .path-yes {
                    color: #16834b;
                    background: #f4fbf7;
                    border: 1px solid #cfe8da;
                }

                .path-no {
                    color: #b34a4a;
                    background: #fff7f7;
                    border: 1px solid #efd1d1;
                }
                `,

                    js:
                        `
                const start =
                    animationRoot.querySelector(
                        ".path-start"
                    );

                const condition =
                    animationRoot.querySelector(
                        ".path-condition"
                    );

                const arrow =
                    animationRoot.querySelector(
                        ".path-arrow"
                    );

                const yes =
                    animationRoot.querySelector(
                        ".path-yes"
                    );

                const no =
                    animationRoot.querySelector(
                        ".path-no"
                    );


                setTimeout(() => {

                    start.style.opacity = "1";
                    start.style.transform =
                        "translateY(0)";
                    start.style.transition =
                        "all 300ms ease";

                }, 300);


                setTimeout(() => {

                    arrow.style.opacity = "1";
                    arrow.style.transition =
                        "opacity 250ms ease";

                }, 750);


                setTimeout(() => {

                    condition.style.opacity = "1";
                    condition.style.transform =
                        "translateY(0)";
                    condition.style.transition =
                        "all 300ms ease";

                }, 1000);


                setTimeout(() => {

                    yes.style.opacity = "1";
                    yes.style.transform =
                        "translateY(0)";
                    yes.style.transition =
                        "all 300ms ease";

                }, 1600);


                setTimeout(() => {

                    no.style.opacity = "1";
                    no.style.transform =
                        "translateY(0)";
                    no.style.transition =
                        "all 300ms ease";

                }, 1900);
                `
                },


                paragraph(
                    "你现在已经不只是“在学习 Python 语法”了。你正在学习程序最核心的能力之一：根据条件选择下一步应该做什么。这个能力会一直贯穿后面的循环、函数、项目开发，甚至人工智能程序。"
                ),


                practice(
                    "练习 17：成绩评级",

                    "设置一个 0～100 的成绩，根据下面规则输出等级：90～100 为 A，80～89 为 B，70～79 为 C，60～69 为 D，低于 60 为 F。",

                    `score = 86

# 在这里完成你的代码
`
                ),


                practice(
                    "练习 18：BMI 分类",

                    "设置身高和体重，计算 BMI，并根据 BMI 输出一个简单分类。你可以自行设计分类边界。重点练习如何先计算数据，再使用 if / elif / else 做判断。",

                    `height = 1.75
weight = 65

# BMI = weight / (height * height)

# 在这里完成你的代码
`
                ),


                practice(
                    "练习 19：登录系统",

                    "模拟一个简单登录系统：用户名正确后继续检查密码；用户名或密码错误时给出不同提示。",

                    `username = "admin"
password = "123456"

# 在这里完成你的代码
`
                ),


                practice(
                    "练习 20：票价计算",

                    "根据年龄计算票价：儿童、成年人、老年人使用不同票价。要求至少使用 if / elif / else。",

                    `age = 25

# 在这里完成你的代码
`
                ),


                {
                    type: "callout",

                    title:
                        "恭喜你，已经走到这里了",

                    text:
                        "如果你已经能够自己写出 if、elif、else，并且理解缩进和条件执行，那么你已经完成了 Python 学习中一个非常重要的阶段。接下来代码会越来越有意思，因为程序终于可以根据不同情况做出不同的选择了。"
                },


                thinking(
                    "想一想",

                    "如果 score = 95，那么下面几个条件会执行几个？为什么 elif 后面的条件不会继续执行？如果把第一个条件改成 score >= 60，又会发生什么？"
                ),


                paragraph(
                    "下一步，我们还会让程序不断重复执行某些任务。你已经学会了让程序做选择，接下来就可以学习让程序做重复的事情。当“选择”和“重复”结合起来以后，你会发现程序真正开始拥有解决复杂问题的能力。"
                )


            ]
);

section.outcomes = [
    "根据多个互斥条件编写 if、elif、else 分支，并用缩进组织嵌套判断。"
];

export const py_02_02 = section;
export default section;
