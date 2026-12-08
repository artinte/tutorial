import { sq_1_1 } from "./chapter01/sq-1-1.js";
import { sq_1_2 } from "./chapter01/sq-1-2.js";
import { sq_1_3 } from "./chapter01/sq-1-3.js";

export const chapter01 = {
    id: "chapter-01",
    number: "01",
    title: "量化研究入门",
    englishTitle: "Introduction to Quantitative Research",
    description: "建立量化投资的基本认识，理解研究目标、研究闭环和系统架构。",
    objectives: [
    "理解量化研究入门的核心概念",
    "能够解释本章主要研究方法和数据边界",
    "能够完成至少一个可复核的量化研究练习"
],
    sections: [sq_1_1, sq_1_2, sq_1_3]
};

export default chapter01;
