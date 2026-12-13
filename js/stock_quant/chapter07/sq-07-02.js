/* STOCK QUANT · 07 · 7.2 · K 线周期与图表 */
export const sq_07_02 = {
    "id": "migrated-article-kline_periods",
    "title": "K 线周期与图表",
    "description": "",
    "status": "published",
    "topics": [
        {
            "number": "7.2.1",
            "title": "分时、分钟、日、周与月 K 线"
        },
        {
            "number": "7.2.2",
            "title": "不同周期的观察目标"
        },
        {
            "number": "7.2.3",
            "title": "多周期分析与周期冲突"
        },
        {
            "number": "7.2.4",
            "title": "复权图表与真实成交价格"
        }
    ],
    "outcomes": [
        "能够准确解释K 线周期与图表涉及的核心概念，并说明其适用边界。",
        "能够围绕分时、分钟、日、周与月 K 线、不同周期的观察目标、多周期分析与周期冲突开展基础分析，并说明判断所依据的信息。",
        "能够将本节知识应用到股票研究或量化研究库的相关模块。"
    ],
    "sourceArticles": [
        "kline_periods.html"
    ],
    "objectives": [],
    "content": [
        {
            "type": "heading",
            "text": "什么是 K 线周期？"
        },
        {
            "type": "paragraph",
            "text": "理解 1 分钟、5 分钟、15 分钟、 30 分钟、60 分钟、日线、周线和月线， 以及不同时间粒度之间的关系。"
        },
        {
            "type": "paragraph",
            "text": "在上一节中，我们知道一根 K 线记录的是一个时间区间内的 Open、High、Low、Close，也就是开盘价、最高价、最低价和收盘价。"
        },
        {
            "type": "paragraph",
            "text": "K 线周期，就是这段时间区间的长度。 例如，一根 1 分钟 K 线代表 1 分钟的行情， 一根 5 分钟 K 线代表 5 分钟的行情， 一根日线则代表一个交易日的行情。"
        },
        {
            "type": "paragraph",
            "text": "因此，K 线周期本质上是在回答一个问题："
        },
        {
            "type": "callout",
            "title": "“这一根 K 线，到底统计了多长时间？”",
            "content": "“这一根 K 线，到底统计了多长时间？”"
        },
        {
            "type": "paragraph",
            "text": "周期不同，统计出来的 K 线也不同。 同一段市场行情，可以按照不同周期进行观察。"
        },
        {
            "type": "heading",
            "text": "为什么需要不同的 K 线周期？"
        },
        {
            "type": "paragraph",
            "text": "市场数据产生的速度非常快。 股票交易时间内，会不断产生新的成交价格和成交量。"
        },
        {
            "type": "paragraph",
            "text": "如果把所有成交逐笔展示出来，数据量会非常大， 很难直接从中观察价格在较长时间内的变化。"
        },
        {
            "type": "paragraph",
            "text": "K 线周期提供了一种压缩和组织行情数据的方法。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "更细的周期",
                    "text": "01 保留更多短时间内的价格变化。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "更大的周期",
                    "text": "02 将更长时间的行情压缩成一根 K 线。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "多个观察尺度",
                    "text": "03 可以从不同时间尺度观察同一市场。"
                }
            ]
        },
        {
            "type": "paragraph",
            "text": "所以，不同周期并不是不同的市场数据， 而是对行情数据采用了不同的时间划分方式。"
        },
        {
            "type": "heading",
            "text": "什么是 1 分钟 K 线？"
        },
        {
            "type": "paragraph",
            "text": "1 分钟 K 线，也称为 1 分钟线， 通常表示一个 1 分钟时间区间内的 OHLC 数据。"
        },
        {
            "type": "paragraph",
            "text": "例如某一分钟内："
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "开始时的第一笔有效价格形成 Open",
                "这一分钟内的最高价格形成 High",
                "这一分钟内的最低价格形成 Low",
                "这一分钟结束时的最后价格形成 Close"
            ]
        },
        {
            "type": "paragraph",
            "text": "如果这一分钟内发生了很多笔成交， 它们可以被汇总到同一根 1 分钟 K 线中。"
        },
        {
            "type": "paragraph",
            "text": "因此，1 分钟线相比日线保留了更多的短期价格变化。"
        },
        {
            "type": "heading",
            "text": "什么是 5 分钟 K 线？"
        },
        {
            "type": "paragraph",
            "text": "5 分钟 K 线表示连续 5 分钟时间范围内的行情。"
        },
        {
            "type": "paragraph",
            "text": "如果数据系统按照固定时间边界进行聚合， 那么一个 5 分钟区间可以包含多笔甚至大量成交。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "09:30 ～ 09:35 → 一根 5 分钟 K 线 09:35 ～ 09:40 → 一根 5 分钟 K 线 09:40 ～ 09:45 → 一根 5 分钟 K 线"
        },
        {
            "type": "paragraph",
            "text": "每根 K 线内部仍然只有一组 OHLC， 但它代表的时间范围比 1 分钟线更长。"
        },
        {
            "type": "heading",
            "text": "什么是 15 分钟 K 线？"
        },
        {
            "type": "paragraph",
            "text": "15 分钟 K 线表示一个 15 分钟的行情区间。"
        },
        {
            "type": "paragraph",
            "text": "如果按照时间进行聚合， 一根 15 分钟 K 线可以由多个更细粒度的数据形成。"
        },
        {
            "type": "paragraph",
            "text": "例如一个完整的 15 分钟区间， 可以进一步拆成三个 5 分钟区间："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "5 分钟 + 5 分钟 + 5 分钟 = 15 分钟"
        },
        {
            "type": "paragraph",
            "text": "需要注意的是， 这里讨论的是时间区间的关系， 并不意味着所有数据源都会直接通过本地聚合生成 15 分钟线。"
        },
        {
            "type": "paragraph",
            "text": "有些数据源直接提供 15 分钟数据， 有些系统则可能根据更细粒度的数据进行聚合。"
        },
        {
            "type": "heading",
            "text": "什么是 30 分钟 K 线？"
        },
        {
            "type": "paragraph",
            "text": "30 分钟 K 线表示一个 30 分钟时间区间。"
        },
        {
            "type": "paragraph",
            "text": "从时间粒度来看，它比 1 分钟、5 分钟和 15 分钟线更粗， 因此一根 K 线包含的行情时间更长。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "1 分钟 × 30 = 30 分钟 5 分钟 × 6 = 30 分钟 15 分钟 × 2 = 30 分钟"
        },
        {
            "type": "paragraph",
            "text": "但在实际数据系统中， 不同周期之间是否能够直接无损转换， 还取决于原始数据的时间边界和数据质量。"
        },
        {
            "type": "heading",
            "text": "什么是 60 分钟 K 线？"
        },
        {
            "type": "paragraph",
            "text": "60 分钟 K 线，也通常称为小时线， 表示一个小时范围内的行情数据。"
        },
        {
            "type": "paragraph",
            "text": "从时间尺度来看："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "60 分钟 = 1 小时"
        },
        {
            "type": "paragraph",
            "text": "60 分钟线比日线更细， 但比 1 分钟、5 分钟等分钟线更粗。"
        },
        {
            "type": "paragraph",
            "text": "因此，同一个交易日可以产生多根 60 分钟 K 线， 而一个完整交易日又可以进一步形成一根日线。"
        },
        {
            "type": "heading",
            "text": "什么是日线？"
        },
        {
            "type": "paragraph",
            "text": "日线是股票行情中非常常见的一种 K 线周期。"
        },
        {
            "type": "paragraph",
            "text": "对股票市场来说， 一根日线通常对应一个交易日。"
        },
        {
            "type": "paragraph",
            "text": "它记录这个交易日中的："
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "开盘价 Open",
                "最高价 High",
                "最低价 Low",
                "收盘价 Close",
                "成交量、成交额等统计信息"
            ]
        },
        {
            "type": "paragraph",
            "text": "因此，日线并不是简单地把“当天最后一个价格”保存下来。"
        },
        {
            "type": "paragraph",
            "text": "它实际上对整个交易日内的行情进行了总结。"
        },
        {
            "type": "heading",
            "text": "什么是周线？"
        },
        {
            "type": "paragraph",
            "text": "周线表示一个周时间范围内的行情数据。"
        },
        {
            "type": "paragraph",
            "text": "对股票市场来说， 一根周线通常由一个交易周内的交易数据汇总形成。"
        },
        {
            "type": "paragraph",
            "text": "一根周线可以包含多根日线。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "多个交易日 ↓ 一根周线"
        },
        {
            "type": "paragraph",
            "text": "周线因此比日线提供了更大的时间观察范围。"
        },
        {
            "type": "paragraph",
            "text": "例如，一段持续数月的行情， 如果全部使用日线观察，会产生大量 K 线； 使用周线后，数据点数量会明显减少。"
        },
        {
            "type": "heading",
            "text": "什么是月线？"
        },
        {
            "type": "paragraph",
            "text": "月线表示一个月时间范围内的行情数据。"
        },
        {
            "type": "paragraph",
            "text": "一根月线通常由一个月内的交易数据汇总形成。"
        },
        {
            "type": "paragraph",
            "text": "与日线和周线一样， 月线依然遵循 OHLC 的基本结构。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "月线 Open → 月内最高价 → 月内最低价 → 月线 Close"
        },
        {
            "type": "paragraph",
            "text": "月线能够进一步压缩较长时间范围内的行情， 因此适合观察更长周期的价格变化。"
        },
        {
            "type": "heading",
            "text": "分钟线、日线、周线与月线有什么区别？"
        },
        {
            "type": "paragraph",
            "text": "它们最核心的区别不是字段不同， 而是每一根 K 线代表的时间范围不同。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "分钟线",
                    "text": "01 观察日内较短时间范围的价格变化。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "日线",
                    "text": "02 观察单个交易日的整体行情。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "周线",
                    "text": "03 观察一个交易周内的价格变化。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "月线",
                    "text": "04 观察一个月范围内的价格变化。"
                }
            ]
        },
        {
            "type": "paragraph",
            "text": "周期越小，单位时间内产生的 K 线通常越多； 周期越大，单位时间内产生的 K 线通常越少。"
        },
        {
            "type": "heading",
            "text": "不同周期之间有什么关系？"
        },
        {
            "type": "paragraph",
            "text": "不同周期之间存在明显的时间层级关系。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "1 分钟 ↓ 5 分钟 ↓ 15 分钟 ↓ 30 分钟 ↓ 60 分钟 ↓ 日线 ↓ 周线 ↓ 月线"
        },
        {
            "type": "paragraph",
            "text": "这可以理解为从细粒度逐渐走向粗粒度。"
        },
        {
            "type": "paragraph",
            "text": "但是需要注意， 这并不是说所有周期都可以简单地通过整数倍关系直接转换。"
        },
        {
            "type": "paragraph",
            "text": "交易日存在开收市时间、午间休市、节假日等市场规则， 因此实际 K 线聚合必须遵循具体市场的交易日历和时间边界。"
        },
        {
            "type": "heading",
            "text": "什么是 K 线聚合？"
        },
        {
            "type": "paragraph",
            "text": "所谓 K 线聚合， 就是把更细粒度的行情数据按照时间区间重新汇总， 形成更大周期的 K 线。"
        },
        {
            "type": "paragraph",
            "text": "假设有一组更细的行情数据， 需要生成一个新的时间周期， 那么系统需要重新计算 OHLC。"
        },
        {
            "type": "paragraph",
            "text": "聚合后的 Open 通常取时间区间内第一条有效价格， Close 取最后一条有效价格， High 取区间内最高价格， Low 取区间内最低价格。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "Open = 区间第一笔有效价格 High = 区间最高价格 Low = 区间最低价格 Close = 区间最后一笔有效价格"
        },
        {
            "type": "paragraph",
            "text": "这就是 K 线从细周期向大周期转换的核心逻辑。"
        },
        {
            "type": "heading",
            "text": "成交量和成交额如何随周期变化？"
        },
        {
            "type": "paragraph",
            "text": "K 线周期变化时， 成交量和成交额通常也需要按照相同的时间区间进行统计。"
        },
        {
            "type": "paragraph",
            "text": "例如，一根 5 分钟 K 线对应一个 5 分钟区间， 那么它的成交量通常表示这个区间内的成交量总和。"
        },
        {
            "type": "paragraph",
            "text": "成交额同样可以按照时间区间进行累计。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "更细周期成交量 ↓ 按时间区间求和 ↓ 更大周期成交量"
        },
        {
            "type": "paragraph",
            "text": "因此，在行情系统中， OHLC 与成交统计并不是孤立存在的， 它们通常共同对应同一个时间区间。"
        },
        {
            "type": "heading",
            "text": "K 线的时间到底表示什么？"
        },
        {
            "type": "paragraph",
            "text": "这是行情数据中一个非常容易被忽略的问题。"
        },
        {
            "type": "paragraph",
            "text": "一根 K 线有一个时间戳， 但这个时间戳究竟代表“周期开始时间” 还是“周期结束时间”， 需要根据数据源的定义来判断。"
        },
        {
            "type": "paragraph",
            "text": "例如一根 5 分钟 K 线可能表示："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "09:30:00 → 09:35:00"
        },
        {
            "type": "paragraph",
            "text": "某些系统可能把 09:30 作为这根 K 线的时间， 表示周期开始； 也可能使用 09:35 作为时间， 表示周期结束。"
        },
        {
            "type": "paragraph",
            "text": "因此，在开发行情系统时， 不能只看到 timestamp 就默认知道它的含义。"
        },
        {
            "type": "heading",
            "text": "交易时间会影响 K 线周期吗？"
        },
        {
            "type": "paragraph",
            "text": "会。"
        },
        {
            "type": "paragraph",
            "text": "K 线周期虽然按照时间划分， 但股票市场并不是 24 小时连续交易。"
        },
        {
            "type": "paragraph",
            "text": "交易日历、开盘时间、收盘时间、 午间休市以及节假日都会影响 K 线的形成。"
        },
        {
            "type": "paragraph",
            "text": "因此："
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "交易时间之外通常不会产生正常交易 K 线",
                "周末和节假日不会产生正常交易日线",
                "午间休市会影响分钟线的连续性",
                "不同市场的交易时间可能不同"
            ]
        },
        {
            "type": "paragraph",
            "text": "这也是为什么行情系统需要交易日历， 而不能只依赖简单的时间计算。"
        },
        {
            "type": "heading",
            "text": "为什么同一天会有很多不同周期的 K 线？"
        },
        {
            "type": "paragraph",
            "text": "因为 K 线周期只是观察市场的时间尺度。"
        },
        {
            "type": "paragraph",
            "text": "同一个交易日， 可以同时存在："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "1 分钟线 5 分钟线 15 分钟线 30 分钟线 60 分钟线 日线"
        },
        {
            "type": "paragraph",
            "text": "它们描述的是同一天的市场， 但采用了不同的时间划分方式。"
        },
        {
            "type": "paragraph",
            "text": "因此，“一只股票只有一套 K 线数据” 这种理解是不准确的。"
        },
        {
            "type": "paragraph",
            "text": "更准确的说法是："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "同一只股票 + 不同时间周期 = 不同的 K 线序列"
        },
        {
            "type": "heading",
            "text": "K 线周期和行情数据有什么关系？"
        },
        {
            "type": "paragraph",
            "text": "从数据系统的角度来看， 周期实际上是 K 线数据的重要属性。"
        },
        {
            "type": "paragraph",
            "text": "一条 K 线数据除了需要知道股票代码和时间， 还需要知道它属于什么周期。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "symbol = 600519.SH interval = 5m timestamp = 09:30 open = ... high = ... low = ... close = ..."
        },
        {
            "type": "paragraph",
            "text": "如果没有 interval， 系统可能无法判断这一条 K 线究竟是 1 分钟、 5 分钟还是日线数据。"
        },
        {
            "type": "paragraph",
            "text": "因此，在统一行情模型中， 周期应该是明确的数据属性。"
        },
        {
            "type": "heading",
            "text": "为什么行情 API 需要 interval 参数？"
        },
        {
            "type": "paragraph",
            "text": "当程序向行情系统请求 K 线数据时， 通常需要告诉数据源希望获得什么周期。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "interval = 1m interval = 5m interval = 15m interval = 30m interval = 60m interval = 1d interval = 1w interval = 1M"
        },
        {
            "type": "paragraph",
            "text": "API 根据 interval 返回对应的 K 线序列。"
        },
        {
            "type": "paragraph",
            "text": "这也是为什么在设计行情数据接口时， 周期不能只存在于前端页面的选择框里， 而应该进入数据请求和数据模型。"
        },
        {
            "type": "heading",
            "text": "周期越小，数据量一定越大吗？"
        },
        {
            "type": "paragraph",
            "text": "在相同时间范围内， 周期越小，通常产生的 K 线数量越多。"
        },
        {
            "type": "paragraph",
            "text": "例如观察同一个交易日："
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "1 分钟线会产生很多根 K 线",
                "5 分钟线数量明显减少",
                "60 分钟线数量进一步减少",
                "日线通常只有一根"
            ]
        },
        {
            "type": "paragraph",
            "text": "因此，分钟级行情通常需要处理更大的数据量。"
        },
        {
            "type": "paragraph",
            "text": "这会直接影响行情系统的："
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "数据存储",
                "查询速度",
                "缓存设计",
                "API 返回数量",
                "前端图表渲染"
            ]
        },
        {
            "type": "heading",
            "text": "K 线周期学习中的常见误区"
        },
        {
            "type": "paragraph",
            "text": "学习 K 线周期时，有几个非常常见的误区。"
        },
        {
            "type": "heading",
            "text": "误区一：认为不同周期代表不同价格",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "不同周期并不是不同市场， 而是对同一市场行情采用不同时间尺度进行整理。"
        },
        {
            "type": "heading",
            "text": "误区二：认为周期越大数据越“准确”",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "周期大小不是准确与否的问题。 大周期保留的是更长时间范围的统计结果， 小周期则保留更多短期变化。"
        },
        {
            "type": "heading",
            "text": "误区三：忽略时间戳定义",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "如果没有确认 timestamp 是周期开始还是结束， 在不同数据源之间转换时很容易产生时间错位。"
        },
        {
            "type": "heading",
            "text": "误区四：认为所有周期都可以随便拼接",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "实际聚合需要考虑交易时间、交易日历、 数据缺失以及数据源的周期定义。"
        },
        {
            "type": "heading",
            "text": "如何理解一张多周期 K 线图？"
        },
        {
            "type": "paragraph",
            "text": "当一个行情页面同时提供多个周期时， 可以按照以下顺序理解。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "先看周期",
                    "text": "01 先确认当前图表是一分钟、五分钟、日线还是其他周期。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "再看时间",
                    "text": "02 确认 K 线对应的具体时间区间。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "再看价格",
                    "text": "03 通过 OHLC 理解这一时间区间的价格变化。"
                }
            ]
        },
        {
            "type": "paragraph",
            "text": "不同周期之间可以相互补充， 但首先必须知道自己正在观察哪个时间尺度。"
        },
        {
            "type": "heading",
            "text": "在行情系统中应该如何设计 K 线周期？"
        },
        {
            "type": "paragraph",
            "text": "对一个股票研究系统来说， K 线周期最好使用统一的枚举或标准值进行管理。"
        },
        {
            "type": "paragraph",
            "text": "例如可以统一定义："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "1m · 5m · 15m · 30m · 60m · 1d · 1w · 1M"
        },
        {
            "type": "paragraph",
            "text": "数据源内部可能使用不同的命名方式， 例如 minute、5min、daily、weekly 等。"
        },
        {
            "type": "paragraph",
            "text": "这些差异应该在 Gateway 或数据适配层进行转换， 而不是让前端和上层业务分别处理每一个数据源的特殊命名。"
        },
        {
            "type": "paragraph",
            "text": "这样，无论数据来自哪个行情供应商， 上层 Manager 和 API 都可以使用统一的周期定义。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "数据源 ↓ Gateway 统一周期 ↓ Manager ↓ API ↓ 前端 K 线图"
        },
        {
            "type": "paragraph",
            "text": "这也是行情基础设施设计中非常重要的一层抽象。"
        },
        {
            "type": "heading",
            "text": "本篇总结"
        },
        {
            "type": "paragraph",
            "text": "K 线周期决定了一根 K 线代表多长时间。"
        },
        {
            "type": "paragraph",
            "text": "从 1 分钟、5 分钟、15 分钟、 30 分钟、60 分钟，到日线、周线和月线， 它们本质上都是对市场行情进行不同时间粒度的组织。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "周期",
                    "text": "01 决定一根 K 线代表的时间范围。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "聚合",
                    "text": "02 可以按照时间区间将更细粒度数据汇总成更大周期。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "时间",
                    "text": "03 K 线时间戳必须结合数据源定义理解。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "数据系统",
                    "text": "04 周期应该成为统一行情模型和 API 的明确属性。"
                }
            ]
        },
        {
            "type": "paragraph",
            "text": "到这里，我们已经知道了： 一根 K 线是什么，以及一根 K 线代表多长时间。"
        },
        {
            "type": "paragraph",
            "text": "下一节继续向更细粒度的数据深入， 认识股票行情中的 Tick、逐笔成交和盘口数据。"
        }
    ]
};
export default sq_07_02;
