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


export const py_14_15 = lesson(
            "py-14-15",

            "机器学习中的 X、y、Feature 与 Target",

            "正式把 NumPy 和机器学习的数据结构连接起来。",

            [

                paragraph(
                    "机器学习中最常见的一种数据表达方式是：X 表示输入特征，y 表示目标结果。"
                ),

                code(
                    `import numpy as np


X = np.array([
    [1, 20],
    [2, 25],
    [3, 30],
    [4, 35]
])


y = np.array([
    42,
    50,
    61,
    70
])


print("X shape:", X.shape)

print("y shape:", y.shape)`,
                    "X 与 y"
                ),

                diagram(
                    "机器学习数据",

                    `
                    <div class="diagram-grid">

                        <div class="diagram-node">
                            X
                            <small>输入特征</small>
                            <small>samples × features</small>
                        </div>

                        <div class="diagram-node">
                            y
                            <small>目标值</small>
                            <small>samples</small>
                        </div>

                    </div>
                    `
                ),

                concepts([
                    "Sample：一个样本",
                    "Feature：描述样本的特征",
                    "Target：希望模型预测的目标",
                    "X：通常保存输入特征",
                    "y：通常保存目标值"
                ]),

                paragraph(
                    "例如预测房价时，X 可以包含面积、房间数量、楼层等特征，而 y 可以是房价。"
                ),

                practice(
                    "练习 108：构造机器学习数据",

                    "设计一个简单的数据集，例如房屋面积、房间数量和价格，并分别构造 X 和 y。"
                )
            ]
        );


py_14_15.outcomes = [
    "区分机器学习数据中的样本、特征和目标",
    "使用 NumPy 组织二维特征矩阵 X 与目标数组 y"
];


export default py_14_15;
