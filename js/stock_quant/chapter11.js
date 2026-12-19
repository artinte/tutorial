/* STOCK QUANT · CHAPTER 11 · 企业商业模式与竞争优势 */
import { sq_11_1 } from "./chapter11/sq-11-01.js";
import { sq_11_2 } from "./chapter11/sq-11-02.js";
import { sq_11_3 } from "./chapter11/sq-11-03.js";
import { sq_11_4 } from "./chapter11/sq-11-04.js";
import { sq_11_5 } from "./chapter11/sq-11-05.js";

export const chapter11 = {
 id:"chapter-11",number:"11",title:"企业商业模式与竞争优势",englishTitle:"",book:"第三编",
 description:"企业商业模式与竞争优势：从公司画像、商业模式、竞争优势、成长质量到公司治理，形成完整企业研究框架。",
 objectives:["能够建立结构化公司画像并理解企业如何创造价值","能够分析竞争优势、成长来源及其可持续性","能够从治理结构和资本配置记录评估管理层与股东利益一致性"],
 sections:[{ number: "11.1", ...sq_11_1 }, { number: "11.2", ...sq_11_2 }, { number: "11.3", ...sq_11_3 }, { number: "11.4", ...sq_11_4 }, { number: "11.5", ...sq_11_5 }]
};
export default chapter11;
