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


export const py_14_12 = lesson(
            "py-14-12",

            "Matplotlib：折线图、散点图与柱状图",

            "掌握机器学习前最常用的几种可视化方式。",

            [

                code(
                    `import matplotlib.pyplot as plt


x = [1, 2, 3, 4, 5]

y = [2, 5, 3, 8, 7]


plt.plot(
    x,
    y,
    marker="o"
)

plt.xlabel("Epoch")

plt.ylabel("Loss")

plt.title("Training Loss")

plt.show()`,
                    "折线图"
                ),

                code(
                    `import numpy as np
import matplotlib.pyplot as plt


rng = np.random.default_rng(42)


x = rng.normal(
    0,
    1,
    100
)

y = rng.normal(
    0,
    1,
    100
)


plt.scatter(x, y)

plt.xlabel("Feature 1")

plt.ylabel("Feature 2")

plt.title("Scatter Plot")

plt.show()`,
                    "散点图"
                ),

                code(
                    `import matplotlib.pyplot as plt


labels = [
    "A",
    "B",
    "C",
    "D"
]

values = [
    82,
    91,
    73,
    88
]


plt.bar(
    labels,
    values
)

plt.ylabel("Score")

plt.title("Scores")

plt.show()`,
                    "柱状图"
                ),

                concepts([
                    "折线图：观察变化趋势",
                    "散点图：观察两个变量之间的关系",
                    "柱状图：比较不同类别",
                    "直方图：观察数值分布"
                ]),

                practice(
                    "练习 105：选择合适的图",

                    "给定一组成绩、一天中的温度变化和两个特征的数据，分别选择最合适的图表进行可视化。"
                )
            ]
        );


py_14_12.outcomes = [
    "使用 Matplotlib 绘制折线图、散点图和柱状图",
    "为图表添加标题、坐标轴标签和图例"
];


export default py_14_12;
