/* =========================================================
   PYTHON QUICK START
   chapter11.js
   第十一章：Pythonic 数据处理：推导式、迭代器与生成器
========================================================= */

import py_11_01 from "./chapter11/py-11-01.js";
import py_11_02 from "./chapter11/py-11-02.js";
import py_11_03 from "./chapter11/py-11-03.js";
import py_11_04 from "./chapter11/py-11-04.js";
import py_11_05 from "./chapter11/py-11-05.js";
import py_11_06 from "./chapter11/py-11-06.js";
import py_11_07 from "./chapter11/py-11-07.js";
import py_11_08 from "./chapter11/py-11-08.js";
import py_11_09 from "./chapter11/py-11-09.js";
import py_11_10 from "./chapter11/py-11-10.js";
import py_11_11 from "./chapter11/py-11-11.js";
import py_11_12 from "./chapter11/py-11-12.js";
import py_11_13 from "./chapter11/py-11-13.js";
import py_11_14 from "./chapter11/py-11-14.js";
import py_11_15 from "./chapter11/py-11-15.js";
import py_11_16 from "./chapter11/py-11-16.js";


export const chapter11 = {
    id: "chapter-11",
    number: "11",
    title: "Pythonic 数据处理：推导式、迭代器与生成器",
    englishTitle: "Pythonic Data Processing: Comprehensions, Iterators & Generators",
    description: "从推导式、迭代器和生成器出发，逐步构建按需处理的数据管道，并通过 Dataset、DataLoader 和 mini-batch 训练示例理解 Python 数据处理与深度学习数据加载之间的联系。",
    objectives: [
        "理解 Pythonic 数据处理强调清晰表达意图，而不只是缩短代码",
        "能够使用列表、字典和集合推导式完成映射、过滤与去重",
        "能够使用 enumerate、zip、any、all 和 sorted 处理集合数据",
        "理解 Iterable、Iterator、iter()、next() 与 StopIteration 的关系",
        "能够编写使用 yield 的生成器，并解释惰性计算",
        "能够使用生成器表达式和数据管道按需处理数据",
        "理解 Dataset、DataLoader、batch、shuffle 与 collate 的职责",
        "能够读懂一个基本的 PyTorch mini-batch 训练流程",
        "能够根据数据规模、复用需求和内存约束选择 list 或 generator",
        "能够独立构建可迭代、可分批处理的小型数据管道"
],
    sections: [
        py_11_01,
        py_11_02,
        py_11_03,
        py_11_04,
        py_11_05,
        py_11_06,
        py_11_07,
        py_11_08,
        py_11_09,
        py_11_10,
        py_11_11,
        py_11_12,
        py_11_13,
        py_11_14,
        py_11_15,
        py_11_16
    ]
};


export default chapter11;
