import { sq_8_1 } from "./chapter08/sq-8-1.js";
import { sq_8_2 } from "./chapter08/sq-8-2.js";
import { sq_8_3 } from "./chapter08/sq-8-3.js";

export const chapter08 = {
    id: "chapter-08",
    number: "08",
    title: "稳健性验证与实盘工程",
    englishTitle: "Robustness and Production Systems",
    description: "识别回测偏差，完成样本外验证，并理解模拟盘、实盘和量化工程边界。",
    objectives: [
    "理解稳健性验证与实盘工程的核心概念",
    "能够解释本章主要研究方法和数据边界",
    "能够完成至少一个可复核的量化研究练习"
],
    sections: [sq_8_1, sq_8_2, sq_8_3]
};

export default chapter08;
