/* =========================================================
   PYTHON QUICK START · 第六章
   py-06-05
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

export const py_06_05 =         lesson(
            "py-06-05",

            "__name__ 与 main",

            "理解 Python 程序入口的经典写法。",

            [

                paragraph(
                    "现在我们已经可以把代码拆分成多个模块，但这里会出现一个新的问题：如果一个文件既可以被直接运行，又可以被其他模块 import，应该怎么办？"
                ),

                paragraph(
                    "Python 提供了一个非常重要的变量：__name__。"
                ),

                code(
                    `print(__name__)`,
                    "查看 __name__"
                ),

                paragraph(
                    "如果直接运行这个文件，通常会看到："
                ),

                code(
                    `__main__`,
                    "直接运行"
                ),

                paragraph(
                    "如果这个文件被其他模块 import，那么它的 __name__ 通常会变成模块名称。"
                ),

                diagram(
                    "__name__ 的两种情况",
                    `
<div class="ds-diagram name-diagram">

    <div class="name-card">
        <strong>直接运行</strong>
        <span>__name__ == "__main__"</span>
    </div>

    <div class="name-card">
        <strong>被 import</strong>
        <span>__name__ == 模块名称</span>
    </div>

</div>
                    `,
                    "同一个 Python 文件，在不同运行方式下可能拥有不同的 __name__。"
                ),

                paragraph(
                    "因此 Python 程序中经常出现下面这种结构。"
                ),

                code(
                    `def main():

    print("程序开始运行")


if __name__ == "__main__":
    main()`,
                    "程序入口"
                ),

                paragraph(
                    "这种写法的含义是：只有当这个文件被直接运行时，才执行 main()。如果它被其他模块导入，则不会自动执行 main()。"
                ),

                paragraph(
                    "这对于创建可以复用的工具模块非常重要。"
                ),

                code(
                    `# calculator.py

def add(a, b):
    return a + b


def main():

    print(add(10, 20))


if __name__ == "__main__":
    main()`,
                    "既可以运行又可以导入"
                ),

                code(
                    `# main.py

from calculator import add

print(add(100, 200))`,
                    "导入 calculator"
                ),

                paragraph(
                    "这里 calculator.py 可以独立运行，也可以作为一个模块被其他程序使用。"
                ),

                practice(
                    "练习 59：重构程序入口",
                    "把前面写过的一个小程序改造成 main() 入口结构。"
                ),

                practice(
                    "练习 60：可运行模块",
                    "创建一个 calculator.py，让它既可以被导入，也可以直接运行测试。"
                ),

                concepts([
                    "__name__ 是 Python 模块的重要特殊变量",
                    "直接运行文件时通常 __name__ == '__main__'",
                    "被 import 时 __name__ 通常是模块名称",
                    "if __name__ == '__main__' 是经典入口写法",
                    "这种写法适合可复用模块"
                ])
            ]
        );

py_06_05.outcomes = [
    "能解释 __name__ 在直接运行和被导入时的不同值",
    "能使用 if __name__ == '__main__' 保护程序入口",
    "能将可复用函数与命令行启动逻辑分离"
];

export default py_06_05;
