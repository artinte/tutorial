/* =========================================================
   PYTHON QUICK START · CHAPTER 08 · LESSON 12
   纯 Python 解析一张 MNIST 图片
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

export const py_08_12 = lesson(
            "py-08-12",

            "纯 Python 解析一张 MNIST 图片",

            "把原始像素 bytes 转换成 Python 中可以处理的图像数据。",

            [

                paragraph(
                    "现在我们已经知道图像文件的结构。接下来读取一张图片：先读取 784 个像素字节，再把它们转换成二维的 28 × 28 数据。"
                ),

                code(
                    `import struct

with open(
    "train-images-idx3-ubyte",
    "rb"
) as file:

    magic, count, rows, cols = struct.unpack(
        ">IIII",
        file.read(16)
    )

    pixels = file.read(rows * cols)

print("图片数量：", count)
print("尺寸：", rows, "x", cols)
print("像素数量：", len(pixels))`,
                    "读取第一张图片"
                ),

                paragraph(
                    "pixels 本身是 bytes。它里面的每一个元素都对应一个像素的灰度值。我们可以进一步把它转换成二维列表。"
                ),

                code(
                    `image = [
    list(
        pixels[row * cols:(row + 1) * cols]
    )
    for row in range(rows)
]

print(len(image))
print(len(image[0]))`,
                    "bytes → 二维像素数组"
                ),

                diagram(
                    "28 × 28 MNIST 图像",
                    `
                    <div class="mnist-grid">

                        <div class="mnist-grid-label">
                            28 columns
                        </div>

                        <div class="mnist-pixel-grid">
                            ${Array.from(
                        { length: 196 },
                        (_, i) => {
                            const value =
                                (i % 17 === 0 ||
                                    i % 23 === 0 ||
                                    i > 70 && i < 125)
                                    ? "1"
                                    : "0";

                            return `
                                        <span class="mnist-pixel">
                                            ${value}
                                        </span>
                                    `;
                        }
                    ).join("")}
                        </div>

                        <div class="mnist-grid-label">
                            28 rows × 28 columns = 784 pixels
                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "这里发生了一个非常重要的数据转换：磁盘上的 bytes → Python 数据结构。之后的程序就不必再关心文件格式，而可以直接处理 image 这个二维结构。"
                ),

                concepts([
                    "原始数据：bytes",
                    "解析结果：二维 list",
                    "每个元素：一个像素值",
                    "一张 MNIST 图片：28 × 28 = 784 个像素"
                ]),

                practice(
                    "练习 75：读取第 N 张图片",
                    "修改程序，让它能够跳过前面的图片，读取指定编号的 MNIST 图像。"
                )

            ]
        );

py_08_12.outcomes = [
    "读取 MNIST 图像像素字节，并将其转换为二维 Python 列表。",
    "根据图像行列数计算每张图片的字节偏移和像素位置。"
];

export default py_08_12;
