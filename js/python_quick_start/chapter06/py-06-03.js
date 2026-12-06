import { paragraph, heading, code, practice, thinking, note, concepts, checklist, lesson } from "../../shared/content_blocks.js";

const section = lesson("py-06-03", "模块导入机制：Python 如何找到、加载和缓存模块", "深入理解模块对象、命名空间、sys.path、sys.modules、首次导入与重复导入，并通过可运行实验观察导入过程。", [
paragraph("前两节学会了写 import，但只会写语法还不够。遇到 ModuleNotFoundError、同名文件遮蔽、导入时意外执行代码时，需要知道解释器究竟做了什么。本节按一次 import 的真实过程展开：先查找模块，再创建并初始化模块对象，最后把模块缓存起来。"),
heading("1. 模块不是文本复制，而是一个对象"),
code("# geometry.py\nPI = 3.1415926\n\ndef circle_area(radius):\n    return PI * radius ** 2", "geometry.py"),
code("import geometry\n\nprint(type(geometry))\nprint(geometry.__name__)\nprint(geometry.circle_area(2))", "main.py"),
paragraph("geometry 是一个模块对象。模块内部的变量、函数和类通过模块对象的属性访问。geometry.circle_area 并不是把函数复制到 main.py，而是从 geometry 对象上取得这个函数对象。模块有自己的全局命名空间，因此两个模块都定义名为 VERSION 的变量并不会自动互相覆盖。"),
heading("2. 一次 import 大致经历哪些步骤"),
concepts([
{title:"查找",text:"解释器根据模块名和导入搜索规则寻找可加载的模块。"},
{title:"创建模块对象",text:"找到可加载对象后，导入系统创建模块对象，并准备其命名空间。"},
{title:"执行初始化代码",text:"首次加载时执行模块顶层语句，建立变量、函数和类定义。"},
{title:"缓存与绑定",text:"模块对象通常登记在 sys.modules 中，导入语句再把模块名或成员名绑定到调用方。"}
]),
paragraph("这是帮助理解的流程模型。Python 导入系统还支持内置模块、冻结模块、扩展模块、导入钩子和自定义 finder/loader；本章先掌握日常项目中最常遇到的文件模块和包。"),
heading("3. sys.path：Python 到哪里寻找模块"),
code("import sys\n\nfor index, path in enumerate(sys.path):\n    print(index, path)", "查看当前解释器的模块搜索路径"),
paragraph("sys.path 是一个目录路径列表。普通文件模块的查找会使用导入系统提供的 finder/loader 机制，其中 sys.path 是常见文件系统导入的重要搜索依据。它通常受到启动方式、脚本位置、当前工作目录、PYTHONPATH 和 Python 安装环境等因素影响。不要把 sys.path 简化理解成“永远只搜索当前目录”。"),
code("project/\n├── app.py\n└── helpers/\n    └── text_tools.py", "示例目录", "text"),
code("# app.py\nfrom helpers import text_tools\n\nprint(text_tools.clean(\"  hello  \"))", "app.py（目录还需按包规则组织，后续课程会展开）"),
paragraph("当 Python 找不到模块时，先确认运行入口、当前工作目录、包结构和解释器环境。不要把随意追加 sys.path 当成首选修复方式；它会让项目依赖隐含的路径修改，增加部署和测试的不确定性。"),
heading("4. sys.modules：模块缓存"),
code("# counter_module.py\nprint(\"counter_module 初始化一次\")\nVALUE = 42", "counter_module.py"),
code("import sys\nimport counter_module\nimport counter_module\n\nprint(counter_module.VALUE)\nprint(\"已缓存：\", \"counter_module\" in sys.modules)\nprint(sys.modules[\"counter_module\"] is counter_module)", "main.py"),
code("counter_module 初始化一次\n42\n已缓存： True\nTrue", "典型运行结果", "text"),
paragraph("同一解释器进程中，模块首次成功导入后通常会缓存在 sys.modules。再次 import 时，导入系统通常复用缓存中的模块对象，不会重新执行模块顶层代码。缓存的作用是避免重复初始化，也保证同一个模块名通常对应同一个模块对象。"),
note("不要把 reload 当成日常刷新按钮", "importlib.reload() 会重新执行模块代码，但不会神奇地更新所有已经从旧模块导入出去的对象引用；复杂程序中热重载可能造成状态不一致。初学阶段优先重启 Python 进程，获得干净的导入状态。"),
heading("5. 模块顶层代码为什么要保持克制"),
code("# settings.py\nprint(\"加载设置模块\")\nTIMEOUT = 10\n\ndef connect():\n    print(\"真正建立连接\")", "settings.py"),
code("import settings\nprint(\"导入结束\")\nsettings.connect()", "main.py"),
code("加载设置模块\n导入结束\n真正建立连接", "输出顺序", "text"),
paragraph("导入时会执行模块顶层语句，所以顶层可以放常量、函数定义、类定义和轻量初始化；需要用户明确触发的行为，例如删除文件、连接远程服务、启动任务、发送邮件，应封装在函数中，交由程序入口调用。"),
heading("6. 同名模块遮蔽"),
paragraph("如果项目中创建 json.py、random.py、email.py、typing.py 等与标准库或常用依赖重名的文件，导入时可能先命中项目中的文件，导致标准库导入失败或行为异常。错误信息有时会表现为模块缺少某个属性，未必直接提示“命名冲突”。"),
code("# 不推荐的项目文件名\njson.py\nrandom.py\nemail.py\n\n# 推荐\njson_helpers.py\nrandom_data.py\nemail_service.py", "文件命名对比", "text"),
heading("7. 循环导入：依赖关系形成环"),
code("# a.py\nfrom b import make_b\n\ndef make_a():\n    return \"A\" + make_b()", "a.py"),
code("# b.py\nfrom a import make_a\n\ndef make_b():\n    return \"B\" + make_a()", "b.py（示意循环依赖）"),
paragraph("A 导入 B，B 初始化时又导入尚未完成初始化的 A，可能访问到尚未定义的名称。解决问题的根本方式通常是重新设计依赖方向：把双方共享的基础逻辑移到第三个模块，或让高层模块调用低层模块，而不是互相导入。延迟导入有时能缓解初始化顺序问题，但不应掩盖糟糕的模块边界。"),
heading("8. 导入问题的排查顺序"),
concepts(["确认当前运行的是哪个 Python：python -c \"import sys; print(sys.executable)\"。","确认当前工作目录：python -c \"import os; print(os.getcwd())\"。","确认模块文件名、目录层级和大小写拼写。","打印 sys.path，检查预期目录是否在搜索路径中。","检查是否存在同名 .py 文件或残留缓存目录。","检查 traceback 指向的是哪个文件，确认实际加载的模块路径。"]),

heading("9. 通过 find_spec 预览模块解析结果"),
code("from importlib.util import find_spec\n\nfor name in (\"json\", \"pathlib\", \"requests\", \"module_that_does_not_exist\"):\n    spec = find_spec(name)\n    print(name, None if spec is None else spec.origin)", "查看模块解析位置"),
paragraph("find_spec() 可以帮助诊断模块是否能被当前导入系统解析，以及解析到哪个来源。对普通文件模块，origin 往往能显示实际文件路径；对内置或命名空间模块，origin 的表现可能不同。它是排查工具，不应替代正常的 import，也不要为了“让它返回路径”而随意改动搜索路径。"),
heading("10. 当前工作目录、脚本目录与 sys.path 不是同一个概念"),
paragraph("os.getcwd() 返回进程当前工作目录；__file__ 通常表示当前模块文件的位置；sys.path 是导入系统使用的搜索位置列表。三者用途不同。用户可以从项目根目录执行脚本，也可以从其他目录传入脚本绝对路径；这时工作目录与脚本目录可能不相同。"),
code("import os\nimport sys\nfrom pathlib import Path\n\nprint(\"cwd：\", os.getcwd())\nprint(\"当前文件：\", Path(__file__).resolve())\nprint(\"搜索路径首项：\", sys.path[0])", "对比三个路径信息"),
heading("11. 为什么不建议随意修改 sys.path"),
paragraph("在临时实验中，sys.path.insert(0, ...) 可以验证一个目录是否能被导入；但把这种修改散落在业务代码中，会让导入行为依赖执行顺序和隐含路径。更可靠的方式是建立明确的 Package、从项目根目录运行，或按项目规范安装当前项目。"),

practice("练习一：观察模块缓存", "创建 message.py，在模块顶层打印一条初始化信息。主程序连续 import 两次，观察信息出现几次；再输出 sys.modules 中对应对象，并解释结果。", "# message.py\nprint(\"module loaded\")\n\n# main.py 中连续导入两次"),
practice("练习二：定位遮蔽问题", "创建一个名为 random.py 的文件并尝试 import random，观察 random.__file__ 指向哪里。随后把文件改名为 random_data.py，重新运行并说明差异。", "import random\nprint(random.__file__)"),
thinking("模块缓存与程序状态", "如果一个模块在导入时读取配置文件并把结果保存在全局变量中，之后配置文件发生变化，再次 import 为什么通常不会自动重新读取？这对长期运行的服务意味着什么？"),
checklist(["能说明模块对象和模块命名空间的关系。","理解导入查找、初始化、缓存和名称绑定的基本过程。","能查看 sys.path 并理解它对导入的影响。","能使用 sys.modules 观察模块缓存。","知道导入时顶层代码会执行。","能识别同名模块遮蔽和循环导入的风险。","能按顺序排查 ModuleNotFoundError。"])
]);
section.outcomes = ["能够解释 Python 模块对象、命名空间和导入缓存。","能够使用 sys.path、sys.modules 和 __file__ 观察模块导入行为。","能够分析导入时副作用、同名模块遮蔽和循环导入，并提出结构性修复方案。"];
export const py_06_03 = section;
export default section;
