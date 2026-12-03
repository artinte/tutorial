/* =========================================================
   PYTHON QUICK START · 第六章
   py-06-08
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

export const py_06_08 =         lesson(
            "py-06-08",

            "虚拟环境：让不同项目互不干扰",

            "理解 .venv、项目隔离和依赖环境。",

            [

                paragraph(
                    "假设你的电脑上同时有两个 Python 项目。项目 A 需要 requests 的旧版本，而项目 B 需要新版本。如果所有 Package 都安装到同一个全局 Python 环境中，就可能发生版本冲突。"
                ),

                diagram(
                    "为什么需要虚拟环境",
                    `
<div class="ds-diagram venv-diagram">

    <div class="venv-global">
        <strong>系统 Python</strong>
        <span>所有项目混在一起</span>
    </div>

    <div class="venv-arrow">
        ↓
    </div>

    <div class="venv-projects">

        <div>
            <strong>项目 A</strong>
            <span>.venv</span>
            <small>requests 旧版本</small>
        </div>

        <div>
            <strong>项目 B</strong>
            <span>.venv</span>
            <small>requests 新版本</small>
        </div>

    </div>

</div>
                    `,
                    "虚拟环境让不同项目拥有相对独立的 Python 依赖环境。"
                ),

                paragraph(
                    "创建虚拟环境非常简单。"
                ),

                code(
                    `python -m venv .venv`,
                    "创建虚拟环境",
                    "bash"
                ),

                paragraph(
                    "执行之后，项目目录中通常会出现 .venv 目录。"
                ),

                code(
                    `my_project/
│
├── .venv/
├── main.py
├── requirements.txt
└── README.md`,
                    "项目结构",
                    "text"
                ),

                paragraph(
                    "激活虚拟环境的命令会根据操作系统不同而有所区别。Windows PowerShell 通常使用："
                ),

                code(
                    `.venv\\Scripts\\Activate.ps1`,
                    "Windows PowerShell",
                    "powershell"
                ),

                paragraph(
                    "Windows CMD 可以使用："
                ),

                code(
                    `.venv\\Scripts\\activate.bat`,
                    "Windows CMD",
                    "bat"
                ),

                paragraph(
                    "macOS 和 Linux 通常使用："
                ),

                code(
                    `source .venv/bin/activate`,
                    "macOS / Linux",
                    "bash"
                ),

                paragraph(
                    "激活之后安装的 Package 会进入这个项目对应的环境，而不是简单地污染系统环境。"
                ),

                code(
                    `python -m pip install requests`,
                    "安装项目依赖",
                    "bash"
                ),

                paragraph(
                    "完成项目以后，可以把当前环境中的依赖保存下来。"
                ),

                code(
                    `python -m pip freeze > requirements.txt`,
                    "导出依赖",
                    "bash"
                ),

                paragraph(
                    "以后在另一台机器上创建新的虚拟环境，再执行："
                ),

                code(
                    `python -m pip install -r requirements.txt`,
                    "恢复项目依赖",
                    "bash"
                ),

                paragraph(
                    "这样就形成了一个非常经典的 Python 项目工作流。"
                ),

                diagram(
                    "Python 项目环境工作流",
                    `
<div class="ds-diagram environment-flow">

    <div class="environment-step">
        <strong>创建项目</strong>
        <span>mkdir project</span>
    </div>

    <div class="environment-arrow">
        →
    </div>

    <div class="environment-step">
        <strong>创建 .venv</strong>
        <span>python -m venv .venv</span>
    </div>

    <div class="environment-arrow">
        →
    </div>

    <div class="environment-step">
        <strong>安装依赖</strong>
        <span>pip install</span>
    </div>

    <div class="environment-arrow">
        →
    </div>

    <div class="environment-step">
        <strong>记录依赖</strong>
        <span>requirements.txt</span>
    </div>

</div>
                    `,
                    "这是非常典型的 Python 项目环境管理流程。"
                ),

                concepts([
                    "虚拟环境用于隔离项目依赖",
                    "python -m venv .venv 创建虚拟环境",
                    ".venv 是非常常见的目录名称",
                    "不同项目可以拥有不同依赖版本",
                    "requirements.txt 可以记录依赖"
                ]),

                practice(
                    "练习 64：创建项目环境",
                    "为一个新的 Python 项目创建 .venv，并安装一个第三方 Package。"
                ),

                practice(
                    "练习 65：保存项目依赖",
                    "使用 pip freeze 将当前环境中的依赖保存到 requirements.txt。"
                ),

                thinking(
                    "思考",
                    "如果一个项目可以正常运行，但换到另一台电脑就无法运行，你觉得问题可能在哪里？虚拟环境和 requirements.txt 分别解决了什么问题？"
                )
            ]
        );

py_06_08.outcomes = [
    "能使用 python -m venv .venv 创建项目虚拟环境",
    "能在 Windows、macOS 或 Linux 中激活和退出虚拟环境",
    "能确认当前解释器和 pip 指向项目虚拟环境",
    "能解释虚拟环境如何隔离不同项目的依赖"
];

export default py_06_08;
