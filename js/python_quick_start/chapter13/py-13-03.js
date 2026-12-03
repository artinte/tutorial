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


export const py_13_03 = lesson(
            "py-13-03",

            "批量处理：自动化的第一个真正难点",

            "从“找到文件”进入“对大量文件执行统一规则”。",

            [

                paragraph(
                    "批处理真正困难的地方不是 for 循环，而是你必须定义清楚：哪些文件应该处理？哪些应该跳过？处理成功后发生什么？失败后怎么办？"
                ),

                code(
                    `from pathlib import Path


source = Path("input")
target = Path("images")

target.mkdir(exist_ok=True)


for path in source.iterdir():

    if not path.is_file():
        continue

    if path.suffix.lower() not in {
        ".jpg",
        ".jpeg",
        ".png",
        ".gif"
    }:
        continue

    destination = target / path.name

    path.rename(destination)

    print(f"Moved: {path.name}")`,
                    "批量文件处理"
                ),

                paragraph(
                    "这个例子已经比简单的“移动文件”复杂了一步：程序开始拥有规则。规则越多，自动化程序越接近真正的软件。"
                ),

                thinking(
                    "继续思考",

                    "如果目标目录中已经存在同名文件，你应该覆盖它、跳过它、自动改名，还是直接报错？不同选择实际上对应不同的业务策略。"
                ),

                practice(
                    "项目练习 87：安全文件整理器",

                    "实现一个文件整理程序。要求：只处理指定扩展名；目标文件已存在时不能直接覆盖；每次操作都要记录；程序重复执行不会破坏已有结果。"
                )
            ]
        );


py_13_03.outcomes = [
    "编写带文件类型筛选和目标目录规则的批处理程序",
    "为同名文件制定安全策略，避免未经确认覆盖已有文件"
];


export default py_13_03;
