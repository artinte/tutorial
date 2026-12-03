/* =========================================================
   PYTHON QUICK START · CHAPTER 08 · LESSON 07
   文件系统自动化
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

export const py_08_07 = lesson(
            "py-08-07",

            "文件系统自动化",

            "让 Python 自动处理成百上千个文件。",

            [

                paragraph(
                    "文件处理真正有价值的地方，是自动化。如果只有一个文件，手工操作也许还能接受；如果一个目录里有 10,000 个文件，Python 就会变得非常有价值。"
                ),

                code(
                    `from pathlib import Path

root = Path("images")

for path in root.iterdir():

    if path.is_file():
        print(path.name)`,
                    "扫描目录"
                ),

                code(
                    `from pathlib import Path

root = Path("project")

python_files = list(
    root.rglob("*.py")
)

for path in python_files:
    print(path)`,
                    "递归寻找 Python 文件"
                ),

                code(
                    `from pathlib import Path

root = Path("images")

for path in root.iterdir():

    if path.suffix.lower() == ".jpg":
        new_name = path.with_suffix(".jpeg")
        print(path, "→", new_name)`,
                    "批量生成目标路径"
                ),

                diagram(
                    "文件自动化",
                    `
                    <div class="automation-diagram">

                        <div class="automation-source">
                            <strong>一个目录</strong>
                            <span>大量文件</span>
                        </div>

                        <div class="automation-arrow">↓</div>

                        <div class="automation-process">
                            <strong>Python</strong>
                            <span>扫描 → 判断 → 分类 → 处理</span>
                        </div>

                        <div class="automation-arrow">↓</div>

                        <div class="automation-result">
                            <strong>自动完成</strong>
                            <span>整理 / 重命名 / 统计 / 报告</span>
                        </div>

                    </div>
                    `
                ),

                practice(
                    "练习 68：文件整理器",
                    "把一个目录中的图片、文档、视频按照扩展名分类到不同目录。"
                ),

                practice(
                    "练习 69：文件统计器",
                    "统计一个项目中 .py、.js、.html、.css、.json 文件分别有多少个。"
                ),

                thinking(
                    "为什么 Python 很适合自动化？",
                    "文件系统本身具有大量重复操作，而 Python 擅长表达“遍历 → 判断 → 处理”的过程。"
                )

            ]
        );

py_08_07.outcomes = [
    "使用 pathlib 和标准库批量遍历、筛选、创建、移动或检查文件与目录。",
    "编写可重复运行的文件整理脚本，并在执行前明确输入目录和输出规则。"
];

export default py_08_07;
