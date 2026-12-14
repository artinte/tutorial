/* STOCK QUANT · CHAPTER 08 · 技术分析方法与指标 */
// 章节正文注册；标题与 topics 统一以 curriculum.js 为准。
import { sq_08_01 } from "./chapter08/sq-08-01.js";
import { sq_08_02 } from "./chapter08/sq-08-02.js";

export const chapter08 = {
    id: "chapter-08",
    number: "08",
    title: "技术分析方法与指标",
    englishTitle: "",
    book: "第二编",
    description: "技术分析方法与指标：系统掌握本章 5 个专题。",
    objectives: ["理解技术分析方法与指标的核心概念、方法与适用边界","能够结合真实市场数据完成分析与验证","为后续研究和量化库模块建立可复用的知识基础"],
    sections: [
        sq_08_01,
        sq_08_02,
        {
            "id": "planned-8-3",
            "title": "摆动与动量指标",
            "status": "planned",
            "topics": [
                {
                    "number": "8.3.1",
                    "title": "RSI 与相对强弱"
                },
                {
                    "number": "8.3.2",
                    "title": "KDJ 与随机指标"
                },
                {
                    "number": "8.3.3",
                    "title": "ROC、动量与变化率"
                },
                {
                    "number": "8.3.4",
                    "title": "超买超卖与背离识别"
                }
            ],
            "outcomes": [
                "能够准确解释摆动与动量指标涉及的核心概念，并说明其适用边界。",
                "能够围绕RSI 与相对强弱、KDJ 与随机指标、ROC、动量与变化率开展基础分析，并说明判断所依据的信息。",
                "能够将本节知识应用到股票研究或量化研究库的相关模块。"
            ],
            "content": []
        },
        {
            "id": "planned-8-4",
            "title": "波动率与通道指标",
            "status": "planned",
            "topics": [
                {
                    "number": "8.4.1",
                    "title": "布林带与价格通道"
                },
                {
                    "number": "8.4.2",
                    "title": "ATR 与真实波幅"
                },
                {
                    "number": "8.4.3",
                    "title": "历史波动率与波动状态的直观观察"
                },
                {
                    "number": "8.4.4",
                    "title": "波动率指标的使用边界与局限"
                }
            ],
            "outcomes": [
                "能够准确解释波动率与通道指标涉及的核心概念，并说明其适用边界。",
                "能够围绕布林带与价格通道、ATR 与真实波幅、历史波动率与波动状态的直观观察开展基础分析，并说明判断所依据的信息。",
                "能够将本节知识应用到股票研究或量化研究库的相关模块。"
            ],
            "content": []
        },
        {
            "id": "planned-8-5",
            "title": "形态、量价与综合研判",
            "status": "planned",
            "topics": [
                {
                    "number": "8.5.1",
                    "title": "常见反转与持续形态"
                },
                {
                    "number": "8.5.2",
                    "title": "量价确认与背离信号的解释"
                },
                {
                    "number": "8.5.3",
                    "title": "多指标组合与信号冲突"
                },
                {
                    "number": "8.5.4",
                    "title": "技术指标参数选择与敏感性"
                },
                {
                    "number": "8.5.5",
                    "title": "技术信号的滞后性、失效条件与适用边界"
                }
            ],
            "outcomes": [
                "能够准确解释形态、量价与综合研判涉及的核心概念，并说明其适用边界。",
                "能够围绕常见反转与持续形态、量价确认与背离信号的解释、多指标组合与信号冲突开展基础分析，并说明判断所依据的信息。",
                "能够将本节知识应用到股票研究或量化研究库的相关模块。"
            ],
            "content": []
        }
    ]
};
export default chapter08;
