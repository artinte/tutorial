/* STOCK QUANT · CHAPTER 25 · 数学、概率与统计学基础 */
import { sq_25_01 } from "./chapter25/sq-25-01.js";
import { sq_25_02 } from "./chapter25/sq-25-02.js";
import { sq_25_03 } from "./chapter25/sq-25-03.js";
import { sq_25_04 } from "./chapter25/sq-25-04.js";

export const chapter25 = {
    id: "chapter-25",
    number: "25",
    title: "数学、概率与统计学基础",
    englishTitle: "",
    book: "第五编：投资数据、编程与数学基础",
    description: "数学、概率与统计学基础：系统掌握本章 4 个专题。",
    objectives: [
        "理解数学、概率与统计学基础的核心概念、方法与适用边界",
        "能够结合真实市场数据完成分析与验证",
        "为后续研究和量化库模块建立可复用的知识基础"
    ],
    sections: [
        { number: "25.1", ...sq_25_01 },
        { number: "25.2", ...sq_25_02 },
        { number: "25.3", ...sq_25_03 },
        { number: "25.4", ...sq_25_04 }
    ]
};
export default chapter25;
