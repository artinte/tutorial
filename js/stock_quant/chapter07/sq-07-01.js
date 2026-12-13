/* STOCK QUANT · 07 · 7.1 · K 线基础 */
export const sq_07_01 = {
    "id": "migrated-article-kline_basics",
    "title": "K 线基础",
    "description": "",
    "status": "published",
    "topics": [
        {
            "number": "7.1.1",
            "title": "K 线的四个价格字段"
        },
        {
            "number": "7.1.2",
            "title": "阳线、阴线、实体与影线"
        },
        {
            "number": "7.1.3",
            "title": "单根 K 线与组合形态"
        },
        {
            "number": "7.1.4",
            "title": "跳空、缺口与价格连续性"
        }
    ],
    "outcomes": [
        "能够准确解释K 线基础涉及的核心概念，并说明其适用边界。",
        "能够围绕K 线的四个价格字段、阳线、阴线、实体与影线、单根 K 线与组合形态开展基础分析，并说明判断所依据的信息。",
        "能够将本节知识应用到股票研究或量化研究库的相关模块。"
    ],
    "sourceArticles": [
        "kline_basics.html"
    ],
    "objectives": [],
    "content": [
        {
            "type": "heading",
            "text": "什么是 K 线？"
        },
        {
            "type": "paragraph",
            "text": "打开股票行情页面， 最常见的图表之一就是 K 线图。 但一根 K 线究竟是什么？ 它并不是一个神秘的图形， 而是把一个时间周期内发生的大量价格变化， 压缩成开盘价、最高价、最低价和收盘价四个核心数据。 本篇将从 OHLC 出发， 理解一根 K 线是如何形成的， 以及实体、影线、时间周期和成交量分别代表什么。"
        },
        {
            "type": "paragraph",
            "text": "K 线（Candlestick）， 是一种按照时间周期记录价格变化的方式。"
        },
        {
            "type": "paragraph",
            "text": "它最核心的思想非常简单： 在一个确定的时间范围内， 不需要把每一次价格变化全部画出来， 而是用几个关键价格概括这一段时间发生的行情。"
        },
        {
            "type": "paragraph",
            "text": "对于一个时间周期， K 线通常记录四个核心价格："
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "Open",
                    "text": "O 开盘价：这个时间周期开始时的价格。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "High",
                    "text": "H 最高价：这个时间周期内出现的最高价格。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "Low",
                    "text": "L 最低价：这个时间周期内出现的最低价格。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "Close",
                    "text": "C 收盘价：这个时间周期结束时的价格。"
                }
            ]
        },
        {
            "type": "paragraph",
            "text": "这四个字段合起来就是："
        },
        {
            "type": "paragraph",
            "text": "OHLC"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "一根 K 线最核心的内容， 就是一个时间周期中的 Open、High、Low、Close。"
        },
        {
            "type": "heading",
            "text": "Open、High、Low、Close 分别是什么？"
        },
        {
            "type": "paragraph",
            "text": "OHLC 是理解 K 线最重要的一组概念。 如果这四个字段没有理解， 后面看到任何 K 线图都很容易只停留在“看图形”的层面。"
        },
        {
            "type": "paragraph",
            "text": "假设某只股票在一天中的行情如下："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "Open：100.00 High：105.00 Low：98.00 Close：103.00"
        },
        {
            "type": "paragraph",
            "text": "这意味着："
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "这一天开始时，价格为 100.00。",
                "当天最高曾达到 105.00。",
                "当天最低曾达到 98.00。",
                "当天结束时，价格为 103.00。"
            ]
        },
        {
            "type": "paragraph",
            "text": "我们并没有记录当天每一秒发生了什么， 但通过这四个价格， 已经可以对当天的价格范围和收盘位置形成一个基本认识。"
        },
        {
            "type": "heading",
            "text": "什么是开盘价？"
        },
        {
            "type": "paragraph",
            "text": "Open 就是开盘价。 它表示某一个 K 线周期开始时所对应的开盘价格。"
        },
        {
            "type": "paragraph",
            "text": "如果我们观察的是日线， 那么 Open 通常对应当天交易开始阶段形成的开盘价格。"
        },
        {
            "type": "paragraph",
            "text": "如果观察的是 5 分钟 K 线， 那么每一根 5 分钟 K 线也都有自己的 Open。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "09:30 ～ 09:35 Open = 100.00"
        },
        {
            "type": "paragraph",
            "text": "这里的 Open 描述的是这个 5 分钟周期开始时的价格， 而不是整天的开盘价。"
        },
        {
            "type": "callout",
            "title": "重要：",
            "content": "Open 的含义必须结合 K 线周期理解。 “日线 Open”和“5 分钟线 Open” 都是开盘价，但对应的时间范围不同。"
        },
        {
            "type": "heading",
            "text": "什么是最高价？"
        },
        {
            "type": "paragraph",
            "text": "High 就是最高价。 它表示一个 K 线周期内出现过的最高价格。"
        },
        {
            "type": "paragraph",
            "text": "例如某一天的价格依次经历："
        },
        {
            "type": "paragraph",
            "text": "100 → 102 → 101 → 105 → 103"
        },
        {
            "type": "paragraph",
            "text": "那么这一天的 High 就是："
        },
        {
            "type": "paragraph",
            "text": "105"
        },
        {
            "type": "paragraph",
            "text": "High 只告诉我们： 这个周期内最高曾经到达哪里。"
        },
        {
            "type": "paragraph",
            "text": "它并不告诉我们价格在最高价停留了多久， 也不能单独说明当天最终收盘在哪里。"
        },
        {
            "type": "heading",
            "text": "什么是最低价？"
        },
        {
            "type": "paragraph",
            "text": "Low 就是最低价。 它表示一个 K 线周期内出现过的最低价格。"
        },
        {
            "type": "paragraph",
            "text": "如果当天价格最低曾经到达 98， 那么："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "Low = 98.00"
        },
        {
            "type": "paragraph",
            "text": "Low 和 High 一起， 可以帮助我们确定这个时间周期中的价格范围。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "High = 105.00 Low = 98.00 价格范围 = 105.00 - 98.00 = 7.00"
        },
        {
            "type": "paragraph",
            "text": "这就是这个时间周期的价格波动范围。"
        },
        {
            "type": "heading",
            "text": "什么是收盘价？"
        },
        {
            "type": "paragraph",
            "text": "Close 就是收盘价。 它表示这个 K 线周期结束时对应的价格。"
        },
        {
            "type": "paragraph",
            "text": "在日线中， Close 通常就是当天交易结束时的收盘价格。"
        },
        {
            "type": "paragraph",
            "text": "在分钟 K 线中， Close 则对应这一分钟、五分钟、 十五分钟或者其他周期结束时的价格。"
        },
        {
            "type": "paragraph",
            "text": "例如一根 5 分钟 K 线："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "09:30 ～ 09:35 Open = 100.00 High = 102.00 Low = 99.50 Close = 101.50"
        },
        {
            "type": "paragraph",
            "text": "这意味着在这个 5 分钟周期结束时， 最终价格记录为 101.50。"
        },
        {
            "type": "heading",
            "text": "一根 K 线是如何形成的？"
        },
        {
            "type": "paragraph",
            "text": "理解 K 线最重要的方法， 不是先记住各种形态， 而是理解它背后的数据形成过程。"
        },
        {
            "type": "paragraph",
            "text": "假设我们观察一只股票的 5 分钟行情。 在这 5 分钟内， 市场不断产生新的成交价格。"
        },
        {
            "type": "paragraph",
            "text": "100.00 → 100.50 → 101.00 → 99.80 → 100.80 → 101.50"
        },
        {
            "type": "paragraph",
            "text": "到这个 5 分钟周期结束时， 系统可以从这一组成交数据中提取："
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "第一笔有效价格 → Open。",
                "所有价格中的最大值 → High。",
                "所有价格中的最小值 → Low。",
                "最后一笔有效价格 → Close。"
            ]
        },
        {
            "type": "paragraph",
            "text": "于是："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "多笔市场成交 ↓ 按时间划分周期 ↓ 提取 Open / High / Low / Close ↓ 形成一根 K 线"
        },
        {
            "type": "paragraph",
            "text": "这就是 K 线最基础的形成过程。"
        },
        {
            "type": "heading",
            "text": "什么是 K 线实体？"
        },
        {
            "type": "paragraph",
            "text": "K 线中最明显的部分通常叫做： 实体（Body）。"
        },
        {
            "type": "paragraph",
            "text": "它表示："
        },
        {
            "type": "paragraph",
            "text": "Open 与 Close 之间的价格区间。"
        },
        {
            "type": "paragraph",
            "text": "因此，实体大小可以理解为："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "实体范围 = Open 与 Close 之间的价格差"
        },
        {
            "type": "paragraph",
            "text": "如果："
        },
        {
            "type": "paragraph",
            "text": "Close > Open"
        },
        {
            "type": "paragraph",
            "text": "那么这个周期最终价格高于开盘价格。"
        },
        {
            "type": "paragraph",
            "text": "如果："
        },
        {
            "type": "paragraph",
            "text": "Close Open"
        },
        {
            "type": "paragraph",
            "text": "那么这个周期最终价格低于开盘价格。"
        },
        {
            "type": "paragraph",
            "text": "至于具体图表中使用什么颜色表示上涨或下跌， 属于前端展示规则，不是 OHLC 数据本身的一部分。"
        },
        {
            "type": "heading",
            "text": "什么是 K 线上影线和下影线？"
        },
        {
            "type": "paragraph",
            "text": "除了实体之外， K 线通常还会出现上下延伸的线段， 它们称为： 影线（Shadow）。"
        },
        {
            "type": "paragraph",
            "text": "上方的部分叫： 上影线。"
        },
        {
            "type": "paragraph",
            "text": "下方的部分叫： 下影线。"
        },
        {
            "type": "paragraph",
            "text": "它们分别帮助我们表达："
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "上影线连接实体与这个周期的最高价。",
                "下影线连接实体与这个周期的最低价。",
                "实体反映 Open 与 Close 的区间。"
            ]
        },
        {
            "type": "paragraph",
            "text": "所以，一根 K 线实际上是在视觉上同时表达："
        },
        {
            "type": "callout",
            "title": "Open + High + Low + Close",
            "content": "实体：Open ↔ Close 上影线：实体 ↔ High 下影线：Low ↔ 实体"
        },
        {
            "type": "heading",
            "text": "K 线如何表示价格范围？"
        },
        {
            "type": "paragraph",
            "text": "High 和 Low 共同决定了一根 K 线覆盖的价格范围。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "High = 105 Low = 98"
        },
        {
            "type": "paragraph",
            "text": "那么这一根 K 线覆盖的价格范围就是："
        },
        {
            "type": "paragraph",
            "text": "105 - 98 = 7"
        },
        {
            "type": "paragraph",
            "text": "如果 Open 和 Close 非常接近， 但 High 和 Low 差距很大， 那么 K 线可能表现为较小实体、较长影线。"
        },
        {
            "type": "paragraph",
            "text": "这说明： 价格在这个周期内曾经发生比较大的波动， 但最终收盘位置又回到了比较接近开盘价的位置。"
        },
        {
            "type": "paragraph",
            "text": "这里只是在解释数据结构， 并不意味着这种形态本身自动对应某一种未来走势。"
        },
        {
            "type": "heading",
            "text": "K 线为什么一定要有时间周期？"
        },
        {
            "type": "paragraph",
            "text": "一根 K 线不能脱离时间周期单独理解。"
        },
        {
            "type": "paragraph",
            "text": "同一只股票， 可以按照不同的时间长度生成不同的 K 线。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "1 分钟",
                    "text": "1M 每根 K 线描述约 1 分钟的价格变化。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "5 分钟",
                    "text": "5M 每根 K 线描述约 5 分钟的价格变化。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "日线",
                    "text": "1D 每根 K 线描述一个交易日。"
                }
            ]
        },
        {
            "type": "paragraph",
            "text": "因此："
        },
        {
            "type": "callout",
            "title": "K 线 = OHLC + 时间周期",
            "content": "K 线 = OHLC + 时间周期"
        },
        {
            "type": "paragraph",
            "text": "时间周期改变， K 线所描述的市场行为也会改变。"
        },
        {
            "type": "heading",
            "text": "同一天为什么可以有很多根 K 线？"
        },
        {
            "type": "paragraph",
            "text": "因为 K 线不是只能按照“天”来划分。"
        },
        {
            "type": "paragraph",
            "text": "如果使用 5 分钟周期， 一个交易日可以产生很多根 5 分钟 K 线。"
        },
        {
            "type": "paragraph",
            "text": "如果使用 60 分钟周期， 同一个交易日的 K 线数量就会减少。"
        },
        {
            "type": "paragraph",
            "text": "如果使用日线， 一个交易日通常对应一根日 K。"
        },
        {
            "type": "paragraph",
            "text": "所以："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "1 分钟 K 线 5 分钟 K 线 15 分钟 K 线 30 分钟 K 线 60 分钟 K 线 日线 周线 月线"
        },
        {
            "type": "paragraph",
            "text": "本质上都是对市场价格数据采用不同时间粒度进行聚合。"
        },
        {
            "type": "heading",
            "text": "K 线为什么经常和成交量放在一起？"
        },
        {
            "type": "paragraph",
            "text": "K 线主要描述价格变化， 而成交量描述这个时间周期内的成交规模。"
        },
        {
            "type": "paragraph",
            "text": "因此行情页面经常把："
        },
        {
            "type": "paragraph",
            "text": "K 线 + 成交量"
        },
        {
            "type": "paragraph",
            "text": "放在一起展示。"
        },
        {
            "type": "paragraph",
            "text": "例如一根日 K 可以有："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "Open：100 High：105 Low：98 Close：103 Volume：500000"
        },
        {
            "type": "paragraph",
            "text": "前四个字段描述价格， Volume 描述这个交易日的成交量。"
        },
        {
            "type": "paragraph",
            "text": "需要注意： 成交量并不是 OHLC 的一部分。 它是与 K 线时间周期对应的另一类行情数据。"
        },
        {
            "type": "heading",
            "text": "K 线和 Tick 数据有什么区别？"
        },
        {
            "type": "paragraph",
            "text": "在更底层的行情系统中， 市场会不断产生更加细粒度的数据。"
        },
        {
            "type": "paragraph",
            "text": "例如某个时间段内可能产生大量成交记录："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "10:00:01 → 100.10 10:00:02 → 100.20 10:00:03 → 100.15 10:00:04 → 100.30 10:00:05 → 100.25"
        },
        {
            "type": "paragraph",
            "text": "如果把这些更细粒度的成交数据按照一个时间周期进行聚合， 就可以得到对应的 OHLC 数据。"
        },
        {
            "type": "paragraph",
            "text": "因此可以粗略理解为："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "更细粒度的市场数据 ↓ 按时间周期聚合 ↓ OHLC K 线"
        },
        {
            "type": "paragraph",
            "text": "后面的课程会进一步讨论 Tick、 分钟行情以及不同周期的数据结构。"
        },
        {
            "type": "heading",
            "text": "K 线在数据系统中是什么？"
        },
        {
            "type": "paragraph",
            "text": "从程序和数据模型的角度看， K 线其实就是一条结构化的数据记录。"
        },
        {
            "type": "paragraph",
            "text": "一个基础的 K 线对象通常至少需要："
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "symbol：证券代码。",
                "timestamp：K 线对应的时间。",
                "open：开盘价。",
                "high：最高价。",
                "low：最低价。",
                "close：收盘价。",
                "volume：成交量。",
                "amount：成交额。"
            ]
        },
        {
            "type": "paragraph",
            "text": "如果再考虑不同 K 线周期， 通常还需要知道："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "interval = 1m / 5m / 15m / 30m / 60m / 1d / 1w / 1M"
        },
        {
            "type": "paragraph",
            "text": "这也是行情系统中 K 线数据模型的基础。"
        },
        {
            "type": "heading",
            "text": "一根 K 线的数据应该满足什么关系？"
        },
        {
            "type": "paragraph",
            "text": "一根正常的 K 线， 四个价格之间应该满足基本的数据关系。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "High ≥ Open High ≥ Close High ≥ Low Low ≤ Open Low ≤ Close Low ≤ High"
        },
        {
            "type": "paragraph",
            "text": "换句话说： High 应该是这个周期内最高的价格， Low 应该是这个周期内最低的价格。"
        },
        {
            "type": "paragraph",
            "text": "如果一个数据源返回："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "Open = 100 High = 98"
        },
        {
            "type": "paragraph",
            "text": "那么这条记录显然存在数据异常， 因为最高价不应该低于开盘价。"
        },
        {
            "type": "paragraph",
            "text": "因此在构建行情系统时， K 线数据通常需要经过基本的数据校验。"
        },
        {
            "type": "heading",
            "text": "K 线的时间应该如何理解？"
        },
        {
            "type": "paragraph",
            "text": "K 线时间是初学者非常容易混淆的地方。"
        },
        {
            "type": "paragraph",
            "text": "一根 K 线代表的是一个时间区间， 但数据接口中通常只会保存一个时间字段。"
        },
        {
            "type": "paragraph",
            "text": "例如一根 5 分钟 K 线可能对应："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "10:00:00 ～ 10:05:00"
        },
        {
            "type": "paragraph",
            "text": "那么接口可能使用："
        },
        {
            "type": "paragraph",
            "text": "10:00"
        },
        {
            "type": "paragraph",
            "text": "或："
        },
        {
            "type": "paragraph",
            "text": "10:05"
        },
        {
            "type": "paragraph",
            "text": "来代表这一根 K 线。"
        },
        {
            "type": "paragraph",
            "text": "不同数据源可能存在不同约定。 因此，在使用 K 线 API 时， 一定要确认时间字段代表的是： 周期开始时间、周期结束时间，还是其他时间定义。"
        },
        {
            "type": "heading",
            "text": "为什么同一份 K 线数据可以画出不同的图？"
        },
        {
            "type": "paragraph",
            "text": "因为 K 线数据本身和图表展示并不是同一个概念。"
        },
        {
            "type": "paragraph",
            "text": "数据层可能只是："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "timestamp open high low close volume"
        },
        {
            "type": "paragraph",
            "text": "前端则可以根据这些数据， 绘制成不同样式的 K 线图。"
        },
        {
            "type": "paragraph",
            "text": "因此："
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "K 线颜色属于展示方式。",
                "实体宽度属于展示方式。",
                "影线样式属于展示方式。",
                "网格线属于展示方式。",
                "坐标轴属于展示方式。"
            ]
        },
        {
            "type": "paragraph",
            "text": "真正的基础行情数据仍然是 OHLC 以及对应的时间信息。"
        },
        {
            "type": "heading",
            "text": "K 线和单个价格有什么区别？"
        },
        {
            "type": "paragraph",
            "text": "一个单独的价格只能告诉我们："
        },
        {
            "type": "paragraph",
            "text": "某一个时刻或某一次成交的价格是多少。"
        },
        {
            "type": "paragraph",
            "text": "而一根 K 线则可以描述一个时间周期中的价格范围。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "单个价格",
                    "text": "01 描述某个时间点或某次成交对应的价格。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "K 线",
                    "text": "02 描述一个时间周期中的开高低收。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "时间序列",
                    "text": "03 将多根 K 线连接起来，形成连续的历史价格数据。"
                }
            ]
        },
        {
            "type": "paragraph",
            "text": "所以 K 线的价值并不只是“画出来好看”， 而是把大量价格变化压缩成了一种容易存储、 查询、比较和可视化的数据结构。"
        },
        {
            "type": "heading",
            "text": "K 线学习中的常见误区"
        },
        {
            "type": "paragraph",
            "text": "刚开始接触 K 线时， 很容易出现几个典型误区。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "只看颜色",
                    "text": "01 K 线颜色只是视觉表达，核心仍然是 Open、High、Low、Close。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "忽略时间周期",
                    "text": "02 同样的 OHLC 数据，放在不同周期中代表完全不同的时间范围。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "一看到形态就下结论",
                    "text": "03 K 线首先是一种数据表达方式，形态分析需要更多数据和上下文。"
                }
            ]
        },
        {
            "type": "heading",
            "text": "如何阅读一根 K 线？"
        },
        {
            "type": "paragraph",
            "text": "如果现在给你一根 K 线， 不需要急着判断涨跌趋势， 可以先按照下面的顺序阅读。"
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "第一步：确认时间周期。 先知道这是一根 1 分钟、5 分钟、日线还是其他周期 K 线。",
                "第二步：看 Open。 找到这个周期开始时的价格。",
                "第三步：看 High。 找到这个周期曾经到达的最高价格。",
                "第四步：看 Low。 找到这个周期曾经到达的最低价格。",
                "第五步：看 Close。 找到这个周期结束时的价格。",
                "第六步：再看成交量。 了解这个时间周期内对应的成交规模。"
            ]
        },
        {
            "type": "callout",
            "title": "先读数据，再读图形。",
            "content": "这是理解 K 线最稳妥的方式。"
        },
        {
            "type": "heading",
            "text": "一根 K 线真正记录了什么？"
        },
        {
            "type": "paragraph",
            "text": "从数据角度看， 一根 K 线实际上是在回答四个问题："
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "从哪里开始？",
                    "text": "O Open 告诉我们这个周期开始时的价格。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "最高到哪里？",
                    "text": "H High 告诉我们这个周期内的最高价格。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "最低到哪里？",
                    "text": "L Low 告诉我们这个周期内的最低价格。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "最后在哪里？",
                    "text": "C Close 告诉我们这个周期结束时的价格。"
                }
            ]
        },
        {
            "type": "paragraph",
            "text": "所以："
        },
        {
            "type": "callout",
            "title": "K 线 = 一个时间周期内价格变化的高度概括",
            "content": "K 线 = 一个时间周期内价格变化的高度概括"
        },
        {
            "type": "paragraph",
            "text": "当大量 K 线按照时间顺序排列起来， 就形成了我们熟悉的股票 K 线图。"
        },
        {
            "type": "heading",
            "text": "本篇总结"
        },
        {
            "type": "paragraph",
            "text": "K 线并不是一种复杂的图形， 它首先是一种非常实用的行情数据表达方式。"
        },
        {
            "type": "paragraph",
            "text": "一根基础 K 线最核心的数据就是："
        },
        {
            "type": "callout",
            "title": "Open · High · Low · Close",
            "content": "Open · High · Low · Close"
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "Open 表示周期开始时的价格。",
                "High 表示周期内最高价格。",
                "Low 表示周期内最低价格。",
                "Close 表示周期结束时的价格。",
                "实体表示 Open 与 Close 之间的价格区间。",
                "影线连接实体与 High、Low。",
                "时间周期决定一根 K 线究竟描述多长时间。",
                "成交量可以与 K 线对应，用来描述同一周期内的成交规模。"
            ]
        },
        {
            "type": "paragraph",
            "text": "到这里， 我们已经从历史行情进一步理解了 K 线的基本数据结构。 下一步需要解决一个更实际的问题： 同一只股票为什么可以同时拥有 1 分钟、5 分钟、15 分钟、日线、周线等不同 K 线？"
        },
        {
            "type": "paragraph",
            "text": "这就进入下一篇： K 线周期与时间粒度。"
        }
    ]
};
export default sq_07_01;
