/* STOCK QUANT · CHAPTER 21 · 基金、ETF 与指数投资 */
import { sq_21_03 } from "./chapter21/sq-21-03.js";
import { sq_21_01 } from "./chapter21/sq-21-01.js";
import { sq_21_02 } from "./chapter21/sq-21-02.js";
import { sq_21_04 } from "./chapter21/sq-21-04.js";

export const chapter21 = {
    id: "chapter-21",
    number: "21",
    title: "基金、ETF 与指数投资",
    englishTitle: "",
    book: "第四编",
    description: "基金、ETF 与指数投资：系统掌握本章 4 个专题。",
    objectives: [
        "理解基金、ETF 与指数投资的核心概念、方法与适用边界",
        "能够结合真实市场数据完成分析与验证",
        "为后续研究和量化库模块建立可复用的知识基础"
    ],
    sections: [
        { number: "21.1", ...sq_21_01 },
        { number: "21.2", ...sq_21_02 },
        { number: "21.3", ...sq_21_03 },
        { number: "21.4", ...sq_21_04 }
    ]
};
export default chapter21;
