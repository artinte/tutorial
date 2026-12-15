/* STOCK QUANT · CHAPTER 13 · 财务指标与盈利质量分析 */
import { sq_13_1 } from "./chapter13/sq-13-1.js";
import { sq_13_2 } from "./chapter13/sq-13-2.js";
import { sq_13_3 } from "./chapter13/sq-13-3.js";
import { sq_13_4 } from "./chapter13/sq-13-4.js";
import { sq_13_5 } from "./chapter13/sq-13-5.js";

export const chapter13 = {
    id: "chapter-13", number: "13", title: "财务指标与盈利质量分析", englishTitle: "", book: "第三编",
    description: "财务指标与盈利质量分析：系统掌握盈利能力、成长效率、偿债能力、现金流质量与财务风险。",
    objectives: ["理解财务指标的计算口径及适用边界","能够结合多期报表和经营数据评价企业盈利、成长、偿债与现金流质量","能够识别财务异常并建立可复核的研究证据链"],
    sections: [sq_13_1, sq_13_2, sq_13_3, sq_13_4, sq_13_5]
};
export default chapter13;
