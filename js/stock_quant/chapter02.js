/* STOCK QUANT · CHAPTER 02 · 资本市场与证券发行 */
// 章节正文注册；标题与 topics 统一以 curriculum.js 为准。
import { sq_02_01 } from "./chapter02/sq-02-01.js";
import { sq_02_02 } from "./chapter02/sq-02-02.js";
import { sq_02_03 } from "./chapter02/sq-02-03.js";
import { sq_02_04 } from "./chapter02/sq-02-04.js";
import { sq_02_05 } from "./chapter02/sq-02-05.js";

export const chapter02 = {
    id: "chapter-02",
    number: "02",
    title: "资本市场与证券发行",
    englishTitle: "",
    book: "第一编",
    description: "资本市场与证券发行：系统掌握本章 5 个专题。",
    objectives: [
        "理解资本市场与证券发行的核心概念、方法与适用边界",
        "能够结合真实市场数据完成分析与验证",
        "为后续研究和量化库模块建立可复用的知识基础"
    ],
    sections: [
        { number: "2.1", ...sq_02_01 },
        { number: "2.2", ...sq_02_02 },
        { number: "2.3", ...sq_02_03 },
        { number: "2.4", ...sq_02_04 },
        { number: "2.5", ...sq_02_05 }
    ]
};
export default chapter02;
