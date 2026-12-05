/* =========================================================
   PYTHON QUICK START
   chapter14.js

   第 14 章：NumPy 与数值计算
   ---------------------------------------------------------
   保留原有 NumPy、Matplotlib 教学内容，拆分为独立小节模块。
========================================================= */

import {
    py_14_01,
    py_14_02,
    py_14_03,
    py_14_04,
    py_14_05,
    py_14_06,
    py_14_07,
    py_14_08,
    py_14_09,
    py_14_10,
    py_14_11,
    py_14_12,
    py_14_13,
    py_14_14,
    py_14_15,
    py_14_16,
    py_14_17,
    py_14_18,
    py_14_19,
    py_14_20
} from "./chapter14/index.js";


export const chapter14 = {

    id: "chapter-14",

    number: "14",

    title: "NumPy 与数值计算",

    englishTitle: "NumPy & Numerical Computing",

    description:
        "从 Python 原生数据结构进入科学计算。学习 ndarray、多维数组、索引与切片、向量化、矩阵运算、Broadcasting、统计、随机数和 Matplotlib 可视化，并建立机器学习数据 X、y、Feature 与 Target 的基础认识，最后将第十三章的文件自动化流水线升级为分批 NumPy 数据分析系统。",

    objectives: [
        "理解 NumPy ndarray 与 Python 原生 list 在数值计算中的差异",
        "能够创建和检查一维、多维 NumPy 数组",
        "掌握数组索引、切片与布尔索引",
        "理解向量化计算及其基本使用方式",
        "能够进行矩阵运算并理解 Broadcasting 规则",
        "能够使用 NumPy 完成常见统计和随机数据生成",
        "能够使用 Matplotlib 绘制常见数据图表并观察数据分布",
        "能够组合 NumPy 与 Matplotlib 完成基础数据分析",\n        "能够将 CSV 数据流水线扩展为分批 NumPy 数值分析系统",\n        "能够正确合并批次统计并区分数据错误与业务异常值",
        "理解机器学习中的样本、Feature、Target、X 与 y",
        "理解 NumPy 到 Tensor 的衔接，为机器学习和深度学习做好准备"
    ],

    sections: [
        py_14_01,
        py_14_02,
        py_14_03,
        py_14_04,
        py_14_05,
        py_14_06,
        py_14_07,
        py_14_08,
        py_14_09,
        py_14_10,
        py_14_11,
        py_14_12,
        py_14_13,
        py_14_14,
        py_14_15,
        py_14_16,
        py_14_17,
        py_14_18,
        py_14_19,
        py_14_20
    ]

};


export default chapter14;
