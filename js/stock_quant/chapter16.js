/* STOCK QUANT · CHAPTER 16 · 相对估值与市场定价 */
import { sq_16_01 } from "./chapter16/sq-16-01.js";
import { sq_16_02 } from "./chapter16/sq-16-02.js";
import { sq_16_03 } from "./chapter16/sq-16-03.js";
import { sq_16_04 } from "./chapter16/sq-16-04.js";

export const chapter16 = {
    id: "chapter-16",
    number: "16",
    title: "相对估值与市场定价",
    englishTitle: "",
    book: "第四编",
    description: "相对估值与市场定价：系统掌握本章 4 个专题。",
    objectives: [
        "理解相对估值与市场定价的核心概念、方法与适用边界",
        "能够结合真实市场数据完成分析与验证",
        "为后续研究和量化库模块建立可复用的知识基础"
    ],
    sections: [
        { number: "16.1", ...sq_16_01 },
        { number: "16.2", ...sq_16_02 },
        { number: "16.3", ...sq_16_03 },
        { number: "16.4", ...sq_16_04 }
    ]
};
export default chapter16;
