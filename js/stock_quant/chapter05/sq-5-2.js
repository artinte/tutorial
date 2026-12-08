export const sq_5_2 = {
    "id": "sq-5-2",
    "title": "分组回测、IC 与中性化",
    "description": "学习分组收益、信息系数和行业/市值中性化的用途与限制。",
    "objectives": [
        "解释分组回测构造方式",
        "理解 IC 与 Rank IC",
        "说明中性化可能改变因子含义"
    ],
    "outcomes": [
        "能够围绕“分组回测、IC 与中性化”写出清晰的研究定义，并设计可复核的验证步骤。"
    ],
    "content": [
        {
            "type": "paragraph",
            "text": "分组回测在每个调仓日按因子值排序，把股票划分为若干组，再观察各组未来收益。若因子具有稳定排序能力，分组收益可能呈现单调性，但仍需检查成本和风险暴露。"
        },
        {
            "type": "heading",
            "text": "核心概念与研究逻辑"
        },
        {
            "type": "paragraph",
            "text": "IC 衡量因子值与未来收益之间的相关程度；Rank IC 使用秩相关，能降低极端值影响。中性化试图剥离行业或市值等已知暴露，判断因子是否只是复制了某种风格。"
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
            "text": "IC_t=Corr(Factor_{i,t},ForwardReturn_{i,t+1})"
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
            "title": "ic = factor.corr(future_return, method='spearman')\\nmean_ic = daily_ic.mean()\\nic_ir = daily_ic.mean() / daily_ic.std()",
            "language": "python",
            "runnable": false,
            "content": "分组收益从低分组到高分组逐步上升时，能支持什么结论，又不能证明什么？"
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
