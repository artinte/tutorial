/* STOCK QUANT · CHAPTER 26 · 量化投资与研究设计 */
import { sq_26_04 } from "./chapter26/sq-26-04.js";

import { sq_26_01 } from "./chapter26/sq-26-01.js";
import { sq_26_02 } from "./chapter26/sq-26-02.js";
import { sq_26_03 } from "./chapter26/sq-26-03.js";

export const chapter26 = {
    id: "chapter-26",
    number: "26",
    title: "量化投资与研究设计",
    englishTitle: "",
    book: "第六编",
    description: "量化投资与研究设计：系统掌握本章 4 个专题。",
    objectives: ["理解量化投资与研究设计的核心概念、方法与适用边界","能够结合真实市场数据完成分析与验证","为后续研究和量化库模块建立可复用的知识基础"],
    sections: [
        { number: "26.1", ...sq_26_01 },
        { number: "26.2", ...sq_26_02 },
        { number: "26.3", ...sq_26_03 },
        { number: "26.4", ...sq_26_04 }
    ]
};
export default chapter26;
