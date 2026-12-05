/* PYTHON QUICK START · 第 02 章 · py-02-04 */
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
    "py-02-04",
    "while 循环",
    "理解 while 的条件循环模型，学习循环计数、用户输入和避免无限循环。",
    [

                paragraph(
                    "for 通常适合遍历一组已有的数据，而 while 更适合表达“只要某个条件成立，就继续执行”。因此 while 特别适合用户输入、菜单程序、游戏以及需要等待某个条件发生的场景。"
                ),

                code(
                    `count = 1

while count <= 5:
    print(count)
    count += 1`,
                    "while 基础"
                ),

                paragraph(
                    "while 最重要的一件事情，是确保循环内部最终能够改变条件。否则程序可能永远不会离开循环，这就是常见的无限循环。"
                ),
                paragraph(
                    "理解 while 时，可以把它看成一个反复执行的四步过程：检查条件、执行循环体、更新状态、回到条件处重新检查。只要条件仍然为 True，循环就继续；一旦变成 False，程序才会离开循环。排查 while 问题时，沿着这四步逐项检查，通常比盯着代码猜测更有效。"
                ),

                code(
                    `count = 1

while count <= 3:
    print("循环开始：", count)
    count += 1
    print("状态更新为：", count)

print("循环结束：", count)`,
                    "观察每一轮的状态变化"
                ),

                paragraph(
                    "这里 count 是循环状态。第一次检查时它是 1，执行后变成 2；下一轮变成 3；第三轮执行后变成 4。此时 count <= 3 不再成立，循环结束。注意：条件是在每一轮开始时检查的，而不是执行完循环体后才决定是否进入当前这一轮。"
                ),

                paragraph(
                    "while 也常用于“输入一个结束标记”的场景。结束标记通常叫 sentinel（哨兵值）：它不是要处理的普通数据，而是告诉程序输入到此为止。下面的例子使用 quit 作为结束标记。"
                ),

                code(
                    `total = 0
count = 0

while True:
    text = input("输入一个整数，输入 quit 结束：")

    if text.lower() == "quit":
        break

    if not (text.isdigit() or (text.startswith("-") and text[1:].isdigit())):
        print("输入无效，请输入整数。")
        continue

    number = int(text)
    total += number
    count += 1

if count > 0:
    print("输入数量：", count)
    print("总和：", total)
    print("平均值：", total / count)
else:
    print("没有输入任何数字。")`,
                    "结束标记、输入校验与统计"
                ),

                paragraph(
                    "这个例子还处理了两个容易遗漏的边界：用户可能在没有输入数字时直接退出，因此计算平均值前必须检查 count 是否大于 0；用户也可能输入字母，因此要先验证文本，再调用 int()。不要把输入校验和数值转换的顺序颠倒。"
                ),

                paragraph(
                    "并不是所有 while 都必须写成 while True。若循环有明确的状态变量，也可以直接把停止条件写在 while 后面。while True + break 更适合退出条件分散在循环体多个位置的情况；普通 while 条件更适合状态变化清晰、停止条件单一的任务。"
                ),


                code(
                    `count = 1

while count <= 5:
    print(count)
    count += 1`,
                    "让循环条件最终失效"
                ),

                code(
                    `# 不要运行这段代码
#
# count = 1
#
# while count <= 5:
#     print(count)
#
# count 永远没有变化，
# 因此循环永远不会结束。`,
                    "典型无限循环"
                ),

                paragraph(
                    "while 非常适合处理“直到某件事情发生”为止的程序。比如不断要求用户输入，直到用户输入 quit。"
                ),

                code(
                    `while True:

    text = input("请输入内容，输入 quit 退出：")

    if text == "quit":
        break

    print("你输入的是：", text)`,
                    "while + break"
                ),

                paragraph(
                    "while 也经常和计数器一起使用。计数器是初学阶段必须掌握的一个重要模式。"
                ),

                code(
                    `count = 10

while count >= 1:

    print(count)

    count -= 1

print("开始！")`,
                    "倒计时"
                ),

                paragraph(
                    "需要特别注意：count += 1、count -= 1 等写法是在更新变量。while 本身不会自动改变变量。"
                ),

                concepts([
                    "先检查 while 条件",
                    "条件为 True 执行循环体",
                    "循环体执行完后重新检查条件",
                    "条件变成 False 后退出循环",
                    "循环内部通常需要改变某个状态",
                    "break 可以提前结束循环"
                ]),

                practice(
                    "练习 27：倒计时",

                    "使用 while 从 10 倒数到 1，然后输出“开始！”。",

                    `count = 10

# 在这里完成你的代码
`
                ),

                practice(
                    "练习 28：输入直到结束",

                    "不断让用户输入内容。如果输入 quit 就结束，否则输出用户输入的内容。",

                    `while True:

    text = input("请输入内容：")

    # 在这里完成你的代码
`
                ),

                practice(
                    "练习 29：猜数字",

                    "设置一个秘密数字，让用户不断输入数字。如果太大就提示“太大”，太小就提示“太小”，猜中后结束。",

                    `answer = 42

while True:

    guess = int(input("请输入数字："))

    # 在这里完成你的代码
`
                ),

                practice(
                    "练习 30：密码重试",

                    "设置正确密码，最多允许用户输入 3 次。如果输入正确就登录成功，否则达到次数后锁定。",

                    `correct_password = "python123"
attempts = 0

while attempts < 3:

    password = input("请输入密码：")

    # 在这里完成你的代码

    attempts += 1
`
                ),

                thinking(
                    "思考",

                    "什么时候应该使用 for，什么时候应该使用 while？如果你知道循环次数，和不知道循环次数时，通常分别会怎么选择？"
                )

            ]
);

section.objectives = [
    "能够解释 while 循环先检查条件、条件成立才执行循环体的运行方式，并根据任务选择合适的循环条件。",
    "能够通过初始化、条件判断和状态更新编写计数循环、输入循环与重复尝试程序，确保循环能够在预期时结束。",
    "能够识别并修复无限循环、计数遗漏和循环边界错误，理解 for 与 while 在已知次数和条件驱动场景中的适用区别。"
];

section.outcomes = [
    "使用 while 根据条件重复执行任务，并正确更新循环状态以避免无限循环。"
];

export const py_02_04 = section;
export default section;
