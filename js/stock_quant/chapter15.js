/* STOCK QUANT · CHAPTER 15 · 股票估值理论基础 */
import { sq_15_03 } from "./chapter15/sq-15-03.js";

export const chapter15 = {
    id: "chapter-15",
    number: "15",
    title: "股票估值理论基础",
    englishTitle: "",
    book: "第四编",
    description: "股票估值理论基础：系统掌握本章 3 个专题。",
    objectives: ["理解股票估值理论基础的核心概念、方法与适用边界","能够结合真实市场数据完成分析与验证","为后续研究和量化库模块建立可复用的知识基础"],
    sections: [
        {
            "id": "planned-15-1",
            "title": "价值、价格与预期",
            "status": "planned",
            "topics": [
                {
                    "number": "15.1.1",
                    "title": "市场价格与内在价值"
                },
                {
                    "number": "15.1.2",
                    "title": "现金流、风险与时间价值"
                },
                {
                    "number": "15.1.3",
                    "title": "预期变化与估值波动"
                },
                {
                    "number": "15.1.4",
                    "title": "安全边际与估值不确定性"
                }
            ],
            "outcomes": [
                "能够准确解释价值、价格与预期涉及的核心概念，并说明其适用边界。",
                "能够围绕市场价格与内在价值、现金流、风险与时间价值、预期变化与估值波动开展基础分析，并说明判断所依据的信息。",
                "能够将本节知识应用到股票研究或量化研究库的相关模块。"
            ],
            "content": []
        },
        {
            "id": "planned-15-2",
            "title": "估值基础参数",
            "status": "planned",
            "topics": [
                {
                    "number": "15.2.1",
                    "title": "股本、市值与企业价值"
                },
                {
                    "number": "15.2.2",
                    "title": "净利润、EBIT 与 EBITDA"
                },
                {
                    "number": "15.2.3",
                    "title": "股权成本与加权平均资本成本"
                },
                {
                    "number": "15.2.4",
                    "title": "永续增长率与资本回报率"
                }
            ],
            "outcomes": [
                "能够准确解释估值基础参数涉及的核心概念，并说明其适用边界。",
                "能够围绕股本、市值与企业价值、净利润、EBIT 与 EBITDA、股权成本与加权平均资本成本开展基础分析，并说明判断所依据的信息。",
                "能够将本节知识应用到股票研究或量化研究库的相关模块。"
            ],
            "content": []
        },
        sq_15_03
    ]
};
export default chapter15;
