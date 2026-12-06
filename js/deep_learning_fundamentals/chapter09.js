/* =========================================================
   DEEP LEARNING FUNDAMENTALS · CHAPTER 09
   图像与视频 / Image and Video
========================================================= */

import { dl_09_01 } from "./chapter09/dl-09-01.js";
import { dl_09_02 } from "./chapter09/dl-09-02.js";
import { dl_09_03 } from "./chapter09/dl-09-03.js";
import { dl_09_04 } from "./chapter09/dl-09-04.js";
import { dl_09_05 } from "./chapter09/dl-09-05.js";
import { dl_09_06 } from "./chapter09/dl-09-06.js";
import { dl_09_07 } from "./chapter09/dl-09-07.js";
import { dl_09_08 } from "./chapter09/dl-09-08.js";

export const chapter09 = {
    id: "chapter-09",
    number: "09",
    title: "图像与视频",
    englishTitle: "Image and Video",
    description: "本章迁移自 artinte/deep-learning 的 Image and Video 主题。课程内容拆分为独立小节，后续按 Python Quick Start 的教材组织方式逐节补充完整讲解、公式、代码、输出分析与练习。",
    objectives: [
        "建立本章主题的整体知识框架",
        "理解各小节中的核心概念、数学表达和模型结构",
        "能够结合 PyTorch 示例理解相关方法的实现过程",
        "了解本章技术在实际深度学习任务中的应用"
    ],
    sections: [
        dl_09_01,
        dl_09_02,
        dl_09_03,
        dl_09_04,
        dl_09_05,
        dl_09_06,
        dl_09_07,
        dl_09_08
    ]
};

export default chapter09;
