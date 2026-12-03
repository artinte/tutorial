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


export const py_14_10 = lesson(
            "py-14-10",

            "随机数：机器学习中的数据从哪里来？",

            "理解 NumPy 随机数，并用它生成实验数据。",

            [

                code(
                    `import numpy as np


rng = np.random.default_rng(42)


print(
    rng.random(5)
)

print(
    rng.integers(
        0,
        10,
        size=10
    )
)`,
                    "NumPy 随机数"
                ),

                paragraph(
                    "这里使用 default_rng() 创建随机数生成器，并显式指定 seed。固定 seed 可以让实验结果具有可重复性。"
                ),

                code(
                    `rng = np.random.default_rng(42)


X = rng.normal(
    loc=0,
    scale=1,
    size=(100, 2)
)


print(X.shape)

print(X[:5])`,
                    "生成实验数据"
                ),

                concepts([
                    "随机数据可以用于测试算法",
                    "seed 可以让实验可重复",
                    "normal distribution 是机器学习中常见的数据分布",
                    "随机数生成是实验和模拟的重要工具"
                ]),

                practice(
                    "练习 104：生成一个数据集",

                    "生成 1000 个二维随机样本，并计算两个特征的平均值和标准差。"
                )
            ]
        );


py_14_10.outcomes = [
    "使用 NumPy 随机数生成器创建可复现实验数据",
    "通过随机种子控制实验数据的重复生成"
];


export default py_14_10;
