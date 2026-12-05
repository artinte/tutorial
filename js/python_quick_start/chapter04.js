/* =========================================================
   PYTHON QUICK START · 第四章
   Python 数据结构
========================================================= */

import { py_04_01 } from "./chapter04/py-04-01.js";
import { py_04_02 } from "./chapter04/py-04-02.js";
import { py_04_03 } from "./chapter04/py-04-03.js";
import { py_04_04 } from "./chapter04/py-04-04.js";
import { py_04_05 } from "./chapter04/py-04-05.js";
import { py_04_06 } from "./chapter04/py-04-06.js";
import { py_04_07 } from "./chapter04/py-04-07.js";

export const chapter04 = {
    id: "chapter-04",
    number: "04",
    title: "Python 数据结构",
    englishTitle: "Python Data Structures",
    description: "系统学习 List、Tuple、Dictionary、Set 的创建、访问、修改、遍历与常用方法，并通过嵌套数据和订单统计案例，掌握真实程序中的数据组织与处理方式。",
    objectives: [
        "理解列表、元组、字典和集合的特点及适用场景",
        "使用索引、切片、遍历和列表方法处理序列数据",
        "理解可变与不可变数据结构的区别",
        "使用字典组织键值数据并进行安全读取、更新和遍历",
        "使用集合去重并完成交集、并集、差集等集合运算",
        "组合多种数据结构读取和处理嵌套数据",
        "完成学生成绩分析、商品库存管理和订单金额汇总",
        "使用 JSON 文件保存和恢复收支记录，处理文件异常并编写持久化测试"
    ],
    sections: [
        py_04_01,
        py_04_02,
        py_04_03,
        py_04_04,
        py_04_05,
        py_04_06,
        py_04_07
    ]
};

export default chapter04;
