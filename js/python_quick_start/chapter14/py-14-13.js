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


export const py_14_13 = lesson(
            "py-14-13",

            "用 Matplotlib 观察数据分布",

            "进入机器学习之前，先学会问数据问题。",

            [

                code(
                    `import numpy as np
import matplotlib.pyplot as plt


rng = np.random.default_rng(42)


scores = rng.normal(
    75,
    10,
    1000
)


plt.hist(
    scores,
    bins=30
)

plt.xlabel("Score")

plt.ylabel("Count")

plt.title("Score Distribution")

plt.show()`,
                    "直方图"
                ),

                paragraph(
                    "直方图可以帮助我们观察数据集中在哪里、是否分散、是否存在异常值，以及数据大致呈现什么分布。"
                ),

                thinking(
                    "数据科学思维",

                    "如果两个机器学习模型准确率都是 90%，但一个模型的错误集中在少数样本上，另一个模型的错误平均分布，你觉得它们真的完全一样吗？"
                ),

                practice(
                    "练习 106：观察数据分布",

                    "生成一组随机数据，分别使用不同均值和标准差生成两个分布，并画出直方图进行比较。"
                )
            ]
        );


py_14_13.outcomes = [
    "使用直方图观察数据的分布形态",
    "根据图表识别集中趋势、离散程度和异常值线索"
];


export default py_14_13;
