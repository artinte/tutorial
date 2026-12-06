/* =========================================================
   DEEP LEARNING FUNDAMENTALS · CHAPTER 15
   图神经网络 / Graph Neural Network
========================================================= */

import { dl_15_01 } from "./chapter15/dl-15-01.js";
import { dl_15_02 } from "./chapter15/dl-15-02.js";
import { dl_15_03 } from "./chapter15/dl-15-03.js";
import { dl_15_04 } from "./chapter15/dl-15-04.js";
import { dl_15_05 } from "./chapter15/dl-15-05.js";

export const chapter15 = {
    id: "chapter-15",
    number: "15",
    title: "图神经网络",
    englishTitle: "Graph Neural Network",
    description: "本章迁移自 artinte/deep-learning 的 Graph Neural Network 主题。课程内容拆分为独立小节，后续按 Python Quick Start 的教材组织方式逐节补充完整讲解、公式、代码、输出分析与练习。",
    objectives: [
        "建立本章主题的整体知识框架",
        "理解各小节中的核心概念、数学表达和模型结构",
        "能够结合 PyTorch 示例理解相关方法的实现过程",
        "了解本章技术在实际深度学习任务中的应用"
    ],
    sections: [
        dl_15_01,
        dl_15_02,
        dl_15_03,
        dl_15_04,
        dl_15_05
    ]
};

export default chapter15;
