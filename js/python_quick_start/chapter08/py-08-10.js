/* =========================================================
   PYTHON QUICK START · CHAPTER 08 · LESSON 10
   MNIST：第一次面对真实二进制数据集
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

export const py_08_10 = lesson(
            "py-08-10",

            "MNIST：第一次面对真实二进制数据集",

            "不依赖 NumPy、PyTorch 等第三方库，仅使用 Python 标准库解析 MNIST。",

            [

                paragraph(
                    "现在进入本章真正的挑战：MNIST。MNIST 是机器学习领域非常经典的手写数字数据集，但我们现在并不是要训练神经网络。"
                ),

                paragraph(
                    "我们的任务更基础，也更重要：理解一个真实数据集是怎样被保存的，并使用 Python 自己把它解析出来。"
                ),

                paragraph(
                    "MNIST 的图像文件和标签文件使用一种叫 IDX 的二进制格式。文件开头包含一些描述数据结构的信息，后面才是真正的数据。"
                ),

                diagram(
                    "MNIST 数据结构",
                    `
                    <div class="mnist-overview">

                        <div class="mnist-file-card">

                            <div class="mnist-file-title">
                                train-images.idx3-ubyte
                            </div>

                            <div class="mnist-file-content">
                                <div>Magic Number</div>
                                <div>Image Count</div>
                                <div>Rows</div>
                                <div>Columns</div>
                                <div class="pixel-area">
                                    Pixel Data...
                                </div>
                            </div>

                        </div>

                        <div class="mnist-link">↔</div>

                        <div class="mnist-file-card">

                            <div class="mnist-file-title">
                                train-labels.idx1-ubyte
                            </div>

                            <div class="mnist-file-content">
                                <div>Magic Number</div>
                                <div>Label Count</div>
                                <div class="pixel-area">
                                    Label Data...
                                </div>
                            </div>

                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "对于图像文件，文件头会告诉我们：有多少张图像、每张图像有多少行、多少列。之后就是大量像素值。"
                ),

                paragraph(
                    "对于标签文件，则包含标签数量以及每张图片对应的数字标签。"
                ),

                concepts([
                    "MNIST 图像通常表示为 28 × 28 像素",
                    "每个像素使用一个字节表示灰度值",
                    "标签表示对应的数字类别",
                    "数据不是 CSV，而是紧凑的二进制格式",
                    "解析必须遵守 IDX 文件格式"
                ]),

                callout(
                    "为什么这一节重要？",
                    "前面我们一直在学习“读取文件”。现在开始真正学习“理解文件格式”。这是从普通文件操作走向数据工程、图像处理和机器学习数据处理的重要一步。"
                ),

                practice(
                    "练习 72：寻找 MNIST 文件",
                    "准备 MNIST 的图像文件和标签文件。先不要写解析程序，只使用 rb 读取文件前几十个字节，观察文件开头。"
                )

            ]
        );

py_08_10.outcomes = [
    "说明 MNIST IDX 数据集包含的图像、标签及其二进制存储特点。",
    "根据数据集文件说明定位图像数据和标签数据的组成部分。"
];

export default py_08_10;
