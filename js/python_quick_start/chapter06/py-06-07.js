import { paragraph, heading, code, practice, thinking, note, concepts, checklist, lesson } from "../../shared/content_blocks.js";

const section = lesson("py-06-07", "第三方 Package 与 pip：管理项目依赖", "区分内置功能、标准库与第三方发行包，掌握 pip 安装、查询、版本约束和依赖清单的基本工作流。", [
paragraph("Python 自带大量功能，但并不会把所有领域的工具都放进解释器。项目经常使用社区维护的第三方库。本节要解决三个问题：一个库属于哪一类、如何把它安装到正确的 Python 环境、如何让其他开发者知道项目依赖什么。"),
heading("1. 内置功能、标准库与第三方发行包"),
concepts([
{title:"内置功能（Built-ins）",text:"解释器直接提供的名称和类型，例如 print、len、dict、list，不需要 import。"},
{title:"标准库（Standard Library）",text:"随 Python 安装提供的模块，例如 pathlib、json、datetime、statistics、sqlite3。"},
{title:"第三方包（Third-party distributions）",text:"需要额外安装的项目，例如 requests、pytest、fastapi。通常通过 PyPI 等包索引分发。"}
]),
paragraph("注意“发行包名称”和“导入名称”不一定相同。例如安装包名和 import 名称可能存在连字符、下划线或不同命名；安装成功后应以项目文档中的导入方式为准。"),
heading("2. pip 是什么"),
paragraph("pip 是 Python 最常见的第三方发行包安装工具。它会根据当前环境和配置，从包索引下载发行包及其依赖，并安装到对应环境。pip 本身并不是 Python 语言关键字，也不是标准库模块。"),
code("python -m pip --version\npython -m pip install requests", "检查 pip 并安装 requests", "bash"),
paragraph("推荐使用 python -m pip，而不是不加判断地直接执行 pip。这样可以明确由当前 python 解释器启动 pip，减少“包装在 A 环境、程序却运行在 B 环境”的问题。"),
heading("3. 查询、升级和卸载"),
code("python -m pip show requests\npython -m pip list\npython -m pip install --upgrade requests\npython -m pip uninstall requests", "常用 pip 命令", "bash"),
paragraph("show 查看单个发行包的元信息；list 查看环境中已安装的发行包；install --upgrade 尝试升级；uninstall 卸载。升级前应考虑项目兼容性，不要在生产环境中无验证地批量升级依赖。"),
heading("4. 版本约束为什么重要"),
paragraph("同一个包的新旧版本可能存在 API 变化。项目如果只写 requests，其他人安装时可能得到不同版本。requirements.txt 可以记录版本约束，让环境更容易复现。"),
code("requests==2.32.3\npytest>=8.0,<9.0", "版本约束示例", "text"),
paragraph("== 表示固定版本；>= 表示不低于某版本；< 表示低于某版本；逗号表示约束同时成立。教学示例中的版本号用于说明语法，真实项目应根据实际测试结果选择并维护版本，不要盲目复制旧版本号。"),
heading("5. requirements.txt 工作流"),
code("# requirements.txt\nrequests==2.32.3\npytest>=8.0,<9.0", "依赖清单"),
code("python -m pip install -r requirements.txt", "根据依赖清单安装", "bash"),
paragraph("requirements.txt 是常见的依赖清单格式。它可以让其他开发者安装项目需要的包，但并不自动包含 Python 解释器版本、操作系统级依赖、数据库服务或系统库。项目文档仍应说明这些外部前提。"),
heading("6. pip freeze 与手工维护依赖"),
code("python -m pip freeze > requirements.txt\npython -m pip freeze", "导出当前环境中的已安装发行包", "bash"),
paragraph("pip freeze 会列出当前环境中安装的发行包及版本，适合记录一个已验证环境的快照。但如果开发环境装了许多与项目无关的工具，直接 freeze 可能把它们也写进去。小项目可以手工维护直接依赖；团队项目则应区分直接依赖与间接依赖，并考虑锁定工具或 pyproject.toml 等现代项目配置方式。"),
heading("7. 安装包与导入模块的区别"),
code("python -m pip install beautifulsoup4", "安装发行包", "bash"),
code("from bs4 import BeautifulSoup", "在代码中导入模块"),
paragraph("安装动作发生在终端环境管理层；import 发生在 Python 程序运行时。pip install 成功不代表任何目录下的任意 Python 都能导入它：必须确保运行程序的解释器与安装包的环境一致。"),
heading("8. 依赖安全与维护习惯"),
concepts(["只安装项目确实需要的依赖，减少攻击面和维护负担。","优先选择维护活跃、文档清楚、许可证适合项目的发行包。","升级依赖后运行测试，避免只看安装成功就认为项目兼容。","不要把包含账号、令牌或私有索引凭据的 pip 配置提交到仓库。","不要把虚拟环境目录 .venv 提交到 Git；提交依赖声明和项目说明。"]),

heading("9. 直接依赖与间接依赖"),
paragraph("如果你的代码直接 import requests，那么 requests 是项目的直接依赖。如果 requests 又依赖其他发行包，那些包通常属于间接依赖。安装工具会解析并安装依赖关系，但维护项目时应优先明确声明自己直接使用的库，而不是把某个环境中所有间接依赖都当成业务依赖手工维护。"),
heading("10. 检查依赖是否存在冲突"),
code("python -m pip check\npython -m pip show requests\npython -m pip list --outdated", "检查依赖关系和可升级项", "bash"),
paragraph("pip check 会检查已安装发行包的依赖要求是否满足；它不能证明你的业务代码与新版本 API 完全兼容。pip list --outdated 只是列出可升级信息，不代表应该立即升级。升级之后仍要运行项目测试。"),
heading("11. requirements.txt 中可以写什么"),
code("# 项目直接依赖\nrequests>=2.32,<3\npytest>=8,<9\n\n# 本地开发时可额外安装的工具可单独记录\n# pytest-cov>=5,<7", "依赖清单示例"),
paragraph("requirements.txt 支持注释和版本约束，也支持从其他 requirements 文件引入约束。大型项目可以拆分运行依赖和开发依赖，避免生产环境安装只用于测试或格式化的工具。文件格式与 pyproject.toml 的项目元数据不同，不要把两者的用途混为一谈。"),
heading("12. 包名与模块名不同的例子"),
code("python -m pip install beautifulsoup4\n\n# Python 代码中使用的导入名称\nfrom bs4 import BeautifulSoup", "发行包名称与导入名称"),
paragraph("安装命令里的 beautifulsoup4 是发行包名，代码中的 bs4 是导入包名。判断某个库如何导入，应查看该项目文档，而不是机械地把 pip install 后的字符串复制到 import 后面。"),

practice("练习一：安装并验证 requests", "在虚拟环境中使用 python -m pip 安装 requests，输出 requests.__version__ 与 requests.__file__，并确认它来自当前项目环境。", "import requests\nprint(requests.__version__)\nprint(requests.__file__)"),
practice("练习二：维护依赖清单", "为一个使用 requests 和 pytest 的小项目创建 requirements.txt，安装依赖，再用 pip show 与 pip list 检查。说明为什么 freeze 结果可能比项目直接依赖更多。", "requests>=2.32,<3\npytest>=8,<9"),
thinking("可复现不只是一个文件", "两台电脑都执行 pip install -r requirements.txt，为什么仍可能出现运行结果不同？请考虑 Python 版本、操作系统、系统依赖、环境变量和外部服务。"),
checklist(["能区分内置功能、标准库和第三方发行包。","能使用 python -m pip 安装、查询、升级和卸载包。","能理解发行包名称与 import 名称可能不同。","能编写并使用 requirements.txt。","理解 pip freeze 的用途与局限。","知道依赖升级需要测试验证。"])
]);
section.outcomes = ["能够区分 Python 内置功能、标准库和第三方发行包。","能够使用当前解释器对应的 pip 管理依赖。","能够编写依赖清单并理解版本约束、freeze 快照和可复现环境的边界。"];
export const py_06_07 = section;
export default section;
