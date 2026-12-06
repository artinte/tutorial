/* =========================================================
   DEEP LEARNING FUNDAMENTALS · CHAPTER 02
   全连接神经网络 / Fully Connected Network
========================================================= */

import { dl_02_01 } from "./chapter02/dl-02-01.js";
import { dl_02_02 } from "./chapter02/dl-02-02.js";
import { dl_02_03 } from "./chapter02/dl-02-03.js";
import { dl_02_04 } from "./chapter02/dl-02-04.js";
import { dl_02_05 } from "./chapter02/dl-02-05.js";
import { dl_02_06 } from "./chapter02/dl-02-06.js";

export const chapter02 = {
    id: "chapter-02",
    number: "02",
    title: "全连接神经网络",
    englishTitle: "Fully Connected Network",
    description: "本章迁移自 artinte/deep-learning 的 Fully Connected Network 主题。课程内容拆分为独立小节，后续按 Python Quick Start 的教材组织方式逐节补充完整讲解、公式、代码、输出分析与练习。",
    objectives: [
        "建立本章主题的整体知识框架",
        "理解各小节中的核心概念、数学表达和模型结构",
        "能够结合 PyTorch 示例理解相关方法的实现过程",
        "了解本章技术在实际深度学习任务中的应用"
    ],
    sections: [
        dl_02_01,
        dl_02_02,
        dl_02_03,
        dl_02_04,
        dl_02_05,
        dl_02_06
    ]
};

export default chapter02;
