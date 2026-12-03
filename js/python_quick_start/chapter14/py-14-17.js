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


export const py_14_17 = lesson(
            "py-14-17",

            "综合项目：用 NumPy 实现一个简单的线性模型",

            "不要急着使用机器学习框架。先用 NumPy 理解一个最简单模型到底在计算什么。",

            [

                paragraph(
                    "我们已经知道 X、y、矩阵乘法和可视化。现在把它们组合起来。"
                ),

                paragraph(
                    "假设我们希望建立一个最简单的模型："
                ),

                code(
                    `y = X * w + b`,
                    "线性模型"
                ),

                paragraph(
                    "其中 w 是权重，b 是偏置。我们暂时不使用 sklearn 或 PyTorch，而是直接使用 NumPy 进行预测。"
                ),

                code(
                    `import numpy as np


X = np.array([
    1,
    2,
    3,
    4,
    5
])


y = np.array([
    3,
    5,
    7,
    9,
    11
])


w = 2

b = 1


prediction = X * w + b


print(prediction)`,
                    "线性模型预测"
                ),

                paragraph(
                    "现在模型实际上已经可以产生预测了。下一步的问题就是：如果 w 和 b 一开始不知道，如何自动找到它们？"
                ),

                thinking(
                    "机器学习真正的问题",

                    "如果程序不知道正确的 w 和 b，我们能不能定义一个“错误有多大”的指标，然后不断调整 w 和 b，让错误越来越小？"
                ),

                diagram(
                    "从 NumPy 进入机器学习",

                    `
                    <div class="diagram-flow">

                        <div class="diagram-node">
                            X
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            模型
                            <small>w, b</small>
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            prediction
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Loss
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            调整参数
                        </div>

                    </div>
                    `
                ),

                practice(
                    "项目练习 110：NumPy 线性回归实验",

                    "使用 NumPy 构造一组带噪声的线性数据，手动尝试不同的 w 和 b，计算预测误差，并使用 Matplotlib 绘制真实数据和预测直线。"
                )
            ]
        );


py_14_17.outcomes = [
    "使用 NumPy 实现简单线性模型的预测计算",
    "计算模型误差并通过数值更新观察参数变化"
];


export default py_14_17;
