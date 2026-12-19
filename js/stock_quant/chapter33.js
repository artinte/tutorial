/* STOCK QUANT · CHAPTER 33 · 量化交易系统架构与实盘运维 */
import { sq_33_01 } from "./chapter33/sq-33-01.js";
import { sq_33_02 } from "./chapter33/sq-33-02.js";
import { sq_33_03 } from "./chapter33/sq-33-03.js";
import { sq_33_04 } from "./chapter33/sq-33-04.js";

export const chapter33 = {
    id: "chapter-33",
    number: "33",
    title: "量化交易系统架构与实盘运维",
    englishTitle: "",
    book: "第八编",
    description: "量化交易系统架构与实盘运维：系统掌握本章 4 个专题。",
    objectives: [
        "理解量化交易系统架构与实盘运维的核心概念、方法与适用边界",
        "能够结合真实市场数据完成分析与验证",
        "为后续研究和量化库模块建立可复用的知识基础"
    ],
    sections: [
        { number: "33.1", ...sq_33_01 },
        { number: "33.2", ...sq_33_02 },
        { number: "33.3", ...sq_33_03 },
        { number: "33.4", ...sq_33_04 }
    ]
};
export default chapter33;
