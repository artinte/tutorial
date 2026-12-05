/* 第三章：函数。每个小节独立维护。 */

import { py_03_01 } from "./chapter03/py-03-01.js";
import { py_03_02 } from "./chapter03/py-03-02.js";
import { py_03_03 } from "./chapter03/py-03-03.js";
import { py_03_04 } from "./chapter03/py-03-04.js";
import { py_03_05 } from "./chapter03/py-03-05.js";
import { py_03_06 } from "./chapter03/py-03-06.js";
import { py_03_07 } from "./chapter03/py-03-07.js";
import { py_03_08 } from "./chapter03/py-03-08.js";
import { py_03_09 } from "./chapter03/py-03-09.js";
import { py_03_10 } from "./chapter03/py-03-10.js";
import { py_03_11 } from "./chapter03/py-03-11.js";
import { py_03_12 } from "./chapter03/py-03-12.js";

export const chapter03 = {
    id: "chapter-03",
    number: "03",
    title: "函数：把程序组织起来",
    englishTitle: "Functions",
    description: "从函数定义、参数和返回值出发，逐步掌握默认参数、作用域、可变参数、对象修改与默认值陷阱；再学习函数设计、递归、文档字符串、类型注解和基本测试，最后组合多个函数完成完整程序。",
    objectives: [
        "理解函数如何减少重复并组织程序",
        "使用 def 定义函数，使用参数接收数据",
        "使用 return 返回结果并区分 print 与 return",
        "使用默认参数和关键字参数设计清晰的函数接口",
        "理解局部作用域、全局作用域及变量生命周期",
        "使用 *args 和 **kwargs 处理数量不固定的参数",
        "理解可变对象的修改行为，避免可变默认参数陷阱",
        "将复杂任务拆分为职责清晰、可复用的函数",
        "理解递归的结束条件与递归步骤，并比较递归和循环",
        "使用文档字符串、类型注解和断言表达、检查函数行为",
        "组合函数、条件和循环完成小型程序",
        "通过综合项目掌握参数校验、异常处理、函数拆分和自动化测试"
    ],
    sections: [
        py_03_01,
        py_03_02,
        py_03_03,
        py_03_04,
        py_03_07,
        py_03_09,
        py_03_05,
        py_03_08,
        py_03_10,
        py_03_11,
        py_03_06,
        py_03_12
    ]
};

export default chapter03;
