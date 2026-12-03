/* =========================================================
   PYTHON QUICK START · 第六章
   py-06-02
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

export const py_06_02 =         lesson(
            "py-06-02",

            "import 的几种方式",

            "理解 import、from import 和 alias，以及为什么代码中经常看到不同的导入写法。",

            [

                paragraph(
                    "Python 提供了多种导入模块的方式。最基础的方式是 import。"
                ),

                code(
                    `import math

print(math.sqrt(25))
print(math.pi)`,
                    "import"
                ),

                paragraph(
                    "这里的 math 是模块对象，所以访问 sqrt 时需要写成 math.sqrt。"
                ),

                paragraph(
                    "也可以直接从模块中导入指定对象。"
                ),

                code(
                    `from math import sqrt

print(sqrt(25))`,
                    "from import"
                ),

                paragraph(
                    "还可以一次导入多个对象。"
                ),

                code(
                    `from math import sqrt, floor, ceil

print(sqrt(25))
print(floor(3.8))
print(ceil(3.2))`,
                    "导入多个对象"
                ),

                paragraph(
                    "如果模块名字比较长，或者团队有统一命名习惯，可以使用 alias（别名）。"
                ),

                code(
                    `import math as m

print(m.sqrt(25))
print(m.pi)`,
                    "alias"
                ),

                paragraph(
                    "标准库中也经常使用这种方式。例如 datetime 模块就可以使用别名。"
                ),

                code(
                    `import datetime as dt

today = dt.date.today()

print(today)`,
                    "datetime alias"
                ),

                diagram(
                    "三种常见 import",
                    `
<div class="ds-diagram import-compare">

    <div class="import-card">
        <strong>import math</strong>
        <span>math.sqrt()</span>
    </div>

    <div class="import-card">
        <strong>from math import sqrt</strong>
        <span>sqrt()</span>
    </div>

    <div class="import-card">
        <strong>import math as m</strong>
        <span>m.sqrt()</span>
    </div>

</div>
                    `,
                    "三种方式都可以导入模块，但代码中的名称空间写法不同。"
                ),

                paragraph(
                    "对于初学者来说，建议先熟悉 import module 这种最清晰的形式。它明确告诉读代码的人：sqrt 来自 math 模块。"
                ),

                concepts([
                    "import module",
                    "from module import object",
                    "import module as alias",
                    "模块对象可以通过 . 访问成员",
                    "导入方式会影响代码中的名称写法"
                ]),

                practice(
                    "练习 55：模块导入",
                    "分别使用 import、from import 和 alias 三种方式调用 math 中的函数。"
                ),

                practice(
                    "练习 56：datetime",
                    "导入 datetime 模块，输出今天的日期。",
                    `# 在这里完成代码
`
                ),

                note(
                    "命名建议",
                    "团队项目中应尽量保持导入方式清晰。不要为了少写几个字符而大量使用 from module import *。"
                )
            ]
        );

py_06_02.outcomes = [
    "能使用 import、from ... import 和 as 别名导入模块",
    "能根据命名空间和可读性选择合适的导入方式",
    "能避免使用 from module import * 带来的名称冲突"
];

export default py_06_02;
