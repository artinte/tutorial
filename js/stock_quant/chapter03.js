import { sq_3_1 } from "./chapter03/sq-3-1.js";
import { sq_3_2 } from "./chapter03/sq-3-2.js";
import { sq_3_3 } from "./chapter03/sq-3-3.js";

export const chapter03 = {
    id: "chapter-03",
    number: "03",
    title: "行情数据与数据工程",
    englishTitle: "Market Data Engineering",
    description: "建立可信的数据基础，理解行情、财务、复权、时间戳和数据质量。",
    objectives: [
    "理解行情数据与数据工程的核心概念",
    "能够解释本章主要研究方法和数据边界",
    "能够完成至少一个可复核的量化研究练习"
],
    sections: [sq_3_1, sq_3_2, sq_3_3]
};

export default chapter03;
