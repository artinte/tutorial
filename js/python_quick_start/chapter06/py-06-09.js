/* =========================================================
   PYTHON QUICK START · 第六章
   py-06-09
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

export const py_06_09 =         lesson(
            "py-06-09",

            "综合项目：搭建一个多文件 Python 程序",

            "把 Module、Package、函数、数据结构和程序入口组合成一个真正的小型项目。",

            [

                paragraph(
                    "前面的内容都是单独学习模块、Package、pip 和虚拟环境。现在把它们组合起来。"
                ),

                paragraph(
                    "我们制作一个简单的“学生成绩分析器”。项目结构如下："
                ),

                code(
                    `student_app/
│
├── .venv/
│
├── main.py
│
├── analysis/
│   ├── __init__.py
│   └── scores.py
│
├── data/
│   ├── __init__.py
│   └── students.py
│
└── requirements.txt`,
                    "项目结构",
                    "text"
                ),

                paragraph(
                    "data/students.py 负责保存学生数据。"
                ),

                code(
                    `students = [
    {
        "name": "Alice",
        "scores": [90, 95, 88]
    },
    {
        "name": "Bob",
        "scores": [82, 86, 91]
    },
    {
        "name": "Charlie",
        "scores": [95, 97, 94]
    }
]`,
                    "data/students.py"
                ),

                paragraph(
                    "analysis/scores.py 负责成绩计算。"
                ),

                code(
                    `def average(scores):

    return sum(scores) / len(scores)


def highest_score(scores):

    return max(scores)


def lowest_score(scores):

    return min(scores)`,
                    "analysis/scores.py"
                ),

                paragraph(
                    "main.py 负责组织整个程序。"
                ),

                code(
                    `from data.students import students

from analysis.scores import (
    average,
    highest_score,
    lowest_score
)


def main():

    for student in students:

        scores = student["scores"]

        avg = average(scores)

        high = highest_score(scores)

        low = lowest_score(scores)

        print(
            student["name"],
            "平均分：",
            round(avg, 2),
            "最高：",
            high,
            "最低：",
            low
        )


if __name__ == "__main__":
    main()`,
                    "main.py"
                ),

                paragraph(
                    "现在这个程序已经不再是一个简单的单文件脚本，而是一个真正具有基本项目结构的 Python 程序。"
                ),

                diagram(
                    "完整项目结构",
                    `
<div class="ds-diagram project-architecture">

    <div class="project-root">
        student_app
    </div>

    <div class="project-columns">

        <div class="project-column">
            <strong>main.py</strong>
            <span>程序入口</span>
        </div>

        <div class="project-column">
            <strong>data</strong>
            <span>学生数据</span>
        </div>

        <div class="project-column">
            <strong>analysis</strong>
            <span>成绩分析</span>
        </div>

        <div class="project-column">
            <strong>.venv</strong>
            <span>项目环境</span>
        </div>

    </div>

</div>
                    `,
                    "一个项目通常可以按照数据、业务逻辑、入口和环境等职责进行组织。"
                ),

                callout(
                    "从这一章开始",
                    "你已经从“写 Python 代码”开始进入“组织 Python 项目”。这是从初学者走向真正开发的重要一步。"
                ),

                practice(
                    "综合练习：重构一个旧项目",
                    "选择前面写过的一个程序，把它拆成至少两个 Module，并使用 main() 作为程序入口。"
                ),

                practice(
                    "综合练习：建立自己的 tools Package",
                    "创建 tools package，加入 calculator.py、text.py 和 date.py，并在 main.py 中分别调用。"
                ),

                checklist([
                    "我理解什么是 Module",
                    "我知道一个 .py 文件可以成为 Module",
                    "我会使用 import",
                    "我会使用 from ... import",
                    "我理解 alias",
                    "我理解模块名称空间",
                    "我理解 Package",
                    "我知道如何从 Package 导入 Module",
                    "我理解 __name__",
                    "我会使用 if __name__ == '__main__'",
                    "我知道 python -m 的基本作用",
                    "我知道标准库和第三方 Package 的区别",
                    "我会使用 pip 安装 Package",
                    "我知道 requirements.txt 的作用",
                    "我理解虚拟环境",
                    "我会创建 .venv",
                    "我能组织一个基本的多文件 Python 项目"
                ]),

                note(
                    "下一章",
                    "下一章将进入 Python 标准库。你会开始真正认识 Python 自带的工具箱：pathlib、datetime、json、random、collections、itertools 等，并学习如何利用标准库减少重复造轮子。"
                )
            ]
        );

py_06_09.outcomes = [
    "能设计包含入口、数据模块和业务模块的多文件项目结构",
    "能使用 Package、函数和数据结构组织完整程序",
    "能创建虚拟环境、安装依赖并通过依赖清单复现项目环境"
];

export default py_06_09;
