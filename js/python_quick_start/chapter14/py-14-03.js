import {
    paragraph,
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


export const py_14_03 = lesson(
            "py-14-03",

            "创建 NumPy 数组",

            "学习几种最常见的数据创建方式，并理解它们分别适合什么场景。",

            [

                code(
                    `import numpy as np


a = np.array([1, 2, 3])

b = np.zeros(5)

c = np.ones(5)

d = np.arange(0, 10)

e = np.arange(0, 1, 0.2)

f = np.linspace(0, 1, 6)


print(a)
print(b)
print(c)
print(d)
print(e)
print(f)`,
                    "常见数组创建方式"
                ),

                paragraph(
                    "这些函数并不是让你背下来，而是逐渐建立一个感觉：NumPy 可以非常方便地生成具有规律的数值数据。"
                ),

                concepts([
                    "np.array()：从已有数据创建数组",
                    "np.zeros()：创建全 0 数组",
                    "np.ones()：创建全 1 数组",
                    "np.arange()：按照步长生成数据",
                    "np.linspace()：在区间内均匀生成数据"
                ]),

                practice(
                    "练习 97：生成实验数据",

                    "生成 0 到 10 之间等间距的 11 个数字，并观察它们的 shape。"
                )
            ]
        );


py_14_03.outcomes = [
    "使用多种 NumPy 函数创建一维和多维数组",
    "根据计算任务选择合适的数组创建方式"
];


export default py_14_03;
