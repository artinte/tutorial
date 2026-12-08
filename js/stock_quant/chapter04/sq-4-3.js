export const sq_4_3 = {
    "id": "sq-4-3",
    "title": "基本面因子的计算",
    "description": "从估值、盈利能力、成长性和现金流构造基本面特征。",
    "objectives": [
        "理解 PE、PB 等估值因子",
        "计算 ROE 与现金流质量指标",
        "确保财务字段按披露时间对齐"
    ],
    "outcomes": [
        "能够围绕“基本面因子的计算”写出清晰的研究定义，并设计可复核的验证步骤。"
    ],
    "content": [
        {
            "type": "paragraph",
            "text": "基本面因子描述企业经营和估值状态。价值因子关注价格相对于盈利或净资产是否偏低；质量因子关注盈利能力、杠杆和现金流；成长因子关注收入、利润和经营规模变化。"
        },
        {
            "type": "heading",
            "text": "核心概念与研究逻辑"
        },
        {
            "type": "paragraph",
            "text": "亏损企业 PE 可能没有意义；周期行业单年利润可能处于景气高点；高 ROE 也可能来自高杠杆。基本面因子应结合行业特征、历史区间和其他指标解释。"
        },
        {
            "type": "list",
            "items": [
                "先定义研究对象、数据口径和可用时间",
                "再固定信号计算、持有期与执行规则",
                "最后用基准、风险指标和样本外区间检验结果"
            ]
        },
        {
            "type": "heading",
            "text": "计算表达与关键边界"
        },
        {
            "type": "formula",
            "text": "ROE=\\frac{NetProfit}{AverageEquity},\\quad CashQuality=\\frac{OperatingCashFlow}{NetProfit}"
        },
        {
            "type": "callout",
            "title": "研究时要特别注意",
            "content": "所有输入都必须在策略决策时点真实可得；所有交易假设都要能够解释；任何无法复现的结果都不应直接进入实盘。"
        },
        {
            "type": "heading",
            "text": "Python 研究示例"
        },
        {
            "type": "code",
            "title": "average_equity = (equity.shift(1) + equity) / 2\\nroe = net_profit / average_equity\\ncash_quality = operating_cash_flow / net_profit",
            "language": "python",
            "runnable": false,
            "content": "设计一个由 ROE、经营现金流/净利润和资产负债率组成的质量因子，说明负净利润如何处理。"
        },
        {
            "type": "paragraph",
            "text": "示例输出需要结合数据口径解释，而不是只看数字是否符合预期。运行后应检查数据类型、缺失值、时间索引、样本数量和边界日期；真实项目中还应把输入参数和结果写入实验记录。"
        },
        {
            "type": "heading",
            "text": "常见错误与排查"
        },
        {
            "type": "list",
            "items": [
                "把报告期、交易日期和数据可用日期混为一谈",
                "只观察收益曲线，不检查成本、风险和样本稳定性",
                "结果不理想时反复修改参数，却没有保留实验记录"
            ]
        },
        {
            "type": "practice",
            "title": "动手练习",
            "starterCode": "# 请根据本节内容补充研究步骤\\n# 先写出数据口径、时间边界和验证方法\\n",
            "answer": "参考思路：把研究问题拆成明确的数据字段、观察时点、计算规则和评价标准；先用小样本核对计算，再进行完整区间和样本外验证。"
        },
        {
            "type": "checklist",
            "title": "课后检查",
            "items": [
                "我能用自己的话解释本节核心概念",
                "我能说明输入数据和计算时点",
                "我能指出至少一种常见偏差或风险",
                "我能把研究步骤写成可重复执行的规则"
            ]
        },
        {
            "type": "thinking",
            "title": "进一步思考",
            "description": "将本节方法应用到真实 A 股数据时，哪些交易制度、数据修订或市场环境因素可能改变结论？"
        }
    ]
};
