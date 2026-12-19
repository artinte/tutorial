/* STOCK QUANT · CHAPTER 35 · 综合量化研究项目与工程交付 */
import { sq_35_01 } from "./chapter35/sq-35-01.js";
import { sq_35_02 } from "./chapter35/sq-35-02.js";
import { sq_35_03 } from "./chapter35/sq-35-03.js";
import { sq_35_04 } from "./chapter35/sq-35-04.js";

export const chapter35 = {
    id: "chapter-35",
    number: "35",
    title: "综合量化研究项目与工程交付",
    englishTitle: "",
    book: "第八编",
    description: "综合量化研究项目与工程交付：系统掌握本章 4 个专题。",
    objectives: [
        "理解综合量化研究项目与工程交付的核心概念、方法与适用边界",
        "能够结合真实市场数据完成分析与验证",
        "为后续研究和量化库模块建立可复用的知识基础"
    ],
    sections: [
        { number: "35.1", ...sq_35_01 },
        { number: "35.2", ...sq_35_02 },
        { number: "35.3", ...sq_35_03 },
        { number: "35.4", ...sq_35_04 }
    ]
};
export default chapter35;
