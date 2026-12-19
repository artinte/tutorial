/* STOCK QUANT · CHAPTER 23 · 金融数据工程与信息管理 */
import { sq_23_01 } from "./chapter23/sq-23-01.js";
import { sq_23_02 } from "./chapter23/sq-23-02.js";
import { sq_23_03 } from "./chapter23/sq-23-03.js";
import { sq_23_04 } from "./chapter23/sq-23-04.js";

export const chapter23 = {
    id: "chapter-23",
    number: "23",
    title: "金融数据工程与信息管理",
    englishTitle: "",
    book: "第五编：投资数据、编程与数学基础",
    description: "金融数据工程与信息管理：系统掌握本章 4 个专题。",
    objectives: [
        "理解金融数据工程与信息管理的核心概念、方法与适用边界",
        "能够结合真实市场数据完成分析与验证",
        "为后续研究和量化库模块建立可复用的知识基础"
    ],
    sections: [
        { number: "23.1", ...sq_23_01 },
        { number: "23.2", ...sq_23_02 },
        { number: "23.3", ...sq_23_03 },
        { number: "23.4", ...sq_23_04 }
    ]
};
export default chapter23;
