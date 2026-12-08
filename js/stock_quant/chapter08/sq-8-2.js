export const sq_8_2 = {
    "id": "sq-8-2",
    "title": "模拟盘、实盘与订单管理",
    "description": "理解从历史回测到模拟盘和真实交易的验证阶梯。",
    "objectives": [
        "说明模拟盘的验证目标",
        "理解订单状态与成交回报",
        "设计下单前风控与异常处理"
    ],
    "outcomes": [
        "能够围绕“模拟盘、实盘与订单管理”写出清晰的研究定义，并设计可复核的验证步骤。"
    ],
    "content": [
        {
            "type": "paragraph",
            "text": "回测无法完整覆盖网络延迟、接口故障、部分成交、撤单失败和账户状态不同步等问题。模拟盘可以在不承担真实资金风险的情况下，验证信号生成、订单流程和监控机制。"
        },
        {
            "type": "heading",
            "text": "核心概念与研究逻辑"
        },
        {
            "type": "paragraph",
            "text": "实盘系统需要策略服务、订单管理器、券商 Gateway、账户与持仓同步、风控服务、日志和告警。接口超时且订单状态未知时，必须先查询状态，不能简单重复提交。"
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
            "text": "Created\\rightarrow Submitted\\rightarrow PartiallyFilled\\rightarrow Filled/Cancelled/Rejected"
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
            "title": "allowed = risk.check(order, account, market)\\nif allowed:\\n    order_id = broker.submit(order)\\n    status = broker.query_order(order_id)\\nelse:\\n    logger.warning('order blocked by risk control')",
            "language": "python",
            "runnable": false,
            "content": "设计下单前检查清单，并说明券商接口超时且订单状态未知时为何不能直接重复提交。"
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
