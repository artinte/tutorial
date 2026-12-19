/* STOCK QUANT · CHAPTER 05 · 股票指数与市场结构 */
// 章节正文注册；标题与 topics 统一以 curriculum.js 为准。
import { sq_05_01 } from "./chapter05/sq-05-01.js";

import { sq_05_02 } from "./chapter05/sq-05-02.js";
import { sq_05_03 } from "./chapter05/sq-05-03.js";
import { sq_05_04 } from "./chapter05/sq-05-04.js";
import { sq_05_05 } from "./chapter05/sq-05-05.js";

export const chapter05 = {
    id: "chapter-05",
    number: "05",
    title: "股票指数与市场结构",
    englishTitle: "",
    book: "第一编",
    description: "股票指数与市场结构：系统掌握本章 5 个专题。",
    objectives: ["理解股票指数与市场结构的核心概念、方法与适用边界","能够结合真实市场数据完成分析与验证","为后续研究和量化库模块建立可复用的知识基础"],
    sections: [
        { number: "5.1", ...sq_05_01 },
        { number: "5.2", ...sq_05_02 },
        { number: "5.3", ...sq_05_03 },
        { number: "5.4", ...sq_05_04 },
        { number: "5.5", ...sq_05_05 }
    ]
};
export default chapter05;
