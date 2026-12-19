/* STOCK QUANT · CHAPTER 34 · 全球市场与跨市场研究 */
import { sq_34_01 } from "./chapter34/sq-34-01.js";
import { sq_34_02 } from "./chapter34/sq-34-02.js";
import { sq_34_03 } from "./chapter34/sq-34-03.js";

export const chapter34 = {
    id: "chapter-34",
    number: "34",
    title: "全球市场与跨市场研究",
    englishTitle: "",
    book: "第八编",
    description: "全球市场与跨市场研究：系统掌握本章 3 个专题。",
    objectives: [
        "理解全球市场与跨市场研究的核心概念、方法与适用边界",
        "能够结合真实市场数据完成分析与验证",
        "为后续研究和量化库模块建立可复用的知识基础"
    ],
    sections: [
        { number: "34.1", ...sq_34_01 },
        { number: "34.2", ...sq_34_02 },
        { number: "34.3", ...sq_34_03 }
    ]
};
export default chapter34;
