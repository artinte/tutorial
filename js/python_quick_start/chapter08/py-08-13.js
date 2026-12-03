/* =========================================================
   PYTHON QUICK START · CHAPTER 08 · LESSON 13
   把 MNIST 图像打印到终端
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

export const py_08_13 = lesson(
            "py-08-13",

            "把 MNIST 图像打印到终端",

            "不用任何图像库，直接把像素数据转换成 ASCII 图像。",

            [

                paragraph(
                    "现在我们已经获得了一张 28 × 28 的像素数组。即使没有 Pillow、NumPy 等第三方库，我们也可以把它可视化。"
                ),

                paragraph(
                    "最简单的方法是把像素灰度值映射成字符。例如接近 0 的像素显示为空格，较亮的像素显示为 #。"
                ),

                code(
                    `def pixel_to_char(value):
    if value < 50:
        return " "
    if value < 100:
        return "."
    if value < 150:
        return "*"
    if value < 200:
        return "O"

    return "#"


for row in image:
    line = "".join(
        pixel_to_char(pixel)
        for pixel in row
    )

    print(line)`,
                    "ASCII 图像"
                ),

                diagram(
                    "像素 → 字符",
                    `
                    <div class="ascii-scale">

                        <div class="ascii-scale-item">
                            <span>0</span>
                            <strong>空白</strong>
                        </div>

                        <div class="ascii-scale-item">
                            <span>50</span>
                            <strong>.</strong>
                        </div>

                        <div class="ascii-scale-item">
                            <span>100</span>
                            <strong>*</strong>
                        </div>

                        <div class="ascii-scale-item">
                            <span>150</span>
                            <strong>O</strong>
                        </div>

                        <div class="ascii-scale-item">
                            <span>255</span>
                            <strong>#</strong>
                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "这一步非常有意义：我们没有使用任何机器学习框架，也没有使用图像处理库，只通过 Python 的基础数据结构、循环和文件解析，就把原始二进制数据变成了人可以观察的图像。"
                ),

                practice(
                    "练习 76：改进 ASCII 图像",
                    "调整字符映射，让 MNIST 手写数字显示得更加清晰。"
                ),

                practice(
                    "练习 77：打印多张图片",
                    "连续读取前 5 张 MNIST 图片，并依次打印出来。"
                ),

                thinking(
                    "机器看到的数字是什么？",
                    "对程序而言，它并不是“数字 7 的图片”，而只是一个 28 × 28 的数值矩阵。真正的识别需要进一步建立数据和类别之间的关系。"
                )

            ]
        );

py_08_13.outcomes = [
    "将二维像素值转换为终端可读的 ASCII 灰度图。",
    "调整字符映射和输出格式，直观检查解析出的图像内容。"
];

export default py_08_13;
