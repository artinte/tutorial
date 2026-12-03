/* PYTHON QUICK START · 第 02 章 · py-02-05 */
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
    "py-02-05",
    "break、continue 与循环控制",
    "学习如何提前结束循环、跳过当前迭代，以及使用 for...else / while...else 表达搜索结果。",
    [

                paragraph(
                    "循环并不意味着每一次都必须执行到最后。有时候我们已经找到了目标，就应该马上停止；有时候当前元素不需要处理，只需要跳过它继续处理下一个元素。break 和 continue 就是解决这两个问题的。"
                ),

                code(
                    `for number in range(1, 11):

    if number == 6:
        break

    print(number)`,
                    "break：提前结束"
                ),

                paragraph(
                    "break 会结束它所在的最近一层 for 或 while 循环。如果存在嵌套循环，break 只会跳出当前这一层。"
                ),

                code(
                    `for row in range(1, 4):

    for column in range(1, 6):

        if column == 3:
            break

        print(
            f"row={row}, column={column}"
        )`,
                    "嵌套循环中的 break"
                ),

                paragraph(
                    "continue 则完全不同。它不会结束整个循环，而是跳过本次循环剩余的代码，直接进入下一次迭代。"
                ),

                code(
                    `for number in range(1, 11):

    if number % 2 == 0:
        continue

    print(number)`,
                    "continue：跳过偶数"
                ),

                concepts([
                    "break：结束当前循环",
                    "continue：跳过当前迭代",
                    "break 后不会继续下一轮循环",
                    "continue 后会继续下一轮循环",
                    "嵌套循环中的 break 只影响最近的一层"
                ]),

                paragraph(
                    "break 和 continue 最常见的应用之一就是搜索。例如，在列表中寻找第一个满足条件的元素，找到之后就没有必要继续遍历。"
                ),

                code(
                    `numbers = [12, 25, 37, 49, 63, 72]

target = 49

for number in numbers:

    if number == target:
        print("找到：", number)
        break

    print("检查：", number)`,
                    "搜索并提前结束"
                ),

                paragraph(
                    "Python 还有一个很多初学者容易忽略的语法：for...else。这里的 else 并不是“for 没有执行”的意思，而是表示循环正常结束，并且没有因为 break 提前退出。"
                ),

                code(
                    `numbers = [2, 4, 6, 8, 10]

target = 7

for number in numbers:

    if number == target:
        print("找到了")
        break

else:
    print("没有找到")`,
                    "for...else"
                ),

                paragraph(
                    "这个结构非常适合搜索问题。只要找到目标就 break；如果整个循环跑完都没有 break，就执行 else。"
                ),

                code(
                    `numbers = [3, 5, 7, 11, 13]

target = 8

for number in numbers:

    if number == target:
        print("找到目标")
        break

else:
    print("遍历结束：没有找到目标")`,
                    "搜索模式"
                ),

                paragraph(
                    "for...else 也可以用来判断质数。这是 Python 官方 Tutorial 中非常经典的控制流示例。"
                ),

                code(
                    `number = 29

for divisor in range(2, number):

    if number % divisor == 0:
        print(
            number,
            "不是质数，",
            "可以被",
            divisor,
            "整除"
        )
        break

else:
    print(number, "是质数")`,
                    "for...else 判断质数"
                ),

                paragraph(
                    "while 同样可以使用 else。只要 while 没有因为 break 提前结束，而是因为条件变成 False 正常结束，else 就会执行。"
                ),

                code(
                    `count = 1

while count <= 5:

    print(count)

    count += 1

else:
    print("循环正常结束")`,
                    "while...else"
                ),

                practice(
                    "练习 31：寻找第一个满足条件的数字",

                    "在 1～100 中寻找第一个能同时被 7 和 9 整除的数字。找到后立即停止。",

                    `for number in range(1, 101):

    # 在这里完成你的代码
    pass
`
                ),

                practice(
                    "练习 32：寻找目标",

                    "给定一个列表和一个 target，使用 for + break 查找 target。如果找不到，使用 for...else 输出“没有找到”。",

                    `numbers = [12, 18, 25, 31, 47, 59]
target = 31

# 在这里完成你的代码
`
                ),

                practice(
                    "练习 33：只处理有效数据",

                    "给定一组数字，跳过所有负数，只处理正数，并计算正数总和。",

                    `numbers = [10, -5, 20, -3, 8, 15]

total = 0

for number in numbers:

    # 在这里完成你的代码
    pass

print("总和：", total)
`
                ),

                practice(
                    "练习 34：质数检测",

                    "使用 for...else 判断一个数字是否为质数。要求不要直接调用第三方库。",

                    `number = 97

# 在这里完成你的代码
`
                ),

                thinking(
                    "思考",

                    "如果把 for...else 中的 break 删除，else 为什么一定会执行？"
                )

            ]
);

section.outcomes = [
    "在搜索和遍历任务中合理使用 break、continue 及循环 else。"
];

export const py_02_05 = section;
export default section;
