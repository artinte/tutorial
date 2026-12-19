/* STOCK QUANT · CHAPTER 01 · 认识股票与股票市场 */
import { sq_01_01 } from "./chapter01/sq-01-01.js";
import { sq_01_02 } from "./chapter01/sq-01-02.js";
import { sq_01_03 } from "./chapter01/sq-01-03.js";
import { sq_01_04 } from "./chapter01/sq-01-04.js";
import { sq_01_05 } from "./chapter01/sq-01-05.js";
import { sq_01_06 } from "./chapter01/sq-01-06.js";
import { sq_01_07 } from "./chapter01/sq-01-07.js";
import { sq_01_08 } from "./chapter01/sq-01-08.js";
import { sq_01_09 } from "./chapter01/sq-01-09.js";
import { sq_01_10 } from "./chapter01/sq-01-10.js";

export const chapter01 = {
    id: "chapter-01",
    number: "01",
    title: "认识股票与股票市场",
    englishTitle: "",
    book: "第一编",
    description: "认识股票与股票市场：系统掌握本章 10 个专题。",
    objectives: ["理解认识股票与股票市场的核心概念、方法与适用边界","能够结合真实市场数据完成分析与验证","为后续研究和量化库模块建立可复用的知识基础"],
    sections: [
        { number: "1.1", ...sq_01_01 },
        { number: "1.2", ...sq_01_02 },
        { number: "1.3", ...sq_01_03 },
        { number: "1.4", ...sq_01_04 },
        { number: "1.5", ...sq_01_05 },
        { number: "1.6", ...sq_01_06 },
        { number: "1.7", ...sq_01_07 },
        { number: "1.8", ...sq_01_08 },
        { number: "1.9", ...sq_01_09 },
        { number: "1.10", ...sq_01_10 }
    ]
};
export default chapter01;
