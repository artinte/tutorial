/* STOCK QUANT · CHAPTER 29 · 回测引擎、交易模拟与绩效评估 */
import { sq_29_01 } from "./chapter29/sq-29-01.js";
import { sq_29_02 } from "./chapter29/sq-29-02.js";
import { sq_29_03 } from "./chapter29/sq-29-03.js";
import { sq_29_04 } from "./chapter29/sq-29-04.js";

export const chapter29 = {
    id: "chapter-29",
    number: "29",
    title: "回测引擎、交易模拟与绩效评估",
    englishTitle: "",
    book: "第六编",
    description: "回测引擎、交易模拟与绩效评估：系统掌握本章 4 个专题。",
    objectives: [
        "理解回测引擎、交易模拟与绩效评估的核心概念、方法与适用边界",
        "能够结合真实市场数据完成分析与验证",
        "为后续研究和量化库模块建立可复用的知识基础"
    ],
    sections: [
        { number: "29.1", ...sq_29_01 },
        { number: "29.2", ...sq_29_02 },
        { number: "29.3", ...sq_29_03 },
        { number: "29.4", ...sq_29_04 }
    ]
};
export default chapter29;
