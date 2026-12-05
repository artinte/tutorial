/* PYTHON QUICK START · 第 02 章 · py-02-10 */
import {
    lesson, paragraph, heading, code, practice,
    thinking, concepts, checklist
} from "../../shared/content_blocks.js";

const section = lesson(
    "py-02-10",
    "range()：控制循环的次数与步长",
    "深入理解 range(start, stop, step)，掌握从零开始、指定起点、倒序遍历和步长控制，避免循环边界错误。",
    [
        paragraph("for 循环常与 range() 一起使用，但 range 并不是一个直接装着所有数字的列表。它会提供一个按规则生成整数序列的可迭代对象，for 每次从中取得一个值。理解 start、stop 和 step，就能准确控制循环范围。"),
        heading("range() 的三个参数"),
        code("for number in range(5):\n    print(number)", "只有 stop：从 0 开始"),
        paragraph("range(5) 产生 0、1、2、3、4。stop 是结束边界，但不包含在序列中。因此它一共提供 5 个整数。"),
        code("for number in range(2, 7):\n    print(number)", "指定 start 和 stop"),
        paragraph("range(2, 7) 从 2 开始，到 7 之前结束，结果是 2 到 6。可以把它理解为左闭右开区间 [2, 7)。这种规则让 range(5) 的元素数量恰好是 5，也让相邻区间容易衔接。"),
        heading("step：控制每次变化多少"),
        code("for number in range(0, 10, 2):\n    print(number)\n\nfor number in range(1, 10, 2):\n    print(number)", "步长为 2：分别遍历偶数和奇数"),
        paragraph("step 默认为 1。步长为 2 时每次增加 2；步长也可以是负数，但这时起点必须大于终点，否则序列为空。step 不能为 0。"),
        heading("倒序遍历"),
        code("for number in range(5, 0, -1):\n    print(number)\n\nprint('倒计时结束')", "从 5 倒数到 1"),
        paragraph("range(5, 0, -1) 不会包含 0，所以输出 5、4、3、2、1。如果希望包含 0，stop 应设置为 -1。倒序循环最容易出现的错误，就是把 stop 写成希望输出的最后一个数字。"),
        heading("不要把 range 的序号误认为数据本身"),
        code("names = ['安娜', '博文', '陈晨']\n\nfor index in range(len(names)):\n    print(index, names[index])", "通过索引访问列表元素"),
        paragraph("上面写法可以运行，但如果只需要同时得到索引和值，Python 提供了更直接的 enumerate()。range(len(...)) 并非总是错误，只是很多遍历场景有更清楚的表达方式。"),
        code("names = ['安娜', '博文', '陈晨']\n\nfor index, name in enumerate(names):\n    print(index, name)\n\nfor index, name in enumerate(names, start=1):\n    print(index, name)", "enumerate() 同时提供索引和值"),
        paragraph("enumerate(names) 默认从 0 开始编号；传入 start=1 可以得到从 1 开始的显示编号。注意它不会改变列表的真实索引，只改变枚举时提供的计数起点。"),
        heading("遍历多个序列：zip()"),
        code("names = ['安娜', '博文', '陈晨']\nscores = [92, 85, 97]\n\nfor name, score in zip(names, scores):\n    print(name, score)", "zip() 将对应位置的元素配对"),
        paragraph("zip() 适合把多个相关序列按位置组合起来。默认情况下，它在最短的序列结束时停止；如果两个列表长度不同，较长列表多出来的元素不会被处理。不要在数据长度不确定时假设 zip 会自动补齐。"),
        code("names = ['安娜', '博文']\nscores = [92, 85, 97]\n\nfor name, score in zip(names, scores):\n    print(name, score)\n\nprint('配对完成')", "zip() 默认以最短序列为准"),
        concepts([
            "range(stop)：从 0 到 stop - 1",
            "range(start, stop)：指定起点，仍然不包含 stop",
            "range(start, stop, step)：指定每次变化的步长",
            "负步长用于倒序，步长不能为 0",
            "enumerate() 同时提供索引和值",
            "zip() 按位置组合多个序列，并在最短序列结束时停止"
        ]),
        practice("练习 1：输出倍数", "使用 range() 输出 1 到 100 中所有 7 的倍数。不要手动写出这些数字。", "# 在这里完成循环\n"),
        practice("练习 2：倒计时", "使用 range() 输出 10、8、6、4、2，然后输出“发射”。", "# 在这里完成循环\n"),
        practice("练习 3：编号名单", "使用 enumerate() 从 1 开始输出列表中的姓名编号。", "names = ['林青', '周宁', '许然']\n\n# 在这里完成循环\n"),
        practice("练习 4：成绩配对", "使用 zip() 将姓名和成绩配对输出，并思考如果两个列表长度不同会发生什么。", "names = ['林青', '周宁', '许然']\nscores = [88, 91, 79]\n\n# 在这里完成循环\n"),
        checklist([
            "能说清 range 的 stop 为什么不包含",
            "能使用正步长和负步长",
            "能正确写出倒序循环的结束边界",
            "需要索引和值时优先考虑 enumerate()",
            "需要并行遍历多个序列时能使用 zip()"
        ]),
        thinking("想一想", "为什么 range(5, 0, -1) 不会输出 0？如果要输出 5 到 0，应该如何修改？")
    ]
);
section.objectives = [
    "能够准确解释 range(stop)、range(start, stop) 和 range(start, stop, step) 的参数含义，以及 stop 不包含在序列中的规则。",
    "能够使用正步长、负步长和合适的结束边界完成倍数遍历、倒序计数与间隔取值。",
    "能够使用 enumerate() 获取带索引的数据，使用 zip() 并行处理多个序列，并说明 zip() 默认在最短序列耗尽时停止。"
];

section.outcomes = ["能够灵活使用 range() 控制循环范围，并用 enumerate()、zip() 清晰地遍历序列。"];
export const py_02_10 = section;
export default section;
