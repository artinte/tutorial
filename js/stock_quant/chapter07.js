/* STOCK QUANT · CHAPTER 07 · K 线、成交量与市场微观结构 */
import { sq_07_01 } from "./chapter07/sq-07-01.js";
import { sq_07_02 } from "./chapter07/sq-07-02.js";
import { sq_07_03 } from "./chapter07/sq-07-03.js";
import { sq_07_04 } from "./chapter07/sq-07-04.js";
import { sq_07_05 } from "./chapter07/sq-07-05.js";

export const chapter07 = {
    id: "chapter-07",
    number: "07",
    title: "K 线、成交量与市场微观结构",
    englishTitle: "",
    book: "第二编",
    description: "K 线、成交量与市场微观结构：系统掌握本章 5 个专题。",
    objectives: ["理解K 线、成交量与市场微观结构的核心概念、方法与适用边界","能够结合真实市场数据完成分析与验证","为后续研究和量化库模块建立可复用的知识基础"],
    sections: [
        { number: "7.1", ...sq_07_01 },
        { number: "7.2", ...sq_07_02 },
        { number: "7.3", ...sq_07_03 },
        { number: "7.4", ...sq_07_04 },
        { number: "7.5", ...sq_07_05 }
    ]
};
export default chapter07;
