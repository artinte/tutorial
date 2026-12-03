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
    diagram,
    formula,
    list,
    animation,
    figure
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

section.outcomes = [
    "定位并修复条件表达式、循环边界和循环变量更新等常见控制流错误。"
];

export const py_02_07 = section;
export default section;
