import {
    paragraph,
    code,
    practice,
    thinking,
    callout,
    concepts,
    checklist,
    diagram,
    lesson
} from "../../shared/content_blocks.js";


export const py_11_12 = lesson(
            "py-11-12",
            "数据预加载为什么重要？",
            "从 Python 迭代器理解深度学习训练中的数据瓶颈。",
            [

                paragraph(
                    "在训练神经网络时，GPU 可能非常擅长矩阵计算，但原始数据通常存储在磁盘、数据库或者网络存储中。"
                ),

                paragraph(
                    "如果每次模型准备计算时才开始读取文件、解码图片、处理文本，那么 GPU 可能需要等待数据准备完成。"
                ),

                diagram(
                    "没有数据预加载",
                    `
                    <div class="object-diagram">
                        <div class="diagram-row">
                            <div class="diagram-box">
                                <strong>读取数据</strong>
                                <span>等待</span>
                            </div>

                            <div class="diagram-box">
                                <strong>预处理</strong>
                                <span>等待</span>
                            </div>

                            <div class="diagram-box">
                                <strong>GPU</strong>
                                <span>等待</span>
                            </div>
                        </div>
                    `,
                    "数据处理太慢时，计算设备可能处于等待状态。"
                ),

                diagram(
                    "数据管道并行",
                    `
                    <div class="object-diagram">
                        <div class="diagram-row">
                            <div class="diagram-box">
                                <strong>Worker 1</strong>
                                <span>准备 Batch N+1</span>
                            </div>

                            <div class="diagram-box">
                                <strong>Worker 2</strong>
                                <span>准备 Batch N+2</span>
                            </div>

                            <div class="diagram-box">
                                <strong>GPU</strong>
                                <span>计算 Batch N</span>
                            </div>
                        </div>
                    `,
                    "数据准备和模型计算可以在一定程度上形成流水线。"
                ),

                paragraph(
                    "这就是为什么 DataLoader 提供了 num_workers 等机制。实际工程中还会涉及 pin_memory、prefetch、缓存、数据增强等更深入的优化问题。"
                ),

                paragraph(
                    "这些内容已经开始进入深度学习工程，而不只是 Python 基础。"
                ),

                callout(
                    "进一步学习",
                    "如果你想继续理解 Dataset、DataLoader、GPU、训练循环、CNN、Transformer、优化器以及完整的深度学习训练流程，可以继续阅读本课程的“深度学习基础教程”。"
                ),

                thinking(
                    "思考",
                    "如果模型每个 batch 只需要 20ms，而数据准备需要 100ms，那么真正的瓶颈在哪里？应该优先优化模型还是数据管道？"
                )
            ]
        );


py_11_12.outcomes = [
    "识别数据读取与预处理造成的训练瓶颈",
    "解释预加载、并行加载与内存占用之间的权衡"
];


export default py_11_12;
