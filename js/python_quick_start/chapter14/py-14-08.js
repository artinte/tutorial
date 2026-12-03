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


export const py_14_08 = lesson(
            "py-14-08",

            "统计：从数组中获得信息",

            "机器学习之前，必须先学会观察数据。",

            [

                code(
                    `import numpy as np


scores = np.array([
    72, 85, 91, 68, 94, 88
])


print("mean:", scores.mean())
print("max:", scores.max())
print("min:", scores.min())
print("std:", scores.std())
print("sum:", scores.sum())`,
                    "基本统计"
                ),

                paragraph(
                    "NumPy 可以沿着指定 axis 进行统计。理解 axis 对后面的机器学习和数据处理非常重要。"
                ),

                code(
                    `X = np.array([
    [10, 20],
    [20, 30],
    [30, 40]
])


print(X.mean(axis=0))

print(X.mean(axis=1))`,
                    "axis"
                ),

                diagram(
                    "axis 的直觉",

                    `
                    <div class="diagram-grid">

                        <div class="diagram-node">
                            axis=0
                            <small>按列统计</small>
                        </div>

                        <div class="diagram-node">
                            axis=1
                            <small>按行统计</small>
                        </div>

                    </div>
                    `
                ),

                practice(
                    "练习 102：分析特征",

                    "创建一个“样本 × 特征”的数组，分别计算每个特征的平均值和每个样本的平均值。"
                )
            ]
        );


py_14_08.outcomes = [
    "使用 NumPy 计算均值、总和、最值和标准差",
    "指定 axis 对二维数据按行或列进行统计"
];


export default py_14_08;
