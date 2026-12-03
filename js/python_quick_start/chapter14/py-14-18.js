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


export const py_14_18 = lesson(
            "py-14-18",

            "NumPy 到 Tensor：为什么深度学习又需要另一套数据结构？",

            "理解 NumPy ndarray 与深度学习 Tensor 之间的关系。",

            [

                paragraph(
                    "到了这里，你可能会产生一个问题：既然 NumPy 已经可以进行矩阵计算，为什么 PyTorch 还需要 Tensor？"
                ),

                paragraph(
                    "这是一个非常好的问题。NumPy 解决了科学计算中的大量数组问题，而深度学习框架需要进一步支持自动求导、GPU 加速、模型训练以及更完整的计算图体系。"
                ),

                diagram(
                    "数据结构的发展",

                    `
                    <div class="diagram-flow">

                        <div class="diagram-node">
                            Python List
                            <small>通用数据</small>
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            NumPy ndarray
                            <small>科学计算</small>
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            PyTorch Tensor
                            <small>深度学习</small>
                        </div>

                    </div>
                    `
                ),

                code(
                    `import numpy as np


x = np.array([
    [1, 2],
    [3, 4]
])


print(x.shape)`,
                    "NumPy 数据"
                ),

                code(
                    `import torch


x = torch.tensor([
    [1, 2],
    [3, 4]
])


print(x.shape)`,
                    "PyTorch Tensor",
                    "python"
                ),

                paragraph(
                    "两者在很多基本数组操作上有相似之处，但 PyTorch Tensor 进一步服务于深度学习训练。"
                ),

                callout(
                    "下一步",

                    "如果你准备继续学习机器学习和深度学习，现在已经具备了非常重要的一层基础：你知道数据是什么、shape 是什么、矩阵是什么、如何计算、如何观察数据，以及训练过程为什么需要可视化。"
                )
            ]
        );


py_14_18.outcomes = [
    "解释 NumPy ndarray 与深度学习 Tensor 的联系和区别",
    "识别从 CPU 数组进入张量计算时需要关注的数据类型与设备概念"
];


export default py_14_18;
