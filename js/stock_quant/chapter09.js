/* STOCK QUANT · CHAPTER 09 · 宏观经济与股票市场 */
import { sq_09_05 } from "./chapter09/sq-09-05.js";
import { sq_09_06 } from "./chapter09/sq-09-06.js";

import { sq_09_01 } from "./chapter09/sq-09-01.js";
import { sq_09_02 } from "./chapter09/sq-09-02.js";
import { sq_09_03 } from "./chapter09/sq-09-03.js";
import { sq_09_04 } from "./chapter09/sq-09-04.js";

export const chapter09 = {
    id: "chapter-09",
    number: "09",
    title: "宏观经济与股票市场",
    englishTitle: "",
    book: "第三编",
    description: "宏观经济与股票市场：系统掌握本章 6 个专题。",
    objectives: ["理解宏观经济与股票市场的核心概念、方法与适用边界","能够结合真实市场数据完成分析与验证","为后续研究和量化库模块建立可复用的知识基础"],
    sections: [
        { number: "9.1", ...sq_09_01 },
        { number: "9.2", ...sq_09_02 },
        { number: "9.3", ...sq_09_03 },
        { number: "9.4", ...sq_09_04 },
        { number: "9.5", ...sq_09_05 },
        { number: "9.6", ...sq_09_06 }
    ]
};
export default chapter09;
