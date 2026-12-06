/* =========================================================
   DEEP LEARNING FUNDAMENTALS · CHAPTER 12
   模型部署 / Deploying Models
========================================================= */

import { dl_12_01 } from "./chapter12/dl-12-01.js";
import { dl_12_02 } from "./chapter12/dl-12-02.js";
import { dl_12_03 } from "./chapter12/dl-12-03.js";
import { dl_12_04 } from "./chapter12/dl-12-04.js";

export const chapter12 = {
    id: "chapter-12",
    number: "12",
    title: "模型部署",
    englishTitle: "Deploying Models",
    description: "本章迁移自 artinte/deep-learning 的 Deploying Models 主题。课程内容拆分为独立小节，后续按 Python Quick Start 的教材组织方式逐节补充完整讲解、公式、代码、输出分析与练习。",
    objectives: [
        "建立本章主题的整体知识框架",
        "理解各小节中的核心概念、数学表达和模型结构",
        "能够结合 PyTorch 示例理解相关方法的实现过程",
        "了解本章技术在实际深度学习任务中的应用"
    ],
    sections: [
        dl_12_01,
        dl_12_02,
        dl_12_03,
        dl_12_04
    ]
};

export default chapter12;
