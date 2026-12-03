/* =========================================================
   PYTHON QUICK START · CHAPTER 07 · LESSON 03
   如何阅读标准库文档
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

export const py_07_03 = lesson(
            "py-07-03",

            "如何阅读标准库文档",

            "真正掌握标准库的方法，是学会从模块名称进入文档，再找到需要的工具。",

            [

                paragraph(
                    "当你需要一个标准库功能时，不应该首先问自己：“这个函数是不是叫 xxx？”更好的思路是先明确问题，再寻找模块。"
                ),

                paragraph(
                    "例如，你想完成“找出某个目录下所有 Python 文件”。你首先知道这是一个文件路径和目录遍历问题，因此可以从 pathlib 开始。"
                ),

                code(
                    `from pathlib import Path

root = Path("project")

for path in root.glob("*.py"):
    print(path)`,
                    "从问题找到工具"
                ),

                paragraph(
                    "如果你不知道 glob 的参数，也没有关系。查看 pathlib 的官方文档，确认 glob 的行为、参数以及返回值。"
                ),

                diagram(
                    "标准库学习路径",
                    `
                    <div class="stdlib-workflow">

                        <div class="stdlib-step">
                            <span class="stdlib-step-number">1</span>
                            <strong>明确问题</strong>
                            <small>我到底要完成什么？</small>
                        </div>

                        <div class="stdlib-workflow-arrow">→</div>

                        <div class="stdlib-step">
                            <span class="stdlib-step-number">2</span>
                            <strong>判断领域</strong>
                            <small>文件？时间？文本？数据？</small>
                        </div>

                        <div class="stdlib-workflow-arrow">→</div>

                        <div class="stdlib-step">
                            <span class="stdlib-step-number">3</span>
                            <strong>找到模块</strong>
                            <small>例如 pathlib / json / re</small>
                        </div>

                        <div class="stdlib-workflow-arrow">→</div>

                        <div class="stdlib-step">
                            <span class="stdlib-step-number">4</span>
                            <strong>查文档</strong>
                            <small>确认 API 与参数</small>
                        </div>

                        <div class="stdlib-workflow-arrow">→</div>

                        <div class="stdlib-step">
                            <span class="stdlib-step-number">5</span>
                            <strong>小实验</strong>
                            <small>先写最小可运行代码</small>
                        </div>

                    </div>
                    `
                ),

                callout(
                    "专业开发者的工作方式",
                    "记住模块解决什么问题，比记住几十个函数名更有价值。具体 API 可以查，但问题分类能力需要自己建立。"
                ),

                code(
                    `from pathlib import Path

path = Path("data/example.txt")

print("存在：", path.exists())
print("文件：", path.is_file())
print("目录：", path.is_dir())
print("名称：", path.name)
print("后缀：", path.suffix)`,
                    "通过实验理解 API"
                ),

                practice(
                    "练习 54：查文档解决问题",
                    "尝试不用搜索具体代码，只先找到 pathlib，然后查找“列出目录内容”的 API，再写一个最小示例。"
                ),

                thinking(
                    "API 是需要背的吗？",
                    "常用 API 会自然熟悉，但不要把“记 API”当作学习标准库的目标。真正的能力是：遇到问题 → 找到模块 → 查到 API → 写出最小实验 → 组合进程序。"
                )

            ]
        );

py_07_03.outcomes = [
    "从一个具体任务出发，找到相关模块的官方文档，并通过最小实验验证 API 的行为。",
    "根据文档中的示例和参数说明，编写可运行的最小验证程序。"
];

export default py_07_03;
