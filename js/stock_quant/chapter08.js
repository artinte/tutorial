/* STOCK QUANT · CHAPTER 08 · 技术分析方法与指标 */
// 章节正文注册；标题与 topics 统一以 curriculum.js 为准。
import { sq_08_01 } from "./chapter08/sq-08-01.js";
import { sq_08_02 } from "./chapter08/sq-08-02.js";

import { sq_08_03 } from "./chapter08/sq-08-03.js";
import { sq_08_04 } from "./chapter08/sq-08-04.js";
import { sq_08_05 } from "./chapter08/sq-08-05.js";

export const chapter08 = {
    id: "chapter-08",
    number: "08",
    title: "技术分析方法与指标",
    englishTitle: "",
    book: "第二编",
    description: "技术分析方法与指标：系统掌握本章 5 个专题。",
    objectives: ["理解技术分析方法与指标的核心概念、方法与适用边界","能够结合真实市场数据完成分析与验证","为后续研究和量化库模块建立可复用的知识基础"],
    sections: [
        { number: "8.1", ...sq_08_01 },
        { number: "8.2", ...sq_08_02 },
        { number: "8.3", ...sq_08_03 },
        { number: "8.4", ...sq_08_04 },
        { number: "8.5", ...sq_08_05 }
    ]
};
export default chapter08;
