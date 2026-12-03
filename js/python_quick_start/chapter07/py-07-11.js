/* =========================================================
   PYTHON QUICK START · CHAPTER 07 · LESSON 11
   sys：程序运行在哪里？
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

export const py_07_11 = lesson(
            "py-07-11",

            "sys：程序运行在哪里？",

            "标准库不仅处理数据，也可以让程序了解自己的运行环境。",

            [

                paragraph(
                    "一个 Python 程序并不是漂浮在空中的。它运行在操作系统、Python 解释器和进程环境中。sys 模块提供了一些与 Python 运行时有关的信息和接口。"
                ),

                code(
                    `import sys

print(sys.version)
print(sys.platform)`,
                    "查看 Python 运行环境"
                ),

                code(
                    `import sys

print("命令行参数：")

for argument in sys.argv:
    print(argument)`,
                    "命令行参数"
                ),

                diagram(
                    "Python 程序的运行环境",
                    `
                    <div class="runtime-diagram">

                        <div class="runtime-box">
                            <strong>操作系统</strong>
                            <span>Windows / Linux / macOS</span>
                        </div>

                        <div class="runtime-arrow">↓</div>

                        <div class="runtime-box">
                            <strong>Python 解释器</strong>
                            <span>sys / os 等运行环境信息</span>
                        </div>

                        <div class="runtime-arrow">↓</div>

                        <div class="runtime-box highlight">
                            <strong>你的程序</strong>
                            <span>main.py</span>
                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "sys 适合让程序了解 Python 自身以及程序启动时的环境信息。os 则更偏向操作系统和进程环境。两者经常一起出现。"
                ),

                practice(
                    "练习 68：命令行信息",
                    "运行一个 Python 文件，输出 Python 版本、平台信息以及传入的命令行参数。"
                ),

                thinking(
                    "为什么程序需要知道自己的环境？",
                    "真实软件可能运行在开发电脑、服务器、容器或者不同操作系统上。程序有时需要根据运行环境决定文件路径、配置或者行为。"
                )

            ]
        );

py_07_11.outcomes = [
    "读取 Python 解释器、命令行参数和模块搜索路径等运行时信息。",
    "利用 sys 的运行时信息编写能识别当前 Python 环境的诊断代码。"
];

export default py_07_11;
