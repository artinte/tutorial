/* =========================================================
   PYTHON QUICK START · CHAPTER 07 · LESSON 15
   综合项目：项目文件分析器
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

export const py_07_15 = lesson(
            "py-07-15",

            "综合项目：项目文件分析器",

            "把 pathlib、collections、json、datetime 等标准库组合起来，完成一个真正的小工具。",

            [

                paragraph(
                    "最后我们不再单独练习某一个函数，而是完成一个真正的小程序：项目文件分析器。"
                ),

                paragraph(
                    "程序接收一个项目目录，扫描其中的 Python、JSON、HTML、CSS、JavaScript 等文件，并统计文件类型和数量，同时生成一份 JSON 报告。"
                ),

                diagram(
                    "项目文件分析器架构",
                    `
                    <div class="project-analyzer">

                        <div class="analyzer-input">
                            <strong>项目目录</strong>
                            <span>project/</span>
                        </div>

                        <div class="analyzer-arrow">↓</div>

                        <div class="analyzer-tools">

                            <div>
                                <strong>pathlib</strong>
                                <span>扫描文件</span>
                            </div>

                            <div>
                                <strong>collections</strong>
                                <span>统计类型</span>
                            </div>

                            <div>
                                <strong>datetime</strong>
                                <span>记录时间</span>
                            </div>

                        </div>

                        <div class="analyzer-arrow">↓</div>

                        <div class="analyzer-output">
                            <strong>JSON 报告</strong>
                            <span>report.json</span>
                        </div>

                    </div>
                    `
                ),

                code(
                    `from pathlib import Path
from collections import Counter
from datetime import datetime
import json


def analyze_project(root):
    root = Path(root)

    files = [
        path
        for path in root.rglob("*")
        if path.is_file()
    ]

    extensions = Counter(
        path.suffix.lower() or "[no extension]"
        for path in files
    )

    return {
        "generated_at": datetime.now().isoformat(),
        "total_files": len(files),
        "extensions": dict(extensions)
    }


report = analyze_project(".")

print(json.dumps(
    report,
    ensure_ascii=False,
    indent=2
))`,
                    "项目文件分析器"
                ),

                paragraph(
                    "注意这个程序并没有大量代码。它真正有价值的地方，是多个标准库模块各自承担一个明确职责：pathlib 负责找到文件，Counter 负责统计，datetime 负责时间信息，json 负责数据交换。"
                ),

                callout(
                    "这就是标准库的真正价值",
                    "标准库最强大的地方不是某一个函数，而是大量成熟的小工具可以组合起来，共同构成一个完整程序。"
                ),

                practice(
                    "练习 73：增加文件大小",
                    "在分析器中增加总文件大小统计。"
                ),

                practice(
                    "练习 74：增加最大文件",
                    "找出项目中最大的 5 个文件，并加入报告。"
                ),

                practice(
                    "练习 75：增加目录统计",
                    "统计项目中不同目录下分别有多少文件。"
                ),

                practice(
                    "练习 76：保存 JSON 报告",
                    "把最终分析结果保存到 report.json，而不是只打印到终端。"
                ),

                practice(
                    "练习 77：扩展分析器",
                    "增加对 Python 文件的统计，例如统计项目中一共有多少个 .py 文件。"
                ),

                checklist([
                    "我知道什么是 Python 标准库",
                    "我理解标准库不是函数大全",
                    "我可以根据问题寻找对应模块",
                    "我知道如何查官方文档确认 API",
                    "我理解 pathlib 与 os 的大致职责",
                    "我知道 json 和 csv 解决什么问题",
                    "我知道 re 用来解决什么问题",
                    "我知道 collections 为什么存在",
                    "我知道 itertools 和 functools 属于什么领域",
                    "我理解标准库和第三方库的区别",
                    "我可以组合多个标准库完成一个小项目"
                ]),

                note(
                    "下一章",
                    "下一章将进入文件、JSON 与 CSV 的更深入实践。这里建立的是“标准库地图”，后面会在真实项目中不断回来使用这些工具。"
                )

            ]
        );

py_07_15.outcomes = [
    "编写项目目录扫描器，统计文件数量、扩展名和文件大小，并生成结构化 JSON 报告。",
    "扩展项目文件分析器，加入最大文件、目录分布等统计，并将报告保存到文件。"
];

export default py_07_15;
