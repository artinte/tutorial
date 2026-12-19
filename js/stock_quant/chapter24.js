/* STOCK QUANT · CHAPTER 24 · Python 量化研究编程与软件工程 */
import { sq_24_01 } from "./chapter24/sq-24-01.js";
import { sq_24_02 } from "./chapter24/sq-24-02.js";
import { sq_24_03 } from "./chapter24/sq-24-03.js";
import { sq_24_04 } from "./chapter24/sq-24-04.js";

export const chapter24 = {
    id: "chapter-24",
    number: "24",
    title: "Python 量化研究编程与软件工程",
    englishTitle: "",
    book: "第五编：投资数据、编程与数学基础",
    description: "Python 量化研究编程与软件工程：系统掌握本章 4 个专题。",
    objectives: [
        "理解Python 量化研究编程与软件工程的核心概念、方法与适用边界",
        "能够结合真实市场数据完成分析与验证",
        "为后续研究和量化库模块建立可复用的知识基础"
    ],
    sections: [
        { number: "24.1", ...sq_24_01 },
        { number: "24.2", ...sq_24_02 },
        { number: "24.3", ...sq_24_03 },
        { number: "24.4", ...sq_24_04 }
    ]
};
export default chapter24;
