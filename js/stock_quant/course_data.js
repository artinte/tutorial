export const COURSE_ID = "stock_quant";
export const COURSE = {
    "id": "stock_quant",
    "title": "股票量化分析",
    "englishTitle": "Stock Quantitative Research",
    "subtitle": "从行情数据、因子研究到策略回测与实盘工程",
    "description": "以 A 股研究为主要场景，系统学习量化研究完整流程：研究设计、数据工程、因子构建、选股策略、组合管理、回测评估、偏差控制与交易系统。",
    "level": "入门 → 进阶 → 工程实践",
    "duration": "约 20～30 小时",
    "introduction": {
        "id": "introduction",
        "number": "",
        "title": "课程前言",
        "englishTitle": "Preface",
        "description": "从投资问题出发，逐步建立可验证、可复现的量化研究流程。",
        "content": [
            {
                "type": "paragraph",
                "text": "股票量化不是寻找一个神奇指标，也不是把历史收益曲线调到最好看。本课程从研究问题出发，系统学习如何定义股票池、获取和清洗数据、构造因子、检验因子、形成策略、构建组合、进行回测，并逐步走向模拟盘与实盘工程。"
            },
            {
                "type": "heading",
                "text": "课程的学习方式"
            },
            {
                "type": "list",
                "items": [
                    "先理解投资研究中的问题，再学习对应的数学与代码工具",
                    "每个知识点结合 A 股数据口径、时间边界和交易约束",
                    "通过 Python 示例理解计算过程，而不是只记忆指标名称",
                    "始终把收益、风险、交易成本和数据偏差放在一起评价"
                ]
            },
            {
                "type": "heading",
                "text": "学习前需要准备什么"
            },
            {
                "type": "paragraph",
                "text": "建议具备基本 Python 语法和 pandas 数据处理能力。若暂时不熟悉 Python，可以先学习教程中心的《Python 快速入门》。课程中的代码以研究逻辑示例为主，真实运行需要准备可信的行情和财务数据。"
            },
            {
                "type": "callout",
                "title": "重要风险提示",
                "content": "本课程用于编程、数据分析和投资研究教育，不提供个股买卖建议，也不保证任何策略收益。历史回测结果不代表未来表现。真实交易前必须独立验证数据、交易规则、费用和风险控制。"
            }
        ]
    },
    "lessons": null,
    "exercises": null,
    "projects": null,
    "features": [
        "A 股量化研究流程",
        "行情与财务数据体系",
        "技术因子与基本面因子",
        "IC 与分组回测",
        "多因子选股",
        "组合与仓位管理",
        "回测与风险指标",
        "交易成本与滑点",
        "样本外与 Walk-forward 验证",
        "模拟盘与实盘系统设计"
    ],
    "goals": [
        "把投资想法转化为可检验假设",
        "建立可信的数据处理流程",
        "构造并检验技术与基本面因子",
        "设计选股策略和投资组合",
        "搭建考虑交易成本的回测系统",
        "识别未来函数、幸存者偏差和过拟合",
        "理解模拟盘、实盘和工程化风险控制"
    ]
};
export const chapters = [
    {
        "id": "chapter-01",
        "number": "01",
        "title": "量化研究入门",
        "englishTitle": "Introduction to Quantitative Research",
        "description": "建立量化投资的基本认识，理解研究目标、研究闭环和系统架构。",
        "objectives": [
            "理解量化研究入门的核心概念",
            "能够解释本章主要研究方法和数据边界",
            "能够完成至少一个可复核的量化研究练习"
        ],
        "sections": [
            {
                "id": "sq-1-1",
                "title": "什么是量化分析？",
                "description": "从投资问题、数据和规则出发，把投资判断转化为可检验的研究过程。",
                "objectives": [
                    "解释量化分析与主观投资的区别",
                    "区分研究假设、交易规则和投资结果",
                    "描述量化研究的基本闭环"
                ],
                "outcomes": [
                    "能够围绕“什么是量化分析？”写出清晰的研究定义，并设计可复核的验证步骤。"
                ],
                "content": [
                    {
                        "type": "paragraph",
                        "text": "量化分析不是把所有投资决定交给电脑，而是把模糊判断转化为明确、可记录、可验证的规则。研究者提出假设，收集当时可获得的数据，计算指标并检验未来表现，再决定是否继续研究。"
                    },
                    {
                        "type": "heading",
                        "text": "核心概念与研究逻辑"
                    },
                    {
                        "type": "paragraph",
                        "text": "基本闭环是提出假设、获取数据、构造特征、形成信号、组合与交易模拟、评估风险、复核迭代。程序提高一致性和覆盖面，却不能自动保证数据正确或策略有效。"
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
                        "text": "R=\\frac{P_t}{P_{t-k}}-1"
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
                        "title": "prices = [10.0, 10.5, 10.2, 10.8]\\nreturns = [prices[i] / prices[i-1] - 1 for i in range(1, len(prices))]\\nprint(returns)",
                        "language": "python",
                        "runnable": false,
                        "content": "建立一个动量研究问题，明确股票池、信号观察日、持有期和评价指标。"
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
            },
            {
                "id": "sq-1-2",
                "title": "量化系统解决什么问题？",
                "description": "理解一致性、可重复性、规模化和风险约束的价值。",
                "objectives": [
                    "说明量化系统适合解决的研究问题",
                    "理解自动化不等于自动盈利",
                    "区分研究能力与交易执行能力"
                ],
                "outcomes": [
                    "能够围绕“量化系统解决什么问题？”写出清晰的研究定义，并设计可复核的验证步骤。"
                ],
                "content": [
                    {
                        "type": "paragraph",
                        "text": "量化系统的价值主要来自流程纪律。人容易在行情变化时改变标准、遗漏样本或只记住成功案例；程序可以按固定规则处理大量股票，并保留输入和输出。"
                    },
                    {
                        "type": "heading",
                        "text": "核心概念与研究逻辑"
                    },
                    {
                        "type": "paragraph",
                        "text": "系统无法消除市场不确定性。错误数据、错误假设和错误实现会被程序更快地重复。研究系统回答某种规则是否值得研究，交易系统回答如何在真实市场约束下执行。"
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
                        "text": "R_{net}=R_{gross}-C_{commission}-C_{slippage}-C_{tax}"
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
                        "title": "gross_return = 0.18\\ntrading_cost = 0.04\\nnet_return = gross_return - trading_cost\\nprint(net_return)",
                        "language": "python",
                        "runnable": false,
                        "content": "列出三个希望量化系统解决的问题，并分类为数据整理、研究分析、组合管理或交易执行。"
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
            },
            {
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
            }
        ]
    },
    {
        "id": "chapter-02",
        "number": "02",
        "title": "研究目标与市场规则",
        "englishTitle": "Research Design and Market Constraints",
        "description": "先明确研究范围、交易周期和可证伪假设，再选择指标与策略。",
        "objectives": [
            "理解研究目标与市场规则的核心概念",
            "能够解释本章主要研究方法和数据边界",
            "能够完成至少一个可复核的量化研究练习"
        ],
        "sections": [
            {
                "id": "sq-2-1",
                "title": "定义股票池与市场范围",
                "description": "确定研究对象，处理上市状态、交易板块、停牌和样本边界。",
                "objectives": [
                    "定义可复现的股票池",
                    "识别停牌、退市和特殊处理股票",
                    "理解样本选择对结果的影响"
                ],
                "outcomes": [
                    "能够围绕“定义股票池与市场范围”写出清晰的研究定义，并设计可复核的验证步骤。"
                ],
                "content": [
                    {
                        "type": "paragraph",
                        "text": "股票池决定策略究竟在哪个市场中接受检验。只研究当前仍上市的股票，可能遗漏已经退市或被吸收合并的公司，从而产生幸存者偏差。"
                    },
                    {
                        "type": "heading",
                        "text": "核心概念与研究逻辑"
                    },
                    {
                        "type": "paragraph",
                        "text": "A 股研究还要考虑交易板块、上市时间、ST 状态、停牌、涨跌幅限制、最小交易单位和交易日历。股票池应能按历史日期重建，而不是今天手工下载的一份代码列表。"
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
                        "text": "U_t=\\{i\\mid Listed_{i,t}=1, Tradable_{i,t}=1, Eligible_{i,t}=1\\}"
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
                        "title": "universe = stocks.query('listed_days >= 120 and is_st == False')\\nliquid = universe[universe['amount'] > 20000000]",
                        "language": "python",
                        "runnable": false,
                        "content": "设计一个沪深 A 股日频股票池，写明上市时间、ST、停牌、成交额和退市股票处理规则。"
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
            },
            {
                "id": "sq-2-2",
                "title": "选择投资周期与调仓频率",
                "description": "区分日内、日频、周频和月频研究，理解信号频率与交易成本。",
                "objectives": [
                    "区分信号周期和持有周期",
                    "选择与数据粒度匹配的调仓频率",
                    "解释换手率对策略的影响"
                ],
                "outcomes": [
                    "能够围绕“选择投资周期与调仓频率”写出清晰的研究定义，并设计可复核的验证步骤。"
                ],
                "content": [
                    {
                        "type": "paragraph",
                        "text": "投资周期决定数据粒度、策略响应速度和交易成本。日内策略需要盘口或逐笔数据；日频策略通常使用日线；月频策略更重视财务指标、估值和较低换手。"
                    },
                    {
                        "type": "heading",
                        "text": "核心概念与研究逻辑"
                    },
                    {
                        "type": "paragraph",
                        "text": "信号计算频率、下单频率和持有期限不是同一个概念。收盘后计算的信号，最早只能在下一交易日按可实现价格执行，不能用当天收盘价同时生成信号并假设成交。"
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
                        "text": "Turnover_t=\\frac{1}{2}\\sum_i|w_{i,t}-w_{i,t-1}|"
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
                        "title": "returns = close.pct_change()\\nmonthly_signal = returns.resample('ME').sum()\\n# 调仓日应使用交易日历，而不是简单自然月末",
                        "language": "python",
                        "runnable": false,
                        "content": "比较日频和月频策略所需数据、调仓次数、潜在成本和适合研究的问题。"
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
            },
            {
                "id": "sq-2-3",
                "title": "把投资想法写成研究假设",
                "description": "将模糊观点改写成有样本、有时间、有对照的可检验假设。",
                "objectives": [
                    "写出可证伪的研究假设",
                    "设置基准和对照组",
                    "避免看到结果后不断修改规则"
                ],
                "outcomes": [
                    "能够围绕“把投资想法写成研究假设”写出清晰的研究定义，并设计可复核的验证步骤。"
                ],
                "content": [
                    {
                        "type": "paragraph",
                        "text": "“好公司会涨”“低估值值得买”都不是完整的量化假设。假设必须说明如何定义好公司或低估值、在哪个股票池观察、何时形成信号、持有多久，以及用什么指标判断结果。"
                    },
                    {
                        "type": "heading",
                        "text": "核心概念与研究逻辑"
                    },
                    {
                        "type": "paragraph",
                        "text": "研究假设应允许失败。开始前先写下假设、参数范围、基准策略和评价指标；结果出来后再决定是否接受，而不是不断修改规则直到曲线好看。"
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
                        "text": "H=(Universe, Signal, Horizon, Benchmark, Cost, Metric)"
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
                        "title": "hypothesis = {\\n    'signal': 'low valuation and high quality',\\n    'rebalance': 'monthly',\\n    'holding_days': 20,\\n    'benchmark': 'CSI 300'\\n}",
                        "language": "python",
                        "runnable": false,
                        "content": "将“高股息股票长期表现更好”改写成完整假设，明确股息率口径、财报可用时间、样本池、调仓频率和基准。"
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
            }
        ]
    },
    {
        "id": "chapter-03",
        "number": "03",
        "title": "行情数据与数据工程",
        "englishTitle": "Market Data Engineering",
        "description": "建立可信的数据基础，理解行情、财务、复权、时间戳和数据质量。",
        "objectives": [
            "理解行情数据与数据工程的核心概念",
            "能够解释本章主要研究方法和数据边界",
            "能够完成至少一个可复核的量化研究练习"
        ],
        "sections": [
            {
                "id": "sq-3-1",
                "title": "量化研究需要哪些数据？",
                "description": "认识行情、成交、财务、公司行为、行业和基准数据。",
                "objectives": [
                    "区分行情数据与基本面数据",
                    "理解 OHLCV 字段含义",
                    "为研究问题选择必要数据"
                ],
                "outcomes": [
                    "能够围绕“量化研究需要哪些数据？”写出清晰的研究定义，并设计可复核的验证步骤。"
                ],
                "content": [
                    {
                        "type": "paragraph",
                        "text": "数据是量化研究的原材料。日频技术研究通常从开盘价、最高价、最低价、收盘价和成交量开始；基本面研究需要利润表、资产负债表、现金流量表和股本数据；组合研究还需要行业、指数和交易日历。"
                    },
                    {
                        "type": "heading",
                        "text": "核心概念与研究逻辑"
                    },
                    {
                        "type": "paragraph",
                        "text": "同名字段可能口径不同，例如成交额单位、复权方式、财报报告期和公告日期。应先明确研究假设，再选择字段，并记录来源、单位、频率、时区和缺失值含义。"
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
                        "text": "OHLCV=(Open,High,Low,Close,Volume)"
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
                        "title": "required = ['open', 'high', 'low', 'close', 'volume', 'amount']\\nmissing = bars[required].isna().sum()\\nprint(missing)",
                        "language": "python",
                        "runnable": false,
                        "content": "为均线策略和 ROE 质量因子分别列出最小数据字段清单，并说明用途。"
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
            },
            {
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
            },
            {
                "id": "sq-3-3",
                "title": "复权、财报时间与时点数据",
                "description": "理解公司行为调整和 Point-in-Time 数据，避免使用当时尚不可得的信息。",
                "objectives": [
                    "解释前复权与后复权差异",
                    "区分报告期和公告披露时间",
                    "理解时点数据在回测中的作用"
                ],
                "outcomes": [
                    "能够围绕“复权、财报时间与时点数据”写出清晰的研究定义，并设计可复核的验证步骤。"
                ],
                "content": [
                    {
                        "type": "paragraph",
                        "text": "分红、送转和拆并股会改变价格序列。复权处理用于减少公司行为对收益率和技术指标的机械影响，但不同复权口径会影响绝对价格，研究中必须保持一致。"
                    },
                    {
                        "type": "heading",
                        "text": "核心概念与研究逻辑"
                    },
                    {
                        "type": "paragraph",
                        "text": "财务报告期结束日不代表市场当天就能看到数据。只有公告披露后，投资者才能使用其中信息。历史回测应按照实际披露时间连接财报，不能把最新值回填到过去。"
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
                        "text": "AvailableAt(data)\\leq DecisionTime"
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
                        "title": "available = financials[financials['publish_date'] <= trade_date]\\nlatest = available.sort_values('publish_date').groupby('symbol').tail(1)",
                        "language": "python",
                        "runnable": false,
                        "content": "解释为什么不能在 3 月 31 日直接使用尚未披露的一季报数据，并写出安全的可用日期判断逻辑。"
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
            }
        ]
    },
    {
        "id": "chapter-04",
        "number": "04",
        "title": "因子构建与计算",
        "englishTitle": "Factor Construction",
        "description": "从原始数据构造可解释的技术因子和基本面因子。",
        "objectives": [
            "理解因子构建与计算的核心概念",
            "能够解释本章主要研究方法和数据边界",
            "能够完成至少一个可复核的量化研究练习"
        ],
        "sections": [
            {
                "id": "sq-4-1",
                "title": "什么是因子？",
                "description": "理解因子是可计算的特征，不等同于买卖策略。",
                "objectives": [
                    "区分原始字段、因子和交易信号",
                    "认识常见因子类别",
                    "说明因子需要被检验"
                ],
                "outcomes": [
                    "能够围绕“什么是因子？”写出清晰的研究定义，并设计可复核的验证步骤。"
                ],
                "content": [
                    {
                        "type": "paragraph",
                        "text": "因子是对股票某种特征的量化表达，例如过去一段时间的收益、波动率、估值水平、盈利质量或成长速度。它把不同来源的数据转换成可以横向比较或纵向跟踪的数值。"
                    },
                    {
                        "type": "heading",
                        "text": "核心概念与研究逻辑"
                    },
                    {
                        "type": "paragraph",
                        "text": "因子本身不直接等于买入指令。高 ROE 可能代表盈利能力较强，但如果估值过高、现金流恶化或市场环境变化，仍不能仅凭一个数值决定交易。"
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
                        "text": "Raw Data \\rightarrow Feature/Factor \\rightarrow Ranking/Signal"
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
                        "title": "factor = close.pct_change(20)\\n# 20 日动量是特征，不是完整的买入策略\\nprint(factor.tail())",
                        "language": "python",
                        "runnable": false,
                        "content": "为盈利质量设计一个候选因子，写出字段、计算公式、预期方向和可能失效的环境。"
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
            },
            {
                "id": "sq-4-2",
                "title": "技术因子的计算",
                "description": "使用收益率、均线、波动率和成交量构造技术特征。",
                "objectives": [
                    "计算区间收益率和移动平均线",
                    "理解波动率的窗口含义",
                    "处理滚动窗口边界和缺失值"
                ],
                "outcomes": [
                    "能够围绕“技术因子的计算”写出清晰的研究定义，并设计可复核的验证步骤。"
                ],
                "content": [
                    {
                        "type": "paragraph",
                        "text": "技术因子通常从价格和成交数据构造。收益率衡量价格变化，均线描述趋势，波动率描述价格离散程度，成交量变化提供交易活跃度信息。"
                    },
                    {
                        "type": "heading",
                        "text": "核心概念与研究逻辑"
                    },
                    {
                        "type": "paragraph",
                        "text": "窗口越短，指标通常反应越快但噪声可能更大；窗口越长，指标更平滑但可能滞后。窗口选择应由研究假设驱动，而不是只挑历史收益最高的参数。"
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
                        "text": "r_{t,k}=\\frac{P_t}{P_{t-k}}-1,\\quad MA_n(t)=\\frac{1}{n}\\sum_{j=0}^{n-1}P_{t-j}"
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
                        "title": "returns_5d = close.pct_change(5)\\nma_20 = close.rolling(20, min_periods=20).mean()\\nvol_20 = close.pct_change().rolling(20).std()",
                        "language": "python",
                        "runnable": false,
                        "content": "给定日收盘价，设计 5 日收益率、20 日均线和 20 日波动率计算步骤，并说明何时开始有效。"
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
            },
            {
                "id": "sq-4-3",
                "title": "基本面因子的计算",
                "description": "从估值、盈利能力、成长性和现金流构造基本面特征。",
                "objectives": [
                    "理解 PE、PB 等估值因子",
                    "计算 ROE 与现金流质量指标",
                    "确保财务字段按披露时间对齐"
                ],
                "outcomes": [
                    "能够围绕“基本面因子的计算”写出清晰的研究定义，并设计可复核的验证步骤。"
                ],
                "content": [
                    {
                        "type": "paragraph",
                        "text": "基本面因子描述企业经营和估值状态。价值因子关注价格相对于盈利或净资产是否偏低；质量因子关注盈利能力、杠杆和现金流；成长因子关注收入、利润和经营规模变化。"
                    },
                    {
                        "type": "heading",
                        "text": "核心概念与研究逻辑"
                    },
                    {
                        "type": "paragraph",
                        "text": "亏损企业 PE 可能没有意义；周期行业单年利润可能处于景气高点；高 ROE 也可能来自高杠杆。基本面因子应结合行业特征、历史区间和其他指标解释。"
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
                        "text": "ROE=\\frac{NetProfit}{AverageEquity},\\quad CashQuality=\\frac{OperatingCashFlow}{NetProfit}"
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
                        "title": "average_equity = (equity.shift(1) + equity) / 2\\nroe = net_profit / average_equity\\ncash_quality = operating_cash_flow / net_profit",
                        "language": "python",
                        "runnable": false,
                        "content": "设计一个由 ROE、经营现金流/净利润和资产负债率组成的质量因子，说明负净利润如何处理。"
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
            }
        ]
    },
    {
        "id": "chapter-05",
        "number": "05",
        "title": "因子检验与量化选股",
        "englishTitle": "Factor Testing and Stock Selection",
        "description": "通过分组、IC 和多因子方法检验因子，再将研究结果转化为选股规则。",
        "objectives": [
            "理解因子检验与量化选股的核心概念",
            "能够解释本章主要研究方法和数据边界",
            "能够完成至少一个可复核的量化研究练习"
        ],
        "sections": [
            {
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
            },
            {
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
            },
            {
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
            }
        ]
    },
    {
        "id": "chapter-06",
        "number": "06",
        "title": "策略信号与组合管理",
        "englishTitle": "Signals and Portfolio Construction",
        "description": "把因子研究转化为交易规则，并通过组合约束控制风险。",
        "objectives": [
            "理解策略信号与组合管理的核心概念",
            "能够解释本章主要研究方法和数据边界",
            "能够完成至少一个可复核的量化研究练习"
        ],
        "sections": [
            {
                "id": "sq-6-1",
                "title": "策略信号如何生成？",
                "description": "理解选股条件、调仓规则、退出规则和信号到订单的边界。",
                "objectives": [
                    "拆解策略核心组成",
                    "区分信号生成日和执行日",
                    "设计可审计的买入与退出规则"
                ],
                "outcomes": [
                    "能够围绕“策略信号如何生成？”写出清晰的研究定义，并设计可复核的验证步骤。"
                ],
                "content": [
                    {
                        "type": "paragraph",
                        "text": "策略把研究结论转化为可执行规则。完整策略不仅需要买入条件，还需要卖出条件、调仓频率、股票池、资金分配、风险限制和异常处理。"
                    },
                    {
                        "type": "heading",
                        "text": "核心概念与研究逻辑"
                    },
                    {
                        "type": "paragraph",
                        "text": "信号表示策略在某个时点对资产的判断；订单表示希望向市场提交的交易请求。信号可能因为停牌、涨跌停、资金不足或风控规则而无法转化为成交。"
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
                        "text": "SignalTime < ExecutionTime,\\quad Signal\\neq Order\\neq Fill"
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
                        "title": "signal = (ma_20 > ma_60) & (ma_20.shift(1) <= ma_60.shift(1))\\n# 信号在收盘后确认，执行应安排在后续可交易时点",
                        "language": "python",
                        "runnable": false,
                        "content": "写出均线趋势策略完整规则，包含信号计算、下一交易日执行、退出条件和不可成交处理。"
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
            },
            {
                "id": "sq-6-2",
                "title": "组合构建方法",
                "description": "比较等权、市值加权和因子权重，理解权重约束。",
                "objectives": [
                    "计算等权组合权重",
                    "理解权重归一化与再平衡",
                    "比较不同组合构建方法的风险暴露"
                ],
                "outcomes": [
                    "能够围绕“组合构建方法”写出清晰的研究定义，并设计可复核的验证步骤。"
                ],
                "content": [
                    {
                        "type": "paragraph",
                        "text": "选出股票只是组合管理的开始。组合权重决定每只股票对整体收益和风险的贡献。等权简单透明，但可能偏向小市值；市值加权更贴近市场结构；因子加权则需要额外验证权重模型。"
                    },
                    {
                        "type": "heading",
                        "text": "核心概念与研究逻辑"
                    },
                    {
                        "type": "paragraph",
                        "text": "权重需要满足总和约束，并结合单股上限、行业上限、流动性、最小交易单位和现金比例。调仓时还要考虑已有持仓，避免把目标权重误当成全部买入数量。"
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
                        "text": "w_i=\\frac{1}{N},\\quad \\sum_iw_i=1"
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
                        "title": "selected = scores.nlargest(10).index\\ntarget_weights = pd.Series(1 / len(selected), index=selected)\\n# 再应用单股、行业与流动性约束",
                        "language": "python",
                        "runnable": false,
                        "content": "组合选择 10 只股票，单股上限 15%、行业上限 30%，设计从得分到最终目标权重的流程。"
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
            },
            {
                "id": "sq-6-3",
                "title": "仓位管理与风险约束",
                "description": "从单股、行业、组合回撤和流动性角度设计风险控制。",
                "objectives": [
                    "设置单股和行业暴露上限",
                    "理解仓位与波动率的关系",
                    "设计事前和事后风险监控"
                ],
                "outcomes": [
                    "能够围绕“仓位管理与风险约束”写出清晰的研究定义，并设计可复核的验证步骤。"
                ],
                "content": [
                    {
                        "type": "paragraph",
                        "text": "风险管理应当在建立仓位之前就参与决策。单股集中、行业集中、流动性不足和组合回撤是不同层面的风险，需要分别设置监控指标。"
                    },
                    {
                        "type": "heading",
                        "text": "核心概念与研究逻辑"
                    },
                    {
                        "type": "paragraph",
                        "text": "仓位可以按固定权重、波动率目标或风险预算分配。波动率较高的股票若配置同样资金，通常对组合风险贡献更大。风控规则应明确触发动作并记录原因。"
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
                        "text": "w_i\\leq w_{max},\\quad W_{industry}\\leq W_{max}"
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
                        "title": "weights = weights.clip(upper=0.10)\\nweights = weights / weights.sum()\\nassert weights.max() <= 0.10 + 1e-9",
                        "language": "python",
                        "runnable": false,
                        "content": "为 100 万元模拟组合设计单股上限、行业上限、现金比例和流动性限制。"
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
            }
        ]
    },
    {
        "id": "chapter-07",
        "number": "07",
        "title": "回测系统与绩效评估",
        "englishTitle": "Backtesting and Performance",
        "description": "建立可信的历史模拟，正确计算收益、风险、成本和执行约束。",
        "objectives": [
            "理解回测系统与绩效评估的核心概念",
            "能够解释本章主要研究方法和数据边界",
            "能够完成至少一个可复核的量化研究练习"
        ],
        "sections": [
            {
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
            },
            {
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
            },
            {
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
            }
        ]
    },
    {
        "id": "chapter-08",
        "number": "08",
        "title": "稳健性验证与实盘工程",
        "englishTitle": "Robustness and Production Systems",
        "description": "识别回测偏差，完成样本外验证，并理解模拟盘、实盘和量化工程边界。",
        "objectives": [
            "理解稳健性验证与实盘工程的核心概念",
            "能够解释本章主要研究方法和数据边界",
            "能够完成至少一个可复核的量化研究练习"
        ],
        "sections": [
            {
                "id": "sq-8-1",
                "title": "未来函数、幸存者偏差与过拟合",
                "description": "识别常见回测偏差，建立样本外和滚动验证方法。",
                "objectives": [
                    "识别未来函数与数据泄漏",
                    "解释幸存者偏差和过拟合",
                    "设计 Walk-forward 验证"
                ],
                "outcomes": [
                    "能够围绕“未来函数、幸存者偏差与过拟合”写出清晰的研究定义，并设计可复核的验证步骤。"
                ],
                "content": [
                    {
                        "type": "paragraph",
                        "text": "回测偏差会让策略看起来比实际更好。未来函数是使用当时尚不可得的信息；幸存者偏差是只保留今天仍存在的样本；过拟合则是把历史噪声当成规律。"
                    },
                    {
                        "type": "heading",
                        "text": "核心概念与研究逻辑"
                    },
                    {
                        "type": "paragraph",
                        "text": "避免偏差需要检查数据时间戳、股票池历史状态、参数选择过程和实验记录。Walk-forward 按时间滚动训练和验证，让模型在每个阶段只使用当时之前的数据。"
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
                        "text": "Train_t < Validation_t < Test_t"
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
                        "title": "train = data.loc[:'2022-12-31']\\nvalidation = data.loc['2023-01-01':'2024-12-31']\\ntest = data.loc['2025-01-01':]\\n# 最终测试集只用于最后一次独立评估",
                        "language": "python",
                        "runnable": false,
                        "content": "列出财报因子回测中可能出现的三种未来信息泄漏，并说明修复方式。"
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
            },
            {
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
            },
            {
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
            }
        ]
    }
];
export default chapters;
