/* STOCK QUANT · CHAPTER 17 · 绝对估值与现金流折现 */
import { sq_17_01 } from "./chapter17/sq-17-01.js";
import { sq_17_02 } from "./chapter17/sq-17-02.js";
import { sq_17_03 } from "./chapter17/sq-17-03.js";
import { sq_17_04 } from "./chapter17/sq-17-04.js";

export const chapter17 = {
    id: "chapter-17",
    number: "17",
    title: "绝对估值与现金流折现",
    englishTitle: "",
    book: "第四编",
    description: "绝对估值与现金流折现：系统掌握本章 4 个专题。",
    objectives: [
        "理解绝对估值与现金流折现的核心概念、方法与适用边界",
        "能够结合真实市场数据完成分析与验证",
        "为后续研究和量化库模块建立可复用的知识基础"
    ],
    sections: [
        { number: "17.1", ...sq_17_01 },
        { number: "17.2", ...sq_17_02 },
        { number: "17.3", ...sq_17_03 },
        { number: "17.4", ...sq_17_04 }
    ]
};
export default chapter17;
