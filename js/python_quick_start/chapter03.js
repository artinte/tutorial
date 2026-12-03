/* 第三章：函数。每个小节独立维护。 */

import { py_03_01 } from "./chapter03/py-03-01.js";
import { py_03_02 } from "./chapter03/py-03-02.js";
import { py_03_03 } from "./chapter03/py-03-03.js";
import { py_03_04 } from "./chapter03/py-03-04.js";
import { py_03_05 } from "./chapter03/py-03-05.js";
import { py_03_06 } from "./chapter03/py-03-06.js";
import { py_03_07 } from "./chapter03/py-03-07.js";
import { py_03_08 } from "./chapter03/py-03-08.js";

export const chapter03 = {
    id: "chapter-03",
    number: "03",
    title: "函数：把程序组织起来",
    englishTitle: "Functions",
    description: "从定义和调用函数开始，逐步掌握参数、返回值、默认参数、关键字参数与作用域、可变参数与递归，再学习如何设计职责清晰的函数，并组合多个函数完成完整程序。",
    objectives: [
        "理解函数如何减少重复并组织程序",
        "使用 def 定义函数，使用参数接收数据",
        "使用 return 返回结果并区分 print 与 return",
        "使用默认参数和关键字参数设计灵活的函数接口",
        "理解局部作用域、全局作用域及变量生命周期",
        "使用 *args 和 **kwargs 处理数量不固定的位置参数与关键字参数",
        "理解递归的结束条件与递归步骤，编写简单递归函数",
        "将复杂任务拆分为职责清晰、可复用的函数",
        "组合函数、条件和循环完成小型程序"
    ],
    sections: [
        py_03_01,
        py_03_02,
        py_03_03,
        py_03_04,
        py_03_05,
        py_03_06,
        py_03_07,
        py_03_08
    ]
};

export default chapter03;
