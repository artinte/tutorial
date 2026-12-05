/* =========================================================
   PYTHON QUICK START
   chapter10.js

   第十章：面向对象编程（OOP）
   每个小节独立维护，统一使用共享内容模块。
========================================================= */

import py_10_01 from "./chapter10/py-10-01.js";
import py_10_02 from "./chapter10/py-10-02.js";
import py_10_03 from "./chapter10/py-10-03.js";
import py_10_04 from "./chapter10/py-10-04.js";
import py_10_05 from "./chapter10/py-10-05.js";
import py_10_06 from "./chapter10/py-10-06.js";
import py_10_07 from "./chapter10/py-10-07.js";
import py_10_08 from "./chapter10/py-10-08.js";
import py_10_09 from "./chapter10/py-10-09.js";
import py_10_10 from "./chapter10/py-10-10.js";
import py_10_11 from "./chapter10/py-10-11.js";
import py_10_12 from "./chapter10/py-10-12.js";
import py_10_13 from "./chapter10/py-10-13.js";
import py_10_14 from "./chapter10/py-10-14.js";
import py_10_15 from "./chapter10/py-10-15.js";
import py_10_16 from "./chapter10/py-10-16.js";
import py_10_17 from "./chapter10/py-10-17.js";


const chapter10 = {

    id: "chapter-10",
    number: "10",
    title: "面向对象编程（OOP）",
    englishTitle: "Object-Oriented Programming",
    description: "从对象、状态和行为开始理解面向对象，重点学习封装、组合、委托、多态和职责设计，并通过订单系统练习使用对象构建真实程序。",

    objectives: [
        "理解对象、类、实例、属性和方法之间的关系",
        "能够定义类、创建实例并初始化对象状态",
        "理解 self、实例方法以及对象的状态与行为",
        "能够使用封装明确对象的职责边界",
        "能够使用组合组织多个对象并让它们协作",
        "理解委托如何将具体工作交给协作对象",
        "理解继承、方法重写以及继承的适用边界",
        "理解多态和鸭子类型并面向共同能力编程",
        "能够使用 dataclass 定义数据对象",
        "区分实例方法、类方法和静态方法",
        "理解特殊方法以及类属性和实例属性",
        "能够根据职责和变化原因设计清晰的类",
        "能够使用对象、组合和多态实现一个小型订单系统",
        "能够将 MNIST IDX 读取器重构为职责清晰的类，并使用组合组织数据集对象"
    ],

    sections: [
        py_10_01,
        py_10_02,
        py_10_03,
        py_10_04,
        py_10_05,
        py_10_06,
        py_10_07,
        py_10_08,
        py_10_09,
        py_10_10,
        py_10_11,
        py_10_12,
        py_10_13,
        py_10_14,
        py_10_15,
        py_10_16,
        py_10_17
    ]
};


export { chapter10 };
export default chapter10;
