export const sq_5_1 = {
    "id": "sq-5-1",
    "title": "因子有效性研究流程",
    "description": "建立从数据检查、分布分析到收益检验的完整流程。",
    "objectives": [
        "描述因子检验的主要步骤",
        "理解截面比较和时间序列分析",
        "识别因子方向与稳定性"
    ],
    "outcomes": [
        "能够围绕“因子有效性研究流程”写出清晰的研究定义，并设计可复核的验证步骤。"
    ],
    "content": [
        {
            "type": "paragraph",
            "text": "因子研究不能只看一张收益曲线。首先确认因子分布合理、缺失率可接受、极端值处理透明，再检查因子与未来收益之间是否存在稳定关系。"
        },
        {
            "type": "heading",
            "text": "核心概念与研究逻辑"
        },
        {
            "type": "paragraph",
            "text": "截面研究比较同一时点不同股票的因子值；时间序列研究观察单只股票或组合随时间变化。选股因子通常关注截面排序能力，同时检查不同年份、行业和市值范围下的稳定性。"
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
            "text": "Validation=Distribution+Coverage+Stability+EconomicRationale"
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
            "title": "factor = factor.replace([float('inf'), -float('inf')], float('nan'))\\nprint(factor.describe(percentiles=[.01, .25, .5, .75, .99]))",
            "language": "python",
            "runnable": false,
            "content": "为动量因子写出研究检查清单，包含分布、缺失、行业暴露、分组收益和样本外稳定性。"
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
