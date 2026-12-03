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


export const py_14_06 = lesson(
            "py-14-06",

            "矩阵运算：机器学习真正开始出现",

            "理解矩阵，不需要马上学习复杂线性代数，但需要知道数据为什么会变成矩阵。",

            [

                paragraph(
                    "机器学习中的数据通常可以表示为矩阵。假设有 100 个样本，每个样本有 5 个特征，那么 X 可以表示成一个 100×5 的矩阵。"
                ),

                code(
                    `import numpy as np


X = np.array([
    [1, 2],
    [3, 4],
    [5, 6]
])


W = np.array([
    [0.5],
    [1.0]
])


y = X @ W


print(y)`,
                    "矩阵乘法"
                ),

                paragraph(
                    "这里的 @ 是矩阵乘法。后面的机器学习模型会大量进行类似的矩阵运算。"
                ),

                diagram(
                    "机器学习中的矩阵关系",

                    `
                    <div class="diagram-flow">

                        <div class="diagram-node">
                            X
                            <small>样本 × 特征</small>
                        </div>

                        <div class="diagram-arrow"> @ </div>

                        <div class="diagram-node">
                            W
                            <small>特征 × 权重</small>
                        </div>

                        <div class="diagram-arrow"> = </div>

                        <div class="diagram-node">
                            y
                            <small>预测结果</small>
                        </div>

                    </div>
                    `
                ),

                callout(
                    "机器学习连接",

                    "你现在看到的 X @ W 并不是一个孤立的 NumPy 技巧。它是后面理解线性回归、神经网络和深度学习计算过程的重要基础。"
                ),

                practice(
                    "练习 100：手算一次矩阵乘法",

                    "创建两个形状兼容的二维数组，使用 @ 完成矩阵乘法，并观察输入和输出的 shape。"
                )
            ]
        );


py_14_06.outcomes = [
    "区分逐元素乘法与矩阵乘法",
    "使用 NumPy 完成符合维度规则的矩阵运算"
];


export default py_14_06;
