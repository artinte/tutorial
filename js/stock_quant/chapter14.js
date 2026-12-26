/* STOCK QUANT · CHAPTER 14 · 盈利预测与公司研究实践 */
import { sq_14_01 } from "./chapter14/sq-14-01.js";
import { sq_14_02 } from "./chapter14/sq-14-02.js";
import { sq_14_03 } from "./chapter14/sq-14-03.js";
import { sq_14_04 } from "./chapter14/sq-14-04.js";
import { sq_14_05 } from "./chapter14/sq-14-05.js";

export const chapter14 = {
    id: "chapter-14",
    number: "14",
    title: "盈利预测与公司研究实践",
    englishTitle: "",
    book: "第三编",
    description: "盈利预测与公司研究实践：系统掌握本章 5 个专题。",
    objectives: [
        "理解盈利预测与公司研究实践的核心概念、方法与适用边界",
        "能够结合真实市场数据完成分析与验证",
        "为后续研究和量化库模块建立可复用的知识基础"
    ],
    sections: [
        { number: "14.1", ...sq_14_01 },
        { number: "14.2", ...sq_14_02 },
        { number: "14.3", ...sq_14_03 },
        { number: "14.4", ...sq_14_04 },
        { number: "14.5", ...sq_14_05 }
    ]
};
export default chapter14;
