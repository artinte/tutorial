/* =========================================================
   DEEP LEARNING FUNDAMENTALS · CHAPTER 10
   强化学习 / Reinforcement Learning
========================================================= */

import { dl_10_01 } from "./chapter10/dl-10-01.js";
import { dl_10_02 } from "./chapter10/dl-10-02.js";
import { dl_10_03 } from "./chapter10/dl-10-03.js";
import { dl_10_04 } from "./chapter10/dl-10-04.js";
import { dl_10_05 } from "./chapter10/dl-10-05.js";
import { dl_10_06 } from "./chapter10/dl-10-06.js";

export const chapter10 = {
    id: "chapter-10",
    number: "10",
    title: "强化学习",
    englishTitle: "Reinforcement Learning",
    description: "本章迁移自 artinte/deep-learning 的 Reinforcement Learning 主题。课程内容拆分为独立小节，后续按 Python Quick Start 的教材组织方式逐节补充完整讲解、公式、代码、输出分析与练习。",
    objectives: [
        "建立本章主题的整体知识框架",
        "理解各小节中的核心概念、数学表达和模型结构",
        "能够结合 PyTorch 示例理解相关方法的实现过程",
        "了解本章技术在实际深度学习任务中的应用"
    ],
    sections: [
        dl_10_01,
        dl_10_02,
        dl_10_03,
        dl_10_04,
        dl_10_05,
        dl_10_06
    ]
};

export default chapter10;
