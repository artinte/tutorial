/* =========================================================
   DEEP LEARNING FUNDAMENTALS · CHAPTER 05
   Transformer 架构 / Transformer
========================================================= */

import { dl_05_01 } from "./chapter05/dl-05-01.js";
import { dl_05_02 } from "./chapter05/dl-05-02.js";
import { dl_05_03 } from "./chapter05/dl-05-03.js";
import { dl_05_04 } from "./chapter05/dl-05-04.js";
import { dl_05_05 } from "./chapter05/dl-05-05.js";
import { dl_05_06 } from "./chapter05/dl-05-06.js";
import { dl_05_07 } from "./chapter05/dl-05-07.js";
import { dl_05_08 } from "./chapter05/dl-05-08.js";

export const chapter05 = {
    id: "chapter-05",
    number: "05",
    title: "Transformer 架构",
    englishTitle: "Transformer",
    description: "本章迁移自 artinte/deep-learning 的 Transformer 主题。课程内容拆分为独立小节，后续按 Python Quick Start 的教材组织方式逐节补充完整讲解、公式、代码、输出分析与练习。",
    objectives: [
        "建立本章主题的整体知识框架",
        "理解各小节中的核心概念、数学表达和模型结构",
        "能够结合 PyTorch 示例理解相关方法的实现过程",
        "了解本章技术在实际深度学习任务中的应用"
    ],
    sections: [
        dl_05_01,
        dl_05_02,
        dl_05_03,
        dl_05_04,
        dl_05_05,
        dl_05_06,
        dl_05_07,
        dl_05_08
    ]
};

export default chapter05;
