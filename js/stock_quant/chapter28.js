/* STOCK QUANT · CHAPTER 28 · 量化选股与策略开发 */
import { sq_28_01 } from "./chapter28/sq-28-01.js";
import { sq_28_02 } from "./chapter28/sq-28-02.js";
import { sq_28_03 } from "./chapter28/sq-28-03.js";
import { sq_28_04 } from "./chapter28/sq-28-04.js";
import { sq_28_05 } from "./chapter28/sq-28-05.js";

export const chapter28 = {
    id: "chapter-28",
    number: "28",
    title: "量化选股与策略开发",
    englishTitle: "",
    book: "第六编",
    description: "量化选股与策略开发：系统掌握本章 5 个专题。",
    objectives: [
        "理解量化选股与策略开发的核心概念、方法与适用边界",
        "能够结合真实市场数据完成分析与验证",
        "为后续研究和量化库模块建立可复用的知识基础"
    ],
    sections: [
        { number: "28.1", ...sq_28_01 },
        { number: "28.2", ...sq_28_02 },
        { number: "28.3", ...sq_28_03 },
        { number: "28.4", ...sq_28_04 },
        { number: "28.5", ...sq_28_05 }
    ]
};
export default chapter28;
