/* STOCK QUANT · CHAPTER 04 · 股票交易规则与制度 */
// 章节正文注册；标题与 topics 统一以 curriculum.js 为准。
import { sq_04_03 } from "./chapter04/sq-04-03.js";

import { sq_04_01 } from "./chapter04/sq-04-01.js";
import { sq_04_02 } from "./chapter04/sq-04-02.js";
import { sq_04_04 } from "./chapter04/sq-04-04.js";
import { sq_04_05 } from "./chapter04/sq-04-05.js";

export const chapter04 = {
    id: "chapter-04",
    number: "04",
    title: "股票交易规则与制度",
    englishTitle: "",
    book: "第一编",
    description: "股票交易规则与制度：系统掌握本章 5 个专题。",
    objectives: ["理解股票交易规则与制度的核心概念、方法与适用边界","能够结合真实市场数据完成分析与验证","为后续研究和量化库模块建立可复用的知识基础"],
    sections: [
        { number: "4.1", ...sq_04_01 },
        { number: "4.2", ...sq_04_02 },
        { number: "4.3", ...sq_04_03 },
        { number: "4.4", ...sq_04_04 },
        { number: "4.5", ...sq_04_05 }
    ]
};
export default chapter04;
