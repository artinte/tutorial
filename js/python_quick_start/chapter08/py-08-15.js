/* =========================================================
   PYTHON QUICK START · CHAPTER 08 · LESSON 15
   综合项目：自己写一个 MNIST 数据读取器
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

export const py_08_15 = lesson(
            "py-08-15",

            "综合项目：自己写一个 MNIST 数据读取器",

            "把文件、bytes、struct、循环、列表、Counter 和 JSON 全部组合起来。",

            [

                paragraph(
                    "现在完成本章真正的综合项目：不使用 NumPy、Pillow、PyTorch 等第三方库，只使用 Python 本身提供的能力，写一个最小 MNIST 数据读取器。"
                ),

                paragraph(
                    "它至少应该能够：读取图像文件、读取标签文件、验证文件头、获得图片数量、读取指定图片、获得标签，并生成统计报告。"
                ),

                diagram(
                    "MNIST Reader",
                    `
                    <div class="mnist-reader">

                        <div class="reader-file">
                            <strong>IDX 文件</strong>
                            <span>原始 bytes</span>
                        </div>

                        <div class="reader-arrow">↓</div>

                        <div class="reader-stage">
                            <strong>struct</strong>
                            <span>解析文件头</span>
                        </div>

                        <div class="reader-arrow">↓</div>

                        <div class="reader-stage">
                            <strong>bytes</strong>
                            <span>读取原始数据</span>
                        </div>

                        <div class="reader-arrow">↓</div>

                        <div class="reader-stage">
                            <strong>Python 数据结构</strong>
                            <span>list / int</span>
                        </div>

                        <div class="reader-arrow">↓</div>

                        <div class="reader-result">
                            <strong>图像 + 标签</strong>
                            <span>可以被程序使用</span>
                        </div>

                    </div>
                    `
                ),

                code(
                    `import struct
from collections import Counter


def read_images(path):

    with open(path, "rb") as file:

        magic, count, rows, cols = struct.unpack(
            ">IIII",
            file.read(16)
        )

        images = []

        for _ in range(count):

            pixels = file.read(rows * cols)

            if len(pixels) != rows * cols:
                raise ValueError(
                    "图像数据不完整"
                )

            image = [
                list(
                    pixels[
                        row * cols:
                        (row + 1) * cols
                    ]
                )
                for row in range(rows)
            ]

            images.append(image)

        return {
            "magic": magic,
            "count": count,
            "rows": rows,
            "cols": cols,
            "images": images
        }


def read_labels(path):

    with open(path, "rb") as file:

        magic, count = struct.unpack(
            ">II",
            file.read(8)
        )

        labels = file.read(count)

        if len(labels) != count:
            raise ValueError(
                "标签数据不完整"
            )

        return {
            "magic": magic,
            "count": count,
            "labels": list(labels)
        }


print("MNIST Reader")`,
                    "MNIST 数据读取器"
                ),

                paragraph(
                    "上面的代码还可以继续完善。例如加入 magic number 检查、只读取指定图片、避免一次性加载全部图片、生成 JSON 统计报告等。"
                ),

                practice(
                    "练习 80：验证 Magic Number",
                    "增加检查逻辑，如果 MNIST 图像文件的 magic number 不正确，就抛出 ValueError。"
                ),

                practice(
                    "练习 81：读取指定图片",
                    "让读取器支持 image_index 参数，只读取指定编号的图片，而不是一次加载整个数据集。"
                ),

                practice(
                    "练习 82：标签统计",
                    "使用 Counter 统计 0～9 每个数字出现的次数。"
                ),

                practice(
                    "练习 83：生成数据报告",
                    "使用 JSON 保存一份 MNIST 数据报告，包括样本数量、图片尺寸、标签分布和生成时间。"
                ),

                practice(
                    "练习 84：ASCII 浏览器",
                    "制作一个简单的 MNIST 浏览器，通过 image_index 查看不同图片，并在终端打印 ASCII 图像和对应标签。"
                ),

                practice(
                    "练习 85：进一步优化",
                    "不要一次把全部 MNIST 图片加载到内存。设计一个按索引读取图片的方法，只读取需要的那一张。"
                ),

                checklist([
                    "我知道变量和文件的区别",
                    "我会使用 with open() 读取和写入文件",
                    "我理解 r、w、a、rb 等文件模式",
                    "我理解 str 和 bytes 的区别",
                    "我理解 UTF-8 编码的基本概念",
                    "我会使用 json 保存结构化数据",
                    "我会使用 csv 处理表格数据",
                    "我会使用 pathlib 自动扫描文件",
                    "我知道什么是二进制文件",
                    "我理解 struct 的基本用途",
                    "我知道文件格式本质上是一套数据解释规则",
                    "我可以读取 MNIST IDX 文件头",
                    "我可以把 MNIST 像素数据转换成 Python 数据结构",
                    "我可以把像素打印成 ASCII 图像",
                    "我理解图像与标签之间的对应关系",
                    "我能够组合多个标准库完成真实数据解析"
                ]),

                callout(
                    "这一章真正学到的是什么？",
                    "不是 open()、json.load() 或 struct.unpack() 这些函数本身，而是第一次完整经历了“文件 → 原始字节 → 文件格式 → 解析 → Python 数据结构 → 数据分析”的全过程。"
                ),

                note(
                    "下一章",
                    "下一章进入异常处理与调试。因为真实数据永远不会完美：文件可能不存在、数据可能损坏、格式可能错误。程序必须学会发现问题、报告问题，并在可控的情况下处理问题。"
                )

            ]
        );

py_08_15.outcomes = [
    "组合 pathlib、struct、json 和 collections 等模块实现 MNIST 数据读取器。",
    "加入文件头校验、按索引读取、标签统计和 JSON 报告等功能。"
];

export default py_08_15;
