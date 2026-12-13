/* STOCK QUANT · 08 · 8.2 · 趋势分析工具 */
export const sq_08_02 = {
    "id": "migrated-article-moving_average",
    "title": "趋势分析工具",
    "description": "",
    "status": "published",
    "topics": [
        {
            "number": "8.2.1",
            "title": "趋势线、通道与斜率"
        },
        {
            "number": "8.2.2",
            "title": "简单移动平均线与指数移动平均线"
        },
        {
            "number": "8.2.3",
            "title": "均线排列、交叉与乖离率"
        },
        {
            "number": "8.2.4",
            "title": "MACD 与趋势动能"
        }
    ],
    "outcomes": [
        "能够准确解释趋势分析工具涉及的核心概念，并说明其适用边界。",
        "能够围绕趋势线、通道与斜率、简单移动平均线与指数移动平均线、均线排列、交叉与乖离率开展基础分析，并说明判断所依据的信息。",
        "能够将本节知识应用到股票研究或量化研究库的相关模块。"
    ],
    "sourceArticles": [
        "moving_average.html"
    ],
    "objectives": [],
    "content": [
        {
            "type": "heading",
            "text": "一、什么是移动平均线？"
        },
        {
            "type": "paragraph",
            "text": "移动平均线是股票技术分析中最基础、 也最常见的指标之一。 本篇从最简单的 MA 开始， 理解移动平均线的计算方法， 认识 MA5、MA10、MA20、MA60 分别代表什么， 并进一步学习均线的方向、 排列、交叉以及与股票价格之间的关系。"
        },
        {
            "type": "paragraph",
            "text": "移动平均线 简称 MA， 是股票技术分析中非常常见的一种指标。"
        },
        {
            "type": "paragraph",
            "text": "它的基本思想非常简单： 把过去一段时间的股票价格进行平均， 得到一条随着时间不断移动的平均价格曲线。"
        },
        {
            "type": "paragraph",
            "text": "例如， 如果我们计算最近 5 个交易日的平均收盘价， 就可以得到一个 MA5 数据。"
        },
        {
            "type": "callout",
            "title": "MA = Moving Average",
            "content": "中文通常称为： 移动平均线。"
        },
        {
            "type": "paragraph",
            "text": "之所以叫“移动平均”， 是因为每天都会有新的交易数据产生。"
        },
        {
            "type": "paragraph",
            "text": "当新的一天加入计算之后， 最早的一天数据就会被移出计算范围。"
        },
        {
            "type": "paragraph",
            "text": "因此，平均价格会随着时间不断向前移动。"
        },
        {
            "type": "callout",
            "title": "简单理解：",
            "content": "移动平均线就是把一段时间内的价格 “平滑”之后画出来的一条线。"
        },
        {
            "type": "heading",
            "text": "二、移动平均线是怎么计算的？"
        },
        {
            "type": "paragraph",
            "text": "最常见的移动平均线是 简单移动平均线， 英文是 SMA。"
        },
        {
            "type": "paragraph",
            "text": "它的计算方法非常简单： 把最近 N 个交易日的收盘价加起来， 再除以 N。"
        },
        {
            "type": "callout",
            "title": "MA(N) = 最近 N 个交易日收盘价之和 ÷ N",
            "content": "MA(N) = 最近 N 个交易日收盘价之和 ÷ N"
        },
        {
            "type": "paragraph",
            "text": "例如， 某股票最近 5 个交易日的收盘价分别为："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "第 1 天：10 元 第 2 天：11 元 第 3 天：12 元 第 4 天：11 元 第 5 天：11 元"
        },
        {
            "type": "paragraph",
            "text": "那么 MA5 就是："
        },
        {
            "type": "callout",
            "title": "11 元",
            "content": "MA5 = （10 + 11 + 12 + 11 + 11） ÷ 5 = 11 元"
        },
        {
            "type": "paragraph",
            "text": "所以这一天的 MA5 就是 11 元。"
        },
        {
            "type": "paragraph",
            "text": "第二天产生新的收盘价之后， MA5 会重新计算。"
        },
        {
            "type": "paragraph",
            "text": "这就是“移动平均”的含义。"
        },
        {
            "type": "heading",
            "text": "三、为什么会有 MA5、MA10、MA20、MA60？"
        },
        {
            "type": "paragraph",
            "text": "移动平均线最重要的参数就是 N。"
        },
        {
            "type": "paragraph",
            "text": "N 表示参与计算的交易日数量。"
        },
        {
            "type": "paragraph",
            "text": "因此："
        },
        {
            "type": "paragraph",
            "text": "不同周期的均线， 反映的是不同时间尺度下的平均价格。"
        },
        {
            "type": "paragraph",
            "text": "周期越短， 均线通常越容易受到最近价格变化的影响。"
        },
        {
            "type": "paragraph",
            "text": "周期越长， 均线通常越平滑， 对短期价格变化的反应也会更加缓慢。"
        },
        {
            "type": "callout",
            "title": "一个重要规律：",
            "content": "周期越短 → 对价格越敏感。 周期越长 → 越平滑、反应越慢。"
        },
        {
            "type": "heading",
            "text": "四、什么是 MA5？"
        },
        {
            "type": "paragraph",
            "text": "MA5 是最近 5 个交易日收盘价的平均值。"
        },
        {
            "type": "paragraph",
            "text": "因为只计算最近 5 个交易日， 所以 MA5 对最新价格的变化比较敏感。"
        },
        {
            "type": "paragraph",
            "text": "当股票连续上涨时， MA5 往往会比较快地向上移动。"
        },
        {
            "type": "paragraph",
            "text": "当股票连续下跌时， MA5 也会比较快地向下移动。"
        },
        {
            "type": "callout",
            "title": "MA5 的特点：",
            "content": "周期短、变化快、 对短期价格变化比较敏感。"
        },
        {
            "type": "paragraph",
            "text": "因此在很多行情软件中， MA5 经常被用来观察非常短期的价格趋势。"
        },
        {
            "type": "paragraph",
            "text": "但也正因为它比较敏感， MA5 更容易受到短期波动影响。"
        },
        {
            "type": "paragraph",
            "text": "如果股票价格只是短暂上涨几天， MA5 也可能迅速改变方向。"
        },
        {
            "type": "heading",
            "text": "五、什么是 MA10？"
        },
        {
            "type": "paragraph",
            "text": "MA10 是最近 10 个交易日收盘价的平均值。"
        },
        {
            "type": "paragraph",
            "text": "与 MA5 相比， MA10 的计算周期更长。"
        },
        {
            "type": "paragraph",
            "text": "因此它不会像 MA5 那样快速变化。"
        },
        {
            "type": "callout",
            "title": "MA10 的特点：",
            "content": "比 MA5 更平滑， 主要用于观察短期价格趋势。"
        },
        {
            "type": "paragraph",
            "text": "当 MA5 和 MA10 同时向上时， 可以看到短期价格趋势正在变得更加明显。"
        },
        {
            "type": "paragraph",
            "text": "但是仍然不能仅凭两条均线 判断股票未来一定上涨。"
        },
        {
            "type": "paragraph",
            "text": "均线本质上是对已经发生的价格数据进行计算， 它属于一种 滞后型指标。"
        },
        {
            "type": "heading",
            "text": "六、什么是 MA20？"
        },
        {
            "type": "paragraph",
            "text": "MA20 是最近 20 个交易日收盘价的平均值。"
        },
        {
            "type": "paragraph",
            "text": "如果按照每周大约 5 个交易日计算， 20 个交易日大约相当于一个月的交易时间。"
        },
        {
            "type": "paragraph",
            "text": "因此 MA20 经常被用于观察 中短期价格趋势。"
        },
        {
            "type": "callout",
            "title": "MA20：",
            "content": "最近约一个交易月的平均价格。"
        },
        {
            "type": "paragraph",
            "text": "当股票价格持续运行在 MA20 上方， 并且 MA20 本身持续向上时， 可以说明过去一段时间的平均价格正在上移。"
        },
        {
            "type": "paragraph",
            "text": "反过来， 如果股票价格持续低于 MA20， 同时 MA20 也不断向下， 则说明过去一段时间的平均价格正在下降。"
        },
        {
            "type": "paragraph",
            "text": "这里需要注意： 这只是对历史价格状态的描述， 并不是对未来价格的预测。"
        },
        {
            "type": "heading",
            "text": "七、什么是 MA60？"
        },
        {
            "type": "paragraph",
            "text": "MA60 是最近 60 个交易日收盘价的平均值。"
        },
        {
            "type": "paragraph",
            "text": "60 个交易日大约相当于三个交易月。"
        },
        {
            "type": "paragraph",
            "text": "相比 MA5、MA10 和 MA20， MA60 的变化更加缓慢。"
        },
        {
            "type": "callout",
            "title": "MA60 的特点：",
            "content": "周期较长， 对短期价格波动不那么敏感， 曲线通常更加平滑。"
        },
        {
            "type": "paragraph",
            "text": "因此， MA60 经常被用来观察 更长一些时间范围内的价格趋势。"
        },
        {
            "type": "paragraph",
            "text": "当股票长期上涨时， MA60 可能逐渐向上。"
        },
        {
            "type": "paragraph",
            "text": "当股票长期下跌时， MA60 可能逐渐向下。"
        },
        {
            "type": "paragraph",
            "text": "由于 MA60 反应比较慢， 它也不会因为一两天的价格波动 就发生特别明显的方向变化。"
        },
        {
            "type": "heading",
            "text": "八、MA5、MA10、MA20、MA60 有什么区别？"
        },
        {
            "type": "paragraph",
            "text": "把四条均线放在一起， 可以更加直观地理解不同时间周期的价格变化。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "MA5 5 日平均价格， 对短期价格变化最敏感。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "MA10 10 日平均价格， 观察短期趋势变化。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "MA20 20 日平均价格， 常用于观察中短期趋势。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "MA60 60 日平均价格， 更关注中期价格趋势。"
                }
            ]
        },
        {
            "type": "paragraph",
            "text": "可以把它们理解成四个不同长度的“价格滤镜”。"
        },
        {
            "type": "paragraph",
            "text": "MA5 看得更近， MA60 看得更远。"
        },
        {
            "type": "callout",
            "title": "MA5 → 短",
            "content": "MA5 → 短 MA10 → 短 MA20 → 中短 MA60 → 中期"
        },
        {
            "type": "heading",
            "text": "九、怎么看均线的方向？"
        },
        {
            "type": "paragraph",
            "text": "学习均线时， 第一个需要观察的并不是 “价格有没有碰到均线”， 而是： 均线本身正在往哪里走。"
        },
        {
            "type": "heading",
            "text": "1. 均线向上",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "如果一条均线从左向右逐渐向上， 说明这段时间的平均价格正在提高。"
        },
        {
            "type": "heading",
            "text": "2. 均线向下",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "如果均线从左向右逐渐向下， 说明这段时间的平均价格正在下降。"
        },
        {
            "type": "heading",
            "text": "3. 均线走平",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "如果均线长时间没有明显方向， 说明平均价格变化相对有限。"
        },
        {
            "type": "callout",
            "title": "看均线方向：",
            "content": "向上 → 平均价格在上移。 向下 → 平均价格在下移。 走平 → 平均价格变化较小。"
        },
        {
            "type": "heading",
            "text": "十、什么是均线排列？"
        },
        {
            "type": "paragraph",
            "text": "当我们同时观察 MA5、MA10、MA20、MA60 时， 可以进一步观察它们之间的相对位置。"
        },
        {
            "type": "paragraph",
            "text": "这就是所谓的 均线排列。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "MA5 ＞ MA10 ＞ MA20 ＞ MA60"
        },
        {
            "type": "paragraph",
            "text": "说明短周期平均价格位于长周期平均价格之上。"
        },
        {
            "type": "paragraph",
            "text": "如果同时这些均线整体向上， 技术分析中通常把这种状态称为： 多头排列。"
        },
        {
            "type": "paragraph",
            "text": "反过来："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "MA5 ＜ MA10 ＜ MA20 ＜ MA60"
        },
        {
            "type": "paragraph",
            "text": "如果这些均线整体向下， 技术分析中通常把这种状态称为： 空头排列。"
        },
        {
            "type": "callout",
            "title": "注意：",
            "content": "“多头排列”和“空头排列” 是对当前均线结构的描述， 并不意味着未来价格一定按照某个方向运行。"
        },
        {
            "type": "heading",
            "text": "十一、什么是多头排列？"
        },
        {
            "type": "paragraph",
            "text": "当短期均线位于长期均线之上， 并且多条均线整体向上时， 技术分析中常称为 多头排列。"
        },
        {
            "type": "paragraph",
            "text": "一个典型例子是："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "MA5 ＞ MA10 ＞ MA20 ＞ MA60"
        },
        {
            "type": "paragraph",
            "text": "同时："
        },
        {
            "type": "paragraph",
            "text": "这种结构说明不同时间周期的平均价格 正处于较为一致的上移状态。"
        },
        {
            "type": "paragraph",
            "text": "但需要注意， 多头排列是一个 当前价格结构， 而不是未来上涨的保证。"
        },
        {
            "type": "heading",
            "text": "十二、什么是空头排列？"
        },
        {
            "type": "paragraph",
            "text": "与多头排列相反， 当短期均线位于长期均线之下， 并且均线整体向下时， 技术分析中通常称为 空头排列。"
        },
        {
            "type": "paragraph",
            "text": "一个典型例子是："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "MA5 ＜ MA10 ＜ MA20 ＜ MA60"
        },
        {
            "type": "paragraph",
            "text": "如果同时："
        },
        {
            "type": "paragraph",
            "text": "就说明不同周期的平均价格 正处于较为一致的下移状态。"
        },
        {
            "type": "paragraph",
            "text": "同样， 这只是对当前价格结构的描述， 并不代表未来价格一定继续下跌。"
        },
        {
            "type": "heading",
            "text": "十三、什么是金叉？"
        },
        {
            "type": "paragraph",
            "text": "当一条短期均线从下方穿过一条长期均线， 技术分析中通常称为 金叉。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "MA5 从下方向上穿过 MA20"
        },
        {
            "type": "paragraph",
            "text": "可以称为 MA5 与 MA20 的金叉。"
        },
        {
            "type": "paragraph",
            "text": "金叉本质上描述的是： 两条均线之间的相对位置发生了变化。"
        },
        {
            "type": "paragraph",
            "text": "它经常被技术分析者用于观察 短期价格趋势是否发生变化。"
        },
        {
            "type": "callout",
            "title": "金叉 ≠ 必然上涨",
            "content": "均线本身是根据历史价格计算出来的， 金叉也是历史价格变化形成的结果。 因此金叉不能单独作为未来价格走势的保证。"
        },
        {
            "type": "heading",
            "text": "十四、什么是死叉？"
        },
        {
            "type": "paragraph",
            "text": "当一条短期均线从上方向下穿过一条长期均线， 技术分析中通常称为 死叉。"
        },
        {
            "type": "paragraph",
            "text": "例如："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "MA5 从上方向下穿过 MA20"
        },
        {
            "type": "paragraph",
            "text": "可以称为 MA5 与 MA20 的死叉。"
        },
        {
            "type": "paragraph",
            "text": "与金叉一样， 死叉描述的是两条均线相对位置的变化。"
        },
        {
            "type": "paragraph",
            "text": "它可以用于观察历史价格趋势是否出现变化， 但同样属于滞后信息。"
        },
        {
            "type": "callout",
            "title": "死叉 ≠ 必然下跌",
            "content": "死叉形成以后， 股票未来可能继续下跌， 也可能重新上涨。 单独依靠一次均线交叉， 无法完整描述股票未来走势。"
        },
        {
            "type": "heading",
            "text": "十五、股票价格和均线是什么关系？"
        },
        {
            "type": "paragraph",
            "text": "除了观察均线之间的关系， 我们还可以观察： 当前股票价格位于均线的什么位置。"
        },
        {
            "type": "heading",
            "text": "1. 股价在均线上方",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "如果当前价格高于 MA20， 说明当前价格高于最近 20 个交易日的平均收盘价格。"
        },
        {
            "type": "heading",
            "text": "2. 股价在均线下方",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "如果当前价格低于 MA20， 说明当前价格低于最近 20 个交易日的平均收盘价格。"
        },
        {
            "type": "heading",
            "text": "3. 股价与均线交叉",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "当股票价格从下方突破均线， 或者从上方跌破均线， 也会形成值得观察的价格结构变化。"
        },
        {
            "type": "callout",
            "title": "需要记住：",
            "content": "股价在均线上方， 只是说明当前价格高于某段时间的平均价格。 它并不能直接说明股票估值高低。"
        },
        {
            "type": "heading",
            "text": "十六、均线为什么经常被用来观察支撑和压力？"
        },
        {
            "type": "paragraph",
            "text": "在技术分析中， 很多人会观察股票价格与 MA20、MA60 等均线之间的关系。"
        },
        {
            "type": "paragraph",
            "text": "当价格上涨以后回落， 如果价格在某条均线附近获得支撑， 那么这条均线可能被观察为一个 潜在支撑位置。"
        },
        {
            "type": "paragraph",
            "text": "相反， 如果价格上涨到某条均线附近以后反复受阻， 那么这条均线可能被观察为一个 潜在压力位置。"
        },
        {
            "type": "callout",
            "title": "支撑和压力不是固定不变的。",
            "content": "均线会随着新的价格数据不断变化， 股票的价格结构也会不断变化。"
        },
        {
            "type": "paragraph",
            "text": "因此不能简单理解为： “跌到 MA20 就一定反弹”， 或者 “碰到 MA60 就一定下跌”。"
        },
        {
            "type": "paragraph",
            "text": "均线更适合作为观察价格结构的参考工具。"
        },
        {
            "type": "heading",
            "text": "十七、为什么说均线是滞后指标？"
        },
        {
            "type": "paragraph",
            "text": "这是理解移动平均线非常重要的一点。"
        },
        {
            "type": "paragraph",
            "text": "因为 MA 是根据 已经发生的历史价格 计算出来的。"
        },
        {
            "type": "paragraph",
            "text": "股票价格今天突然上涨， 均线不会立即同步上涨到相同幅度。"
        },
        {
            "type": "paragraph",
            "text": "它需要随着新的价格数据不断进入计算， 才会逐渐改变。"
        },
        {
            "type": "callout",
            "title": "举个简单例子：",
            "content": "如果一只股票突然从 20 元上涨到 30 元， MA60 仍然包含过去大量低于 30 元的历史价格。 因此 MA60 不会瞬间变成 30 元。"
        },
        {
            "type": "paragraph",
            "text": "这就是均线的 滞后性。"
        },
        {
            "type": "paragraph",
            "text": "也正因为如此， 均线既能够过滤部分短期噪声， 同时也不可能完美地提前预测价格变化。"
        },
        {
            "type": "heading",
            "text": "十八、用一组数据理解 MA5"
        },
        {
            "type": "paragraph",
            "text": "假设某股票最近 5 个交易日的收盘价如下："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "第 1 天：10 元 第 2 天：10.5 元 第 3 天：11 元 第 4 天：11.5 元 第 5 天：12 元"
        },
        {
            "type": "paragraph",
            "text": "那么第 5 天的 MA5 为："
        },
        {
            "type": "callout",
            "title": "11 元",
            "content": "MA5 = （10 + 10.5 + 11 + 11.5 + 12） ÷ 5 = 11 元"
        },
        {
            "type": "paragraph",
            "text": "当前价格为 12 元， 高于 MA5 的 11 元。"
        },
        {
            "type": "paragraph",
            "text": "如果接下来第 6 天收盘价变成 13 元， 那么计算 MA5 时， 第 1 天的 10 元会被移出计算范围。"
        },
        {
            "type": "callout",
            "title": "11.6 元",
            "content": "新的 MA5 = （10.5 + 11 + 11.5 + 12 + 13） ÷ 5 = 11.6 元"
        },
        {
            "type": "paragraph",
            "text": "可以看到， 随着新的价格进入计算范围， MA5 也发生了变化。"
        },
        {
            "type": "paragraph",
            "text": "这就是移动平均线不断“移动”的过程。"
        },
        {
            "type": "heading",
            "text": "十九、如何完整阅读 MA5、MA10、MA20、MA60？"
        },
        {
            "type": "paragraph",
            "text": "当一张 K 线图同时显示四条均线时， 可以按照几个步骤进行观察。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "第一步：看均线方向 观察 MA5、MA10、MA20、MA60 是向上、向下还是走平。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "第二步：看均线位置 观察短期均线和长期均线之间 谁在上面、谁在下面。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "第三步：看均线排列 判断是否形成较明显的多头或空头排列。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "第四步：看均线交叉 观察 MA5、MA10、MA20 等 是否出现交叉。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "第五步：看股价位置 判断当前价格位于哪些均线之上或之下。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "第六步：结合 K 线 不要孤立观察均线， 还需要结合价格走势和成交量。"
                }
            ]
        },
        {
            "type": "heading",
            "text": "二十、学习均线时最容易出现哪些误区？"
        },
        {
            "type": "heading",
            "text": "1. 认为金叉一定上涨",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "金叉只是两条均线发生相对位置变化， 并不能保证未来价格一定上涨。"
        },
        {
            "type": "heading",
            "text": "2. 认为死叉一定下跌",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "死叉同样只是历史价格形成的一种结构， 并不是未来价格变化的确定结果。"
        },
        {
            "type": "heading",
            "text": "3. 认为 MA20 就一定代表一个月",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "MA20 是 20 个交易日的平均价格， 不能简单等同于自然月。"
        },
        {
            "type": "heading",
            "text": "4. 认为均线越长越准确",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "不同周期的均线只是观察不同时间尺度的价格变化。"
        },
        {
            "type": "paragraph",
            "text": "长周期均线更加平滑， 但同时反应也更加缓慢。"
        },
        {
            "type": "heading",
            "text": "5. 只看均线，不看价格",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "均线本身就是从价格计算出来的。"
        },
        {
            "type": "paragraph",
            "text": "如果脱离股票实际价格， 单独研究几条均线， 很容易忽略真正的市场变化。"
        },
        {
            "type": "callout",
            "title": "正确理解：",
            "content": "均线是观察价格趋势和价格结构的工具， 而不是预测未来价格的“答案”。"
        },
        {
            "type": "heading",
            "text": "二十一、为什么要同时观察多条均线？"
        },
        {
            "type": "paragraph",
            "text": "如果只看 MA5， 我们主要看到的是短期价格变化。"
        },
        {
            "type": "paragraph",
            "text": "如果只看 MA60， 我们看到的则是更加平滑的中期价格变化。"
        },
        {
            "type": "paragraph",
            "text": "把它们放在一起， 就可以同时观察不同时间尺度。"
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "MA5 → 最近价格变化 MA10 → 短期趋势 MA20 → 中短期趋势 MA60 → 中期趋势"
        },
        {
            "type": "paragraph",
            "text": "例如： 如果 MA5 开始向下， 但 MA60 仍然保持向上， 那么可以理解为： 短期价格出现变化， 但较长周期的平均价格还没有发生明显改变。"
        },
        {
            "type": "paragraph",
            "text": "这就是多周期观察的意义。"
        },
        {
            "type": "paragraph",
            "text": "它可以帮助我们避免只根据几天的价格变化 就对更长周期的趋势作出简单判断。"
        },
        {
            "type": "heading",
            "text": "二十二、均线为什么还需要结合成交量？"
        },
        {
            "type": "paragraph",
            "text": "均线主要来自价格数据， 它告诉我们价格本身发生了什么变化。"
        },
        {
            "type": "paragraph",
            "text": "但是股票价格变化的同时， 市场中的成交情况也非常重要。"
        },
        {
            "type": "paragraph",
            "text": "因此在实际技术分析中， 经常会把均线和成交量结合起来观察。"
        },
        {
            "type": "callout",
            "title": "观察价格趋势。",
            "content": "均线： 观察价格趋势。 成交量： 观察交易活跃程度。"
        },
        {
            "type": "paragraph",
            "text": "例如， 股票价格向上突破某条均线时， 可以进一步观察成交量是否同时出现明显变化。"
        },
        {
            "type": "paragraph",
            "text": "这比只看一条均线更加完整。"
        },
        {
            "type": "paragraph",
            "text": "当然， 成交量同样不能单独预测未来价格。"
        },
        {
            "type": "heading",
            "text": "二十三、在 STOCK LAB 中如何使用移动平均线？"
        },
        {
            "type": "paragraph",
            "text": "在股票研究系统中， 移动平均线不仅可以显示在 K 线图上， 还可以作为后续量化分析的数据基础。"
        },
        {
            "type": "paragraph",
            "text": "例如， 对一只股票的历史 K 线数据进行计算， 可以得到："
        },
        {
            "type": "paragraph",
            "text": "然后进一步计算："
        },
        {
            "type": "paragraph",
            "text": "这些数据可以进一步用于股票筛选、 技术指标展示和策略研究。"
        },
        {
            "type": "callout",
            "title": "从数据角度理解：",
            "content": "MA 本质上不是神秘的预测指标， 而是从历史 K 线数据计算出来的一组时间序列数据。"
        },
        {
            "type": "paragraph",
            "text": "这也是学习技术指标时非常重要的思维方式： 先理解数据如何计算， 再理解指标如何使用。"
        },
        {
            "type": "heading",
            "text": "二十四、用一个完整例子理解四条均线"
        },
        {
            "type": "paragraph",
            "text": "假设某股票当前的均线数据如下："
        },
        {
            "type": "callout",
            "title": "120 元",
            "content": "当前价格： 120 元 MA5： 116 元 MA10： 113 元 MA20： 108 元 MA60： 100 元"
        },
        {
            "type": "paragraph",
            "text": "首先观察均线之间的位置："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "MA5 ＞ MA10 ＞ MA20 ＞ MA60"
        },
        {
            "type": "paragraph",
            "text": "说明短周期平均价格高于长周期平均价格。"
        },
        {
            "type": "paragraph",
            "text": "再看当前价格："
        },
        {
            "type": "callout",
            "title": "重点提示",
            "content": "当前价格 120 元 ＞ MA5 116 元"
        },
        {
            "type": "paragraph",
            "text": "说明当前价格高于四条均线。"
        },
        {
            "type": "paragraph",
            "text": "如果进一步发现： MA5、MA10、MA20、MA60 都在向上移动， 那么从均线结构角度看， 当前属于较明显的上行排列状态。"
        },
        {
            "type": "paragraph",
            "text": "但是到这里仍然不能简单得出： “股票未来一定上涨。”"
        },
        {
            "type": "callout",
            "title": "我们真正得到的信息是：",
            "content": "当前价格高于多个历史平均价格， 并且不同时间周期的平均价格之间 形成了向上的排列结构。"
        },
        {
            "type": "paragraph",
            "text": "如果要进一步研究， 还需要继续观察 K 线、 成交量、波动率、基本面和其他市场数据。"
        },
        {
            "type": "heading",
            "text": "二十五、本篇总结"
        },
        {
            "type": "paragraph",
            "text": "移动平均线的核心其实非常简单： 用一段时间的平均价格， 对股票价格进行平滑。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "MA5 5 个交易日平均价格， 对短期变化更加敏感。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "MA10 10 个交易日平均价格， 用于观察短期趋势。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "MA20 20 个交易日平均价格， 常用于观察中短期趋势。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "",
                    "text": "MA60 60 个交易日平均价格， 更关注中期价格趋势。"
                }
            ]
        },
        {
            "type": "paragraph",
            "text": "学习均线时， 最重要的是掌握下面几个概念："
        },
        {
            "type": "paragraph",
            "text": "还需要特别记住三个区别："
        },
        {
            "type": "paragraph",
            "text": "当你能够在 K 线图上看懂 MA5、MA10、MA20、MA60， 并能够解释它们为什么处于当前的位置， 就完成了技术分析中非常重要的基础一步。"
        },
        {
            "type": "callout",
            "title": "技术分析 · 均线基础",
            "content": "MA5、MA10、MA20、MA60 是认识股票趋势和价格结构的基础工具。 下一步可以继续学习： K 线形态、成交量、 MACD、RSI、布林带等技术指标。"
        }
    ]
};
export default sq_08_02;
