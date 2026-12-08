export const sq_7_2 = {
    "id": "sq-7-2",
    "title": "收益与风险指标",
    "description": "理解累计收益、年化收益、最大回撤、波动率和夏普比率。",
    "objectives": [
        "计算累计与年化收益",
        "解释最大回撤峰值和谷值",
        "理解夏普比率的假设和局限"
    ],
    "outcomes": [
        "能够围绕“收益与风险指标”写出清晰的研究定义，并设计可复核的验证步骤。"
    ],
    "content": [
        {
            "type": "paragraph",
            "text": "评价策略不能只看最终赚了多少。两条策略可能有相近累计收益，但其中一条经历更深回撤、更高波动或更长恢复期。风险指标帮助理解收益是如何取得的。"
        },
        {
            "type": "heading",
            "text": "核心概念与研究逻辑"
        },
        {
            "type": "paragraph",
            "text": "年化收益便于比较不同长度区间；最大回撤描述净值从历史峰值到后续谷值的最大跌幅；夏普比率衡量单位波动对应的超额收益，但对收益分布和频率假设较敏感。"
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
            "text": "CAGR=(V_T/V_0)^{A/n}-1,\\quad MDD=\\min_t(V_t/Peak_t-1)"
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
            "title": "returns = nav.pct_change().dropna()\\nannual_return = (nav.iloc[-1] / nav.iloc[0]) ** (252 / len(returns)) - 1\\nrolling_peak = nav.cummax()\\ndrawdown = nav / rolling_peak - 1\\nmax_drawdown = drawdown.min()",
            "language": "python",
            "runnable": false,
            "content": "给定净值序列，分别解释累计收益、年化收益、最大回撤和夏普比率回答的问题。"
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
