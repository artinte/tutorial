/* STOCK QUANT · CHAPTER 06 · 行情数据与证券信息 */
// 章节正文注册；标题与 topics 统一以 curriculum.js 为准。
import { sq_06_01 } from "./chapter06/sq-06-01.js";
import { sq_06_02 } from "./chapter06/sq-06-02.js";
import { sq_06_03 } from "./chapter06/sq-06-03.js";

import { sq_06_04 } from "./chapter06/sq-06-04.js";
import { sq_06_05 } from "./chapter06/sq-06-05.js";

export const chapter06 = {
    id: "chapter-06",
    number: "06",
    title: "行情数据与证券信息",
    englishTitle: "",
    book: "第二编",
    description: "行情数据与证券信息：系统掌握本章 5 个专题。",
    objectives: ["理解行情数据与证券信息的核心概念、方法与适用边界","能够结合真实市场数据完成分析与验证","为后续研究和量化库模块建立可复用的知识基础"],
    sections: [
        { number: "6.1", ...sq_06_01 },
        { number: "6.2", ...sq_06_02 },
        { number: "6.3", ...sq_06_03 },
        { number: "6.4", ...sq_06_04 },
        { number: "6.5", ...sq_06_05 }
    ]
};
export default chapter06;
