/* =========================================================
   PYTHON QUICK START · 第 01 章
   py-01-13 · 实战：个人信息卡
   ---------------------------------------------------------
   本章第 13 个小节。
   内容只用数据描述，具体渲染见：
       js/shared/content_blocks.js
       js/shared/content_renderer.js
========================================================= */
export const py_01_13 = {
    id: "py-01-13",
    title: "实战：个人信息卡",
    description:
        "把变量、类型转换和 f-string 组合起来，完成第一个完整的小程序。",
    objectives: [
        "把变量、类型转换和 f-string 组合成完整程序",
        "让输出的信息卡左右对齐、整齐可读",
        "独立排查自己程序里的报错",
    ],
    outcomes: [
        "使用 f-string 将变量、计算结果和格式化数字组合成可读输出。"
    ],
    content: [
        {
            type: "paragraph",
            text:
                "前面的知识都是一个一个学习的：变量负责保存数据，类型决定数据是什么，类型转换让不同类型的数据可以参与运算，f-string 则负责把数据漂亮地输出出来。现在，我们把这些知识组合起来，完成一个真正的小程序。"
        },
        {
            type: "callout",
            title: "这一次，我们开始像程序员一样组织程序",
            content:
                "一个完整的小程序通常不是只解决一个语法问题，而是先准备数据，再处理数据，最后把结果展示出来。个人信息卡虽然简单，但已经包含了一个程序最基本的结构：数据 → 处理 → 输出。"
        },
        {
            type: "heading",
            text: "先想清楚程序需要什么数据"
        },
        {
            type: "paragraph",
            text:
                "如果我们要制作一张个人信息卡，首先要决定需要保存哪些信息。例如姓名和城市是文本，年龄是整数，身高可以使用浮点数。不同的数据应该使用合适的类型保存。"
        },
        {
            type: "code",
            language: "python",
            title: "设计数据",
            content:
                `name = "Alice"
city = "Taipei"
age = 20
height = 1.68

print(name)
print(city)
print(age)
print(height)`
        },
        {
            type: "paragraph",
            text:
                "这一步看起来没什么技术含量，其实是整个程序里最容易出错的地方。选错类型不会立刻报错，往往要等到几十行之后，你想对某个值做运算或输出时，问题才暴露出来，而那时你已经不容易想起它当初是怎么来的。"
        },
        {
            type: "paragraph",
            text:
                "怎么判断类型？不用背规则，只问一句：这个数据以后会拿来算什么？年龄要用来算“明年多少岁”，所以是整数；身高要参与 BMI 那样的除法，所以是浮点数；姓名和城市只是展示和拼接，所以是字符串。只要想清楚“后面要做什么”，类型自然就定了。"
        },
        {
            type: "code",
            language: "python",
            title: "选对类型，后面就顺了",
            content:
                `age = 20
height = 1.68
name = "Alice"

print("明年：", age + 1, "岁")          # 整数可以直接加
print("身高（cm）：", height * 100)     # 浮点数可以直接乘
print("打招呼：你好，" + name)          # 字符串直接拼接`
        },
        {
            type: "attention",
            title: "身高为什么不用整数存厘米？",
            content:
                "这也是一种合理设计——用 168 保存厘米，既精确又避免浮点误差。两种做法各有取舍：存米更贴近生活习惯和国际惯例，存厘米更精确、更适合计算。关键在于全程序统一：不要这一处存米、那一处存厘米，否则就会出现“有人身高 1.68，有人身高 168”的混乱。"
        },
        {
            type: "heading",
            text: "用变量准备一份示例数据"
        },
        {
            type: "paragraph",
            text:
                "为了让代码在在线运行器中可以直接运行，这里先把姓名、城市、年龄和身高写成固定数据。固定数据并不意味着程序不真实：它仍然是后面计算和格式化输出的真实输入，只是先跳过了从键盘读取这一步。"
        },
        {
            type: "code",
            language: "python",
            title: "获取并转换数据",
            content:
                `name = "Alice"
city = "Taipei"

age = 20
height = 1.68`
        },
        {
            type: "attention",
            title: "文本和数字要区分",
            content:
                "姓名和城市是文本，年龄是整数，身高是浮点数。即使数据是固定写好的，也要为它选择合适的类型。类型选错，后面的计算或格式化就可能得不到预期结果。"
        },
        {
            type: "heading",
            text: "用 f-string 组织输出"
        },
        {
            type: "paragraph",
            text:
                "数据准备好之后，下一步就是把它们展示出来。f-string 可以直接把变量放进字符串中，而且还可以控制数字的显示格式。"
        },
        {
            type: "code",
            language: "python",
            title: "使用 f-string 输出",
            content:
                `print(f"姓名：{name}")
print(f"城市：{city}")
print(f"年龄：{age}")
print(f"身高：{height:.2f} m")`
        },
        {
            type: "paragraph",
            text:
                "这里的 {height:.2f} 不只是输出 height，还告诉 Python：把这个浮点数按照保留两位小数的方式显示。"
        },
        {
            type: "image",
            html:
                `
<div class="profile-card-demo">

    <div class="profile-card-title">
        我的个人信息
    </div>

    <div class="profile-card-row">
        <span>姓名</span>
        <strong>Alice</strong>
    </div>

    <div class="profile-card-row">
        <span>城市</span>
        <strong>Taipei</strong>
    </div>

    <div class="profile-card-row">
        <span>年龄</span>
        <strong>20</strong>
    </div>

    <div class="profile-card-row">
        <span>身高</span>
        <strong>1.68 m</strong>
    </div>

</div>
`,
            css:
                `
.profile-card-demo {
    box-sizing: border-box;
    width: min(100%, 420px);
    margin: 0 auto;
    padding: 22px 24px;
    background: #ffffff;
}

.profile-card-title {
    margin-bottom: 14px;
    color: #263544;
    font-size: 16px;
    font-weight: 600;
    text-align: center;
}

.profile-card-row {
    display: flex;
    justify-content: space-between;
    padding: 9px 0;
    border-top: 1px solid #edf1f5;
    color: #7b8794;
    font-size: 12px;
}

.profile-card-row strong {
    color: #344454;
    font-weight: 500;
}
`,
            caption:
                "程序中的变量经过格式化后，最终可以组织成清晰的信息卡。"
        },
        {
            type: "paragraph",
            text:
                "注意上面那四行 print 都在做同一件事：把一个变量包进一句说明文字里。这种“标签 + 值”的成对输出，是报告类程序最常见的形状。既然形状一样，就可以把格式也统一——冒号对齐、单位统一，读起来才像一张卡，而不是四句随手打的字。"
        },
        {
            type: "code",
            language: "python",
            title: "对齐之后读起来完全不同",
            content:
                `name = "Alice"
city = "Taipei"
age = 20
height = 1.68

# 随手写
print(f"姓名：{name}")
print(f"城市：{city}")
print(f"年龄：{age}")
print(f"身高：{height:.2f} m")

print("---")

# 统一宽度，冒号对齐
for label, value in [("姓名", name), ("城市", city), ("年龄", age), ("身高", f"{height:.2f} m")]:
    print(f"{label:<4}：{value}")`
        },
        {
            type: "paragraph",
            text:
                "第二段用了 f-string 的宽度填充 {label:<4}，意思是“这个位置至少占 4 个字符宽，左对齐”。中文虽然宽度不完全和字符数一致，但至少比随手写整齐得多。这类小细节不影响功能，却直接影响别人愿不愿意读你的输出。"
        },
        {
            type: "heading",
            text: "把几个知识点组合起来"
        },
        {
            type: "paragraph",
            text:
                "现在把前面学过的内容放在一起：变量负责保存数据，类型负责描述数据，计算负责处理数据，f-string 负责组织最终输出。"
        },
        {
            type: "code",
            language: "python",
            title: "个人信息卡：完整版本",
            content:
                `name = "Alice"
city = "Taipei"
age = 20
height = 1.68

print()
print("================================")
print("          个人信息卡")
print("================================")
print(f"姓名：{name}")
print(f"城市：{city}")
print(f"年龄：{age}")
print(f"身高：{height:.2f} m")
print("================================")`
        },
        {
            type: "heading",
            text: "数据不一定来自键盘"
        },
        {
            type: "paragraph",
            text:
                "真实程序的数据可能来自文件、网络接口、数据库、传感器，也可能来自用户输入。键盘输入只是其中一种来源，并不是程序获得数据的唯一方式。本章统一使用固定数据，是为了让示例稳定、可复现，并且可以直接在在线运行器中执行。"
        },
        {
            type: "paragraph",
            text:
                "这一点值得多想一步：不管数据从哪来，程序处理它的方式几乎一样。存进变量、做类型转换、计算、输出——换的只是“第一站”。等你以后学读文件时，会发现只是把 input() 换成了读一行文件；学网络请求时，也还是同一套流程。所以现在用固定数据练的，不是“假数据”，而是真正的处理流程。"
        },
        {
            type: "code",
            language: "python",
            title: "三种数据来源，同一种处理方式",
            content:
                `# 1. 固定数据（本章用的方式）
name = "Alice"

# 2. 用户输入
# name = input("姓名：")

# 3. 文件读取（后面章节会学）
# with open("user.txt") as f:
#     name = f.read().strip()

print("你好，", name)`
        },
        {
            type: "animation",
            title: "一个完整程序的基本流程",
            duration: 2600,
            html:
                `
<div class="program-flow">

    <div class="program-step step-data">
        <span class="program-number">1</span>
        <strong>准备数据</strong>
        <small>变量 / 固定数据</small>
    </div>

    <div class="program-arrow">→</div>

    <div class="program-step step-process">
        <span class="program-number">2</span>
        <strong>处理数据</strong>
        <small>类型转换 / 计算</small>
    </div>

    <div class="program-arrow">→</div>

    <div class="program-step step-output">
        <span class="program-number">3</span>
        <strong>输出结果</strong>
        <small>f-string / print()</small>
    </div>

</div>
`,
            css:
                `
.program-flow {
    box-sizing: border-box;
    width: 100%;
    padding: 28px 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    background: #ffffff;
}

.program-step {
    box-sizing: border-box;
    width: 150px;
    min-height: 88px;
    padding: 13px;
    border: 1px solid #dce4ec;
    border-radius: 8px;
    background: #f8fafc;
    text-align: center;
    opacity: 0.25;
    transform: translateY(6px);
}

.program-number {
    display: block;
    margin-bottom: 6px;
    color: #3776ab;
    font-size: 11px;
}

.program-step strong {
    display: block;
    color: #344454;
    font-size: 13px;
    font-weight: 600;
}

.program-step small {
    display: block;
    margin-top: 5px;
    color: #8a96a3;
    font-size: 10px;
}

.program-arrow {
    color: #a2adb8;
    font-size: 18px;
    opacity: 0.2;
}
`,
            js:
                `
const steps =
    animationRoot.querySelectorAll(
        ".program-step"
    );

const arrows =
    animationRoot.querySelectorAll(
        ".program-arrow"
    );

steps.forEach(step => {
    step.style.transition =
        "opacity .4s ease, transform .4s ease";
});

arrows.forEach(arrow => {
    arrow.style.transition =
        "opacity .3s ease";
});

setTimeout(() => {
    steps[0].style.opacity = "1";
    steps[0].style.transform =
        "translateY(0)";
}, 200);

setTimeout(() => {
    arrows[0].style.opacity = "1";
}, 700);

setTimeout(() => {
    steps[1].style.opacity = "1";
    steps[1].style.transform =
        "translateY(0)";
}, 950);

setTimeout(() => {
    arrows[1].style.opacity = "1";
}, 1450);

setTimeout(() => {
    steps[2].style.opacity = "1";
    steps[2].style.transform =
        "translateY(0)";
}, 1700);
`
        },
        {
            type: "heading",
            text: "拆开来看，其实只有三个阶段"
        },
        {
            type: "concepts",
            items: [
                {
                    title: "准备数据",
                    text:
                        "使用变量保存姓名、城市、年龄、身高等数据。"
                },
                {
                    title: "处理数据",
                    text:
                        "根据需要进行类型转换、计算或其他处理。"
                },
                {
                    title: "输出结果",
                    text:
                        "使用 print() 和 f-string 把数据组织成用户容易阅读的形式。"
                }
            ]
        },
        {
            type: "paragraph",
            text:
                "这三个阶段会反复出现在后面的 Python 程序中。以后程序越来越复杂，但很多时候仍然可以先问自己：数据从哪里来？需要怎样处理？最后应该怎样展示？"
        },
        {
            type: "paragraph",
            text:
                "这其实是一个非常通用的模型，业界把它叫做“输入—处理—输出”（input-process-output）。大到推荐系统，小到计算器，骨架都是它。区别只在于每一步的复杂程度：输入可能来自数据库，处理可能涉及几十个函数，输出可能是一个网页——但骨架不变。"
        },
        {
            type: "paragraph",
            text:
                "所以写程序时，先别急着敲第一行代码。拿张纸把这三段写下来，每一段列三五个要点，你就有了一份可以照着实现的方案。真正难的不是写 for 循环，而是想清楚“到底要处理什么”。"
        },
        {
            type: "code",
            language: "python",
            title: "同一个骨架，换个场景",
            content:
                `# 场景一：个人信息卡
name = "Alice"                    # 输入
greeting = "你好，" + name         # 处理
print(greeting)                   # 输出

# 场景二：算平均分
scores = [88, 92, 79]             # 输入
average = sum(scores) / len(scores)   # 处理
print(f"平均分：{average:.1f}")     # 输出`
        },
        {
            type: "note",
            title: "卡住的时候回到这个骨架",
            content:
                "写程序写到一半不知道怎么继续时，问自己三个问题：现在手上有什么数据？还缺什么？下一步要得到什么？大多数“卡住”其实不是语法不会，而是没想清楚这三件事。"
        },
        {
            type: "callout",
            title: "一个重要的编程习惯",
            content:
                "不要急着写代码。先把程序需要的数据列出来，再决定每个数据应该使用什么类型，最后再考虑如何处理和输出。这样写程序通常会更加清晰。"
        },
        {
            type: "heading",
            text: "升级：让信息卡更完整"
        },
        {
            type: "paragraph",
            text:
                "现在我们已经完成了第一个完整的小程序。下一步可以继续增加字段，例如职业、兴趣、今年的目标、个人简介等。重点不是增加代码量，而是练习把更多变量组织成一个完整的输出结果。"
        },
        {
            type: "practice",
            title: "练习 35：升级个人信息卡",
            description:
                "增加职业、兴趣爱好、今年目标等字段，并让最终输出看起来像一张真正的信息卡。建议继续使用变量和 f-string，不需要引入新的语法。",
            starterCode:
                `name = "Alice"
city = "Taipei"
age = 20
job = "学生"
hobby = "Python"
goal = "完成第一个 Python 项目"

# 把上面的数据输出成一张信息卡
# 1. 上下各来一行 = 组成边框，中间一行写标题「我的个人信息」
# 2. 用 f-string 逐行输出六个字段
# 3. 注意冒号对齐，看起来才像一张卡

`,
            answer:
                `name = "Alice"
city = "Taipei"
age = 20
job = "学生"
hobby = "Python"
goal = "完成第一个 Python 项目"
print()
print("================================")
print("          我的个人信息")
print("================================")
print(f"姓名：{name}")
print(f"城市：{city}")
print(f"年龄：{age}")
print(f"职业：{job}")
print(f"兴趣：{hobby}")
print(f"目标：{goal}")
print("================================")`
        },
        {
            type: "practice",
            title: "练习 36：个人成绩卡",
            description:
                "创建姓名、数学成绩、英语成绩和 Python 成绩四个变量，计算平均分，并使用 f-string 输出成绩卡。平均分保留两位小数。",
            starterCode:
                `name = "Alice"

math_score = 92
english_score = 88
python_score = 95

# 一、计算三科平均分，存进 average

# 二、用 f-string 输出成绩卡
#    平均分保留两位小数（:.2f）

`,
            answer:
                `name = "Alice"
math_score = 92
english_score = 88
python_score = 95
average = (math_score + english_score + python_score) / 3
print("========== 成绩卡 ==========")
print(f"姓名：{name}")
print(f"数学：{math_score}")
print(f"英语：{english_score}")
print(f"Python：{python_score}")
print(f"平均分：{average:.2f}")
print("============================")`
        },
        {
            type: "practice",
            title: "练习 37：个人账户信息",
            description:
                "创建用户名、余额、消费金额等变量，计算消费后的余额，并使用 f-string 输出一份账户信息。余额和消费金额保留两位小数。",
            starterCode:
                `username = "Alice"
balance = 2580.50
expense = 368.80

# 一、算出消费后的余额，存进 remaining

# 二、用 f-string 输出账户信息
#    余额和消费金额都保留两位小数（:.2f），并带上单位「元」

`,
            answer:
                `username = "Alice"
balance = 2580.50
expense = 368.80
remaining = balance - expense
print("========== 账户信息 ==========")
print(f"用户名：{username}")
print(f"原余额：{balance:.2f} 元")
print(f"本次消费：{expense:.2f} 元")
print(f"剩余余额：{remaining:.2f} 元")
print("==============================")`
        },
        {
            type: "checklist",
            title: "本节应该掌握",
            items: [
                "能够使用变量保存一组相关数据",
                "知道什么时候需要 int() 和 float()",
                "知道文本和数字是不同类型",
                "能够使用 f-string 输出变量",
                "能够使用 f-string 控制小数位数",
                "能够把多个知识点组合成一个完整的小程序",
                "能够按照“数据 → 处理 → 输出”的思路分析程序"
            ]
        }
    ]
};
export default py_01_13;
