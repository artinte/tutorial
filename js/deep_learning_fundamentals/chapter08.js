/* =========================================================
   DEEP LEARNING FUNDAMENTALS · CHAPTER 08
   音频智能任务 / Audio
========================================================= */

import { dl_08_01 } from "./chapter08/dl-08-01.js";
import { dl_08_02 } from "./chapter08/dl-08-02.js";
import { dl_08_03 } from "./chapter08/dl-08-03.js";
import { dl_08_04 } from "./chapter08/dl-08-04.js";
import { dl_08_05 } from "./chapter08/dl-08-05.js";

export const chapter08 = {
    id: "chapter-08",
    number: "08",
    title: "音频智能任务",
    englishTitle: "Audio",
    description: "本章迁移自 artinte/deep-learning 的 Audio 主题。课程内容拆分为独立小节，后续按 Python Quick Start 的教材组织方式逐节补充完整讲解、公式、代码、输出分析与练习。",
    objectives: [
        "建立本章主题的整体知识框架",
        "理解各小节中的核心概念、数学表达和模型结构",
        "能够结合 PyTorch 示例理解相关方法的实现过程",
        "了解本章技术在实际深度学习任务中的应用"
    ],
    sections: [
        dl_08_01,
        dl_08_02,
        dl_08_03,
        dl_08_04,
        dl_08_05
    ]
};

export default chapter08;
