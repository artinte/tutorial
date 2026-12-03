/* =========================================================
   PYTHON QUICK START · CHAPTER 08 · LESSON 11
   解析 MNIST 文件头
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

export const py_08_11 = lesson(
            "py-08-11",

            "解析 MNIST 文件头",

            "使用 struct 读取 MNIST 的 IDX 文件头。",

            [

                paragraph(
                    "MNIST 的 IDX 文件使用固定格式。对于图像文件，我们首先需要读取文件头，然后得到图像数量、行数和列数。"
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

print("magic:", magic)
print("count:", count)
print("rows:", rows)
print("cols:", cols)`,
                    "读取 MNIST 图像文件头"
                ),

                paragraph(
                    "这里一次读取了 16 个字节，并按照 4 个无符号整数解释。"
                ),

                diagram(
                    "MNIST 图像文件头",
                    `
                    <div class="mnist-header">

                        <div class="mnist-header-item">
                            <strong>4 bytes</strong>
                            <span>Magic Number</span>
                        </div>

                        <div class="mnist-header-item">
                            <strong>4 bytes</strong>
                            <span>Image Count</span>
                        </div>

                        <div class="mnist-header-item">
                            <strong>4 bytes</strong>
                            <span>Rows</span>
                        </div>

                        <div class="mnist-header-item">
                            <strong>4 bytes</strong>
                            <span>Columns</span>
                        </div>

                        <div class="mnist-header-data">
                            ↓
                            <br>
                            Pixel Data
                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "当我们知道 rows 和 cols 后，就知道每张图片需要多少个像素字节。对于 28 × 28 图像，每张图片有 784 个像素。"
                ),

                code(
                    `rows = 28
cols = 28

pixels_per_image = rows * cols

print(pixels_per_image)`,
                    "计算单张图像大小"
                ),

                practice(
                    "练习 73：验证文件头",
                    "读取 MNIST 图像文件头，并检查 magic number、图像数量、rows 和 cols 是否符合预期。"
                ),

                practice(
                    "练习 74：解析标签文件头",
                    "按照同样的方法读取 MNIST 标签文件的 magic number 和标签数量。"
                ),

                thinking(
                    "为什么先读文件头？",
                    "因为程序必须先知道后面的数据应该如何解释。文件头就像数据文件自己的“说明书”。"
                )

            ]
        );

py_08_11.outcomes = [
    "使用 struct 读取 MNIST 文件头，并解析 magic number、样本数、行数和列数。",
    "校验文件头字段及预期值，发现格式不匹配或文件截断问题。"
];

export default py_08_11;
