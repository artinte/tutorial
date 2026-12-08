export const sq_1_3 = {
    "id": "sq-1-3",
    "title": "量化系统的整体架构",
    "description": "认识数据层、研究层、组合层、回测层和执行层的职责边界。",
    "objectives": [
        "画出量化系统的主要模块",
        "说明研究系统与交易系统的区别",
        "理解模块解耦和可追溯性"
    ],
    "outcomes": [
        "能够围绕“量化系统的整体架构”写出清晰的研究定义，并设计可复核的验证步骤。"
    ],
    "content": [
        {
            "type": "paragraph",
            "text": "量化项目不应从一个巨大的策略脚本开始。把数据获取、清洗、指标计算、策略逻辑、回测撮合和订单执行拆成边界清楚的模块，才能在替换数据源或策略时不必重写全部系统。"
        },
        {
            "type": "heading",
            "text": "核心概念与研究逻辑"
        },
        {
            "type": "paragraph",
            "text": "常见分层包括 Data Gateway、统一 Model、数据 Task、Factor、Strategy、Portfolio、Backtest、Execution 和 Monitor。研究系统关注实验与验证；交易系统还要处理订单生命周期、账户同步、异常恢复和审计。"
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
            "text": "Data \\rightarrow Model \\rightarrow Factor \\rightarrow Strategy \\rightarrow Portfolio \\rightarrow Backtest/Execution"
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
            "title": "class MovingAverageFactor:\\n    def calculate(self, prices, window):\\n        return prices.rolling(window).mean()\\n\\nclass Strategy:\\n    def generate(self, factor):\\n        return factor > factor.shift(1)",
            "language": "python",
            "runnable": false,
            "content": "为一个日频选股项目画出数据流，标出每层输入、输出和可替换的模块。"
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
