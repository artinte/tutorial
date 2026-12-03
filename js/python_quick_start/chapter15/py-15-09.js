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


export const py_15_09 = lesson(
            "py-15-09",

            "Python 与深度学习",

            "理解 Python 为什么成为深度学习的重要工具。",

            [

                paragraph(
                    "如果继续进入深度学习，Python 的作用会进一步发生变化。很多底层高性能计算由 C/C++、CUDA 等系统完成，而 Python 负责组织模型、数据和训练流程。"
                ),

                diagram(
                    "深度学习程序",

                    `
                    <div class="diagram-flow">

                        <div class="diagram-node">
                            Dataset
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            DataLoader
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Model
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Loss
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Optimizer
                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "你在第 11 章已经学习过 Iterator、Generator 和数据加载思想；第 14 章又学习了 NumPy、矩阵和 Loss 曲线。这些知识会在 PyTorch 中重新出现。"
                ),

                paragraph(
                    "如果继续深入，可以进一步学习 Dataset、DataLoader、Tensor、自动求导、神经网络、GPU、训练循环以及模型保存。"
                ),

                callout(
                    "推荐学习方向",

                    "如果你的目标是理解 AI 和深度学习，可以继续进入你的《深度学习基础教程》，从 PyTorch 和数据管道开始。"
                )
            ]
        );


py_15_09.outcomes = [
    "说明 Python 在深度学习开发中的作用",
    "识别 Tensor、Dataset、DataLoader 和训练循环等基础组成"
];


export default py_15_09;
