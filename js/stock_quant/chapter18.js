/* STOCK QUANT · CHAPTER 18 · 投资研究框架与决策 */
import { sq_18_01 } from "./chapter18/sq-18-01.js";

import { sq_18_02 } from "./chapter18/sq-18-02.js";
import { sq_18_03 } from "./chapter18/sq-18-03.js";
import { sq_18_04 } from "./chapter18/sq-18-04.js";
import { sq_18_05 } from "./chapter18/sq-18-05.js";

export const chapter18 = {
    id: "chapter-18",
    number: "18",
    title: "投资研究框架与决策",
    englishTitle: "",
    book: "第四编",
    description: "投资研究框架与决策：系统掌握本章 5 个专题。",
    objectives: ["理解投资研究框架与决策的核心概念、方法与适用边界","能够结合真实市场数据完成分析与验证","为后续研究和量化库模块建立可复用的知识基础"],
    sections: [
        { number: "18.1", ...sq_18_01 },
        { number: "18.2", ...sq_18_02 },
        { number: "18.3", ...sq_18_03 },
        { number: "18.4", ...sq_18_04 },
        { number: "18.5", ...sq_18_05 }
    ]
};
export default chapter18;
