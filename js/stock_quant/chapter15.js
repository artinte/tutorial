/* STOCK QUANT · CHAPTER 15 · 股票估值理论基础 */
import { sq_15_03 } from "./chapter15/sq-15-03.js";

import { sq_15_01 } from "./chapter15/sq-15-01.js";
import { sq_15_02 } from "./chapter15/sq-15-02.js";

export const chapter15 = {
    id: "chapter-15",
    number: "15",
    title: "股票估值理论基础",
    englishTitle: "",
    book: "第四编",
    description: "股票估值理论基础：系统掌握本章 3 个专题。",
    objectives: ["理解股票估值理论基础的核心概念、方法与适用边界","能够结合真实市场数据完成分析与验证","为后续研究和量化库模块建立可复用的知识基础"],
    sections: [
        { number: "15.1", ...sq_15_01 },
        { number: "15.2", ...sq_15_02 },
        { number: "15.3", ...sq_15_03 }
    ]
};
export default chapter15;
