/* =========================================================
   PYTHON QUICK START · 第六章
   模块、Package 与 Python 环境
========================================================= */

import { py_06_01 } from "./chapter06/py-06-01.js";
import { py_06_02 } from "./chapter06/py-06-02.js";
import { py_06_03 } from "./chapter06/py-06-03.js";
import { py_06_04 } from "./chapter06/py-06-04.js";
import { py_06_05 } from "./chapter06/py-06-05.js";
import { py_06_06 } from "./chapter06/py-06-06.js";
import { py_06_07 } from "./chapter06/py-06-07.js";
import { py_06_08 } from "./chapter06/py-06-08.js";
import { py_06_09 } from "./chapter06/py-06-09.js";
import { py_06_10 } from "./chapter06/py-06-10.js";

export const chapter06 = {
    id: "chapter-06",
    number: "06",
    title: "模块、Package 与 Python 环境",
    englishTitle: "Modules, Packages & Environments",
    description: "从单文件脚本迈向多文件项目，系统掌握 Module、import、Package、程序入口、python -m、第三方依赖、pip、requirements.txt 和虚拟环境，并通过完整项目练习建立可维护、可复现的 Python 项目结构。",
    objectives: [
        "理解 Module 的概念以及拆分模块的意义",
        "掌握 import、from ... import 和 as 别名等导入方式",
        "理解模块名称空间、导入执行过程和模块缓存",
        "使用 Package 与目录结构组织多个相关模块",
        "理解 __name__ 并使用 main 入口保护程序启动逻辑",
        "理解 python -m 的模块运行方式",
        "区分 Python 内置功能、标准库和第三方 Package",
        "使用 python -m pip 安装、查看和管理第三方依赖",
        "使用 requirements.txt 记录并复现项目依赖",
        "创建、激活和管理项目虚拟环境",
        "独立组织包含入口、数据、业务模块和项目环境的多文件程序",
        "将收支记录器拆分为模型、存储、文本处理、业务服务和命令行入口等独立模块",
        "使用相对导入、__main__.py 和 python -m 组织并启动 Package",
        "通过虚拟环境和自动化测试维护可复现的多文件项目"
    ],
    sections: [
        py_06_01,
        py_06_02,
        py_06_03,
        py_06_04,
        py_06_05,
        py_06_06,
        py_06_07,
        py_06_08,
        py_06_09,
        py_06_10
    ]
};

export default chapter06;
