/* =========================================================
   PYTHON QUICK START · 第 01 章
   py-01-16 · 综合练习
   ---------------------------------------------------------
   本章第 16 个小节。
   内容只用数据描述，具体渲染见：
       js/shared/content_blocks.js
       js/shared/content_renderer.js
========================================================= */
export const py_01_16 = {
    id: "py-01-16",
    title: "综合练习",
    description:
        "完成第一阶段综合挑战，把前面学过的 Python 基础知识真正组合成一个完整程序。",
    objectives: [
        "独立完成一个包含输入、计算、输出的完整程序",
        "用注释和变量名让程序可读",
        "检查边界情况，验证结果是否正确",
    ],
    outcomes: [
        "独立完成一个包含数据输入、计算、结果展示和边界检查的综合程序。"
    ],
    content: [
        {
            type: "paragraph",
            text:
                "恭喜你走到这里。到现在为止，你已经不只是看过一些 Python 语法，而是已经真正接触了编写程序所需要的几个基本环节：保存数据、处理数据、计算结果，以及把结果展示给用户。"
        },
        {
            type: "callout",
            title: "🎉 恭喜你，已经走到第一阶段的终点",
            content:
                "如果你能够理解前面的课程，并且能够自己完成简单的练习，那么你已经具备了独立编写简单 Python 程序的基础。不要小看这一点——很多真正的程序，最开始就是从变量、计算和输出这些看似简单的东西组合起来的。"
        },
        {
            type: "paragraph",
            text:
                "接下来这一节，不再按照“先讲一个知识点，再马上给你一个答案”的方式学习。你需要自己分析问题、决定需要哪些变量、写出计算过程，然后组织最终输出。"
        },
        {
            type: "heading",
            text: "最终挑战：个人消费预算计算器"
        },
        {
            type: "paragraph",
            text:
                "假设你正在制作一个简单的个人财务工具。用户需要输入本月的预算，以及房租、交通、餐饮、娱乐和其他支出。程序需要计算总支出、剩余预算以及预算使用率。"
        },
        {
            type: "image",
            html:
                `
<div class="budget-flow">

    <div class="budget-step">
        <span class="budget-number">01</span>
        <strong>输入数据</strong>
        <small>预算 / 各项支出</small>
    </div>

    <div class="budget-arrow">→</div>

    <div class="budget-step">
        <span class="budget-number">02</span>
        <strong>计算总支出</strong>
        <small>房租 + 交通 + 餐饮...</small>
    </div>

    <div class="budget-arrow">→</div>

    <div class="budget-step">
        <span class="budget-number">03</span>
        <strong>计算剩余</strong>
        <small>预算 - 总支出</small>
    </div>

    <div class="budget-arrow">→</div>

    <div class="budget-step">
        <span class="budget-number">04</span>
        <strong>输出报告</strong>
        <small>f-string</small>
    </div>

</div>
`,
            caption: "预算、支出、剩余和使用率之间的关系，就是一个完整程序的输入—处理—输出。",
            css:
                `
.budget-flow {
    box-sizing: border-box;
    width: 100%;
    padding: 30px 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    background: #ffffff;
    overflow-x: auto;
}

.budget-step {
    box-sizing: border-box;
    flex: 0 0 125px;
    min-height: 88px;
    padding: 13px 10px;
    border: 1px solid #dce4ec;
    border-radius: 8px;
    background: #f8fafc;
    text-align: center;
}

.budget-number {
    display: block;
    margin-bottom: 6px;
    color: #3776ab;
    font-size: 10px;
    font-weight: 600;
}

.budget-step strong {
    display: block;
    color: #344454;
    font-size: 12px;
    font-weight: 600;
}

.budget-step small {
    display: block;
    margin-top: 5px;
    color: #8a96a3;
    font-size: 9px;
}

.budget-arrow {
    flex: 0 0 auto;
    color: #a2adb8;
    font-size: 17px;
}
`
        },
        {
            type: "paragraph",
            text:
                "先把题目里的要求一条条列清楚，这是写程序之前最重要的准备。输入部分有六项：本月预算、房租、交通、餐饮、娱乐，以及一个可以留空的“其他支出”。输出部分有三项：总支出、剩余预算、预算使用率。中间还需要把六项数据做加法和除法。"
        },
        {
            type: "concepts",
            items: [
                {
                    title: "输入",
                    description: "预算 1 个 + 支出 5 项，共 6 个数字，都需要 int() 或 float() 转换。"
                },
                {
                    title: "处理",
                    description: "总支出 = 五项相加；剩余 = 预算 − 总支出；使用率 = 总支出 ÷ 预算。"
                },
                {
                    title: "输出",
                    description: "用 f-string 输出一份带小数位和百分号的报告。"
                }
            ]
        },
        {
            type: "note",
            title: "为什么先写清单再写代码",
            content:
                "清单列清楚以后，代码的结构基本就定了：几行输入、几行计算、几行输出。如果跳过这一步直接敲代码，很容易写着写着发现漏了一项支出，又要回头改一大片。"
        },
        {
            type: "heading",
            text: "先不要写代码，先分析问题"
        },
        {
            type: "paragraph",
            text:
                "面对一个新的程序问题，第一反应不应该是马上写代码。先把问题拆开，看看程序需要哪些数据，以及最后需要计算什么。"
        },
        {
            type: "concepts",
            items: [
                {
                    title: "需要哪些数据？",
                    text:
                        "本月预算、房租、交通、餐饮、娱乐和其他支出。"
                },
                {
                    title: "这些数据是什么类型？",
                    text:
                        "这些金额可能包含小数，因此可以使用 float 保存。"
                },
                {
                    title: "需要计算什么？",
                    text:
                        "总支出、剩余预算以及预算使用率。"
                },
                {
                    title: "最后需要输出什么？",
                    text:
                        "把预算、支出、剩余金额和使用率整理成一份清晰的报告。"
                }
            ]
        },
        {
            type: "paragraph",
            text:
                "这个过程可以固定成四个问题，遇到任何新题目都先回答一遍：需要哪些数据、每个数据是什么类型、需要做哪些计算、最后要输出什么。四个问题都答得上来，代码基本上就是把这些答案按顺序翻译一遍。"
        },
        {
            type: "paragraph",
            text:
                "再补一个问题：有没有特殊情况？这道题里“其他支出”可能为 0，预算可能刚好用完。先把这些情况想一遍，写代码时就不容易漏掉。这里暂时不需要处理预算为 0 的情况，因为那会涉及后面才学的条件判断。"
        },
        {
            type: "thinking",
            title: "先试着用文字写出你的程序",
            description:
                "不看代码，先用中文把程序要做的事按顺序写下来，比如“第一行问预算，第二行问房租……最后输出三行报告”。写完之后再逐行翻译成 Python，你会发现比直接敲代码快很多。"
        },
        {
            type: "heading",
            text: "把问题转换成公式"
        },
        {
            type: "paragraph",
            text:
                "确定数据以后，再把现实问题转换成数学关系。这样写代码时就不会一边想问题、一边想语法。"
        },
        {
            type: "code",
            language: "python",
            title: "先写出计算关系",
            content:
                `total = rent + transport + food + entertainment + other

remaining = budget - total

usage = total / budget`
        },
        {
            type: "paragraph",
            text:
                "这三行公式看着简单，其实每一行都在做一个决定。第一行决定“总支出包括哪几项”，少写一项结果就偏小；第二行决定“剩余”的定义是预算减支出，而不是反过来；第三行决定使用率用除法，分母是预算——如果写成分母是总支出，得到的就是“花掉的是剩余部分的几倍”，完全是另一个意思。"
        },
        {
            type: "paragraph",
            text:
                "所以写公式时，除了符号对不对，还要问一句：这个除法，谁该当分母？这类“定义层面”的错误不会报错，结果也像模像样，但含义是错的。养成写完公式用一句话念出来的习惯——“使用率等于总支出除以预算”，念着别扭就说明写反了。"
        },
        {
            type: "code",
            language: "python",
            title: "用一组具体数字验证公式",
            content:
                `budget = 6000.0
rent = 1800.0
transport = 300.0
food = 1200.0
entertainment = 500.0
other = 400.0

total = rent + transport + food + entertainment + other   # 4200.0
remaining = budget - total                                 # 1800.0
usage = total / budget                                     # 0.7

print(total, remaining, f"{usage:.0%}")`
        },
        {
            type: "note",
            title: "先手算一遍，再写代码",
            content:
                "上面那组数字，你可以先用纸笔算：4200、1800、70%。算完再跑代码对比。如果代码结果和手算不一致，问题一定在翻译环节；如果一致，说明公式这一环是可靠的，后面出错就只可能出在别处。这种“分环节验证”比盲目调试快得多。"
        },
        {
            type: "heading",
            text: "开始挑战"
        },
        {
            type: "paragraph",
            text:
                "下面给你一个程序框架。不要急着寻找答案。先根据前面学过的知识，把 total、remaining 和 usage 计算出来，然后运行程序检查结果。"
        },
        {
            type: "practice",
            title: "最终挑战：个人消费预算计算器",
            description:
                "尽量不要直接看答案。你需要自己完成三个计算：总支出、剩余预算和预算使用率。完成后，再尝试优化最终输出。",
            starterCode:
                `print("========== 个人消费预算 ==========")

budget = 5000.0
rent = 1800.0
transport = 300.0
food = 1200.0
entertainment = 400.0
other = 200.0

# 计算总支出


# 计算剩余预算


# 计算预算使用率


print()
print("========== 消费报告 ==========")
print(f"预算：{budget:.2f} 元")
print(f"总支出：{total:.2f} 元")
print(f"剩余：{remaining:.2f} 元")
print(f"预算使用率：{usage:.1%}")
print("==============================")`,
            answer:
                `print("========== 个人消费预算 ==========")
budget = 5000.0
rent = 1800.0
transport = 300.0
food = 1200.0
entertainment = 400.0
other = 200.0
total = rent + transport + food + entertainment + other
remaining = budget - total
usage = total / budget
print()
print("========== 消费报告 ==========")
print(f"预算：{budget:.2f} 元")
print(f"总支出：{total:.2f} 元")
print(f"剩余：{remaining:.2f} 元")
print(f"预算使用率：{usage:.1%}")
print("==============================")`
        },
        {
            type: "attention",
            title: "本章的练习统一使用固定数据",
            content:
                "为了让每个练习都能直接运行、反复检查，本章所有实战和挑战都使用写在代码里的固定数据。真实项目中，数据可能来自文件、接口、数据库或用户输入；等你熟悉基本结构后，再学习如何接入这些数据来源。"
        },
        {
            type: "heading",
            text: "不要只满足于“能运行”"
        },
        {
            type: "paragraph",
            text:
                "程序能够运行只是第一步。真正值得练习的是：你能不能看懂自己的代码？能不能发现变量之间的关系？能不能让输出更加清晰？"
        },
        {
            type: "paragraph",
            text:
                "“能跑”和“写得好”之间有一段很长的距离。一段能跑的程序可能变量名叫 a、b、c，可能所有逻辑挤在一行，可能输出一堆没有单位的小数。这类代码当时能运行，过两天自己都看不懂。而写得好不好，几乎只取决于一件事：你有没有站在“读它的人”的角度想过。"
        },
        {
            type: "code",
            language: "python",
            title: "同一段逻辑，两种写法",
            content:
                `# 能跑，但难读
b = 6000.0
t = 1800.0 + 300.0 + 1200.0 + 500.0 + 400.0
print(b - t, t / b)

# 能跑，也读得懂
monthly_budget = 6000.0
total_spending = 1800.0 + 300.0 + 1200.0 + 500.0 + 400.0

remaining = monthly_budget - total_spending
usage_rate = total_spending / monthly_budget

print(f"剩余：{remaining:.2f} 元")
print(f"使用率：{usage_rate:.0%}")`
        },
        {
            type: "paragraph",
            text:
                "两段代码算的是同一个结果，但第二段你可以直接念出来：月预算减去总支出得到剩余，总支出除以月预算得到使用率。名字本身就是注释，输出还带了单位和百分比。这不需要额外学什么语法，只需要的是一点点自觉。"
        },
        {
            type: "checklist",
            title: "交付之前，用这份清单自查一遍",
            items: [
                "变量名能说明含义吗（total_spending 而不是 t）",
                "数字有没有单位或格式（.2f 元、.0% 使用率）",
                "同一件事有没有在两个地方写死（改一处漏一处）",
                "换一组数据跑一遍，结果还对吗",
                "删掉注释，别人（或三天后的自己）还看得懂吗"
            ]
        },
        {
            type: "practice",
            title: "挑战升级：增加储蓄目标",
            description:
                "增加一个“本月储蓄目标”，先从预算中扣除储蓄目标，再计算真正可以用于消费的金额。",
            starterCode:
                `budget = 6000.0
saving_goal = 1500.0

rent = 1800.0
food = 1200.0
transport = 300.0
other = 400.0

# 计算总支出


# 计算扣除储蓄目标后可消费的金额


# 计算最终剩余金额


print()
print("========== 月度预算报告 ==========")
print(f"预算：{budget:.2f} 元")
print(f"储蓄目标：{saving_goal:.2f} 元")
print(f"可消费金额：{available:.2f} 元")
print(f"实际支出：{total_expense:.2f} 元")
print(f"最终剩余：{remaining:.2f} 元")
print("==================================")`,
            answer:
                `budget = 6000.0
saving_goal = 1500.0
rent = 1800.0
food = 1200.0
transport = 300.0
other = 400.0
total_expense = rent + food + transport + other
available = budget - saving_goal
remaining = available - total_expense
print()
print("========== 月度预算报告 ==========")
print(f"预算：{budget:.2f} 元")
print(f"储蓄目标：{saving_goal:.2f} 元")
print(f"可消费金额：{available:.2f} 元")
print(f"实际支出：{total_expense:.2f} 元")
print(f"最终剩余：{remaining:.2f} 元")
print("==================================")`
        },
        {
            type: "practice",
            title: "挑战升级：制作更漂亮的报告",
            description:
                "在不改变计算逻辑的情况下，重新设计输出格式。可以增加标题、分隔线、百分比，或者增加你认为有用的信息。",
            starterCode:
                `budget = 6000.0
rent = 1800.0
food = 1200.0
transport = 300.0
entertainment = 400.0
other = 200.0

total = (
    rent +
    food +
    transport +
    entertainment +
    other
)

remaining = budget - total
usage = total / budget

# 尝试自己设计一份完整的消费报告


`,
            answer:
                `budget = 6000.0
rent = 1800.0
food = 1200.0
transport = 300.0
entertainment = 400.0
other = 200.0
total = (
    rent +
    food +
    transport +
    entertainment +
    other
)
remaining = budget - total
usage = total / budget
print("==================================")
print("          月度消费报告")
print("==================================")
print(f"本月预算：{budget:.2f} 元")
print(f"房租：{rent:.2f} 元")
print(f"餐饮：{food:.2f} 元")
print(f"交通：{transport:.2f} 元")
print(f"娱乐：{entertainment:.2f} 元")
print(f"其他：{other:.2f} 元")
print("----------------------------------")
print(f"总支出：{total:.2f} 元")
print(f"剩余：{remaining:.2f} 元")
print(f"预算使用率：{usage:.1%}")
print("==================================")`
        },
        {
            type: "heading",
            text: "回头看看：你已经学会了什么？"
        },
        {
            type: "paragraph",
            text:
                "第一章一路学下来，你实际上已经完成了一条非常完整的学习路线。最开始，你只是让 Python 输出一句话；现在，你已经能够面对一个实际问题，分析数据、建立变量、进行计算，并输出最终结果。"
        },
        {
            type: "concepts",
            items: [
                {
                    title: "输出",
                    text:
                        "使用 print() 把程序结果展示出来。"
                },
                {
                    title: "变量",
                    text:
                        "使用变量保存程序运行过程中需要的数据。"
                },
                {
                    title: "数据类型",
                    text:
                        "理解 int、float、str、bool 和 None。"
                },
                {
                    title: "字符串",
                    text:
                        "能够创建字符串、使用方法、索引和切片处理文本。"
                },
                {
                    title: "运算",
                    text:
                        "能够使用基本算术运算符和表达式完成计算。"
                },
                {
                    title: "数据来源",
                    text:
                        "理解程序的数据可以来自变量、固定数据、文件、接口或用户输入。"
                },
                {
                    title: "类型转换",
                    text:
                        "能够使用 int()、float() 和 str() 在不同数据类型之间转换。"
                },
                {
                    title: "格式化",
                    text:
                        "能够使用 f-string 把变量和计算结果组织成清晰的文本。"
                }
            ]
        },
        {
            type: "checklist",
            title: "自测：这些你都会了吗",
            items: [
                "我知道 Python 程序是什么",
                "我知道 print() 如何输出",
                "我理解变量和赋值",
                "我知道 int、float、str、bool 和 None",
                "我会创建和处理字符串",
                "我会使用字符串索引和切片",
                "我会进行基本数学运算",
                "我知道表达式可以产生结果",
                "我知道程序的数据可以来自哪里",
                "我知道文本和数字需要区分",
                "我会使用 int() 和 float() 转换数据",
                "我会使用 f-string",
                "我能够分析一个简单的现实问题",
                "我能够把问题拆成数据、计算和输出",
                "我可以独立完成一个简单 Python 程序"
            ]
        },
        {
            type: "callout",
            title: "🎉 这一章，你真的已经走了很远",
            content:
                "如果这是你第一次系统学习 Python，那么请认真给自己一个肯定。你已经从“看不懂代码”走到了可以自己定义变量、处理数据、进行计算并完成一个小程序。现在的你可能还不能写大型项目，但这完全没有关系——最重要的第一步已经完成了。"
        },
        {
            type: "animation",
            title: "从写一句代码，到完成一个程序",
            duration: 3000,
            html:
                `
<div class="chapter-progress">

    <div class="progress-stage">
        <span class="progress-icon">01</span>
        <strong>变量</strong>
        <small>保存数据</small>
    </div>

    <div class="progress-line"></div>

    <div class="progress-stage">
        <span class="progress-icon">02</span>
        <strong>运算</strong>
        <small>处理数据</small>
    </div>

    <div class="progress-line"></div>

    <div class="progress-stage">
        <span class="progress-icon">03</span>
        <strong>格式化</strong>
        <small>展示结果</small>
    </div>

    <div class="progress-line"></div>

    <div class="progress-stage final">
        <span class="progress-icon">✓</span>
        <strong>完整程序</strong>
        <small>你已经做到</small>
    </div>

</div>
`,
            css:
                `
.chapter-progress {
    box-sizing: border-box;
    width: 100%;
    padding: 30px 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    background: #ffffff;
    overflow-x: auto;
}

.progress-stage {
    box-sizing: border-box;
    flex: 0 0 105px;
    min-height: 85px;
    padding: 12px 8px;
    border: 1px solid #dce4ec;
    border-radius: 8px;
    background: #f8fafc;
    text-align: center;
    opacity: .25;
    transform: translateY(6px);
}

.progress-icon {
    display: block;
    margin-bottom: 6px;
    color: #3776ab;
    font-size: 11px;
    font-weight: 600;
}

.progress-stage strong {
    display: block;
    color: #344454;
    font-size: 12px;
}

.progress-stage small {
    display: block;
    margin-top: 5px;
    color: #8a96a3;
    font-size: 9px;
}

.progress-stage.final {
    background: #f4f8fb;
}

.progress-line {
    flex: 0 0 25px;
    height: 1px;
    background: #dce4ec;
    opacity: .2;
}
`,
            js:
                `
const stages =
    animationRoot.querySelectorAll(
        ".progress-stage"
    );

const lines =
    animationRoot.querySelectorAll(
        ".progress-line"
    );

stages.forEach(stage => {
    stage.style.transition =
        "opacity .45s ease, transform .45s ease";
});

lines.forEach(line => {
    line.style.transition =
        "opacity .25s ease";
});

stages.forEach((stage, index) => {

    setTimeout(() => {

        stage.style.opacity = "1";
        stage.style.transform =
            "translateY(0)";

        if (lines[index]) {
            setTimeout(() => {
                lines[index].style.opacity =
                    "1";
            }, 250);
        }

    }, 300 + index * 550);

});
`
        },
        {
            type: "heading",
            text: "下一章：让 Python 学会“做决定”"
        },
        {
            type: "paragraph",
            text:
                "到目前为止，我们写过的程序基本都是从上到下执行：先创建变量，再计算，再输出。可是现实中的程序并不总是这么简单。"
        },
        {
            type: "paragraph",
            text:
                "例如：如果余额不足，就提醒用户；如果成绩达到 90 分，就显示优秀；如果一个列表里有很多数据，就需要一个一个处理；如果某个条件已经满足，就可以提前停止。"
        },
        {
            type: "callout",
            title: "🚀 下一章：程序控制流",
            content:
                "下一章，我们正式进入 Python 的程序控制流。你将学习比较运算、布尔逻辑、if / elif / else 条件判断，以及 for、while、break、continue 等循环控制语句。到那时，Python 程序将不再只是“从上到下计算几个变量”，而是可以根据不同情况做决定、重复执行任务，并控制程序什么时候继续、什么时候停止。"
        },
        {
            type: "paragraph",
            text:
                "准备好了吗？下一章开始，Python 会真正“动起来”。"
        }
    ]
};
export default py_01_16;
