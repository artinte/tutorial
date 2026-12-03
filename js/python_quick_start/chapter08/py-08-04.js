/* =========================================================
   PYTHON QUICK START · CHAPTER 08 · LESSON 04
   文本编码：字符到底是什么？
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

export const py_08_04 = lesson(
            "py-08-04",

            "文本编码：字符到底是什么？",

            "理解 UTF-8、bytes 和 str，为后面的二进制数据解析打基础。",

            [

                paragraph(
                    "当我们写下“Python”“你好”“你好世界”时，计算机最终保存的并不是抽象的汉字，而是一串字节。编码负责规定字符如何转换成字节。"
                ),

                diagram(
                    "字符串与字节",
                    `
                    <div class="encoding-diagram">

                        <div class="encoding-box">
                            <strong>Python 字符串</strong>
                            <span>"你好"</span>
                            <small>str</small>
                        </div>

                        <div class="encoding-arrow">↓ encode()</div>

                        <div class="encoding-box highlight">
                            <strong>字节</strong>
                            <span>bytes</span>
                            <small>计算机保存的数据</small>
                        </div>

                        <div class="encoding-arrow">↑ decode()</div>

                        <div class="encoding-box">
                            <strong>Python 字符串</strong>
                            <span>"你好"</span>
                            <small>str</small>
                        </div>

                    </div>
                    `
                ),

                code(
                    `text = "你好，Python"

data = text.encode("utf-8")

print(data)
print(type(data))`,
                    "字符串编码成 bytes"
                ),

                code(
                    `data = "你好".encode("utf-8")

text = data.decode("utf-8")

print(text)`,
                    "bytes 解码成字符串"
                ),

                paragraph(
                    "这一区别非常重要：str 是文本，bytes 是字节序列。文本文件通常需要编码和解码，而二进制文件则通常直接处理 bytes。"
                ),

                concepts([
                    "str：Python 中的文本",
                    "bytes：字节序列",
                    "encode：str → bytes",
                    "decode：bytes → str",
                    "UTF-8：现代程序中非常常见的文本编码"
                ]),

                callout(
                    "为什么现在学习编码？",
                    "因为下一步我们将读取 MNIST。MNIST 不是文本文件，而是二进制数据。理解 str 与 bytes 的区别后，解析二进制文件会容易很多。"
                ),

                practice(
                    "练习 63：观察字节",
                    "分别对英文和中文字符串使用 UTF-8 编码，观察它们产生的 bytes 有什么区别。"
                )

            ]
        );

py_08_04.outcomes = [
    "解释文本、字符、字节和编码之间的关系。",
    "使用 UTF-8 等明确编码读取和写入文本，并定位常见解码问题。"
];

export default py_08_04;
