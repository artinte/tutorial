/* STOCK QUANT · CHAPTER 27 · 因子构建与因子投资 */
import { sq_27_01 } from "./chapter27/sq-27-01.js";
import { sq_27_02 } from "./chapter27/sq-27-02.js";
import { sq_27_03 } from "./chapter27/sq-27-03.js";
import { sq_27_04 } from "./chapter27/sq-27-04.js";
import { sq_27_05 } from "./chapter27/sq-27-05.js";

export const chapter27 = {
    id: "chapter-27",
    number: "27",
    title: "因子构建与因子投资",
    englishTitle: "",
    book: "第六编",
    description: "因子构建与因子投资：系统掌握本章 5 个专题。",
    objectives: [
        "理解因子构建与因子投资的核心概念、方法与适用边界",
        "能够结合真实市场数据完成分析与验证",
        "为后续研究和量化库模块建立可复用的知识基础"
    ],
    sections: [
        { number: "27.1", ...sq_27_01 },
        { number: "27.2", ...sq_27_02 },
        { number: "27.3", ...sq_27_03 },
        { number: "27.4", ...sq_27_04 },
        { number: "27.5", ...sq_27_05 }
    ]
};
export default chapter27;
