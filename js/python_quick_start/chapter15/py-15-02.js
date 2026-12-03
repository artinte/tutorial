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


export const py_15_02 = lesson(
            "py-15-02",

            "Type Hints：让代码表达自己的意图",

            "学习现代 Python 中越来越重要的类型标注。",

            [

                paragraph(
                    "Python 是动态类型语言，但这并不意味着大型项目完全不需要类型信息。"
                ),

                code(
                    `def add(a, b):
    return a + b`,
                    "没有类型提示"
                ),

                code(
                    `def add(
    a: int,
    b: int
) -> int:

    return a + b`,
                    "加入 Type Hints"
                ),

                paragraph(
                    "类型提示主要用于表达开发者的意图，也方便 IDE、静态检查工具和其他开发者理解代码。"
                ),

                code(
                    `from pathlib import Path


def read_text(
    path: Path
) -> str:

    return path.read_text(
        encoding="utf-8"
    )`,
                    "真实项目中的类型提示"
                ),

                concepts([
                    "参数类型",
                    "返回值类型",
                    "容器类型",
                    "Optional",
                    "Union / |",
                    "类型别名",
                    "类型提示不是运行时类型检查"
                ]),

                practice(
                    "练习 111：给旧代码加类型",

                    "选择前面一个项目，为主要函数加入参数类型和返回值类型。"
                )
            ]
        );


py_15_02.outcomes = [
    "为函数参数、返回值和变量添加准确的类型标注",
    "使用类型标注表达 Optional、容器和自定义类型等常见数据结构"
];


export default py_15_02;
