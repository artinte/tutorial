/* =========================================================
   PYTHON QUICK START · 第六章
   py-06-03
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

export const py_06_03 =         lesson(
            "py-06-03",

            "模块到底发生了什么？",

            "理解 import 的基本机制，以及模块名称空间。",

            [

                paragraph(
                    "当我们写下 import math 时，并不是把 math.py 的所有代码简单复制到当前文件中。Python 会把模块作为一个对象加载，并通过模块名称空间访问其中的内容。"
                ),

                code(
                    `import math

print(math)
print(math.sqrt)
print(math.pi)`,
                    "模块对象"
                ),

                paragraph(
                    "可以把模块理解成一个独立的命名空间。模块里的变量和函数默认属于这个模块。"
                ),

                code(
                    `# math_tools.py

PI = 3.14159


def circle_area(radius):
    return PI * radius * radius
`,
                    "模块名称空间"
                ),

                code(
                    `import math_tools

print(math_tools.PI)
print(math_tools.circle_area(10))`,
                    "访问模块成员"
                ),

                paragraph(
                    "这种隔离非常重要。假设两个模块都有一个叫 data 的变量，它们不会因为名字相同就互相覆盖。"
                ),

                diagram(
                    "模块名称空间",
                    `
<div class="ds-diagram namespace-diagram">

    <div class="namespace-card">
        <strong>main.py</strong>
        <span>data = "main"</span>
    </div>

    <div class="namespace-arrow">
        import →
    </div>

    <div class="namespace-card">
        <strong>tools.py</strong>
        <span>data = "tools"</span>
    </div>

</div>
                    `,
                    "不同模块拥有相对独立的名称空间。"
                ),

                paragraph(
                    "因此，模块化不仅仅是把代码拆成多个文件，更重要的是把不同功能放进相对独立的命名空间中。"
                ),

                concepts([
                    "Module 是一个独立的名称空间",
                    "模块中的变量不会自动污染其他模块",
                    "可以通过 module.name 访问模块成员",
                    "模块化有助于降低代码之间的耦合"
                ]),

                thinking(
                    "为什么不能所有东西都叫 data？",
                    "模块名称空间可以帮助大型项目避免变量和函数名称相互冲突。"
                )
            ]
        );

py_06_03.outcomes = [
    "能解释模块导入时的执行过程和模块名称空间",
    "能理解模块通常在一次进程中只初始化一次的缓存行为",
    "能通过模块名访问变量、函数和类，减少名称冲突"
];

export default py_06_03;
