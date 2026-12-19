/* STOCK QUANT · CHAPTER 32 · AI 辅助投资研究 */
import { sq_32_01 } from "./chapter32/sq-32-01.js";
import { sq_32_02 } from "./chapter32/sq-32-02.js";
import { sq_32_03 } from "./chapter32/sq-32-03.js";
import { sq_32_04 } from "./chapter32/sq-32-04.js";

export const chapter32 = {
    id: "chapter-32",
    number: "32",
    title: "AI 辅助投资研究",
    englishTitle: "",
    book: "第七编",
    description: "AI 辅助投资研究：系统掌握本章 4 个专题。",
    objectives: [
        "理解AI 辅助投资研究的核心概念、方法与适用边界",
        "能够结合真实市场数据完成分析与验证",
        "为后续研究和量化库模块建立可复用的知识基础"
    ],
    sections: [
        { number: "32.1", ...sq_32_01 },
        { number: "32.2", ...sq_32_02 },
        { number: "32.3", ...sq_32_03 },
        { number: "32.4", ...sq_32_04 }
    ]
};
export default chapter32;
