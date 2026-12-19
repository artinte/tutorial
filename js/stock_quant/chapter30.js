/* STOCK QUANT · CHAPTER 30 · 量化研究验证、稳健性与治理 */
import { sq_30_01 } from "./chapter30/sq-30-01.js";
import { sq_30_02 } from "./chapter30/sq-30-02.js";
import { sq_30_03 } from "./chapter30/sq-30-03.js";
import { sq_30_04 } from "./chapter30/sq-30-04.js";

export const chapter30 = {
    id: "chapter-30",
    number: "30",
    title: "量化研究验证、稳健性与治理",
    englishTitle: "",
    book: "第六编",
    description: "量化研究验证、稳健性与治理：系统掌握本章 4 个专题。",
    objectives: [
        "理解量化研究验证、稳健性与治理的核心概念、方法与适用边界",
        "能够结合真实市场数据完成分析与验证",
        "为后续研究和量化库模块建立可复用的知识基础"
    ],
    sections: [
        { number: "30.1", ...sq_30_01 },
        { number: "30.2", ...sq_30_02 },
        { number: "30.3", ...sq_30_03 },
        { number: "30.4", ...sq_30_04 }
    ]
};
export default chapter30;
