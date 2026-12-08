export const sq_8_3 = {
    "id": "sq-8-3",
    "title": "工程化、测试与 AI 量化",
    "description": "把数据、因子、策略、回测和执行组织成可维护、可复现的工程。",
    "objectives": [
        "设计可维护的量化项目结构",
        "理解单元测试和实验追踪",
        "明确机器学习与 AI 的使用边界"
    ],
    "outcomes": [
        "能够围绕“工程化、测试与 AI 量化”写出清晰的研究定义，并设计可复核的验证步骤。"
    ],
    "content": [
        {
            "type": "paragraph",
            "text": "量化项目需要可重复的实验环境。数据版本、参数、代码提交、随机种子和回测配置应当能够追溯，否则同一策略在不同时间运行得到不同结果时，很难定位原因。"
        },
        {
            "type": "heading",
            "text": "核心概念与研究逻辑"
        },
        {
            "type": "paragraph",
            "text": "测试应覆盖数据模型、指标计算、因子边界、策略信号、组合约束、撮合和成本。机器学习可以用于特征提取、风险估计或信号排序，但必须防止标签泄漏、时间穿越和过拟合。"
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
            "text": "Reproducibility=CodeVersion+DataVersion+Config+Environment"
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
            "title": "def test_drawdown_is_non_positive():\\n    nav = pd.Series([1.0, 1.1, 1.05, 1.2])\\n    drawdown = nav / nav.cummax() - 1\\n    assert drawdown.min() <= 0",
            "language": "python",
            "runnable": false,
            "content": "为小型量化项目设计目录结构，包含 data、models、factors、strategies、backtest、execution 和 tests，并说明职责。"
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
