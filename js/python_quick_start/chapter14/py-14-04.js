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


export const py_14_04 = lesson(
            "py-14-04",

            "索引与切片：和 Python 很像，但能力更强",

            "NumPy 保留了 Python 序列的索引思想，同时增加了多维数组索引。",

            [

                code(
                    `import numpy as np


x = np.array([
    10, 20, 30, 40, 50
])


print(x[0])
print(x[-1])

print(x[1:4])`,
                    "一维数组"
                ),

                code(
                    `x = np.array([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
])


print(x[0, 0])

print(x[1, 2])

print(x[0])

print(x[:, 1])

print(x[0:2, 1:3])`,
                    "二维数组索引"
                ),

                diagram(
                    "二维数组坐标",

                    `
                    <div class="diagram-table">

                        <div>1</div>
                        <div>2</div>
                        <div>3</div>

                        <div>4</div>
                        <div>5</div>
                        <div>6</div>

                        <div>7</div>
                        <div>8</div>
                        <div>9</div>

                    </div>
                    `,

                    "x[row, column]：第一个索引选择行，第二个索引选择列。"
                ),

                practice(
                    "练习 98：提取矩阵",

                    "创建一个 4×4 数组，分别提取第一行、最后一列、中间 2×2 区域。"
                )
            ]
        );


py_14_04.outcomes = [
    "使用整数索引访问数组元素和子数组",
    "使用切片提取二维数组中的指定行、列或区域"
];


export default py_14_04;
