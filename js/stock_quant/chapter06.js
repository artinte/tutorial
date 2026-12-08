import { sq_6_1 } from "./chapter06/sq-6-1.js";
import { sq_6_2 } from "./chapter06/sq-6-2.js";
import { sq_6_3 } from "./chapter06/sq-6-3.js";

export const chapter06 = {
    id: "chapter-06",
    number: "06",
    title: "策略信号与组合管理",
    englishTitle: "Signals and Portfolio Construction",
    description: "把因子研究转化为交易规则，并通过组合约束控制风险。",
    objectives: [
    "理解策略信号与组合管理的核心概念",
    "能够解释本章主要研究方法和数据边界",
    "能够完成至少一个可复核的量化研究练习"
],
    sections: [sq_6_1, sq_6_2, sq_6_3]
};

export default chapter06;
