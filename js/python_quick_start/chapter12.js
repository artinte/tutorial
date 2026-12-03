/* =========================================================
   PYTHON QUICK START
   chapter12.js
   第十二章：Python 设计模式与程序架构
========================================================= */

import py_12_01 from "./chapter12/py-12-01.js";
import py_12_02 from "./chapter12/py-12-02.js";
import py_12_03 from "./chapter12/py-12-03.js";
import py_12_04 from "./chapter12/py-12-04.js";
import py_12_05 from "./chapter12/py-12-05.js";
import py_12_06 from "./chapter12/py-12-06.js";
import py_12_07 from "./chapter12/py-12-07.js";
import py_12_08 from "./chapter12/py-12-08.js";
import py_12_09 from "./chapter12/py-12-09.js";
import py_12_10 from "./chapter12/py-12-10.js";
import py_12_11 from "./chapter12/py-12-11.js";
import py_12_12 from "./chapter12/py-12-12.js";
import py_12_13 from "./chapter12/py-12-13.js";
import py_12_14 from "./chapter12/py-12-14.js";
import py_12_15 from "./chapter12/py-12-15.js";
import py_12_16 from "./chapter12/py-12-16.js";


export const chapter12 = {
    id: "chapter-12",
    number: "12",
    title: "Python 设计模式与程序架构",
    englishTitle: "Design Patterns & Software Architecture",
    description: "从“代码能够运行”进入“代码能够长期维护”。学习职责分离、低耦合、组合、依赖注入，以及 Strategy、Factory、Adapter、Facade、Observer、Singleton、MVC、MVP 等经典设计思想。",
    objectives: [
        "理解程序规模增长后为什么需要明确的模块边界与软件设计",
        "能够运用职责分离、单一职责、高内聚和低耦合原则组织代码",
        "理解组合优先与依赖注入，并能够通过替换依赖支持测试",
        "能够根据变化点选择 Strategy、Factory、Adapter 和 Facade 等模式",
        "理解 Observer 与事件机制的发布订阅关系及适用场景",
        "理解 Singleton 的实例控制方式及全局状态带来的风险",
        "区分 MVC 与 MVP 中 Model、View、Controller 和 Presenter 的职责",
        "能够设计 Controller、Service、Repository 等常见业务层次",
        "能够判断何时使用设计模式并避免过度设计",
        "能够组合多种设计思想构建可扩展、可测试的小型应用"
    ],
    sections: [
        py_12_01,
        py_12_02,
        py_12_03,
        py_12_04,
        py_12_05,
        py_12_06,
        py_12_07,
        py_12_08,
        py_12_09,
        py_12_10,
        py_12_11,
        py_12_12,
        py_12_13,
        py_12_14,
        py_12_15,
        py_12_16
    ]
};


export default chapter12;
