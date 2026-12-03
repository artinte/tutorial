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


export const py_14_14 = lesson(
            "py-14-14",

            "用 NumPy + Matplotlib 做一次完整数据分析",

            "第一次把数值计算和可视化组合起来。",

            [

                paragraph(
                    "现在不再分别练习 NumPy 和 Matplotlib，而是完成一次完整的数据分析流程。"
                ),

                code(
                    `import numpy as np
import matplotlib.pyplot as plt


rng = np.random.default_rng(42)


hours = rng.uniform(
    1,
    10,
    100
)


noise = rng.normal(
    0,
    5,
    100
)


scores = (
    hours * 8
    + noise
)


print(
    "平均学习时间:",
    hours.mean()
)

print(
    "平均成绩:",
    scores.mean()
)`,
                    "生成实验数据"
                ),

                code(
                    `plt.scatter(
    hours,
    scores
)

plt.xlabel(
    "Study Hours"
)

plt.ylabel(
    "Score"
)

plt.title(
    "Study Hours vs Score"
)

plt.show()`,
                    "观察变量关系"
                ),

                paragraph(
                    "现在我们已经完成了一个最简单的数据科学流程：生成数据 → 统计数据 → 可视化数据 → 观察变量之间的关系。"
                ),

                thinking(
                    "继续思考",

                    "从散点图中，你能不能判断学习时间和成绩之间是否存在关系？如果存在，这种关系能不能用一个数学模型描述？"
                ),

                callout(
                    "机器学习入口",

                    "这个问题已经非常接近机器学习：如果我们知道输入 X 和结果 y，能不能让程序自动学习 X 与 y 之间的关系？"
                ),

                practice(
                    "练习 107：寻找数据关系",

                    "生成两个具有不同关系的数据集，例如线性关系和随机关系，并分别画出散点图。观察它们有什么区别。"
                )
            ]
        );


py_14_14.outcomes = [
    "组合 NumPy 与 Matplotlib 完成数据读取、分析和可视化",
    "将分析过程组织为可重复执行的数据分析步骤"
];


export default py_14_14;
