import {
    paragraph,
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


export const py_15_04 = lesson(
            "py-15-04",

            "一个真正的 Python 项目长什么样？",

            "从单个 .py 文件进入真正的项目结构。",

            [

                code(
                    `my_project/
│
├── pyproject.toml
│
├── src/
│   └── my_project/
│       ├── __init__.py
│       ├── main.py
│       ├── models.py
│       ├── services.py
│       └── repository.py
│
├── tests/
│   ├── test_models.py
│   └── test_services.py
│
├── README.md
│
└── .gitignore`,
                    "现代 Python 项目结构",
                    "text"
                ),

                paragraph(
                    "你会发现，一个真实项目已经不再是“写一个 Python 文件”。代码、测试、配置、文档和依赖都成为项目的一部分。"
                ),

                concepts([
                    "src：源代码",
                    "tests：测试",
                    "README：项目说明",
                    "pyproject.toml：项目与工具配置",
                    ".gitignore：版本控制忽略规则"
                ]),

                paragraph(
                    "第 6 章已经学习过 Module、Package 和虚拟环境。现在可以把这些知识组合起来，形成一个完整 Python 项目的概念。"
                ),

                practice(
                    "项目练习 113：建立 Python 项目骨架",

                    "创建一个包含 src、tests、README 和 pyproject.toml 的最小 Python 项目。"
                )
            ]
        );


py_15_04.outcomes = [
    "组织包含入口、业务模块、配置和测试的 Python 项目目录",
    "说明 pyproject.toml、模块导入和项目运行入口的基本职责"
];


export default py_15_04;
