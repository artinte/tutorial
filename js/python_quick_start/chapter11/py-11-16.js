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


export const py_11_16 = lesson(
            "py-11-16",
            "从 Python 数据处理进入深度学习",
            "总结本章，并把 Python 基础连接到后续的深度学习学习路径。",
            [

                paragraph(
                    "到这里，我们已经从最简单的列表推导式，一路走到了生成器、数据管道和 PyTorch DataLoader。看起来知识跨度很大，但它们实际上围绕着同一个问题：如何处理数据。"
                ),

                diagram(
                    "本章知识地图",
                    `
                    <div class="object-diagram">
                        <div class="diagram-box">
                            <strong>Comprehension</strong>
                            <span>转换数据</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>Iterable</strong>
                            <span>遍历数据</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>Iterator</strong>
                            <span>逐个获取</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>Generator</strong>
                            <span>按需产生</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>Data Pipeline</strong>
                            <span>连续处理</span>
                        </div>

                        <div class="diagram-arrow">↓</div>

                        <div class="diagram-box">
                            <strong>Dataset / DataLoader</strong>
                            <span>深度学习数据加载</span>
                        </div>
                    </div>
                    `,
                    "从 Python 基础走向真实数据工程。"
                ),

                concepts([
                    "推导式解决简洁的数据转换问题",
                    "enumerate 和 zip 让遍历更加清晰",
                    "Iterable 描述一个可以被遍历的数据源",
                    "Iterator 负责逐个提供数据",
                    "Generator 用 yield 实现按需产生数据",
                    "数据管道把多个处理阶段连接起来",
                    "Dataset 描述深度学习中的样本集合",
                    "DataLoader 把样本组织成训练需要的 batch",
                    "训练循环不断消费这些 batch"
                ]),

                callout(
                    "一个非常重要的认识",
                    "当你看到深度学习代码中的 for batch in dataloader 时，不要把它当成一个神秘的框架语法。它背后依然是 Python 的迭代思想。"
                ),

                paragraph(
                    "而在真实的深度学习项目中，模型本身往往只是整个系统的一部分。数据读取、清洗、预处理、数据增强、batch、采样、缓存、GPU 数据传输以及训练监控，同样非常重要。"
                ),

                paragraph(
                    "如果你已经理解了本章的数据处理思想，那么继续学习深度学习时，就不会只停留在“调用一个模型函数”这一层，而能够进一步理解训练系统为什么这样组织。"
                ),

                callout(
                    "继续学习：深度学习基础",
                    "接下来可以进入“深度学习基础教程”，进一步学习 Tensor、神经网络、反向传播、损失函数、优化器、CNN、Transformer、Dataset、DataLoader、GPU 训练以及完整的深度学习项目。"
                ),

                checklist([
                    "我理解什么是 Pythonic 数据处理",
                    "我会使用 list comprehension",
                    "我会使用 dict / set comprehension",
                    "我理解 enumerate 和 zip",
                    "我理解 any、all 和 sorted",
                    "我知道 iterable 和 iterator 的区别",
                    "我理解 iter() 和 next()",
                    "我理解 yield",
                    "我理解 generator 的惰性计算",
                    "我能设计简单的数据管道",
                    "我理解 batch 的意义",
                    "我理解 Dataset 的基本职责",
                    "我理解 DataLoader 的基本职责",
                    "我知道 shuffle 和 batch_size 是做什么的",
                    "我理解数据加载可能成为训练瓶颈",
                    "我能够读懂一个基本的 PyTorch 训练循环"
                ]),

                paragraph(
                    "下一章将进入更可靠的 Python 工程实践：测试、类型标注、代码质量以及如何让越来越大的 Python 程序保持可维护。"
                )
            ]
        );


py_11_16.outcomes = [
    "梳理 Python 数据处理与深度学习数据加载的联系",
    "制定继续学习 Dataset、DataLoader 和训练流程的路径"
];


export default py_11_16;
