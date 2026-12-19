/* STOCK QUANT · CHAPTER 13 · 财务指标与盈利质量分析 */
import { sq_13_01 } from "./chapter13/sq-13-01.js";
import { sq_13_02 } from "./chapter13/sq-13-02.js";
import { sq_13_03 } from "./chapter13/sq-13-03.js";
import { sq_13_04 } from "./chapter13/sq-13-04.js";
import { sq_13_05 } from "./chapter13/sq-13-05.js";

export const chapter13 = {
    id: "chapter-13", number: "13", title: "财务指标与盈利质量分析", englishTitle: "", book: "第三编",
    description: "财务指标与盈利质量分析：系统掌握盈利能力、成长效率、偿债能力、现金流质量与财务风险。",
    objectives: ["理解财务指标的计算口径及适用边界","能够结合多期报表和经营数据评价企业盈利、成长、偿债与现金流质量","能够识别财务异常并建立可复核的研究证据链"],
    sections: [{ number: "13.1", ...sq_13_01 }, { number: "13.2", ...sq_13_02 }, { number: "13.3", ...sq_13_03 }, { number: "13.4", ...sq_13_04 }, { number: "13.5", ...sq_13_05 }]
};
export default chapter13;
