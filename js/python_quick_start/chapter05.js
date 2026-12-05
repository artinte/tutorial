/* =========================================================
   PYTHON QUICK START · 第五章
   字符串与文本处理
========================================================= */

import { py_05_01 } from "./chapter05/py-05-01.js";
import { py_05_02 } from "./chapter05/py-05-02.js";
import { py_05_03 } from "./chapter05/py-05-03.js";
import { py_05_04 } from "./chapter05/py-05-04.js";
import { py_05_05 } from "./chapter05/py-05-05.js";
import { py_05_06 } from "./chapter05/py-05-06.js";
import { py_05_07 } from "./chapter05/py-05-07.js";
import { py_05_08 } from "./chapter05/py-05-08.js";

export const chapter05 = {
    id: "chapter-05",
    number: "05",
    title: "字符串与文本处理",
    englishTitle: "Strings and Text",
    description: "从字符串索引、切片和不可变性出发，系统掌握常用字符串方法、f-string 格式化、文本清洗与统计，并通过基础算法和综合项目练习，将字符串与前面学过的数据结构、循环和函数结合起来。",
    objectives: [
        "理解字符串的有序性、Unicode 文本特征和不可变性",
        "使用正向索引、负向索引和切片访问字符串",
        "掌握 strip、replace、split、join、find、count 等常用方法",
        "使用 f-string 和格式说明符生成可读文本",
        "清洗和标准化大小写、空白及格式不一致的文本",
        "使用 List、Dictionary 和 Set 完成文本统计与去重",
        "运用循环、条件和函数解决常见字符串算法问题",
        "独立完成具备词频统计和摘要输出能力的文本分析器",
        "使用日期格式化、备注搜索、分类标准化和 TSV 文本导入导出升级收支记录器"
    ],
    sections: [
        py_05_01,
        py_05_02,
        py_05_03,
        py_05_04,
        py_05_05,
        py_05_06,
        py_05_07,
        py_05_08
    ]
};

export default chapter05;
