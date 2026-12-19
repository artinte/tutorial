/* STOCK QUANT · CHAPTER 20 · 投资组合与资产配置 */
import { sq_20_01 } from "./chapter20/sq-20-01.js";
import { sq_20_02 } from "./chapter20/sq-20-02.js";
import { sq_20_03 } from "./chapter20/sq-20-03.js";
import { sq_20_04 } from "./chapter20/sq-20-04.js";

export const chapter20 = {
    id: "chapter-20",
    number: "20",
    title: "投资组合与资产配置",
    englishTitle: "",
    book: "第四编",
    description: "投资组合与资产配置：系统掌握本章 4 个专题。",
    objectives: [
        "理解投资组合与资产配置的核心概念、方法与适用边界",
        "能够结合真实市场数据完成分析与验证",
        "为后续研究和量化库模块建立可复用的知识基础"
    ],
    sections: [
        { number: "20.1", ...sq_20_01 },
        { number: "20.2", ...sq_20_02 },
        { number: "20.3", ...sq_20_03 },
        { number: "20.4", ...sq_20_04 }
    ]
};
export default chapter20;
