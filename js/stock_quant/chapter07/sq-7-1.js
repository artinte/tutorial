export const sq_7_1 = {
    "id": "sq-7-1",
    "title": "回测系统的基本结构",
    "description": "理解回测时间循环、持仓状态、订单模拟和向量化/事件驱动方式。",
    "objectives": [
        "描述回测系统的核心状态",
        "区分向量化与事件驱动回测",
        "理解交易日顺序和成交假设"
    ],
    "outcomes": [
        "能够围绕“回测系统的基本结构”写出清晰的研究定义，并设计可复核的验证步骤。"
    ],
    "content": [
        {
            "type": "paragraph",
            "text": "回测目标是模拟策略在历史市场条件下可能经历的过程，而不是把信号与收盘价简单相乘。系统需要维护现金、持仓、订单、成交和净值，并按时间顺序处理数据。"
        },
        {
            "type": "heading",
            "text": "核心概念与研究逻辑"
        },
        {
            "type": "paragraph",
            "text": "向量化回测适合快速检验规则和参数；事件驱动回测按市场事件推进，更容易模拟订单、费用和持仓变化。信号、订单和成交必须按时间顺序发生。"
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
            "text": "Data\\rightarrow Signal\\rightarrow Order\\rightarrow Fill\\rightarrow Position\\rightarrow NAV"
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
            "title": "for date in trading_calendar:\\n    market = data.loc[date]\\n    signal = strategy.generate(market)\\n    orders = portfolio.rebalance(signal)\\n    fills = simulator.execute(orders, market)\\n    portfolio.apply(fills)",
            "language": "python",
            "runnable": false,
            "content": "用伪代码描述日频回测循环，并指出信号、订单和持仓更新的先后关系。"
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
