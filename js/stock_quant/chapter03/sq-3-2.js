export const sq_3_2 = {
    "id": "sq-3-2",
    "title": "数据清洗、标准化与存储",
    "description": "理解原始数据、标准化数据和派生数据的分层管理。",
    "objectives": [
        "识别重复、缺失和异常数据",
        "设计统一的数据模型",
        "保留原始数据以便追溯"
    ],
    "outcomes": [
        "能够围绕“数据清洗、标准化与存储”写出清晰的研究定义，并设计可复核的验证步骤。"
    ],
    "content": [
        {
            "type": "paragraph",
            "text": "不同数据源常有代码格式、日期格式、单位和字段名称差异。若策略直接读取原始响应，更换接口时就会牵动大量业务代码。"
        },
        {
            "type": "heading",
            "text": "核心概念与研究逻辑"
        },
        {
            "type": "paragraph",
            "text": "保留原始响应，再经过清洗和标准化映射到统一模型；派生指标单独保存并记录计算版本。检查唯一键、时间连续性、数值范围、价格关系、缺失比例和跨源一致性。"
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
            "text": "Key=(Symbol, TradeDate),\\quad High\\geq Low"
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
            "title": "bars = bars.drop_duplicates(['symbol', 'trade_date'])\\nbars = bars.sort_values(['symbol', 'trade_date'])\\ninvalid = bars[bars['high'] < bars['low']]",
            "language": "python",
            "runnable": false,
            "content": "设计日线数据唯一键和校验规则，覆盖股票代码、交易日期、价格关系、成交量和重复记录。"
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
