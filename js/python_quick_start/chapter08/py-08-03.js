/* =========================================================
   PYTHON QUICK START · CHAPTER 08 · LESSON 03
   写入文件与文件模式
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

export const py_08_03 = lesson(
            "py-08-03",

            "写入文件与文件模式",

            "让 Python 不只是读取数据，还可以生成新的数据。",

            [

                code(
                    `with open("result.txt", "w", encoding="utf-8") as file:
    file.write("Python 学习记录")
    file.write("\\n今天学习了文件操作。")`,
                    "写入文件"
                ),

                paragraph(
                    "w 模式会写入文件。如果文件已经存在，原来的内容可能会被覆盖。因此在写文件时必须明确自己需要的是覆盖还是追加。"
                ),

                code(
                    `with open("learning.log", "a", encoding="utf-8") as file:
    file.write("完成了第八章学习。\\n")`,
                    "追加内容"
                ),

                diagram(
                    "文件打开模式",
                    `
                    <div class="file-mode-diagram">

                        <div class="file-mode-card">
                            <strong>r</strong>
                            <span>read</span>
                            <small>读取</small>
                        </div>

                        <div class="file-mode-card">
                            <strong>w</strong>
                            <span>write</span>
                            <small>覆盖写入</small>
                        </div>

                        <div class="file-mode-card">
                            <strong>a</strong>
                            <span>append</span>
                            <small>追加写入</small>
                        </div>

                        <div class="file-mode-card">
                            <strong>b</strong>
                            <span>binary</span>
                            <small>二进制模式</small>
                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "文件模式还可以组合。例如 rb 表示以二进制方式读取，wb 表示以二进制方式写入。后面解析 MNIST 时就会真正使用到它们。"
                ),

                practice(
                    "练习 61：学习日志",
                    "写一个程序，把每次学习记录追加到 learning.log 文件中。"
                ),

                practice(
                    "练习 62：成绩报告",
                    "把一组学生成绩计算结果保存到 report.txt。"
                ),

                thinking(
                    "为什么程序不能总是使用 w？",
                    "因为 w 会覆盖已有文件。真实程序必须明确数据是新建、覆盖还是追加，否则很容易造成数据丢失。"
                )

            ]
        );

py_08_03.outcomes = [
    "使用 w、a 等模式写入或追加文本，并通过 with 管理文件关闭。",
    "解释覆盖、追加和读取模式的区别，避免意外覆盖已有文件。"
];

export default py_08_03;
