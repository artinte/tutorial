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


export const py_14_09 = lesson(
            "py-14-09",

            "布尔索引：像数据库查询一样筛选数据",

            "NumPy 不只是计算，还可以非常方便地筛选数据。",

            [

                code(
                    `import numpy as np


scores = np.array([
    55, 72, 91, 63, 88, 97
])


mask = scores >= 80

print(mask)

print(scores[mask])`,
                    "布尔索引"
                ),

                paragraph(
                    "mask 本身也是一个数组。它告诉 NumPy 每个位置是否满足条件。"
                ),

                code(
                    `X = np.array([
    [18, 170],
    [20, 175],
    [25, 180],
    [30, 165]
])


mask = X[:, 1] >= 170

print(X[mask])`,
                    "按照条件筛选样本"
                ),

                practice(
                    "练习 103：筛选数据",

                    "创建一个包含年龄和身高的数据集，只保留身高大于等于 170 的样本。"
                )
            ]
        );


py_14_09.outcomes = [
    "使用布尔表达式生成数组筛选条件",
    "通过布尔索引提取满足多个条件的数据"
];


export default py_14_09;
