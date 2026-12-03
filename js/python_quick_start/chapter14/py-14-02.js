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


export const py_14_02 = lesson(
            "py-14-02",

            "ndarray：真正理解 NumPy 的核心",

            "NumPy 的学习核心不是记住函数，而是理解 ndarray 是什么。",

            [

                code(
                    `import numpy as np


x = np.array([
    [1, 2, 3],
    [4, 5, 6]
])


print(x)

print("shape:", x.shape)
print("ndim:", x.ndim)
print("size:", x.size)
print("dtype:", x.dtype)`,
                    "观察二维数组"
                ),

                diagram(
                    "二维 ndarray",

                    `
                    <div class="diagram-table">

                        <div>1</div>
                        <div>2</div>
                        <div>3</div>

                        <div>4</div>
                        <div>5</div>
                        <div>6</div>

                    </div>
                    `,

                    "这个数组的 shape 是 (2, 3)，表示 2 行、3 列。"
                ),

                paragraph(
                    "在机器学习中，shape 是非常重要的概念。很多程序报错并不是因为算法错了，而是因为数据的 shape 不符合预期。"
                ),

                code(
                    `X = np.array([
    [18, 170],
    [20, 175],
    [25, 180]
])


print(X.shape)`,
                    "机器学习中的二维数据"
                ),

                paragraph(
                    "这里可以把每一行理解成一个样本，把每一列理解成一个特征。"
                ),

                diagram(
                    "机器学习中的 X",

                    `
                    <div class="diagram-table">

                        <div>年龄</div>
                        <div>身高</div>

                        <div>18</div>
                        <div>170</div>

                        <div>20</div>
                        <div>175</div>

                        <div>25</div>
                        <div>180</div>

                    </div>
                    `,

                    "3 个样本 × 2 个特征"
                ),

                callout(
                    "非常重要",

                    "以后进入机器学习，你会经常看到 X.shape、y.shape、batch.shape。现在理解 shape，后面的机器学习会轻松很多。"
                )
            ]
        );


py_14_02.outcomes = [
    "解释 ndarray 的维度、形状、元素数量和数据类型",
    "使用 shape、ndim、size 和 dtype 检查数组结构"
];


export default py_14_02;
