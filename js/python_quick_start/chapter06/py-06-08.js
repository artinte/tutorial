import { paragraph, heading, code, practice, thinking, note, concepts, checklist, lesson } from "../../shared/content_blocks.js";

const section = lesson("py-06-08", "虚拟环境：隔离项目解释器与依赖", "理解全局环境的版本冲突，创建和激活 .venv，验证解释器路径，安装依赖并重建环境。", [
paragraph("上一节学习了 pip，但如果多个项目共用同一个 Python 环境，项目 A 升级某个包可能破坏项目 B。虚拟环境为项目提供独立的包安装位置，让依赖版本可以分别管理。它隔离的是 Python 环境中的包，不是完整的操作系统容器，也不会自动隔离数据库、环境变量或系统命令。"),
heading("1. 为什么全局安装容易产生冲突"),
paragraph("假设项目 A 依赖某库的旧 API，项目 B 使用新 API。如果两者共用一个 site-packages，升级操作可能让其中一个项目无法运行。虚拟环境让每个项目有自己的解释器启动入口和 site-packages 目录，降低依赖互相影响的概率。"),
code("电脑\n├── 项目 A/.venv/  → 依赖版本 A\n├── 项目 B/.venv/  → 依赖版本 B\n└── 系统 Python      → 不直接混装项目依赖", "环境隔离示意", "text"),
heading("2. 创建虚拟环境"),
code("python -m venv .venv", "在项目根目录创建环境", "bash"),
paragraph("venv 是 Python 标准库提供的虚拟环境创建模块。命令中的 .venv 是目录名约定，也可以使用其他名称；项目中常用 .venv，是因为它明确且容易配置编辑器忽略。创建后不要手动编辑其中的文件。"),
code("my_project/\n├── .venv/\n├── main.py\n├── requirements.txt\n└── README.md", "创建后的项目结构", "text"),
heading("3. 激活虚拟环境"),
code("# Windows PowerShell\n.venv\\Scripts\\Activate.ps1\n\n# Windows CMD\n.venv\\Scripts\\activate.bat\n\n# macOS / Linux\nsource .venv/bin/activate", "不同终端的激活命令", "bash"),
paragraph("激活通常会调整当前终端会话的 PATH，让 python 和相关命令优先指向虚拟环境。激活命令因操作系统和 shell 不同而不同。如果 PowerShell 的执行策略阻止脚本运行，应按组织设备策略处理，不要为了运行一个项目随意降低整台机器的安全策略。"),
heading("4. 确认当前使用的是哪个 Python"),
code("python -c \"import sys; print(sys.executable)\"\npython -m pip --version\npython -c \"import site; print(site.getsitepackages())\"", "检查解释器与安装位置", "bash"),
paragraph("不要只凭终端前缀判断环境是否正确。sys.executable 会显示当前 Python 可执行文件路径；pip --version 会显示 pip 所在位置。两者应指向项目虚拟环境。"),
heading("5. 在虚拟环境中安装依赖"),
code("python -m pip install requests\npython -m pip show requests", "安装并检查项目依赖", "bash"),
paragraph("激活环境后执行 python -m pip，包会安装到当前虚拟环境。即使不激活，也可以直接调用虚拟环境中的 Python 可执行文件来安装和运行；关键是始终使用同一个解释器路径。"),
heading("6. 保存依赖并在新环境中重建"),
code("python -m pip freeze > requirements.txt", "记录当前环境", "bash"),
code("# 在另一台机器或新环境中\npython -m venv .venv\n# 激活 .venv 后\npython -m pip install -r requirements.txt", "重建依赖环境", "bash"),
paragraph("依赖清单记录包版本，但不包含虚拟环境本身。重建时应使用兼容的 Python 版本，并根据项目说明准备必要的系统依赖。不要复制整个 .venv 目录到另一台电脑；虚拟环境通常包含与路径、平台和解释器有关的信息，应在目标环境重新创建。"),
heading("7. 退出、删除与忽略"),
code("deactivate", "退出当前虚拟环境", "bash"),
paragraph("删除虚拟环境通常就是删除 .venv 目录；前提是已经退出环境且确认目录中没有需要保留的数据。Git 项目通常应在 .gitignore 中加入 .venv/，不要把环境二进制文件提交到版本库。"),
code("# .gitignore\n.venv/\n__pycache__/\n*.py[cod]", ".gitignore 示例", "text"),
heading("8. 编辑器与运行配置"),
paragraph("VS Code、PyCharm 等编辑器通常允许为项目选择 Python Interpreter。应选择项目 .venv 中的解释器，否则编辑器可能提示找不到已安装的包，或运行时仍使用系统 Python。终端激活、编辑器解释器和测试运行器最好指向同一个环境。"),
heading("9. 常见问题"),
concepts(["命令找不到 python：检查 Python 安装和 PATH，Windows 也可能使用 py 启动器。","pip 装了包却 import 失败：检查 pip --version 与 sys.executable 是否属于同一个环境。","激活后仍运行系统 Python：重新打开终端，检查 shell 激活脚本是否执行成功。","换电脑后 .venv 无法使用：不要复制旧环境，重新创建并安装依赖。","requirements.txt 缺包：确认依赖清单是否覆盖项目直接依赖，而不是只记录了某次不完整环境。"]),

heading("10. 不激活也可以使用虚拟环境"),
paragraph("激活虚拟环境只是让当前终端更方便地找到它的 Python。你也可以直接调用虚拟环境中的解释器：Windows 使用 .venv\\Scripts\\python.exe；macOS 和 Linux 使用 .venv/bin/python。这样在脚本、自动化任务或编辑器配置中可以明确指定解释器，不依赖终端是否激活。"),
code("# Windows PowerShell\n.venv\\Scripts\\python.exe -m pip install requests\n.venv\\Scripts\\python.exe main.py\n\n# macOS / Linux\n.venv/bin/python -m pip install requests\n.venv/bin/python main.py", "直接使用虚拟环境解释器", "bash"),
heading("11. 虚拟环境不等于容器"),
paragraph("venv 主要隔离 Python 包安装位置，并使用当前基础 Python 安装作为起点。它不会提供独立操作系统、独立内核、数据库或系统级动态库，也不会自动固定 Python 主次版本。需要系统级隔离时，应考虑容器或其他部署方案；本章先掌握 Python 项目自身的依赖隔离。"),
heading("12. 创建环境时指定 Python 解释器"),
code("# Windows（已安装 Python Launcher 时）\npy -3.12 -m venv .venv\n\n# macOS / Linux（示例）\npython3.12 -m venv .venv", "选择基础 Python 版本", "bash"),
paragraph("这里的版本号只是命令示例。应根据项目实际支持范围选择已安装的 Python 版本。虚拟环境创建后，升级系统 Python 不会自动把现有虚拟环境切换到新版本；需要重建环境并重新安装依赖。"),
heading("13. 团队项目中的环境约定"),
concepts(["在 README 中说明支持的 Python 版本。","统一虚拟环境目录名，例如 .venv。","把 .venv、__pycache__ 和本地临时文件加入 .gitignore。","使用 python -m pip 管理当前解释器中的包。","依赖发生变化时同步更新依赖声明，并运行测试。","不要提交虚拟环境目录，也不要把个人机器上的绝对路径写进项目配置。"]),

practice("练习一：建立独立环境", "为一个新目录创建 .venv，激活后输出 sys.executable、pip --version，并安装 requests。截图或记录路径，证明安装位置位于项目环境中。", "python -m venv .venv\n# 激活后\npython -c \"import sys; print(sys.executable)\""),
practice("练习二：从零重建环境", "记录项目依赖到 requirements.txt，退出环境，删除 .venv，再重新创建并安装依赖。验证主程序仍可运行。", "python -m pip freeze > requirements.txt\n# 删除并重新创建 .venv，再安装"),
thinking("虚拟环境的边界", "虚拟环境解决了 Python 包版本冲突，为什么它不能保证整个应用在任何电脑上都完全一致？请列出至少三类仍需额外管理的环境因素。"),
checklist(["能解释共享全局环境导致的依赖冲突。","能使用 python -m venv .venv 创建虚拟环境。","知道 Windows、macOS 和 Linux 的常见激活方式。","能使用 sys.executable 和 pip --version 验证环境。","能在虚拟环境中安装和重建依赖。","知道如何退出环境以及忽略 .venv。","理解虚拟环境的隔离范围和局限。"])
]);
section.outcomes = ["能够创建、激活、验证和退出 Python 虚拟环境。","能够确保 pip 与运行程序使用同一个解释器环境。","能够通过依赖清单重建环境，并正确处理 .venv 的版本控制。"];
export const py_06_08 = section;
export default section;
