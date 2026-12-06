/* =========================================================
   DEEP LEARNING FUNDAMENTALS · CHAPTER 07
   文本智能任务 / Text
========================================================= */

import { dl_07_01 } from "./chapter07/dl-07-01.js";
import { dl_07_02 } from "./chapter07/dl-07-02.js";
import { dl_07_03 } from "./chapter07/dl-07-03.js";
import { dl_07_04 } from "./chapter07/dl-07-04.js";

export const chapter07 = {
    id: "chapter-07",
    number: "07",
    title: "文本智能任务",
    englishTitle: "Text",
    description: "本章迁移自 artinte/deep-learning 的 Text 主题。课程内容拆分为独立小节，后续按 Python Quick Start 的教材组织方式逐节补充完整讲解、公式、代码、输出分析与练习。",
    objectives: [
        "建立本章主题的整体知识框架",
        "理解各小节中的核心概念、数学表达和模型结构",
        "能够结合 PyTorch 示例理解相关方法的实现过程",
        "了解本章技术在实际深度学习任务中的应用"
    ],
    sections: [
        dl_07_01,
        dl_07_02,
        dl_07_03,
        dl_07_04
    ]
};

export default chapter07;
