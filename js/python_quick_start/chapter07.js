/* =========================================================
   PYTHON QUICK START · CHAPTER 07
   第七章：Python 标准库
========================================================= */

import py_07_01 from "./chapter07/py-07-01.js";
import py_07_02 from "./chapter07/py-07-02.js";
import py_07_03 from "./chapter07/py-07-03.js";
import py_07_04 from "./chapter07/py-07-04.js";
import py_07_05 from "./chapter07/py-07-05.js";
import py_07_06 from "./chapter07/py-07-06.js";
import py_07_07 from "./chapter07/py-07-07.js";
import py_07_08 from "./chapter07/py-07-08.js";
import py_07_09 from "./chapter07/py-07-09.js";
import py_07_10 from "./chapter07/py-07-10.js";
import py_07_11 from "./chapter07/py-07-11.js";
import py_07_12 from "./chapter07/py-07-12.js";
import py_07_13 from "./chapter07/py-07-13.js";
import py_07_14 from "./chapter07/py-07-14.js";
import py_07_15 from "./chapter07/py-07-15.js";
import py_07_16 from "./chapter07/py-07-16.js";

const chapter07 = {

    id: "chapter-07",

    number: "07",

    title: "Python 标准库",

    englishTitle: "The Python Standard Library",

    description:
        "不要把标准库学成函数大全。本章从整体视角理解 Python 标准库：它解决什么问题、如何按领域组织、如何查找和组合工具，以及如何利用标准库完成真实任务。",

    objectives: [
        "理解标准库、第三方库和项目自身代码的边界。",
        "建立按问题领域寻找标准库模块的能力。",
        "能够查阅官方文档并通过最小实验验证 API。",
        "使用 pathlib 和 os 完成常见文件系统与运行环境操作。",
        "使用 json、csv 和 re 处理常见数据交换与文本匹配任务。",
        "使用 collections、itertools 和 functools 表达常见数据处理模式。",
        "使用 math、random、statistics 和 datetime 完成基础计算与时间处理。",
        "使用 sys 获取 Python 解释器和程序运行环境信息。",
        "组合多个标准库模块构建可维护的小型实用程序。",
        "能够判断何时使用标准库、何时引入第三方依赖。",
        "使用 argparse、logging 和 shutil 将标准库能力整合为可维护的命令行工具。"
    ],

    sections: [
        py_07_01,
        py_07_02,
        py_07_03,
        py_07_04,
        py_07_05,
        py_07_06,
        py_07_07,
        py_07_08,
        py_07_09,
        py_07_10,
        py_07_11,
        py_07_12,
        py_07_13,
        py_07_14,
        py_07_15,
        py_07_16
    ]

};

export { chapter07 };

export default chapter07;
