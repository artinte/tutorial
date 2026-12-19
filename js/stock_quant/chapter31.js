/* STOCK QUANT · CHAPTER 31 · 机器学习与股票预测 */
import { sq_31_01 } from "./chapter31/sq-31-01.js";
import { sq_31_02 } from "./chapter31/sq-31-02.js";
import { sq_31_03 } from "./chapter31/sq-31-03.js";
import { sq_31_04 } from "./chapter31/sq-31-04.js";

export const chapter31 = {
    id: "chapter-31",
    number: "31",
    title: "机器学习与股票预测",
    englishTitle: "",
    book: "第七编",
    description: "机器学习与股票预测：系统掌握本章 4 个专题。",
    objectives: [
        "理解机器学习与股票预测的核心概念、方法与适用边界",
        "能够结合真实市场数据完成分析与验证",
        "为后续研究和量化库模块建立可复用的知识基础"
    ],
    sections: [
        { number: "31.1", ...sq_31_01 },
        { number: "31.2", ...sq_31_02 },
        { number: "31.3", ...sq_31_03 },
        { number: "31.4", ...sq_31_04 }
    ]
};
export default chapter31;
