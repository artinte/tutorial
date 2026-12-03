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

export const chapter02 = {
    id: "chapter-02",
    number: "02",
    title: "让程序做决定和重复工作",
    englishTitle: "Control Flow",
    description:
        "学习比较运算、布尔逻辑、if / elif / else、for、while、break、continue 和循环 else，理解程序如何选择执行路径、重复处理数据以及控制循环结束。",
    objectives: [
        "使用比较运算和布尔逻辑表达判断条件",
        "根据不同条件组织 if / elif / else 分支",
        "使用 for 和 range() 遍历数据并完成计数与统计",
        "使用 while 编写有明确结束条件的循环",
        "合理使用 break、continue 和循环 else",
        "识别并修复常见控制流错误",
        "组合条件与循环独立完成数据分析程序"
    ],
    sections: [
        py_02_01,
        py_02_02,
        py_02_03,
        py_02_04,
        py_02_05,
        py_02_06,
        py_02_07,
        py_02_08
    ]
};

export default chapter02;
