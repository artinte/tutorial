import { paragraph, heading, code, practice, thinking, note, concepts, checklist, lesson } from "../../shared/content_blocks.js";

const section = lesson("py-06-05", "__name__ 与程序入口：让模块既能导入又能运行", "理解 __name__ 在直接执行和被导入时的不同取值，掌握 main() 与入口保护，并通过导入实验避免副作用。", [
paragraph("模块和包拆分后，一个文件可能有两种身份：作为程序直接运行，或作为模块被其他代码导入。若把演示代码、文件读写和程序流程直接写在模块顶层，其他程序只想复用一个函数时，也会意外触发这些操作。Python 的 __name__ 和入口保护正是为了解决这个问题。"),
heading("1. __name__ 是模块自己的属性"),
code("print(__name__)", "查看当前模块名称"),
paragraph("每个模块都有 __name__ 属性。Python 直接执行某个脚本文件时，会把该模块的 __name__ 设置为 __main__；通过 import 加载时，通常使用模块的导入名称，例如 tools.text_tools。这个值由 Python 在加载模块时设置，不需要也不应该手动赋值。"),
heading("2. 直接运行与被导入的对比"),
code("# identity.py\nprint(\"identity 的 __name__：\", __name__)", "identity.py"),
code("# run_direct.py\nimport identity\nprint(\"run_direct 的 __name__：\", __name__)", "run_direct.py"),
paragraph("在 identity.py 所在目录执行 python identity.py，会看到 identity 的 __name__ 是 __main__。执行 python run_direct.py 时，identity 是被导入的模块，其名称通常是 identity；run_direct.py 自己则是 __main__。"),
code("# 直接执行 identity.py\nidentity 的 __name__： __main__\n\n# 执行 run_direct.py\nidentity 的 __name__： identity\nrun_direct 的 __name__： __main__", "两种执行方式的典型输出", "text"),
heading("3. if __name__ == '__main__' 的作用"),
code("def greet(name):\n    return f\"你好，{name}！\"\n\ndef main():\n    print(greet(\"小林\"))\n\nif __name__ == \"__main__\":\n    main()", "推荐的脚本结构"),
paragraph("函数和类定义可以被其他模块导入；main() 把命令行交互或程序流程集中起来；入口保护确保 main() 只在该文件作为主程序运行时执行。其他模块 import 当前文件时，条件不成立，main() 不会自动运行。"),
heading("4. 为什么把程序流程放进 main()"),
concepts([
{title:"便于复用",text:"其他模块可以导入 greet() 等函数，而不会自动开始整套程序。"},
{title:"便于测试",text:"测试代码可以直接调用函数或 main()，并对输入输出进行控制。"},
{title:"便于阅读",text:"文件结构清楚地区分定义区和执行区。"},
{title:"便于扩展",text:"后续可以在 main() 中解析参数、处理异常、调用服务，而不把所有逻辑堆在模块顶层。"}
]),
heading("5. 反例：导入就执行危险操作"),
code("# bad_export.py（不推荐）\nfrom pathlib import Path\n\nPath(\"output.txt\").write_text(\"导出完成\", encoding=\"utf-8\")\nprint(\"文件已写入\")", "不推荐：顶层产生副作用"),
paragraph("任何导入 bad_export 的代码都会触发写文件。更好的方式是定义 export_report()，由 main() 或调用方在明确需要时调用。"),
code("# report.py\nfrom pathlib import Path\n\ndef export_report(path):\n    Path(path).write_text(\"导出完成\", encoding=\"utf-8\")\n\ndef main():\n    export_report(\"output.txt\")\n    print(\"文件已写入\")\n\nif __name__ == \"__main__\":\n    main()", "改进：把副作用放入显式函数"),
heading("6. 与测试代码的关系"),
code("# test_report.py\nfrom report import export_report\n\n# 导入 report 不会自动写 output.txt\n# 测试可以在临时目录中显式调用 export_report()", "测试代码可以安全导入模块"),
paragraph("入口保护并不意味着函数不能被调用。它只控制自动执行的入口。测试框架、另一个模块或命令行入口都可以显式调用 main() 或更细粒度的业务函数。"),
heading("7. 常见误区"),
concepts(["把 __name__ 写成 name：前后双下划线是变量名的一部分，拼写必须准确。","认为入口保护会阻止导入模块：不会；模块仍会加载，顶层定义仍会执行，只是不自动调用 main()。","把全部业务逻辑写在 main() 中：入口函数应负责协调，复杂规则仍应拆成可测试函数。","认为任何名为 main.py 的文件都自动得到 __main__：是否为 __main__ 取决于执行方式，不取决于文件名。"]),

heading("8. main() 可以设计成可测试的函数"),
paragraph("对于稍复杂的命令行程序，main() 可以接收参数列表，而不是直接依赖全局 sys.argv。这样测试时可以传入一组确定参数，避免测试代码必须模拟整个终端环境。"),
code("def parse_args(argv=None):\n    import argparse\n    parser = argparse.ArgumentParser()\n    parser.add_argument(\"--name\", default=\"Python\")\n    return parser.parse_args(argv)\n\ndef main(argv=None):\n    args = parse_args(argv)\n    print(f\"Hello, {args.name}!\")\n\nif __name__ == \"__main__\":\n    main()", "可测试的命令行入口"),
code("from app import main\n\nmain([\"--name\", \"Ada\"])  # 测试或其他 Python 代码显式调用", "从其他模块调用入口函数"),
paragraph("上面的 main(argv=None) 仍然可以在终端直接运行；没有传入 argv 时，argparse 会读取命令行参数。测试则可以传入列表。随着项目变大，可以把参数解析、业务服务和输出展示进一步拆分。"),
heading("9. 入口保护不是安全边界"),
paragraph("if __name__ == \"__main__\" 只是控制一段代码是否自动执行，不会阻止别人导入模块、访问公开函数或读取模块变量。它不是权限控制，也不是代码保护机制。不要把密钥或敏感操作的安全性寄托在入口保护上。"),
heading("10. 常见入口组织方式"),
concepts(["小脚本：少量函数 + main() + 入口保护。","可复用工具：业务函数放在模块中，命令行入口单独组织。","Package 应用：由 __main__.py 调用 cli.main()，通过 python -m package 启动。","可测试 CLI：让 main(argv=None) 接收可选参数，业务规则保持独立。"]),

practice("练习一：让文件可导入、可独立运行", "创建 calculator.py，定义 add、subtract 和 main。直接运行时打印演示结果；在另一个文件中导入 add 时，不应自动打印演示结果。", "def add(a, b):\n    return a + b\n\ndef main():\n    ...\n\nif __name__ == \"__main__\":\n    main()"),
practice("练习二：修复导入副作用", "给出一个导入时就创建文件、打印大量内容的模块。将文件操作移入函数，并通过入口保护让它既能被测试导入，也能独立执行。", "# 将顶层写文件语句移入 export_file()"),
thinking("模块初始化与入口职责", "为什么入口保护并不能阻止模块顶层所有代码执行？哪些代码适合放在模块顶层，哪些代码应该放进 main() 或业务函数？"),
checklist(["能解释 __name__ 的含义。","能区分直接执行和被导入时的 __name__。","能正确编写 if __name__ == '__main__'。","理解 main() 函数在程序结构中的职责。","能避免模块导入时意外执行文件、网络等副作用。","理解入口保护与单元测试、模块复用的关系。"])
]);
section.outcomes = ["能够解释 __name__ 在直接执行与导入时的不同取值。","能够使用 main() 和入口保护组织可复用、可独立运行的模块。","能够识别并消除导入时不必要的副作用。"];
export const py_06_05 = section;
export default section;
