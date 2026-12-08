import { sq_5_1 } from "./chapter05/sq-5-1.js";
import { sq_5_2 } from "./chapter05/sq-5-2.js";
import { sq_5_3 } from "./chapter05/sq-5-3.js";

export const chapter05 = {
    id: "chapter-05",
    number: "05",
    title: "因子检验与量化选股",
    englishTitle: "Factor Testing and Stock Selection",
    description: "通过分组、IC 和多因子方法检验因子，再将研究结果转化为选股规则。",
    objectives: [
    "理解因子检验与量化选股的核心概念",
    "能够解释本章主要研究方法和数据边界",
    "能够完成至少一个可复核的量化研究练习"
],
    sections: [sq_5_1, sq_5_2, sq_5_3]
};

export default chapter05;
