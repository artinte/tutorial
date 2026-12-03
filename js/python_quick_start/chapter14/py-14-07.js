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


export const py_14_07 = lesson(
            "py-14-07",

            "Broadcasting：数组为什么可以直接相加？",

            "理解 NumPy 最容易让初学者困惑、但又非常重要的机制之一。",

            [

                code(
                    `import numpy as np


x = np.array([
    [1, 2, 3],
    [4, 5, 6]
])


bias = np.array([
    10, 20, 30
])


print(x + bias)`,
                    "Broadcasting"
                ),

                paragraph(
                    "这里 x 的 shape 是 (2, 3)，bias 的 shape 是 (3,)。NumPy 会根据广播规则，让 bias 参与每一行的计算。"
                ),

                diagram(
                    "广播",

                    `
                    <div class="diagram-flow">

                        <div class="diagram-node">
                            [10, 20, 30]
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-node">
                            [10, 20, 30]
                            <small>[10, 20, 30]</small>
                            <small>[10, 20, 30]</small>
                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "广播并不是简单地真的复制数组，而是 NumPy 根据形状规则解释运算。理解 broadcasting 后，很多机器学习代码会突然变得容易阅读。"
                ),

                practice(
                    "练习 101：理解广播",

                    "创建一个 3×3 数组，再创建一个长度为 3 的数组，尝试相加。然后改变第二个数组的 shape，观察哪些情况可以广播。"
                )
            ]
        );


py_14_07.outcomes = [
    "解释 Broadcasting 的维度对齐规则",
    "判断两个数组能否广播并完成对应运算"
];


export default py_14_07;
