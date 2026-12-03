/* =========================================================
   PYTHON QUICK START · CHAPTER 08 · LESSON 09
   struct：把字节解释成数字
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

export const py_08_09 = lesson(
            "py-08-09",

            "struct：把字节解释成数字",

            "学习 Python 标准库中的 struct，为真正解析二进制数据做准备。",

            [

                paragraph(
                    "如果一个文件中的前 4 个字节代表一个整数，我们应该怎样把这 4 个 bytes 转换成 Python 中的 int？这就是 struct 模块擅长解决的问题之一。"
                ),

                code(
                    `import struct

data = struct.pack(">I", 2051)

print(data)
print(len(data))`,
                    "整数 → bytes"
                ),

                code(
                    `import struct

data = bytes([0, 0, 8, 3])

number = struct.unpack(">I", data)[0]

print(number)`,
                    "bytes → 整数"
                ),

                paragraph(
                    "这里的 >I 是一个格式描述。它告诉 struct：按照特定的字节顺序，把数据解释成一个无符号整数。"
                ),

                diagram(
                    "struct 的工作方式",
                    `
                    <div class="struct-diagram">

                        <div class="struct-box">
                            <strong>4 bytes</strong>
                            <span>00 00 08 03</span>
                        </div>

                        <div class="struct-arrow">→</div>

                        <div class="struct-box highlight">
                            <strong>struct.unpack()</strong>
                            <span>按照格式解释</span>
                        </div>

                        <div class="struct-arrow">→</div>

                        <div class="struct-box">
                            <strong>Python int</strong>
                            <span>2051</span>
                        </div>

                    </div>
                    `
                ),

                concepts([
                    "pack：Python 数据 → bytes",
                    "unpack：bytes → Python 数据",
                    "格式字符串描述数据布局",
                    "二进制解析的核心就是“按照约定解释字节”"
                ]),

                note(
                    "不要急着背格式字符",
                    "现在最重要的是理解 struct 的思想。后面的 MNIST 会告诉你一个真实数据集是如何使用这种固定格式保存数据的。"
                ),

                practice(
                    "练习 71：解析整数",
                    "构造一个包含多个整数的 bytes 数据，然后使用 struct.unpack 解析出来。"
                ),

                thinking(
                    "文件格式是什么？",
                    "如果发送者和接收者都同意“前 4 个字节表示长度，接下来表示数据”，这套约定本身就是一种数据格式。"
                )

            ]
        );

py_08_09.outcomes = [
    "使用 struct.unpack 按指定字节序和格式解释二进制数据。",
    "根据字段类型和长度计算二进制记录布局，并验证读取字节数是否完整。"
];

export default py_08_09;
