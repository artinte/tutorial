/* =========================================================
   DEEP LEARNING FUNDAMENTALS · CHAPTER 03
   卷积神经网络 / Convolutional Network
========================================================= */

import { dl_03_01 } from "./chapter03/dl-03-01.js";
import { dl_03_02 } from "./chapter03/dl-03-02.js";
import { dl_03_03 } from "./chapter03/dl-03-03.js";
import { dl_03_04 } from "./chapter03/dl-03-04.js";
import { dl_03_05 } from "./chapter03/dl-03-05.js";

export const chapter03 = {
    id: "chapter-03",
    number: "03",
    title: "卷积神经网络",
    englishTitle: "Convolutional Network",
    description: "本章迁移自 artinte/deep-learning 的 Convolutional Network 主题。课程内容拆分为独立小节，后续按 Python Quick Start 的教材组织方式逐节补充完整讲解、公式、代码、输出分析与练习。",
    objectives: [
        "建立本章主题的整体知识框架",
        "理解各小节中的核心概念、数学表达和模型结构",
        "能够结合 PyTorch 示例理解相关方法的实现过程",
        "了解本章技术在实际深度学习任务中的应用"
    ],
    sections: [
        dl_03_01,
        dl_03_02,
        dl_03_03,
        dl_03_04,
        dl_03_05
    ]
};

export default chapter03;
