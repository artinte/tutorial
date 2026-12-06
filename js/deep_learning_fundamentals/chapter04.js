/* =========================================================
   DEEP LEARNING FUNDAMENTALS · CHAPTER 04
   循环神经网络 / Recurrent Network
========================================================= */

import { dl_04_01 } from "./chapter04/dl-04-01.js";
import { dl_04_02 } from "./chapter04/dl-04-02.js";
import { dl_04_03 } from "./chapter04/dl-04-03.js";
import { dl_04_04 } from "./chapter04/dl-04-04.js";
import { dl_04_05 } from "./chapter04/dl-04-05.js";
import { dl_04_06 } from "./chapter04/dl-04-06.js";

export const chapter04 = {
    id: "chapter-04",
    number: "04",
    title: "循环神经网络",
    englishTitle: "Recurrent Network",
    description: "本章迁移自 artinte/deep-learning 的 Recurrent Network 主题。课程内容拆分为独立小节，后续按 Python Quick Start 的教材组织方式逐节补充完整讲解、公式、代码、输出分析与练习。",
    objectives: [
        "建立本章主题的整体知识框架",
        "理解各小节中的核心概念、数学表达和模型结构",
        "能够结合 PyTorch 示例理解相关方法的实现过程",
        "了解本章技术在实际深度学习任务中的应用"
    ],
    sections: [
        dl_04_01,
        dl_04_02,
        dl_04_03,
        dl_04_04,
        dl_04_05,
        dl_04_06
    ]
};

export default chapter04;
