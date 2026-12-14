/* STOCK QUANT · CHAPTER 01 · 认识股票与股票市场 */
import { sq_01_01 } from "./chapter01/sq-01-01.js";
import { sq_01_02 } from "./chapter01/sq-01-02.js";
import { sq_01_03 } from "./chapter01/sq-01-03.js";
import { sq_01_04 } from "./chapter01/sq-01-04.js";
import { sq_01_05 } from "./chapter01/sq-01-05.js";
import { sq_01_06 } from "./chapter01/sq-01-06.js";
import { sq_01_07 } from "./chapter01/sq-01-07.js";
import { sq_01_08 } from "./chapter01/sq-01-08.js";

export const chapter01 = {
    id: "chapter-01",
    number: "01",
    title: "认识股票与股票市场",
    englishTitle: "",
    book: "第一编",
    description: "认识股票与股票市场：系统掌握本章 10 个专题。",
    objectives: ["理解认识股票与股票市场的核心概念、方法与适用边界","能够结合真实市场数据完成分析与验证","为后续研究和量化库模块建立可复用的知识基础"],
    sections: [
        sq_01_01,
        sq_01_02,
        sq_01_03,
        sq_01_04,
        sq_01_05,
        sq_01_06,
        sq_01_07,
        sq_01_08,
        {
            "id": "planned-1-9",
            "title": "股票指数是什么？——认识市场的整体表现",
            "status": "planned",
            "topics": [
                {
                    "number": "1.9.1",
                    "title": "股票指数的定义与市场代表性"
                },
                {
                    "number": "1.9.2",
                    "title": "综合指数、成份指数与行业指数"
                },
                {
                    "number": "1.9.3",
                    "title": "宽基指数、行业指数与主题指数的区别"
                },
                {
                    "number": "1.9.4",
                    "title": "指数点位、涨跌幅与收益率的区别"
                },
                {
                    "number": "1.9.5",
                    "title": "价格指数、全收益指数与净收益指数"
                },
                {
                    "number": "1.9.6",
                    "title": "指数作为市场观察工具的用途与局限"
                }
            ],
            "outcomes": [
                "能够准确解释股票指数是什么？——认识市场的整体表现涉及的核心概念，并说明其适用边界。",
                "能够围绕股票指数的定义与市场代表性、综合指数、成份指数与行业指数、宽基指数、行业指数与主题指数的区别开展基础分析，并说明判断所依据的信息。",
                "能够将本节知识应用到股票研究或量化研究库的相关模块。"
            ],
            "content": []
        },
        {
            "id": "planned-1-10",
            "title": "股票投资有哪些基本思路？——建立方法地图",
            "status": "planned",
            "topics": [
                {
                    "number": "1.10.1",
                    "title": "长期投资、波段交易与短线交易"
                },
                {
                    "number": "1.10.2",
                    "title": "价值投资的基本出发点"
                },
                {
                    "number": "1.10.3",
                    "title": "成长投资与企业成长预期"
                },
                {
                    "number": "1.10.4",
                    "title": "趋势投资与价格行为"
                },
                {
                    "number": "1.10.5",
                    "title": "指数投资与主动选股的区别"
                },
                {
                    "number": "1.10.6",
                    "title": "量化投资：将研究观点转化为规则"
                }
            ],
            "outcomes": [
                "能够准确解释股票投资有哪些基本思路？——建立方法地图涉及的核心概念，并说明其适用边界。",
                "能够围绕长期投资、波段交易与短线交易、价值投资的基本出发点、成长投资与企业成长预期开展基础分析，并说明判断所依据的信息。",
                "能够将本节知识应用到股票研究或量化研究库的相关模块。"
            ],
            "content": []
        }
    ]
};
export default chapter01;
