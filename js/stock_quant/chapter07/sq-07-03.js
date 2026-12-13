/* STOCK QUANT · 07 · 7.3 · 成交量与成交额 */
export const sq_07_03 = {
    "id": "migrated-article-price_volume",
    "title": "成交量与成交额",
    "description": "",
    "status": "published",
    "topics": [
        {
            "number": "7.3.1",
            "title": "成交量的定义与统计口径"
        },
        {
            "number": "7.3.2",
            "title": "放量、缩量与量能变化"
        },
        {
            "number": "7.3.3",
            "title": "量价配合与量价背离"
        },
        {
            "number": "7.3.4",
            "title": "换手率与筹码交换"
        }
    ],
    "outcomes": [
        "能够准确解释成交量与成交额涉及的核心概念，并说明其适用边界。",
        "能够围绕成交量的定义与统计口径、放量、缩量与量能变化、量价配合与量价背离开展基础分析，并说明判断所依据的信息。",
        "能够将本节知识应用到股票研究或量化研究库的相关模块。"
    ],
    "sourceArticles": [
        "price_volume.html"
    ],
    "objectives": [],
    "content": [
        {
            "type": "heading",
            "text": "这篇文章学什么？"
        },
        {
            "type": "paragraph",
            "text": "成交量是技术分析中最基础的市场数据之一。 单独观察价格，只能看到价格发生了什么； 将价格与成交量结合起来，则可以进一步观察市场交易活动的变化。 本课程将从成交量、成交额开始， 逐步理解放量、缩量、量价关系以及成交量与趋势之间的关系。"
        },
        {
            "type": "paragraph",
            "text": "K 线告诉我们价格如何变化， 而成交量则记录了一段时间内市场发生了多少交易。 两者结合起来，是观察价格趋势和市场交易状态的重要方法。"
        },
        {
            "type": "paragraph",
            "text": "例如，一只股票连续上涨时， 我们不仅可以观察价格上涨了多少， 还可以进一步观察上涨过程中成交量是否同步增加。 同样，一次价格突破是否伴随着明显的成交量变化， 也可以成为分析价格行为时需要关注的信息。"
        },
        {
            "type": "callout",
            "title": "核心原则",
            "content": "成交量不能脱离价格单独分析。 “放量”本身并不自动代表上涨， “缩量”也不自动代表下跌。 真正需要观察的是 价格方向 + 成交量变化 + 所处位置 + 趋势结构 。"
        },
        {
            "type": "heading",
            "text": "第一阶段：认识成交量"
        },
        {
            "type": "paragraph",
            "text": "在分析量价关系之前， 首先需要知道成交量究竟表示什么， 以及它和成交额有什么区别。"
        },
        {
            "type": "paragraph",
            "text": "CONCEPT 01"
        },
        {
            "type": "heading",
            "text": "什么是成交量？",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "理解市场到底成交了多少。"
        },
        {
            "type": "paragraph",
            "text": "01"
        },
        {
            "type": "heading",
            "text": "成交量的含义",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "成交量表示某一个时间周期内完成交易的数量。 在股票市场中，通常以股票成交股数作为成交量指标。 不同 K 线周期对应不同时间范围内的成交量。"
        },
        {
            "type": "paragraph",
            "text": "CONCEPT 02"
        },
        {
            "type": "heading",
            "text": "成交量与成交额",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "区分交易数量与交易金额。"
        },
        {
            "type": "paragraph",
            "text": "02"
        },
        {
            "type": "heading",
            "text": "Volume 与 Turnover",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "成交量描述成交数量， 成交额描述这些交易对应的金额。 两者结合可以帮助我们从不同角度理解市场交易活动。"
        },
        {
            "type": "paragraph",
            "text": "CONCEPT 03"
        },
        {
            "type": "heading",
            "text": "不同周期的成交量",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "理解分钟、日线和周线成交量。"
        },
        {
            "type": "paragraph",
            "text": "03"
        },
        {
            "type": "heading",
            "text": "M5、M15、60m、日线与周线",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "5 分钟、15 分钟、60 分钟、日线和周线， 每个周期对应不同时间范围的成交量。 不同周期不能直接进行简单比较， 应当结合对应周期的价格结构进行观察。"
        },
        {
            "type": "heading",
            "text": "第二阶段：放量与缩量"
        },
        {
            "type": "paragraph",
            "text": "当成交量发生明显变化时， 我们通常会使用“放量”和“缩量”描述这种变化。 但判断放量或缩量不能只看某一根 K 线， 更需要与前期成交量进行比较。"
        },
        {
            "type": "paragraph",
            "text": "CONCEPT 04"
        },
        {
            "type": "heading",
            "text": "放量",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "观察成交活动明显增加。"
        },
        {
            "type": "paragraph",
            "text": "04"
        },
        {
            "type": "heading",
            "text": "什么是放量？",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "当某个周期的成交量明显高于近期正常水平， 可以称为放量。 放量说明该时间段内的交易活动更加活跃， 但仅凭放量本身无法确定价格未来方向。"
        },
        {
            "type": "paragraph",
            "text": "CONCEPT 05"
        },
        {
            "type": "heading",
            "text": "缩量",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "观察市场交易活动减少。"
        },
        {
            "type": "paragraph",
            "text": "05"
        },
        {
            "type": "heading",
            "text": "什么是缩量？",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "当某个周期的成交量明显低于近期正常水平， 可以称为缩量。 缩量可能出现在上涨、下跌或者横盘整理阶段， 因此需要结合价格方向和市场位置进行判断。"
        },
        {
            "type": "paragraph",
            "text": "CONCEPT 06"
        },
        {
            "type": "heading",
            "text": "如何判断放量与缩量？",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "用近期成交量建立比较基准。"
        },
        {
            "type": "paragraph",
            "text": "06"
        },
        {
            "type": "heading",
            "text": "成交量与均量",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "判断成交量变化时， 可以将当前成交量与过去若干周期的平均成交量进行比较。 例如观察 5 日、10 日或 20 日成交量均值， 从而判断当前交易活动是否明显偏离近期水平。"
        },
        {
            "type": "heading",
            "text": "第三阶段：量价关系"
        },
        {
            "type": "paragraph",
            "text": "成交量真正有意义的地方， 并不是简单判断“量大还是量小”， 而是观察成交量变化与价格变化之间的关系。"
        },
        {
            "type": "paragraph",
            "text": "PATTERN 01"
        },
        {
            "type": "heading",
            "text": "上涨与放量",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "观察上涨过程中交易活动的变化。"
        },
        {
            "type": "paragraph",
            "text": "07"
        },
        {
            "type": "heading",
            "text": "上涨放量",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "当价格上涨的同时成交量明显增加， 可以观察为上涨放量。 这种组合说明上涨期间交易活动较为活跃， 但仍需要结合趋势位置、价格结构以及后续走势判断。"
        },
        {
            "type": "paragraph",
            "text": "PATTERN 02"
        },
        {
            "type": "heading",
            "text": "下跌与放量",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "观察下跌过程中的成交活动。"
        },
        {
            "type": "paragraph",
            "text": "08"
        },
        {
            "type": "heading",
            "text": "下跌放量",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "当价格下跌同时成交量明显增加， 可以观察为下跌放量。 这种情况表示下跌期间交易活动较为活跃， 但不能仅凭成交量判断后续一定继续下跌。"
        },
        {
            "type": "paragraph",
            "text": "PATTERN 03"
        },
        {
            "type": "heading",
            "text": "缩量上涨与缩量下跌",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "理解低成交量环境中的价格变化。"
        },
        {
            "type": "paragraph",
            "text": "09"
        },
        {
            "type": "heading",
            "text": "缩量上涨与缩量下跌",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "价格上涨或下跌并不一定伴随成交量增加。 缩量上涨可能出现在交易活动较低的上涨阶段， 缩量下跌也可能出现在交易活动减少的调整阶段。 需要结合趋势和价格位置进行分析。"
        },
        {
            "type": "paragraph",
            "text": "PATTERN 04"
        },
        {
            "type": "heading",
            "text": "量价背离",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "观察价格与成交量是否同步。"
        },
        {
            "type": "paragraph",
            "text": "10"
        },
        {
            "type": "heading",
            "text": "价格创新高与成交量变化",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "当价格继续创出新高或新低， 而成交量没有同步出现相应变化时， 可以将这种现象作为量价关系中的观察对象。 量价背离不是单独的买卖信号，需要结合其他信息分析。"
        },
        {
            "type": "heading",
            "text": "第四阶段：成交量与趋势"
        },
        {
            "type": "paragraph",
            "text": "成交量需要放回价格趋势中观察。 同样的成交量变化， 出现在上涨初期、趋势中段、长期横盘或者高位区域， 所代表的市场状态可能并不相同。"
        },
        {
            "type": "paragraph",
            "text": "TREND 01"
        },
        {
            "type": "heading",
            "text": "趋势中的成交量",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "结合趋势判断量价变化。"
        },
        {
            "type": "paragraph",
            "text": "11"
        },
        {
            "type": "heading",
            "text": "上升趋势、下降趋势与横盘",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "在上升趋势、下降趋势和横盘整理中， 成交量可能呈现不同的变化方式。 因此分析成交量时， 应首先确认价格当前所处的趋势环境。"
        },
        {
            "type": "paragraph",
            "text": "TREND 02"
        },
        {
            "type": "heading",
            "text": "突破与成交量",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "观察价格突破时的交易活动。"
        },
        {
            "type": "paragraph",
            "text": "12"
        },
        {
            "type": "heading",
            "text": "突破、成交量与价格确认",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "当价格突破前期高点、低点或整理区间时， 可以同时观察成交量是否发生明显变化。 成交量可以作为突破分析中的辅助信息， 但不能单独决定突破是否有效。"
        },
        {
            "type": "paragraph",
            "text": "TREND 03"
        },
        {
            "type": "heading",
            "text": "高位与低位成交量",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "将成交量放回价格位置中观察。"
        },
        {
            "type": "paragraph",
            "text": "13"
        },
        {
            "type": "heading",
            "text": "不同价格位置的放量",
            "numbering": false
        },
        {
            "type": "paragraph",
            "text": "同样一次放量， 出现在长期低位、趋势中段或高位区域， 所代表的市场背景并不相同。 因此成交量分析不能脱离价格位置和历史走势。"
        },
        {
            "type": "heading",
            "text": "如何在 K 线中观察成交量？"
        },
        {
            "type": "paragraph",
            "text": "在 STOCK LAB 的 K 线页面中， 成交量通常位于价格 K 线下方。 每一根成交量柱对应一个价格周期。 例如选择日线时， 每一根成交量柱代表对应交易日的成交量。"
        },
        {
            "type": "paragraph",
            "text": "如果切换到 M5， 每根成交量柱则对应一个 5 分钟周期。 因此分析成交量时， 首先要确认当前 K 线周期。"
        },
        {
            "type": "callout",
            "title": "一个简单的观察流程",
            "content": "① 先看当前 K 线周期。 ② 再观察价格当前处于上涨、下跌还是横盘。 ③ 对比最近一段时间的成交量。 ④ 判断当前属于放量还是缩量。 ⑤ 最后结合价格位置和 K 线形态进行分析。"
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "先看价格",
                    "text": "01 先确定价格方向和趋势， 不要看到成交量变化就立即下结论。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "再看成交量",
                    "text": "02 将当前成交量与近期成交量进行比较， 判断交易活动是否明显增加或减少。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "最后看位置",
                    "text": "03 同样的放量或缩量， 出现在不同价格位置时需要结合不同背景理解。"
                }
            ]
        },
        {
            "type": "concepts",
            "items": [
                {
                    "title": "多周期验证",
                    "text": "04 必要时同时观察更高周期， 避免仅根据单个短周期 K 线作出判断。"
                }
            ]
        },
        {
            "type": "heading",
            "text": "成交量分析中的常见误区"
        },
        {
            "type": "checklist",
            "title": "学习检查",
            "items": [
                "放量不等于上涨。",
                "缩量不等于下跌。",
                "一根 K 线的成交量不能代表完整趋势。",
                "不同时间周期的成交量不能简单横向比较。",
                "成交量需要结合价格方向一起观察。",
                "成交量需要结合价格所处的位置进行分析。",
                "单独一个成交量指标不能构成完整的技术分析体系。",
                "历史上的量价关系不能保证未来出现完全相同的结果。"
            ]
        },
        {
            "type": "heading",
            "text": "总结：把成交量放回价格中理解"
        },
        {
            "type": "paragraph",
            "text": "成交量本身只是市场交易活动的一项数据。 真正有价值的地方，是把它与价格、趋势和时间周期结合起来。"
        },
        {
            "type": "paragraph",
            "text": "一个比较完整的观察顺序可以概括为： 价格 → 趋势 → 成交量 → 价格位置 → 多周期 。"
        },
        {
            "type": "paragraph",
            "text": "例如，当股票出现明显上涨时， 可以进一步观察上涨过程中成交量是否明显增加； 当价格突破重要位置时， 可以观察突破期间的成交量变化； 当价格持续创新高时， 也可以观察成交量是否同步发生变化。"
        },
        {
            "type": "callout",
            "title": "记住",
            "content": "成交量更适合作为技术分析中的 辅助证据 ， 而不是单独使用的买卖信号。 下一步可以继续学习移动平均线， 将成交量与趋势、均线结合起来观察。"
        },
        {
            "type": "heading",
            "text": "学完以后，你应该能够回答这些问题"
        },
        {
            "type": "checklist",
            "title": "学习检查",
            "items": [
                "我知道成交量和成交额分别表示什么。",
                "我知道 M5、M15、60m、日线和周线成交量分别代表什么。",
                "我能够通过近期数据判断放量和缩量。",
                "我能够区分上涨放量、下跌放量和缩量整理。",
                "我知道为什么成交量不能脱离价格单独分析。",
                "我能够观察突破过程中的成交量变化。",
                "我知道价格位置为什么会影响量价关系的理解。",
                "我能够在 STOCK LAB K 线页面中找到并观察成交量。"
            ]
        }
    ]
};
export default sq_07_03;
