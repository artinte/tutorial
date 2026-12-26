/* STOCK QUANT · sq.06.02 */
export const sq_06_02 = {
    "id": "merged-6-2",
    "title": "行情数据基础与常见字段",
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
            "title": "市值、流通市值与自由流通市值"
        },
        {
            "number": "6.2.4",
            "title": "PE、PB、PS与行情估值字段"
        },
        {
            "number": "6.2.5",
            "title": "52周高点、低点与价格区间位置"
        },
        {
            "number": "6.2.6",
            "title": "均价与成交均价"
        },
        {
            "number": "6.2.7",
            "title": "量比与相对成交活跃度"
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
            "type": "paragraph",
            "text": "从时间角度来看，行情数据最基础的一种区分就是： 实时行情和历史行情。"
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
            "type": "paragraph",
            "text": "理解股票行情数据的整体概念以后， 下一步开始进入最常见的行情类型： 实时行情。 我们将进一步理解最新价、昨收、开盘、最高、最低以及行情数据在交易时间内如何变化。"
        },
        {
            "type": "heading",
            "text": "行情字段详解",
            "numbering": false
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
            "type": "paragraph",
            "text": "价格字段是股票行情页面中最核心的一组字段。"
        },
        {
            "type": "paragraph",
            "text": "其中最重要的三个概念是： 最新价、昨收和开盘价。"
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
            "type": "paragraph",
            "text": "最新价告诉我们“现在在哪里”， 而最高价和最低价告诉我们： 今天到目前为止，价格曾经走到哪里。"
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
            "type": "paragraph",
            "text": "仅仅知道最新价格还不够。 股票行情页面通常还会告诉你： 当前价格相对于昨收发生了多大的变化。"
        },
        {
            "type": "paragraph",
            "text": "这就是 涨跌和 涨跌幅。"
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
            "type": "paragraph",
            "text": "前面的字段主要描述股票的价格和交易情况， 而市值开始进入另一个重要维度： 公司在股票市场中的规模。"
        },
        {
            "type": "paragraph",
            "text": "最常见的是 总市值和 流通市值。"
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
            "type": "callout",
            "title": "20 倍",
            "content": "股价：100 元 每股收益：5 元 PE："
        },
        {
            "type": "paragraph",
            "text": "这里的 20 倍并不是说股票一定会在 20 年后回本， 而是一个价格与盈利之间的相对关系指标。"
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
            "type": "paragraph",
            "text": "到这里，我们已经认识了大量行情字段。 但真正理解行情数据， 不能只停留在“记住字段名称”。"
        },
        {
            "type": "paragraph",
            "text": "更重要的是理解： 这些字段之间是如何相互联系的。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "昨收 → 计算当前涨跌 最新价 → 当前市场价格 开盘 / 最高 / 最低 → 描述当日价格运行范围"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "成交量 → 成交了多少证券 成交额 → 对应多少资金规模 换手率 → 成交量相对于流通股本的比例 量比 → 当前成交活跃程度的相对比较"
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
            "type": "paragraph",
            "text": "当你打开一个股票行情页面时， 不需要一开始就把所有数字全部记住。"
        },
        {
            "type": "paragraph",
            "text": "可以按照一个固定的顺序阅读。"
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
            "type": "checklist",
            "title": "学习检查",
            "items": [
                "涨跌",
                "涨跌幅",
                "振幅"
            ]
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
            "type": "paragraph",
            "text": "行情数据除了价格和成交之外， 还必须知道股票当前处于什么交易状态。 下一篇将进一步理解正常交易、停牌、开盘、收盘以及不同交易阶段， 看懂为什么同一只股票在不同时间可能具有不同的行情状态。"
        },
        {
            "type": "heading",
            "text": "补充：行情页面中的其他常见字段"
        },
        {
            "type": "heading",
            "text": "52周高点与低点"
        },
        {
            "type": "paragraph",
            "text": "52周高点和低点描述过去约一年的价格区间边界，可用于观察当前价格在近期历史区间中的相对位置。数据供应商可能按自然日窗口或交易日窗口计算，也可能采用不同复权口径，使用前应核对定义。接近52周高点不等于必然高估，接近低点也不等于必然低估；价格区间位置不能替代盈利、现金流和估值分析。"
        },
        {
            "type": "heading",
            "text": "均价与成交均价"
        },
        {
            "type": "paragraph",
            "text": "行情页面中的当日均价通常是当日成交价格的成交量加权平均值，可近似理解为VWAP。若成交额以元计、成交量以股计，则均价约等于成交额除以成交股数；若成交量以手计，应先按交易单位换算。不同数据源可能对集合竞价、盘后交易和统计时段采用不同处理，不能在单位不明时直接相除。"
        },
        {
            "type": "formula",
            "latex": "VWAP=\\\\frac{\\\\sum_i P_iQ_i}{\\\\sum_i Q_i}=\\\\frac{\\\\text{成交额}}{\\\\text{成交股数}}",
            "explanation": "P_i为第i笔成交价格，Q_i为对应成交股数。若数据接口返回成交量单位为手，应先换算为股；VWAP描述已发生交易的加权平均价格，不是公司估值。"
        },
        {
            "type": "heading",
            "text": "量比与相对成交活跃度"
        },
        {
            "type": "paragraph",
            "text": "量比用于比较当前一段时间的成交活跃程度与历史同期水平。常见展示口径会将当前累计每分钟平均成交量与过去若干交易日相同时间段的平均每分钟成交量比较，但供应商对回看天数、开盘阶段和停牌日的处理可能不同。使用量比时必须记录数据源定义和计算窗口。"
        },
        {
            "type": "paragraph",
            "text": "量比上升说明相对成交活跃度提高，不代表买方力量必然占优，也不能单独预测价格方向。应结合价格变化、成交额、盘口深度、行业环境和公告事件判断。"
        },
        {
            "type": "practice",
            "title": "本节实践：复核行情页面字段",
            "content": "从同一数据源取得一只股票的日行情和盘中快照，核对52周高低点的时间窗口与复权口径；用成交额和成交股数计算VWAP；查明量比的回看窗口和计算定义。将原始字段、单位、计算公式和展示值分别记录。"
        }
    ]
};
export default sq_06_02;
