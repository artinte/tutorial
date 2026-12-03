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


export const py_14_01 = lesson(
            "py-14-01",

            "为什么机器学习需要 NumPy？",

            "先理解问题，再学习工具。NumPy 并不是为了替代 Python，而是为大量数值计算提供更适合的数据结构和计算方式。",

            [

                paragraph(
                    "在前面的章节中，我们已经可以使用 Python 的 list 保存一组数字。对于少量数据，这完全没有问题。"
                ),

                code(
                    `scores = [72, 85, 91, 68, 94]

print(scores)

print(sum(scores) / len(scores))`,
                    "Python List"
                ),

                paragraph(
                    "但是机器学习面对的通常不是几个数字，而可能是几十万、几百万甚至更大的数值集合。更重要的是，这些数字往往具有明确的结构。"
                ),

                diagram(
                    "从一个数字到数据矩阵",

                    `
                    <div class="diagram-grid">

                        <div class="diagram-node">
                            标量
                            <small>42</small>
                        </div>

                        <div class="diagram-node">
                            向量
                            <small>[1, 2, 3]</small>
                        </div>

                        <div class="diagram-node">
                            矩阵
                            <small>3 × 4</small>
                        </div>

                        <div class="diagram-node">
                            多维数组
                            <small>batch × channel × height × width</small>
                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "NumPy 最核心的对象是 ndarray，也就是 N-dimensional array。它可以把数据组织成一维、二维甚至更高维的数组，并提供大量针对数组的高效数值计算。"
                ),

                code(
                    `import numpy as np


scores = np.array([
    72, 85, 91, 68, 94
])

print(scores)

print(scores.mean())`,
                    "第一个 NumPy 数组"
                ),

                concepts([
                    "ndarray：NumPy 的核心数组对象",
                    "shape：数组的形状",
                    "ndim：数组有多少个维度",
                    "size：数组中有多少个元素",
                    "dtype：数组元素的数据类型"
                ]),

                practice(
                    "练习 96：第一次观察 ndarray",

                    "创建一个 NumPy 数组，并分别查看它的 shape、ndim、size 和 dtype。"
                )
            ]
        );


py_14_01.outcomes = [
    "说明 NumPy 相比 Python list 更适合数值计算的原因",
    "判断一个数据处理任务是否需要使用 ndarray"
];


export default py_14_01;
