/* =========================================================
   PYTHON QUICK START
   chapter09.js

   第九章：异常处理、调试与测试
   每个小节独立维护，统一使用共享内容模块。
========================================================= */

import py_09_01 from "./chapter09/py-09-01.js";
import py_09_02 from "./chapter09/py-09-02.js";
import py_09_03 from "./chapter09/py-09-03.js";
import py_09_04 from "./chapter09/py-09-04.js";
import py_09_05 from "./chapter09/py-09-05.js";
import py_09_06 from "./chapter09/py-09-06.js";
import py_09_07 from "./chapter09/py-09-07.js";
import py_09_08 from "./chapter09/py-09-08.js";
import py_09_09 from "./chapter09/py-09-09.js";
import py_09_10 from "./chapter09/py-09-10.js";
import py_09_11 from "./chapter09/py-09-11.js";
import py_09_12 from "./chapter09/py-09-12.js";
import py_09_13 from "./chapter09/py-09-13.js";
import py_09_14 from "./chapter09/py-09-14.js";
import py_09_15 from "./chapter09/py-09-15.js";
import py_09_16 from "./chapter09/py-09-16.js";
import py_09_17 from "./chapter09/py-09-17.js";


const chapter09 = {

    id: "chapter-09",
    number: "09",
    title: "异常处理、调试与测试",
    englishTitle: "Exceptions, Debugging & Testing",
    description: "从识别异常、阅读 traceback 到编写测试，系统掌握错误处理、调试和质量验证方法，让 Python 程序从“能运行”走向“可靠”。",

    objectives: [
        "理解程序错误的来源以及常见 Python 异常类型",
        "能够阅读 traceback 并定位异常发生的位置",
        "能够使用 try、except、else 和 finally 处理可预期错误",
        "能够使用 raise 和自定义异常表达业务错误",
        "理解 assert 的用途以及输入校验的边界",
        "能够按步骤复现、观察、定位和修复 Bug",
        "能够使用 print、pdb 和 IDE 断点调试程序",
        "能够使用 logging 记录运行过程和异常信息",
        "能够识别逻辑错误并检查边界条件",
        "能够使用 unittest 编写并运行基本测试",
        "能够通过防御式编程和回归测试提高程序可靠性",
        "能够为二进制文件读取器设计异常类型，并使用 unittest 测试损坏文件和边界条件"
    ],

    sections: [
        py_09_01,
        py_09_02,
        py_09_03,
        py_09_04,
        py_09_05,
        py_09_06,
        py_09_07,
        py_09_08,
        py_09_09,
        py_09_10,
        py_09_11,
        py_09_12,
        py_09_13,
        py_09_14,
        py_09_15,
        py_09_16,
        py_09_17
    ]
};


export { chapter09 };
export default chapter09;
