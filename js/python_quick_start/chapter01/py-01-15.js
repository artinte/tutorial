/* =========================================================
   PYTHON QUICK START · 第 01 章
   py-01-15 · 实战：BMI 计算器
   ---------------------------------------------------------
   本章第 15 个小节。
   内容只用数据描述，具体渲染见：
       js/shared/content_blocks.js
       js/shared/content_renderer.js
========================================================= */
export const py_01_15 = {
    id: "py-01-15",
    title: "实战：BMI 计算器",
    description:
        "综合使用变量、类型转换、数学表达式和 f-string，完成一个完整的 BMI 计算程序。",
    objectives: [
        "把数学公式翻译成 Python 表达式",
        "用 f-string 输出保留两位小数的结果",
        "说明程序的输入、处理、输出分别是什么",
    ],
    outcomes: [
        "把多个基础知识点组合起来，编写并检查一个完整的小程序。"
    ],
    content: [
        {
            type: "paragraph",
            text:
                "前面我们已经做过个人信息卡和购物计算器。这一次继续做一个更接近真实计算程序的项目：BMI 计算器。它需要读取身高和体重，按照数学公式进行计算，再把结果整理成一份清晰的报告。"
        },
        {
            type: "callout",
            title: "这一课重点不是 BMI，而是“把公式写成程序”",
            content:
                "很多实际程序的核心工作都是把现实中的计算规则转换成代码。BMI 只是一个简单例子。以后遇到价格计算、时间换算、面积计算、统计分析等问题，也可以使用同样的思路。"
        },
        {
            type: "heading",
            text: "先看懂 BMI 公式"
        },
        {
            type: "paragraph",
            text:
                "BMI 的计算公式很简单：体重除以身高的平方。这里体重使用公斤，身高使用米。"
        },
        {
            type: "image",
            html:
                `
<div class="bmi-formula-figure">

    <div class="bmi-formula-title">
        BMI 计算公式
    </div>

    <div class="bmi-formula">
        <span class="bmi-result">BMI</span>
        <span class="bmi-equal">=</span>

        <span class="bmi-fraction">
            <span class="bmi-top">体重（kg）</span>
            <span class="bmi-line"></span>
            <span class="bmi-bottom">身高（m）²</span>
        </span>
    </div>

</div>
`,
            css:
                `
.bmi-formula-figure {
    box-sizing: border-box;
    width: 100%;
    padding: 30px 20px;
    background: #ffffff;
    text-align: center;
}

.bmi-formula-title {
    margin-bottom: 18px;
    color: #7b8794;
    font-size: 11px;
}

.bmi-formula {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    color: #263544;
    font-family:
        "SFMono-Regular",
        Consolas,
        monospace;
}

.bmi-result {
    color: #3776ab;
    font-size: 20px;
    font-weight: 600;
}

.bmi-equal {
    color: #8a96a3;
    font-size: 18px;
}

.bmi-fraction {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    min-width: 150px;
}

.bmi-top,
.bmi-bottom {
    padding: 4px 10px;
    font-size: 13px;
}

.bmi-line {
    width: 100%;
    height: 1px;
    background: #aeb8c2;
}
`,
            caption:
                "BMI = 体重（kg）÷ 身高（m）的平方。"
        },
        {
            type: "paragraph",
            text:
                "公式里的三个部分都有明确含义：体重是分子，身高是分母，而身高要先平方。所谓平方，就是一个数乘以它自己，1.68 的平方是 1.68 × 1.68 ≈ 2.82。所以一个人的 BMI 并不是“体重除以身高”，而是“体重除以身高的平方”。"
        },
        {
            type: "paragraph",
            text:
                "举一个具体例子：体重 68 公斤、身高 1.68 米。先算 1.68 × 1.68 ≈ 2.82，再算 68 ÷ 2.82 ≈ 24.09，这个人的 BMI 大约是 24.1。"
        },
        {
            type: "code",
            language: "python",
            title: "用 Python 算一次",
            content:
                `weight = 68
height = 1.68

bmi = weight / height ** 2

print(bmi)`
        },
        {
            type: "attention",
            title: "单位必须统一",
            content:
                "公式要求体重用公斤、身高用米。如果身高填成 168（厘米），算出来会小一万倍左右，结果完全没有意义。这类错误不会报错，程序照常运行，只是结果是错的，所以输入数据时一定要先想清楚单位。"
        },
        {
            type: "heading",
            text: "把数学公式写成 Python"
        },
        {
            type: "paragraph",
            text:
                "Python 使用 ** 表示幂运算。因此，数学公式中的“身高的平方”可以写成 height ** 2。然后使用 / 完成除法。"
        },
        {
            type: "code",
            language: "python",
            title: "把公式写成代码",
            content:
                `height = 1.75
weight = 65

bmi = weight / (height ** 2)

print(bmi)`
        },
        {
            type: "paragraph",
            text:
                "这里有两个地方最容易写错。第一个是把平方写成乘以 2：height * 2 是“身高乘二”，height ** 2 才是“身高的平方”。写错不会报错，但结果会离谱得多——同样 65 公斤、1.75 米，用 * 2 算出来是 18.57，用 ** 2 才是正确的 21.22。"
        },
        {
            type: "code",
            language: "python",
            title: "两种写法的区别",
            content:
                `height = 1.75
weight = 65

print(weight / (height ** 2))   # 21.224489795918366  对
print(weight / (height * 2))    # 18.571428571428573  错`
        },
        {
            type: "paragraph",
            text:
                "第二个是括号。因为 ** 的优先级比 / 高，所以 weight / height ** 2 和 weight / (height ** 2) 算出来是一样的。既然一样，为什么这里还要写括号？因为括号能让读代码的人一眼看出“除的是身高的平方”，而不是“先除身高、再平方”——虽然后者在 Python 里不会真的这样解析，但人脑会犹豫一下。加括号是给读代码的人看的。"
        },
        {
            type: "note",
            title: "公式转代码的三步",
            content:
                "第一步，把每个数学符号翻译成 Python 运算符（÷ 变 /，平方变 **）；第二步，给容易误读的部分加括号；第三步，用一组已知答案的数字跑一遍，确认结果对得上。第三步最容易被跳过，但它能抓住绝大多数翻译错误。"
        },
        {
            type: "animation",
            title: "数学公式变成程序表达式",
            duration: 2400,
            html:
                `
<div class="bmi-flow">

    <div class="bmi-flow-box">
        <span>体重</span>
        <strong>65</strong>
    </div>

    <div class="bmi-flow-symbol">÷</div>

    <div class="bmi-flow-box">
        <span>身高²</span>
        <strong>1.75²</strong>
    </div>

    <div class="bmi-flow-symbol">=</div>

    <div class="bmi-flow-result">
        <span>BMI</span>
        <strong>21.22</strong>
    </div>

</div>
`,
            css:
                `
.bmi-flow {
    box-sizing: border-box;
    width: 100%;
    min-height: 150px;
    padding: 28px 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    background: #ffffff;
}

.bmi-flow-box,
.bmi-flow-result {
    min-width: 90px;
    padding: 13px 10px;
    border: 1px solid #dce4ec;
    border-radius: 8px;
    background: #f8fafc;
    text-align: center;
}

.bmi-flow-box span,
.bmi-flow-result span {
    display: block;
    margin-bottom: 5px;
    color: #7b8794;
    font-size: 10px;
}

.bmi-flow-box strong,
.bmi-flow-result strong {
    color: #344454;
    font-family:
        "SFMono-Regular",
        Consolas,
        monospace;
    font-size: 14px;
}

.bmi-flow-result {
    opacity: 0;
    transform: translateY(8px);
}

.bmi-flow-symbol {
    color: #a0abb5;
    font-size: 18px;
    opacity: 0;
}
`,
            js:
                `
const symbols =
    animationRoot.querySelectorAll(
        ".bmi-flow-symbol"
    );

const result =
    animationRoot.querySelector(
        ".bmi-flow-result"
    );

symbols.forEach(symbol => {
    symbol.style.transition =
        "opacity .3s ease";
});

result.style.transition =
    "opacity .4s ease, transform .4s ease";

setTimeout(() => {
    symbols[0].style.opacity = "1";
}, 500);

setTimeout(() => {
    symbols[1].style.opacity = "1";
}, 950);

setTimeout(() => {
    result.style.opacity = "1";
    result.style.transform =
        "translateY(0)";
}, 1350);
`
        },
        {
            type: "heading",
            text: "为什么要使用 float()"
        },
        {
            type: "paragraph",
            text:
                "身高和体重通常不是整数。例如身高可能是 1.75 米，体重可能是 65.5 公斤，所以这里需要使用 float() 保存小数。"
        },
        {
            type: "code",
            language: "python",
            title: "把文本转换成浮点数",
            content:
                `height_text = "1.75"
weight_text = "65.5"

height = float(height_text)
weight = float(weight_text)

print(height)
print(weight)
print(type(height))
print(type(weight))`
        },
        {
            type: "attention",
            title: "为什么不能直接计算？",
            content:
                "如果数据是字符串，例如 \"1.75\" 和 \"65.5\"，它们不能直接参与 BMI 的除法运算。需要先用 float() 转成浮点数，再参与计算。"
        },
        {
            type: "heading",
            text: "完整 BMI 计算"
        },
        {
            type: "paragraph",
            text:
                "现在把数据准备、类型转换和数学公式组合起来。这里先使用固定数据完成在线版本，便于直接运行和检查结果。"
        },
        {
            type: "code",
            language: "python",
            title: "BMI 计算器",
            content:
                `height = 1.75
weight = 65.5

bmi = weight / (height ** 2)

print()
print("========== BMI ==========")
print(f"身高：{height:.2f} m")
print(f"体重：{weight:.2f} kg")
print(f"BMI：{bmi:.2f}")
print("=========================")`
        },
        {
            type: "paragraph",
            text:
                "这里可以看到一个完整程序已经出现了：先获取数据，再转换类型，然后计算 BMI，最后使用 f-string 把结果格式化输出。"
        },
        {
            type: "heading",
            text: "把计算过程拆成几个变量"
        },
        {
            type: "paragraph",
            text:
                "虽然可以直接把公式写成一行，但把中间结果保存下来通常更容易阅读和调试。"
        },
        {
            type: "code",
            language: "python",
            title: "拆开计算过程",
            content:
                `height = 1.75
weight = 65

height_squared = height ** 2

bmi = weight / height_squared

print(f"身高平方：{height_squared:.2f}")
print(f"BMI：{bmi:.2f}")`
        },
        {
            type: "callout",
            title: "变量不只是用来保存最终结果",
            content:
                "变量也可以保存计算过程中的中间结果。给中间结果起一个有意义的名字，通常可以让程序更容易理解。"
        },
        {
            type: "heading",
            text: "为什么 BMI 要保留两位小数？"
        },
        {
            type: "paragraph",
            text:
                "BMI 通常不是整数。计算结果可能是 21.224489...。程序内部可以保留更精确的数值，但显示给用户时可以使用 :.2f，只展示两位小数。"
        },
        {
            type: "code",
            language: "python",
            title: "控制小数位数",
            content:
                `bmi = 21.2244897959

print(bmi)
print(f"{bmi:.2f}")`
        },
        {
            type: "image",
            html:
                `
<div class="bmi-format-figure">

    <div class="bmi-format-row">
        <span class="bmi-format-label">程序中的数值</span>
        <code>21.2244897959</code>
    </div>

    <div class="bmi-format-arrow">
        ↓  :.2f
    </div>

    <div class="bmi-format-row display">
        <span class="bmi-format-label">显示给用户</span>
        <code>21.22</code>
    </div>

</div>
`,
            css:
                `
.bmi-format-figure {
    box-sizing: border-box;
    width: 100%;
    padding: 25px 18px;
    background: #ffffff;
}

.bmi-format-row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 16px;
    padding: 10px;
}

.bmi-format-label {
    width: 105px;
    color: #7b8794;
    font-size: 11px;
    text-align: right;
}

.bmi-format-row code {
    padding: 7px 10px;
    border-radius: 5px;
    background: #f3f6f9;
    color: #344454;
    font-family:
        "SFMono-Regular",
        Consolas,
        monospace;
    font-size: 12px;
}

.bmi-format-arrow {
    margin: 4px 0;
    color: #3776ab;
    font-size: 11px;
    text-align: center;
}
`,
            caption:
                "程序可以保存更精确的数值，f-string 决定最终如何显示。"
        },
        {
            type: "paragraph",
            text:
                "为什么不是干脆把数值也算成两位小数？因为一算就会丢信息。BMI 只是用来展示的结果，保留精度无害；但如果这个数字后面还要参与运算（比如算平均值、做排序），过早取整就会让误差累积。所以通用原则是：计算时保留精度，显示时才格式化。"
        },
        {
            type: "code",
            language: "python",
            title: "格式化 vs 真的取整",
            content:
                `bmi = 21.2244897959

# 只改显示，值不变
print(f"{bmi:.2f}")        # 21.22
print(bmi)                 # 21.2244897959

# 真的取整，值变了
rounded = round(bmi, 2)
print(rounded)             # 21.22
print(rounded + 0.001)     # 21.221   ← 精度已经丢了`
        },
        {
            type: "paragraph",
            text:
                "值得留意的是，:.2f 会四舍五入。21.225 显示成 21.22 还是 21.23，取决于浮点数的实际存储值——又回到了上一节讲的精度问题。对展示来说这没问题，但如果这个数字要用来判断“是否超标”，就要格外小心临界值。"
        },
        {
            type: "heading",
            text: "制作一份 BMI 报告"
        },
        {
            type: "paragraph",
            text:
                "前面的程序已经能够完成计算，现在把姓名、年龄、身高、体重和 BMI 放到一起，制作成一份完整报告。"
        },
        {
            type: "code",
            language: "python",
            title: "BMI 报告",
            content:
                `name = "Alice"
age = 25
height = 1.68
weight = 60

bmi = weight / (height ** 2)

print()
print("========== BMI 报告 ==========")
print(f"姓名：{name}")
print(f"年龄：{age}")
print(f"身高：{height:.2f} m")
print(f"体重：{weight:.2f} kg")
print(f"BMI：{bmi:.2f}")
print("==============================")`
        },
        {
            type: "image",
            html:
                `
<div class="bmi-report">

    <div class="bmi-report-title">
        BMI 报告
    </div>

    <div class="bmi-report-row">
        <span>姓名</span>
        <strong>Alice</strong>
    </div>

    <div class="bmi-report-row">
        <span>年龄</span>
        <strong>25</strong>
    </div>

    <div class="bmi-report-row">
        <span>身高</span>
        <strong>1.68 m</strong>
    </div>

    <div class="bmi-report-row">
        <span>体重</span>
        <strong>60.00 kg</strong>
    </div>

    <div class="bmi-report-result">
        <span>BMI</span>
        <strong>21.26</strong>
    </div>

</div>
`,
            css:
                `
.bmi-report {
    box-sizing: border-box;
    width: min(100%, 420px);
    margin: 0 auto;
    padding: 20px 22px;
    background: #ffffff;
}

.bmi-report-title {
    margin-bottom: 12px;
    color: #263544;
    font-size: 16px;
    font-weight: 600;
    text-align: center;
}

.bmi-report-row {
    display: flex;
    justify-content: space-between;
    padding: 8px 0;
    border-top: 1px solid #edf1f5;
    color: #7b8794;
    font-size: 12px;
}

.bmi-report-row strong {
    color: #344454;
    font-weight: 500;
}

.bmi-report-result {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 8px;
    padding: 12px 0 2px;
    border-top: 1px solid #dce4ec;
}

.bmi-report-result span {
    color: #7b8794;
    font-size: 12px;
}

.bmi-report-result strong {
    color: #3776ab;
    font-family:
        "SFMono-Regular",
        Consolas,
        monospace;
    font-size: 18px;
}
`,
            caption:
                "通过变量、数学表达式和 f-string，把计算结果整理成一份完整报告。"
        },
        {
            type: "heading",
            text: "网站环境下的可运行版本"
        },
        {
            type: "paragraph",
            text:
                "下面把整段 BMI 计算拆开，观察每个中间变量如何得到最终结果。真实程序的数据可能来自健康档案、表单或设备，不一定来自键盘输入。"
        },
        {
            type: "code",
            language: "python",
            title: "可直接运行的版本",
            content:
                `name = "Alice"
age = 25
height = 1.68
weight = 60

bmi = weight / (height ** 2)

print()
print("========== BMI 报告 ==========")
print(f"姓名：{name}")
print(f"年龄：{age}")
print(f"身高：{height:.2f} m")
print(f"体重：{weight:.2f} kg")
print(f"BMI：{bmi:.2f}")
print("==============================")`
        },
        {
            type: "heading",
            text: "暂时不要做健康诊断"
        },
        {
            type: "paragraph",
            text:
                "这一课我们只学习如何把公式写成程序，以及如何格式化计算结果。这里暂时不根据 BMI 数值判断健康状况。后面学习 if 条件判断以后，就可以让程序根据不同条件执行不同代码。"
        },
        {
            type: "paragraph",
            text:
                "为什么专门提这一点？因为很多人写完 BMI 计算后会立刻想加一句“如果超过 24 就提示偏胖”。这个想法本身没问题，但它需要一种现在还没学的能力：让程序按条件走不同的路。现在硬写，只能用 print 把所有情况都打印出来，那并不是真正的判断。"
        },
        {
            type: "code",
            language: "python",
            title: "现在能做到哪一步",
            content:
                `bmi = 21.22

# 现在：只能把数值展示出来
print(f"你的 BMI 是 {bmi:.2f}")

# 暂时做不到：根据数值给出不同结论
# if bmi < 18.5:
#     print("偏瘦")
# elif bmi < 24:
#     print("正常")`
        },
        {
            type: "paragraph",
            text:
                "把范围划清楚，其实是一种学习策略。一段程序里同时出现“没学过的语法”和“没想清楚的逻辑”，出错时就很难判断是哪一边的问题。先只处理已经掌握的部分，等新工具学会了再回来补，比一次堆上去更容易调通。"
        },
        {
            type: "note",
            title: "顺序不是死的",
            content:
                "如果你的 BMI 算出来不对，先别怀疑公式——先打印中间结果。把 height ** 2 的结果单独 print 一次，看是不是你预期的 2.82 左右。分步验证比盯着最终结果猜要快得多。"
        },
        {
            type: "concepts",
            items: [
                {
                    title: "准备数据",
                    text:
                        "使用变量保存姓名、年龄、身高和体重等数据。"
                },
                {
                    title: "类型转换",
                    text:
                        "使用 float() 把字符串形式的身高和体重转换成浮点数。"
                },
                {
                    title: "数学表达式",
                    text:
                        "使用 ** 完成平方运算，再使用 / 完成除法。"
                },
                {
                    title: "格式化输出",
                    text:
                        "使用 f-string 和 :.2f 控制 BMI、身高和体重的显示格式。"
                }
            ]
        },
        {
            type: "callout",
            title: "这就是“公式 → 程序”的基本方法",
            content:
                "拿到一个现实问题时，可以先写出数学公式，再把公式中的每个数据对应到 Python 变量，最后使用 Python 的运算符把公式表达出来。"
        },
        {
            type: "heading",
            text: "综合练习"
        },
        {
            type: "paragraph",
            text:
                "下面这道练习把这一节用到的所有东西都串起来了：变量、类型转换、幂运算、格式化输出。建议先自己写一遍再点开答案——哪怕写错了，也比直接看答案收获大，因为错误会告诉你哪一环没想清楚。"
        },
        {
            type: "checklist",
            title: "写之前先确认这四件事",
            items: [
                "身高用米还是厘米？如果是厘米，记得先除以 100",
                "体重是整数还是浮点数？会不会被当成字符串",
                "公式里除的是身高的平方，不是身高乘二",
                "输出用 .2f 保留两位小数，不要直接把一长串小数打出来"
            ]
        },
        {
            type: "practice",
            title: "练习 41：完整 BMI 报告",
            description:
                "创建姓名、年龄、身高和体重变量，计算 BMI，并输出一份完整报告。BMI 保留两位小数。先使用固定数据完成。",
            starterCode:
                `name = "Alice"
age = 25
height = 1.68
weight = 60

# 计算 BMI

print()
print("========== BMI 报告 ==========")

# 输出姓名、年龄、身高、体重和 BMI

print("==============================")`,
            answer:
                `name = "Alice"
age = 25
height = 1.68
weight = 60
bmi = weight / (height ** 2)
print()
print("========== BMI 报告 ==========")
print(f"姓名：{name}")
print(f"年龄：{age}")
print(f"身高：{height:.2f} m")
print(f"体重：{weight:.2f} kg")
print(f"BMI：{bmi:.2f}")
print("==============================")`
        },
        {
            type: "practice",
            title: "练习 42：BMI 数据转换",
            description:
                "假设身高和体重来自文本数据。将它们转换成 float，然后完成 BMI 计算。",
            starterCode:
                `name = "Bob"
height_text = "1.75"
weight_text = "72.5"

# 将文本转换成数字


# 计算 BMI


print(f"姓名：{name}")
print(f"身高：{height:.2f} m")
print(f"体重：{weight:.2f} kg")
print(f"BMI：{bmi:.2f}")`,
            answer:
                `name = "Bob"
height_text = "1.75"
weight_text = "72.5"
height = float(height_text)
weight = float(weight_text)
bmi = weight / (height ** 2)
print(f"姓名：{name}")
print(f"身高：{height:.2f} m")
print(f"体重：{weight:.2f} kg")
print(f"BMI：{bmi:.2f}")`
        },
        {
            type: "practice",
            title: "练习 43：BMI 计算器升级",
            description:
                "在前面的程序基础上增加一个“身高平方”变量，让计算过程更加清晰，并输出完整报告。",
            starterCode:
                `name = "Charlie"
age = 30
height = 1.72
weight = 68

# 计算身高的平方


# 计算 BMI


print("========== BMI 报告 ==========")
print(f"姓名：{name}")
print(f"年龄：{age}")
print(f"身高：{height:.2f} m")
print(f"体重：{weight:.2f} kg")
print(f"BMI：{bmi:.2f}")
print("==============================")`,
            answer:
                `name = "Charlie"
age = 30
height = 1.72
weight = 68
height_squared = height ** 2
bmi = weight / height_squared
print("========== BMI 报告 ==========")
print(f"姓名：{name}")
print(f"年龄：{age}")
print(f"身高：{height:.2f} m")
print(f"体重：{weight:.2f} kg")
print(f"BMI：{bmi:.2f}")
print("==============================")`
        },
        {
            type: "checklist",
            title: "本节应该掌握",
            items: [
                "能够把数学公式转换成 Python 表达式",
                "理解 ** 表示幂运算",
                "能够使用 float() 转换小数数据",
                "能够使用变量保存中间计算结果",
                "能够使用 f-string 控制小数位数",
                "能够把多个知识点组合成完整程序",
                "理解程序中的数据和最终显示格式可以分开",
                "知道下一步可以使用 if 让程序根据条件做出不同反应"
            ]
        }
    ]
};
export default py_01_15;
