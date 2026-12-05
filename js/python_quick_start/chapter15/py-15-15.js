import {
    paragraph, code, practice, thinking, note, callout, concepts, checklist, lesson
} from "../../shared/content_blocks.js";

export const py_15_15 = lesson(
    "py-15-15",
    "依赖管理：让项目在另一台电脑上也能运行",
    "理解虚拟环境、依赖声明、开发依赖和可复现安装。",
    [
        paragraph("代码能够在自己的电脑运行，不代表项目已经具备可交付性。不同项目可能需要不同版本的 NumPy、pytest 或 FastAPI。把依赖安装到系统 Python 中，容易造成版本冲突。虚拟环境为每个项目隔离解释器环境和第三方包。"),
        code(`# 在项目根目录创建虚拟环境
python -m venv .venv

# Windows PowerShell
.venv\\Scripts\\Activate.ps1

# macOS / Linux
source .venv/bin/activate

python -m pip install --upgrade pip
python -m pip install numpy pytest`,
        "创建并使用虚拟环境"),
        paragraph("依赖不能只靠口头说明或某个人电脑上的安装记录。现代 Python 项目通常在 pyproject.toml 中声明项目元数据、运行依赖和开发工具。下面是一个精简示例；版本范围应结合项目兼容性策略确定。"),
        code(`[build-system]
requires = ["setuptools>=68"]
build-backend = "setuptools.build_meta"

[project]
name = "order-analytics"
version = "0.1.0"
requires-python = ">=3.11"
dependencies = [
    "numpy>=1.26,<3",
]

[project.optional-dependencies]
dev = [
    "pytest>=8",
    "pytest-cov>=5",
]`,
        "用 pyproject.toml 声明依赖"),
        code(`# 安装项目及开发依赖
python -m pip install -e ".[dev]"

# 检查依赖冲突
python -m pip check

# 运行测试
python -m pytest`,
        "可编辑安装与依赖检查"),
        paragraph("pyproject.toml 描述项目需要什么；锁定文件则记录一次解析后实际使用的依赖版本，帮助团队和 CI 重现环境。pip-tools、uv、Poetry 等工具各有工作流，不必在入门阶段同时学习多个。团队应选定一种并把生成锁文件的方式写入 README。"),
        callout("不要提交虚拟环境", ".venv 通常应加入 .gitignore。不要把整个虚拟环境目录提交到 Git；提交项目配置和团队约定使用的锁定文件即可。"),
        concepts(["每个项目独立虚拟环境", "pyproject.toml 声明元数据和依赖", "运行依赖与开发依赖分开", "锁定文件提高可复现性", "CI 使用相同安装流程", "避免随意升级生产依赖"]),
        practice("练习 115：为两个综合项目整理依赖", "分别列出订单分析项目和 MNIST 项目的直接依赖。创建虚拟环境，按项目声明安装，并记录一条从克隆仓库到运行测试的完整命令流程。")
    ]
);
py_15_15.outcomes = ["创建并使用项目虚拟环境", "在 pyproject.toml 中区分运行依赖和开发依赖", "解释依赖声明与锁定文件的区别"];
export default py_15_15;
