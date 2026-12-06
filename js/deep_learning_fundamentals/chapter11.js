/* =========================================================
   DEEP LEARNING FUNDAMENTALS · CHAPTER 11
   PyTorch 扩展开发 / Extending PyTorch
========================================================= */

import { dl_11_01 } from "./chapter11/dl-11-01.js";
import { dl_11_02 } from "./chapter11/dl-11-02.js";
import { dl_11_03 } from "./chapter11/dl-11-03.js";
import { dl_11_04 } from "./chapter11/dl-11-04.js";

export const chapter11 = {
    id: "chapter-11",
    number: "11",
    title: "PyTorch 扩展开发",
    englishTitle: "Extending PyTorch",
    description: "本章迁移自 artinte/deep-learning 的 Extending PyTorch 主题。课程内容拆分为独立小节，后续按 Python Quick Start 的教材组织方式逐节补充完整讲解、公式、代码、输出分析与练习。",
    objectives: [
        "建立本章主题的整体知识框架",
        "理解各小节中的核心概念、数学表达和模型结构",
        "能够结合 PyTorch 示例理解相关方法的实现过程",
        "了解本章技术在实际深度学习任务中的应用"
    ],
    sections: [
        dl_11_01,
        dl_11_02,
        dl_11_03,
        dl_11_04
    ]
};

export default chapter11;
