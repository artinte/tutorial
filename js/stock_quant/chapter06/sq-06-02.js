/* STOCK QUANT · 06 · 6.2 · 行情数据基础 */
export const sq_06_02 = {
    "id": "merged-6-2",
    "title": "行情数据基础",
    "description": "",
    "status": "published",
    "topics": [
        {
            "number": "6.2.1",
            "title": "开盘价、最高价、最低价与收盘价"
        },
        {
            "number": "6.2.2",
            "title": "成交量、成交额与换手率"
        },
        {
            "number": "6.2.3",
            "title": "涨跌额、涨跌幅与振幅"
        },
        {
            "number": "6.2.4",
            "title": "市值、流通市值与自由流通市值"
        }
    ],
    "outcomes": [
        "能够准确解释行情数据基础涉及的核心概念，并说明其适用边界。",
        "能够围绕开盘价、最高价、最低价与收盘价、成交量、成交额与换手率、涨跌额、涨跌幅与振幅开展基础分析，并说明判断所依据的信息。",
        "能够将本节知识应用到股票研究或量化研究库的相关模块。"
    ],
    "sourceArticles": [
        "market_data_basics.html",
        "quote_fields.html",
        "price_change.html"
    ],
    "objectives": [],
    "content": [
        {
            "type": "heading",
            "text": "什么是股票行情数据？",
            "numbering": false
        },
        {
            "type": "heading",
            "text": "股票行情数据到底是什么？"
        },
        {
            "type": "paragraph",
            "text": "股票行情并不只是一个不断变化的价格数字。 从本质上说，行情数据是对证券、时间、价格、成交以及交易状态等市场信息的记录。 理解这些数据是什么，是学习实时行情、历史行情、K 线、Tick、盘口以及行情数据系统的基础。"
        },
        {
            "type": "paragraph",
            "text": "当你打开一个股票软件，看到一只股票的 最新价、涨跌幅、开盘价、最高价、最低价、成交量和成交额， 这些信息都属于我们通常所说的股票行情数据。"
        },
        {
            "type": "paragraph",
            "text": "例如，一只股票在交易过程中可能显示："
        },
        {
            "type": "callout",
            "title": "贵州茅台 · 600519.SH",
            "content": "最新价　　1,xxx.xx 元 今开　　　1,xxx.xx 元 最高　　　1,xxx.xx 元 最低　　　1,xxx.xx 元 涨跌　　　xx.xx 元 涨跌幅　　x.xx% 成交量　　xxx 万手 成交额　　xxx 亿元"
        },
        {
            "type": "paragraph",
            "text": "这些数字看起来只是股票软件中的一组字段， 但它们实际上是在描述股票市场当前或者过去发生的交易情况。"
        },
        {
            "type": "paragraph",
            "text": "因此，可以先用一个简单的方式理解： 股票行情数据，就是对股票交易过程中产生的市场信息进行记录和表达的数据。"
        },
        {
            "type": "paragraph",
            "text": "这里的“行情”并不只是价格。 它还包括成交、时间、交易状态以及与证券身份相关的各种信息。"
        },
        {
            "type": "callout",
            "title": "一个最重要的认识",
            "content": "股票行情数据不是一个单独的数字， 而是一组围绕证券交易形成的结构化市场数据。"
        },
        {
            "type": "heading",
            "text": "一只股票的行情包含什么？"
        },
        {
            "type": "paragraph",
            "text": "如果把一只股票的行情拆开来看， 你会发现股票软件中的各种数字其实可以分成不同的类别。"
        },
        {
            "type": "paragraph",
            "text": "最基础的行情数据通常可以从几个方向理解："
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "证券身份",
                    "text": "01 股票代码、股票名称、交易所、市场等信息， 用来说明这份行情数据属于哪一只证券。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "价格",
                    "text": "02 最新价、开盘价、最高价、最低价、昨收等， 用来描述股票价格的变化。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "成交",
                    "text": "03 成交量、成交额等数据， 用来描述市场中实际发生了多少交易。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "时间与状态",
                    "text": "04 行情时间、交易状态等信息， 用来说明数据是在什么时候、什么市场状态下产生的。"
                }
            ]
        },
        {
            "type": "paragraph",
            "text": "在实际股票行情系统中，还会出现涨跌幅、换手率、市值、估值、 买卖盘口等更多数据。"
        },
        {
            "type": "paragraph",
            "text": "这些数据虽然最终都会出现在股票行情页面中， 但它们的来源、计算方式和含义并不完全相同。"
        },
        {
            "type": "paragraph",
            "text": "因此，学习行情数据的第一步不是记住所有字段， 而是先建立一个整体的数据分类。"
        },
        {
            "type": "heading",
            "text": "行情数据不是“一个价格”"
        },
        {
            "type": "paragraph",
            "text": "对于刚开始接触股票的人来说， 很容易把股票行情理解成： 这只股票现在多少钱。"
        },
        {
            "type": "paragraph",
            "text": "例如看到："
        },
        {
            "type": "callout",
            "title": "最新价：20.00 元",
            "content": "很容易认为： “行情就是 20 元。”"
        },
        {
            "type": "paragraph",
            "text": "但这个理解是不完整的。"
        },
        {
            "type": "paragraph",
            "text": "20 元只是某一个时间点上的价格信息。 同一时刻，我们还需要知道这是哪只股票， 这个价格是什么时候产生的， 今天开盘是多少， 最高和最低是多少， 到目前为止成交了多少， 股票当前是否处于正常交易状态。"
        },
        {
            "type": "paragraph",
            "text": "所以，如果只保存一个 20.00， 我们实际上几乎无法知道这个数字到底意味着什么。"
        },
        {
            "type": "heading",
            "text": "数据必须有上下文",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "一个价格只有放进完整的市场环境中才真正有意义。"
        },
        {
            "type": "callout",
            "title": "20.00 元",
            "content": "是哪只股票？ 什么时间？ 什么市场？ 是最新成交价，还是收盘价？ 当天成交了多少？ 当时是否处于正常交易状态？"
        },
        {
            "type": "paragraph",
            "text": "这也是行情数据与普通数字数据之间一个非常重要的区别： 行情数据必须放在证券、时间和交易环境中理解。"
        },
        {
            "type": "heading",
            "text": "行情首先要知道：这是谁的行情？"
        },
        {
            "type": "paragraph",
            "text": "在任何行情数据中，第一个问题其实不是价格是多少， 而是： 这份数据属于哪一只证券？"
        },
        {
            "type": "paragraph",
            "text": "一只股票通常至少需要一个能够识别它的代码。"
        },
        {
            "type": "callout",
            "title": "600519.SH",
            "content": "600519 是证券代码的一部分， SH 用来表示上海证券交易所。"
        },
        {
            "type": "paragraph",
            "text": "除了代码之外，系统还可能保存股票名称、交易所、市场以及其他证券基本信息。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "checklist",
            "title": "学习检查",
            "items": [
                "Symbol：证券代码或统一证券标识",
                "Name：证券名称",
                "Exchange：交易所",
                "Market：所属市场",
                "Trading Status：当前交易状态"
            ]
        },
        {
            "type": "paragraph",
            "text": "在后面的数据系统课程中， 你会进一步看到为什么统一的 Symbol 非常重要。"
        },
        {
            "type": "paragraph",
            "text": "当一个股票研究系统同时接入多个数据源时， 不同数据源可能对同一只股票使用不同的代码格式。 因此，证券身份是建立统一行情数据模型的基础。"
        },
        {
            "type": "heading",
            "text": "行情数据还有一个核心维度：时间"
        },
        {
            "type": "paragraph",
            "text": "股票市场最重要的特点之一，就是交易会随着时间不断发生。"
        },
        {
            "type": "paragraph",
            "text": "同一只股票的价格，在 09:30、10:30、13:30 和 14:59 可能完全不同。"
        },
        {
            "type": "paragraph",
            "text": "因此，行情数据不能只记录“价格是多少”， 还必须记录： 这个价格是什么时候产生的。"
        },
        {
            "type": "heading",
            "text": "同一只股票，不同时间的数据",
            "numbering": false
        },
        {
            "type": "callout",
            "title": "600519.SH",
            "content": "09:30:05　　20.10 元 10:15:21　　20.35 元 11:20:08　　20.28 元 14:05:17　　20.52 元 14:59:56　　20.60 元"
        },
        {
            "type": "paragraph",
            "text": "这些数据都属于同一只股票， 但它们描述的是不同时间点的市场状态。"
        },
        {
            "type": "paragraph",
            "text": "一旦加入时间这个维度， 行情数据就从一个静态数字变成了一条不断变化的时间序列。"
        },
        {
            "type": "callout",
            "title": "行情数据可以理解为时间序列数据",
            "content": "同一证券在不同时间不断产生新的市场数据， 这些数据按照时间排列，就形成了行情时间序列。"
        },
        {
            "type": "heading",
            "text": "实时行情与历史行情有什么区别？"
        },
        {
            "type": "paragraph",
            "text": "从时间角度来看，行情数据最基础的一种区分就是： 实时行情和历史行情。"
        },
        {
            "type": "heading",
            "text": "实时行情：现在发生了什么？",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "实时行情关注的是当前市场状态。"
        },
        {
            "type": "paragraph",
            "text": "例如在交易时间内，股票行情可能不断更新："
        },
        {
            "type": "callout",
            "title": "600519.SH",
            "content": "最新价：1,xxx.xx 涨跌幅：x.xx% 成交量：xxx 万手 行情时间：14:32:08"
        },
        {
            "type": "paragraph",
            "text": "随着新的交易发生，这些数据还会继续变化。"
        },
        {
            "type": "heading",
            "text": "历史行情：过去发生了什么？",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "历史行情则是把过去已经发生的市场数据保存下来。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "2026-09-17",
            "content": "开盘：1,xxx.xx 最高：1,xxx.xx 最低：1,xxx.xx 收盘：1,xxx.xx 成交量：xxx 万手 成交额：xxx 亿元"
        },
        {
            "type": "paragraph",
            "text": "历史行情让我们能够回头观察过去的市场， 也是 K 线图、技术分析、回测以及大量股票研究工作的基础。"
        },
        {
            "type": "callout",
            "title": "一个简单的区分",
            "content": "实时行情： 现在发生了什么？ 历史行情： 过去发生了什么？"
        },
        {
            "type": "heading",
            "text": "行情数据最核心的两类信息：价格与成交"
        },
        {
            "type": "paragraph",
            "text": "如果进一步抽象， 股票行情中最核心的两类信息可以理解为： 价格和成交。"
        },
        {
            "type": "heading",
            "text": "价格回答：市场价格发生了什么？",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "常见的价格数据包括："
        },
        {
            "type": "checklist",
            "title": "学习检查",
            "items": [
                "最新价：当前或者最近一次成交对应的价格",
                "开盘价：交易时段开始后形成的开盘价格",
                "最高价：某个统计区间内达到的最高价格",
                "最低价：某个统计区间内达到的最低价格",
                "收盘价：某个交易时段结束时对应的收盘价格"
            ]
        },
        {
            "type": "heading",
            "text": "成交回答：市场交易了多少？",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "只有价格还不够。 我们还需要知道市场中到底发生了多少交易。"
        },
        {
            "type": "paragraph",
            "text": "因此行情数据通常还会记录："
        },
        {
            "type": "checklist",
            "title": "学习检查",
            "items": [
                "成交量：一定时间内成交的证券数量",
                "成交额：一定时间内成交对应的资金金额",
                "换手率：股票成交活跃程度的一种常见衡量方式"
            ]
        },
        {
            "type": "paragraph",
            "text": "价格和成交结合起来， 才能更加完整地描述一个交易时段发生了什么。"
        },
        {
            "type": "paragraph",
            "text": "后面的课程会分别深入学习价格变化、成交量、成交额以及换手率。"
        },
        {
            "type": "heading",
            "text": "为什么同一只股票会有很多种行情数据？"
        },
        {
            "type": "paragraph",
            "text": "现在可以进一步提出一个问题： 为什么同一只股票既有实时行情，又有日 K 线、分钟线、Tick 和盘口？"
        },
        {
            "type": "paragraph",
            "text": "因为不同的数据实际上是在用不同的时间粒度和观察方式描述同一个市场。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "实时行情",
                    "text": "01 用于观察当前市场状态， 例如最新价格、涨跌和实时成交。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "K 线",
                    "text": "02 把一个时间区间内的价格变化进行汇总， 形成分钟、日、周、月等不同周期的数据。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "Tick / 逐笔成交",
                    "text": "03 从更加细粒度的角度记录市场交易事件， 用于观察更细致的价格与成交变化。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "盘口",
                    "text": "04 观察买卖双方当前挂单和市场深度等信息。"
                }
            ]
        },
        {
            "type": "paragraph",
            "text": "这些数据并不是互相独立的。 它们都来自市场交易，只是对市场进行记录和表达的方式不同。"
        },
        {
            "type": "paragraph",
            "text": "后面的课程会分别介绍历史行情、K 线、K 线周期、Tick、逐笔成交和盘口。"
        },
        {
            "type": "callout",
            "title": "一个重要的理解",
            "content": "不同行情数据， 本质上是在用不同的时间粒度和观察视角描述同一个市场。"
        },
        {
            "type": "heading",
            "text": "行情数据在股票研究系统中有什么作用？"
        },
        {
            "type": "paragraph",
            "text": "行情数据并不是股票研究系统中的一个孤立模块。 它实际上是很多研究功能的基础。"
        },
        {
            "type": "paragraph",
            "text": "一个股票研究系统可能需要："
        },
        {
            "type": "checklist",
            "title": "学习检查",
            "items": [
                "展示股票当前价格和涨跌幅",
                "绘制股票历史 K 线",
                "计算移动平均线等技术指标",
                "分析成交量和成交额变化",
                "比较不同股票的历史表现",
                "为量化策略提供历史行情数据",
                "为 AI 股票研究提供结构化市场数据"
            ]
        },
        {
            "type": "heading",
            "text": "从原始行情到股票研究",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "可以把整个过程简单理解为："
        },
        {
            "type": "callout",
            "title": "市场",
            "content": "↓ 交易产生数据 ↓ 行情数据 ↓ 数据接口 ↓ 股票研究系统 ↓ 图表、指标、分析与 AI"
        },
        {
            "type": "paragraph",
            "text": "这也是为什么行情数据通常被称为股票研究系统的基础数据之一。"
        },
        {
            "type": "paragraph",
            "text": "如果底层行情数据存在错误， 上层的 K 线、技术指标、回测结果甚至 AI 分析都可能受到影响。"
        },
        {
            "type": "heading",
            "text": "为什么行情数据还需要统一？"
        },
        {
            "type": "paragraph",
            "text": "到这里，你可能会发现一个新的问题： 如果行情数据本身已经存在，为什么还需要数据标准化？"
        },
        {
            "type": "paragraph",
            "text": "原因很简单： 不同数据源可能使用不同的数据格式。"
        },
        {
            "type": "paragraph",
            "text": "例如，同一只股票可能被不同系统表示为："
        },
        {
            "type": "callout",
            "title": "同一只证券",
            "content": "600519 600519.SH SH.600519"
        },
        {
            "type": "paragraph",
            "text": "它们可能都在表示上海证券交易所的 600519， 但如果系统直接把这些字符串当作三个不同的证券， 就会产生数据重复甚至数据错误。"
        },
        {
            "type": "heading",
            "text": "字段名称也可能不同",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "不同数据源还可能使用不同的字段名称："
        },
        {
            "type": "callout",
            "title": "同一个概念",
            "content": "last latest_price price"
        },
        {
            "type": "paragraph",
            "text": "如果一个股票研究系统需要同时接入多个数据源， 就不能让上层业务直接依赖每一个数据源自己的格式。"
        },
        {
            "type": "paragraph",
            "text": "更合理的方式，是在系统内部建立统一的数据模型， 将不同来源的数据转换成统一的结构。"
        },
        {
            "type": "callout",
            "title": "从不同数据源 → 统一行情模型",
            "content": "数据源 A 数据源 B 数据源 C ↓ 统一 Symbol / Quote / Kline ↓ 股票研究系统"
        },
        {
            "type": "paragraph",
            "text": "这一部分在后面的 行情数据源、统一数据模型与数据质量 课程中会进一步展开。"
        },
        {
            "type": "heading",
            "text": "用四个维度理解行情数据"
        },
        {
            "type": "paragraph",
            "text": "如果把前面的内容重新整理， 可以用四个最基础的维度来理解股票行情数据："
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "证券",
                    "text": "01 数据属于哪一只股票、指数或者其他证券？"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "时间",
                    "text": "02 这些市场信息是在什么时候产生的？"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "价格",
                    "text": "03 市场价格在这个时间点或者区间发生了什么？"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "成交",
                    "text": "04 市场在这个时间点或者区间发生了多少交易？"
                }
            ]
        },
        {
            "type": "paragraph",
            "text": "在此基础上，还需要结合交易状态等其他信息， 才能更加完整地描述市场。"
        },
        {
            "type": "callout",
            "title": "行情数据",
            "content": "证券 ＋ 时间 ＋ 价格 ＋ 成交 ＋ 交易状态"
        },
        {
            "type": "paragraph",
            "text": "这个简单的抽象非常重要。 因为无论以后学习 Quote、Kline、Tick 还是盘口， 最终都可以回到“证券、时间以及市场交易信息”这个基础框架。"
        },
        {
            "type": "heading",
            "text": "本篇总结"
        },
        {
            "type": "paragraph",
            "text": "股票行情数据是学习股票市场和构建股票研究系统的基础。 它并不只是一个不断变化的股票价格， 而是一组围绕证券交易形成的结构化数据。"
        },
        {
            "type": "paragraph",
            "text": "从最基础的角度来看， 我们可以从证券、时间、价格、成交和交易状态几个维度理解行情数据。"
        },
        {
            "type": "checklist",
            "title": "学习检查",
            "items": [
                "股票行情数据是对证券交易过程中产生的市场信息进行记录和表达的数据。",
                "行情数据不只是股票价格，还包括证券身份、时间、成交和交易状态等信息。",
                "股票代码和交易市场等信息用于确定一份行情数据属于哪一只证券。",
                "时间是行情数据的重要维度，同一只股票在不同时间可能具有不同的市场状态。",
                "实时行情主要描述当前市场状态，历史行情则记录过去已经发生的市场数据。",
                "价格数据描述市场价格变化，成交数据描述市场实际发生了多少交易。",
                "实时行情、K 线、Tick、逐笔成交和盘口是观察市场的不同数据形式。",
                "行情数据是股票图表、技术指标、量化研究和 AI 分析等功能的重要基础。",
                "不同数据源可能使用不同的证券代码和字段名称，因此系统需要进行数据标准化。",
                "理解证券、时间、价格和成交四个核心维度，是进一步学习行情数据的基础。"
            ]
        },
        {
            "type": "callout",
            "title": "这一课真正要记住的一句话",
            "content": "股票行情数据不是一个价格数字。 它是围绕证券、时间和市场交易形成的一组结构化数据。"
        },
        {
            "type": "heading",
            "text": "下一篇：什么是实时行情？"
        },
        {
            "type": "paragraph",
            "text": "理解股票行情数据的整体概念以后， 下一步开始进入最常见的行情类型： 实时行情。 我们将进一步理解最新价、昨收、开盘、最高、最低以及行情数据在交易时间内如何变化。"
        },
        {
            "type": "heading",
            "text": "行情字段详解",
            "numbering": false
        },
        {
            "type": "heading",
            "text": "行情字段是什么？"
        },
        {
            "type": "paragraph",
            "text": "打开股票行情页面，你会看到大量数字： 最新价、涨跌、涨跌幅、成交量、成交额、市值、PE、PB…… 它们并不是互相独立的数字，而是在从价格、成交、流动性和估值等不同角度描述一只股票。 本篇将这些常见字段逐一拆开，建立完整的行情字段认知。"
        },
        {
            "type": "paragraph",
            "text": "在上一课中，我们知道股票行情并不是一个价格， 而是一组描述股票市场状态的数据。"
        },
        {
            "type": "paragraph",
            "text": "那么，这些数据在计算机中究竟是如何表示的？"
        },
        {
            "type": "paragraph",
            "text": "最常见的方式，就是把一条行情拆分成很多个具有明确含义的 字段（Field）。"
        },
        {
            "type": "callout",
            "title": "一条股票行情",
            "content": "symbol：600519.SH name：贵州茅台 last：最新价 open：开盘价 high：最高价 low：最低价 prev_close：昨收 change：涨跌 change_percent：涨跌幅 volume：成交量 amount：成交额"
        },
        {
            "type": "paragraph",
            "text": "这里的 last、open、high、low、volume 等，就是行情数据中的字段名称。"
        },
        {
            "type": "paragraph",
            "text": "每一个字段都负责表达一个明确的市场信息。 多个字段组合起来， 才构成一条完整的股票行情。"
        },
        {
            "type": "heading",
            "text": "为什么要拆成字段？",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "因为计算机不能像人一样直接“看懂”股票行情页面。 它需要知道每一个数字具体代表什么。"
        },
        {
            "type": "paragraph",
            "text": "比如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "100.00"
        },
        {
            "type": "paragraph",
            "text": "对人来说，这可能是股票价格。 但对于程序来说， 100.00 到底是最新价、开盘价、最高价还是其他数据？ 如果没有字段名称，程序无法准确理解。"
        },
        {
            "type": "paragraph",
            "text": "所以： 字段名称决定了一个数字的含义。"
        },
        {
            "type": "heading",
            "text": "证券基本字段"
        },
        {
            "type": "paragraph",
            "text": "在阅读价格之前， 首先应该确认这份行情数据属于哪一只证券。"
        },
        {
            "type": "paragraph",
            "text": "因此，一条完整的行情记录通常会包含一些证券身份字段。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "Symbol",
                    "text": "01 证券代码或统一证券标识， 用于确定行情属于哪一只证券。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "Name",
                    "text": "02 股票名称， 用于在人类可读的界面中识别证券。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "Exchange",
                    "text": "03 交易所，例如上海证券交易所、 深圳证券交易所等。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "Market",
                    "text": "04 所属市场， 用于进一步区分证券所在的市场体系。"
                }
            ]
        },
        {
            "type": "heading",
            "text": "为什么证券代码如此重要？",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "假设行情数据中只有："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "最新价：100.00"
        },
        {
            "type": "paragraph",
            "text": "我们根本不知道这 100 元属于哪只股票。"
        },
        {
            "type": "paragraph",
            "text": "如果增加："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "Symbol：600519.SH Name：贵州茅台 最新价：100.00"
        },
        {
            "type": "paragraph",
            "text": "数据才真正具备了明确的对象。"
        },
        {
            "type": "paragraph",
            "text": "因此在行情系统中， 证券身份是所有行情字段的基础。"
        },
        {
            "type": "heading",
            "text": "最新价、昨收与开盘价"
        },
        {
            "type": "paragraph",
            "text": "价格字段是股票行情页面中最核心的一组字段。"
        },
        {
            "type": "paragraph",
            "text": "其中最重要的三个概念是： 最新价、昨收和开盘价。"
        },
        {
            "type": "heading",
            "text": "最新价",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "最新价通常对应当前时点最近一次成交的价格。"
        },
        {
            "type": "callout",
            "title": "100.50 元",
            "content": "last："
        },
        {
            "type": "paragraph",
            "text": "在交易过程中， 随着新的成交发生， 最新价可能不断变化。"
        },
        {
            "type": "heading",
            "text": "昨收",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "昨收表示上一交易日的收盘价格。"
        },
        {
            "type": "callout",
            "title": "99.80 元",
            "content": "prev_close："
        },
        {
            "type": "paragraph",
            "text": "它通常作为计算当前涨跌和涨跌幅的重要基准。"
        },
        {
            "type": "heading",
            "text": "开盘价",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "开盘价表示当前交易日形成的开盘价格。"
        },
        {
            "type": "callout",
            "title": "100.20 元",
            "content": "open："
        },
        {
            "type": "paragraph",
            "text": "因此，一条简单的实时行情可以表示为："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "昨收：99.80 元 今开：100.20 元 最新：100.50 元"
        },
        {
            "type": "paragraph",
            "text": "通过这三个数字， 我们已经可以初步了解当前价格相对于上一交易日和今天开盘的位置。"
        },
        {
            "type": "heading",
            "text": "最高价与最低价"
        },
        {
            "type": "paragraph",
            "text": "最新价告诉我们“现在在哪里”， 而最高价和最低价告诉我们： 今天到目前为止，价格曾经走到哪里。"
        },
        {
            "type": "heading",
            "text": "最高价",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "最高价是当前统计区间内已经出现过的最高价格。"
        },
        {
            "type": "callout",
            "title": "105.80 元",
            "content": "high："
        },
        {
            "type": "heading",
            "text": "最低价",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "最低价是当前统计区间内已经出现过的最低价格。"
        },
        {
            "type": "callout",
            "title": "98.60 元",
            "content": "low："
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "今开：100.00 元 最高：105.80 元 最低：98.60 元 最新：103.50 元"
        },
        {
            "type": "paragraph",
            "text": "这组数据告诉我们， 股票今天的价格运行区间已经从 98.60 元到 105.80 元， 当前最新成交价格为 103.50 元。"
        },
        {
            "type": "callout",
            "title": "基本关系",
            "content": "最低价 ≤ 最新价 ≤ 最高价"
        },
        {
            "type": "paragraph",
            "text": "这也是行情数据中一个非常重要的基本关系。 后面进行程序化数据处理时， 这种字段之间的关系也可以帮助我们发现异常数据。"
        },
        {
            "type": "heading",
            "text": "涨跌与涨跌幅"
        },
        {
            "type": "paragraph",
            "text": "仅仅知道最新价格还不够。 股票行情页面通常还会告诉你： 当前价格相对于昨收发生了多大的变化。"
        },
        {
            "type": "paragraph",
            "text": "这就是 涨跌和 涨跌幅。"
        },
        {
            "type": "heading",
            "text": "涨跌",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "涨跌表示当前价格与上一交易日收盘价格之间的价格差。"
        },
        {
            "type": "callout",
            "title": "3.00 元",
            "content": "昨收：100.00 元 最新：103.00 元 涨跌："
        },
        {
            "type": "paragraph",
            "text": "从概念上看："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "涨跌 = 最新价 − 昨收价"
        },
        {
            "type": "heading",
            "text": "涨跌幅",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "涨跌幅则把价格变化转换成相对于昨收的比例。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "涨跌幅 = （最新价 − 昨收价） ÷ 昨收价"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "昨收：100.00 元 最新：103.00 元 涨跌：3.00 元 涨跌幅：3%"
        },
        {
            "type": "paragraph",
            "text": "因此： 涨跌告诉你变化了多少价格，涨跌幅告诉你变化了多少比例。"
        },
        {
            "type": "callout",
            "title": "注意",
            "content": "涨跌和涨跌幅虽然关系密切， 但不是同一个字段。 一个是价格差， 一个是比例。"
        },
        {
            "type": "heading",
            "text": "振幅"
        },
        {
            "type": "paragraph",
            "text": "涨跌幅描述的是当前价格相对于昨收的变化， 而振幅关注的是当天价格运行范围有多大。"
        },
        {
            "type": "paragraph",
            "text": "它会同时考虑当天的最高价和最低价。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "振幅 = （最高价 − 最低价） ÷ 昨收价"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "7.00 元",
            "content": "昨收：100.00 元 最高：105.00 元 最低：98.00 元 当天价格运行区间："
        },
        {
            "type": "paragraph",
            "text": "与涨跌幅不同， 振幅并不关心当前最新价最终停留在哪里， 而是关注价格在这个交易日中曾经走过多大的范围。"
        },
        {
            "type": "heading",
            "text": "涨跌幅和振幅有什么区别？",
            "numbering": false
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "涨跌幅",
                    "text": "01 当前最新价格相对于昨收价格变化了多少。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "振幅",
                    "text": "02 当天最高价与最低价之间的价格区间有多大。"
                }
            ]
        },
        {
            "type": "paragraph",
            "text": "一只股票即使最终涨跌幅不大， 盘中也可能经历比较大的价格波动。 振幅就是帮助我们观察这种价格运行范围的字段。"
        },
        {
            "type": "heading",
            "text": "成交量"
        },
        {
            "type": "paragraph",
            "text": "价格告诉我们股票交易到了什么位置， 但还需要知道： 到底有多少股票发生了交易？"
        },
        {
            "type": "paragraph",
            "text": "这就是成交量。"
        },
        {
            "type": "callout",
            "title": "成交量 Volume",
            "content": "表示在一定统计区间内， 市场实际成交的证券数量。"
        },
        {
            "type": "paragraph",
            "text": "在股票行情中， 成交量通常以股、手等形式展示， 具体单位取决于数据源和行情页面的定义。"
        },
        {
            "type": "heading",
            "text": "成交量反映什么？",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "成交量首先反映的是： 市场发生了多少成交。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "成交量：1,000,000 股"
        },
        {
            "type": "paragraph",
            "text": "可以理解为在对应统计区间内， 累计发生了 100 万股的成交。"
        },
        {
            "type": "paragraph",
            "text": "当我们把价格和成交量放在一起观察时， 就可以进一步研究价格变化与市场交易活跃程度之间的关系。"
        },
        {
            "type": "paragraph",
            "text": "这也是为什么成交量是技术分析和量价分析中的基础数据之一。"
        },
        {
            "type": "callout",
            "title": "注意单位",
            "content": "不同数据源对成交量的单位和统计口径可能不同。 读取数据时不能只看数字大小， 还需要确认字段单位。"
        },
        {
            "type": "heading",
            "text": "成交额"
        },
        {
            "type": "paragraph",
            "text": "成交量告诉我们交易了多少证券， 而成交额告诉我们： 这些成交对应了多少资金规模。"
        },
        {
            "type": "callout",
            "title": "成交额 Amount",
            "content": "表示一定统计区间内， 股票成交对应的资金金额。"
        },
        {
            "type": "paragraph",
            "text": "例如某只股票当天成交额为："
        },
        {
            "type": "callout",
            "title": "50 亿元",
            "content": "成交额："
        },
        {
            "type": "paragraph",
            "text": "这表示当天累计成交对应的金额规模约为 50 亿元。"
        },
        {
            "type": "heading",
            "text": "成交量和成交额有什么区别？",
            "numbering": false
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "成交量",
                    "text": "01 关注成交了多少证券， 核心单位是数量。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "成交额",
                    "text": "02 关注这些成交对应了多少资金， 核心单位是金额。"
                }
            ]
        },
        {
            "type": "paragraph",
            "text": "两者都描述成交， 但观察角度不同。"
        },
        {
            "type": "paragraph",
            "text": "对股票研究来说， 成交量和成交额结合起来使用， 可以更完整地了解市场交易规模。"
        },
        {
            "type": "heading",
            "text": "换手率"
        },
        {
            "type": "paragraph",
            "text": "成交量告诉我们交易了多少股票， 但不同股票的流通股本规模并不一样。"
        },
        {
            "type": "paragraph",
            "text": "如果一只股票流通股很多， 成交 100 万股可能并不算特别活跃； 对另一只流通股较少的股票来说， 100 万股可能已经是很大的成交规模。"
        },
        {
            "type": "paragraph",
            "text": "因此，我们还需要一个相对指标： 换手率。"
        },
        {
            "type": "callout",
            "title": "换手率",
            "content": "通常用于衡量一定时间内成交数量 相对于流通股本的比例。"
        },
        {
            "type": "paragraph",
            "text": "从概念上可以理解为："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "换手率 ≈ 一定时间内成交股数 ÷ 流通股本"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "10%",
            "content": "流通股本：1 亿股 当日成交：1,000 万股 换手率约为："
        },
        {
            "type": "paragraph",
            "text": "这意味着从统计口径上看， 当天成交数量相当于流通股本的一定比例。"
        },
        {
            "type": "callout",
            "title": "换手率的核心",
            "content": "它不是简单看“成交了多少”， 而是把成交量放到股票自身的流通股本背景下进行比较。"
        },
        {
            "type": "heading",
            "text": "市值"
        },
        {
            "type": "paragraph",
            "text": "前面的字段主要描述股票的价格和交易情况， 而市值开始进入另一个重要维度： 公司在股票市场中的规模。"
        },
        {
            "type": "paragraph",
            "text": "最常见的是 总市值和 流通市值。"
        },
        {
            "type": "heading",
            "text": "总市值",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "总市值可以简单理解为： 当前股票价格 × 公司总股本。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "总市值 ≈ 当前股价 × 总股本"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "约 1,000 亿元",
            "content": "当前股价：100 元 总股本：10 亿股 总市值："
        },
        {
            "type": "heading",
            "text": "流通市值",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "流通市值则关注当前市场中可流通股份对应的市值规模。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "流通市值 ≈ 当前股价 × 流通股本"
        },
        {
            "type": "paragraph",
            "text": "因此："
        },
        {
            "type": "callout",
            "title": "看整个公司的股本规模",
            "content": "总市值： 流通市值： 看流通股份对应的市场规模"
        },
        {
            "type": "paragraph",
            "text": "市值是股票筛选、公司规模比较以及市场分类中非常常见的数据。"
        },
        {
            "type": "heading",
            "text": "市值和股价不是一回事"
        },
        {
            "type": "paragraph",
            "text": "很多人第一次接触股票时， 容易认为股价高的公司就是“大公司”， 股价低的公司就是“小公司”。"
        },
        {
            "type": "paragraph",
            "text": "这种理解是不准确的。"
        },
        {
            "type": "paragraph",
            "text": "公司规模不能只通过股票价格判断。 更重要的是结合股本数量计算市值。"
        },
        {
            "type": "callout",
            "title": "公司 A",
            "content": "股价：100 元 总股本：1 亿股 总市值：100 亿元 公司 B 股价：10 元 总股本：20 亿股 总市值：200 亿元"
        },
        {
            "type": "paragraph",
            "text": "虽然公司 B 的股价只有公司 A 的十分之一， 但由于股本数量不同， 两家公司的总市值完全可能相反。"
        },
        {
            "type": "callout",
            "title": "所以要记住：",
            "content": "股价高低 ≠ 公司规模大小 市值才是观察公司股票市场规模的重要指标之一"
        },
        {
            "type": "heading",
            "text": "PE：市盈率"
        },
        {
            "type": "paragraph",
            "text": "当行情页面开始出现 PE、 PB、 PS 等字段时， 我们就从单纯的市场行情进入了估值数据。"
        },
        {
            "type": "paragraph",
            "text": "PE 的中文名称是 市盈率（Price to Earnings Ratio）。"
        },
        {
            "type": "paragraph",
            "text": "它核心回答的是： 当前股票价格相对于公司盈利水平处于什么关系？"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "PE ≈ 股票价格 ÷ 每股收益"
        },
        {
            "type": "paragraph",
            "text": "从市值角度，也可以理解为："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "PE ≈ 公司市值 ÷ 公司盈利"
        },
        {
            "type": "heading",
            "text": "一个简单例子",
            "numbering": false
        },
        {
            "type": "callout",
            "title": "20 倍",
            "content": "股价：100 元 每股收益：5 元 PE："
        },
        {
            "type": "paragraph",
            "text": "这里的 20 倍并不是说股票一定会在 20 年后回本， 而是一个价格与盈利之间的相对关系指标。"
        },
        {
            "type": "heading",
            "text": "为什么行情页面里的 PE 可能不同？",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "实际行情系统中， 你可能会看到："
        },
        {
            "type": "checklist",
            "title": "学习检查",
            "items": [
                "PE 静态",
                "PE 动态",
                "PE TTM"
            ]
        },
        {
            "type": "paragraph",
            "text": "它们使用的盈利数据口径不同， 因此数值可能不同。"
        },
        {
            "type": "paragraph",
            "text": "PE 的具体分类和计算口径属于估值课程的内容， 本篇先建立一个基本认识： PE 是价格与盈利之间的相对关系指标。"
        },
        {
            "type": "heading",
            "text": "PB：市净率"
        },
        {
            "type": "paragraph",
            "text": "PB 的中文名称是 市净率（Price to Book Ratio）。"
        },
        {
            "type": "paragraph",
            "text": "与 PE 关注盈利不同， PB 更关注股票价格与公司净资产之间的关系。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "PB ≈ 股票价格 ÷ 每股净资产"
        },
        {
            "type": "paragraph",
            "text": "从公司整体角度，也可以理解为："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "PB ≈ 公司市值 ÷ 公司净资产"
        },
        {
            "type": "heading",
            "text": "一个简单例子",
            "numbering": false
        },
        {
            "type": "callout",
            "title": "2 倍",
            "content": "股价：50 元 每股净资产：25 元 PB："
        },
        {
            "type": "paragraph",
            "text": "也就是说， 当前市场价格与每股净资产之间存在一定倍数关系。"
        },
        {
            "type": "paragraph",
            "text": "PE 与 PB 关注的基础不同："
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "盈利",
                    "text": "PE 关注股票价格与公司盈利能力之间的关系。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "净资产",
                    "text": "PB 关注股票价格与公司净资产之间的关系。"
                }
            ]
        },
        {
            "type": "paragraph",
            "text": "不同行业的商业模式和资产结构不同， 因此 PE、PB 等估值指标需要结合具体行业和公司情况理解。"
        },
        {
            "type": "heading",
            "text": "PS：市销率"
        },
        {
            "type": "paragraph",
            "text": "PS 的中文名称是 市销率（Price to Sales Ratio）。"
        },
        {
            "type": "paragraph",
            "text": "与 PE 使用利润不同， PS 使用公司的营业收入作为基础。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "PS ≈ 公司市值 ÷ 公司营业收入"
        },
        {
            "type": "paragraph",
            "text": "也可以从每股角度理解："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "PS ≈ 股票价格 ÷ 每股销售收入"
        },
        {
            "type": "paragraph",
            "text": "PS 在一些利润率较低、 盈利波动较大或者处于快速成长阶段的公司分析中可能具有一定参考意义。"
        },
        {
            "type": "paragraph",
            "text": "但需要注意， PS 只反映价格与收入之间的关系， 并不能直接说明公司最终能够获得多少利润。"
        },
        {
            "type": "callout",
            "title": "PE、PB、PS 的区别",
            "content": "PE → 盈利 PB → 净资产 PS → 营业收入"
        },
        {
            "type": "heading",
            "text": "量比"
        },
        {
            "type": "paragraph",
            "text": "在实时行情页面中， 你还可能看到一个叫做 量比 的字段。"
        },
        {
            "type": "paragraph",
            "text": "它主要用于比较当前成交量与过去一段时间平均成交情况之间的关系。"
        },
        {
            "type": "callout",
            "title": "量比",
            "content": "可以理解为一种 当前成交活跃程度的相对指标 。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "量比：1.50"
        },
        {
            "type": "paragraph",
            "text": "一般表示当前时段的成交活跃程度相对于相应历史基准处于较高水平。"
        },
        {
            "type": "paragraph",
            "text": "需要注意的是， 量比并不是简单的“今天成交量 ÷ 昨天成交量”。 它涉及具体的时间口径和计算方式。"
        },
        {
            "type": "paragraph",
            "text": "因此在程序化处理时， 需要确认数据源对量比字段的具体定义。"
        },
        {
            "type": "callout",
            "title": "为什么需要相对指标？",
            "content": "不同股票的成交规模差异很大。 直接比较成交量， 有时无法准确判断一只股票当前是否异常活跃。 量比提供了另一种相对比较的视角。"
        },
        {
            "type": "heading",
            "text": "行情字段之间有什么关系？"
        },
        {
            "type": "paragraph",
            "text": "到这里，我们已经认识了大量行情字段。 但真正理解行情数据， 不能只停留在“记住字段名称”。"
        },
        {
            "type": "paragraph",
            "text": "更重要的是理解： 这些字段之间是如何相互联系的。"
        },
        {
            "type": "heading",
            "text": "价格字段之间",
            "numbering": false
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "昨收 → 计算当前涨跌 最新价 → 当前市场价格 开盘 / 最高 / 最低 → 描述当日价格运行范围"
        },
        {
            "type": "heading",
            "text": "成交字段之间",
            "numbering": false
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "成交量 → 成交了多少证券 成交额 → 对应多少资金规模 换手率 → 成交量相对于流通股本的比例 量比 → 当前成交活跃程度的相对比较"
        },
        {
            "type": "heading",
            "text": "市值与估值字段之间",
            "numbering": false
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "股价 + 股本 → 市值 市值 + 盈利 → PE 市值 + 净资产 → PB 市值 + 营业收入 → PS"
        },
        {
            "type": "paragraph",
            "text": "这样来看， 行情页面中的几十个数字并不是杂乱无章的。"
        },
        {
            "type": "paragraph",
            "text": "它们实际上形成了一张相互关联的数据网络。"
        },
        {
            "type": "callout",
            "title": "价格",
            "content": "↓ 涨跌 / 涨跌幅 / 振幅 成交 ↓ 成交量 / 成交额 / 换手率 / 量比 股本 ↓ 总市值 / 流通市值 财务数据 ↓ PE / PB / PS"
        },
        {
            "type": "heading",
            "text": "如何阅读一张行情页面？"
        },
        {
            "type": "paragraph",
            "text": "当你打开一个股票行情页面时， 不需要一开始就把所有数字全部记住。"
        },
        {
            "type": "paragraph",
            "text": "可以按照一个固定的顺序阅读。"
        },
        {
            "type": "heading",
            "text": "第一步：确认股票是谁",
            "numbering": false
        },
        {
            "type": "checklist",
            "title": "学习检查",
            "items": [
                "股票代码",
                "股票名称",
                "交易所"
            ]
        },
        {
            "type": "heading",
            "text": "第二步：看现在价格在哪里",
            "numbering": false
        },
        {
            "type": "checklist",
            "title": "学习检查",
            "items": [
                "最新价",
                "昨收",
                "今开",
                "最高",
                "最低"
            ]
        },
        {
            "type": "heading",
            "text": "第三步：看价格发生了什么变化",
            "numbering": false
        },
        {
            "type": "checklist",
            "title": "学习检查",
            "items": [
                "涨跌",
                "涨跌幅",
                "振幅"
            ]
        },
        {
            "type": "heading",
            "text": "第四步：看市场交易有多活跃",
            "numbering": false
        },
        {
            "type": "checklist",
            "title": "学习检查",
            "items": [
                "成交量",
                "成交额",
                "换手率",
                "量比"
            ]
        },
        {
            "type": "heading",
            "text": "第五步：再看公司规模与估值",
            "numbering": false
        },
        {
            "type": "checklist",
            "title": "学习检查",
            "items": [
                "总市值",
                "流通市值",
                "PE",
                "PB",
                "PS"
            ]
        },
        {
            "type": "paragraph",
            "text": "这样阅读， 一张看起来非常复杂的股票行情页面， 就可以被拆成几个容易理解的数据层次。"
        },
        {
            "type": "heading",
            "text": "行情字段只是数据，不是投资结论"
        },
        {
            "type": "paragraph",
            "text": "需要特别注意的是， 行情字段本身只是对市场状态和公司相关数据的描述。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "涨幅较大 成交量较高 换手率较高 PE 较高 PB 较低"
        },
        {
            "type": "paragraph",
            "text": "这些信息本身并不能直接告诉我们股票未来一定会怎样。"
        },
        {
            "type": "paragraph",
            "text": "它们真正的作用， 是为后续的市场分析、公司研究和估值分析提供数据基础。"
        },
        {
            "type": "callout",
            "title": "数据 → 信息 → 分析",
            "content": "行情字段 ↓ 理解字段含义 ↓ 比较历史与横截面数据 ↓ 结合公司基本面、行业和市场环境 ↓ 形成研究判断"
        },
        {
            "type": "paragraph",
            "text": "所以学习行情字段的目的， 不是为了看到一个数字就立即得出结论， 而是先知道： 这个数字记录了什么，以及它与其他数据有什么关系。"
        },
        {
            "type": "heading",
            "text": "本篇总结"
        },
        {
            "type": "paragraph",
            "text": "一张股票行情页面看起来充满了数字， 但这些数字实际上可以按照不同的功能分成几个主要类别： 证券身份、价格、涨跌、成交、流动性、市值和估值。"
        },
        {
            "type": "paragraph",
            "text": "真正理解行情字段， 不是把字段名称全部背下来， 而是知道每一个数字在描述什么， 以及它和其他字段之间存在什么关系。"
        },
        {
            "type": "checklist",
            "title": "学习检查",
            "items": [
                "Symbol 和 Name 用于确认行情属于哪一只证券。",
                "最新价表示当前时点最近一次成交对应的价格。",
                "昨收是上一交易日收盘价格，是计算当前涨跌的重要基准。",
                "开盘价表示当前交易日形成的开盘价格。",
                "最高价和最低价描述当前统计区间内已经出现的价格范围。",
                "涨跌表示当前价格与昨收之间的价格变化。",
                "涨跌幅表示当前价格相对于昨收的比例变化。",
                "振幅描述统计区间内最高价和最低价之间的价格运行范围。",
                "成交量描述一定时间内成交了多少证券。",
                "成交额描述这些成交对应的资金规模。",
                "换手率将成交量放到流通股本的背景下进行衡量。",
                "量比用于观察当前成交活跃程度相对于历史基准的变化。",
                "总市值和流通市值用于描述股票对应的市场规模。",
                "PE 主要描述价格与盈利之间的关系。",
                "PB 主要描述价格与净资产之间的关系。",
                "PS 主要描述价格与营业收入之间的关系。",
                "不同行情字段并不是孤立存在的，它们共同构成一条完整的市场数据记录。"
            ]
        },
        {
            "type": "callout",
            "title": "这一课真正要记住的一句话",
            "content": "看懂股票行情， 不是记住一堆数字， 而是理解每个字段记录了什么，以及这些字段如何共同描述市场。"
        },
        {
            "type": "heading",
            "text": "下一篇：股票交易状态"
        },
        {
            "type": "paragraph",
            "text": "行情数据除了价格和成交之外， 还必须知道股票当前处于什么交易状态。 下一篇将进一步理解正常交易、停牌、开盘、收盘以及不同交易阶段， 看懂为什么同一只股票在不同时间可能具有不同的行情状态。"
        },
        {
            "type": "heading",
            "text": "股票价格、涨跌与涨跌幅",
            "numbering": false
        },
        {
            "type": "heading",
            "text": "什么是股票价格变化？"
        },
        {
            "type": "paragraph",
            "text": "理解昨收、最新价、涨跌额与涨跌幅之间的关系， 看懂股票价格是如何计算和表达变化的。"
        },
        {
            "type": "paragraph",
            "text": "股票价格并不是一个固定不变的数字。 在交易过程中， 买卖双方不断提交订单并发生交易， 最新成交价格也会随之变化。"
        },
        {
            "type": "paragraph",
            "text": "因此，当我们打开股票行情页面时， 经常会看到："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "最新价 涨跌额 涨跌幅"
        },
        {
            "type": "paragraph",
            "text": "这三个字段实际上是在从不同角度描述同一件事情： 当前价格相对于基准价格发生了多大的变化。"
        },
        {
            "type": "heading",
            "text": "什么是最新价？"
        },
        {
            "type": "paragraph",
            "text": "最新价，也叫现价或 Last Price， 通常表示当前行情中最近一笔有效成交对应的价格。"
        },
        {
            "type": "paragraph",
            "text": "例如某只股票当前显示："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "最新价：168.50"
        },
        {
            "type": "paragraph",
            "text": "这意味着当前行情系统记录到的最新成交价格为 168.50。"
        },
        {
            "type": "paragraph",
            "text": "需要注意的是， 最新价不是开盘价，也不是当天最高价或最低价。"
        },
        {
            "type": "paragraph",
            "text": "随着新的成交不断发生， 最新价也可能不断变化。"
        },
        {
            "type": "heading",
            "text": "什么是昨收？"
        },
        {
            "type": "paragraph",
            "text": "昨收，也就是 Previous Close， 通常表示前一个交易日的收盘价格。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "前一个交易日收盘价：165.00"
        },
        {
            "type": "paragraph",
            "text": "那么今天的行情页面通常会以 165.00 作为计算当日涨跌的重要参考基准。"
        },
        {
            "type": "paragraph",
            "text": "需要注意，“昨收”中的“昨”并不一定意味着自然日意义上的昨天。"
        },
        {
            "type": "paragraph",
            "text": "如果今天是星期一， 那么上一交易日可能是星期五。"
        },
        {
            "type": "paragraph",
            "text": "因此更准确的理解是： 昨收 = 上一个交易日的收盘价。"
        },
        {
            "type": "heading",
            "text": "什么是涨跌额？"
        },
        {
            "type": "paragraph",
            "text": "涨跌额表示最新价格相对于参考价格 发生了多少绝对价格变化。"
        },
        {
            "type": "paragraph",
            "text": "在常见的股票行情场景中， 当日涨跌额通常可以理解为："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "涨跌额 = 最新价 − 昨收"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "昨收 = 165.00 最新价 = 168.50 涨跌额 = 168.50 − 165.00 涨跌额 = 3.50"
        },
        {
            "type": "paragraph",
            "text": "因此，这只股票当前相对于上一交易日收盘价上涨了 3.50。"
        },
        {
            "type": "heading",
            "text": "什么是涨跌幅？"
        },
        {
            "type": "paragraph",
            "text": "涨跌额告诉我们价格变化了多少元， 而涨跌幅告诉我们： 这个变化相对于基准价格占多大比例。"
        },
        {
            "type": "paragraph",
            "text": "常见计算方式为："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "涨跌幅 = （最新价 − 昨收） ÷ 昨收 × 100%"
        },
        {
            "type": "paragraph",
            "text": "继续使用前面的例子："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "昨收 = 165.00 最新价 = 168.50 涨跌幅 = （168.50 − 165.00）÷ 165.00 × 100% ≈ 2.12%"
        },
        {
            "type": "paragraph",
            "text": "因此： 涨跌额是绝对变化，涨跌幅是相对变化。"
        },
        {
            "type": "heading",
            "text": "涨跌额和涨跌幅有什么关系？"
        },
        {
            "type": "paragraph",
            "text": "两者描述的是同一次价格变化， 只是表达方式不同。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "涨跌额",
                    "text": "¥ 表示价格实际变化了多少。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "涨跌幅",
                    "text": "% 表示价格变化相对于昨收的比例。"
                }
            ]
        },
        {
            "type": "paragraph",
            "text": "因此，两只股票即使上涨相同的金额， 涨跌幅也可能完全不同。"
        },
        {
            "type": "paragraph",
            "text": "例如一只 10 元股票上涨 1 元， 与一只 100 元股票上涨 1 元， 它们的涨跌额相同，但涨跌幅不同。"
        },
        {
            "type": "heading",
            "text": "什么是绝对价格变化和相对价格变化？"
        },
        {
            "type": "paragraph",
            "text": "涨跌额属于绝对价格变化。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "100 元 → 105 元 变化 +5 元"
        },
        {
            "type": "paragraph",
            "text": "涨跌幅属于相对价格变化："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "5 ÷ 100 × 100% = 5%"
        },
        {
            "type": "paragraph",
            "text": "两种表达方式都很重要。"
        },
        {
            "type": "paragraph",
            "text": "绝对变化适合描述实际价格差， 相对变化则更适合比较不同价格水平的股票。"
        },
        {
            "type": "heading",
            "text": "最新价和开盘价有什么区别？"
        },
        {
            "type": "paragraph",
            "text": "最新价和开盘价都属于当天行情中的价格， 但它们代表的时间位置不同。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "开盘价 ↓ 当日交易开始阶段的价格 最新价 ↓ 当前最近一笔有效成交价格"
        },
        {
            "type": "paragraph",
            "text": "因此，开盘价在一个交易日中通常确定后不会随着后续成交重新定义， 而最新价可能随着交易持续不断变化。"
        },
        {
            "type": "paragraph",
            "text": "这也是为什么行情页面通常会同时展示 开盘价和最新价。"
        },
        {
            "type": "heading",
            "text": "最高价和最低价与涨跌有什么关系？"
        },
        {
            "type": "paragraph",
            "text": "最高价和最低价描述的是当前统计区间内 价格曾经达到过的最高和最低水平。"
        },
        {
            "type": "paragraph",
            "text": "在日内行情中，可以理解为："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "最高价 = 当日截至当前时点的最高价格 最低价 = 当日截至当前时点的最低价格"
        },
        {
            "type": "paragraph",
            "text": "因此，最新价通常位于当前最高价和最低价之间："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "最低价 ≤ 最新价 ≤ 最高价"
        },
        {
            "type": "paragraph",
            "text": "但在数据异常、字段定义不同或不同统计区间混用时， 需要进一步检查数据来源和时间范围。"
        },
        {
            "type": "heading",
            "text": "上涨和下跌是如何表示的？"
        },
        {
            "type": "paragraph",
            "text": "如果最新价高于昨收， 通常表示股票相对于上一交易日收盘价上涨。"
        },
        {
            "type": "paragraph",
            "text": "如果最新价低于昨收， 则表示股票相对于上一交易日收盘价下跌。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "上涨",
                    "text": "↑ 最新价 ＞ 昨收。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "下跌",
                    "text": "↓ 最新价 ＜ 昨收。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "平盘",
                    "text": "= 最新价 = 昨收。"
                }
            ]
        },
        {
            "type": "heading",
            "text": "什么是平盘？"
        },
        {
            "type": "paragraph",
            "text": "如果最新价与昨收相同， 那么涨跌额为 0， 涨跌幅也为 0%。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "最新价 = 昨收 ↓ 涨跌额 = 0 ↓ 涨跌幅 = 0%"
        },
        {
            "type": "paragraph",
            "text": "平盘并不意味着当天完全没有发生价格波动。"
        },
        {
            "type": "paragraph",
            "text": "例如某只股票当天曾经上涨， 后来又回到昨收价格， 当前最新价仍然可能显示为平盘。"
        },
        {
            "type": "heading",
            "text": "用一个完整例子理解涨跌"
        },
        {
            "type": "paragraph",
            "text": "假设某只股票："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "昨收：100.00 开盘：101.00 最高：105.00 最低：99.50 最新：103.00"
        },
        {
            "type": "paragraph",
            "text": "那么当前涨跌额为："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "103.00 − 100.00 = +3.00"
        },
        {
            "type": "paragraph",
            "text": "涨跌幅为："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "3.00 ÷ 100.00 × 100% = +3.00%"
        },
        {
            "type": "paragraph",
            "text": "因此当前行情可以概括为："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "最新价：103.00 涨跌额：3.00 涨跌幅：3.00%"
        },
        {
            "type": "heading",
            "text": "为什么通常使用昨收计算涨跌幅？"
        },
        {
            "type": "paragraph",
            "text": "因为股票每天都会形成一个新的交易日， 需要一个统一的参考价格来描述当天相对于前一个交易日的变化。"
        },
        {
            "type": "paragraph",
            "text": "上一个交易日的收盘价具有明确的时间边界， 因此通常被用作当天涨跌的参考基准。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "上一个交易日收盘 ↓ 新交易日开始 ↓ 当前最新价 ↓ 计算涨跌和涨跌幅"
        },
        {
            "type": "paragraph",
            "text": "这样可以让不同股票、 不同交易日之间的价格变化拥有相对统一的表达方式。"
        },
        {
            "type": "heading",
            "text": "涨跌幅为什么不是用开盘价计算？"
        },
        {
            "type": "paragraph",
            "text": "因为常见的“当日涨跌幅”定义， 是比较当前价格与上一交易日收盘价格的变化。"
        },
        {
            "type": "paragraph",
            "text": "如果使用开盘价作为基准， 得到的其实是另一种指标："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "（最新价 − 开盘价）÷ 开盘价"
        },
        {
            "type": "paragraph",
            "text": "它描述的是： 从今天开盘到当前价格发生了多大变化。"
        },
        {
            "type": "paragraph",
            "text": "这和常见行情页面中的“涨跌幅” 并不是同一个概念。"
        },
        {
            "type": "heading",
            "text": "涨跌幅为什么会不断变化？"
        },
        {
            "type": "paragraph",
            "text": "因为交易时间内最新价会不断变化。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "最新价变化 ↓ 涨跌额变化 ↓ 涨跌幅变化"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "昨收 = 100 最新价 101 → 涨跌幅 1% 最新价 102 → 涨跌幅 2% 最新价 99 → 涨跌幅 -1%"
        },
        {
            "type": "paragraph",
            "text": "因此实时行情页面中的涨跌幅， 本质上也是一个随着最新价变化而实时更新的计算字段。"
        },
        {
            "type": "heading",
            "text": "涨跌幅和涨跌停有什么关系？"
        },
        {
            "type": "paragraph",
            "text": "涨跌幅描述价格相对于参考价格的变化比例， 而涨跌停则涉及交易规则对价格变化范围的限制。"
        },
        {
            "type": "paragraph",
            "text": "两者概念不同，但在行情页面中经常同时出现。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "昨收 ↓ 交易规则计算允许的价格范围 ↓ 涨停价 / 跌停价"
        },
        {
            "type": "paragraph",
            "text": "不同市场、股票类别和交易制度可能存在不同规则。"
        },
        {
            "type": "paragraph",
            "text": "因此不能简单认为所有股票都有完全相同的涨跌幅限制。"
        },
        {
            "type": "heading",
            "text": "行情接口中的价格变化字段"
        },
        {
            "type": "paragraph",
            "text": "在股票行情系统中， 这些概念通常会对应明确的数据字段。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "last → 最新价 prev_close → 昨收 change → 涨跌额 change_percent → 涨跌幅"
        },
        {
            "type": "paragraph",
            "text": "例如，一个统一行情模型可能包含："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "last = 103.00 prev_close = 100.00 change = 3.00 change_percent = 3.00"
        },
        {
            "type": "paragraph",
            "text": "这样前端页面就可以直接使用统一字段， 而不需要了解底层数据源使用什么字段名称。"
        },
        {
            "type": "heading",
            "text": "涨跌和涨跌幅应该由谁计算？"
        },
        {
            "type": "paragraph",
            "text": "在行情系统中， 一个重要问题是： 哪一层负责计算这些派生字段？"
        },
        {
            "type": "paragraph",
            "text": "如果数据源已经提供最新价、昨收、涨跌和涨跌幅， 系统可以根据统一模型直接使用或进行校验。"
        },
        {
            "type": "paragraph",
            "text": "如果数据源只提供最新价和昨收， 那么系统也可以在标准化过程中计算："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "change = last − prev_close change_percent = change ÷ prev_close × 100%"
        },
        {
            "type": "paragraph",
            "text": "对统一行情系统来说， 更重要的是保证最终暴露给上层的数据定义一致。"
        },
        {
            "type": "heading",
            "text": "为什么计算结果有时会出现小数差异？"
        },
        {
            "type": "paragraph",
            "text": "在实际行情数据中， 涨跌幅可能涉及价格精度、 计算精度和展示精度。"
        },
        {
            "type": "paragraph",
            "text": "例如实际计算结果可能是："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "2.123456789%"
        },
        {
            "type": "paragraph",
            "text": "但行情页面可能只展示："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "2.12%"
        },
        {
            "type": "paragraph",
            "text": "这并不一定表示原始数据不同， 可能只是显示时进行了四舍五入。"
        },
        {
            "type": "paragraph",
            "text": "因此在数据系统中， 应该区分： 原始计算值与页面展示值。"
        },
        {
            "type": "heading",
            "text": "计算涨跌幅时需要注意什么？"
        },
        {
            "type": "paragraph",
            "text": "最基本的问题是参考价格不能直接作为普通数字处理而不做校验。"
        },
        {
            "type": "paragraph",
            "text": "例如计算："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "涨跌幅 = 涨跌额 ÷ 昨收"
        },
        {
            "type": "paragraph",
            "text": "如果昨收缺失或者为 0， 就不能直接进行正常的百分比计算。"
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "检查昨收是否存在",
                "检查昨收是否为有效数值",
                "确认价格单位和精度",
                "统一涨跌幅的单位",
                "区分原始值与展示值"
            ]
        },
        {
            "type": "heading",
            "text": "股票价格与涨跌学习中的常见误区"
        },
        {
            "type": "heading",
            "text": "误区一：把最新价当成涨跌幅",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "最新价是价格本身， 涨跌幅是相对于参考价格计算出来的比例。"
        },
        {
            "type": "heading",
            "text": "误区二：认为涨跌额越大，涨跌幅一定越大",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "涨跌幅还取决于昨收。 不同价格水平的股票不能只通过涨跌额进行比较。"
        },
        {
            "type": "heading",
            "text": "误区三：认为昨收就是自然日的昨天收盘",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "更准确的定义是上一个交易日的收盘价。"
        },
        {
            "type": "heading",
            "text": "误区四：用开盘价代替昨收计算当日涨跌幅",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "这样得到的是相对于开盘价的变化， 不一定是行情页面定义的当日涨跌幅。"
        },
        {
            "type": "heading",
            "text": "误区五：忽略数据精度",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "原始价格和页面展示价格可能存在不同的小数位， 不能因为显示值不同就直接判断数据错误。"
        },
        {
            "type": "heading",
            "text": "如何阅读一张股票价格行情？"
        },
        {
            "type": "paragraph",
            "text": "当看到一张股票行情页面时， 可以按照以下顺序理解。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "最新价",
                    "text": "01 当前最近一笔有效成交对应的价格。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "昨收",
                    "text": "02 上一个交易日的收盘价格。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "涨跌额",
                    "text": "03 最新价相对于昨收的绝对变化。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "涨跌幅",
                    "text": "04 最新价相对于昨收的百分比变化。"
                }
            ]
        },
        {
            "type": "paragraph",
            "text": "掌握这几个字段之后， 一张基础股票行情卡片中的核心价格信息就基本能够读懂。"
        },
        {
            "type": "heading",
            "text": "价格字段之间有什么关系？"
        },
        {
            "type": "paragraph",
            "text": "从数据模型的角度， 这些字段并不是互相独立的。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "prev_close ↓ last − prev_close ↓ change ↓ change ÷ prev_close ↓ change_percent"
        },
        {
            "type": "paragraph",
            "text": "因此： 昨收是参考基准，最新价是当前状态， 涨跌和涨跌幅则是由两者关系产生的派生信息。"
        },
        {
            "type": "paragraph",
            "text": "理解这种关系， 对后续设计统一 Quote 数据模型非常重要。"
        },
        {
            "type": "heading",
            "text": "本篇总结"
        },
        {
            "type": "paragraph",
            "text": "股票价格变化最核心的几个字段， 可以围绕“最新价”和“昨收”来理解。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "最新价",
                    "text": "01 当前最近一笔有效成交对应的价格。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "昨收",
                    "text": "02 上一个交易日的收盘价格。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "涨跌",
                    "text": "03 最新价与昨收之间的绝对价格差。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "涨跌幅",
                    "text": "04 最新价与昨收之间的相对变化比例。"
                }
            ]
        },
        {
            "type": "paragraph",
            "text": "最重要的关系可以记住："
        },
        {
            "type": "callout",
            "title": "涨跌额 = 最新价 − 昨收",
            "content": "涨跌幅 = （最新价 − 昨收）÷ 昨收 × 100%"
        },
        {
            "type": "paragraph",
            "text": "下一篇将继续研究价格变化的边界， 进入涨停价、跌停价以及价格限制机制。"
        }
    ]
};
export default sq_06_02;
