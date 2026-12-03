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


export const py_15_08 = lesson(
            "py-15-08",

            "Python 与机器学习",

            "从“计算数据”进入“从数据学习”。",

            [

                paragraph(
                    "当你已经理解 NumPy、矩阵、X、y、Feature、Target 和可视化后，机器学习中的很多代码就不会显得突然。"
                ),

                diagram(
                    "机器学习路线",

                    `
                    <div class="diagram-flow">

                        <div class="diagram-node">
                            数据
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            清洗
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Feature
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Model
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Loss / Metric
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Evaluation
                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "传统机器学习通常可以从 Scikit-learn 开始。它提供了大量成熟的分类、回归、聚类、降维和模型评估工具。"
                ),

                paragraph(
                    "此时你真正需要学习的重点已经不再是 Python 语法，而是机器学习本身：数据如何表示、模型如何学习、如何评价模型以及如何避免数据泄漏和过拟合。"
                ),

                practice(
                    "下一步实践",

                    "使用一个真实数据集完成：读取数据 → 划分训练集和测试集 → 训练模型 → 预测 → 评价 → 可视化。"
                )
            ]
        );


py_15_08.outcomes = [
    "区分传统机器学习任务与深度学习任务的基本特点",
    "说明特征数据、模型训练和评估在机器学习流程中的位置"
];


export default py_15_08;
