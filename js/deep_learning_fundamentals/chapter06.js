/* =========================================================
   DEEP LEARNING FUNDAMENTALS · CHAPTER 06
   扩散模型 / Diffusion Model
========================================================= */

import { dl_06_01 } from "./chapter06/dl-06-01.js";
import { dl_06_02 } from "./chapter06/dl-06-02.js";
import { dl_06_03 } from "./chapter06/dl-06-03.js";
import { dl_06_04 } from "./chapter06/dl-06-04.js";
import { dl_06_05 } from "./chapter06/dl-06-05.js";
import { dl_06_06 } from "./chapter06/dl-06-06.js";
import { dl_06_07 } from "./chapter06/dl-06-07.js";

export const chapter06 = {
    id: "chapter-06",
    number: "06",
    title: "扩散模型",
    englishTitle: "Diffusion Model",
    description: "本章迁移自 artinte/deep-learning 的 Diffusion Model 主题。课程内容拆分为独立小节，后续按 Python Quick Start 的教材组织方式逐节补充完整讲解、公式、代码、输出分析与练习。",
    objectives: [
        "建立本章主题的整体知识框架",
        "理解各小节中的核心概念、数学表达和模型结构",
        "能够结合 PyTorch 示例理解相关方法的实现过程",
        "了解本章技术在实际深度学习任务中的应用"
    ],
    sections: [
        dl_06_01,
        dl_06_02,
        dl_06_03,
        dl_06_04,
        dl_06_05,
        dl_06_06,
        dl_06_07
    ]
};

export default chapter06;
