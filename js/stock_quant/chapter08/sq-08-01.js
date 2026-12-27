/* STOCK QUANT · 08 · 8.1 · 技术分析的理论基础 */
export const sq_08_01 = {
    "id": "migrated-article-backtest",
    "title": "技术分析的理论基础",
    "description": "",
    "status": "published",
    "topics": [
        {
            "number": "8.1.1",
            "title": "技术分析的研究对象与基本假设"
        },
        {
            "number": "8.1.2",
            "title": "趋势、动量与均值回归的直观含义"
        },
        {
            "number": "8.1.3",
            "title": "技术分析与基本面研究的互补关系"
        },
        {
            "number": "8.1.4",
            "title": "技术信号的规则化、统计检验与局限"
        }
    ],
    "outcomes": [
        "能够准确解释技术分析的理论基础涉及的核心概念，并说明其适用边界。",
        "能够围绕技术分析的研究对象与基本假设、趋势、动量与均值回归的直观含义、技术分析与基本面研究的互补关系开展基础分析，并说明判断所依据的信息。",
        "能够将本节知识应用到股票研究或量化研究库的相关模块。"
    ],
    "sourceArticles": [
        "backtest.html"
    ],
    "objectives": [],
    "content": [
        {
            "type": "heading",
            "text": "什么是技术分析"
        },
        {
            "type": "paragraph",
            "text": "知识边界：本节只建立技术分析的研究对象、趋势/动能/量价框架和信号局限；第8.2节专门计算均线与趋势指标，第8.3节讲摆动指标，第8.4节讲波动率指标，第8.5节讲形态和信号组合。这里不重复推导各指标公式。"
        },
        {
            "type": "paragraph",
            "text": "技术分析（Technical Analysis）是一种通过研究金融资产的历史价格、 成交量以及价格变化规律，分析市场趋势和投资者行为的方法。"
        },
        {
            "type": "paragraph",
            "text": "移动平均线（Moving Average，MA）是最基础也是最重要的技术指标之一。"
        },
        {
            "type": "paragraph",
            "text": "MACD（Moving Average Convergence Divergence） 是最常用的趋势与动能指标之一。"
        },
        {
            "type": "paragraph",
            "text": "KDJ 是一种典型的摆动指标， 常用于观察价格在近期波动区间中的相对位置。"
        },
        {
            "type": "paragraph",
            "text": "RSI（Relative Strength Index，相对强弱指标） 是另一种非常常见的动量指标。"
        },
        {
            "type": "paragraph",
            "text": "如果说价格告诉我们“发生了什么”， 那么成交量可以帮助我们理解“市场参与程度如何”。"
        },
        {
            "type": "paragraph",
            "text": "布林带（Bollinger Bands）是一种同时研究趋势和波动率的指标。"
        },
        {
            "type": "paragraph",
            "text": "背离是技术分析中非常重要，但也最容易被误解的概念之一。"
        },
        {
            "type": "callout",
            "title": "核心观点",
            "content": "核心观点： 技术分析不是预测未来价格的工具，而是一种研究 价格、成交量、趋势和市场行为 的方法。 单一指标很少能够独立构成可靠的交易依据， 更合理的方法是结合趋势、量价关系、多个指标以及不同时间周期进行综合判断。"
        },
        {
            "type": "paragraph",
            "text": "技术分析（Technical Analysis）是一种通过研究金融资产的历史价格、 成交量以及价格变化规律，分析市场趋势和投资者行为的方法。"
        },
        {
            "type": "paragraph",
            "text": "对股票而言，技术分析最基本的输入数据通常包括："
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "开盘价（Open）",
                "最高价（High）",
                "最低价（Low）",
                "收盘价（Close）",
                "成交量（Volume）",
                "成交额（Amount）"
            ]
        },
        {
            "type": "paragraph",
            "text": "通过这些基础数据，可以进一步计算出均线、MACD、KDJ、RSI、 布林带等技术指标。"
        },
        {
            "type": "heading",
            "text": "技术分析研究的核心问题",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "实际进行技术分析时，并不是简单地寻找“买入信号”或“卖出信号”， 而应该回答几个更重要的问题："
        },
        {
            "type": "list",
            "ordered": true,
            "items": [
                "当前股票处于上涨、下跌还是震荡状态？",
                "当前趋势是否具有持续性？",
                "当前价格处于趋势的什么位置？",
                "成交量是否支持当前价格变化？",
                "动能是在增强还是减弱？",
                "当前上涨或下跌是否出现异常信号？"
            ]
        },
        {
            "type": "heading",
            "text": "技术分析的三个核心维度",
            "numbering": false
        },
        {
            "type": "table",
            "headers": [
                "研究维度",
                "要回答的问题",
                "常见工具",
                "后续模块"
            ],
            "rows": [
                [
                    "趋势",
                    "价格处于上升、下降还是震荡状态？",
                    "均线、趋势线、MACD",
                    "8.2"
                ],
                [
                    "动能",
                    "趋势的推进力量是否增强或减弱？",
                    "MACD、RSI、KDJ",
                    "8.2—8.3"
                ],
                [
                    "量价",
                    "价格变化是否伴随交易活动变化？",
                    "成交量、成交额、换手率",
                    "第7.3节、8.5"
                ],
                [
                    "波动",
                    "价格波动范围和不确定性如何变化？",
                    "布林带、ATR",
                    "8.4"
                ],
                [
                    "结构",
                    "价格是否形成可重复识别的形态？",
                    "支撑压力、突破、背离",
                    "8.5"
                ]
            ]
        },
        {
            "type": "paragraph",
            "text": "维度｜关注内容｜常用工具"
        },
        {
            "type": "paragraph",
            "text": "趋势｜判断上涨、下跌或震荡｜MA、趋势线"
        },
        {
            "type": "paragraph",
            "text": "动能｜判断上涨或下跌的力量｜MACD、RSI、KDJ"
        },
        {
            "type": "paragraph",
            "text": "量价｜判断价格变化是否得到成交量支持｜成交量、成交额"
        },
        {
            "type": "heading",
            "text": "K 线与价格行为"
        },
        {
            "type": "paragraph",
            "text": "K 线是技术分析最基础的数据结构。 一根 K 线通常包含一个交易周期内的开盘价、最高价、最低价和收盘价。"
        },
        {
            "type": "formula",
            "text": "Open = 开盘价 High = 最高价 Low = 最低价 Close = 收盘价"
        },
        {
            "type": "heading",
            "text": "阳线与阴线",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "当收盘价高于开盘价时，通常称为阳线； 当收盘价低于开盘价时，通常称为阴线。"
        },
        {
            "type": "paragraph",
            "text": "需要注意的是，K 线颜色本身并不是最重要的信息。 更重要的是价格所处的位置、K 线的连续结构以及成交量变化。"
        },
        {
            "type": "heading",
            "text": "K 线应该怎么看？",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "不建议孤立地研究某一根 K 线。 一根 K 线只有放到前后价格结构中才有意义。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "上涨趋势中的大阳线，通常说明买方力量较强。",
                "高位放量长上影线，可能意味着上方存在较强抛压。",
                "下跌趋势中的大阴线，通常说明卖方占据主动。",
                "低位缩量横盘，可能说明市场正在等待新的方向。"
            ]
        },
        {
            "type": "heading",
            "text": "趋势分析"
        },
        {
            "type": "paragraph",
            "text": "技术分析最重要的基础之一就是趋势。"
        },
        {
            "type": "paragraph",
            "text": "市场通常可以简单分为三种状态："
        },
        {
            "type": "paragraph",
            "text": "市场状态｜价格特征｜主要关注"
        },
        {
            "type": "paragraph",
            "text": "上升趋势｜高点不断抬高，低点不断抬高｜回调、支撑、趋势持续性"
        },
        {
            "type": "paragraph",
            "text": "下降趋势｜高点不断降低，低点不断降低｜反弹压力、趋势是否结束"
        },
        {
            "type": "paragraph",
            "text": "横盘震荡｜价格在一定区间内反复波动｜区间支撑、压力和突破"
        },
        {
            "type": "heading",
            "text": "为什么趋势如此重要？",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "因为很多技术指标在不同市场环境下会产生完全不同的效果。"
        },
        {
            "type": "paragraph",
            "text": "例如，在明显上涨趋势中，RSI 长时间处于较高位置， 并不意味着股票马上就会下跌。 相反，它可能说明市场具有较强动能。"
        },
        {
            "type": "paragraph",
            "text": "因此："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "趋势市场中，应更加重视趋势指标。 震荡市场中，可以更加关注超买超卖指标。 突破行情中，应重点观察价格与成交量是否同步。"
        },
        {
            "type": "heading",
            "text": "指标背离"
        },
        {
            "type": "paragraph",
            "text": "背离是技术分析中非常重要，但也最容易被误解的概念之一。"
        },
        {
            "type": "paragraph",
            "text": "所谓背离， 是指价格走势与某个技术指标的走势出现不一致。"
        },
        {
            "type": "heading",
            "text": "顶部背离",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "股价创出新高",
                "MACD 没有创出新高",
                "RSI 没有创出新高"
            ]
        },
        {
            "type": "paragraph",
            "text": "这可能意味着价格虽然继续上涨， 但内部动能正在减弱。"
        },
        {
            "type": "heading",
            "text": "底部背离",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "如果股价创出新低， 但 MACD 或 RSI 没有同步创新低， 则可能说明下跌动能正在减弱。"
        },
        {
            "type": "callout",
            "title": "重要：",
            "content": "重要： 背离不是反转确认。 背离出现以后，价格仍然可能继续沿原方向运行。 因此最好等待价格结构、成交量或其他指标进一步确认。"
        },
        {
            "type": "heading",
            "text": "多指标组合分析"
        },
        {
            "type": "paragraph",
            "text": "实际投资中，不建议把所有指标同时打开。 指标太多反而容易造成信息冲突。"
        },
        {
            "type": "paragraph",
            "text": "更合理的方法是： 让不同指标承担不同任务。"
        },
        {
            "type": "paragraph",
            "text": "分析问题｜推荐工具"
        },
        {
            "type": "paragraph",
            "text": "当前趋势是什么？｜MA、MACD"
        },
        {
            "type": "paragraph",
            "text": "趋势是否有动能？｜MACD、RSI"
        },
        {
            "type": "paragraph",
            "text": "短期是否过热？｜RSI、KDJ"
        },
        {
            "type": "paragraph",
            "text": "当前上涨是否有量？｜成交量"
        },
        {
            "type": "paragraph",
            "text": "当前波动率如何？｜BOLL"
        },
        {
            "type": "heading",
            "text": "一个简单的组合框架",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "01"
        },
        {
            "type": "paragraph",
            "text": "使用 MA20、MA60 等判断中短期趋势。"
        },
        {
            "type": "paragraph",
            "text": "02"
        },
        {
            "type": "paragraph",
            "text": "使用 MACD 判断趋势动能是否增强或减弱。"
        },
        {
            "type": "paragraph",
            "text": "03"
        },
        {
            "type": "paragraph",
            "text": "判断上涨或下跌是否得到成交量支持。"
        },
        {
            "type": "paragraph",
            "text": "04"
        },
        {
            "type": "paragraph",
            "text": "使用 RSI、KDJ 判断短期是否过热或超跌。"
        },
        {
            "type": "heading",
            "text": "不同时间周期分析"
        },
        {
            "type": "paragraph",
            "text": "同一只股票，在不同时间周期上的技术形态可能完全不同。"
        },
        {
            "type": "paragraph",
            "text": "因此技术分析不能脱离时间周期。"
        },
        {
            "type": "paragraph",
            "text": "周期｜适合观察｜特点"
        },
        {
            "type": "paragraph",
            "text": "1分钟 / 5分钟｜极短期价格行为｜噪声非常多"
        },
        {
            "type": "paragraph",
            "text": "15分钟 / 30分钟｜短线趋势｜适合观察日内结构"
        },
        {
            "type": "paragraph",
            "text": "60分钟｜短中期趋势｜介于日线和日内之间"
        },
        {
            "type": "paragraph",
            "text": "日线｜中短期趋势｜最常见的股票分析周期"
        },
        {
            "type": "paragraph",
            "text": "周线｜中长期趋势｜过滤大量短期噪声"
        },
        {
            "type": "paragraph",
            "text": "月线｜长期趋势｜更适合长期投资研究"
        },
        {
            "type": "heading",
            "text": "多周期分析",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "一个比较实用的方法是："
        },
        {
            "type": "callout",
            "title": "大周期决定方向，小周期寻找位置。",
            "content": "大周期决定方向，小周期寻找位置。 例如先通过周线判断长期趋势， 再通过日线判断中期趋势， 最后通过 60 分钟或更短周期观察短期价格结构。"
        },
        {
            "type": "heading",
            "text": "一个完整的技术分析流程"
        },
        {
            "type": "paragraph",
            "text": "如果面对一只股票，不知道应该从哪里开始， 可以按照下面的顺序进行分析。"
        },
        {
            "type": "paragraph",
            "text": "01"
        },
        {
            "type": "paragraph",
            "text": "先看周线和日线，判断股票处于上涨、下跌还是震荡阶段。"
        },
        {
            "type": "paragraph",
            "text": "02"
        },
        {
            "type": "paragraph",
            "text": "观察 MA20、MA60、MA120 等均线方向以及多空排列关系。"
        },
        {
            "type": "paragraph",
            "text": "03"
        },
        {
            "type": "paragraph",
            "text": "观察 DIF、DEA、零轴以及柱状图变化。"
        },
        {
            "type": "paragraph",
            "text": "04"
        },
        {
            "type": "paragraph",
            "text": "判断价格变化是否得到成交量支持。"
        },
        {
            "type": "paragraph",
            "text": "05"
        },
        {
            "type": "paragraph",
            "text": "使用 RSI、KDJ 等指标观察短期市场状态。"
        },
        {
            "type": "paragraph",
            "text": "06"
        },
        {
            "type": "paragraph",
            "text": "观察前高、前低、成交密集区、均线以及重要支撑压力位置。"
        },
        {
            "type": "paragraph",
            "text": "07"
        },
        {
            "type": "paragraph",
            "text": "明确自己的持有周期、风险承受范围以及退出条件。"
        },
        {
            "type": "heading",
            "text": "技术分析中的常见误区"
        },
        {
            "type": "heading",
            "text": "误区一：认为指标可以预测未来",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "技术指标本质上都是根据历史价格和成交量计算出来的。 它们不能直接知道未来发生什么。"
        },
        {
            "type": "paragraph",
            "text": "因此指标更适合用于："
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "描述当前市场状态",
                "识别趋势",
                "衡量动能",
                "发现异常变化"
            ]
        },
        {
            "type": "heading",
            "text": "误区二：看到金叉就买",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "金叉只是一个状态变化。 如果市场本身处于长期下跌趋势， 短周期金叉可能只是一次反弹。"
        },
        {
            "type": "heading",
            "text": "误区三：RSI 超买就卖",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "强势股票可以长时间保持高 RSI。 超买说明价格动能较强， 而不是保证价格马上下跌。"
        },
        {
            "type": "heading",
            "text": "误区四：指标越多越准确",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "MACD、KDJ、RSI 等指标虽然名称不同， 但很多指标都来自价格数据。"
        },
        {
            "type": "paragraph",
            "text": "如果同时使用十几个指标， 并不意味着拥有十几个独立的信息源。"
        },
        {
            "type": "paragraph",
            "text": "更好的方法是选择功能互补的指标。"
        },
        {
            "type": "heading",
            "text": "误区五：忽视市场环境",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "牛市、熊市、震荡市场中， 同一个指标的表现可能完全不同。"
        },
        {
            "type": "paragraph",
            "text": "因此技术指标必须放在具体市场环境中理解。"
        },
        {
            "type": "heading",
            "text": "技术分析与基本面分析"
        },
        {
            "type": "paragraph",
            "text": "技术分析和基本面分析并不是互相排斥的两套体系。"
        },
        {
            "type": "paragraph",
            "text": "它们回答的问题不同。"
        },
        {
            "type": "paragraph",
            "text": "分析方式｜核心问题｜常见数据"
        },
        {
            "type": "paragraph",
            "text": "技术分析｜市场现在怎么走？｜价格、成交量、技术指标"
        },
        {
            "type": "paragraph",
            "text": "基本面分析｜企业值多少钱？｜营收、利润、现金流、资产、估值"
        },
        {
            "type": "paragraph",
            "text": "量化分析｜历史数据中是否存在可重复的规律？｜因子、价格、财务、交易数据"
        },
        {
            "type": "paragraph",
            "text": "对长期投资者而言， 技术分析可以用于研究价格趋势和买卖时机， 基本面分析则可以用于判断企业质量和估值。"
        },
        {
            "type": "paragraph",
            "text": "一个更加完整的研究框架可以是："
        },
        {
            "type": "callout",
            "title": "基本面决定“研究什么”， 估值决定“价格是否合理”， 技术分析帮助理解“市场正在怎么交易”。",
            "content": "基本面决定“研究什么”， 估值决定“价格是否合理”， 技术分析帮助理解“市场正在怎么交易”。"
        },
        {
            "type": "heading",
            "text": "进一步学习：量化技术分析"
        },
        {
            "type": "paragraph",
            "text": "当掌握基本技术指标以后， 可以进一步进入量化分析阶段。"
        },
        {
            "type": "paragraph",
            "text": "与人工观察不同， 量化分析会将技术指标转换成可以计算和回测的规则。"
        },
        {
            "type": "heading",
            "text": "例如均线策略",
            "numbering": false
        },
        {
            "type": "formula",
            "text": "IF MA20 > MA60 → 趋势状态 = Bullish; IF MA20 < MA60 → 趋势状态 = Bearish"
        },
        {
            "type": "paragraph",
            "text": "再例如 MACD："
        },
        {
            "type": "formula",
            "text": "IF DIF > DEA AND DIF > 0 → 动能状态 = Strong"
        },
        {
            "type": "paragraph",
            "text": "然后可以进一步将这些条件组合起来， 构建因子、选股策略和回测模型。"
        },
        {
            "type": "heading",
            "text": "从技术指标走向量化策略",
            "numbering": false
        },
        {
            "type": "list",
            "ordered": true,
            "items": [
                "获取历史行情数据",
                "计算技术指标",
                "定义交易规则",
                "进行历史回测",
                "计算收益率和风险指标",
                "分析最大回撤",
                "检查策略是否具有稳定性",
                "使用样本外数据验证"
            ]
        },
        {
            "type": "callout",
            "title": "MA：",
            "content": "MA： 主要用于判断趋势和价格的平均成本变化。 MACD： 主要用于研究趋势和动能变化。 KDJ： 主要用于观察短期价格位置和超买超卖状态。 RSI： 主要用于衡量价格动量和相对强弱。 成交量： 用于观察市场参与程度以及量价关系。 BOLL： 用于观察价格波动率和价格相对位置。 背离： 用于观察价格与动能之间的不一致。"
        },
        {
            "type": "paragraph",
            "text": "真正的技术分析并不是寻找一个“神奇指标”， 而是建立一套结构化的观察方法。"
        },
        {
            "type": "paragraph",
            "text": "一个比较完整的分析逻辑可以概括为："
        },
        {
            "type": "formula",
            "text": "趋势 → 价格结构 → 均线 → 动能 → 成交量 → 支撑与压力 → 多周期确认 → 风险管理"
        },
        {
            "type": "paragraph",
            "text": "当这些信息相互验证时， 技术分析的参考价值通常会高于单独依赖某一个指标。"
        },
        {
            "type": "practice",
            "title": "本节实践：建立技术分析观察框架",
            "content": "选取一只股票，分别从趋势、动能、量价、波动和价格结构五个维度记录观察指标。说明每个指标回答什么问题、有哪些局限，以及为什么不能把单一金叉、超买或放量直接当作买卖指令。"
        }
    ]
};
export default sq_08_01;
