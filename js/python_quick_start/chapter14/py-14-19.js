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


export const py_14_19 = lesson(
            "py-14-19",

            "本章总结：数据科学真正开始了",

            "把 NumPy 和 Matplotlib 放回整个 Python 学习体系中。",

            [

                diagram(
                    "Python → 数据科学 → 机器学习",

                    `
                    <div class="diagram-flow">

                        <div class="diagram-node">
                            Python
                            <small>程序设计</small>
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            NumPy
                            <small>数值计算</small>
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Matplotlib
                            <small>数据可视化</small>
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Machine Learning
                            <small>从数据学习</small>
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Deep Learning
                            <small>神经网络</small>
                        </div>

                    </div>
                    `
                ),

                checklist([
                    "理解 NumPy ndarray",
                    "理解 shape、ndim、size、dtype",
                    "能够创建 NumPy 数组",
                    "掌握一维和二维数组索引",
                    "掌握切片",
                    "理解向量化计算",
                    "理解矩阵乘法",
                    "理解 Broadcasting",
                    "掌握基本统计计算",
                    "能够使用布尔索引筛选数据",
                    "能够生成随机实验数据",
                    "能够使用 Matplotlib 绘图",
                    "能够使用散点图观察变量关系",
                    "能够使用直方图观察数据分布",
                    "能够绘制训练 Loss 曲线",
                    "理解机器学习中的 X 和 y",
                    "理解 Feature 与 Target",
                    "理解 NumPy 与 Tensor 的关系"
                ]),

                paragraph(
                    "从这里开始，Python 的学习方向会发生明显变化。前面的章节主要解决“如何写程序”，而接下来的机器学习内容开始解决另一个问题："
                ),

                callout(
                    "真正的问题",

                    "如果我们拥有大量数据，能不能让程序自己从数据中找到规律？"
                ),

                paragraph(
                    "这就是机器学习真正要解决的问题。"
                ),

                paragraph(
                    "如果你准备继续深入，可以进一步学习 Pandas 数据分析，然后进入机器学习基础；如果目标是深度学习，则可以继续学习 PyTorch、Dataset、DataLoader、训练循环、神经网络和 GPU 计算。"
                )
            ]
        );


py_14_19.outcomes = [
    "总结 NumPy 数值计算与数据可视化的核心能力",
    "规划从 NumPy 进入 Pandas、机器学习或 PyTorch 的下一步学习路径"
];


export default py_14_19;
