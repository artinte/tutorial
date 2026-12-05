/* 第三章独立小节：内容块统一使用共享构造器。 */

import {
    paragraph,
    heading,
    code,
    practice,
    thinking,
    note,
    callout,
    concepts,
    lesson
} from "../../shared/content_blocks.js";

const section = lesson(
    "py-03-08",
    "递归：函数调用自己",
    "理解递归的基本结构，使用结束条件控制函数不断深入后再返回。",
    [
        paragraph("有些问题可以拆成规模更小、形式相同的子问题。函数在执行过程中调用自身，这种方式称为递归。递归并不是让程序无限重复，而是每次把问题缩小，直到达到一个可以直接回答的简单情况。"),
        heading("递归必须具备两个部分"),
        concepts([
            "结束条件（基准情形）：满足条件时直接返回，不再继续调用自己",
            "递归步骤：把当前问题转化为规模更小的同类问题",
            "每次递归都应朝结束条件推进",
            "缺少结束条件，或无法接近结束条件，会导致递归调用过深"
        ]),
        code(`def countdown(number):
    if number <= 0:
        print("开始！")
        return

    print(number)
    countdown(number - 1)


countdown(5)`, "倒计时：最直观的递归"),
        paragraph("当 number 等于 0 时，函数执行结束条件并返回。此前每一层函数调用会依次结束，这个过程称为递归返回。可以把它理解为：不断向下拆分，遇到最简单的情况后，再逐层返回。"),
        heading("用递归计算阶乘"),
        code(`def factorial(number):
    if number < 0:
        raise ValueError("阶乘不接受负数")

    if number in (0, 1):
        return 1

    return number * factorial(number - 1)


print(factorial(1))
print(factorial(3))
print(factorial(5))`, "阶乘：n! = n × (n - 1)!"),
        paragraph("例如 factorial(4) 会先计算 4 × factorial(3)，factorial(3) 再计算 3 × factorial(2)，直到 factorial(1) 返回 1。随后各层调用依次得到结果。"),
        code(`# factorial(4) 的调用关系
#
# factorial(4)
#   4 * factorial(3)
#       3 * factorial(2)
#           2 * factorial(1)
#               返回 1
#
# 逐层返回：
# 2 * 1 = 2
# 3 * 2 = 6
# 4 * 6 = 24`, "递归调用与返回过程"),
        heading("递归与循环"),
        paragraph("递归和循环都可以重复完成任务。循环通常更直接，额外调用开销较小；递归适合树形结构、目录遍历、分治等天然可以拆成子问题的场景。对于简单计数和累加，初学阶段优先考虑循环。"),
        code(`def factorial_loop(number):
    result = 1

    for value in range(2, number + 1):
        result *= value

    return result


def factorial_recursive(number):
    if number <= 1:
        return 1

    return number * factorial_recursive(number - 1)


print(factorial_loop(5))
print(factorial_recursive(5))`, "同一个问题的循环与递归写法"),
        note("递归深度有限制", "Python 对递归调用深度有限制。递归层数过多会触发 RecursionError，因此不要用递归处理特别长的简单序列。修改递归限制通常不是初学阶段的解决办法，应该先检查算法是否适合递归，或改用循环。"),
        callout("写递归前先问自己", "第一，最简单的情况是什么？第二，如何把问题缩小？第三，每次调用是否一定更接近结束条件？这三个问题都能回答，递归结构通常就比较清楚。"),
        practice("练习 39：计算阶乘", "编写 recursive_sum(number)，使用递归计算 1 到 number 的整数和，并为 number 小于等于 0 的情况设置结束条件。", `def recursive_sum(number):
    if number <= 0:
        return 0

    return number + recursive_sum(number - 1)


print(recursive_sum(5))
print(recursive_sum(10))`),
        practice("练习 40：反向输出字符串", "编写 recursive_reverse(text)，使用递归返回字符串的反转结果。提示：可以把第一个字符放到递归结果的末尾。", `def recursive_reverse(text):
    if len(text) <= 1:
        return text

    return recursive_reverse(text[1:]) + text[0]


print(recursive_reverse("python"))
print(recursive_reverse("函数"))`),
        thinking("思考", "如果递归函数每次调用都传入相同的参数，会发生什么？为什么结束条件必须让问题规模逐步缩小？")
    ]
);
section.outcomes = [
    "能够识别递归函数中的结束条件和递归步骤",
    "能够编写阶乘或累加等简单递归函数",
    "能够比较简单问题使用循环和递归的差异，并识别递归深度风险"
];

export const py_03_08 = section;
export default section;
