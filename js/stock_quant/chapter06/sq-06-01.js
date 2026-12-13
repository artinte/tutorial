/* STOCK QUANT · 06 · 6.1 · 股票代码与证券标识 */
export const sq_06_01 = {
    "id": "migrated-article-stock_quote",
    "title": "股票代码与证券标识",
    "description": "",
    "status": "published",
    "topics": [
        {
            "number": "6.1.1",
            "title": "证券代码、交易所与市场后缀"
        },
        {
            "number": "6.1.2",
            "title": "股票、ETF、可转债与其他证券标识"
        },
        {
            "number": "6.1.3",
            "title": "证券简称、上市日期与证券生命周期状态"
        },
        {
            "number": "6.1.4",
            "title": "统一证券标识、历史代码与跨数据源映射"
        }
    ],
    "outcomes": [
        "能够准确解释股票代码与证券标识涉及的核心概念，并说明其适用边界。",
        "能够围绕证券代码、交易所与市场后缀、股票、ETF、可转债与其他证券标识、证券简称、上市日期与证券生命周期状态开展基础分析，并说明判断所依据的信息。",
        "能够将本节知识应用到股票研究或量化研究库的相关模块。"
    ],
    "sourceArticles": [
        "stock_quote.html"
    ],
    "objectives": [],
    "content": [
        {
            "type": "heading",
            "text": "一、股票代码是什么？"
        },
        {
            "type": "paragraph",
            "text": "打开一个股票行情页面， 你会看到大量数字和指标。 本篇从股票代码开始， 逐一理解最新价、涨跌幅、成交量、 成交额、市值、换手率等常见行情字段， 学会真正读懂一张股票行情页面。"
        },
        {
            "type": "paragraph",
            "text": "每一家上市公司通常都有一个用于识别股票的代码。"
        },
        {
            "type": "paragraph",
            "text": "股票代码可以理解成股票在证券市场中的 身份编号。"
        },
        {
            "type": "paragraph",
            "text": "例如我们经常看到："
        },
        {
            "type": "callout",
            "title": "600519",
            "content": "贵州茅台： 600519 工商银行： 601398 宁德时代： 300750"
        },
        {
            "type": "paragraph",
            "text": "在不同数据平台中， 股票代码还可能带有交易所后缀。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "600519.SH 601398.SH 300750.SZ"
        },
        {
            "type": "paragraph",
            "text": "这里的 SH 通常表示上海证券交易所， SZ 通常表示深圳证券交易所。"
        },
        {
            "type": "paragraph",
            "text": "因此，在使用股票数据接口、 数据库或者程序进行股票研究时， 经常需要同时保存："
        },
        {
            "type": "paragraph",
            "text": "这可以避免不同市场中代码格式不同， 或者不同股票代码发生混淆。"
        },
        {
            "type": "heading",
            "text": "二、股票名称和股票代码"
        },
        {
            "type": "paragraph",
            "text": "在行情页面中， 股票代码和股票名称通常会同时出现。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "600519",
            "content": "600519 贵州茅台"
        },
        {
            "type": "paragraph",
            "text": "股票名称方便人阅读， 股票代码则更适合计算机系统和交易系统识别。"
        },
        {
            "type": "paragraph",
            "text": "在股票研究系统中， 通常不会只保存股票名称。"
        },
        {
            "type": "paragraph",
            "text": "更合理的做法是把："
        },
        {
            "type": "paragraph",
            "text": "分开保存。"
        },
        {
            "type": "paragraph",
            "text": "这样在后续获取行情、 财务数据、新闻和公告时， 可以使用统一的股票标识。"
        },
        {
            "type": "heading",
            "text": "三、什么是最新价？"
        },
        {
            "type": "paragraph",
            "text": "最新价 是股票行情页面中最醒目的数字之一。"
        },
        {
            "type": "paragraph",
            "text": "它表示当前行情数据中， 股票最近一次成交所对应的价格。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "168.50 元",
            "content": "最新价： 168.50 元"
        },
        {
            "type": "paragraph",
            "text": "需要注意： 最新价并不等于你一定能够以这个价格买入或者卖出。"
        },
        {
            "type": "paragraph",
            "text": "因为股票市场中价格不断变化， 而且买卖双方存在不同的报价。"
        },
        {
            "type": "paragraph",
            "text": "当你看到一个实时行情页面时， 页面上的最新价可能在不断变化。"
        },
        {
            "type": "paragraph",
            "text": "所以："
        },
        {
            "type": "callout",
            "title": "最新价是一个动态数据。",
            "content": "它只能说明当前市场最近成交的大致价格， 不能代表公司本身的价值。"
        },
        {
            "type": "heading",
            "text": "四、什么是昨收？"
        },
        {
            "type": "paragraph",
            "text": "昨收 指前一个交易日的收盘价格。"
        },
        {
            "type": "paragraph",
            "text": "它是判断今天股价涨跌的重要基准。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "昨收： 100 元 最新价： 105 元"
        },
        {
            "type": "paragraph",
            "text": "那么股票相对于昨天收盘价上涨了："
        },
        {
            "type": "callout",
            "title": "5%",
            "content": "涨跌额 = 105 - 100 = 5 元 涨跌幅 = 5 ÷ 100 × 100% = 5%"
        },
        {
            "type": "paragraph",
            "text": "所以行情页面中常见的 涨跌额 和 涨跌幅 本质上都与昨收价格有关。"
        },
        {
            "type": "heading",
            "text": "五、什么是涨跌额和涨跌幅？"
        },
        {
            "type": "heading",
            "text": "1. 涨跌额",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "涨跌额表示当前价格相对于基准价格 上涨或者下跌了多少钱。"
        },
        {
            "type": "paragraph",
            "text": "最常见的计算方式是："
        },
        {
            "type": "callout",
            "title": "涨跌额 = 最新价 - 昨收",
            "content": "涨跌额 = 最新价 - 昨收"
        },
        {
            "type": "heading",
            "text": "2. 涨跌幅",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "涨跌幅表示股票价格相对于昨收 上涨或者下跌了多少百分比。"
        },
        {
            "type": "callout",
            "title": "涨跌幅 = （最新价 - 昨收）÷ 昨收 × 100%",
            "content": "涨跌幅 = （最新价 - 昨收）÷ 昨收 × 100%"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "昨收：50 元 最新价：52 元 涨跌额：+2 元 涨跌幅：+4%"
        },
        {
            "type": "paragraph",
            "text": "如果最新价低于昨收， 涨跌额和涨跌幅就会变成负数。"
        },
        {
            "type": "paragraph",
            "text": "对投资者来说， 涨跌幅通常比涨跌额更容易用于比较不同股票。"
        },
        {
            "type": "paragraph",
            "text": "因为 1 元的上涨， 对 10 元股票和 1000 元股票来说， 意义完全不同。"
        },
        {
            "type": "heading",
            "text": "六、开盘价、最高价和最低价"
        },
        {
            "type": "heading",
            "text": "1. 开盘价",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "开盘价 是股票当天交易开始后形成的开盘价格。"
        },
        {
            "type": "heading",
            "text": "2. 最高价",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "最高价 是当前交易时段内出现过的最高成交价格。"
        },
        {
            "type": "heading",
            "text": "3. 最低价",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "最低价 是当前交易时段内出现过的最低成交价格。"
        },
        {
            "type": "paragraph",
            "text": "如果一天的行情是："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "开盘：100 元 最高：108 元 最低：98 元 收盘：105 元"
        },
        {
            "type": "paragraph",
            "text": "那么我们可以快速知道： 这一天股票最低曾经跌到 98 元， 最高曾经上涨到 108 元。"
        },
        {
            "type": "paragraph",
            "text": "这四个价格也是 K 线图最基础的数据。"
        },
        {
            "type": "callout",
            "title": "K 线的四个核心价格：",
            "content": "开盘价 + 最高价 + 最低价 + 收盘价"
        },
        {
            "type": "heading",
            "text": "七、什么是成交量？"
        },
        {
            "type": "paragraph",
            "text": "成交量 是股票行情中非常重要的指标。"
        },
        {
            "type": "paragraph",
            "text": "它表示在一定时间内， 股票成交了多少数量。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "500 万股",
            "content": "今日成交量： 500 万股"
        },
        {
            "type": "paragraph",
            "text": "可以简单理解为： 今天市场中有这么多股票完成了买卖成交。"
        },
        {
            "type": "paragraph",
            "text": "成交量能够帮助我们观察市场交易活跃程度。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "成交量较大 通常说明市场参与度较高， 交易比较活跃。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "成交量较小 通常说明当前交易相对清淡。"
                }
            ]
        },
        {
            "type": "paragraph",
            "text": "但是成交量大本身并不代表一定上涨。"
        },
        {
            "type": "paragraph",
            "text": "上涨过程中可以放量， 下跌过程中也可以放量。"
        },
        {
            "type": "paragraph",
            "text": "所以真正有意义的是： 结合价格变化观察成交量。"
        },
        {
            "type": "heading",
            "text": "八、什么是成交额？"
        },
        {
            "type": "paragraph",
            "text": "成交额 指一定时间内股票交易产生的金额。"
        },
        {
            "type": "paragraph",
            "text": "它与成交量不同。"
        },
        {
            "type": "callout",
            "title": "成交量",
            "content": "成交量 → 成交了多少股 成交额 → 这些成交对应多少钱"
        },
        {
            "type": "paragraph",
            "text": "例如： 某股票成交量为 100 万股， 平均成交价格为 20 元， 那么对应的成交金额大约为："
        },
        {
            "type": "callout",
            "title": "2000 万元",
            "content": "100 万股 × 20 元 = 2000 万元"
        },
        {
            "type": "paragraph",
            "text": "成交额在比较不同股票的交易活跃程度时非常有用。"
        },
        {
            "type": "paragraph",
            "text": "一只股价很高的股票， 即使成交股数不多， 也可能产生很大的成交额。"
        },
        {
            "type": "paragraph",
            "text": "所以在实际研究中， 成交量和成交额最好结合起来看。"
        },
        {
            "type": "heading",
            "text": "九、什么是换手率？"
        },
        {
            "type": "paragraph",
            "text": "换手率 用来描述一定时间内股票交易活跃程度。"
        },
        {
            "type": "paragraph",
            "text": "一个常见的理解方式是： 今天成交的股票数量， 占可交易股票数量的比例。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "换手率 ≈ 成交股数 ÷ 流通股数量 × 100%"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "流通股： 1 亿股 当日成交： 1000 万股 换手率： 10%"
        },
        {
            "type": "paragraph",
            "text": "这意味着从成交数量的角度看， 当天相当于有较大比例的流通股份发生了交易。"
        },
        {
            "type": "paragraph",
            "text": "换手率通常可以帮助我们判断： 一只股票当前到底活不活跃。"
        },
        {
            "type": "paragraph",
            "text": "但换手率高也不代表股票一定上涨。"
        },
        {
            "type": "paragraph",
            "text": "它只是说明交易比较充分， 至于上涨还是下跌， 仍然需要结合价格变化和市场环境判断。"
        },
        {
            "type": "heading",
            "text": "十、什么是总市值？"
        },
        {
            "type": "paragraph",
            "text": "市值 是股票研究中非常重要的概念。"
        },
        {
            "type": "paragraph",
            "text": "最简单的理解方式是："
        },
        {
            "type": "callout",
            "title": "总市值 = 股票价格 × 总股本",
            "content": "总市值 = 股票价格 × 总股本"
        },
        {
            "type": "paragraph",
            "text": "例如： 一家公司总共有 10 亿股， 当前股票价格为 20 元。"
        },
        {
            "type": "callout",
            "title": "200 亿元",
            "content": "总市值 = 10 亿股 × 20 元 = 200 亿元"
        },
        {
            "type": "paragraph",
            "text": "市值反映的是市场按照当前股价 对整家公司股权价值的定价。"
        },
        {
            "type": "paragraph",
            "text": "这也是为什么我们会把公司大致分为： 大盘股、中盘股和小盘股。"
        },
        {
            "type": "callout",
            "title": "注意：",
            "content": "市值不是公司的会计账面价值， 也不是公司如果被出售时一定能够获得的价格。 它本质上是市场价格与股本数量共同形成的结果。"
        },
        {
            "type": "heading",
            "text": "十一、什么是流通市值？"
        },
        {
            "type": "paragraph",
            "text": "除了总市值之外， 行情页面还经常出现 流通市值。"
        },
        {
            "type": "paragraph",
            "text": "流通市值可以简单理解为： 当前可以在市场中流通交易的股票对应的市场价值。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "流通市值 ≈ 股票价格 × 流通股数量"
        },
        {
            "type": "paragraph",
            "text": "因此："
        },
        {
            "type": "paragraph",
            "text": "两者在很多公司中比较接近， 但并不一定完全相同。"
        },
        {
            "type": "paragraph",
            "text": "对研究市场交易活跃度来说， 流通市值尤其重要， 因为市场中真正能够自由交易的股票数量 才与实际交易情况更加直接相关。"
        },
        {
            "type": "heading",
            "text": "十二、什么是振幅？"
        },
        {
            "type": "paragraph",
            "text": "振幅 用来描述股票当天价格波动的幅度。"
        },
        {
            "type": "paragraph",
            "text": "一个常见的计算方式是："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "振幅 = （最高价 - 最低价） ÷ 昨收价 × 100%"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "10%",
            "content": "昨收：100 元 最高：108 元 最低：98 元 振幅 = （108 - 98）÷ 100 = 10%"
        },
        {
            "type": "paragraph",
            "text": "注意： 振幅和涨跌幅不是一回事。"
        },
        {
            "type": "paragraph",
            "text": "一只股票可能最终只上涨 1%， 但盘中先涨 6% 再跌下来， 那么它的振幅仍然可能很大。"
        },
        {
            "type": "paragraph",
            "text": "因此："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "涨跌幅： 关注最终价格相对于昨收的变化。 振幅： 关注当天价格上下波动有多大。"
        },
        {
            "type": "heading",
            "text": "十三、什么是 52 周高点和低点？"
        },
        {
            "type": "paragraph",
            "text": "很多行情页面还会显示： 52 周高 和 52 周低。"
        },
        {
            "type": "paragraph",
            "text": "52 周大约相当于一年。"
        },
        {
            "type": "paragraph",
            "text": "因此："
        },
        {
            "type": "paragraph",
            "text": "这个指标可以帮助投资者快速判断： 当前价格大致处于过去一年价格区间的什么位置。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "52 周高：100 元 52 周低：50 元 当前价格：90 元"
        },
        {
            "type": "paragraph",
            "text": "可以直观看出： 当前价格已经比较接近过去一年的高位。"
        },
        {
            "type": "paragraph",
            "text": "但这并不意味着股票一定会下跌。"
        },
        {
            "type": "paragraph",
            "text": "同样，接近 52 周低点也不意味着股票一定便宜。"
        },
        {
            "type": "callout",
            "title": "价格位置 ≠ 股票价值",
            "content": "一只股票创历史新高， 并不意味着它一定高估； 一只股票创历史新低， 也不意味着它一定低估。"
        },
        {
            "type": "heading",
            "text": "十四、什么是涨停和跌停？"
        },
        {
            "type": "paragraph",
            "text": "在部分股票市场和特定交易制度下， 股票单日价格变化存在一定限制。"
        },
        {
            "type": "paragraph",
            "text": "当股票价格达到当天允许的上涨幅度上限时， 通常称为涨停。"
        },
        {
            "type": "paragraph",
            "text": "当股票价格达到当天允许的下跌幅度下限时， 通常称为跌停。"
        },
        {
            "type": "paragraph",
            "text": "需要注意： 不同市场、不同板块、不同股票类型， 具体交易规则可能存在差异。"
        },
        {
            "type": "paragraph",
            "text": "因此不能简单认为： “所有股票每天都是固定上涨 10% 或下跌 10%。”"
        },
        {
            "type": "callout",
            "title": "学习行情时：",
            "content": "先理解“涨跌幅限制”这个概念， 再进一步学习不同市场和板块的具体交易规则。"
        },
        {
            "type": "heading",
            "text": "十五、什么是均价？"
        },
        {
            "type": "paragraph",
            "text": "一些行情页面还会显示 均价。"
        },
        {
            "type": "paragraph",
            "text": "均价通常用于描述当天已经发生的成交 所对应的平均价格水平。"
        },
        {
            "type": "paragraph",
            "text": "它可以帮助我们观察： 当前最新价格相对于当天平均成交价格处于什么位置。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "当日均价：100 元 最新价：105 元"
        },
        {
            "type": "paragraph",
            "text": "可以说明当前价格高于当天平均成交价格。"
        },
        {
            "type": "paragraph",
            "text": "但均价本身也不是估值指标。"
        },
        {
            "type": "paragraph",
            "text": "它只能告诉我们交易价格的位置， 不能直接判断股票贵还是便宜。"
        },
        {
            "type": "heading",
            "text": "十六、什么是量比？"
        },
        {
            "type": "paragraph",
            "text": "量比 主要用于观察当前成交量相对于过去一段时间 平均成交水平的变化。"
        },
        {
            "type": "paragraph",
            "text": "简单来说， 它是在回答："
        },
        {
            "type": "callout",
            "title": "“今天现在的交易量， 相比平时是不是更加活跃？”",
            "content": "“今天现在的交易量， 相比平时是不是更加活跃？”"
        },
        {
            "type": "paragraph",
            "text": "如果量比明显增加， 通常说明当前成交比过去平均水平更加活跃。"
        },
        {
            "type": "paragraph",
            "text": "如果量比较低， 则说明当前成交可能相对清淡。"
        },
        {
            "type": "paragraph",
            "text": "但是和成交量一样， 量比只能说明交易活跃程度， 不能直接判断股价方向。"
        },
        {
            "type": "heading",
            "text": "十七、如何完整阅读一张股票行情页面？"
        },
        {
            "type": "paragraph",
            "text": "当你打开一个股票行情页面时， 不需要一开始就试图理解所有指标。"
        },
        {
            "type": "paragraph",
            "text": "可以按照下面的顺序快速阅读。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "第一步：确认股票 看股票名称、代码和交易市场， 确认自己看的到底是哪家公司。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "第二步：看价格 看最新价、昨收、涨跌额和涨跌幅。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "第三步：看当天波动 看开盘、最高、最低和振幅。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "第四步：看交易 看成交量、成交额、换手率和量比。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "第五步：看规模 看总市值和流通市值。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "第六步：看价格位置 看 52 周高点和低点， 判断当前价格的大致位置。"
                }
            ]
        },
        {
            "type": "heading",
            "text": "十八、用一组数据读懂股票行情"
        },
        {
            "type": "paragraph",
            "text": "假设某股票当前行情如下："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "股票代码：600000 股票名称：某某银行 最新价：10.50 元 昨收：10.00 元 开盘：10.10 元 最高：10.80 元 最低：10.00 元 成交量：5000 万股 成交额：5.2 亿元 换手率：1.5% 总市值：1050 亿元 流通市值：1000 亿元 52 周高：12.00 元 52 周低：8.50 元"
        },
        {
            "type": "paragraph",
            "text": "第一眼，我们可以知道： 当前价格是 10.50 元， 相比昨收 10 元上涨了 0.50 元。"
        },
        {
            "type": "paragraph",
            "text": "涨跌幅为："
        },
        {
            "type": "callout",
            "title": "5%",
            "content": "0.50 ÷ 10.00 × 100% = 5%"
        },
        {
            "type": "paragraph",
            "text": "再看当天价格区间： 最低 10 元， 最高 10.80 元。"
        },
        {
            "type": "paragraph",
            "text": "说明当天盘中存在一定幅度的价格波动。"
        },
        {
            "type": "paragraph",
            "text": "再看成交数据： 成交量 5000 万股， 成交额 5.2 亿元， 换手率 1.5%。"
        },
        {
            "type": "paragraph",
            "text": "这些数据可以帮助我们判断： 当天市场对这只股票的交易参与程度如何。"
        },
        {
            "type": "paragraph",
            "text": "最后看市值： 总市值 1050 亿元， 说明这是一家规模比较大的上市公司。"
        },
        {
            "type": "paragraph",
            "text": "但到这里，我们仍然不能得出： “这只股票值得买。”"
        },
        {
            "type": "callout",
            "title": "为什么？",
            "content": "因为行情数据主要告诉我们： 市场现在给出了什么价格，以及今天发生了什么交易。 它还没有告诉我们： 公司赚多少钱、 资产负债情况如何、 未来能不能增长、 股票到底贵不贵。"
        },
        {
            "type": "heading",
            "text": "十九、行情数据不等于公司价值"
        },
        {
            "type": "paragraph",
            "text": "这是初学者非常容易混淆的一件事情。"
        },
        {
            "type": "paragraph",
            "text": "股票行情页面上充满了数字， 但这些数字大部分描述的是： 市场交易状态。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "paragraph",
            "text": "但这些数据无法单独回答："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "公司有没有竞争优势？ 公司未来还能不能增长？ 公司赚钱能力怎么样？ 股票当前估值是否合理？"
        },
        {
            "type": "paragraph",
            "text": "这些问题需要进入下一层： 公司分析和财务分析。"
        },
        {
            "type": "heading",
            "text": "二十、本篇总结"
        },
        {
            "type": "paragraph",
            "text": "股票行情页面看起来复杂， 但绝大多数基础字段都可以按照几个方向理解。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "股票是谁？ 股票代码、股票名称、交易市场。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "现在多少钱？ 最新价、昨收、涨跌额、涨跌幅。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "今天怎么走？ 开盘、最高、最低、振幅。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "市场活不活跃？ 成交量、成交额、换手率、量比。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "公司有多大？ 总市值、流通市值。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "当前价格在哪里？ 52 周高点、52 周低点。"
                }
            ]
        },
        {
            "type": "paragraph",
            "text": "你需要特别记住三个区别："
        },
        {
            "type": "paragraph",
            "text": "当你能够看到一张股票行情页面， 并且知道每一个主要数字代表什么， 第一阶段“认识股票”就基本完成了。"
        },
        {
            "type": "paragraph",
            "text": "接下来，我们将从股票本身进入更大的范围： 股票市场到底是如何运行的？"
        },
        {
            "type": "callout",
            "title": "第一阶段 · 认识股票",
            "content": "到这里，你已经完成： 股票是什么 → 股票与公司 → 股票分类 → 股票行情。 下一阶段开始学习股票市场。"
        }
    ]
};
export default sq_06_01;
