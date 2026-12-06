/* Deep Learning Fundamentals · Chapter 01 */

import { chapters as legacyChapters } from "./legacy_chapters_v1.js";
import { dl_01_01 } from "./chapter01/dl-01-01.js";
import { dl_01_02 } from "./chapter01/dl-01-02.js";
import { dl_01_03 } from "./chapter01/dl-01-03.js";
import { dl_01_04 } from "./chapter01/dl-01-04.js";
import { dl_01_05 } from "./chapter01/dl-01-05.js";
import { dl_01_06 } from "./chapter01/dl-01-06.js";
import { dl_01_07 } from "./chapter01/dl-01-07.js";

export const chapter01 = {
    id: "chapter-01",
    number: "01",
    title: "张量与梯度基础",
    englishTitle: "Tensor and Gradient Basics",
    description: "本章迁移自 artinte/deep-learning 的 Tensor and Gradient Basics 主题。每个小节独立维护，后续按 Python Quick Start 的教材组织方式逐节补充完整讲解、公式、代码、输出分析与练习。",
    objectives: [
        "建立本章主题的整体知识框架",
        "理解各小节中的核心概念、数学表达和模型结构",
        "能够结合 PyTorch 示例理解相关方法的实现过程",
        "了解本章技术在实际深度学习任务中的应用"
    ],
    sections: [
        // 保留此前已编写并完善过的课程导读，兼容旧链接 ?lesson=1-1。
        legacyChapters[0].sections[0],
        dl_01_01,
        dl_01_02,
        dl_01_03,
        dl_01_04,
        dl_01_05,
        dl_01_06,
        dl_01_07
    ]
};

export default chapter01;
