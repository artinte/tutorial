/* =========================================================
   PYTHON QUICK START · CHAPTER 08 · LESSON 14
   读取 MNIST 标签并建立图像—标签关系
========================================================= */

import {
    paragraph,
    heading,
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

export const py_08_14 = lesson(
            "py-08-14",

            "读取 MNIST 标签并建立图像—标签关系",

            "理解数据集为什么通常由多个文件共同组成。",

            [

                paragraph(
                    "一张 MNIST 图片只有像素数据。要知道它代表哪个数字，还需要标签文件。"
                ),

                code(
                    `import struct

with open(
    "train-labels-idx1-ubyte",
    "rb"
) as file:

    magic, count = struct.unpack(
        ">II",
        file.read(8)
    )

    labels = file.read(count)

print("标签数量：", count)
print("前 10 个标签：", list(labels[:10]))`,
                    "读取 MNIST 标签"
                ),

                paragraph(
                    "现在可以把第 0 张图片和第 0 个标签配对，第 1 张图片和第 1 个标签配对，以此类推。"
                ),

                diagram(
                    "MNIST 图像与标签",
                    `
                    <div class="mnist-pairing">

                        <div class="mnist-sample">
                            <strong>Image 0</strong>
                            <span>28 × 28 pixels</span>
                        </div>

                        <div class="pair-arrow">→</div>

                        <div class="mnist-label">
                            <strong>Label 0</strong>
                            <span>7</span>
                        </div>

                        <div class="mnist-sample">
                            <strong>Image 1</strong>
                            <span>28 × 28 pixels</span>
                        </div>

                        <div class="pair-arrow">→</div>

                        <div class="mnist-label">
                            <strong>Label 1</strong>
                            <span>2</span>
                        </div>

                        <div class="mnist-sample">
                            <strong>Image 2</strong>
                            <span>28 × 28 pixels</span>
                        </div>

                        <div class="pair-arrow">→</div>

                        <div class="mnist-label">
                            <strong>Label 2</strong>
                            <span>1</span>
                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "这就是数据集最基本的思想：数据本身和描述数据的数据往往需要对应起来。"
                ),

                practice(
                    "练习 78：检查对应关系",
                    "读取第一张图片和第一张标签，打印图片的 ASCII 图像，并在顶部打印它对应的标签。"
                ),

                practice(
                    "练习 79：统计标签",
                    "统计 MNIST 数据集中数字 0 到 9 分别出现了多少次。可以使用前面学过的 Counter。"
                ),

                concepts([
                    "图像文件：保存输入数据",
                    "标签文件：保存目标类别",
                    "相同索引：表示同一个样本",
                    "数据集通常由多个互相对应的数据组成"
                ])

            ]
        );

py_08_14.outcomes = [
    "解析 MNIST 标签文件，并将每张图片与相同索引的标签正确对应。",
    "统计标签分布，并验证图像数量与标签数量的一致性。"
];

export default py_08_14;
