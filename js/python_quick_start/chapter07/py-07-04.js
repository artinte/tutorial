/* =========================================================
   PYTHON QUICK START · CHAPTER 07 · LESSON 04
   文件系统：pathlib 与 os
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

export const py_07_04 = lesson(
            "py-07-04",

            "文件系统：pathlib 与 os",

            "文件系统是标准库中最值得掌握的领域之一。重点不是背函数，而是理解 Python 如何描述文件和目录。",

            [

                paragraph(
                    "程序经常需要处理文件：读取配置、寻找图片、遍历目录、创建输出文件夹、判断文件是否存在。现代 Python 中，pathlib 是处理路径的重要工具。"
                ),

                paragraph(
                    "可以把 Path 理解成一个“路径对象”。它不仅保存路径文本，还提供了大量与文件系统操作相关的方法。"
                ),

                code(
                    `from pathlib import Path

project = Path("project")

print(project)
print(project.exists())
print(project.resolve())`,
                    "Path 对象"
                ),

                code(
                    `from pathlib import Path

root = Path("data")

for path in root.iterdir():
    print(path)`,
                    "遍历目录"
                ),

                code(
                    `from pathlib import Path

root = Path("data")

for path in root.rglob("*.json"):
    print(path)`,
                    "递归寻找文件"
                ),

                diagram(
                    "文件系统视角",
                    `
                    <div class="filesystem-diagram">

                        <div class="fs-folder">
                            <div class="fs-name">project/</div>

                            <div class="fs-folder">
                                <div class="fs-name">data/</div>

                                <div class="fs-file">users.json</div>
                                <div class="fs-file">orders.json</div>
                            </div>

                            <div class="fs-folder">
                                <div class="fs-name">images/</div>

                                <div class="fs-file">logo.png</div>
                                <div class="fs-file">cover.jpg</div>
                            </div>

                            <div class="fs-file">main.py</div>
                        </div>

                    </div>
                    `
                ),

                paragraph(
                    "os 仍然非常重要。它提供了与操作系统环境相关的能力，例如环境变量、当前工作目录以及底层系统接口。"
                ),

                code(
                    `import os

print(os.getcwd())

print(os.environ.get("PATH"))`,
                    "访问操作系统环境"
                ),

                note(
                    "pathlib 与 os 的关系",
                    "pathlib 更适合表达现代 Python 程序中的路径操作；os 则更偏向操作系统环境和系统接口。两者不是简单的“谁替代谁”。"
                ),

                practice(
                    "练习 55：目录分析器",
                    "编写程序扫描一个目录，统计其中有多少个 .py、.json、.txt 文件。"
                ),

                practice(
                    "练习 56：项目文件检查器",
                    "给定一个项目目录，检查 README.md、requirements.txt 和 src 目录是否存在。"
                )

            ]
        );

py_07_04.outcomes = [
    "使用 pathlib 创建路径对象、检查文件状态、遍历目录并递归筛选指定后缀的文件。",
    "区分 pathlib 的路径操作与 os 的环境变量、工作目录等系统接口。"
];

export default py_07_04;
