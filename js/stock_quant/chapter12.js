/* STOCK QUANT · CHAPTER 12 · 会计基础与财务报表 */
import { sq_12_1 } from "./chapter12/sq-12-01.js";
import { sq_12_2 } from "./chapter12/sq-12-02.js";
import { sq_12_3 } from "./chapter12/sq-12-03.js";
import { sq_12_4 } from "./chapter12/sq-12-04.js";
import { sq_12_5 } from "./chapter12/sq-12-05.js";

export const chapter12 = {
 id:"chapter-12",number:"12",title:"会计基础与财务报表",englishTitle:"",book:"第三编",
 description:"会计基础与财务报表：从会计确认和计量出发，系统理解三张报表及其勾稽关系。",
 objectives:["理解会计信息的形成规则和报表主体口径","能够阅读资产负债表、利润表和现金流量表的主要项目","能够跨报表追踪经营活动及其对财务数据的影响"],
 sections:[{ number: "12.1", ...sq_12_1 }, { number: "12.2", ...sq_12_2 }, { number: "12.3", ...sq_12_3 }, { number: "12.4", ...sq_12_4 }, { number: "12.5", ...sq_12_5 }]
};
export default chapter12;
