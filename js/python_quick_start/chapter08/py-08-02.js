/* =========================================================
   PYTHON QUICK START · CHAPTER 08 · LESSON 02
   读取文本文件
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

export const py_08_02 = lesson(
            "py-08-02",

            "读取文本文件",

            "让 Python 从硬盘读取真正存在的数据。",

            [

                paragraph(
                    "最简单的文件就是文本文件。Python 使用内置的 open() 函数打开文件，然后可以读取其中的内容。"
                ),

                code(
                    `with open("hello.txt", "r", encoding="utf-8") as file:
    content = file.read()

print(content)`,
                    "读取整个文件"
                ),

                paragraph(
                    "这里有几个重要概念：文件路径、打开模式、字符编码，以及 with 语句。"
                ),

                diagram(
                    "读取文件的过程",
                    `
                    <div class="file-read-flow">

                        <div class="file-flow-step">
                            <strong>hello.txt</strong>
                            <span>磁盘上的文件</span>
                        </div>

                        <div class="file-flow-arrow">→</div>

                        <div class="file-flow-step">
                            <strong>open()</strong>
                            <span>建立文件对象</span>
                        </div>

                        <div class="file-flow-arrow">→</div>

                        <div class="file-flow-step highlight">
                            <strong>read()</strong>
                            <span>读取内容</span>
                        </div>

                        <div class="file-flow-arrow">→</div>

                        <div class="file-flow-step">
                            <strong>Python 字符串</strong>
                            <span>程序开始处理</span>
                        </div>

                    </div>
                    `
                ),

                code(
                    `with open("hello.txt", "r", encoding="utf-8") as file:
    for line in file:
        print(line.strip())`,
                    "逐行读取"
                ),

                paragraph(
                    "对于大文件，逐行处理通常比一次性 read() 更合适，因为程序不需要同时把整个文件内容放进内存。"
                ),

                concepts([
                    "r：读取模式",
                    "w：写入模式",
                    "a：追加模式",
                    "encoding：指定文本编码",
                    "with：自动管理文件资源"
                ]),

                note(
                    "为什么经常看到 with open(...)？",
                    "因为文件属于需要管理的资源。with 可以让文件在使用结束后正确关闭，代码也更加清晰。"
                ),

                practice(
                    "练习 59：统计文本",
                    "读取一个文本文件，统计字符数、行数和非空行数。"
                ),

                practice(
                    "练习 60：逐行分析",
                    "逐行读取一个文本文件，找出最长的一行。"
                )

            ]
        );

py_08_02.outcomes = [
    "使用 with open() 安全读取文本文件，并选择合适的读取方式处理整份文本或逐行数据。",
    "处理文件不存在、空文件和逐行读取等常见情况。"
];

export default py_08_02;
