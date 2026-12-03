/* =========================================================
   PYTHON QUICK START · 第六章
   py-06-04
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

export const py_06_04 =         lesson(
            "py-06-04",

            "Package：如何组织多个模块",

            "理解 Package，以及如何使用目录组织大型 Python 项目。",

            [

                paragraph(
                    "如果项目只有两个或三个模块，直接放在一个目录里可能已经够用。但如果项目发展到几十甚至几百个模块，就需要更进一步的组织方式。"
                ),

                paragraph(
                    "这时候就可以使用 Package。简单理解，Package 是用于组织多个模块的目录结构。"
                ),

                code(
                    `my_project/
│
├── main.py
│
├── tools/
│   ├── __init__.py
│   ├── calculator.py
│   └── text.py
│
└── data/
    ├── __init__.py
    └── users.py`,
                    "典型项目结构"
                ),

                paragraph(
                    "这里 tools 可以作为一个 Package，里面包含 calculator.py 和 text.py 两个模块。"
                ),

                code(
                    `# tools/calculator.py

def add(a, b):
    return a + b
`,
                    "tools/calculator.py"
                ),

                code(
                    `# main.py

from tools.calculator import add

print(add(10, 20))`,
                    "从 Package 导入"
                ),

                paragraph(
                    "如果一个 Package 中包含多个模块，可以根据职责继续划分。例如 tools 负责工具，data 负责数据，services 负责业务逻辑。"
                ),

                diagram(
                    "Package 组织项目",
                    `
<div class="ds-diagram package-tree">

    <div class="package-root">
        my_project
    </div>

    <div class="package-branches">

        <div class="package-group">
            <strong>tools</strong>
            <span>calculator.py</span>
            <span>text.py</span>
        </div>

        <div class="package-group">
            <strong>data</strong>
            <span>users.py</span>
            <span>products.py</span>
        </div>

        <div class="package-group">
            <strong>services</strong>
            <span>user_service.py</span>
            <span>order_service.py</span>
        </div>

    </div>

</div>
                    `,
                    "Package 可以让大型项目按照职责进一步分组。"
                ),

                paragraph(
                    "现代 Python 中 Package 的形式比较灵活。对于初学者而言，可以先把它理解成：一个用于组织 Python 模块的目录。"
                ),

                practice(
                    "练习 57：创建 Package",
                    "创建一个 tools package，至少包含 calculator.py 和 text.py。"
                ),

                practice(
                    "练习 58：跨 Package 导入",
                    "从 tools.calculator 中导入 add()，并在 main.py 中调用。"
                ),

                concepts([
                    "Package 用于组织多个 Module",
                    "Package 通常对应项目中的一个功能目录",
                    "Package 可以继续包含多个模块",
                    "大型项目通常会按照职责划分多个 Package"
                ])
            ]
        );

py_06_04.outcomes = [
    "能使用目录和 __init__.py 组织一个包含多个模块的 Package",
    "能使用完整模块路径从 Package 导入函数或数据",
    "能按照职责划分 tools、data、services 等项目目录"
];

export default py_06_04;
