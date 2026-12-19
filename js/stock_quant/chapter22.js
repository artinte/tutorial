/* STOCK QUANT · CHAPTER 22 · 衍生品与风险对冲 */
import { sq_22_01 } from "./chapter22/sq-22-01.js";
import { sq_22_02 } from "./chapter22/sq-22-02.js";
import { sq_22_03 } from "./chapter22/sq-22-03.js";
export const chapter22 = {
    id: "chapter-22",
    number: "22",
    title: "衍生品与风险对冲",
    englishTitle: "",
    book: "第四编",
    description: "衍生品与风险对冲：系统掌握本章 3 个专题。",
    objectives: [
        "理解衍生品与风险对冲的核心概念、方法与适用边界",
        "能够结合真实市场数据完成分析与验证",
        "为后续研究和量化库模块建立可复用的知识基础"
    ],
    sections: [
    { number: "22.1", ...sq_22_01 },
    { number: "22.2", ...sq_22_02 },
    { number: "22.3", ...sq_22_03 }
]
};
export default chapter22;
