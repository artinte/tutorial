/* PYTHON QUICK START · 第 02 章 · py-02-07 */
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

    formula,
    list,
    animation
} from "../../shared/content_blocks.js";

const section = lesson(
    "py-02-07",
    "控制流中的常见错误",
    "集中处理初学者最容易遇到的循环和条件判断问题。",
    [

                paragraph(
                    "控制流语法本身并不复杂，但它非常容易产生逻辑错误。很多 Bug 并不是 Python 语法写错，而是程序运行了，但是结果和我们想的不一样。"
                ),

                concepts([
                    "把 = 和 == 混淆",
                    "if 条件写反",
                    "range() 的 stop 不包含在范围内",
                    "while 中忘记更新循环变量",
                    "break 放错位置",
                    "continue 放错位置",
                    "嵌套循环层级理解错误",
                    "循环边界少一次或多一次",
                    "把 and / or 的逻辑关系写错"
                ]),
                paragraph(
                    "排查控制流错误时，先区分两类问题：语法错误会让 Python 无法正常解析代码；逻辑错误则可能完全没有报错，但执行结果不符合需求。本节重点处理第二类问题。调试时先写清楚“期望输出”，再运行代码对比实际结果。"
                ),

                heading("常见错误一：把赋值和比较混为一谈"),

                code(
                    `score = 80

# 比较：判断 score 是否等于 80
if score == 80:
    print("成绩正好是 80")

# 赋值：把 score 改成 80
score = 80`,
                    "== 用于比较，= 用于赋值"
                ),

                paragraph(
                    "在 Python 中，if 条件里写 score = 80 会产生语法错误，因为赋值语句不是一个比较表达式。需要判断是否相等时使用 ==；需要更新变量时才使用 =。"
                ),

                heading("常见错误二：条件范围使用了错误的逻辑运算符"),

                code(
                    `age = 25

# 错误：几乎任何整数都会满足至少一个条件
if age < 18 or age > 60:
    print("不符合范围")

# 判断是否在 18 到 60 之间
if age >= 18 and age <= 60:
    print("在范围内")

# Python 还支持链式比较
if 18 <= age <= 60:
    print("同样在范围内")`,
                    "用 and 表示同时满足两个边界"
                ),

                paragraph(
                    "判断一个值是否位于闭区间 [18, 60]，必须同时满足不小于 18 和不大于 60，所以使用 and。or 表示只要任意一边成立即可，适合表达“低于下限或高于上限”这样的区间外条件。"
                ),

                heading("常见错误三：分支顺序不合理"),

                code(
                    `score = 95

# 错误：先判断 >= 60，会让 95 也进入“及格”
if score >= 60:
    print("及格")
elif score >= 90:
    print("优秀")

# 正确：从更严格的条件开始判断
if score >= 90:
    print("优秀")
elif score >= 60:
    print("及格")
else:
    print("不及格")`,
                    "多个范围条件要注意判断顺序"
                ),

                paragraph(
                    "if / elif 是从上到下检查的，第一个成立的分支执行后，其余分支就不再检查。因此有包含关系的条件，通常先写范围更窄、要求更高的条件，再写范围更宽的条件。"
                ),

                heading("用跟踪表定位循环问题"),

                paragraph(
                    "如果程序结果不对，可以手动记录每一轮的关键变量。跟踪表不需要很复杂，只记录循环次数、条件结果和状态变量，就能看出循环在哪一轮发生了偏差。"
                ),

                code(
                    `count = 1

while count <= 3:
    print("当前：", count)
    count += 1

# 跟踪：
# 第 1 次检查：count=1，条件 True
# 第 2 次检查：count=2，条件 True
# 第 3 次检查：count=3，条件 True
# 第 4 次检查：count=4，条件 False，退出`,
                    "手动跟踪循环状态"
                ),

                paragraph(
                    "还可以临时加入 print() 输出变量值，确认程序实际走进了哪个分支。定位问题后，删除不再需要的调试输出，避免它们影响最终程序的输出格式。"
                ),


                code(
                    `# 问题：
# 输出 1 到 5

for number in range(1, 5):
    print(number)

# 实际只会输出：
# 1
# 2
# 3
# 4`,
                    "错误示例：range 边界"
                ),

                paragraph(
                    "range(1, 5) 的结束值 5 不会被包含，因此如果希望输出 1～5，应该使用 range(1, 6)。"
                ),

                code(
                    `for number in range(1, 6):
    print(number)`,
                    "修正"
                ),

                code(
                    `count = 1

while count <= 5:

    print(count)

    # 忘记：
    # count += 1`,
                    "错误示例：无限循环"
                ),

                paragraph(
                    "实际开发中，遇到循环问题时，可以先打印循环变量，观察它到底有没有按照预期变化。"
                ),

                code(
                    `count = 1

while count <= 5:

    print("DEBUG:", count)

    count += 1`,
                    "使用 print 调试循环"
                ),

                practice(
                    "练习 39：修复 range",

                    "下面代码本来想输出 1～10，但是少输出了 10。请修复它。",

                    `for number in range(1, 10):
    print(number)
`
                ),

                practice(
                    "练习 40：修复 while",

                    "下面代码存在无限循环问题，请修改它，让程序输出 1～5 后停止。",

                    `count = 1

while count <= 5:

    print(count)

    # 修复这里
`
                ),

                practice(
                    "练习 41：修复逻辑",

                    "下面代码想判断一个数字是否在 10～20 之间，但逻辑存在问题。请修改。",

                    `number = 15

if number >= 10 or number <= 20:
    print("在范围内")
else:
    print("不在范围内")
`
                )

            ]
);

section.objectives = [
    "能够识别条件表达式中的 and / or 使用错误、区间判断错误、分支顺序错误和缩进错误。",
    "能够定位 range() 终点、循环变量更新、累加变量初始化等常见问题，并解释错误结果产生的原因。",
    "能够使用调试输出和边界测试复现问题、逐步缩小范围，并修复代码而不是只修改表面输出。"
];

section.outcomes = [
    "定位并修复条件表达式、循环边界和循环变量更新等常见控制流错误。"
];

export const py_02_07 = section;
export default section;
