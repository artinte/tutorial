/* =========================================================
   PYTHON QUICK START · CHAPTER 08 · LESSON 08
   二进制文件：文件不一定是文本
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

export const py_08_08 = lesson(
            "py-08-08",

            "二进制文件：文件不一定是文本",

            "从文本文件进入真正的二进制数据，为 MNIST 做准备。",

            [

                paragraph(
                    "到目前为止，我们接触的大多数文件都是可以直接打开阅读的文本。但是图片、音频、视频、压缩包以及很多数据集都不是普通文本。"
                ),

                paragraph(
                    "这些文件通常以二进制格式保存。Python 可以使用 rb 模式读取原始字节。"
                ),

                code(
                    `with open("data.bin", "rb") as file:
    data = file.read(16)

print(data)
print(type(data))
print(len(data))`,
                    "读取二进制数据"
                ),

                diagram(
                    "文本文件与二进制文件",
                    `
                    <div class="binary-vs-text">

                        <div class="binary-column">

                            <div class="binary-title">
                                文本文件
                            </div>

                            <div class="binary-example">
                                hello<br>
                                Python<br>
                                123
                            </div>

                            <div class="binary-description">
                                可以按照字符解释
                            </div>

                        </div>

                        <div class="binary-column highlight">

                            <div class="binary-title">
                                二进制文件
                            </div>

                            <div class="binary-bytes">
                                00 00 08 03<br>
                                00 00 00 01<br>
                                28 00 28 00
                            </div>

                            <div class="binary-description">
                                必须按照文件格式解释
                            </div>

                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "二进制文件并不是“没有意义的 0 和 1”。它通常有自己的格式规范。例如某些字节表示版本，某些字节表示长度，后面的字节表示真正的数据。"
                ),

                callout(
                    "关键思想",
                    "解析二进制文件，本质上就是：按照文件格式的规定，把一串 bytes 解释成数字、文本、数组或其他数据结构。"
                ),

                concepts([
                    "rb：二进制读取",
                    "wb：二进制写入",
                    "bytes：字节序列",
                    "二进制格式：规定字节应该如何解释",
                    "解析：按照格式把 bytes 转换成有意义的数据"
                ]),

                practice(
                    "练习 70：观察二进制",
                    "创建一个简单的二进制文件，读取其中的 bytes，并观察不同整数对应的字节表示。"
                )

            ]
        );

py_08_08.outcomes = [
    "区分文本文件与二进制文件，并使用 rb/wb 模式读取和写入 bytes。",
    "解释为什么图片、压缩包等数据不能直接按普通文本解码。"
];

export default py_08_08;
