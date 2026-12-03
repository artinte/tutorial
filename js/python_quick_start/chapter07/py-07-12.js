/* =========================================================
   PYTHON QUICK START · CHAPTER 07 · LESSON 12
   标准库不是孤立的：真正强大的是组合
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

export const py_07_12 = lesson(
            "py-07-12",

            "标准库不是孤立的：真正强大的是组合",

            "标准库真正的价值往往不是某一个模块，而是多个模块组合起来解决完整问题。",

            [

                paragraph(
                    "现实中的任务通常不会只需要一个模块。例如，一个“分析项目目录”的程序可能同时需要 pathlib 扫描文件、json 读取配置、collections 统计数据、datetime 生成报告时间。"
                ),

                diagram(
                    "标准库组合",
                    `
                    <div class="stdlib-composition">

                        <div class="composition-center">
                            <strong>项目分析器</strong>
                            <span>一个真实任务</span>
                        </div>

                        <div class="composition-item top">
                            <strong>pathlib</strong>
                            <span>找到文件</span>
                        </div>

                        <div class="composition-item left">
                            <strong>json</strong>
                            <span>读取配置</span>
                        </div>

                        <div class="composition-item right">
                            <strong>collections</strong>
                            <span>统计数据</span>
                        </div>

                        <div class="composition-item bottom">
                            <strong>datetime</strong>
                            <span>生成时间信息</span>
                        </div>

                    </div>
                    `
                ),

                code(
                    `from pathlib import Path
from collections import Counter
from datetime import datetime

root = Path(".")

files = list(root.rglob("*.py"))

suffixes = Counter(
    path.suffix
    for path in files
)

print("分析时间：", datetime.now())
print("Python 文件数量：", len(files))
print("文件类型：", suffixes)`,
                    "组合多个标准库"
                ),

                paragraph(
                    "这才是标准库真正值得学习的地方：不同模块各自负责一个领域，然后通过 Python 的基础语言能力把它们组合起来。"
                ),

                callout(
                    "从“函数思维”升级到“工具箱思维”",
                    "不要问“标准库里有哪些函数”。应该问“我的问题属于哪个领域？有哪些成熟工具可以组合？”"
                ),

                practice(
                    "练习 69：文件统计器",
                    "扫描一个项目目录，统计不同文件后缀的数量，并输出分析时间。"
                ),

                practice(
                    "练习 70：JSON + pathlib",
                    "扫描一个目录中的所有 JSON 文件，读取它们并统计其中出现的对象数量。"
                )

            ]
        );

py_07_12.outcomes = [
    "将路径扫描、数据解析、统计汇总和报告生成拆分为职责清晰的步骤。",
    "组合多个标准库模块解决一个完整问题，并说明各模块在程序中的职责。"
];

export default py_07_12;
