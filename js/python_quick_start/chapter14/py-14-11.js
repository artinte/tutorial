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


export const py_14_11 = lesson(
            "py-14-11",

            "从数据到图：为什么需要 Matplotlib？",

            "数字可以告诉你结果，但图形往往能让你直接看到数据的结构。",

            [

                paragraph(
                    "如果一个数据集中有 10,000 个数字，仅仅 print 出来几乎没有意义。我们需要一种方式把数据转换成可以观察的视觉结构。"
                ),

                code(
                    `import matplotlib.pyplot as plt


x = [1, 2, 3, 4, 5]

y = [2, 4, 3, 7, 8]


plt.plot(x, y)

plt.show()`,
                    "第一张折线图"
                ),

                paragraph(
                    "Matplotlib 的核心思想并不复杂：准备数据 → 创建图形 → 添加信息 → 显示或保存。"
                ),

                diagram(
                    "数据可视化流程",

                    `
                    <div class="diagram-flow">

                        <div class="diagram-node">
                            数据
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Figure
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            Axes
                        </div>

                        <div class="diagram-arrow">→</div>

                        <div class="diagram-node">
                            图表
                        </div>

                    </div>
                    `
                )
            ]
        );


py_14_11.outcomes = [
    "说明可视化如何帮助理解数据结构与变量关系",
    "根据数据类型选择合适的图表表达方式"
];


export default py_14_11;
