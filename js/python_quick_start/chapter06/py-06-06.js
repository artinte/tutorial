import { paragraph, heading, code, practice, thinking, note, concepts, checklist, lesson } from "../../shared/content_blocks.js";

const section = lesson("py-06-06", "python -m：以模块身份运行程序", "掌握文件路径执行与模块执行的差异，理解包上下文、当前工作目录和 __main__.py，并建立稳定的项目启动方式。", [
paragraph("前面学过包内相对导入，也知道一个模块可以通过入口保护独立运行。现在会遇到一个问题：包里的 report.py 使用了 from .formatters import ...，直接执行 python report.py 可能失败。原因不是相对导入语法写错，而是文件路径执行与模块方式执行提供的运行上下文不同。python -m 就是解决这类问题的重要工具。"),
heading("1. 两种运行方式"),
code("python path/to/script.py", "按文件路径执行", "bash"),
code("python -m package.module", "按模块名称执行", "bash"),
paragraph("第一种方式告诉解释器要执行哪个文件路径；第二种方式告诉解释器要按导入系统找到哪个模块，并以主程序身份执行它。两种方式都可以运行 Python 代码，但模块身份、sys.path 的起点和包上下文可能不同。"),
heading("2. 创建一个可以比较的项目"),
code("report_app/\n├── report_app/\n│   ├── __init__.py\n│   ├── __main__.py\n│   ├── cli.py\n│   └── formatters.py\n└── README.md", "目录结构", "text"),
code("# report_app/formatters.py\ndef format_total(value):\n    return f\"合计：{value:.2f}\"", "formatters.py"),
code("# report_app/cli.py\nfrom .formatters import format_total\n\ndef main():\n    print(format_total(123.456))\n\nif __name__ == \"__main__\":\n    main()", "cli.py"),
paragraph("cli.py 使用相对导入 .formatters。若从项目根目录运行 python -m report_app.cli，Python 知道 cli 属于 report_app 包，因此能解析相对导入。直接执行包内部文件时，通常缺少这个包上下文。"),
code("cd report_app 的上一级目录\npython -m report_app.cli", "从项目根目录运行", "bash"),
code("合计：123.46", "运行结果", "text"),
heading("3. __main__.py：让整个包可以运行"),
code("# report_app/__main__.py\nfrom .cli import main\n\nmain()", "__main__.py"),
paragraph("当一个包中存在 __main__.py，就可以从包的上一级目录执行 python -m report_app。Python 会加载 report_app 包，再执行其中的 __main__.py。它相当于这个包的命令行入口。"),
code("python -m report_app", "运行整个包", "bash"),
paragraph("如果包作为可执行应用，__main__.py 应尽量薄：导入真正的入口函数并调用它。业务逻辑仍放在 cli.py 或其他业务模块中，避免 __main__.py 成为新的巨型文件。"),
heading("4. 为什么运行目录很重要"),
paragraph("python -m package.module 通常要求解释器能够从当前导入搜索路径找到顶层 package。最常见做法是在项目根目录执行命令。若从错误目录启动，Python 找不到 package 是正常的；这不是通过到处追加 sys.path 就应该解决的问题。"),
code("project-root/\n├── report_app/\n│   ├── __init__.py\n│   └── __main__.py\n└── tests/\n\n# 在 project-root 目录执行\npython -m report_app", "正确的启动位置", "text"),
heading("5. python -m 也能确保工具来自当前解释器"),
code("python -m pip --version\npython -m pip install requests\npython -m unittest discover -s tests", "常见的模块运行命令", "bash"),
paragraph("python -m pip 会使用当前 python 对应环境中的 pip 模块，避免命令行中的 pip 恰好指向另一个 Python 环境。类似地，python -m unittest 会使用当前解释器环境中的 unittest。对于虚拟环境项目，这是一个非常实用的习惯。"),
heading("6. 与直接执行文件的选择"),
concepts([
{title:"python script.py",text:"适合独立脚本、简单练习或明确以文件为入口的工具。"},
{title:"python -m package.module",text:"适合包内模块、需要包上下文的模块入口和项目工具。"},
{title:"python -m package",text:"适合包含 __main__.py 的可执行包。"},
{title:"python -m pip",text:"确保通过当前 python 解释器调用 pip。"}
]),
note("不要把 -m 当成安装命令", "python -m 负责按模块方式运行指定模块，不会自动安装项目，也不会替你创建虚拟环境。项目必须已经能被当前解释器的导入系统找到。"),
heading("7. 常见错误与排查"),
concepts(["No module named package：确认命令是否在项目根目录执行，以及顶层包是否存在。","attempted relative import with no known parent package：不要直接运行依赖相对导入的包内文件，改用 python -m package.module。","运行了错误环境：用 python -c \"import sys; print(sys.executable)\" 查看解释器路径。","包缺少可执行入口：python -m package 需要 package/__main__.py；只有 __init__.py 并不代表包自动可执行。"]),

heading("8. -m 不等于把文件路径换成点号"),
paragraph("python -m package.module 不是简单地把 package/module.py 改写成 package.module。解释器会按模块导入规则解析目标，并将目标模块作为主程序执行；这会影响 __name__、__spec__ 和包上下文。理解这个区别，才能解释为什么包内相对导入在模块方式运行时可以正常工作。"),
code("# 在项目根目录\npython -m report_app.cli\n\n# 不推荐直接执行包内文件\npython report_app/cli.py", "对比启动命令", "bash"),
heading("9. -m 的其他实用场景"),
code("python -m http.server 8000\npython -m json.tool data.json\npython -m unittest discover -s tests -v\npython -m pip list", "标准库和工具模块的常见用法", "bash"),
paragraph("http.server 可以快速启动本地静态文件服务器；json.tool 可以格式化或校验 JSON；unittest 可以发现并运行测试；pip 则用于管理当前解释器环境中的第三方包。这些工具都可以通过模块方式启动，不需要记忆每个工具脚本文件的具体路径。"),
heading("10. 为什么从项目根目录运行"),
paragraph("当你在项目根目录执行 python -m report_app 时，当前目录通常会成为导入搜索路径的一部分，解释器才能找到 report_app 这个顶层包。若从包目录内部运行，顶层包的父目录可能不在搜索路径中。团队应在 README 中写明工作目录和唯一推荐启动命令。"),
heading("11. 检查模块究竟从哪里运行"),
code("python -c \"import report_app; print(report_app.__file__)\"\npython -c \"import sys; print(sys.executable)\"", "检查包来源与解释器", "bash"),
paragraph("如果包被意外安装了另一个版本，或者项目中存在同名目录，打印 __file__ 能帮助确认实际导入位置。调试时要同时看包来源和 sys.executable：一个确认导入了哪份代码，一个确认由哪个 Python 环境执行。"),

practice("练习一：运行包内模块", "创建 tools 包，包含 __init__.py、formatters.py 和 cli.py。cli.py 从 .formatters 导入函数。分别尝试直接执行 cli.py 与从项目根目录执行 python -m tools.cli，记录差异并解释原因。", "tools/\n├── __init__.py\n├── formatters.py\n└── cli.py"),
practice("练习二：添加包入口", "在 tools 中添加 __main__.py，使 python -m tools 可以运行。要求 __main__.py 只负责导入并调用 cli.main()，不重复实现业务逻辑。", "# tools/__main__.py\nfrom .cli import main\n\nmain()"),
thinking("项目的启动契约", "一个项目 README 只写 python app/cli.py，但 cli.py 使用相对导入。为什么新成员在另一台电脑上可能无法运行？你会如何在 README 中明确工作目录和启动命令？"),
checklist(["能区分 python file.py 与 python -m package.module。","理解 -m 按模块名查找并提供包上下文。","能从项目根目录运行包内模块。","知道 __main__.py 的作用。","能使用 python -m package 运行可执行包。","理解 python -m pip 与当前解释器环境的关系。","能排查工作目录和导入路径相关错误。"])
]);
section.outcomes = ["能够解释文件路径执行与模块执行的关键差异。","能够使用 python -m package.module 运行包内模块。","能够通过 __main__.py 为 Package 建立统一入口，并使用 python -m 调用当前环境中的工具。"];
export const py_06_06 = section;
export default section;
