export const sq_7_3 = {
    "id": "sq-7-3",
    "title": "交易成本与滑点",
    "description": "将佣金、税费、价差、冲击成本和换手率纳入回测。",
    "objectives": [
        "列出常见交易成本",
        "解释滑点与市场冲击",
        "分析成本对高换手策略的影响"
    ],
    "outcomes": [
        "能够围绕“交易成本与滑点”写出清晰的研究定义，并设计可复核的验证步骤。"
    ],
    "content": [
        {
            "type": "paragraph",
            "text": "历史价格并不意味着可以无成本成交。真实交易可能产生佣金、印花税、过户费、买卖价差和市场冲击。费用规则会随市场制度和券商政策变化，应将成本参数化。"
        },
        {
            "type": "heading",
            "text": "核心概念与研究逻辑"
        },
        {
            "type": "paragraph",
            "text": "滑点是实际成交价格与回测假设价格之间的差异。订单规模相对于市场成交量越大、流动性越差，冲击成本越值得关注。"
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
            "text": "NetPnL=GrossPnL-Commission-Tax-Slippage"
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
            "title": "turnover = weights.diff().abs().sum(axis=1)\\ncommission = traded_value * commission_rate\\nslippage = traded_value * slippage_rate\\nnet_pnl = gross_pnl - commission - slippage",
            "language": "python",
            "runnable": false,
            "content": "为月频选股策略列出买卖成本项目，说明哪些按成交金额计算，哪些依市场规则处理。"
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
