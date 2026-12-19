/* STOCK QUANT · CHAPTER 19 · 投资风险与行为金融 */
import { sq_19_01 } from "./chapter19/sq-19-01.js";

import { sq_19_02 } from "./chapter19/sq-19-02.js";
import { sq_19_03 } from "./chapter19/sq-19-03.js";
import { sq_19_04 } from "./chapter19/sq-19-04.js";

export const chapter19 = {
    id: "chapter-19",
    number: "19",
    title: "投资风险与行为金融",
    englishTitle: "",
    book: "第四编",
    description: "投资风险与行为金融：系统掌握本章 4 个专题。",
    objectives: ["理解投资风险与行为金融的核心概念、方法与适用边界","能够结合真实市场数据完成分析与验证","为后续研究和量化库模块建立可复用的知识基础"],
    sections: [
        { number: "19.1", ...sq_19_01 },
        { number: "19.2", ...sq_19_02 },
        { number: "19.3", ...sq_19_03 },
        { number: "19.4", ...sq_19_04 }
    ]
};
export default chapter19;
