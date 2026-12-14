/* STOCK QUANT · CHAPTER 06 · 行情数据与证券信息 */
// 章节正文注册；标题与 topics 统一以 curriculum.js 为准。
import { sq_06_01 } from "./chapter06/sq-06-01.js";
import { sq_06_02 } from "./chapter06/sq-06-02.js";
import { sq_06_03 } from "./chapter06/sq-06-03.js";

export const chapter06 = {
    id: "chapter-06",
    number: "06",
    title: "行情数据与证券信息",
    englishTitle: "",
    book: "第二编",
    description: "行情数据与证券信息：系统掌握本章 5 个专题。",
    objectives: ["理解行情数据与证券信息的核心概念、方法与适用边界","能够结合真实市场数据完成分析与验证","为后续研究和量化库模块建立可复用的知识基础"],
    sections: [
        sq_06_01,
        sq_06_02,
        sq_06_03,
        {
            "id": "planned-6-4",
            "title": "行情终端与数据查询",
            "status": "planned",
            "topics": [
                {
                    "number": "6.4.1",
                    "title": "行情终端、行情页面与数据展示结构"
                },
                {
                    "number": "6.4.2",
                    "title": "行情查询条件、时间范围与频率选择"
                },
                {
                    "number": "6.4.3",
                    "title": "行情快照、历史序列与数据导出"
                },
                {
                    "number": "6.4.4",
                    "title": "行情延迟、缺口与状态提示"
                }
            ],
            "outcomes": [
                "能够准确解释行情终端与数据查询涉及的核心概念，并说明其适用边界。",
                "能够围绕行情终端、行情页面与数据展示结构、行情查询条件、时间范围与频率选择、行情快照、历史序列与数据导出开展基础分析，并说明判断所依据的信息。",
                "能够将本节知识应用到股票研究或量化研究库的相关模块。"
            ],
            "content": []
        },
        {
            "id": "planned-6-5",
            "title": "行情口径与基础质量检查",
            "status": "planned",
            "topics": [
                {
                    "number": "6.5.1",
                    "title": "行情字段定义、单位与精度口径"
                },
                {
                    "number": "6.5.2",
                    "title": "交易日历、时间戳与时区一致性"
                },
                {
                    "number": "6.5.3",
                    "title": "复权、股本与价格字段的逻辑校验"
                },
                {
                    "number": "6.5.4",
                    "title": "常见异常数据与基础交叉检查"
                }
            ],
            "outcomes": [
                "能够准确解释行情口径与基础质量检查涉及的核心概念，并说明其适用边界。",
                "能够围绕行情字段定义、单位与精度口径、交易日历、时间戳与时区一致性、复权、股本与价格字段的逻辑校验开展基础分析，并说明判断所依据的信息。",
                "能够将本节知识应用到股票研究或量化研究库的相关模块。"
            ],
            "content": []
        }
    ]
};
export default chapter06;
