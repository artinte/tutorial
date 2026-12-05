/* =========================================================
   PYTHON QUICK START
   chapter15.js

   第 15 章：现代 Python 工程与项目实践
   ---------------------------------------------------------
   保留原有 13 个教学小节，并拆分为独立模块。
========================================================= */

import {
    py_15_01,
    py_15_02,
    py_15_03,
    py_15_04,
    py_15_05,
    py_15_06,
    py_15_07,
    py_15_08,
    py_15_09,
    py_15_10,
    py_15_11,
    py_15_12,
    py_15_13,
    py_15_14,
    py_15_15,
    py_15_16,
    py_15_17,
    py_15_18,
    py_15_19
} from "./chapter15/index.js";


export const chapter15 = {

    id: "chapter-15",

    number: "15",

    title: "现代 Python 工程与项目实践",

    englishTitle: "Modern Python Engineering & Project Practice",

    description:
        "从 Python 语言学习进入真实项目工程。承接订单自动化流水线与 MNIST 数据处理项目，系统实践项目配置、依赖管理、类型契约、分层测试、性能分析和可维护性，并理解 CLI、Web API、数据科学与 AI 开发的工程形态。",

    objectives: [
        "理解现代 Python 项目的常见形态与开发方向",
        "使用配置文件、环境变量和命令行参数管理项目配置",
        "使用虚拟环境与 pyproject.toml 管理项目依赖",
        "使用 Protocol、TypedDict 等类型工具表达模块契约",
        "组织单元测试、集成测试、测试夹具与覆盖率",
        "使用 timeit、cProfile 和 tracemalloc 定位性能瓶颈",
        "为真实项目建立清晰模块边界、日志、文档和交付流程",
        "掌握 Type Hints 的基本写法，并能表达常见数据结构",
        "使用 dataclass 建模结构化数据",
        "理解项目目录、模块边界和 pyproject.toml 的基本作用",
        "掌握 Mock、边界条件与外部依赖隔离等测试思路",
        "理解 CLI、Web API 和服务程序的基本接口形态",
        "认识 Python 在数据科学、机器学习和深度学习中的技术生态",
        "能够通过官方文档和最小实验解决陌生 API 的使用问题",
        "理解 AI 辅助编程中的验证、审查和安全责任",
        "能够规划一个结构清晰、可测试、可持续扩展的 Python 项目"
    ],

    sections: [
        py_15_01,
        py_15_02,
        py_15_03,
        py_15_04,
        py_15_05,
        py_15_06,
        py_15_07,
        py_15_08,
        py_15_09,
        py_15_10,
        py_15_11,
        py_15_14,
        py_15_15,
        py_15_16,
        py_15_17,
        py_15_18,
        py_15_19,
        py_15_12,
        py_15_13
    ]

};


export default chapter15;
