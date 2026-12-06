/* =========================================================
   DEEP LEARNING FUNDAMENTALS · CHAPTER 13
   模型优化 / Model Optimization
========================================================= */

import { dl_13_01 } from "./chapter13/dl-13-01.js";
import { dl_13_02 } from "./chapter13/dl-13-02.js";
import { dl_13_03 } from "./chapter13/dl-13-03.js";
import { dl_13_04 } from "./chapter13/dl-13-04.js";

export const chapter13 = {
    id: "chapter-13",
    number: "13",
    title: "模型优化",
    englishTitle: "Model Optimization",
    description: "本章迁移自 artinte/deep-learning 的 Model Optimization 主题。课程内容拆分为独立小节，后续按 Python Quick Start 的教材组织方式逐节补充完整讲解、公式、代码、输出分析与练习。",
    objectives: [
        "建立本章主题的整体知识框架",
        "理解各小节中的核心概念、数学表达和模型结构",
        "能够结合 PyTorch 示例理解相关方法的实现过程",
        "了解本章技术在实际深度学习任务中的应用"
    ],
    sections: [
        dl_13_01,
        dl_13_02,
        dl_13_03,
        dl_13_04
    ]
};

export default chapter13;
