/* =========================================================
   PYTHON QUICK START · 第六章
   py-06-01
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

export const py_06_01 =         lesson(
            "py-06-01",

            "什么是 Module？",

            "理解一个 .py 文件就是一个模块，以及为什么程序需要拆分成多个文件。",

            [

                paragraph(
                    "前面的课程中，我们通常把一个完整程序写在一个 Python 文件里。刚开始学习时这样做非常方便，但随着程序越来越大，所有代码都堆在一个文件里就会变得越来越难以维护。"
                ),

                paragraph(
                    "例如一个程序同时负责计算、文本处理、文件操作和用户界面，如果全部写在 main.py 中，很快就会出现几百甚至几千行代码。"
                ),

                paragraph(
                    "Python 提供了 Module（模块）机制，可以把代码拆分到多个 .py 文件中。一个普通的 Python 文件，本身就可以成为一个 Module。"
                ),

                diagram(
                    "Module 的基本概念",
                    `
<div class="ds-diagram module-diagram">

    <div class="module-file">
        <div class="module-icon">PY</div>
        <strong>math_tools.py</strong>
        <span>一个 Module</span>
    </div>

    <div class="module-arrow">
        →
    </div>

    <div class="module-code">
        <div>add()</div>
        <div>subtract()</div>
        <div>multiply()</div>
    </div>

</div>
                    `,
                    "一个 .py 文件可以包含函数、变量、类等代码，它可以被其他 Python 文件导入。"
                ),

                code(
                    `# math_tools.py

def add(a, b):
    return a + b


def subtract(a, b):
    return a - b


def multiply(a, b):
    return a * b
`,
                    "math_tools.py"
                ),

                paragraph(
                    "然后在另一个文件中导入这个模块。"
                ),

                code(
                    `# main.py

import math_tools

print(math_tools.add(10, 20))
print(math_tools.subtract(20, 5))
print(math_tools.multiply(3, 4))
`,
                    "main.py"
                ),

                paragraph(
                    "这里的 math_tools 就是一个模块对象。模块中的函数通过模块名称访问。"
                ),

                paragraph(
                    "这种方式最大的好处是职责分离。main.py 负责程序流程，而 math_tools.py 负责数学工具。"
                ),

                diagram(
                    "模块之间的关系",
                    `
<div class="ds-diagram module-flow-diagram">

    <div class="module-card">
        <strong>main.py</strong>
        <span>程序入口</span>
    </div>

    <div class="flow-arrow">
        import →
    </div>

    <div class="module-card">
        <strong>math_tools.py</strong>
        <span>数学工具</span>
    </div>

</div>
                    `,
                    "程序可以把不同职责拆分到不同模块中。"
                ),

                concepts([
                    "Module 就是一个 Python 模块",
                    "一个 .py 文件可以成为 Module",
                    "Module 可以包含函数、变量和类",
                    "其他 Python 文件可以 import Module",
                    "模块可以帮助大型程序拆分职责"
                ]),

                practice(
                    "练习 53：创建自己的工具模块",
                    "创建 calculator.py，里面放加、减、乘、除函数，再从 main.py 中导入并调用。"
                ),

                practice(
                    "练习 54：创建文本工具模块",
                    "创建 text_tools.py，实现一个 count_words(text) 函数，并在 main.py 中调用。"
                ),

                thinking(
                    "思考",
                    "如果一个项目所有代码都放在一个 3000 行的 main.py 中，后期修改其中一个功能会不会越来越困难？模块化到底解决了什么问题？"
                )
            ]
        );

py_06_01.outcomes = [
    "能说明 Module 的定义，并将函数和变量拆分到独立的 .py 文件",
    "能创建工具模块并在 main.py 中导入、调用其中的函数",
    "能根据程序职责判断哪些代码适合拆分为独立模块"
];

export default py_06_01;
