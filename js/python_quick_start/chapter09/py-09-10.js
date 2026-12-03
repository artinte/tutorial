import {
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
    lesson
} from "../../shared/content_blocks.js";


export const py_09_10 = lesson(
            "py-09-10",

            "print Debugging：最简单但非常有效",

            "理解如何通过观察中间状态定位逻辑错误。",

            [

                paragraph(
                    "调试工具很多，但最简单的工具仍然非常有价值：观察程序在关键位置到底得到了什么。"
                ),

                code(
                    `def calculate_total(prices):

    total = 0

    for price in prices:

        print("当前价格：", price)
        print("当前 total：", total)

        total += price

    print("最终 total：", total)

    return total


calculate_total([10, 20, 30])`,
                    "观察中间状态"
                ),

                paragraph(
                    "如果程序最终结果不正确，可以观察每一步的数据变化，从而判断错误究竟发生在哪一次循环。"
                ),

                code(
                    `def find_max(numbers):

    current_max = 0

    for number in numbers:

        if number > current_max:
            current_max = number

    return current_max


print(find_max([-10, -5, -20]))`,
                    "一个逻辑 Bug"
                ),

                paragraph(
                    "上面的程序没有 SyntaxError，也不一定抛出异常，但结果可能错误。这就是逻辑 Bug。"
                ),

                practice(
                    "练习 76：修复最大值",
                    "找出上面 find_max() 在全部为负数时出现错误的原因，并修改它。"
                ),

                practice(
                    "练习 77：循环 Debug",
                    "写一个统计成绩的程序，故意加入一个错误，然后通过打印中间变量找到问题。"
                )

            ]
        );


py_09_10.outcomes = [
    "在关键位置输出变量、类型和执行路径以定位问题",
    "移除临时调试输出并保留必要的程序行为"
];


export default py_09_10;
