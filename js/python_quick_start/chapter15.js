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
    py_15_13
} from "./chapter15/index.js";


export const chapter15 = {

    id: "chapter-15",

    number: "15",

    title: "现代 Python 工程与项目实践",

    englishTitle: "Modern Python Engineering & Project Practice",

    description:
        "从 Python 语言学习进入真实项目开发。学习类型标注、数据建模、项目结构、依赖隔离与测试，认识 CLI、Web API、数据科学和 AI 开发的工程形态，并通过文档检索与 AI 辅助编程实践建立可验证、可维护的项目开发习惯。",

    objectives: [
        "理解现代 Python 项目的常见形态与开发方向",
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
        py_15_12,
        py_15_13
    ]

};


export default chapter15;
