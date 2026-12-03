/* =========================================================
   PYTHON QUICK START · 第六章
   py-06-06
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

export const py_06_06 =         lesson(
            "py-06-06",

            "python -m：从模块方式运行程序",

            "理解 python 文件运行方式与模块运行方式的区别。",

            [

                paragraph(
                    "到这里，我们已经知道可以直接运行一个 Python 文件，例如："
                ),

                code(
                    `python main.py`,
                    "直接运行文件",
                    "bash"
                ),

                paragraph(
                    "Python 还提供另一种常见方式：使用 -m。"
                ),

                code(
                    `python -m module_name`,
                    "模块方式运行",
                    "bash"
                ),

                paragraph(
                    "例如，如果当前目录中存在 tools 包，并且其中有一个 report.py，就可以使用模块路径运行。"
                ),

                code(
                    `python -m tools.report`,
                    "运行 Package 中的模块",
                    "bash"
                ),

                paragraph(
                    "模块方式运行在大型项目中非常常见，因为它会按照 Python 的模块搜索规则来处理程序。"
                ),

                paragraph(
                    "你之前看到的虚拟环境、pip 等命令也经常推荐使用这种形式。"
                ),

                code(
                    `python -m pip --version`,
                    "检查 pip",
                    "bash"
                ),

                code(
                    `python -m pip install requests`,
                    "安装 Package",
                    "bash"
                ),

                paragraph(
                    "这种写法有一个好处：明确告诉 Python，你希望使用当前 python 对应环境中的 pip。"
                ),

                callout(
                    "推荐习惯",
                    "在学习和项目开发阶段，推荐优先熟悉 python -m pip，而不是完全依赖系统中单独的 pip 命令。这样更容易确认 pip 属于当前 Python 环境。"
                ),

                practice(
                    "练习 61：模块方式运行",
                    "创建一个简单模块，然后分别尝试使用 python 文件名.py 和 python -m 模块名运行它。"
                ),

                concepts([
                    "python file.py：直接运行文件",
                    "python -m module：以模块方式运行",
                    "python -m pip：使用当前 Python 环境中的 pip",
                    "大型项目中经常使用模块方式运行"
                ])
            ]
        );

py_06_06.outcomes = [
    "能区分 python file.py 与 python -m package.module 的运行方式",
    "能根据 Package 结构选择模块运行入口",
    "能使用 python -m pip 确认并管理当前解释器环境中的依赖"
];

export default py_06_06;
