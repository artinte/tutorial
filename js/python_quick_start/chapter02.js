/* =========================================================
   PYTHON QUICK START · 第 02 章
   控制流程：让程序做决定和重复工作
   每个小节独立维护，内容块统一来自 shared/content_blocks.js
========================================================= */

import { py_02_01 } from "./chapter02/py-02-01.js";
import { py_02_02 } from "./chapter02/py-02-02.js";
import { py_02_03 } from "./chapter02/py-02-03.js";
import { py_02_04 } from "./chapter02/py-02-04.js";
import { py_02_05 } from "./chapter02/py-02-05.js";
import { py_02_06 } from "./chapter02/py-02-06.js";
import { py_02_07 } from "./chapter02/py-02-07.js";
import { py_02_08 } from "./chapter02/py-02-08.js";
import { py_02_09 } from "./chapter02/py-02-09.js";
import { py_02_10 } from "./chapter02/py-02-10.js";
import { py_02_11 } from "./chapter02/py-02-11.js";
import { py_02_12 } from "./chapter02/py-02-12.js";

export const chapter02 = {
    id: "chapter-02",
    number: "02",
    title: "让程序做决定和重复工作",
    englishTitle: "Control Flow",
    description:
        "系统学习条件设计、if / elif / else、match / case、for、range、enumerate、zip、嵌套循环、while、break、continue 和循环 else；通过边界测试、二维数据处理与综合项目，掌握程序如何选择路径、重复处理数据并控制执行过程。",
    objectives: [
        "使用比较运算和布尔逻辑表达判断条件",
        "根据不同条件组织 if / elif / else 分支，并设计可靠的边界判断",
        "理解 match / case 的适用场景，并与 if / elif 做出选择",
        "使用 for、range()、enumerate() 和 zip() 遍历数据",
        "使用嵌套循环处理二维列表、表格和组合数据",
        "使用 while 编写有明确结束条件的循环",
        "合理使用 break、continue 和循环 else",
        "识别并修复常见控制流错误",
        "组合条件与循环独立完成数据分析程序"
    ],
    sections: [
        py_02_01,
        py_02_02,
        py_02_09,
        py_02_12,
        py_02_03,
        py_02_10,
        py_02_11,
        py_02_04,
        py_02_05,
        py_02_06,
        py_02_07,
        py_02_08
    ]
};

export default chapter02;
