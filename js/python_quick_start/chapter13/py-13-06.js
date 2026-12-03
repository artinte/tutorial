import {
    paragraph,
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


export const py_13_06 = lesson(
            "py-13-06",

            "异常处理：自动化程序必须允许失败",

            "现实世界中的文件、数据和网络都不可靠。自动化程序必须知道如何面对失败。",

            [

                paragraph(
                    "前面第 9 章已经系统学习过异常处理。本章不再重复语法，而是把异常处理应用到批量任务中。"
                ),

                code(
                    `from pathlib import Path
import logging


for path in Path("input").iterdir():

    try:

        text = path.read_text(
            encoding="utf-8"
        )

        print(
            path.name,
            len(text)
        )

    except UnicodeDecodeError:

        logging.warning(
            "无法读取: %s",
            path
        )

    except OSError as e:

        logging.error(
            "文件错误: %s",
            e
        )`,
                    "批量任务中的异常隔离"
                ),

                paragraph(
                    "这里有一个非常重要的自动化思想：一个文件失败，不一定意味着整个任务都应该失败。"
                ),

                diagram(
                    "批处理中的错误隔离",

                    `
                    <div class="diagram-flow">

                        <div class="diagram-node">
                            文件 A
                            <small>成功</small>
                        </div>

                        <div class="diagram-node">
                            文件 B
                            <small>失败</small>
                        </div>

                        <div class="diagram-node">
                            文件 C
                            <small>继续处理</small>
                        </div>

                        <div class="diagram-node">
                            文件 D
                            <small>成功</small>
                        </div>

                    </div>
                    `,

                    "一个任务失败时，需要判断是终止整个流水线，还是记录失败后继续。"
                ),

                thinking(
                    "工程问题",

                    "哪些错误可以继续？哪些错误必须立即停止？这已经不是 Python 语法问题，而是程序设计问题。"
                )
            ]
        );


py_13_06.outcomes = [
    "使用 try/except 为批量任务设置明确的失败边界",
    "区分可恢复错误与应当终止整个任务的错误"
];


export default py_13_06;
