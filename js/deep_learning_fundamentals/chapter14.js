/* =========================================================
   DEEP LEARNING FUNDAMENTALS · CHAPTER 14
   分布式训练 / Distributed Training
========================================================= */

import { dl_14_01 } from "./chapter14/dl-14-01.js";
import { dl_14_02 } from "./chapter14/dl-14-02.js";
import { dl_14_03 } from "./chapter14/dl-14-03.js";
import { dl_14_04 } from "./chapter14/dl-14-04.js";
import { dl_14_05 } from "./chapter14/dl-14-05.js";

export const chapter14 = {
    id: "chapter-14",
    number: "14",
    title: "分布式训练",
    englishTitle: "Distributed Training",
    description: "本章迁移自 artinte/deep-learning 的 Distributed Training 主题。课程内容拆分为独立小节，后续按 Python Quick Start 的教材组织方式逐节补充完整讲解、公式、代码、输出分析与练习。",
    objectives: [
        "建立本章主题的整体知识框架",
        "理解各小节中的核心概念、数学表达和模型结构",
        "能够结合 PyTorch 示例理解相关方法的实现过程",
        "了解本章技术在实际深度学习任务中的应用"
    ],
    sections: [
        dl_14_01,
        dl_14_02,
        dl_14_03,
        dl_14_04,
        dl_14_05
    ]
};

export default chapter14;
