/* STOCK QUANT · CHAPTER 03 · 中国股票市场体系 */
// 章节正文注册；标题与 topics 统一以 curriculum.js 为准。
import { sq_03_01 } from "./chapter03/sq-03-01.js";
import { sq_03_02 } from "./chapter03/sq-03-02.js";
import { sq_03_03 } from "./chapter03/sq-03-03.js";
import { sq_03_04 } from "./chapter03/sq-03-04.js";

export const chapter03 = {
    id: "chapter-03",
    number: "03",
    title: "中国股票市场体系",
    englishTitle: "",
    book: "第一编",
    description: "中国股票市场体系：系统掌握本章 4 个专题。",
    objectives: [
        "理解中国股票市场体系的核心概念、方法与适用边界",
        "能够结合真实市场数据完成分析与验证",
        "为后续研究和量化库模块建立可复用的知识基础"
    ],
    sections: [
        { number: "3.1", ...sq_03_01 },
        { number: "3.2", ...sq_03_02 },
        { number: "3.3", ...sq_03_03 },
        { number: "3.4", ...sq_03_04 }
    ]
};
export default chapter03;
