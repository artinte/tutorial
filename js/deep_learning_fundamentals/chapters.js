/* =========================================================
   DEEP LEARNING FUNDAMENTALS · COURSE ENTRY
   ---------------------------------------------------------
   Course → Chapter → Lesson
   Each chapter and each lesson is maintained independently,
   following the module organization of Python Quick Start.
========================================================= */

import { chapter01 } from "./chapter01.js";
import { chapter02 } from "./chapter02.js";
import { chapter03 } from "./chapter03.js";
import { chapter04 } from "./chapter04.js";
import { chapter05 } from "./chapter05.js";
import { chapter06 } from "./chapter06.js";
import { chapter07 } from "./chapter07.js";
import { chapter08 } from "./chapter08.js";
import { chapter09 } from "./chapter09.js";
import { chapter10 } from "./chapter10.js";
import { chapter11 } from "./chapter11.js";
import { chapter12 } from "./chapter12.js";
import { chapter13 } from "./chapter13.js";
import { chapter14 } from "./chapter14.js";
import { chapter15 } from "./chapter15.js";

export const COURSE_ID = "deep_learning_fundamentals";

export const COURSE = {
    id: COURSE_ID,
    title: "深度学习基础",
    englishTitle: "Deep Learning with PyTorch",
    description: "以 artinte/deep-learning 原始课程为基础，系统学习张量与梯度、全连接网络、CNN、RNN、Transformer、扩散模型，以及文本、音频、视觉、强化学习和深度学习工程实践。",
    version: "2.0.0",
    language: "zh-CN",
    sourceRepository: "https://github.com/artinte/deep-learning",
    level: "基础 → 进阶 → 工程实践",
    duration: "按小节学习",
    features: [
        "15 个章节，84 个独立小节",
        "章节与课时分别维护，目录清晰",
        "迁移原项目 README 中已有的内容摘要和代码片段",
        "保留每节原始文档地址，便于继续核对和迁移",
        "复用共享阅读器、公式和代码内容渲染"
    ],
    goals: [
        "掌握张量、自动微分和梯度优化基础",
        "理解全连接网络、卷积网络和循环网络",
        "理解注意力机制与 Transformer 架构",
        "了解扩散模型及其数学基础",
        "理解文本、音频和视觉任务中的深度学习应用",
        "了解强化学习、模型部署、模型优化与分布式训练",
        "能够阅读并逐步实现 PyTorch 深度学习项目"
    ]
};

export const chapters = [
    chapter01,
    chapter02,
    chapter03,
    chapter04,
    chapter05,
    chapter06,
    chapter07,
    chapter08,
    chapter09,
    chapter10,
    chapter11,
    chapter12,
    chapter13,
    chapter14,
    chapter15
];

export const COURSE_STATS = {
    chapters: chapters.length,
    lessons: chapters.reduce((sum, chapter) => sum + chapter.sections.length, 0)
};

export default chapters;
