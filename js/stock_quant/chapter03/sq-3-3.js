export const sq_3_3 = {
    "id": "sq-3-3",
    "title": "复权、财报时间与时点数据",
    "description": "理解公司行为调整和 Point-in-Time 数据，避免使用当时尚不可得的信息。",
    "objectives": [
        "解释前复权与后复权差异",
        "区分报告期和公告披露时间",
        "理解时点数据在回测中的作用"
    ],
    "outcomes": [
        "能够围绕“复权、财报时间与时点数据”写出清晰的研究定义，并设计可复核的验证步骤。"
    ],
    "content": [
        {
            "type": "paragraph",
            "text": "分红、送转和拆并股会改变价格序列。复权处理用于减少公司行为对收益率和技术指标的机械影响，但不同复权口径会影响绝对价格，研究中必须保持一致。"
        },
        {
            "type": "heading",
            "text": "核心概念与研究逻辑"
        },
        {
            "type": "paragraph",
            "text": "财务报告期结束日不代表市场当天就能看到数据。只有公告披露后，投资者才能使用其中信息。历史回测应按照实际披露时间连接财报，不能把最新值回填到过去。"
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
            "text": "AvailableAt(data)\\leq DecisionTime"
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
            "title": "available = financials[financials['publish_date'] <= trade_date]\\nlatest = available.sort_values('publish_date').groupby('symbol').tail(1)",
            "language": "python",
            "runnable": false,
            "content": "解释为什么不能在 3 月 31 日直接使用尚未披露的一季报数据，并写出安全的可用日期判断逻辑。"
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
