import { sq_7_1 } from "./chapter07/sq-7-1.js";
import { sq_7_2 } from "./chapter07/sq-7-2.js";
import { sq_7_3 } from "./chapter07/sq-7-3.js";

export const chapter07 = {
    id: "chapter-07",
    number: "07",
    title: "回测系统与绩效评估",
    englishTitle: "Backtesting and Performance",
    description: "建立可信的历史模拟，正确计算收益、风险、成本和执行约束。",
    objectives: [
    "理解回测系统与绩效评估的核心概念",
    "能够解释本章主要研究方法和数据边界",
    "能够完成至少一个可复核的量化研究练习"
],
    sections: [sq_7_1, sq_7_2, sq_7_3]
};

export default chapter07;
