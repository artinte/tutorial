export const sq_5_3 = {
    "id": "sq-5-3",
    "title": "从单因子到多因子选股",
    "description": "掌握标准化、方向统一、加权合成和选股约束。",
    "objectives": [
        "构造单因子排序策略",
        "理解多因子标准化与合成",
        "防止重复暴露和权重过拟合"
    ],
    "outcomes": [
        "能够围绕“从单因子到多因子选股”写出清晰的研究定义，并设计可复核的验证步骤。"
    ],
    "content": [
        {
            "type": "paragraph",
            "text": "单因子策略便于解释，但可能只捕捉一个维度。多因子模型把价值、质量、成长、动量等特征组合起来，希望获得更稳健的排序，同时也引入权重选择和因子相关性问题。"
        },
        {
            "type": "heading",
            "text": "核心概念与研究逻辑"
        },
        {
            "type": "paragraph",
            "text": "合成前要统一因子方向，并对不同量纲标准化。行业中性、市值中性和流动性过滤应作为明确约束，而不是结果不理想时临时添加。"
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
            "text": "S_i=\\sum_{j=1}^{m}w_jz_{ij}"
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
            "title": "z_value = (value_factor - value_factor.mean()) / value_factor.std()\\nz_quality = (quality_factor - quality_factor.mean()) / quality_factor.std()\\nscore = 0.4 * z_value + 0.6 * z_quality",
            "language": "python",
            "runnable": false,
            "content": "设计价值、质量和动量三因子模型，写明方向、标准化方法、权重来源和流动性约束。"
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
