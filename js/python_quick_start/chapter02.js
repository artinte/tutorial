/* =========================================================
   PYTHON QUICK START · 第 02 章
   控制流程：让程序做决定和重复工作
   本章 12 个小节独立维护，统一使用 shared/content_blocks.js
========================================================= */

import { py_02_01 } from "./chapter02/py-02-01.js";
import { py_02_02 } from "./chapter02/py-02-02.js";
import { py_02_09 } from "./chapter02/py-02-09.js";
import { py_02_12 } from "./chapter02/py-02-12.js";
import { py_02_03 } from "./chapter02/py-02-03.js";
import { py_02_10 } from "./chapter02/py-02-10.js";
import { py_02_11 } from "./chapter02/py-02-11.js";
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
        "从布尔表达式和条件规则开始，系统学习 if / elif / else、边界测试、match / case、for、range、enumerate、zip、嵌套循环、while、break、continue 与循环 else。通过真实业务判断、二维数据处理、循环调试和成绩分析项目，理解程序如何选择执行路径、重复处理数据并可靠地结束任务。",
    objectives: [
        "理解 bool、比较运算、逻辑运算、真值测试和短路求值",
        "使用 if / elif / else 组织互斥分支，设计无遗漏的条件规则",
        "使用边界值、等价类和真值表验证条件逻辑",
        "理解 match / case 的结构化匹配能力及其适用边界",
        "使用 for 遍历字符串、列表、字典和其他可迭代对象",
        "准确使用 range 的起点、终点和步长",
        "使用 enumerate 和 zip 处理索引及多组对应数据",
        "使用嵌套循环处理二维列表、表格和组合数据",
        "使用 while 编写由状态和条件控制的循环",
        "正确使用 break、continue 和循环 else",
        "识别条件分支与循环中的边界、缩进和状态更新错误",
        "独立完成包含校验、统计、汇总和测试的控制流程序"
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
