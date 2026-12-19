/* STOCK QUANT · CHAPTER 10 · 行业研究与产业链分析 */
import { sq_10_01 } from "./chapter10/sq-10-01.js";
import { sq_10_02 } from "./chapter10/sq-10-02.js";
import { sq_10_03 } from "./chapter10/sq-10-03.js";
import { sq_10_04 } from "./chapter10/sq-10-04.js";
import { sq_10_05 } from "./chapter10/sq-10-05.js";

export const chapter10 = {
    id: "chapter-10",
    number: "10",
    title: "行业研究与产业链分析",
    englishTitle: "",
    book: "第三编",
    description: "行业研究与产业链分析：系统掌握本章 5 个专题。",
    objectives: [
        "理解行业研究与产业链分析的核心概念、方法与适用边界",
        "能够结合真实市场数据完成分析与验证",
        "为后续研究和量化库模块建立可复用的知识基础"
    ],
    sections: [
        { number: "10.1", ...sq_10_01 },
        { number: "10.2", ...sq_10_02 },
        { number: "10.3", ...sq_10_03 },
        { number: "10.4", ...sq_10_04 },
        { number: "10.5", ...sq_10_05 }
    ]
};
export default chapter10;
