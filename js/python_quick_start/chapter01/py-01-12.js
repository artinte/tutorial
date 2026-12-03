/* =========================================================
   PYTHON QUICK START · 第 01 章
   py-01-12 · f-string：让输出更漂亮
   ---------------------------------------------------------
   本章第 12 个小节。
   内容只用数据描述，具体渲染见：
       js/shared/content_blocks.js
       js/shared/content_renderer.js
========================================================= */
export const py_01_12 = {
    id: "py-01-12",
    title: "f-string：让输出更漂亮",
    description:
        "理解为什么需要字符串格式化，掌握 f-string 的基本写法，以及数字、百分比、对齐、宽度、正负号、千位分隔符等常见格式化方法，并学会生成真实的数据报告。",
    objectives: [
        "用 f-string 把变量嵌入字符串",
        "用 .2f、百分比、对齐和千位分隔符格式化数字",
        "生成一段可直接使用的报告文本",
    ],
    outcomes: [
        "使用 int()、float() 和 str() 将输入转换为计算所需的数据类型。"
    ],
    content: [
        {
            type: "paragraph",
            text:
                "前面我们已经学习了字符串、变量、表达式和类型转换。到这里，程序已经可以完成计算，也可以把结果输出到屏幕上。但是很快你会发现一个新的问题：程序算出来的数据，怎样才能以清晰、整齐、适合人阅读的方式显示出来？"
        },
        {
            type: "paragraph",
            text:
                "例如，一个程序计算出了商品名称、价格、数量、销售额和完成率。如果只是简单地使用 print() 输出数据，程序当然可以工作，但最终显示出来的内容可能不够整齐，也很难控制数字应该保留几位小数、百分比应该显示成什么样子，以及多个数据应该怎样对齐。"
        },
        {
            type: "callout",
            title: "为什么需要字符串格式化？",
            content:
                "程序不仅需要“算对数据”，还需要“把数据说清楚”。字符串格式化就是解决这个问题的：把程序中的变量和计算结果按照指定的规则组织成适合人阅读的文本。"
        },
        {
            type: "paragraph",
            text:
                "字符串格式化并不是 Python 特有的需求。几乎所有编程语言都需要解决类似的问题。例如价格需要显示两位小数，完成率需要显示百分号，大数字需要加入千位分隔符，表格中的数据需要对齐。"
        },
        {
            type: "heading",
            text: "f-string 是什么？"
        },
        {
            type: "paragraph",
            text:
                "f-string 是 Python 中非常常用的一种字符串格式化方式。它的基本写法是在字符串前面加一个 f，然后在字符串中的花括号 {} 里放入变量或者表达式。"
        },
        {
            type: "code",
            language: "python",
            title: "最基本的 f-string",
            content:
                `name = "Alice"
age = 20

message = f"我叫{name}，今年{age}岁。"

print(message)`
        },
        {
            type: "paragraph",
            text:
                "这里的 {name} 和 {age} 会被 Python 替换成对应变量的值。因此最终输出的是一段普通文本。"
        },
        {
            type: "paragraph",
            text:
                "花括号里不只能放变量名，还可以放任意表达式。Python 会先把表达式算成一个值，再把它塞进字符串里。所以你可以直接写计算，甚至调用函数——这让 f-string 从“拼接文字”变成了“生成报告”的工具。"
        },
        {
            type: "code",
            language: "python",
            title: "花括号里可以放什么",
            content:
                `name = "Alice"
price = 19.99
quantity = 3

print(f"总价：{price * quantity}")
print(f"大写：{name.upper()}")
print(f"两倍：{quantity * 2}")

print(f"1 + 1 = {1 + 1}")`
        },
        {
            type: "paragraph",
            text:
                "这个能力看起来简单，实际非常有用。因为“计算”和“怎么展示”往往是两件事：数据该算的算，展示时希望带上单位和说明文字。f-string 让这两件事可以在同一行里完成，不用先算好一堆中间变量再拼。"
        },
        {
            type: "note",
            title: "f 一定要写在引号前面",
            content:
                "写成 f\"...\" 或者 f'...' 都可以，但 f 必须在引号外面。写成 \"f...\" 就只是一个普通字符串，花括号不会被替换，会原样打印出来——这是初学者最常犯的错之一。"
        },
        {
            type: "heading",
            text: "f-string 和字符串拼接有什么区别？"
        },
        {
            type: "paragraph",
            text:
                "在学习 f-string 之前，我们已经可以使用 + 把多个字符串连接起来。这种方法叫字符串拼接。它没有错，但当变量越来越多时，代码会变得比较繁琐。"
        },
        {
            type: "code",
            language: "python",
            title: "字符串拼接",
            content:
                `name = "Alice"
age = 20

message = (
    "我叫" +
    name +
    "，今年" +
    str(age) +
    "岁。"
)

print(message)`
        },
        {
            type: "paragraph",
            text:
                "这里还有一个问题：age 是整数，而字符串只能和字符串进行 + 拼接，所以我们需要先使用 str(age) 把整数转换成字符串。"
        },
        {
            type: "code",
            language: "python",
            title: "使用 f-string",
            content:
                `name = "Alice"
age = 20

message = f"我叫{name}，今年{age}岁。"

print(message)`
        },
        {
            type: "paragraph",
            text:
                "f-string 不需要我们手动把 age 转换成字符串。更重要的是，它让代码的结构更接近最终显示的结果：文字写文字，变量直接放在对应的位置。"
        },
        {
            type: "callout",
            title: "什么时候使用 f-string？",
            content:
                "只要你需要把变量或计算结果放进一段文本中，f-string 通常都是非常自然的选择。尤其是在生成提示信息、日志、报告、表格和数据摘要时非常常见。"
        },
        {
            type: "heading",
            text: "{} 里面可以放什么？"
        },
        {
            type: "paragraph",
            text:
                "f-string 最基本的功能是把变量放进 {}。但是花括号中的内容并不只限于变量，还可以放表达式。Python 会先计算表达式，再把结果放进字符串。"
        },
        {
            type: "code",
            language: "python",
            title: "花括号中放变量",
            content:
                `name = "Python"
version = 3.14

print(f"语言：{name}")
print(f"版本：{version}")`
        },
        {
            type: "code",
            language: "python",
            title: "花括号中放表达式",
            content:
                `price = 19.9
quantity = 3

print(f"总价：{price * quantity} 元")`
        },
        {
            type: "code",
            language: "python",
            title: "更多表达式",
            content:
                `a = 10
b = 3

print(f"加法：{a + b}")
print(f"乘法：{a * b}")
print(f"平方：{a ** 2}")
print(f"是否相等：{a == b}")`
        },
        {
            type: "paragraph",
            text:
                "虽然 {} 中可以写表达式，但并不意味着所有复杂计算都应该直接写进去。如果表达式很长，最好先计算出结果，再放入 f-string。这样代码更容易阅读和维护。"
        },
        {
            type: "code",
            language: "python",
            title: "复杂计算先保存结果",
            content:
                `price = 19.9
quantity = 3

total = price * quantity

print(f"商品价格：{price}")
print(f"购买数量：{quantity}")
print(f"总价：{total}")`
        },
        {
            type: "heading",
            text: "数字格式化"
        },
        {
            type: "paragraph",
            text:
                "前面的例子已经可以把数字放进字符串，但是直接显示数字时，Python 会使用默认的显示方式。实际程序中，我们经常希望自己决定数字应该怎样显示。"
        },
        {
            type: "paragraph",
            text:
                "例如价格通常需要保留两位小数，百分比需要显示百分号，大数字需要使用千位分隔符。这些都属于数字格式化。"
        },
        {
            type: "code",
            language: "python",
            title: "基本数字格式化",
            content:
                `price = 19.9999

print(f"默认：{price}")
print(f"保留两位小数：{price:.2f}")`
        },
        {
            type: "paragraph",
            text:
                "这里的 : 表示“接下来指定格式”。.2f 是一种格式说明符，其中 .2 表示保留两位小数，f 表示按照浮点数格式显示。"
        },
        {
            type: "image",
            html:
                `
                <div class="format-figure">

                    <div class="format-code">
                        {price:.2f}
                    </div>

                    <div class="format-parts">

                        <div class="format-item">
                            <strong>price</strong>
                            <span>数据</span>
                        </div>

                        <div class="format-item">
                            <strong>:</strong>
                            <span>开始格式化</span>
                        </div>

                        <div class="format-item">
                            <strong>.2</strong>
                            <span>两位小数</span>
                        </div>

                        <div class="format-item">
                            <strong>f</strong>
                            <span>浮点数</span>
                        </div>

                    </div>

                </div>
                `,
            css:
                `
                .format-figure {
                    box-sizing: border-box;
                    width: 100%;
                    padding: 30px 20px;
                    background: #ffffff;
                    text-align: center;
                }

                .format-code {
                    color: #263544;
                    font-family:
                        "SFMono-Regular",
                        Consolas,
                        monospace;
                    font-size: 20px;
                    font-weight: 600;
                }

                .format-parts {
                    display: flex;
                    justify-content: center;
                    flex-wrap: wrap;
                    gap: 10px;
                    margin-top: 22px;
                }

                .format-item {
                    min-width: 72px;
                    padding: 9px 12px;
                    border:
                        1px solid #dce4ec;
                    border-radius: 6px;
                }

                .format-item strong {
                    display: block;
                    color: #3776ab;
                    font-family:
                        "SFMono-Regular",
                        Consolas,
                        monospace;
                    font-size: 13px;
                }

                .format-item span {
                    display: block;
                    margin-top: 5px;
                    color: #7b8794;
                    font-size: 10px;
                }
                `,
            caption:
                "格式说明符位于冒号 : 后面，用来控制数据最终显示的形式。"
        },
        {
            type: "paragraph",
            text:
                "格式说明符的完整写法是 [[填充]对齐][符号][宽度][,][.精度][类型]，听起来复杂，实际常用的只有七八种。下面这张表可以当速查用，不需要背下来。"
        },
        {
            type: "code",
            language: "python",
            title: "常用格式速查",
            content:
                `n = 1234567.891
big = 1234567

print(f"{n:.2f}")       # 1234567.89   两位小数
print(f"{big:,}")       # 1,234,567    千位分隔
print(f"{n:,.2f}")      # 1,234,567.89 两个一起用
print(f"{0.856:.1%}")   # 85.6%        百分比
print(f"{3.14159:.3f}") # 3.142        三位小数

print(f"{42:5d}|")      #    42|       右对齐（默认）
print(f"{42:<5d}|")     # 42   |       左对齐
print(f"{42:^5d}|")     #  42  |       居中
print(f"{42:05d}")      # 00042        补零

print(f"{255:x}")       # ff           十六进制
print(f"{-42:+d}")      # -42          总是显示符号`
        },
        {
            type: "paragraph",
            text:
                "要注意这些格式都是“显示格式”，不改变数值本身。f\"{n:.2f}\" 只影响这一次输出的样子，n 还是原来那个精度更高的浮点数。所以格式化可以放心用，不会悄悄把你的数据改坏。"
        },
        {
            type: "attention",
            title: "千位分隔符最容易忘",
            content:
                "金额、人数、浏览量这类大数字，加上逗号后可读性差很多：1234567 和 1,234,567 一眼就能看出量级。写报表、写日志时这是基本礼貌，但在纯计算场景不要加——逗号进了字符串，就没法再当数字用了。"
        },
        {
            type: "heading",
            text: "小数位数"
        },
        {
            type: "paragraph",
            text:
                "控制小数位数是最常见的格式化需求之一。金额、平均成绩、测量数据等通常不需要显示很多位小数。"
        },
        {
            type: "code",
            language: "python",
            title: "控制小数位数",
            content:
                `number = 3.1415926

print(f"{number:.0f}")
print(f"{number:.1f}")
print(f"{number:.2f}")
print(f"{number:.3f}")`
        },
        {
            type: "paragraph",
            text:
                ".0f、.1f、.2f、.3f 分别表示保留 0、1、2、3 位小数。Python 会按照指定的精度进行显示和四舍五入。"
        },
        {
            type: "code",
            language: "python",
            title: "金额通常保留两位小数",
            content:
                `price = 29.9
quantity = 3

total = price * quantity

print(f"单价：{price:.2f} 元")
print(f"总价：{total:.2f} 元")`
        },
        {
            type: "heading",
            text: "百分比格式化"
        },
        {
            type: "paragraph",
            text:
                "程序中经常使用 0 到 1 之间的小数表示比例。例如 0.856 表示 85.6%。如果直接显示 0.856，用户需要自己进行换算。"
        },
        {
            type: "code",
            language: "python",
            title: "把小数显示成百分比",
            content:
                `rate = 0.856

print(f"完成率：{rate:.1%}")`
        },
        {
            type: "paragraph",
            text:
                "这里的 % 会把小数按照百分比显示，.1 表示保留一位小数。因此 0.856 最终会显示为 85.6%。"
        },
        {
            type: "code",
            language: "python",
            title: "控制百分比小数位",
            content:
                `rate = 0.856

print(f"{rate:.0%}")
print(f"{rate:.1%}")
print(f"{rate:.2%}")`
        },
        {
            type: "paragraph",
            text:
                "运行结果分别是 86%、85.6%、85.60%。注意第一行：.0% 会四舍五入，85.6% 被显示成 86%，不是直接截断成 85%。所以给用户看的时候，要想清楚是“精确到整数”还是“别抹掉细节”。"
        },
        {
            type: "attention",
            title: "最常见的错误：拿已经是百分比的数字再套 %",
            content:
                "% 格式会自动把数字乘以 100。所以如果手上已经是 85.6（而不是 0.856），再写 .1% 就会得到 8560.0%。反过来，如果手上是 0.856 却直接打印，用户看到的就是 0.856，还得自己换算。用之前先问一句：我手上的值，1 代表 100% 还是 1%？"
        },
        {
            type: "code",
            language: "python",
            title: "两种数据两种写法",
            content:
                `# 情况一：值是比例（1 代表 100%）
ratio = 0.856
print(f"{ratio:.1%}")        # 85.6%    正确

# 情况二：值已经是百分数
percent = 85.6
print(f"{percent:.1%}")      # 8560.0%  错了
print(f"{percent}%")         # 85.6%    这样才对
print(f"{percent / 100:.1%}")# 85.6%    或者先换算回比例`
        },
        {
            type: "paragraph",
            text:
                "还有两个小陷阱。一是极小值会被舍成 0%：0.004 用 .0% 显示为 0%，看着像“完全没有”，实际是“很少”。二是接近 100% 时可能被舍成 100%：0.999 用 .0% 显示为 100%，看着像“全部完成”。对外展示进度时，这两种情况都可能引起误解。"
        },
        {
            type: "code",
            language: "python",
            title: "四舍五入带来的错觉",
            content:
                `print(f"{0.004:.0%}")    # 0%     其实不是 0
print(f"{0.999:.0%}")    # 100%   其实没到 100

# 需要精确表达时，多留一位
print(f"{0.004:.1%}")    # 0.4%
print(f"{0.999:.1%}")    # 99.9%`
        },
        {
            type: "heading",
            text: "宽度"
        },
        {
            type: "paragraph",
            text:
                "除了控制小数位数，f-string 还可以指定一个字段的最小宽度。例如，我们希望一列数字至少占 10 个字符的位置，就可以使用 :10 这样的格式。"
        },
        {
            type: "code",
            language: "python",
            title: "设置字段宽度",
            content:
                `name = "Python"

print(f"|{name}|")
print(f"|{name:10}|")`
        },
        {
            type: "paragraph",
            text:
                "这里的 10 表示字段至少占 10 个字符的位置。如果实际内容不足 10 个字符，Python 会自动使用空格补足。"
        },
        {
            type: "code",
            language: "python",
            title: "宽度不足时自动补空格",
            content:
                `a = "A"
b = "Python"
c = "Programming"

print(f"|{a:12}|")
print(f"|{b:12}|")
print(f"|{c:12}|")`
        },
        {
            type: "paragraph",
            text:
                "宽度并不是把内容强制截断成指定长度，而是规定一个“至少需要占用多少空间”的宽度。如果内容本身超过这个宽度，它仍然会完整显示。"
        },
        {
            type: "heading",
            text: "对齐"
        },
        {
            type: "paragraph",
            text:
                "有了宽度之后，我们还需要决定内容应该放在这块空间的左边、中间还是右边。f-string 提供了非常简单的对齐方式。"
        },
        {
            type: "paragraph",
            text:
                "< 表示左对齐，> 表示右对齐，^ 表示居中。"
        },
        {
            type: "code",
            language: "python",
            title: "左对齐、右对齐和居中",
            content:
                `name = "Python"

print(f"|{name:<12}|")
print(f"|{name:>12}|")
print(f"|{name:^12}|")`
        },
        {
            type: "image",
            html:
                `
        <div class="align-figure">

            <div class="align-row">
                <span class="align-label">左对齐</span>
                <div class="align-box left">
                    Python
                </div>
            </div>

            <div class="align-row">
                <span class="align-label">居中</span>
                <div class="align-box center">
                    Python
                </div>
            </div>

            <div class="align-row">
                <span class="align-label">右对齐</span>
                <div class="align-box right">
                    Python
                </div>
            </div>

        </div>
        `,
            css:
                `
        .align-figure {
            box-sizing: border-box;
            width: 100%;
            padding: 24px 20px;
            background: #ffffff;
        }

        .align-row {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 14px;
            margin: 8px 0;
        }

        .align-label {
            width: 48px;
            color: #7b8794;
            font-size: 11px;
            text-align: right;
        }

        .align-box {
            box-sizing: border-box;
            width: 180px;
            padding: 8px 12px;
            border: 1px solid #dce4ec;
            border-radius: 5px;
            color: #3776ab;
            font-family:
                "SFMono-Regular",
                Consolas,
                monospace;
        }

        .align-box.left {
            text-align: left;
        }

        .align-box.center {
            text-align: center;
        }

        .align-box.right {
            text-align: right;
        }
        `,
            caption:
                "字段宽度确定显示区域，对齐方式决定内容在区域中的位置。"
        },
        {
            type: "paragraph",
            text:
                "宽度和对齐经常一起使用。例如制作命令行表格时，文字通常左对齐，数字通常右对齐，这样多行数据看起来会非常整齐。"
        },
        {
            type: "code",
            language: "python",
            title: "制作简单表格",
            content:
                `name1 = "Alice"
name2 = "Bob"
name3 = "Charlie"

score1 = 95
score2 = 88
score3 = 92

print(f"{'姓名':<12}{'成绩':>6}")
print(f"{name1:<12}{score1:>6}")
print(f"{name2:<12}{score2:>6}")
print(f"{name3:<12}{score3:>6}")`
        },
        {
            type: "heading",
            text: "正负号"
        },
        {
            type: "paragraph",
            text:
                "在财务数据、统计数据和科学计算中，我们有时希望正数也明确显示 + 号，而不是只显示负数的 - 号。f-string 可以使用 + 控制正负号显示。"
        },
        {
            type: "code",
            language: "python",
            title: "显示正负号",
            content:
                `change1 = 12.5
change2 = -8.3
change3 = 0

print(f"{change1:+.1f}")
print(f"{change2:+.1f}")
print(f"{change3:+.1f}")`
        },
        {
            type: "paragraph",
            text:
                "输出会分别显示 +12.5、-8.3 和 +0.0。这样在查看涨跌、收入变化、温度变化等数据时，正负方向会更加明确。"
        },
        {
            type: "code",
            language: "python",
            title: "股票涨跌示例",
            content:
                `price_change = 6.25

print(f"今日涨跌：{price_change:+.2f}%")`
        },
        {
            type: "paragraph",
            text:
                "如果不希望正数显示 + 号，也可以使用默认方式。这个格式主要用于需要明确表达“增加还是减少”的场景。"
        },
        {
            type: "heading",
            text: "千位分隔符"
        },
        {
            type: "paragraph",
            text:
                "当数字很大时，例如人口数量、销售额、资产规模等，一长串数字不容易阅读。f-string 可以使用逗号自动添加千位分隔符。"
        },
        {
            type: "code",
            language: "python",
            title: "千位分隔符",
            content:
                `population = 1411750000

print(f"人口：{population:,}")`
        },
        {
            type: "paragraph",
            text:
                "1411750000 会显示成 1,411,750,000。数字本身并没有发生变化，只是显示方式发生了变化。"
        },
        {
            type: "code",
            language: "python",
            title: "金额同时格式化",
            content:
                `sales = 1234567.891

print(f"销售额：{sales:,.2f} 元")`
        },
        {
            type: "paragraph",
            text:
                "这里同时使用了两个格式规则：逗号负责千位分隔，.2f 负责保留两位小数。因此最终可以得到类似 1,234,567.89 元这样的结果。"
        },
        {
            type: "code",
            language: "python",
            title: "正负号、千位和小数一起使用",
            content:
                `change = 1234567.891

print(f"{change:+,.2f}")`
        },
        {
            type: "paragraph",
            text:
                "这说明 f-string 的格式规则是可以组合使用的。实际开发中，我们经常把宽度、对齐、正负号、千位分隔和小数位数组合起来。"
        },
        {
            type: "heading",
            text: "日期和时间格式化"
        },
        {
            type: "paragraph",
            text:
                "f-string 不只可以格式化数字，也可以格式化日期和时间。Python 的 datetime 模块提供了日期和时间对象，f-string 可以通过格式说明符控制它们的显示方式。"
        },
        {
            type: "code",
            language: "python",
            title: "格式化日期",
            content:
                `from datetime import datetime

now = datetime.now()

print(f"日期：{now:%Y-%m-%d}")
print(f"时间：{now:%H:%M:%S}")`
        },
        {
            type: "paragraph",
            text:
                "这里的 %Y 表示四位年份，%m 表示月份，%d 表示日期；%H 表示小时，%M 表示分钟，%S 表示秒。"
        },
        {
            type: "code",
            language: "python",
            title: "生成报告时间",
            content:
                `from datetime import datetime

now = datetime.now()

print(
    f"报告生成时间："
    f"{now:%Y-%m-%d %H:%M:%S}"
)`
        },
        {
            type: "paragraph",
            text:
                "日期格式化在日志、报表、文件名、订单记录和数据分析程序中非常常见。初学阶段不需要一次记住所有日期格式，只需要知道 datetime 对象也可以通过 f-string 控制显示方式即可。"
        },
        {
            type: "callout",
            title: "日期格式先记住这几个",
            content:
                "%Y：四位年份；%m：月份；%d：日期；%H：小时；%M：分钟；%S：秒。以后遇到更复杂的日期格式，再查表即可。"
        },
        {
            type: "heading",
            text: "把这些格式化功能组合起来"
        },
        {
            type: "paragraph",
            text:
                "前面每一个格式化功能都很简单，但真正写程序时，我们通常会把它们组合起来。例如一份销售报告可能同时需要商品名称、数量、金额、增长率和生成时间。"
        },
        {
            type: "code",
            language: "python",
            title: "综合格式化",
            content:
                `from datetime import datetime

product = "Python 教程"
price = 49.9
quantity = 128
growth = 0.126

total = price * quantity
now = datetime.now()

print("========== 销售报告 ==========")
print(f"商品：{product}")
print(f"单价：{price:.2f} 元")
print(f"数量：{quantity:,}")
print(f"销售额：{total:,.2f} 元")
print(f"增长率：{growth:+.1%}")
print(f"生成时间：{now:%Y-%m-%d %H:%M:%S}")
print("==============================")`
        },
        {
            type: "paragraph",
            text:
                "现在我们已经把前面学习的很多知识组合起来了：变量保存数据，表达式完成计算，datetime 提供时间数据，而 f-string 负责把这些数据整理成最终的文本报告。"
        },
        {
            type: "image",
            html:
                `
                <div class="report-figure">

                    <div class="report-title">
                        销售报告
                    </div>

                    <div class="report-line">
                        <span>商品</span>
                        <strong>Python 教程</strong>
                    </div>

                    <div class="report-line">
                        <span>单价</span>
                        <strong>49.90 元</strong>
                    </div>

                    <div class="report-line">
                        <span>数量</span>
                        <strong>128</strong>
                    </div>

                    <div class="report-line">
                        <span>销售额</span>
                        <strong>6,387.20 元</strong>
                    </div>

                    <div class="report-line">
                        <span>增长率</span>
                        <strong>+12.6%</strong>
                    </div>

                </div>
                `,
            css:
                `
                .report-figure {
                    box-sizing: border-box;
                    width: min(100%, 520px);
                    margin: 0 auto;
                    padding: 22px 26px;
                    background: #ffffff;
                }

                .report-title {
                    margin-bottom: 16px;
                    padding-bottom: 10px;
                    border-bottom:
                        1px solid #e1e7ed;
                    color: #263544;
                    font-size: 16px;
                    font-weight: 600;
                    text-align: center;
                }

                .report-line {
                    display: flex;
                    justify-content: space-between;
                    gap: 20px;
                    padding: 7px 0;
                    color: #7b8794;
                    font-size: 12px;
                }

                .report-line strong {
                    color: #263544;
                    font-weight: 500;
                }
                `
            ,
            caption:
                "f-string 可以把计算结果、数字格式和日期时间组合成完整、清晰的数据报告。"
        },
        {
            type: "heading",
            text: "一个重要原则：数据和显示分开"
        },
        {
            type: "paragraph",
            text:
                "学习 f-string 时，需要建立一个很重要的习惯：数据负责保存和计算，格式化负责最终显示。不要为了让输出看起来漂亮，就提前把数字变成字符串。"
        },
        {
            type: "code",
            language: "python",
            title: "先计算，再格式化",
            content:
                `price = 19.99
quantity = 3

total = price * quantity

print(type(total))

print(f"总价：{total:.2f} 元")`
        },
        {
            type: "paragraph",
            text:
                "这里 total 仍然是数字，所以后面还可以继续进行数学运算。只有在输出的时候，我们才使用 .2f 控制它显示两位小数。"
        },
        {
            type: "callout",
            title: "不要把“显示格式”误认为“数据类型”",
            content:
                "19.90 是一种显示方式，而不是一种新的数字类型。程序内部仍然可以保存数字 19.9，需要显示时再使用 f-string 控制格式。"
        },
        {
            type: "heading",
            text: "f-string 常见格式速查"
        },
        {
            type: "code",
            language: "text",
            title: "常见格式",
            content:
                `:.2f       保留两位小数
:.1%       百分比，保留一位小数
:,         千位分隔符
:+.2f      显示正负号，并保留两位小数
:<12       宽度 12，左对齐
:>12       宽度 12，右对齐
:^12       宽度 12，居中

%Y         四位年份
%m         两位月份
%d         两位日期
%H         小时
%M         分钟
%S         秒`
        },
        {
            type: "checklist",
            title: "本节应该掌握",
            items: [
                "理解为什么程序需要字符串格式化",
                "理解 f-string 和字符串拼接的区别",
                "掌握 f\"...{变量}...\" 的基本写法",
                "知道 {} 中可以放变量",
                "知道 {} 中可以放表达式",
                "掌握数字格式化的基本方法",
                "掌握 .2f 等小数位数格式",
                "掌握百分比格式",
                "理解字段宽度的作用",
                "掌握左对齐、右对齐和居中",
                "知道如何显示正负号",
                "掌握千位分隔符",
                "知道 datetime 可以配合 f-string 格式化",
                "能够使用 f-string 制作简单的数据报告",
                "理解数据保存和数据显示应该分开"
            ]
        },
        {
            type: "practice",
            title: "练习 31：成绩报告",
            description:
                "使用已经给出的学生信息，计算平均分，并使用 f-string 输出一份整齐的成绩报告。平均分保留两位小数。",
            starterCode:
                `name = "Alice"

math_score = 92
english_score = 86
python_score = 95

# 一、计算平均分，存进 average

# 二、输出报告（用 f-string）
# 1. 一行分隔线，例如 ========== 成绩报告 ==========
# 2. 五行：姓名、数学、英语、Python、平均分
# 3. 分数和平均分都保留两位小数（:.2f）
# 4. 结尾再来一行分隔线

`,
            answer:
                `name = "Alice"
math_score = 92
english_score = 86
python_score = 95
average = (
    math_score +
    english_score +
    python_score
) / 3
print("========== 成绩报告 ==========")
print(f"姓名：{name}")
print(f"数学：{math_score:.2f}")
print(f"英语：{english_score:.2f}")
print(f"Python：{python_score:.2f}")
print(f"平均分：{average:.2f}")
print("==============================")`
        },
        {
            type: "practice",
            title: "练习 32：商品销售报告",
            description:
                "根据商品名称、单价和购买数量计算销售额。要求商品名称正常显示，数量使用千位分隔符，金额保留两位小数。",
            starterCode:
                `product = "Python 教程"
price = 49.9
quantity = 128

# 一、计算销售额，存进 total

# 二、输出销售报告
#    数量用千位分隔（:,），金额用千位分隔 + 两位小数（:,.2f）
#    商品名称直接用 {product} 即可

`,
            answer:
                `product = "Python 教程"
price = 49.9
quantity = 128
total = price * quantity
print("========== 销售报告 ==========")
print(f"商品：{product}")
print(f"单价：{price:.2f} 元")
print(f"数量：{quantity:,}")
print(f"销售额：{total:,.2f} 元")
print("==============================")`
        },
        {
            type: "practice",
            title: "练习 33：学习进度报告",
            description:
                "使用 f-string 输出课程学习进度。完成章节数为 8，总章节数为 15。要求同时显示完成数量、百分比，并显示正负变化。",
            starterCode:
                `completed = 8
total = 15
change = 3

# 一、算出完成率，存进 rate

# 二、输出进度报告
#    完成率用百分比格式（:.1%）
#    change 要求总是显示正负号（:+d）

`,
            answer:
                `completed = 8
total = 15
rate = completed / total
change = 3
print("========== 学习进度 ==========")
print(f"已完成：{completed} / {total}")
print(f"完成率：{rate:.1%}")
print(f"本周增加：{change:+d} 章")
print("==============================")`
        },
        {
            type: "practice",
            title: "练习 34：综合数据报告",
            description:
                "完成一份综合数据报告。要求使用 f-string 同时处理商品名称、价格、数量、销售额、增长率和当前时间。",
            starterCode:
                `from datetime import datetime

product = "Python 教程"
price = 49.9
quantity = 128
growth = 0.126

# 一、算出销售额 total，并取当前时间 now

# 二、输出综合报告（六项内容）
#    单价两位小数 / 数量千位分隔 / 销售额千位分隔+两位小数
#    增长率带正负号且保留一位百分数（:+.1%）
#    时间用 :%Y-%m-%d %H:%M:%S

`,
            answer:
                `from datetime import datetime
product = "Python 教程"
price = 49.9
quantity = 128
growth = 0.126
total = price * quantity
now = datetime.now()
print("========== 数据报告 ==========")
print(f"商品：{product}")
print(f"单价：{price:.2f} 元")
print(f"数量：{quantity:,}")
print(f"销售额：{total:,.2f} 元")
print(f"增长率：{growth:+.1%}")
print(f"生成时间：{now:%Y-%m-%d %H:%M:%S}")
print("==============================")`
        },
        {
            type: "callout",
            title: "延伸阅读",
            content: "f-string 的格式说明（宽度、对齐、精度、千位分隔符）有一份完整的语法参考。",
            link: {
                url: "https://docs.python.org/zh-cn/3/library/string.html#format-specification-mini-language",
                content: "格式规范迷你语言"
            }
        }
    ]
};
export default py_01_12;
