/* =========================================================
   PYTHON QUICK START · CHAPTER 08
   第八章：文件、JSON、CSV 与真实数据
========================================================= */

import py_08_01 from "./chapter08/py-08-01.js";
import py_08_02 from "./chapter08/py-08-02.js";
import py_08_03 from "./chapter08/py-08-03.js";
import py_08_04 from "./chapter08/py-08-04.js";
import py_08_05 from "./chapter08/py-08-05.js";
import py_08_06 from "./chapter08/py-08-06.js";
import py_08_07 from "./chapter08/py-08-07.js";
import py_08_08 from "./chapter08/py-08-08.js";
import py_08_09 from "./chapter08/py-08-09.js";
import py_08_10 from "./chapter08/py-08-10.js";
import py_08_11 from "./chapter08/py-08-11.js";
import py_08_12 from "./chapter08/py-08-12.js";
import py_08_13 from "./chapter08/py-08-13.js";
import py_08_14 from "./chapter08/py-08-14.js";
import py_08_15 from "./chapter08/py-08-15.js";
import py_08_16 from "./chapter08/py-08-16.js";

const chapter08 = {

    id: "chapter-08",

    number: "08",

    title: "文件、JSON、CSV 与真实数据",

    englishTitle: "Files and Real-World Data",

    description:
        "从普通文本文件开始，逐步理解文本编码、JSON、CSV、文件系统、二进制数据和 MNIST IDX 格式，完整经历从原始字节到结构化数据的解析过程。",

    objectives: [
        "理解变量与文件的区别，以及数据持久化的意义。",
        "使用 with open() 读取、写入和追加文本文件。",
        "理解字符、字节与文本编码之间的关系。",
        "使用 JSON 和 CSV 保存、读取和交换结构化数据。",
        "使用 pathlib 自动遍历、筛选和管理文件。",
        "区分文本文件与二进制文件，并理解 bytes 的用途。",
        "使用 struct 按照明确的字节布局解析二进制数据。",
        "理解 MNIST IDX 文件头、图像像素和标签的组织方式。",
        "将原始字节转换为可操作的 Python 数据结构。",
        "组合标准库实现可校验、可扩展的真实数据读取器。",
        "使用文件偏移量和生成器实现二进制数据的随机访问与流式读取。"
    ],

    sections: [
        py_08_01,
        py_08_02,
        py_08_03,
        py_08_04,
        py_08_05,
        py_08_06,
        py_08_07,
        py_08_08,
        py_08_09,
        py_08_10,
        py_08_11,
        py_08_12,
        py_08_13,
        py_08_14,
        py_08_15,
        py_08_16
    ]

};

export { chapter08 };

export default chapter08;
