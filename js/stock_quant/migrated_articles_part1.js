// Generated from original stock research articles; lesson content uses native shared-reader blocks only.
export const migratedArticlesPart1=[
  {
    "group": "technical-analysis",
    "file": "backtest.html",
    "title": "backtest",
    "sections": [
      {
        "id": "backtest-1-什么是技术分析-1",
        "title": "1. 什么是技术分析",
        "content": [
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
            "text": "技术分析研究的核心问题"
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
            "text": "技术分析的三个核心维度"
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
          }
        ]
      },
      {
        "id": "backtest-2-k-线与价格行为-2",
        "title": "2. K 线与价格行为",
        "content": [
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
            "text": "阳线与阴线"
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
            "text": "K 线应该怎么看？"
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
          }
        ]
      },
      {
        "id": "backtest-3-趋势分析-3",
        "title": "3. 趋势分析",
        "content": [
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
            "text": "为什么趋势如此重要？"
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
          }
        ]
      },
      {
        "id": "backtest-4-移动平均线-ma-4",
        "title": "4. 移动平均线 MA",
        "content": [
          {
            "type": "paragraph",
            "text": "移动平均线（Moving Average，MA）是最基础也是最重要的技术指标之一。"
          },
          {
            "type": "paragraph",
            "text": "它通过计算一定周期内的平均价格， 将短期价格波动进行平滑，从而帮助投资者观察市场趋势。"
          },
          {
            "type": "heading",
            "text": "4.1 简单移动平均线 SMA"
          },
          {
            "type": "paragraph",
            "text": "最常见的移动平均线是简单移动平均线。"
          },
          {
            "type": "formula",
            "text": "MA(n) = （最近 n 个交易日收盘价之和） ÷ n"
          },
          {
            "type": "paragraph",
            "text": "例如 MA20，就是最近 20 个交易日收盘价的平均值。"
          },
          {
            "type": "heading",
            "text": "4.2 常见均线"
          },
          {
            "type": "paragraph",
            "text": "均线｜常见用途｜特征"
          },
          {
            "type": "paragraph",
            "text": "MA5｜短期趋势｜对价格变化非常敏感"
          },
          {
            "type": "paragraph",
            "text": "MA10｜短期趋势｜比 MA5 更平滑"
          },
          {
            "type": "paragraph",
            "text": "MA20｜短中期趋势｜常用于观察一个月左右的交易趋势"
          },
          {
            "type": "paragraph",
            "text": "MA60｜中期趋势｜常用于判断中期趋势"
          },
          {
            "type": "paragraph",
            "text": "MA120｜中长期趋势｜对短期波动不敏感"
          },
          {
            "type": "paragraph",
            "text": "MA250｜长期趋势｜常被视为年度级别趋势参考"
          },
          {
            "type": "heading",
            "text": "4.3 均线怎么看？"
          },
          {
            "type": "paragraph",
            "text": "观察均线时，可以重点关注三个方面："
          },
          {
            "type": "list",
            "ordered": true,
            "items": [
              "股价与均线的位置关系",
              "均线本身的方向",
              "不同周期均线之间的关系"
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "股价站上均线 如果股价从均线下方重新站上均线， 说明短期价格重新获得一定支撑。"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "均线向上 如果 MA20、MA60 等中期均线持续向上， 通常说明对应周期的价格趋势偏强。"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "均线多头排列 例如短期均线位于中期均线上方， 中期均线又位于长期均线上方， 并且各条均线同时向上， 可以认为市场处于较明显的多头结构。"
              }
            ]
          },
          {
            "type": "heading",
            "text": "4.4 金叉与死叉"
          },
          {
            "type": "paragraph",
            "text": "当短期均线向上穿越长期均线时， 通常称为“金叉”； 当短期均线向下穿越长期均线时， 通常称为“死叉”。"
          },
          {
            "type": "paragraph",
            "text": "但是，金叉和死叉并不是独立的买卖信号。 因为均线本身具有滞后性， 趋势发生之后均线才会逐渐发生变化。"
          },
          {
            "type": "callout",
            "title": "注意：",
            "content": "注意： 越短周期的均线越敏感，但假信号越多； 越长周期的均线越稳定，但反应越慢。 实际使用时需要在灵敏度和稳定性之间进行平衡。"
          }
        ]
      },
      {
        "id": "backtest-5-macd-5",
        "title": "5. MACD",
        "content": [
          {
            "type": "paragraph",
            "text": "MACD（Moving Average Convergence Divergence） 是最常用的趋势与动能指标之一。"
          },
          {
            "type": "paragraph",
            "text": "MACD 的核心思想是： 通过比较不同周期指数移动平均线之间的关系， 判断市场趋势和动能变化。"
          },
          {
            "type": "heading",
            "text": "5.1 MACD 的三个核心组成"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "DIF：快线",
              "DEA：慢线，也称 Signal",
              "MACD Histogram：柱状图"
            ]
          },
          {
            "type": "heading",
            "text": "5.2 DIF"
          },
          {
            "type": "formula",
            "text": "DIF = EMA(12) - EMA(26)"
          },
          {
            "type": "paragraph",
            "text": "EMA 是指数移动平均线。 与简单移动平均线相比，EMA 对近期价格给予更高权重。"
          },
          {
            "type": "heading",
            "text": "5.3 DEA"
          },
          {
            "type": "formula",
            "text": "DEA = DIF 的 9 日 EMA"
          },
          {
            "type": "paragraph",
            "text": "DEA 对 DIF 进行再次平滑， 因此 DIF 和 DEA 的交叉关系可以用于观察短期趋势变化。"
          },
          {
            "type": "heading",
            "text": "5.4 MACD 柱"
          },
          {
            "type": "formula",
            "text": "MACD = 2 × (DIF - DEA)"
          },
          {
            "type": "paragraph",
            "text": "不同软件对 MACD 柱的具体显示方式可能有所不同， 因此在比较数据时应注意公式和参数设置。"
          },
          {
            "type": "heading",
            "text": "5.5 MACD 金叉"
          },
          {
            "type": "paragraph",
            "text": "当 DIF 从下方向上穿过 DEA 时， 通常称为 MACD 金叉。"
          },
          {
            "type": "paragraph",
            "text": "如果金叉同时发生在零轴上方， 通常意味着市场中期趋势已经相对较强。"
          },
          {
            "type": "heading",
            "text": "5.6 MACD 死叉"
          },
          {
            "type": "paragraph",
            "text": "当 DIF 从上方向下穿过 DEA 时， 通常称为 MACD 死叉。"
          },
          {
            "type": "paragraph",
            "text": "如果死叉发生在零轴下方， 通常意味着市场整体趋势偏弱。"
          },
          {
            "type": "paragraph",
            "text": "MACD 状态｜常见含义"
          },
          {
            "type": "paragraph",
            "text": "DIF > DEA｜短期动能相对较强"
          },
          {
            "type": "paragraph",
            "text": "DIF DEA｜短期动能相对较弱"
          },
          {
            "type": "paragraph",
            "text": "DIF、DEA > 0｜整体趋势偏强"
          },
          {
            "type": "paragraph",
            "text": "DIF、DEA 0｜整体趋势偏弱"
          },
          {
            "type": "heading",
            "text": "5.7 MACD 背离"
          },
          {
            "type": "paragraph",
            "text": "背离是 MACD 非常重要的应用。"
          },
          {
            "type": "paragraph",
            "text": "例如："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "股价创出新高，但 MACD 没有创出新高， 可以称为顶部背离。",
              "股价创出新低，但 MACD 没有创出新低， 可以称为底部背离。"
            ]
          },
          {
            "type": "paragraph",
            "text": "背离并不意味着趋势一定立即反转， 它更适合被理解为： 当前趋势的动能可能正在减弱。"
          }
        ]
      },
      {
        "id": "backtest-6-kdj-6",
        "title": "6. KDJ",
        "content": [
          {
            "type": "paragraph",
            "text": "KDJ 是一种典型的摆动指标， 常用于观察价格在近期波动区间中的相对位置。"
          },
          {
            "type": "paragraph",
            "text": "KDJ 包括："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "K 值",
              "D 值",
              "J 值"
            ]
          },
          {
            "type": "heading",
            "text": "6.1 KDJ 的基本思想"
          },
          {
            "type": "paragraph",
            "text": "KDJ 的核心是 RSV（Raw Stochastic Value）。"
          },
          {
            "type": "formula",
            "text": "RSV = (Close - Lowest Low) ÷ (Highest High - Lowest Low) × 100"
          },
          {
            "type": "paragraph",
            "text": "也就是说， 它试图回答一个简单的问题："
          },
          {
            "type": "callout",
            "title": "重点提示",
            "content": "当前收盘价位于最近一段时间价格区间的什么位置？"
          },
          {
            "type": "heading",
            "text": "6.2 K、D、J 的关系"
          },
          {
            "type": "paragraph",
            "text": "K 和 D 是经过平滑处理的随机指标， J 则进一步放大 K 与 D 的差异。"
          },
          {
            "type": "paragraph",
            "text": "因此 J 值的波动通常比 K、D 更明显。"
          },
          {
            "type": "heading",
            "text": "6.3 超买与超卖"
          },
          {
            "type": "paragraph",
            "text": "在传统技术分析中， KDJ 高位通常被视为超买区域， 低位通常被视为超卖区域。"
          },
          {
            "type": "paragraph",
            "text": "但“超买”并不等于“马上下跌”， “超卖”也不等于“马上上涨”。"
          },
          {
            "type": "paragraph",
            "text": "在强趋势市场中， 指标可能长时间处于高位或低位。"
          },
          {
            "type": "heading",
            "text": "6.4 KDJ 金叉与死叉"
          },
          {
            "type": "paragraph",
            "text": "K 线上穿 D 线通常称为金叉， K 线下穿 D 线通常称为死叉。"
          },
          {
            "type": "paragraph",
            "text": "KDJ 更适合用于震荡行情和短周期分析， 不宜单独用来判断长期趋势。"
          }
        ]
      },
      {
        "id": "backtest-7-rsi-7",
        "title": "7. RSI",
        "content": [
          {
            "type": "paragraph",
            "text": "RSI（Relative Strength Index，相对强弱指标） 是另一种非常常见的动量指标。"
          },
          {
            "type": "paragraph",
            "text": "RSI 主要用于衡量一段时间内上涨力量与下跌力量之间的相对强弱。"
          },
          {
            "type": "heading",
            "text": "7.1 RSI 的基本范围"
          },
          {
            "type": "paragraph",
            "text": "RSI 通常位于 0 到 100 之间。"
          },
          {
            "type": "paragraph",
            "text": "RSI 区间｜常见解释"
          },
          {
            "type": "paragraph",
            "text": "70 以上｜传统意义上的高位 / 超买区域"
          },
          {
            "type": "paragraph",
            "text": "50 附近｜多空力量相对平衡"
          },
          {
            "type": "paragraph",
            "text": "30 以下｜传统意义上的低位 / 超卖区域"
          },
          {
            "type": "heading",
            "text": "7.2 RSI 为什么会有效？"
          },
          {
            "type": "paragraph",
            "text": "因为价格上涨和下跌的速度， 本身就是市场动能的一种表现。"
          },
          {
            "type": "paragraph",
            "text": "如果近期上涨幅度明显大于下跌幅度， RSI 会逐渐提高； 如果近期下跌力量明显增强， RSI 会逐渐下降。"
          },
          {
            "type": "heading",
            "text": "7.3 RSI 的正确理解"
          },
          {
            "type": "paragraph",
            "text": "不要简单地认为："
          },
          {
            "type": "callout",
            "title": "重点提示",
            "content": "RSI > 70 = 卖出 RSI 30 = 买入"
          },
          {
            "type": "paragraph",
            "text": "更合理的理解是："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "RSI 高位：市场短期动能较强，同时需要关注过热风险。",
              "RSI 低位：市场短期动能较弱，同时关注超跌可能。",
              "RSI 长时间高位：可能说明趋势非常强，而不是马上见顶。",
              "RSI 长时间低位：可能说明趋势非常弱，而不是马上反弹。"
            ]
          },
          {
            "type": "heading",
            "text": "7.4 RSI 背离"
          },
          {
            "type": "paragraph",
            "text": "RSI 同样可以观察价格与动能之间的背离。"
          },
          {
            "type": "paragraph",
            "text": "如果股价持续创出新高， RSI 却没有同步创新高， 说明上涨动能可能正在减弱。"
          }
        ]
      },
      {
        "id": "backtest-8-成交量分析-8",
        "title": "8. 成交量分析",
        "content": [
          {
            "type": "paragraph",
            "text": "如果说价格告诉我们“发生了什么”， 那么成交量可以帮助我们理解“市场参与程度如何”。"
          },
          {
            "type": "heading",
            "text": "8.1 放量上涨"
          },
          {
            "type": "paragraph",
            "text": "价格上涨同时成交量明显增加， 通常说明市场参与度提高， 当前上涨得到更多资金参与。"
          },
          {
            "type": "paragraph",
            "text": "但放量上涨并不意味着一定继续上涨， 高位巨量也可能意味着资金开始分歧。"
          },
          {
            "type": "heading",
            "text": "8.2 缩量上涨"
          },
          {
            "type": "paragraph",
            "text": "价格上涨但成交量没有明显增加， 可能意味着卖方抛压较小。"
          },
          {
            "type": "paragraph",
            "text": "在某些上涨趋势中， 缩量回调甚至可能属于正常的趋势调整。"
          },
          {
            "type": "heading",
            "text": "8.3 放量下跌"
          },
          {
            "type": "paragraph",
            "text": "下跌过程中成交量明显放大， 通常说明卖方力量较强， 应当更加关注趋势是否发生变化。"
          },
          {
            "type": "heading",
            "text": "8.4 缩量下跌"
          },
          {
            "type": "paragraph",
            "text": "缩量下跌说明成交意愿下降， 但不能简单理解为“马上反弹”。"
          },
          {
            "type": "callout",
            "title": "技术分析中的一个重要原则：",
            "content": "不要只看价格，也不要只看成交量。 更重要的是观察价格与成交量之间是否匹配。"
          }
        ]
      },
      {
        "id": "backtest-9-布林带-boll-9",
        "title": "9. 布林带 BOLL",
        "content": [
          {
            "type": "paragraph",
            "text": "布林带（Bollinger Bands）是一种同时研究趋势和波动率的指标。"
          },
          {
            "type": "paragraph",
            "text": "它通常由三条线组成："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "中轨",
              "上轨",
              "下轨"
            ]
          },
          {
            "type": "formula",
            "text": "中轨 = MA(n) 上轨 = 中轨 + k × 标准差 下轨 = 中轨 - k × 标准差"
          },
          {
            "type": "heading",
            "text": "9.1 布林带收窄"
          },
          {
            "type": "paragraph",
            "text": "当上下轨之间的距离明显缩小时， 说明近期价格波动率下降。"
          },
          {
            "type": "paragraph",
            "text": "市场可能进入整理阶段， 后续出现较明显价格波动的概率可能增加。"
          },
          {
            "type": "heading",
            "text": "9.2 布林带扩张"
          },
          {
            "type": "paragraph",
            "text": "当上下轨快速扩大时， 通常说明价格波动正在增加。"
          },
          {
            "type": "paragraph",
            "text": "但扩张本身并不决定上涨还是下跌， 方向仍然需要结合价格和成交量判断。"
          }
        ]
      },
      {
        "id": "backtest-10-指标背离-10",
        "title": "10. 指标背离",
        "content": [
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
            "text": "顶部背离"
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
            "text": "底部背离"
          },
          {
            "type": "paragraph",
            "text": "如果股价创出新低， 但 MACD 或 RSI 没有同步创新低， 则可能说明下跌动能正在减弱。"
          },
          {
            "type": "callout",
            "title": "重要：",
            "content": "重要： 背离不是反转确认。 背离出现以后，价格仍然可能继续沿原方向运行。 因此最好等待价格结构、成交量或其他指标进一步确认。"
          }
        ]
      },
      {
        "id": "backtest-11-多指标组合分析-11",
        "title": "11. 多指标组合分析",
        "content": [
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
            "text": "一个简单的组合框架"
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
          }
        ]
      },
      {
        "id": "backtest-12-不同时间周期分析-12",
        "title": "12. 不同时间周期分析",
        "content": [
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
            "text": "多周期分析"
          },
          {
            "type": "paragraph",
            "text": "一个比较实用的方法是："
          },
          {
            "type": "callout",
            "title": "大周期决定方向，小周期寻找位置。",
            "content": "大周期决定方向，小周期寻找位置。 例如先通过周线判断长期趋势， 再通过日线判断中期趋势， 最后通过 60 分钟或更短周期观察短期价格结构。"
          }
        ]
      },
      {
        "id": "backtest-13-一个完整的技术分析流程-13",
        "title": "13. 一个完整的技术分析流程",
        "content": [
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
          }
        ]
      },
      {
        "id": "backtest-14-技术分析中的常见误区-14",
        "title": "14. 技术分析中的常见误区",
        "content": [
          {
            "type": "heading",
            "text": "误区一：认为指标可以预测未来"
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
            "text": "误区二：看到金叉就买"
          },
          {
            "type": "paragraph",
            "text": "金叉只是一个状态变化。 如果市场本身处于长期下跌趋势， 短周期金叉可能只是一次反弹。"
          },
          {
            "type": "heading",
            "text": "误区三：RSI 超买就卖"
          },
          {
            "type": "paragraph",
            "text": "强势股票可以长时间保持高 RSI。 超买说明价格动能较强， 而不是保证价格马上下跌。"
          },
          {
            "type": "heading",
            "text": "误区四：指标越多越准确"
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
            "text": "误区五：忽视市场环境"
          },
          {
            "type": "paragraph",
            "text": "牛市、熊市、震荡市场中， 同一个指标的表现可能完全不同。"
          },
          {
            "type": "paragraph",
            "text": "因此技术指标必须放在具体市场环境中理解。"
          }
        ]
      },
      {
        "id": "backtest-15-技术分析与基本面分析-15",
        "title": "15. 技术分析与基本面分析",
        "content": [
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
          }
        ]
      },
      {
        "id": "backtest-16-进一步学习-量化技术分析-16",
        "title": "16. 进一步学习：量化技术分析",
        "content": [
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
            "text": "例如均线策略"
          },
          {
            "type": "formula",
            "text": "IF MA20 > MA60 → 趋势状态 = Bullish IF MA20 MA60 → 趋势状态 = Bearish"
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
            "text": "从技术指标走向量化策略"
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
          }
        ]
      },
      {
        "id": "backtest-17-技术分析总结-17",
        "title": "17. 技术分析总结",
        "content": [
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
          }
        ]
      }
    ]
  },
  {
    "group": "stock-foundation",
    "file": "company_analysis.html",
    "title": "如何认识一家上市公司？",
    "sections": [
      {
        "id": "company_analysis-1-什么是公司分析-1",
        "title": "1. 什么是公司分析？",
        "content": [
          {
            "type": "paragraph",
            "text": "当你开始研究一只股票以后， 真正需要研究的其实并不是股票代码本身， 而是股票背后的那家公司。 一家企业做什么、怎么赚钱、处于什么行业、 有没有竞争优势，以及未来能不能持续成长， 才是公司研究的核心。"
          },
          {
            "type": "paragraph",
            "text": "公司分析，就是通过系统研究一家企业的业务、 行业、财务状况、竞争优势和发展前景， 判断这家公司到底是一家什么样的企业。"
          },
          {
            "type": "paragraph",
            "text": "对股票投资者来说， 公司分析的最终目的不是简单地回答： “这家公司好不好？”"
          },
          {
            "type": "paragraph",
            "text": "更重要的是回答几个问题："
          },
          {
            "type": "paragraph",
            "text": "当这些问题逐渐得到答案， 你才真正开始从“看股票”进入“研究公司”。"
          }
        ]
      },
      {
        "id": "company_analysis-2-第一步-公司到底是做什么的-2",
        "title": "2. 第一步：公司到底是做什么的？",
        "content": [
          {
            "type": "paragraph",
            "text": "研究一家公司最简单， 也是最容易被忽略的问题就是： 它到底是做什么的？"
          },
          {
            "type": "paragraph",
            "text": "不要一开始就急着看市盈率、股价或者技术指标。 先把公司的主营业务弄明白。"
          },
          {
            "type": "paragraph",
            "text": "可以先回答："
          },
          {
            "type": "callout",
            "title": "一个很实用的方法：",
            "content": "尝试用一句普通人能够理解的话， 解释这家公司是做什么的。 如果研究了很久仍然无法用简单的话说明白， 说明你可能还没有真正理解这家公司。"
          }
        ]
      },
      {
        "id": "company_analysis-3-什么是商业模式-3",
        "title": "3. 什么是商业模式？",
        "content": [
          {
            "type": "paragraph",
            "text": "知道公司卖什么还不够。 下一步需要理解： 公司是怎么赚钱的？"
          },
          {
            "type": "paragraph",
            "text": "这就是商业模式。"
          },
          {
            "type": "paragraph",
            "text": "商业模式可以简单理解为： 一家公司如何创造价值，并把这种价值转化为收入和利润。"
          },
          {
            "type": "paragraph",
            "text": "例如，一家公司可能："
          },
          {
            "type": "paragraph",
            "text": "不同商业模式决定了企业不同的收入结构、 成本结构和盈利方式。"
          }
        ]
      },
      {
        "id": "company_analysis-4-公司有收入-不代表一定赚钱-4",
        "title": "4. 公司有收入，不代表一定赚钱",
        "content": [
          {
            "type": "paragraph",
            "text": "这是理解公司经营非常重要的一点。"
          },
          {
            "type": "paragraph",
            "text": "公司可以有很高的营业收入， 但如果成本同样非常高， 最终利润可能并不高。"
          },
          {
            "type": "paragraph",
            "text": "例如："
          },
          {
            "type": "paragraph",
            "text": "因此研究公司不能只看收入规模， 还需要进一步观察毛利率、净利率、 费用率和现金流等指标。"
          },
          {
            "type": "paragraph",
            "text": "这些内容将在下一阶段的财务报表和财务指标课程中进一步学习。"
          }
        ]
      },
      {
        "id": "company_analysis-5-第二步-公司处于什么行业-5",
        "title": "5. 第二步：公司处于什么行业？",
        "content": [
          {
            "type": "paragraph",
            "text": "公司本身很重要， 但公司所在的行业同样重要。"
          },
          {
            "type": "paragraph",
            "text": "因为一家企业能够取得多大的发展， 往往受到行业空间和行业竞争格局的影响。"
          },
          {
            "type": "paragraph",
            "text": "例如："
          },
          {
            "type": "paragraph",
            "text": "不同行业拥有完全不同的商业规律。"
          },
          {
            "type": "paragraph",
            "text": "有些行业增长很快， 有些行业增长缓慢； 有些行业竞争激烈， 有些行业则存在较高进入门槛。"
          }
        ]
      },
      {
        "id": "company_analysis-6-行业空间有多大-6",
        "title": "6. 行业空间有多大？",
        "content": [
          {
            "type": "paragraph",
            "text": "研究一家公司的成长空间， 首先需要研究它所在的市场空间。"
          },
          {
            "type": "paragraph",
            "text": "假设一个行业目前只有 100 亿元的市场规模， 即使一家公司成为行业第一， 它未来能够获得的收入也会受到限制。"
          },
          {
            "type": "paragraph",
            "text": "如果一个行业未来可能从 1000 亿元增长到 1 万亿元， 那么行业中的优秀企业可能拥有更大的发展空间。"
          },
          {
            "type": "callout",
            "title": "一个重要概念：",
            "content": "优秀公司 + 大市场 往往比 优秀公司 + 小市场 拥有更大的长期成长空间。"
          },
          {
            "type": "paragraph",
            "text": "所以研究成长股时， 不能只看公司过去增长了多少， 还要研究未来市场到底还能扩大多少。"
          }
        ]
      },
      {
        "id": "company_analysis-7-行业是在增长还是衰退-7",
        "title": "7. 行业是在增长还是衰退？",
        "content": [
          {
            "type": "paragraph",
            "text": "行业空间大，并不意味着行业一定会增长。"
          },
          {
            "type": "paragraph",
            "text": "一个行业可能已经非常成熟， 市场规模很大， 但未来增长速度很慢。"
          },
          {
            "type": "paragraph",
            "text": "也有一些新兴行业， 当前规模并不大， 但增长速度非常快。"
          },
          {
            "type": "paragraph",
            "text": "因此需要进一步观察："
          },
          {
            "type": "paragraph",
            "text": "行业增长通常是公司增长的重要外部条件， 但并不是唯一条件。"
          }
        ]
      },
      {
        "id": "company_analysis-8-第三步-公司面临哪些竞争对手-8",
        "title": "8. 第三步：公司面临哪些竞争对手？",
        "content": [
          {
            "type": "paragraph",
            "text": "几乎没有一家企业可以脱离竞争环境独立发展。"
          },
          {
            "type": "paragraph",
            "text": "研究一家公司时， 必须知道它在和谁竞争。"
          },
          {
            "type": "paragraph",
            "text": "可以从几个方面观察："
          },
          {
            "type": "paragraph",
            "text": "如果一个行业中的公司产品高度同质化， 企业之间很容易通过降价争夺客户， 最终可能导致整个行业利润下降。"
          },
          {
            "type": "paragraph",
            "text": "这也是为什么研究竞争格局非常重要。"
          }
        ]
      },
      {
        "id": "company_analysis-9-什么是市场份额-9",
        "title": "9. 什么是市场份额？",
        "content": [
          {
            "type": "paragraph",
            "text": "市场份额可以帮助我们判断一家公司在行业中的位置。"
          },
          {
            "type": "paragraph",
            "text": "假设整个市场一年产生 1000 亿元收入， 某家公司实现 200 亿元收入， 那么它在这个市场中的份额大约为 20%。"
          },
          {
            "type": "paragraph",
            "text": "如果一家公司的市场份额长期提升， 通常说明它正在从竞争对手那里获得更多业务。"
          },
          {
            "type": "paragraph",
            "text": "反过来， 如果市场整体增长， 但公司的市场份额不断下降， 就需要进一步研究公司的竞争力是否正在减弱。"
          },
          {
            "type": "callout",
            "title": "观察公司增长时，可以拆成两个问题：",
            "content": "行业增长了多少？ 公司有没有比行业增长得更快？"
          }
        ]
      },
      {
        "id": "company_analysis-10-什么是竞争优势-10",
        "title": "10. 什么是竞争优势？",
        "content": [
          {
            "type": "paragraph",
            "text": "如果一家公司的产品很好， 其他竞争对手也可以复制， 那么这种优势可能并不持久。"
          },
          {
            "type": "paragraph",
            "text": "真正值得研究的是： 公司为什么能够长期比竞争对手做得更好？"
          },
          {
            "type": "paragraph",
            "text": "这种能够帮助企业长期保持竞争地位的能力， 可以称为竞争优势。"
          },
          {
            "type": "paragraph",
            "text": "常见的竞争优势包括："
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "品牌 消费者愿意长期选择"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "成本 能够以更低成本生产产品"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "技术 拥有难以复制的技术能力"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "网络效应 用户越多，平台价值越高"
              }
            ]
          }
        ]
      },
      {
        "id": "company_analysis-11-什么是企业护城河-11",
        "title": "11. 什么是企业护城河？",
        "content": [
          {
            "type": "paragraph",
            "text": "“护城河”是投资分析中经常使用的一个概念。"
          },
          {
            "type": "paragraph",
            "text": "它可以理解为： 企业抵御竞争对手、保护自身利润和市场地位的能力。"
          },
          {
            "type": "paragraph",
            "text": "如果一家企业拥有很深的护城河， 竞争对手即使投入大量资金， 也很难在短时间内复制它的优势。"
          },
          {
            "type": "paragraph",
            "text": "例如："
          },
          {
            "type": "paragraph",
            "text": "但需要注意， “护城河”不是一句宣传口号。 最终仍然需要通过公司的经营结果来验证。"
          }
        ]
      },
      {
        "id": "company_analysis-12-第四步-公司的盈利能力怎么样-12",
        "title": "12. 第四步：公司的盈利能力怎么样？",
        "content": [
          {
            "type": "paragraph",
            "text": "企业存在的最终目标之一， 是通过经营活动创造利润和现金流。"
          },
          {
            "type": "paragraph",
            "text": "因此研究公司时， 必须观察它到底能不能持续赚钱。"
          },
          {
            "type": "paragraph",
            "text": "可以先从几个基本问题开始："
          },
          {
            "type": "paragraph",
            "text": "后面的财务报表课程会详细解释这些指标。"
          }
        ]
      },
      {
        "id": "company_analysis-13-公司未来还能增长多少-13",
        "title": "13. 公司未来还能增长多少？",
        "content": [
          {
            "type": "paragraph",
            "text": "研究一家企业不能只看过去。"
          },
          {
            "type": "paragraph",
            "text": "股票投资本质上关注的是未来。"
          },
          {
            "type": "paragraph",
            "text": "如果一家公司的利润过去增长很快， 但未来行业空间已经接近极限， 那么未来增长速度可能明显下降。"
          },
          {
            "type": "paragraph",
            "text": "反过来， 一家公司当前规模还比较小， 但行业空间巨大， 并且市场份额正在持续提升， 那么未来可能拥有更大的成长空间。"
          },
          {
            "type": "callout",
            "title": "研究成长性时，不要只问：",
            "content": "“过去增长了多少？” 更应该问： “未来为什么还能继续增长？”"
          }
        ]
      },
      {
        "id": "company_analysis-14-管理层为什么重要-14",
        "title": "14. 管理层为什么重要？",
        "content": [
          {
            "type": "paragraph",
            "text": "公司最终是由人经营的。"
          },
          {
            "type": "paragraph",
            "text": "同一个行业、类似的资源和相似的市场环境， 不同公司的经营结果可能完全不同。"
          },
          {
            "type": "paragraph",
            "text": "因此研究公司时， 还需要关注管理层。"
          },
          {
            "type": "paragraph",
            "text": "可以观察："
          },
          {
            "type": "paragraph",
            "text": "管理层不是短期股价涨跌的直接决定因素， 但对于长期企业价值具有重要影响。"
          }
        ]
      },
      {
        "id": "company_analysis-15-公司最大的风险是什么-15",
        "title": "15. 公司最大的风险是什么？",
        "content": [
          {
            "type": "paragraph",
            "text": "好公司并不意味着没有风险。"
          },
          {
            "type": "paragraph",
            "text": "研究企业时， 不仅要寻找它为什么能够成功， 还要主动寻找： 什么事情可能让它失败。"
          },
          {
            "type": "paragraph",
            "text": "常见风险包括："
          },
          {
            "type": "callout",
            "title": "一个很重要的研究习惯：",
            "content": "不要只寻找支持自己观点的信息， 也要主动寻找能够推翻自己观点的信息。"
          }
        ]
      },
      {
        "id": "company_analysis-16-建立一个完整的公司研究框架-16",
        "title": "16. 建立一个完整的公司研究框架",
        "content": [
          {
            "type": "paragraph",
            "text": "到这里， 我们可以把前面的内容整理成一个简单的公司研究框架。"
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "① 公司 做什么？卖什么？客户是谁？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "② 商业模式 怎么赚钱？收入从哪里来？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "③ 行业 市场多大？未来增长怎么样？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "④ 竞争 对手是谁？市场份额如何？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "⑤ 优势 为什么公司能够长期胜出？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "⑥ 财务 收入、利润和现金流怎么样？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "⑦ 成长 未来还能增长多少？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "⑧ 风险 什么因素可能破坏投资逻辑？"
              }
            ]
          }
        ]
      },
      {
        "id": "company_analysis-17-研究一家公司的正确顺序-17",
        "title": "17. 研究一家公司的正确顺序",
        "content": [
          {
            "type": "paragraph",
            "text": "初学者容易犯的一个错误， 是一上来就研究估值。"
          },
          {
            "type": "paragraph",
            "text": "例如看到一家公司市盈率很低， 就认为股票便宜； 看到另一家公司市盈率很高， 就认为股票昂贵。"
          },
          {
            "type": "paragraph",
            "text": "但如果连公司做什么都不了解， 估值数字本身很难产生真正意义。"
          },
          {
            "type": "paragraph",
            "text": "更合理的研究顺序可以是："
          },
          {
            "type": "callout",
            "title": "可以记成一句话：",
            "content": "先认识公司，再判断公司，最后给公司估值。"
          }
        ]
      },
      {
        "id": "company_analysis-18-用一个简单例子认识公司-18",
        "title": "18. 用一个简单例子认识公司",
        "content": [
          {
            "type": "paragraph",
            "text": "假设我们准备研究一家制造业公司。"
          },
          {
            "type": "paragraph",
            "text": "第一步，我们先知道它生产什么产品， 客户是谁。"
          },
          {
            "type": "paragraph",
            "text": "第二步，我们研究它靠什么赚钱， 产品的价格和成本分别是多少。"
          },
          {
            "type": "paragraph",
            "text": "第三步，我们研究行业规模， 看整个行业未来还有没有增长空间。"
          },
          {
            "type": "paragraph",
            "text": "第四步，我们研究竞争对手， 判断这家公司市场份额是否正在提升。"
          },
          {
            "type": "paragraph",
            "text": "第五步，我们研究公司的毛利率、 净利润和现金流。"
          },
          {
            "type": "paragraph",
            "text": "第六步，我们寻找它真正的竞争优势， 判断这种优势能否持续。"
          },
          {
            "type": "paragraph",
            "text": "第七步，我们研究未来几年公司可能达到什么规模。"
          },
          {
            "type": "paragraph",
            "text": "最后， 才考虑当前股票价格是否已经反映了这些预期。"
          }
        ]
      },
      {
        "id": "company_analysis-19-公司很好-股票就一定值得买吗-19",
        "title": "19. 公司很好，股票就一定值得买吗？",
        "content": [
          {
            "type": "paragraph",
            "text": "不一定。"
          },
          {
            "type": "paragraph",
            "text": "这是公司研究和股票投资之间非常重要的区别。"
          },
          {
            "type": "paragraph",
            "text": "一家公司可能是一家非常优秀的企业， 但是如果市场已经给出了非常高的估值， 那么未来投资收益仍然可能不理想。"
          },
          {
            "type": "paragraph",
            "text": "反过来， 一家公司可能经营状况一般， 但如果股票价格已经反映了大量悲观预期， 也不能简单地说它一定没有投资价值。"
          },
          {
            "type": "callout",
            "title": "因此需要区分两个问题：",
            "content": "这是不是一家好公司？ 和： 当前价格是不是一个合理的价格？"
          },
          {
            "type": "paragraph",
            "text": "第一个问题属于公司研究， 第二个问题则进入估值。"
          }
        ]
      },
      {
        "id": "company_analysis-20-从-看股票-转向-看公司-20",
        "title": "20. 从“看股票”转向“看公司”",
        "content": [
          {
            "type": "paragraph",
            "text": "学习股票投资以后， 一个非常重要的思维变化就是： 不要只盯着股票价格。"
          },
          {
            "type": "paragraph",
            "text": "股票价格每天都在变化， 但公司的经营不会因为股价一天上涨 5% 或者下跌 5% 就发生同样幅度的变化。"
          },
          {
            "type": "paragraph",
            "text": "真正值得长期研究的是："
          },
          {
            "type": "paragraph",
            "text": "当你开始围绕这些问题研究股票时， 你的投资视角就开始从短期价格变化， 转向企业基本面。"
          }
        ]
      },
      {
        "id": "company_analysis-本篇总结-21",
        "title": "本篇总结",
        "content": [
          {
            "type": "paragraph",
            "text": "认识一家上市公司， 是股票基本面研究的起点。"
          },
          {
            "type": "paragraph",
            "text": "一家公司的股票背后， 是一家真实经营的企业。 企业的业务、行业、竞争力、盈利能力和成长空间， 最终都会影响它长期的价值。"
          },
          {
            "type": "callout",
            "title": "本篇需要记住的核心概念：",
            "content": "1. 研究股票，本质上需要研究股票背后的公司。 2. 首先要弄清楚公司到底做什么。 3. 商业模式决定公司如何创造收入和利润。 4. 行业空间决定企业长期发展的外部边界。 5. 竞争格局决定企业能否持续获得市场份额。 6. 竞争优势和护城河决定企业长期竞争能力。 7. 财务数据可以帮助验证企业的经营结果。 8. 研究成长性不能只看过去，还要研究未来。 9. 好公司不一定意味着当前股票价格便宜。 10. 更完整的研究顺序是： 公司 → 商业模式 → 行业 → 竞争 → 财务 → 成长 → 风险 → 估值。"
          }
        ]
      }
    ]
  },
  {
    "group": "stock-foundation",
    "file": "company_growth.html",
    "title": "成长与竞争优势",
    "sections": [
      {
        "id": "company_growth-1-什么是企业成长-1",
        "title": "1. 什么是企业成长？",
        "content": [
          {
            "type": "paragraph",
            "text": "一家公司今天赚钱，并不代表未来仍然能够赚钱。 真正值得长期研究的企业，不仅要有增长， 还要有支撑增长的竞争优势。 本篇将从收入增长、利润增长、市场空间、 市场份额、竞争格局和企业护城河等角度， 理解企业为什么能够成长，以及这种成长能否持续。"
          },
          {
            "type": "paragraph",
            "text": "企业成长，最直观的表现就是业务规模不断扩大。"
          },
          {
            "type": "paragraph",
            "text": "例如，一家公司过去一年营业收入为 100 亿元， 今年增长到 120 亿元，那么收入增长了 20%。"
          },
          {
            "type": "paragraph",
            "text": "但投资者真正关心的问题并不只是： “今年增长了多少？”"
          },
          {
            "type": "paragraph",
            "text": "更重要的是： “为什么增长？还能增长多久？”"
          },
          {
            "type": "paragraph",
            "text": "因此，企业成长通常需要同时观察："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "收入是否增长",
              "利润是否增长",
              "现金流是否改善",
              "市场空间是否足够大",
              "市场份额是否提升",
              "竞争优势是否增强",
              "未来增长是否具有持续性"
            ]
          }
        ]
      },
      {
        "id": "company_growth-2-收入增长意味着什么-2",
        "title": "2. 收入增长意味着什么？",
        "content": [
          {
            "type": "paragraph",
            "text": "收入增长代表企业卖出了更多产品或服务， 或者提高了产品和服务的价格。"
          },
          {
            "type": "paragraph",
            "text": "最简单的收入增长可以表示为："
          },
          {
            "type": "callout",
            "title": "营业收入增长率 =",
            "content": "（本期收入 − 上期收入） ÷ 上期收入"
          },
          {
            "type": "paragraph",
            "text": "例如，一家公司去年收入 100 亿元， 今年收入 130 亿元， 那么收入增长率就是 30%。"
          },
          {
            "type": "paragraph",
            "text": "但收入增长本身并不能证明企业质量很好。 因为收入可能来自降价促销、并购、 一次性订单或者行业整体扩张。"
          },
          {
            "type": "paragraph",
            "text": "因此看到收入增长之后， 下一步应该继续问： 增长来自哪里？"
          }
        ]
      },
      {
        "id": "company_growth-3-利润增长比收入增长更重要吗-3",
        "title": "3. 利润增长比收入增长更重要吗？",
        "content": [
          {
            "type": "paragraph",
            "text": "对投资者而言，收入增长最终需要转化为利润增长。"
          },
          {
            "type": "paragraph",
            "text": "假设一家公司的收入从 100 亿元增长到 150 亿元， 但是净利润只从 10 亿元增长到 11 亿元， 那么收入增长了 50%， 净利润却只增长了 10%。"
          },
          {
            "type": "paragraph",
            "text": "这说明公司虽然卖得更多， 但新增收入并没有很好地转化为利润。"
          },
          {
            "type": "paragraph",
            "text": "因此研究成长时，需要同时观察："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "收入增速",
              "毛利润增速",
              "营业利润增速",
              "净利润增速",
              "经营现金流增速"
            ]
          },
          {
            "type": "callout",
            "title": "高质量成长：",
            "content": "收入增长、利润增长和现金流改善能够相互匹配。"
          }
        ]
      },
      {
        "id": "company_growth-4-企业增长来自哪里-4",
        "title": "4. 企业增长来自哪里？",
        "content": [
          {
            "type": "paragraph",
            "text": "企业增长通常来自几个基本方向。"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "卖更多产品",
              "提高产品价格",
              "进入新的市场",
              "推出新的产品",
              "获得更多客户",
              "提高客户购买频率",
              "提升市场份额",
              "通过并购扩大规模"
            ]
          },
          {
            "type": "paragraph",
            "text": "例如，一家新能源汽车企业的收入增长， 可能来自汽车销量增长； 也可能来自产品涨价； 也可能来自进入海外市场。"
          },
          {
            "type": "paragraph",
            "text": "不同增长来源的质量并不一样。"
          },
          {
            "type": "paragraph",
            "text": "如果增长主要来自市场自然扩大， 公司可能只是跟随行业增长。"
          },
          {
            "type": "paragraph",
            "text": "如果公司能够在行业增长的同时不断抢占竞争对手的市场份额， 那么它的竞争力可能更强。"
          }
        ]
      },
      {
        "id": "company_growth-5-行业增长和公司增长有什么区别-5",
        "title": "5. 行业增长和公司增长有什么区别？",
        "content": [
          {
            "type": "paragraph",
            "text": "一家公司增长，并不一定意味着它拥有很强的竞争优势。"
          },
          {
            "type": "paragraph",
            "text": "假设一个行业整体规模从 1000 亿元增长到 1500 亿元， 行业增长 50%。"
          },
          {
            "type": "paragraph",
            "text": "某家公司收入从 100 亿元增长到 150 亿元， 同样增长 50%。"
          },
          {
            "type": "paragraph",
            "text": "这家公司只是跟随行业增长， 市场份额并没有明显变化。"
          },
          {
            "type": "paragraph",
            "text": "如果另一家公司收入从 100 亿元增长到 250 亿元， 那么它不仅享受了行业增长， 还可能在不断抢占其他公司的份额。"
          },
          {
            "type": "callout",
            "title": "研究企业成长时，要区分：",
            "content": "行业增长 + 公司自身增长。"
          }
        ]
      },
      {
        "id": "company_growth-6-市场空间有多大-6",
        "title": "6. 市场空间有多大？",
        "content": [
          {
            "type": "paragraph",
            "text": "企业想要长期增长，首先需要有足够大的市场空间。"
          },
          {
            "type": "paragraph",
            "text": "如果一个行业当前只有 10 亿元规模， 即使企业占据了很高的市场份额， 最终能够实现的收入也可能受到限制。"
          },
          {
            "type": "paragraph",
            "text": "相反，如果一个行业拥有巨大的潜在市场， 企业即使当前规模不大， 未来仍然可能拥有较大的成长空间。"
          },
          {
            "type": "paragraph",
            "text": "因此研究成长型公司时， 可以思考三个问题："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "当前市场有多大？",
              "未来市场还能扩大多少？",
              "公司能够获得其中多少份额？"
            ]
          },
          {
            "type": "paragraph",
            "text": "这就是常见的市场空间思维。"
          }
        ]
      },
      {
        "id": "company_growth-7-什么是市场份额-7",
        "title": "7. 什么是市场份额？",
        "content": [
          {
            "type": "paragraph",
            "text": "市场份额，就是一家公司在整个市场中的占比。"
          },
          {
            "type": "callout",
            "title": "市场份额 =",
            "content": "公司销售额 ÷ 行业销售额"
          },
          {
            "type": "paragraph",
            "text": "例如，一个行业一年总销售额为 1000 亿元， 某家公司销售额为 100 亿元， 那么它的市场份额约为 10%。"
          },
          {
            "type": "paragraph",
            "text": "市场份额的变化非常值得关注。"
          },
          {
            "type": "paragraph",
            "text": "如果行业增长 10%， 公司收入增长 20%， 通常意味着公司的市场份额正在提升。"
          },
          {
            "type": "paragraph",
            "text": "长期不断提升市场份额， 往往说明企业具有一定竞争力。"
          }
        ]
      },
      {
        "id": "company_growth-8-什么是竞争格局-8",
        "title": "8. 什么是竞争格局？",
        "content": [
          {
            "type": "paragraph",
            "text": "企业并不是在真空中经营。 公司每获得一个客户， 通常都意味着其他企业失去了一个客户。"
          },
          {
            "type": "paragraph",
            "text": "因此研究一家公司， 不能只看公司自己， 还要研究它的竞争对手。"
          },
          {
            "type": "paragraph",
            "text": "需要关注："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "行业中有多少主要竞争者",
              "头部公司的市场份额",
              "行业是否高度集中",
              "竞争对手是否容易进入",
              "产品是否容易被替代",
              "价格竞争是否激烈"
            ]
          },
          {
            "type": "paragraph",
            "text": "竞争越激烈， 企业维持高利润率通常越困难。"
          }
        ]
      },
      {
        "id": "company_growth-9-什么是竞争优势-9",
        "title": "9. 什么是竞争优势？",
        "content": [
          {
            "type": "paragraph",
            "text": "竞争优势，就是一家公司相比竞争对手， 能够更有效地获得客户、创造利润， 或者降低成本的能力。"
          },
          {
            "type": "paragraph",
            "text": "例如："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "产品更好",
              "品牌更强",
              "成本更低",
              "技术领先",
              "渠道更强",
              "客户更稳定",
              "规模更大",
              "供应链更优秀"
            ]
          },
          {
            "type": "paragraph",
            "text": "竞争优势的关键并不是 “公司现在比别人好”， 而是： “这种优势能否持续？”"
          }
        ]
      },
      {
        "id": "company_growth-10-什么是企业护城河-10",
        "title": "10. 什么是企业护城河？",
        "content": [
          {
            "type": "paragraph",
            "text": "护城河可以理解为企业保护竞争优势的一种能力。"
          },
          {
            "type": "paragraph",
            "text": "如果一家公司的产品很好， 但竞争对手可以很容易复制， 那么这种优势可能很难长期保持。"
          },
          {
            "type": "paragraph",
            "text": "如果竞争对手即使投入大量资金， 也很难复制公司的优势， 那么这种优势的持续性就更强。"
          },
          {
            "type": "callout",
            "title": "竞争优势解决的是“现在为什么强”， 护城河解决的是“为什么未来仍然可能强”。",
            "content": "竞争优势解决的是“现在为什么强”， 护城河解决的是“为什么未来仍然可能强”。"
          }
        ]
      },
      {
        "id": "company_growth-11-品牌为什么可以成为竞争优势-11",
        "title": "11. 品牌为什么可以成为竞争优势？",
        "content": [
          {
            "type": "paragraph",
            "text": "品牌能够降低消费者选择产品时的不确定性。"
          },
          {
            "type": "paragraph",
            "text": "当消费者面对多个质量相近的产品时， 更熟悉、更信任的品牌往往更容易被选择。"
          },
          {
            "type": "paragraph",
            "text": "强品牌可能带来："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "更高的客户认可度",
              "更低的获客成本",
              "更强的定价能力",
              "更高的客户复购率"
            ]
          },
          {
            "type": "paragraph",
            "text": "但需要注意， “品牌知名度高”并不等于“品牌具有强护城河”。"
          },
          {
            "type": "paragraph",
            "text": "真正重要的是消费者是否愿意持续为品牌支付更高价格， 或者是否愿意优先选择这个品牌。"
          }
        ]
      },
      {
        "id": "company_growth-12-技术优势能持续多久-12",
        "title": "12. 技术优势能持续多久？",
        "content": [
          {
            "type": "paragraph",
            "text": "技术是很多企业的重要竞争优势， 特别是在半导体、医药、通信、先进制造等行业。"
          },
          {
            "type": "paragraph",
            "text": "但技术领先并不一定等于长期护城河。"
          },
          {
            "type": "paragraph",
            "text": "投资者需要进一步观察："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "技术领先幅度有多大",
              "竞争对手是否容易追赶",
              "研发投入是否持续",
              "研发成果能否商业化",
              "技术优势是否能够转化为利润"
            ]
          },
          {
            "type": "paragraph",
            "text": "真正重要的不是公司拥有多少专利， 而是技术能否长期形成商业价值。"
          }
        ]
      },
      {
        "id": "company_growth-13-成本优势是什么-13",
        "title": "13. 成本优势是什么？",
        "content": [
          {
            "type": "paragraph",
            "text": "如果一家公司的生产成本明显低于竞争对手， 它就拥有一定的成本优势。"
          },
          {
            "type": "paragraph",
            "text": "成本优势可以让企业在价格竞争中更加主动。"
          },
          {
            "type": "paragraph",
            "text": "例如，同样销售 100 元的产品， 一家公司成本为 60 元， 另一家公司成本为 80 元。"
          },
          {
            "type": "paragraph",
            "text": "当市场竞争激烈时， 前者可能拥有更大的降价空间， 或者能够保持更高的利润率。"
          },
          {
            "type": "paragraph",
            "text": "成本优势可能来自："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "规模更大",
              "生产效率更高",
              "供应链更强",
              "原材料采购能力更强",
              "生产工艺更先进"
            ]
          }
        ]
      },
      {
        "id": "company_growth-14-什么是规模效应-14",
        "title": "14. 什么是规模效应？",
        "content": [
          {
            "type": "paragraph",
            "text": "当企业规模扩大以后， 单位成本可能下降， 这就是规模效应。"
          },
          {
            "type": "paragraph",
            "text": "假设一家工厂生产 10 万件产品时， 单位固定成本较高。"
          },
          {
            "type": "paragraph",
            "text": "当产量提高到 100 万件以后， 厂房、设备、研发等固定成本可以分摊到更多产品上， 单位成本可能下降。"
          },
          {
            "type": "paragraph",
            "text": "规模效应可能形成一种循环："
          },
          {
            "type": "callout",
            "title": "重点提示",
            "content": "更大规模 → 更低成本 → 更强竞争力 → 更多客户 → 更大规模"
          },
          {
            "type": "paragraph",
            "text": "如果这种循环能够长期维持， 就可能形成比较明显的竞争壁垒。"
          }
        ]
      },
      {
        "id": "company_growth-15-什么是网络效应-15",
        "title": "15. 什么是网络效应？",
        "content": [
          {
            "type": "paragraph",
            "text": "网络效应是互联网平台和部分平台型企业常见的竞争优势。"
          },
          {
            "type": "paragraph",
            "text": "简单来说， 使用产品的人越多， 产品对其他用户的价值可能越高。"
          },
          {
            "type": "paragraph",
            "text": "例如一个社交平台， 如果只有少量用户， 新用户加入后的价值有限。"
          },
          {
            "type": "paragraph",
            "text": "当平台拥有大量用户以后， 新用户更愿意加入， 因为自己的朋友、客户或者合作伙伴可能已经在平台上。"
          },
          {
            "type": "paragraph",
            "text": "这可能形成："
          },
          {
            "type": "callout",
            "title": "重点提示",
            "content": "用户增加 → 平台价值提高 → 吸引更多用户 → 平台进一步扩大"
          }
        ]
      },
      {
        "id": "company_growth-16-客户粘性和转换成本-16",
        "title": "16. 客户粘性和转换成本",
        "content": [
          {
            "type": "paragraph",
            "text": "如果客户更换供应商需要付出很高成本， 企业就可能拥有较强的客户粘性。"
          },
          {
            "type": "paragraph",
            "text": "例如企业软件、 工业设备、 医疗系统等产品， 一旦客户已经完成部署， 更换供应商可能涉及培训、 数据迁移和系统改造。"
          },
          {
            "type": "paragraph",
            "text": "这种转换成本越高， 客户通常越不容易流失。"
          },
          {
            "type": "paragraph",
            "text": "对投资者而言， 可以观察："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "客户留存率",
              "复购率",
              "客户生命周期",
              "大客户占比",
              "客户集中度"
            ]
          }
        ]
      },
      {
        "id": "company_growth-17-渠道优势为什么重要-17",
        "title": "17. 渠道优势为什么重要？",
        "content": [
          {
            "type": "paragraph",
            "text": "好产品不一定能够自动卖出去。"
          },
          {
            "type": "paragraph",
            "text": "企业还需要建立销售渠道， 将产品送到消费者或者客户手中。"
          },
          {
            "type": "paragraph",
            "text": "渠道优势可能来自："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "销售网络覆盖广",
              "经销商体系完善",
              "客户关系稳定",
              "线上流量优势",
              "供应链配送能力强"
            ]
          },
          {
            "type": "paragraph",
            "text": "如果竞争对手需要多年才能建立类似渠道， 那么渠道本身也可能成为一种竞争壁垒。"
          }
        ]
      },
      {
        "id": "company_growth-18-管理层和执行能力为什么重要-18",
        "title": "18. 管理层和执行能力为什么重要？",
        "content": [
          {
            "type": "paragraph",
            "text": "同样的行业、同样的市场， 不同公司的经营结果可能完全不同。"
          },
          {
            "type": "paragraph",
            "text": "一个重要原因就是管理层的执行能力。"
          },
          {
            "type": "paragraph",
            "text": "投资者可以关注："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "战略是否清晰",
              "资本配置是否合理",
              "研发投入是否有效",
              "并购是否谨慎",
              "是否重视股东回报",
              "公司治理是否规范"
            ]
          },
          {
            "type": "paragraph",
            "text": "管理层很难仅通过一个财务指标判断， 往往需要结合多年经营结果进行观察。"
          }
        ]
      },
      {
        "id": "company_growth-19-什么是高质量成长-19",
        "title": "19. 什么是高质量成长？",
        "content": [
          {
            "type": "paragraph",
            "text": "高增长不一定等于高质量成长。"
          },
          {
            "type": "paragraph",
            "text": "一家公司可以通过大量借债、 大量促销或者大规模并购， 在短期内快速扩大收入。"
          },
          {
            "type": "paragraph",
            "text": "但如果收入增长没有带来合理利润， 同时现金流恶化、负债增加， 这种增长可能并不健康。"
          },
          {
            "type": "paragraph",
            "text": "高质量成长通常具有几个特点："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "收入持续增长",
              "利润能够同步增长",
              "现金流逐步改善",
              "ROE 保持合理水平",
              "市场份额持续提升",
              "竞争优势没有明显削弱",
              "增长不完全依赖高杠杆"
            ]
          }
        ]
      },
      {
        "id": "company_growth-20-如何判断成长能不能持续-20",
        "title": "20. 如何判断成长能不能持续？",
        "content": [
          {
            "type": "paragraph",
            "text": "判断成长持续性，可以从四个层面进行分析。"
          },
          {
            "type": "heading",
            "text": "第一，看行业。"
          },
          {
            "type": "paragraph",
            "text": "行业本身是否仍然拥有增长空间？"
          },
          {
            "type": "heading",
            "text": "第二，看公司。"
          },
          {
            "type": "paragraph",
            "text": "公司是否正在提升市场份额？"
          },
          {
            "type": "heading",
            "text": "第三，看竞争优势。"
          },
          {
            "type": "paragraph",
            "text": "公司今天的优势， 五年以后是否仍然存在？"
          },
          {
            "type": "heading",
            "text": "第四，看财务结果。"
          },
          {
            "type": "paragraph",
            "text": "收入、利润、现金流、 ROE 等指标是否能够验证前面的判断？"
          },
          {
            "type": "callout",
            "title": "真正值得研究的成长， 应该能够同时得到行业、竞争和财务数据的验证。",
            "content": "真正值得研究的成长， 应该能够同时得到行业、竞争和财务数据的验证。"
          }
        ]
      },
      {
        "id": "company_growth-21-用一个简单例子理解企业成长-21",
        "title": "21. 用一个简单例子理解企业成长",
        "content": [
          {
            "type": "paragraph",
            "text": "假设有一家制造企业 A。"
          },
          {
            "type": "paragraph",
            "text": "公司所在行业未来五年预计仍然增长， 而公司目前市场份额为 8%。"
          },
          {
            "type": "paragraph",
            "text": "公司通过技术升级降低生产成本， 同时不断扩大销售渠道。"
          },
          {
            "type": "paragraph",
            "text": "结果是："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "收入持续增长",
              "市场份额从 8% 提升到 12%",
              "毛利率保持稳定",
              "净利润增长快于收入",
              "经营现金流持续增加",
              "负债率没有明显恶化"
            ]
          },
          {
            "type": "paragraph",
            "text": "这种情况下， 投资者可以进一步研究公司的技术、 成本优势和行业竞争格局。"
          },
          {
            "type": "paragraph",
            "text": "如果这些优势能够持续， 那么企业未来继续增长的逻辑会更加完整。"
          }
        ]
      },
      {
        "id": "company_growth-22-好公司-高增长公司和好股票是一回事吗-22",
        "title": "22. 好公司、高增长公司和好股票是一回事吗？",
        "content": [
          {
            "type": "paragraph",
            "text": "不是。"
          },
          {
            "type": "paragraph",
            "text": "这是投资学习中非常重要的区别。"
          },
          {
            "type": "paragraph",
            "text": "好公司 代表企业本身拥有优秀的商业模式、 盈利能力或者竞争优势。"
          },
          {
            "type": "paragraph",
            "text": "高增长公司 代表企业当前或未来可能保持较快增长。"
          },
          {
            "type": "paragraph",
            "text": "好股票 则还需要考虑股票价格和估值。"
          },
          {
            "type": "paragraph",
            "text": "一家公司即使非常优秀， 如果市场已经给予极高估值， 股票未来的投资回报仍然可能受到限制。"
          },
          {
            "type": "callout",
            "title": "好公司 ≠ 好股票。",
            "content": "公司质量和股票价格必须放在一起分析。"
          }
        ]
      },
      {
        "id": "company_growth-23-建立自己的成长与竞争优势分析框架-23",
        "title": "23. 建立自己的成长与竞争优势分析框架",
        "content": [
          {
            "type": "paragraph",
            "text": "研究一家公司的成长性， 可以按照下面的顺序逐步分析。"
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "01 · 行业空间 行业未来还有多大的增长空间？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "02 · 公司增长 收入和利润为什么增长？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "03 · 市场份额 公司是在跟随行业，还是正在抢占份额？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "04 · 竞争格局 行业竞争是否激烈？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "05 · 竞争优势 公司为什么能够战胜竞争对手？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "06 · 护城河 这种优势能不能持续多年？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "07 · 财务验证 财务数据是否证明了前面的商业逻辑？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "08 · 估值 当前股票价格是否已经反映了未来成长？"
              }
            ]
          }
        ]
      },
      {
        "id": "company_growth-24-初学者容易犯的几个错误-24",
        "title": "24. 初学者容易犯的几个错误",
        "content": [
          {
            "type": "heading",
            "text": "只看收入增速"
          },
          {
            "type": "paragraph",
            "text": "收入增长并不代表盈利能力一定改善。 需要同时观察利润率和现金流。"
          },
          {
            "type": "heading",
            "text": "看到高 ROE 就认为公司优秀"
          },
          {
            "type": "paragraph",
            "text": "ROE 可能受到高杠杆影响， 需要结合资产负债率和 ROE 的构成分析。"
          },
          {
            "type": "heading",
            "text": "把热门行业等同于好公司"
          },
          {
            "type": "paragraph",
            "text": "好行业中同样存在大量竞争者， 最终能够获得超额利润的公司可能只是少数。"
          },
          {
            "type": "heading",
            "text": "把技术领先等同于永久优势"
          },
          {
            "type": "paragraph",
            "text": "技术会迭代， 竞争对手也会追赶。 技术优势必须不断验证。"
          },
          {
            "type": "heading",
            "text": "只研究公司，不研究竞争对手"
          },
          {
            "type": "paragraph",
            "text": "公司增长往往意味着市场份额发生变化， 因此竞争格局必须纳入研究。"
          }
        ]
      },
      {
        "id": "company_growth-25-从成长分析走向完整的公司研究-25",
        "title": "25. 从成长分析走向完整的公司研究",
        "content": [
          {
            "type": "paragraph",
            "text": "到这里，我们已经完成了公司研究中的一个重要环节。"
          },
          {
            "type": "paragraph",
            "text": "前面的课程中："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "第 08 篇学习如何认识一家上市公司",
              "第 09 篇学习如何看三大财务报表",
              "第 10 篇学习如何使用财务指标",
              "第 11 篇进一步研究企业成长和竞争优势"
            ]
          },
          {
            "type": "paragraph",
            "text": "这样就形成了一条比较完整的研究路径："
          },
          {
            "type": "callout",
            "title": "重点提示",
            "content": "公司是谁 → 做什么生意 → 如何赚钱 → 财务状况 → 财务指标 → 如何成长 → 为什么能够持续成长 → 当前值多少钱"
          },
          {
            "type": "paragraph",
            "text": "最后一项“当前值多少钱”， 就进入下一阶段的股票估值问题。"
          }
        ]
      },
      {
        "id": "company_growth-26-本篇总结-26",
        "title": "26. 本篇总结",
        "content": [
          {
            "type": "paragraph",
            "text": "企业成长不是简单地看收入增长率， 而是要理解增长背后的原因。"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "收入增长说明企业规模正在扩大。",
              "利润增长说明增长正在转化为盈利。",
              "市场份额提升说明企业可能正在增强竞争力。",
              "竞争格局决定企业未来能够获得多少利润。",
              "竞争优势解释了公司为什么能够胜过竞争对手。",
              "护城河决定竞争优势能否长期保持。",
              "高质量成长需要收入、利润和现金流共同验证。",
              "好公司最终还需要结合股票估值判断投资价值。"
            ]
          },
          {
            "type": "callout",
            "title": "最重要的一句话：",
            "content": "不要只问一家公司的利润今年增长了多少， 更要问它为什么能够增长， 这种增长还能持续多久， 以及竞争对手为什么不能轻易复制。"
          }
        ]
      }
    ]
  },
  {
    "group": "stock-foundation",
    "file": "financial_metrics.html",
    "title": "常见财务指标",
    "sections": [
      {
        "id": "financial_metrics-什么是财务指标-1",
        "title": "什么是财务指标？",
        "content": [
          {
            "type": "paragraph",
            "text": "第 9 篇学习了三大财务报表， 我们已经知道利润、资产、负债和现金流分别是什么。 但仅仅看到这些数字，还无法判断一家公司的经营质量。"
          },
          {
            "type": "paragraph",
            "text": "这一篇开始，我们进一步学习如何把财务报表中的数据 转化为可以比较、可以分析的指标， 从而回答： 公司到底赚得怎么样、经营效率怎么样、 财务结构是否健康，以及利润是否具有质量。"
          },
          {
            "type": "paragraph",
            "text": "财务指标本质上是对财务报表数据进行进一步计算和整理。"
          },
          {
            "type": "paragraph",
            "text": "例如，一家公司净利润为 10 亿元， 单独看这个数字很难判断好坏。"
          },
          {
            "type": "paragraph",
            "text": "如果公司的净资产为 100 亿元， 那么可以进一步计算："
          },
          {
            "type": "callout",
            "title": "ROE ≈ 净利润 ÷ 平均净资产",
            "content": "这样我们就可以进一步判断： 公司使用股东投入的资本，产生利润的能力怎么样。"
          },
          {
            "type": "paragraph",
            "text": "因此，财务指标最大的作用就是： 把绝对数字转化为更容易比较的相对指标。"
          }
        ]
      },
      {
        "id": "financial_metrics-常见财务指标可以分成哪些类别-2",
        "title": "常见财务指标可以分成哪些类别？",
        "content": [
          {
            "type": "paragraph",
            "text": "为了方便理解，可以把常见财务指标分成几个方向。"
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "盈利能力",
                "text": "毛利率、净利率、ROE、ROA 等。 主要回答： 公司赚钱的能力怎么样？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "成长能力",
                "text": "营业收入增长率、净利润增长率等。 主要回答： 公司还在不在成长？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "运营能力",
                "text": "应收账款周转率、存货周转率、 总资产周转率等。 主要回答： 公司经营效率怎么样？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "偿债能力",
                "text": "资产负债率、流动比率等。 主要回答： 公司能不能承担自己的债务？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "现金流质量",
                "text": "经营活动现金流、 经营现金流与净利润的关系等。 主要回答： 账面利润有没有真正转化成现金？"
              }
            ]
          }
        ]
      },
      {
        "id": "financial_metrics-什么是毛利率-3",
        "title": "什么是毛利率？",
        "content": [
          {
            "type": "paragraph",
            "text": "毛利率是非常基础、也非常重要的盈利能力指标。"
          },
          {
            "type": "paragraph",
            "text": "简化理解："
          },
          {
            "type": "callout",
            "title": "毛利率 = （营业收入 − 营业成本）÷ 营业收入",
            "content": "它反映公司销售产品或服务后， 在扣除直接成本之后还剩下多少空间。"
          },
          {
            "type": "paragraph",
            "text": "例如一家公司的营业收入为 100 亿元， 营业成本为 60 亿元， 那么毛利为 40 亿元， 毛利率就是 40%。"
          },
          {
            "type": "paragraph",
            "text": "毛利率越高，通常意味着公司拥有更大的成本空间。 但这并不意味着毛利率越高的公司一定越优秀。"
          },
          {
            "type": "paragraph",
            "text": "因为还需要考虑销售费用、研发费用、 管理费用、财务费用等其他支出。"
          }
        ]
      },
      {
        "id": "financial_metrics-毛利率为什么重要-4",
        "title": "毛利率为什么重要？",
        "content": [
          {
            "type": "paragraph",
            "text": "毛利率在一定程度上能够帮助我们理解一家公司的 产品竞争力和商业模式。"
          },
          {
            "type": "paragraph",
            "text": "如果一家公司长期保持较高毛利率， 可能意味着它拥有品牌、技术、渠道、 产品差异化或者其他竞争优势。"
          },
          {
            "type": "paragraph",
            "text": "但是毛利率必须结合行业比较。"
          },
          {
            "type": "paragraph",
            "text": "所以毛利率更适合回答： 公司的主营业务本身有没有较好的盈利空间？"
          }
        ]
      },
      {
        "id": "financial_metrics-什么是净利率-5",
        "title": "什么是净利率？",
        "content": [
          {
            "type": "paragraph",
            "text": "净利率关注的是： 公司最终能够从收入中留下多少净利润。"
          },
          {
            "type": "callout",
            "title": "净利率 = 净利润 ÷ 营业收入",
            "content": "它比毛利率更接近公司的最终盈利结果。"
          },
          {
            "type": "paragraph",
            "text": "例如营业收入 100 亿元， 最终净利润为 10 亿元， 那么净利率就是 10%。"
          },
          {
            "type": "paragraph",
            "text": "如果一家公司的毛利率很高， 但净利率很低， 就说明大量利润可能被销售、管理、 研发、财务或者其他成本费用消耗掉了。"
          },
          {
            "type": "paragraph",
            "text": "因此： 毛利率看主营业务空间， 净利率看最终赚钱能力。"
          }
        ]
      },
      {
        "id": "financial_metrics-什么是-roe-6",
        "title": "什么是 ROE？",
        "content": [
          {
            "type": "paragraph",
            "text": "ROE 是投资者非常重要的一个指标， 中文通常称为： 净资产收益率。"
          },
          {
            "type": "callout",
            "title": "ROE ≈ 净利润 ÷ 平均股东权益",
            "content": "它主要衡量公司利用股东权益创造利润的能力。"
          },
          {
            "type": "paragraph",
            "text": "假设一家公司的平均净资产为 100 亿元， 一年创造 15 亿元净利润， 那么 ROE 大约为 15%。"
          },
          {
            "type": "paragraph",
            "text": "对投资者而言，这个指标非常有意义。"
          },
          {
            "type": "paragraph",
            "text": "因为股票投资最终拥有的是企业的一部分权益， ROE 可以帮助我们观察： 企业使用股东资本的效率到底怎么样。"
          }
        ]
      },
      {
        "id": "financial_metrics-roe-越高越好吗-7",
        "title": "ROE 越高越好吗？",
        "content": [
          {
            "type": "paragraph",
            "text": "不能简单这样理解。"
          },
          {
            "type": "paragraph",
            "text": "ROE 较高通常是一个积极信号， 但必须进一步分析 ROE 是怎么形成的。"
          },
          {
            "type": "paragraph",
            "text": "因此看到一个很高的 ROE， 不应该马上得出“这是优秀公司”的结论。"
          },
          {
            "type": "paragraph",
            "text": "应该继续问： 这个 ROE 是靠什么产生的？"
          }
        ]
      },
      {
        "id": "financial_metrics-什么是-roa-8",
        "title": "什么是 ROA？",
        "content": [
          {
            "type": "paragraph",
            "text": "ROA 通常称为 总资产收益率。"
          },
          {
            "type": "callout",
            "title": "ROA ≈ 净利润 ÷ 平均总资产",
            "content": "它关注的是企业利用全部资产创造利润的能力。"
          },
          {
            "type": "paragraph",
            "text": "ROA 与 ROE 的区别在于： ROE 更关注股东投入的资本， ROA 则从整个资产规模出发。"
          },
          {
            "type": "paragraph",
            "text": "通过比较 ROE 和 ROA， 我们可以进一步理解公司的资本结构和杠杆水平。"
          }
        ]
      },
      {
        "id": "financial_metrics-什么是收入增长率-9",
        "title": "什么是收入增长率？",
        "content": [
          {
            "type": "paragraph",
            "text": "收入增长率主要用来判断公司的业务规模变化。"
          },
          {
            "type": "callout",
            "title": "收入增长率 = （本期收入 − 上期收入）÷ 上期收入",
            "content": "收入增长率 = （本期收入 − 上期收入）÷ 上期收入"
          },
          {
            "type": "paragraph",
            "text": "如果收入从 100 亿元增长到 120 亿元， 那么收入增长率就是 20%。"
          },
          {
            "type": "paragraph",
            "text": "对成长型企业来说， 收入增长是非常重要的观察指标。"
          },
          {
            "type": "paragraph",
            "text": "但需要注意： 收入增长不等于利润增长。"
          },
          {
            "type": "paragraph",
            "text": "如果公司为了扩大市场不断降价， 收入可能增长， 但利润率可能下降。"
          }
        ]
      },
      {
        "id": "financial_metrics-什么是净利润增长率-10",
        "title": "什么是净利润增长率？",
        "content": [
          {
            "type": "paragraph",
            "text": "净利润增长率用来观察公司最终盈利的变化速度。"
          },
          {
            "type": "paragraph",
            "text": "研究公司时， 可以把收入增长和净利润增长放在一起观察。"
          },
          {
            "type": "paragraph",
            "text": "因此，增长率最好不要只看一个数字， 而应该同时观察收入、利润和利润率。"
          }
        ]
      },
      {
        "id": "financial_metrics-什么是资产负债率-11",
        "title": "什么是资产负债率？",
        "content": [
          {
            "type": "paragraph",
            "text": "资产负债率是非常常见的财务结构指标。"
          },
          {
            "type": "callout",
            "title": "资产负债率 = 总负债 ÷ 总资产",
            "content": "它可以帮助我们观察公司的资产中有多少比例来自负债。"
          },
          {
            "type": "paragraph",
            "text": "例如公司总资产 100 亿元， 总负债 40 亿元， 那么资产负债率就是 40%。"
          },
          {
            "type": "paragraph",
            "text": "资产负债率高低没有一个适用于所有行业的绝对标准。"
          },
          {
            "type": "paragraph",
            "text": "金融、房地产、制造业、互联网、 消费品等行业的资本结构差异很大。"
          },
          {
            "type": "paragraph",
            "text": "因此更合理的做法是： 和同行比较，同时观察公司自身历史变化。"
          }
        ]
      },
      {
        "id": "financial_metrics-什么是流动比率-12",
        "title": "什么是流动比率？",
        "content": [
          {
            "type": "paragraph",
            "text": "流动比率主要用来观察企业短期偿债能力。"
          },
          {
            "type": "callout",
            "title": "流动比率 = 流动资产 ÷ 流动负债",
            "content": "流动比率 = 流动资产 ÷ 流动负债"
          },
          {
            "type": "paragraph",
            "text": "流动资产包括现金、应收账款、存货等 相对较容易在短期内变现的资产。"
          },
          {
            "type": "paragraph",
            "text": "流动负债则包括短期内需要偿还的债务和经营性负债。"
          },
          {
            "type": "paragraph",
            "text": "流动比率可以帮助投资者初步判断： 公司短期资产是否能够覆盖短期负债。"
          },
          {
            "type": "paragraph",
            "text": "但同样不能机械地认为 “越高越好”。 过多的闲置资产也可能意味着资金使用效率不高。"
          }
        ]
      },
      {
        "id": "financial_metrics-什么是应收账款周转率-13",
        "title": "什么是应收账款周转率？",
        "content": [
          {
            "type": "paragraph",
            "text": "应收账款周转率主要用于观察： 公司收回客户欠款的效率。"
          },
          {
            "type": "paragraph",
            "text": "如果公司的销售增长很快， 但客户迟迟不付款， 应收账款就可能不断增加。"
          },
          {
            "type": "paragraph",
            "text": "因此，应收账款相关指标可以帮助我们进一步判断： 销售收入背后的回款情况是否健康。"
          },
          {
            "type": "callout",
            "title": "收入增长 + 应收账款增长 + 经营现金流",
            "content": "三者应该放在一起观察。"
          },
          {
            "type": "paragraph",
            "text": "需要注意的是， 不同行业的信用政策不同， 周转率也会有很大差异。"
          }
        ]
      },
      {
        "id": "financial_metrics-什么是存货周转率-14",
        "title": "什么是存货周转率？",
        "content": [
          {
            "type": "paragraph",
            "text": "存货周转率主要反映公司销售和消化库存的效率。"
          },
          {
            "type": "paragraph",
            "text": "对制造业、零售业和消费品行业来说， 这个指标尤其值得关注。"
          },
          {
            "type": "paragraph",
            "text": "如果存货不断增加， 但销售没有同步增长， 可能意味着产品销售压力增加。"
          },
          {
            "type": "paragraph",
            "text": "当然，企业在扩大产能、 为旺季备货或者应对供应链变化时， 存货增加也可能是正常经营行为。"
          },
          {
            "type": "callout",
            "title": "存货增加本身不是问题， 关键是存货为什么增加，以及最终能不能卖出去。",
            "content": "存货增加本身不是问题， 关键是存货为什么增加，以及最终能不能卖出去。"
          }
        ]
      },
      {
        "id": "financial_metrics-什么是总资产周转率-15",
        "title": "什么是总资产周转率？",
        "content": [
          {
            "type": "paragraph",
            "text": "总资产周转率主要观察： 公司利用资产创造收入的效率。"
          },
          {
            "type": "paragraph",
            "text": "简化理解："
          },
          {
            "type": "callout",
            "title": "总资产周转率 ≈ 营业收入 ÷ 平均总资产",
            "content": "总资产周转率 ≈ 营业收入 ÷ 平均总资产"
          },
          {
            "type": "paragraph",
            "text": "如果一家企业拥有大量资产， 但收入规模并不高， 资产使用效率可能相对较低。"
          },
          {
            "type": "paragraph",
            "text": "而轻资产企业通常可能拥有更高的资产周转效率。"
          },
          {
            "type": "paragraph",
            "text": "因此，资产周转率同样需要结合商业模式和行业特点判断。"
          }
        ]
      },
      {
        "id": "financial_metrics-为什么现金流指标非常重要-16",
        "title": "为什么现金流指标非常重要？",
        "content": [
          {
            "type": "paragraph",
            "text": "第 9 篇已经介绍过， 利润和现金并不是完全相同的概念。"
          },
          {
            "type": "paragraph",
            "text": "对投资者来说， 一个非常重要的问题是： 公司账面上的利润，最终有没有转化成现金？"
          },
          {
            "type": "paragraph",
            "text": "因此，在研究公司时， 应该特别关注经营活动产生的现金流。"
          },
          {
            "type": "callout",
            "title": "长期来看，一家优秀企业不仅需要持续创造利润， 还需要持续产生健康的经营现金流。",
            "content": "长期来看，一家优秀企业不仅需要持续创造利润， 还需要持续产生健康的经营现金流。"
          }
        ]
      },
      {
        "id": "financial_metrics-经营现金流和净利润应该怎么看-17",
        "title": "经营现金流和净利润应该怎么看？",
        "content": [
          {
            "type": "paragraph",
            "text": "一个非常实用的观察方法， 是把经营活动现金流与净利润放在一起。"
          },
          {
            "type": "paragraph",
            "text": "如果公司长期净利润增长， 同时经营现金流也能够稳定增长， 通常说明利润具有较好的现金支撑。"
          },
          {
            "type": "paragraph",
            "text": "如果净利润长期很高， 但经营现金流长期明显偏弱， 就值得进一步研究。"
          },
          {
            "type": "paragraph",
            "text": "这并不意味着 “经营现金流小于净利润就一定有问题”， 而是提醒投资者进一步理解利润的形成过程。"
          }
        ]
      },
      {
        "id": "financial_metrics-roe-可以进一步拆解吗-18",
        "title": "ROE 可以进一步拆解吗？",
        "content": [
          {
            "type": "paragraph",
            "text": "可以。"
          },
          {
            "type": "paragraph",
            "text": "这是财务分析中非常重要的一步。"
          },
          {
            "type": "paragraph",
            "text": "经典的杜邦分析可以把 ROE 拆解为几个部分， 用来观察企业高 ROE 到底来自哪里。"
          },
          {
            "type": "callout",
            "title": "ROE ≈ 净利率 × 总资产周转率 × 权益乘数",
            "content": "三个部分分别帮助我们理解盈利能力、 资产使用效率和财务杠杆。"
          },
          {
            "type": "paragraph",
            "text": "例如："
          },
          {
            "type": "paragraph",
            "text": "所以看到高 ROE 时， 最重要的问题不是“高不高”， 而是： “为什么高？”"
          }
        ]
      },
      {
        "id": "financial_metrics-财务指标最重要的是趋势-19",
        "title": "财务指标最重要的是趋势",
        "content": [
          {
            "type": "paragraph",
            "text": "财务指标不能只看一个时间点。"
          },
          {
            "type": "paragraph",
            "text": "假设一家公司的 ROE 是："
          },
          {
            "type": "paragraph",
            "text": "即使今年 ROE 仍然不低， 但趋势已经发生变化。"
          },
          {
            "type": "paragraph",
            "text": "如果同时发现毛利率下降、 净利率下降、应收账款增加， 那么就应该进一步研究公司竞争力是否正在发生变化。"
          },
          {
            "type": "callout",
            "title": "财务分析不是寻找一个漂亮的数字， 而是观察一组数字长期如何变化。",
            "content": "财务分析不是寻找一个漂亮的数字， 而是观察一组数字长期如何变化。"
          }
        ]
      },
      {
        "id": "financial_metrics-为什么要和同行比较-20",
        "title": "为什么要和同行比较？",
        "content": [
          {
            "type": "paragraph",
            "text": "财务指标脱离行业背景以后， 很容易产生错误判断。"
          },
          {
            "type": "paragraph",
            "text": "假设一家公司的净利率是 8%。"
          },
          {
            "type": "paragraph",
            "text": "单独看 8% 很难判断好坏。"
          },
          {
            "type": "paragraph",
            "text": "如果同行平均只有 3%， 那么 8% 可能非常优秀。"
          },
          {
            "type": "paragraph",
            "text": "但如果同行普遍达到 20%， 那么 8% 可能就相对一般。"
          },
          {
            "type": "callout",
            "title": "财务指标应该同时进行三种比较：",
            "content": "公司自身历史比较、 同行业公司比较、 公司与自身商业模式比较。"
          }
        ]
      },
      {
        "id": "financial_metrics-什么样的财务数据通常更值得关注-21",
        "title": "什么样的财务数据通常更值得关注？",
        "content": [
          {
            "type": "paragraph",
            "text": "对一家成熟、健康的企业来说， 我们通常希望看到一组相互匹配的数据。"
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "收入增长",
                "text": "主营业务规模持续扩大。"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "利润增长",
                "text": "收入增长能够转化成盈利增长。"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "利润率稳定",
                "text": "毛利率和净利率没有持续恶化。"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "ROE 健康",
                "text": "股东资本能够持续产生较好的回报。"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "现金流稳定",
                "text": "利润具有较好的现金支撑。"
              }
            ]
          }
        ]
      },
      {
        "id": "financial_metrics-哪些变化值得投资者警惕-22",
        "title": "哪些变化值得投资者警惕？",
        "content": [
          {
            "type": "paragraph",
            "text": "财务分析不仅是寻找优点， 同样需要寻找潜在风险。"
          },
          {
            "type": "paragraph",
            "text": "这些现象都不能直接证明公司有问题， 但都值得继续研究。"
          },
          {
            "type": "paragraph",
            "text": "财务指标更像是 “问题雷达”， 而不是简单的“好坏评分器”。"
          }
        ]
      },
      {
        "id": "financial_metrics-用一个例子理解财务指标-23",
        "title": "用一个例子理解财务指标",
        "content": [
          {
            "type": "paragraph",
            "text": "假设有两家公司 A 和 B。"
          },
          {
            "type": "paragraph",
            "text": "两家公司营业收入都是 100 亿元。"
          },
          {
            "type": "paragraph",
            "text": "从这些指标看， A 公司似乎拥有更好的盈利能力和资本回报能力。"
          },
          {
            "type": "paragraph",
            "text": "但是研究不能到这里结束。"
          },
          {
            "type": "paragraph",
            "text": "我们还应该继续问："
          },
          {
            "type": "paragraph",
            "text": "这就是财务指标真正的使用方式： 指标负责提出问题，研究负责寻找答案。"
          }
        ]
      },
      {
        "id": "financial_metrics-建立自己的财务指标分析框架-24",
        "title": "建立自己的财务指标分析框架",
        "content": [
          {
            "type": "paragraph",
            "text": "到这里，可以把本篇内容浓缩成一个简单的分析框架。"
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "第一步：看增长",
                "text": "收入和净利润有没有增长？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "第二步：看盈利",
                "text": "毛利率、净利率和 ROE 怎么样？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "第三步：看效率",
                "text": "资产、存货和应收账款使用效率怎么样？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "第四步：看风险",
                "text": "负债和短期偿债能力是否健康？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "第五步：看现金",
                "text": "利润有没有真正转化为经营现金流？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "第六步：看趋势",
                "text": "这些指标是在改善还是恶化？"
              }
            ]
          }
        ]
      },
      {
        "id": "financial_metrics-不要孤立使用任何一个财务指标-25",
        "title": "不要孤立使用任何一个财务指标",
        "content": [
          {
            "type": "paragraph",
            "text": "这是本篇最重要的原则之一。"
          },
          {
            "type": "paragraph",
            "text": "没有任何一个财务指标能够单独判断一家公司的好坏。"
          },
          {
            "type": "paragraph",
            "text": "例如："
          },
          {
            "type": "paragraph",
            "text": "所以真正专业的财务分析， 通常需要把多个指标放在一起观察。"
          },
          {
            "type": "callout",
            "title": "单个指标看“点”，多个指标看“面”， 长期趋势才能帮助我们理解“变化”。",
            "content": "单个指标看“点”，多个指标看“面”， 长期趋势才能帮助我们理解“变化”。"
          }
        ]
      },
      {
        "id": "financial_metrics-财务指标最终要回到公司经营-26",
        "title": "财务指标最终要回到公司经营",
        "content": [
          {
            "type": "paragraph",
            "text": "学习财务指标的最终目的， 并不是记住几十个公式。"
          },
          {
            "type": "paragraph",
            "text": "真正重要的是通过指标重新理解公司的经营。"
          },
          {
            "type": "paragraph",
            "text": "例如："
          },
          {
            "type": "paragraph",
            "text": "当这些问题能够与公司的商业模式、 行业地位和竞争优势联系起来时， 财务指标才真正发挥了作用。"
          }
        ]
      },
      {
        "id": "financial_metrics-本篇总结-27",
        "title": "本篇总结",
        "content": [
          {
            "type": "paragraph",
            "text": "财务指标是连接 财务报表 和 公司分析 的重要桥梁。"
          },
          {
            "type": "paragraph",
            "text": "最后记住："
          },
          {
            "type": "callout",
            "title": "不要为了寻找“最好的指标”， 而忽略整个公司的经营逻辑。",
            "content": "真正值得研究的是： 增长、盈利、效率、财务结构和现金流， 能不能长期形成一个相互匹配的整体。"
          }
        ]
      }
    ]
  },
  {
    "group": "stock-foundation",
    "file": "financial_statements.html",
    "title": "三大财务报表",
    "sections": [
      {
        "id": "financial_statements-什么是财务报表-1",
        "title": "什么是财务报表？",
        "content": [
          {
            "type": "paragraph",
            "text": "如果说第 8 篇是在回答 “一家上市公司到底是做什么的？”， 那么这一篇开始，我们就要进一步回答： “这家公司经营得怎么样？”"
          },
          {
            "type": "paragraph",
            "text": "财务报表是研究上市公司最重要的基础资料之一。 利润表告诉我们公司赚了多少钱， 资产负债表告诉我们公司拥有和欠下什么， 现金流量表则告诉我们这些经营活动最终有没有带来真正的现金。"
          },
          {
            "type": "paragraph",
            "text": "财务报表可以理解为一家公司的 “经营体检报告”。"
          },
          {
            "type": "paragraph",
            "text": "一家公司每天都在采购、生产、销售、收款、付款、 借钱、还债、投资和经营。 这些复杂的经营活动最终都会以财务数据的形式体现出来。"
          },
          {
            "type": "paragraph",
            "text": "对投资者来说，财务报表并不是单纯的一堆数字。 更重要的是通过这些数字理解： 公司怎么赚钱、赚了多少、拥有多少资产、 承担多少债务，以及有没有真正产生现金。"
          },
          {
            "type": "callout",
            "title": "投资者真正需要关注的不是数字本身。",
            "content": "而是数字背后的经营逻辑，以及这些数字是否能够互相验证。"
          }
        ]
      },
      {
        "id": "financial_statements-三大财务报表分别是什么-2",
        "title": "三大财务报表分别是什么？",
        "content": [
          {
            "type": "paragraph",
            "text": "上市公司的财务报告中，最核心的三张报表通常是："
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "利润表",
                "text": "主要回答： 公司赚了多少钱？ 核心内容包括收入、成本、费用、 营业利润、利润总额和净利润等。"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "资产负债表",
                "text": "主要回答： 公司现在有什么，以及欠别人多少？ 核心内容包括资产、负债和股东权益。"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "现金流量表",
                "text": "主要回答： 公司真正收到和支付了多少现金？ 核心内容包括经营、投资和筹资活动产生的现金流。"
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "这三张表不是三个完全独立的东西。 它们实际上从不同角度描述同一家公司的经营活动。"
          }
        ]
      },
      {
        "id": "financial_statements-第一张表-利润表-3",
        "title": "第一张表：利润表",
        "content": [
          {
            "type": "paragraph",
            "text": "利润表是投资者最容易接触到的一张财务报表。 它主要描述公司在某一个期间内 赚了多少钱，以及这些利润是怎么形成的。"
          },
          {
            "type": "paragraph",
            "text": "例如，一家公司一年卖出了 100 亿元的产品， 但生产产品需要花掉 60 亿元， 销售、管理、研发等还需要支出 20 亿元， 最后留下来的利润就远远低于 100 亿元收入。"
          },
          {
            "type": "paragraph",
            "text": "因此，看利润表不能只看“营业收入”， 还需要继续往下看成本、费用和最终利润。"
          }
        ]
      },
      {
        "id": "financial_statements-什么是营业收入-4",
        "title": "什么是营业收入？",
        "content": [
          {
            "type": "paragraph",
            "text": "营业收入可以简单理解为： 公司通过主要经营活动获得的收入。"
          },
          {
            "type": "paragraph",
            "text": "制造企业可能通过销售产品获得收入， 软件公司可能通过软件和服务获得收入， 银行主要通过利息和相关金融业务获得收入。"
          },
          {
            "type": "paragraph",
            "text": "对投资者来说，一个非常重要的问题是： 公司的收入是否在持续增长？"
          },
          {
            "type": "paragraph",
            "text": "如果一家公司的收入从 100 亿元增长到 120 亿元， 表面上说明业务规模扩大了。 但还不能直接得出“公司变得更好了”的结论。"
          },
          {
            "type": "paragraph",
            "text": "因为收入增长以后，还要继续观察： 利润有没有增长、现金有没有增加， 以及这种增长是不是通过大量赊账或者降价换来的。"
          }
        ]
      },
      {
        "id": "financial_statements-成本和费用去了哪里-5",
        "title": "成本和费用去了哪里？",
        "content": [
          {
            "type": "paragraph",
            "text": "公司获得收入并不意味着这些收入就是利润。"
          },
          {
            "type": "paragraph",
            "text": "企业在经营过程中需要承担原材料、 商品采购、人工、研发、销售、管理、 财务等各种成本和费用。"
          },
          {
            "type": "paragraph",
            "text": "因此可以建立一个非常简单的理解："
          },
          {
            "type": "callout",
            "title": "收入 − 成本和费用 ≈ 利润",
            "content": "实际财务报表会更加复杂，但这个关系非常适合初学者建立基本概念。"
          },
          {
            "type": "paragraph",
            "text": "投资者不仅要看收入增长， 还应该观察公司为了获得这些收入付出了多大的成本。"
          }
        ]
      },
      {
        "id": "financial_statements-什么是净利润-6",
        "title": "什么是净利润？",
        "content": [
          {
            "type": "paragraph",
            "text": "净利润是利润表中非常重要的一项指标， 可以理解为公司在扣除相关成本、费用、 税费等之后最终形成的利润。"
          },
          {
            "type": "paragraph",
            "text": "很多投资者会直接关注净利润增长率。 但单独看净利润仍然不够。"
          },
          {
            "type": "paragraph",
            "text": "例如："
          },
          {
            "type": "paragraph",
            "text": "三种情况都叫“收入增长”， 但公司的经营质量显然不同。"
          },
          {
            "type": "paragraph",
            "text": "所以阅读利润表时， 应该同时观察 收入、成本、利润以及利润率的变化。"
          }
        ]
      },
      {
        "id": "financial_statements-第二张表-资产负债表-7",
        "title": "第二张表：资产负债表",
        "content": [
          {
            "type": "paragraph",
            "text": "如果利润表描述的是 “一段时间内发生了什么”， 那么资产负债表更像是一张 “某个时间点的公司快照”。"
          },
          {
            "type": "paragraph",
            "text": "它告诉我们在某一个报告期末， 公司拥有多少资产， 承担多少负债， 以及股东拥有多少权益。"
          },
          {
            "type": "callout",
            "title": "资产 = 负债 + 股东权益",
            "content": "这是理解资产负债表最重要的一条关系。"
          }
        ]
      },
      {
        "id": "financial_statements-什么是资产-8",
        "title": "什么是资产？",
        "content": [
          {
            "type": "paragraph",
            "text": "资产可以简单理解为： 公司拥有或者控制、并能够带来经济利益的资源。"
          },
          {
            "type": "paragraph",
            "text": "常见资产包括："
          },
          {
            "type": "paragraph",
            "text": "不同类型公司的资产结构差异非常大。"
          },
          {
            "type": "paragraph",
            "text": "制造企业可能拥有大量厂房、设备和存货， 软件企业则可能拥有相对较少的固定资产。"
          },
          {
            "type": "paragraph",
            "text": "因此分析资产时不能简单地认为 “资产越多越好”， 而应该结合公司的商业模式来看。"
          }
        ]
      },
      {
        "id": "financial_statements-什么是负债-9",
        "title": "什么是负债？",
        "content": [
          {
            "type": "paragraph",
            "text": "负债可以理解为： 公司未来需要偿还或者履行的义务。"
          },
          {
            "type": "paragraph",
            "text": "常见负债包括银行借款、应付账款、 应付债券以及其他经营性负债。"
          },
          {
            "type": "paragraph",
            "text": "负债本身并不是坏事。"
          },
          {
            "type": "paragraph",
            "text": "一家公司合理利用债务， 可以扩大生产、建设工厂、 进行研发或者进行并购。"
          },
          {
            "type": "paragraph",
            "text": "真正需要关注的是： 公司的债务规模是否与盈利能力和现金流相匹配。"
          },
          {
            "type": "callout",
            "title": "高负债不一定危险，无法承受的高负债才危险。",
            "content": "判断债务质量需要结合行业、利息支出、 现金流和偿债能力一起分析。"
          }
        ]
      },
      {
        "id": "financial_statements-什么是股东权益-10",
        "title": "什么是股东权益？",
        "content": [
          {
            "type": "paragraph",
            "text": "在最简单的理解下："
          },
          {
            "type": "callout",
            "title": "股东权益 = 资产 − 负债",
            "content": "它代表在扣除公司的负债之后， 归属于股东的权益。"
          },
          {
            "type": "paragraph",
            "text": "股东权益并不等于股票当前的市场价值。"
          },
          {
            "type": "paragraph",
            "text": "例如一家公司的账面净资产可能只有 500 亿元， 但股票市场给它的总市值可能达到 1000 亿元， 也可能只有 300 亿元。"
          },
          {
            "type": "paragraph",
            "text": "这也是为什么后面的估值分析非常重要： 账面价值和市场价格是两个不同的概念。"
          }
        ]
      },
      {
        "id": "financial_statements-第三张表-现金流量表-11",
        "title": "第三张表：现金流量表",
        "content": [
          {
            "type": "paragraph",
            "text": "现金流量表是很多初学者最容易忽略， 但实际上非常重要的一张报表。"
          },
          {
            "type": "paragraph",
            "text": "它关注的不是“利润是多少”， 而是： 公司在一段时间里真正收到了多少现金， 又支付了多少现金。"
          },
          {
            "type": "paragraph",
            "text": "这一区别非常重要。"
          },
          {
            "type": "paragraph",
            "text": "因为利润是一种会计口径， 而现金则是公司真正可以拿来支付工资、 购买设备、偿还债务、分红或者继续投资的资源。"
          }
        ]
      },
      {
        "id": "financial_statements-现金流量表主要看哪三类现金流-12",
        "title": "现金流量表主要看哪三类现金流？",
        "content": [
          {
            "type": "concepts",
            "items": [
              {
                "title": "经营活动现金流",
                "text": "主要反映公司日常经营活动产生和使用的现金。 例如销售收款、采购付款、 支付工资和税费等。"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "投资活动现金流",
                "text": "主要反映公司购买或出售长期资产、 对外投资等活动产生的现金流。"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "筹资活动现金流",
                "text": "主要反映公司借钱、还债、 融资以及向股东分红等活动产生的现金流。"
              }
            ]
          }
        ]
      },
      {
        "id": "financial_statements-为什么利润和现金可能不一样-13",
        "title": "为什么利润和现金可能不一样？",
        "content": [
          {
            "type": "paragraph",
            "text": "这是理解财务报表时最重要的问题之一。"
          },
          {
            "type": "paragraph",
            "text": "假设一家企业卖出了 10 亿元的产品， 但其中有 3 亿元还没有收到客户的钱。"
          },
          {
            "type": "paragraph",
            "text": "从会计角度看，这部分销售可能已经形成收入， 但公司实际上还没有收到对应的现金。"
          },
          {
            "type": "paragraph",
            "text": "因此可能出现："
          },
          {
            "type": "paragraph",
            "text": "这并不意味着公司一定存在问题， 但值得进一步研究。"
          },
          {
            "type": "callout",
            "title": "利润告诉你“账面上赚了多少”， 现金流帮助你判断“这些利润有没有真正转化成现金”。",
            "content": "利润告诉你“账面上赚了多少”， 现金流帮助你判断“这些利润有没有真正转化成现金”。"
          }
        ]
      },
      {
        "id": "financial_statements-三张报表是如何连接起来的-14",
        "title": "三张报表是如何连接起来的？",
        "content": [
          {
            "type": "paragraph",
            "text": "真正开始学习财务分析以后， 最重要的不是分别记住三张表， 而是理解它们之间的联系。"
          },
          {
            "type": "paragraph",
            "text": "例如："
          },
          {
            "type": "paragraph",
            "text": "这就是财务分析非常重要的思维： 不要孤立地看一个数字，而要看数字之间的关系。"
          }
        ]
      },
      {
        "id": "financial_statements-为什么要特别关注应收账款-15",
        "title": "为什么要特别关注应收账款？",
        "content": [
          {
            "type": "paragraph",
            "text": "应收账款代表客户已经欠公司的钱。"
          },
          {
            "type": "paragraph",
            "text": "对正常成长的公司来说， 应收账款增加并不奇怪。"
          },
          {
            "type": "paragraph",
            "text": "但如果出现： 收入增长很快，应收账款增长更快， 经营现金流却没有同步增长， 就值得进一步研究。"
          },
          {
            "type": "paragraph",
            "text": "可能的原因包括销售政策变化、 客户付款周期变长， 或者公司为了推动销售给予了更多信用。"
          },
          {
            "type": "paragraph",
            "text": "因此，应收账款本身不是坏指标， 关键是它与收入和现金流之间是否协调。"
          }
        ]
      },
      {
        "id": "financial_statements-为什么要关注存货-16",
        "title": "为什么要关注存货？",
        "content": [
          {
            "type": "paragraph",
            "text": "存货包括企业已经采购或生产， 但还没有销售出去的商品和产品。"
          },
          {
            "type": "paragraph",
            "text": "对制造业、零售业等行业来说， 存货是非常重要的经营资产。"
          },
          {
            "type": "paragraph",
            "text": "如果公司业务增长， 存货适度增长通常是正常现象。"
          },
          {
            "type": "paragraph",
            "text": "但如果出现： 收入增长放缓甚至下降， 存货却持续快速增长， 就需要考虑产品是否出现销售压力。"
          },
          {
            "type": "callout",
            "title": "财务分析的核心不是“看到增长就高兴”， 而是判断这种增长是否合理。",
            "content": "财务分析的核心不是“看到增长就高兴”， 而是判断这种增长是否合理。"
          }
        ]
      },
      {
        "id": "financial_statements-如何理解公司的债务-17",
        "title": "如何理解公司的债务？",
        "content": [
          {
            "type": "paragraph",
            "text": "公司借钱本身并不是坏事。"
          },
          {
            "type": "paragraph",
            "text": "很多优秀企业也会使用债务融资， 因为合理的财务杠杆能够提高资金使用效率。"
          },
          {
            "type": "paragraph",
            "text": "但是投资者需要继续问三个问题："
          },
          {
            "type": "paragraph",
            "text": "如果企业借钱主要用于扩大高回报业务， 债务可能成为增长工具。"
          },
          {
            "type": "paragraph",
            "text": "如果企业不断借新债偿还旧债， 同时经营现金流持续恶化， 风险就会明显增加。"
          }
        ]
      },
      {
        "id": "financial_statements-如何判断一家公司的财务质量-18",
        "title": "如何判断一家公司的财务质量？",
        "content": [
          {
            "type": "paragraph",
            "text": "学会三张表以后， 可以开始建立一个非常基础的判断框架。"
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "收入",
                "text": "公司业务规模有没有持续扩大？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "利润",
                "text": "收入增长有没有转化成利润增长？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "资产",
                "text": "公司增加的资产是不是有质量？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "负债",
                "text": "债务规模是否处于合理水平？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "现金流",
                "text": "利润最终有没有转化为真实现金？"
              }
            ]
          }
        ]
      },
      {
        "id": "financial_statements-用一个简单例子理解三张表-19",
        "title": "用一个简单例子理解三张表",
        "content": [
          {
            "type": "paragraph",
            "text": "假设有一家制造企业， 一年实现营业收入 100 亿元。"
          },
          {
            "type": "paragraph",
            "text": "公司生产和销售这些产品花费了 70 亿元， 其他经营费用为 10 亿元， 最终形成了一定规模的净利润。"
          },
          {
            "type": "paragraph",
            "text": "这部分信息主要体现在 利润表中。"
          },
          {
            "type": "paragraph",
            "text": "同时，公司拥有 80 亿元资产， 其中包括现金、存货、厂房和设备， 同时承担 30 亿元负债。"
          },
          {
            "type": "paragraph",
            "text": "这些信息主要体现在 资产负债表中。"
          },
          {
            "type": "paragraph",
            "text": "另外，公司在销售产品以后， 有部分客户还没有付款， 同时公司又购买了一批新的设备。"
          },
          {
            "type": "paragraph",
            "text": "这些收付款活动则会进一步体现在 现金流量表中。"
          },
          {
            "type": "callout",
            "title": "同一家公司、同一段经营活动， 可以同时在三张报表中留下不同的痕迹。",
            "content": "这就是三张财务报表真正的关系。"
          }
        ]
      },
      {
        "id": "financial_statements-初学者应该按照什么顺序看财务报表-20",
        "title": "初学者应该按照什么顺序看财务报表？",
        "content": [
          {
            "type": "paragraph",
            "text": "第一次研究一家公司的财务数据时， 没有必要一开始就把所有科目全部看完。"
          },
          {
            "type": "paragraph",
            "text": "可以按照下面的顺序建立基本框架："
          }
        ]
      },
      {
        "id": "financial_statements-初学者最容易犯的几个错误-21",
        "title": "初学者最容易犯的几个错误",
        "content": [
          {
            "type": "concepts",
            "items": [
              {
                "title": "只看净利润",
                "text": "忽略收入质量、现金流和资产负债结构。"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "看到收入增长就认为公司很好",
                "text": "没有进一步分析成本、利润和现金流。"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "认为负债越低越好",
                "text": "忽略行业特点和企业合理使用杠杆的能力。"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "只看单个季度",
                "text": "忽略季节性和长期趋势。"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "只看绝对数字",
                "text": "忽略增长率、利润率以及同行业比较。"
              }
            ]
          }
        ]
      },
      {
        "id": "financial_statements-为什么一定要看多个报告期-22",
        "title": "为什么一定要看多个报告期？",
        "content": [
          {
            "type": "paragraph",
            "text": "单独看一个年度或者一个季度， 很难判断公司的真实变化。"
          },
          {
            "type": "paragraph",
            "text": "例如一家公司的净利润今年是 10 亿元， 单独看这个数字几乎没有意义。"
          },
          {
            "type": "paragraph",
            "text": "如果进一步发现："
          },
          {
            "type": "paragraph",
            "text": "那么我们才开始看到一个完整的增长趋势。"
          },
          {
            "type": "paragraph",
            "text": "因此研究财务报表时， 应该尽量观察多个年度、多个季度， 而不是只看最新的一期数据。"
          },
          {
            "type": "callout",
            "title": "财务分析真正关注的是“变化”，而不仅仅是“结果”。",
            "content": "财务分析真正关注的是“变化”，而不仅仅是“结果”。"
          }
        ]
      },
      {
        "id": "financial_statements-建立自己的财务报表阅读框架-23",
        "title": "建立自己的财务报表阅读框架",
        "content": [
          {
            "type": "paragraph",
            "text": "到这里，可以把三张报表浓缩成一个非常简单的框架："
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "利润表",
                "text": "公司有没有赚钱？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "资产负债表",
                "text": "公司家底怎么样？"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "现金流量表",
                "text": "公司有没有真正产生现金？"
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "再进一步，可以把它们连接起来："
          },
          {
            "type": "callout",
            "title": "收入 → 利润 → 资产 → 现金流",
            "content": "然后继续追问： 这些变化是否合理？ 是否能够持续？ 是否符合公司的商业模式？"
          }
        ]
      },
      {
        "id": "financial_statements-从财务报表进入财务指标-24",
        "title": "从财务报表进入财务指标",
        "content": [
          {
            "type": "paragraph",
            "text": "三大财务报表解决的是 “公司发生了什么”。"
          },
          {
            "type": "paragraph",
            "text": "但投资者还需要进一步回答： “这些数据到底好不好？”"
          },
          {
            "type": "paragraph",
            "text": "这就需要进入下一层： 财务指标分析。"
          },
          {
            "type": "paragraph",
            "text": "例如： 毛利率、净利率、ROE、ROA、 资产负债率、流动比率、 应收账款周转率、存货周转率、 经营现金流等。"
          },
          {
            "type": "paragraph",
            "text": "这些指标并不是凭空产生的， 它们本质上都是从财务报表中的数据进一步计算出来的。"
          },
          {
            "type": "callout",
            "title": "报表是原始数据，指标是对报表数据的进一步加工。",
            "content": "所以真正理解财务指标之前， 必须先理解三张财务报表。"
          }
        ]
      },
      {
        "id": "financial_statements-本篇总结-25",
        "title": "本篇总结",
        "content": [
          {
            "type": "paragraph",
            "text": "三大财务报表分别从不同角度描述一家公司的经营情况。"
          },
          {
            "type": "paragraph",
            "text": "对初学者来说，暂时不需要记住所有会计科目。 更重要的是先形成一个基本思维："
          },
          {
            "type": "callout",
            "title": "先看公司赚不赚钱，再看资产负债是否健康， 最后看利润有没有真正转化成现金。",
            "content": "先看公司赚不赚钱，再看资产负债是否健康， 最后看利润有没有真正转化成现金。"
          },
          {
            "type": "paragraph",
            "text": "当你能够用这三个角度去观察一家上市公司， 就已经从单纯“看股票行情”， 开始进入真正的“公司研究”阶段。"
          }
        ]
      }
    ]
  },
  {
    "group": "market-data",
    "file": "historical_data.html",
    "title": "什么是历史行情？",
    "sections": [
      {
        "id": "historical_data-什么是历史行情-1",
        "title": "什么是历史行情？",
        "content": [
          {
            "type": "paragraph",
            "text": "实时行情告诉我们股票“现在发生了什么”， 而历史行情则告诉我们“过去发生了什么”。 当我们希望查看一只股票过去某一天的价格、 某一段时间的成交量， 或者研究过去数年的价格变化时， 就需要使用历史行情数据。 本篇将从时间维度理解历史行情， 建立交易日期、历史价格、历史成交和时间序列等基础概念， 并进一步理解历史行情应该如何保存和查询。"
          },
          {
            "type": "paragraph",
            "text": "历史行情， 可以简单理解为已经发生过的股票市场行情数据。"
          },
          {
            "type": "paragraph",
            "text": "如果实时行情描述的是："
          },
          {
            "type": "paragraph",
            "text": "“现在这只股票多少钱？”"
          },
          {
            "type": "paragraph",
            "text": "那么历史行情描述的就是："
          },
          {
            "type": "paragraph",
            "text": "“过去某个时间，这只股票是什么价格、发生了多少成交？”"
          },
          {
            "type": "paragraph",
            "text": "例如，我们可能希望知道："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "某只股票 2025 年 6 月 18 日的收盘价是多少？",
              "过去一个月每天的最高价和最低价是多少？",
              "某一年每天的成交量如何变化？",
              "某个历史区间内累计成交额是多少？",
              "一只股票过去几年价格经历了怎样的变化？"
            ]
          },
          {
            "type": "paragraph",
            "text": "这些问题都属于历史行情数据的应用范围。"
          },
          {
            "type": "callout",
            "title": "简单理解：",
            "content": "实时行情关注“现在”， 历史行情关注“过去”。"
          }
        ]
      },
      {
        "id": "historical_data-实时行情与历史行情有什么区别-2",
        "title": "实时行情与历史行情有什么区别？",
        "content": [
          {
            "type": "paragraph",
            "text": "实时行情和历史行情并不是两套完全无关的数据。 从某种角度看， 实时行情其实是在不断产生新的市场数据， 而这些已经发生的数据经过整理、确认和保存， 就可以成为历史行情的一部分。"
          },
          {
            "type": "paragraph",
            "text": "可以把它理解成："
          },
          {
            "type": "paragraph",
            "text": "实时行情 → 成交发生 → 数据记录 → 历史行情"
          },
          {
            "type": "paragraph",
            "text": "两者最大的区别在于时间位置。"
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "实时行情",
                "text": "01 关注当前市场正在发生的价格与成交变化。"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "历史行情",
                "text": "02 关注已经发生并被记录下来的价格与成交数据。"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "共同基础",
                "text": "03 两者最终都来源于市场中的交易与行情事件。"
              }
            ]
          }
        ]
      },
      {
        "id": "historical_data-为什么历史行情一定要有时间-3",
        "title": "为什么历史行情一定要有时间？",
        "content": [
          {
            "type": "paragraph",
            "text": "历史行情最重要的特征之一，就是它必须具有明确的时间维度。"
          },
          {
            "type": "paragraph",
            "text": "如果只保存："
          },
          {
            "type": "paragraph",
            "text": "价格 = 100.25"
          },
          {
            "type": "paragraph",
            "text": "那么这条数据几乎没有办法作为历史行情使用。 我们至少需要知道："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "这是什么股票？",
              "这个价格发生在什么时候？",
              "这是哪个交易日？",
              "这是开盘价、收盘价还是其他价格？",
              "数据属于哪个时间周期？"
            ]
          },
          {
            "type": "paragraph",
            "text": "因此，一条完整的历史行情记录， 通常至少需要同时包含："
          },
          {
            "type": "callout",
            "title": "标的 + 时间 + 行情数据",
            "content": "例如： 600519.SH 2026-09-18 收盘价：……"
          },
          {
            "type": "paragraph",
            "text": "时间不是历史行情的附属信息， 而是历史行情能够成立的基础。"
          }
        ]
      },
      {
        "id": "historical_data-什么是交易日期-4",
        "title": "什么是交易日期？",
        "content": [
          {
            "type": "paragraph",
            "text": "在股票历史数据中， 经常会看到一个非常重要的字段： 交易日期（Trading Date）。"
          },
          {
            "type": "paragraph",
            "text": "它表示这条行情数据对应的市场交易日期。"
          },
          {
            "type": "paragraph",
            "text": "例如："
          },
          {
            "type": "callout",
            "title": "symbol：600519.SH",
            "content": "trading_date：2026-09-18 close：……"
          },
          {
            "type": "paragraph",
            "text": "这里的交易日期并不只是普通的自然日期。 它与交易所的交易日历有关。"
          },
          {
            "type": "paragraph",
            "text": "如果某一天市场休市， 那么通常不会存在对应的正常日线成交记录。"
          },
          {
            "type": "paragraph",
            "text": "因此，查询历史行情时， “日期范围”实际上应该理解为："
          },
          {
            "type": "paragraph",
            "text": "某个交易日期范围。"
          }
        ]
      },
      {
        "id": "historical_data-什么是历史价格-5",
        "title": "什么是历史价格？",
        "content": [
          {
            "type": "paragraph",
            "text": "历史价格就是过去某个时间点或某个交易周期内形成的价格数据。"
          },
          {
            "type": "paragraph",
            "text": "最常见的日线行情中， 通常可以看到："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "开盘价：该交易周期开始时形成的价格。",
              "最高价：该交易周期内出现的最高价格。",
              "最低价：该交易周期内出现的最低价格。",
              "收盘价：该交易周期结束时形成的价格。"
            ]
          },
          {
            "type": "paragraph",
            "text": "这四个价格经常被称为： OHLC。"
          },
          {
            "type": "paragraph",
            "text": "它们是后续学习 K 线最重要的基础。 下一篇课程会专门讨论 K 线， 因此这里先建立概念， 不急着深入 K 线形态和分析方法。"
          }
        ]
      },
      {
        "id": "historical_data-什么是历史成交-6",
        "title": "什么是历史成交？",
        "content": [
          {
            "type": "paragraph",
            "text": "历史行情不只有价格。 与价格同时记录的， 还有市场成交情况。"
          },
          {
            "type": "paragraph",
            "text": "最常见的成交字段包括："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "成交量：一定时间内形成的成交数量。",
              "成交额：一定时间内形成的成交金额。",
              "换手率：成交量相对于流通股本等基础数据计算得到的指标。"
            ]
          },
          {
            "type": "paragraph",
            "text": "例如一条日线数据可能同时包含："
          },
          {
            "type": "callout",
            "title": "重点提示",
            "content": "交易日期：2026-09-18 开盘价：…… 最高价：…… 最低价：…… 收盘价：…… 成交量：…… 成交额：……"
          },
          {
            "type": "paragraph",
            "text": "这样一条记录就不仅告诉我们价格是多少， 还告诉我们当天发生了多少交易。"
          }
        ]
      },
      {
        "id": "historical_data-什么是日线数据-7",
        "title": "什么是日线数据？",
        "content": [
          {
            "type": "paragraph",
            "text": "日线， 是按照一个交易日对行情进行汇总形成的数据。"
          },
          {
            "type": "paragraph",
            "text": "如果一只股票在一天中发生了大量成交， 我们没有必要在普通日线页面中展示每一笔成交。 可以把当天的市场活动汇总成一条记录。"
          },
          {
            "type": "paragraph",
            "text": "例如："
          },
          {
            "type": "callout",
            "title": "2026-09-18",
            "content": "Open：100.00 High：103.50 Low：99.20 Close：102.80 Volume：…… Amount：……"
          },
          {
            "type": "paragraph",
            "text": "这样，一天的数据就被压缩成一条结构化记录。"
          },
          {
            "type": "paragraph",
            "text": "日线数据是股票研究中最常见的历史行情形式之一， 也是后续技术分析、量化分析和回测的重要基础。"
          }
        ]
      },
      {
        "id": "historical_data-什么是行情时间序列-8",
        "title": "什么是行情时间序列？",
        "content": [
          {
            "type": "paragraph",
            "text": "当我们把同一只股票多个交易日的历史行情按照时间顺序排列， 就形成了一组非常典型的时间序列数据。"
          },
          {
            "type": "paragraph",
            "text": "例如："
          },
          {
            "type": "callout",
            "title": "重点提示",
            "content": "2026-09-14 → 收盘价…… 2026-09-15 → 收盘价…… 2026-09-16 → 收盘价…… 2026-09-17 → 收盘价…… 2026-09-18 → 收盘价……"
          },
          {
            "type": "paragraph",
            "text": "每一个日期对应一条行情记录， 多条记录按照时间先后连接起来， 就构成了股票价格的历史轨迹。"
          },
          {
            "type": "paragraph",
            "text": "这就是为什么股票行情数据特别适合使用 时间序列的方式进行组织。"
          },
          {
            "type": "paragraph",
            "text": "后续我们学习技术指标、趋势分析、 收益率计算以及量化回测时， 本质上都需要在这种时间序列上进行计算。"
          }
        ]
      },
      {
        "id": "historical_data-如何查询一段历史行情-9",
        "title": "如何查询一段历史行情？",
        "content": [
          {
            "type": "paragraph",
            "text": "实际使用历史行情时， 很少只查询一个日期。 更常见的是查询一个时间范围。"
          },
          {
            "type": "paragraph",
            "text": "例如："
          },
          {
            "type": "paragraph",
            "text": "查询 2026-01-01 到 2026-06-30 的历史行情。"
          },
          {
            "type": "paragraph",
            "text": "一个典型的查询条件可以包括："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "股票代码。",
              "开始日期。",
              "结束日期。",
              "数据周期。",
              "是否使用复权价格。"
            ]
          },
          {
            "type": "paragraph",
            "text": "最终返回的结果通常是一组按照时间排序的历史记录。"
          },
          {
            "type": "callout",
            "title": "symbol + start_date + end_date + interval",
            "content": "这会成为后续行情 API 设计中非常常见的一种查询模式。"
          }
        ]
      },
      {
        "id": "historical_data-为什么历史行情通常需要按照时间排序-10",
        "title": "为什么历史行情通常需要按照时间排序？",
        "content": [
          {
            "type": "paragraph",
            "text": "历史行情本身具有明显的时间先后关系。 因此，在读取历史数据时， 通常需要明确数据的排序方向。"
          },
          {
            "type": "paragraph",
            "text": "例如："
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "升序",
                "text": "01 从较早的交易日开始，逐渐排列到最新交易日。"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "降序",
                "text": "02 从最新交易日开始，逐渐排列到更早的交易日。"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "明确规则",
                "text": "03 API 和数据模型最好明确规定默认排序方式。"
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "对数据分析来说， 时间顺序尤其重要。 如果数据顺序错误， 收益率、移动平均线、 技术指标甚至回测结果都可能出现问题。"
          }
        ]
      },
      {
        "id": "historical_data-历史行情会不会缺数据-11",
        "title": "历史行情会不会缺数据？",
        "content": [
          {
            "type": "paragraph",
            "text": "会。 历史行情并不意味着每一个自然日都有一条数据。"
          },
          {
            "type": "paragraph",
            "text": "最常见的原因包括："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "当天不是交易日。",
              "股票处于停牌状态。",
              "数据源本身存在缺失。",
              "某些证券在特定历史阶段尚未上市。",
              "数据清洗或接口转换过程中出现问题。"
            ]
          },
          {
            "type": "paragraph",
            "text": "因此，如果查询："
          },
          {
            "type": "paragraph",
            "text": "2026-01-01 ～ 2026-01-31"
          },
          {
            "type": "paragraph",
            "text": "返回的记录数量并不一定等于 31 条。"
          },
          {
            "type": "callout",
            "title": "不要把自然日数量直接当成行情记录数量。",
            "content": "历史行情应该按照交易日来理解。"
          }
        ]
      },
      {
        "id": "historical_data-停牌期间的历史行情怎么办-12",
        "title": "停牌期间的历史行情怎么办？",
        "content": [
          {
            "type": "paragraph",
            "text": "这是历史数据中特别容易被忽略的问题。"
          },
          {
            "type": "paragraph",
            "text": "如果一只股票在某段时间处于停牌状态， 那么这段时间可能没有正常的成交价格。"
          },
          {
            "type": "paragraph",
            "text": "因此，数据系统不能为了让日期连续， 就随意把前一天的收盘价复制到每一个停牌日期。"
          },
          {
            "type": "paragraph",
            "text": "例如："
          },
          {
            "type": "callout",
            "title": "重点提示",
            "content": "09-01：有成交 09-02：有成交 09-03：停牌 09-04：停牌 09-05：复牌"
          },
          {
            "type": "paragraph",
            "text": "这里的 09-03 和 09-04 不能简单理解为“这两天的收盘价与 09-02 完全相同”。"
          },
          {
            "type": "paragraph",
            "text": "正确做法应该保留交易状态和数据缺失语义， 让使用数据的人能够知道： 这段时间没有正常交易成交。"
          }
        ]
      },
      {
        "id": "historical_data-历史行情应该如何保存-13",
        "title": "历史行情应该如何保存？",
        "content": [
          {
            "type": "paragraph",
            "text": "如果我们开始构建自己的行情数据系统， 一个非常自然的问题就是： 这些历史数据应该怎么存？"
          },
          {
            "type": "paragraph",
            "text": "最基础的思路是： 每一条历史行情记录都对应一个明确的证券和时间。"
          },
          {
            "type": "paragraph",
            "text": "例如可以抽象成："
          },
          {
            "type": "callout",
            "title": "重点提示",
            "content": "symbol trading_date open high low close volume amount"
          },
          {
            "type": "paragraph",
            "text": "多条记录组合起来， 就可以形成完整的历史行情表。"
          },
          {
            "type": "paragraph",
            "text": "在实际系统中， 还可能增加："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "数据来源。",
              "数据更新时间。",
              "数据周期。",
              "复权类型。",
              "数据版本或更新时间。"
            ]
          }
        ]
      },
      {
        "id": "historical_data-历史行情最常见的查询方式-14",
        "title": "历史行情最常见的查询方式",
        "content": [
          {
            "type": "paragraph",
            "text": "当历史数据保存下来之后， 最常见的使用方式就是查询。"
          },
          {
            "type": "paragraph",
            "text": "例如："
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "查询单日",
                "text": "01 查看某只股票某一个交易日的行情。"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "查询区间",
                "text": "02 查看开始日期到结束日期之间的完整历史行情。"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "查询最近数据",
                "text": "03 获取最近若干个交易日的行情记录。"
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "在股票研究系统中， “查询某只股票一段时间的历史行情” 是最基础也最常用的数据请求之一。"
          }
        ]
      },
      {
        "id": "historical_data-历史行情从哪里来-15",
        "title": "历史行情从哪里来？",
        "content": [
          {
            "type": "paragraph",
            "text": "历史行情并不是凭空产生的。 它通常来自交易所、券商、专业数据服务商、 金融数据平台或者其他合法的数据接口。"
          },
          {
            "type": "paragraph",
            "text": "不同数据源在以下方面可能存在差异："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "数据覆盖范围不同。",
              "历史数据长度不同。",
              "字段定义可能不同。",
              "更新时间可能不同。",
              "复权数据处理方式可能不同。",
              "数据质量和缺失情况可能不同。"
            ]
          },
          {
            "type": "paragraph",
            "text": "所以在实际构建行情系统时， 不能只考虑“有没有数据”， 还需要考虑数据的来源、定义和质量。"
          },
          {
            "type": "callout",
            "title": "同一个字段名称，不一定意味着所有数据源的定义完全相同。",
            "content": "数据接入时需要进行统一和标准化。"
          }
        ]
      },
      {
        "id": "historical_data-为什么历史行情需要保持一致性-16",
        "title": "为什么历史行情需要保持一致性？",
        "content": [
          {
            "type": "paragraph",
            "text": "历史数据最大的价值之一， 就是可以进行长期比较。"
          },
          {
            "type": "paragraph",
            "text": "如果同一只股票在不同日期的数据定义完全不同， 那么历史数据就很难用于分析。"
          },
          {
            "type": "paragraph",
            "text": "例如："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "股票代码格式需要尽可能统一。",
              "日期格式需要统一。",
              "OHLC 字段定义需要统一。",
              "成交量和成交额单位需要明确。",
              "复权与不复权数据需要明确区分。"
            ]
          },
          {
            "type": "paragraph",
            "text": "这也是为什么专业行情系统通常会设计统一的数据模型， 而不是把不同数据源返回的数据原样混在一起。"
          }
        ]
      },
      {
        "id": "historical_data-历史行情能用来做什么-17",
        "title": "历史行情能用来做什么？",
        "content": [
          {
            "type": "paragraph",
            "text": "历史行情是股票研究中非常重要的数据基础。 有了历史数据之后， 我们才能对过去的市场表现进行系统分析。"
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "趋势研究",
                "text": "01 观察价格在不同时间阶段中的变化。"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "技术分析",
                "text": "02 基于历史价格和成交数据计算技术指标。"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "量化研究",
                "text": "03 使用历史数据进行策略研究、回测和统计分析。"
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "需要注意的是， 历史数据只能告诉我们过去发生了什么。 它本身并不等于未来结果。"
          },
          {
            "type": "paragraph",
            "text": "数据分析的意义在于帮助我们建立可验证的研究过程， 而不是把历史数据直接当成未来的结论。"
          }
        ]
      },
      {
        "id": "historical_data-历史行情在-api-中应该如何表达-18",
        "title": "历史行情在 API 中应该如何表达？",
        "content": [
          {
            "type": "paragraph",
            "text": "如果要把历史行情接入一个股票研究系统， 一个常见的 API 思路就是："
          },
          {
            "type": "callout",
            "title": "股票代码",
            "content": "symbol 开始时间 start_time 结束时间 end_time 数据周期 interval"
          },
          {
            "type": "paragraph",
            "text": "例如用户可以请求："
          },
          {
            "type": "paragraph",
            "text": "某只股票 + 某个日期范围 + 日线数据"
          },
          {
            "type": "paragraph",
            "text": "系统则返回按照时间排列的一组历史行情记录。"
          },
          {
            "type": "paragraph",
            "text": "这种接口设计不仅可以用于网页展示， 也可以服务于后续的技术分析、 数据可视化和量化研究。"
          }
        ]
      },
      {
        "id": "historical_data-历史行情中的常见误区-19",
        "title": "历史行情中的常见误区",
        "content": [
          {
            "type": "paragraph",
            "text": "学习历史行情时， 以下几个问题尤其值得注意。"
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "自然日等于交易日",
                "text": "01 实际行情数据应该根据交易日历理解，而不是简单按照自然日补齐。"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "没有价格就是数据坏了",
                "text": "02 停牌、未上市或非交易日都可能导致没有正常行情记录。"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "所有历史价格都一样",
                "text": "03 不同数据源、复权方式和字段定义可能造成价格数据差异。"
              }
            ]
          }
        ]
      },
      {
        "id": "historical_data-如何阅读一份历史行情-20",
        "title": "如何阅读一份历史行情？",
        "content": [
          {
            "type": "paragraph",
            "text": "当你拿到一份股票历史行情数据时， 可以按照下面的顺序进行检查。"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "第一步：确认股票。 确认 symbol 是否对应正确的证券。",
              "第二步：确认时间。 确认数据对应的交易日期和时间范围。",
              "第三步：确认周期。 判断这是日线、分钟线还是其他周期数据。",
              "第四步：确认价格。 查看开盘、最高、最低和收盘价格。",
              "第五步：确认成交。 查看成交量、成交额等字段。",
              "第六步：确认数据口径。 判断是否复权、单位是什么、数据来自哪里。"
            ]
          },
          {
            "type": "callout",
            "title": "先确认数据是什么，再开始分析数据。",
            "content": "这是处理历史行情时非常重要的习惯。"
          }
        ]
      },
      {
        "id": "historical_data-历史行情真正记录的是什么-21",
        "title": "历史行情真正记录的是什么？",
        "content": [
          {
            "type": "paragraph",
            "text": "从更底层的角度看， 历史行情其实是在记录："
          },
          {
            "type": "paragraph",
            "text": "市场在过去某个时间发生过什么。"
          },
          {
            "type": "paragraph",
            "text": "价格记录了价格变化， 成交量记录了成交数量， 成交额记录了成交规模， 时间记录了这些事件发生的顺序。"
          },
          {
            "type": "paragraph",
            "text": "当这些数据按照时间组织起来之后， 我们就获得了一个可以被查询、 统计、分析和可视化的市场历史。"
          },
          {
            "type": "paragraph",
            "text": "所以，历史行情并不仅仅是一张“过去的价格表”。 它实际上是股票市场过去交易活动的一种结构化记录。"
          }
        ]
      },
      {
        "id": "historical_data-本篇总结-22",
        "title": "本篇总结",
        "content": [
          {
            "type": "paragraph",
            "text": "历史行情是理解股票市场时间维度的基础。 与实时行情相比， 它最大的特点是： 数据已经发生，并按照时间被记录下来。"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "实时行情主要关注当前市场正在发生的变化。",
              "历史行情记录已经发生的价格和成交。",
              "交易日期是历史行情的重要时间索引。",
              "OHLC构成常见历史价格数据的核心。",
              "成交量和成交额描述历史交易活动。",
              "时间序列让多日行情能够按照时间连接起来。",
              "数据口径决定不同历史数据能否被正确比较。"
            ]
          },
          {
            "type": "paragraph",
            "text": "到这里，我们已经完成了从实时行情到历史行情的过渡。 下一步，需要进一步理解： 一天的价格和成交数据究竟是怎样被压缩成一根 K 线的？"
          },
          {
            "type": "paragraph",
            "text": "这将进入下一篇课程。"
          }
        ]
      }
    ]
  },
  {
    "group": "quant-research",
    "file": "index.html",
    "title": "index",
    "sections": [
      {
        "id": "index-1-什么是量化分析-1",
        "title": "1. 什么是量化分析？",
        "content": [
          {
            "type": "paragraph",
            "text": "量化分析（Quantitative Analysis）是使用数学、统计学、计算机程序和数据， 将投资研究过程转化为可以计算、验证和重复执行的分析方法。"
          },
          {
            "type": "paragraph",
            "text": "如果要搭建一个长期维护的量化平台， 最重要的不是先写策略，而是先设计模块边界。"
          },
          {
            "type": "paragraph",
            "text": "数据是量化系统的地基。 如果数据存在错误，后面再复杂的因子和模型也没有意义。"
          },
          {
            "type": "paragraph",
            "text": "因子（Factor）是量化研究中用于描述资产某种特征的变量。"
          },
          {
            "type": "paragraph",
            "text": "计算出一个因子，并不代表它有效。 因子研究的核心是判断： 这个特征是否与未来收益存在稳定、可重复、具有经济意义的关系？"
          },
          {
            "type": "paragraph",
            "text": "策略层的任务是将研究逻辑转换为明确的信号。 一个好的策略定义必须能够回答“何时、买什么、买多少、何时卖”。"
          },
          {
            "type": "paragraph",
            "text": "回测（Backtesting）是将策略规则应用到历史数据， 模拟过去如果按照这套规则交易，可能产生什么结果。"
          },
          {
            "type": "paragraph",
            "text": "选出股票只是量化系统的一半。 真正决定组合风险的，还有买多少、持有多少以及如何控制集中度。"
          },
          {
            "type": "paragraph",
            "text": "很多看起来优秀的回测策略， 在加入交易成本后可能明显变差。"
          },
          {
            "type": "paragraph",
            "text": "回测中最危险的问题之一，是使用了当时不可能知道的信息。 这类问题会让策略看起来远比现实优秀。"
          },
          {
            "type": "paragraph",
            "text": "实盘系统和回测系统的最大区别在于： 回测可以重新运行，实盘则需要面对真实资金、真实订单和真实故障。"
          },
          {
            "type": "paragraph",
            "text": "如果以你现在的 STOCK LAB 为基础继续扩展， 我建议把量化研究作为独立的业务模块， 不要把因子、回测和实盘逻辑全部塞进现有行情接口中。"
          },
          {
            "type": "paragraph",
            "text": "不建议一开始就开发一个包含机器学习、自动交易、组合优化和复杂回测的庞大系统。 更合理的方法是先做出一个能够验证完整闭环的 MVP。"
          },
          {
            "type": "paragraph",
            "text": "机器学习可以成为量化系统的一部分， 但它不是量化系统的起点，也不是策略有效的保证。"
          },
          {
            "type": "paragraph",
            "text": "一个完整的量化系统，本质上是一个将投资研究流程工程化的系统。"
          },
          {
            "type": "callout",
            "title": "核心观点",
            "content": "核心观点： 量化交易不是“把几个指标写成 Python 就完成了”。 一个真正可用的量化系统，需要同时解决 数据质量、研究逻辑、策略定义、回测真实性、组合风险、交易执行和系统稳定性 等问题。 策略代码只是其中的一部分。"
          },
          {
            "type": "paragraph",
            "text": "量化分析（Quantitative Analysis）是使用数学、统计学、计算机程序和数据， 将投资研究过程转化为可以计算、验证和重复执行的分析方法。"
          },
          {
            "type": "paragraph",
            "text": "传统投资研究可能会这样进行："
          },
          {
            "type": "callout",
            "title": "重点提示",
            "content": "“我感觉这只股票趋势不错，估值也不高，可能值得买入。”"
          },
          {
            "type": "paragraph",
            "text": "量化研究则会进一步追问："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "“趋势不错”具体如何定义？",
              "“估值不高”使用什么指标衡量？",
              "这个条件在过去十年是否有效？",
              "如果同时有 3000 只股票满足条件，应该买哪些？",
              "每只股票买多少？",
              "交易成本和滑点是多少？",
              "最大回撤是多少？",
              "换一个市场环境，策略是否仍然有效？"
            ]
          },
          {
            "type": "paragraph",
            "text": "量化的价值就在于： 将模糊的投资想法转化为明确的规则，再使用历史数据检验这些规则。"
          },
          {
            "type": "heading",
            "text": "量化不等于高频交易"
          },
          {
            "type": "paragraph",
            "text": "量化是一个很大的领域，并不只指高频交易。"
          },
          {
            "type": "paragraph",
            "text": "类型｜典型特点｜常见研究内容"
          },
          {
            "type": "paragraph",
            "text": "量化选股｜根据因子筛选股票｜价值、成长、质量、动量"
          },
          {
            "type": "paragraph",
            "text": "趋势策略｜根据价格趋势交易｜均线、突破、动量"
          },
          {
            "type": "paragraph",
            "text": "均值回归｜研究价格偏离与回归｜价差、布林带、统计偏离"
          },
          {
            "type": "paragraph",
            "text": "统计套利｜研究相关资产之间的统计关系｜配对交易、协整"
          },
          {
            "type": "paragraph",
            "text": "组合优化｜在风险约束下配置资产｜权重、波动率、相关性"
          },
          {
            "type": "paragraph",
            "text": "高频 / 算法交易｜高频率、低延迟执行｜订单簿、微观结构、执行算法"
          },
          {
            "type": "paragraph",
            "text": "对个人投资者和股票研究平台而言， 最适合的起点通常是： 日线数据 + 因子研究 + 量化选股 + 组合回测。"
          }
        ]
      },
      {
        "id": "index-2-量化系统到底解决什么问题-2",
        "title": "2. 量化系统到底解决什么问题？",
        "content": [
          {
            "type": "paragraph",
            "text": "一个量化系统的目标，不是单纯生成一个“买入”或“卖出”字符串， 而是把整个研究和交易流程标准化。"
          },
          {
            "type": "heading",
            "text": "2.1 从人工判断到可执行规则"
          },
          {
            "type": "paragraph",
            "text": "例如，一个模糊的投资想法是："
          },
          {
            "type": "callout",
            "title": "重点提示",
            "content": "“选择趋势向上、估值合理、盈利质量较好的股票。”"
          },
          {
            "type": "paragraph",
            "text": "量化系统需要把它拆解为："
          },
          {
            "type": "list",
            "ordered": true,
            "items": [
              "趋势向上：收盘价高于 MA60，且 MA60 向上。",
              "估值合理：PE TTM 处于指定范围内。",
              "盈利质量较好：ROE、现金流或利润增长满足条件。",
              "股票池：只研究指定市场和可交易股票。",
              "调仓频率：每周或每月执行一次。",
              "仓位规则：最多持有 N 只股票，单只股票不超过组合的一定比例。"
            ]
          },
          {
            "type": "heading",
            "text": "2.2 量化系统的基本闭环"
          },
          {
            "type": "paragraph",
            "text": "↓"
          },
          {
            "type": "paragraph",
            "text": "↓"
          },
          {
            "type": "paragraph",
            "text": "↓"
          },
          {
            "type": "paragraph",
            "text": "↓"
          },
          {
            "type": "paragraph",
            "text": "↓"
          },
          {
            "type": "paragraph",
            "text": "↓"
          }
        ]
      },
      {
        "id": "index-3-量化系统的完整架构-3",
        "title": "3. 量化系统的完整架构",
        "content": [
          {
            "type": "paragraph",
            "text": "如果要搭建一个长期维护的量化平台， 最重要的不是先写策略，而是先设计模块边界。"
          },
          {
            "type": "paragraph",
            "text": "一个较完整的量化系统，可以分为以下几个层次。"
          },
          {
            "type": "paragraph",
            "text": "层级｜主要职责｜输出"
          },
          {
            "type": "paragraph",
            "text": "数据接入层｜从行情、财务、新闻、交易接口获取数据｜原始数据"
          },
          {
            "type": "paragraph",
            "text": "数据标准化层｜清洗、去重、复权、统一字段和时间｜标准化数据集"
          },
          {
            "type": "paragraph",
            "text": "数据存储层｜保存历史数据、版本、更新时间和元数据｜可复用数据"
          },
          {
            "type": "paragraph",
            "text": "因子层｜计算技术、基本面、估值和风险因子｜因子矩阵"
          },
          {
            "type": "paragraph",
            "text": "策略层｜将因子转换成选股和交易规则｜信号、目标持仓"
          },
          {
            "type": "paragraph",
            "text": "组合层｜决定仓位、权重、资金和风险约束｜目标组合"
          },
          {
            "type": "paragraph",
            "text": "回测层｜模拟订单、成交、资金、持仓和成本｜回测结果"
          },
          {
            "type": "paragraph",
            "text": "执行层｜将目标订单发送到券商或交易接口｜订单、成交记录"
          },
          {
            "type": "paragraph",
            "text": "监控层｜监控数据、策略、订单、风险和系统异常｜日志、告警、报告"
          },
          {
            "type": "heading",
            "text": "3.1 研究系统与交易系统的区别"
          },
          {
            "type": "paragraph",
            "text": "量化平台通常包含两个相互关联但职责不同的系统。"
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "研究系统 Research 用于探索想法、计算因子、分析数据、回测策略和生成研究报告。 特点：灵活、可实验、允许频繁修改。"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "交易系统 Trading 用于读取实时数据、生成交易指令、检查风险、发送订单和记录成交。 特点：稳定、可控、可追踪，不能因为研究代码修改而影响正在运行的交易逻辑。"
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "一个常见的工程原则是："
          },
          {
            "type": "callout",
            "title": "研究代码可以快速迭代，交易代码必须谨慎变更。",
            "content": "研究代码可以快速迭代，交易代码必须谨慎变更。"
          }
        ]
      },
      {
        "id": "index-4-第一步-明确研究目标-4",
        "title": "4. 第一步：明确研究目标",
        "content": [
          {
            "type": "paragraph",
            "text": "在写任何代码之前，首先要明确你究竟想研究什么。 不同目标需要完全不同的数据、策略和回测方式。"
          },
          {
            "type": "heading",
            "text": "4.1 先确定市场"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "A 股",
              "港股",
              "美股",
              "ETF",
              "期货",
              "加密资产"
            ]
          },
          {
            "type": "paragraph",
            "text": "不同市场的交易制度不同，例如交易时间、涨跌停、T+1、 做空机制、最小交易单位和手续费结构。 这些都会影响策略能否真实执行。"
          },
          {
            "type": "heading",
            "text": "4.2 再确定投资周期"
          },
          {
            "type": "paragraph",
            "text": "周期｜典型策略｜主要要求"
          },
          {
            "type": "paragraph",
            "text": "日内｜日内动量、突破、做市｜高频数据、执行质量、低延迟"
          },
          {
            "type": "paragraph",
            "text": "日线｜趋势、动量、量化选股｜稳定的日线和财务数据"
          },
          {
            "type": "paragraph",
            "text": "周线｜中期趋势、行业轮动｜中长期数据和换手控制"
          },
          {
            "type": "paragraph",
            "text": "月度｜多因子、价值、质量、资产配置｜财务数据、组合优化、长期回测"
          },
          {
            "type": "heading",
            "text": "4.3 写下研究假设"
          },
          {
            "type": "paragraph",
            "text": "一个好的量化研究应该从假设开始，而不是从“哪个指标最赚钱”开始。"
          },
          {
            "type": "paragraph",
            "text": "例如："
          },
          {
            "type": "formula",
            "text": "研究假设： 过去一段时间表现较强的股票， 在控制行业、规模和交易成本后， 未来一段时间是否仍然具有相对收益？"
          },
          {
            "type": "paragraph",
            "text": "这个假设可以对应“动量因子”研究。"
          },
          {
            "type": "paragraph",
            "text": "再例如："
          },
          {
            "type": "formula",
            "text": "研究假设： 估值较低、盈利质量较高的股票， 是否具有更好的长期风险收益特征？"
          },
          {
            "type": "paragraph",
            "text": "这就对应价值与质量因子研究。"
          }
        ]
      },
      {
        "id": "index-5-第二步-搭建行情与基础数据层-5",
        "title": "5. 第二步：搭建行情与基础数据层",
        "content": [
          {
            "type": "paragraph",
            "text": "数据是量化系统的地基。 如果数据存在错误，后面再复杂的因子和模型也没有意义。"
          },
          {
            "type": "heading",
            "text": "5.1 量化系统需要哪些数据？"
          },
          {
            "type": "paragraph",
            "text": "数据类型｜典型字段｜用途"
          },
          {
            "type": "paragraph",
            "text": "日线行情｜open、high、low、close、volume、amount｜K 线、技术指标、回测"
          },
          {
            "type": "paragraph",
            "text": "分钟行情｜时间、价格、成交量、成交额｜日内策略、执行研究"
          },
          {
            "type": "paragraph",
            "text": "股票基本信息｜symbol、name、exchange、listing_date｜股票池、上市时间、市场分类"
          },
          {
            "type": "paragraph",
            "text": "财务报表｜revenue、net_profit、assets、cash_flow｜基本面因子、质量因子"
          },
          {
            "type": "paragraph",
            "text": "估值数据｜PE、PB、PS、market_cap｜价值因子、估值分析"
          },
          {
            "type": "paragraph",
            "text": "公司行为｜分红、送股、拆股、配股｜复权、收益计算"
          },
          {
            "type": "paragraph",
            "text": "交易状态｜停牌、涨跌停、ST、上市状态｜可交易性判断"
          },
          {
            "type": "paragraph",
            "text": "行业与指数｜industry、index_membership、index_price｜行业中性、基准比较"
          },
          {
            "type": "heading",
            "text": "5.2 原始数据与计算数据必须分开"
          },
          {
            "type": "paragraph",
            "text": "这是量化系统中非常重要的设计原则。"
          },
          {
            "type": "paragraph",
            "text": "例如，原始行情数据应该保存："
          },
          {
            "type": "code",
            "title": "代码示例",
            "language": "text",
            "content": "symbol\ntrade_date\nopen\nhigh\nlow\nclose\nvolume\namount\n        ",
            "runnable": false
          },
          {
            "type": "paragraph",
            "text": "而 MA20、RSI、MACD、动量等属于计算结果， 不应该和原始行情混在一起当作同一种数据。"
          },
          {
            "type": "paragraph",
            "text": "原因包括："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "不同策略可能使用不同参数。",
              "指标可以重新计算。",
              "原始数据修正后，需要重新生成计算结果。",
              "便于排查数据错误和复现研究结果。",
              "避免某个策略修改了数据后影响其他策略。"
            ]
          },
          {
            "type": "heading",
            "text": "5.3 数据接口应该统一"
          },
          {
            "type": "paragraph",
            "text": "你的 STOCK LAB 已经在做 Gateway / DataManager 这一类数据抽象， 这个方向非常适合继续扩展到量化系统。"
          },
          {
            "type": "paragraph",
            "text": "策略不应该关心底层数据究竟来自哪个供应商。"
          },
          {
            "type": "code",
            "title": "代码示例",
            "language": "text",
            "content": "strategy\n    ↓\nDataManager\n    ↓\nStockDataGateway\n    ↓\nYinhe / AkShare / TDX / Tencent\n        ",
            "runnable": false
          },
          {
            "type": "paragraph",
            "text": "例如，策略只需要请求："
          },
          {
            "type": "code",
            "title": "代码示例",
            "language": "text",
            "content": "history = data.get_daily_bars(\n    symbol=\"600519.SH\",\n    start_date=\"2020-01-01\",\n    end_date=\"2025-12-31\",\n)\n        ",
            "runnable": false
          },
          {
            "type": "paragraph",
            "text": "而不应该在策略内部直接调用某个供应商的专有 API。"
          },
          {
            "type": "callout",
            "title": "工程建议：",
            "content": "工程建议： 数据源负责“获取数据”， 数据标准化负责“统一数据”， 因子负责“计算特征”， 策略负责“研究逻辑”。 不要让一个策略文件同时负责这四件事。"
          }
        ]
      },
      {
        "id": "index-6-第三步-数据清洗-标准化与存储-6",
        "title": "6. 第三步：数据清洗、标准化与存储",
        "content": [
          {
            "type": "paragraph",
            "text": "获取数据只是开始。 量化研究真正困难的部分之一，是确保数据在时间上、字段上和统计意义上可靠。"
          },
          {
            "type": "heading",
            "text": "6.1 数据清洗"
          },
          {
            "type": "paragraph",
            "text": "常见清洗工作包括："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "统一股票代码格式。",
              "统一日期格式和时区。",
              "处理重复记录。",
              "处理缺失值。",
              "检查价格和成交量的异常值。",
              "检查停牌、退市和上市日期。",
              "检查财务数据的报告期和公告日期。",
              "处理分红、送股、拆股等公司行为。"
            ]
          },
          {
            "type": "heading",
            "text": "6.2 复权是什么？"
          },
          {
            "type": "paragraph",
            "text": "股票发生分红、送股或拆股后， 历史价格可能出现不连续变化。"
          },
          {
            "type": "paragraph",
            "text": "例如股票发生拆股时， 价格可能按照比例调整， 但投资者实际持有的经济价值并不一定发生同等幅度的损失。"
          },
          {
            "type": "paragraph",
            "text": "为了研究连续收益，常见数据处理方式包括："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "前复权",
              "后复权",
              "不复权"
            ]
          },
          {
            "type": "paragraph",
            "text": "不同用途应该选择合适的数据口径。"
          },
          {
            "type": "paragraph",
            "text": "数据口径｜常见用途｜注意事项"
          },
          {
            "type": "paragraph",
            "text": "不复权｜研究实际交易价格、盘口和部分执行场景｜公司行为可能导致价格不连续"
          },
          {
            "type": "paragraph",
            "text": "前复权｜技术分析、连续价格走势研究｜历史价格会随后续公司行为调整"
          },
          {
            "type": "paragraph",
            "text": "后复权｜某些长期收益展示和价格序列研究｜价格尺度与实际历史交易价格不同"
          },
          {
            "type": "heading",
            "text": "6.3 财务数据更需要“时间意识”"
          },
          {
            "type": "paragraph",
            "text": "行情数据通常按交易日组织， 但财务数据还涉及报告期、公告日和数据可用日。"
          },
          {
            "type": "paragraph",
            "text": "例如："
          },
          {
            "type": "formula",
            "text": "2024 年年度报告对应的财务数据， 不一定在 2024-12-31 当天已经可以被市场知道。"
          },
          {
            "type": "paragraph",
            "text": "如果回测在 2024-12-31 就使用了后来才公布的年度财务数据， 就会产生未来信息泄漏。"
          },
          {
            "type": "paragraph",
            "text": "因此基本面量化必须尽可能区分："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "报告期：财务数据描述的是哪个期间。",
              "公告日：公司何时发布报告。",
              "可用日：策略在什么时间点真正可以使用这条数据。"
            ]
          }
        ]
      },
      {
        "id": "index-7-第四步-什么是因子-7",
        "title": "7. 第四步：什么是因子？",
        "content": [
          {
            "type": "paragraph",
            "text": "因子（Factor）是量化研究中用于描述资产某种特征的变量。"
          },
          {
            "type": "paragraph",
            "text": "简单来说，因子就是： 把原始数据转换成可以用于比较、排序或建模的数值。"
          },
          {
            "type": "heading",
            "text": "7.1 从原始数据到因子"
          },
          {
            "type": "paragraph",
            "text": "例如，原始数据中有："
          },
          {
            "type": "code",
            "title": "代码示例",
            "language": "text",
            "content": "symbol       close       revenue       net_profit\n600519.SH    1500.00     150000000000  80000000000\n000858.SZ    120.00      80000000000   30000000000\n        ",
            "runnable": false
          },
          {
            "type": "paragraph",
            "text": "可以计算出："
          },
          {
            "type": "code",
            "title": "代码示例",
            "language": "text",
            "content": "PE = market_cap / net_profit\n\nROE = net_profit / average_equity\n\nMomentum20 = close / close.shift(20) - 1\n\nVolatility20 = daily_return.rolling(20).std()\n        ",
            "runnable": false
          },
          {
            "type": "paragraph",
            "text": "这些计算结果就是可以用于量化研究的因子或特征。"
          },
          {
            "type": "heading",
            "text": "7.2 常见因子分类"
          },
          {
            "type": "paragraph",
            "text": "因子类型｜代表因子｜研究逻辑"
          },
          {
            "type": "paragraph",
            "text": "价值 Value｜PE、PB、PS、股息率｜研究估值水平与未来收益的关系"
          },
          {
            "type": "paragraph",
            "text": "动量 Momentum｜过去收益率、价格突破｜研究价格趋势延续"
          },
          {
            "type": "paragraph",
            "text": "质量 Quality｜ROE、ROA、利润率、现金流｜研究企业盈利质量和经营稳定性"
          },
          {
            "type": "paragraph",
            "text": "成长 Growth｜营收增长、利润增长、现金流增长｜研究企业未来经营扩张能力"
          },
          {
            "type": "paragraph",
            "text": "波动率 Volatility｜收益率标准差、ATR｜研究价格风险和波动特征"
          },
          {
            "type": "paragraph",
            "text": "流动性 Liquidity｜成交额、换手率、买卖价差｜研究交易容量和执行难度"
          },
          {
            "type": "paragraph",
            "text": "规模 Size｜总市值、流通市值｜研究规模与收益、风险的关系"
          },
          {
            "type": "paragraph",
            "text": "技术 Technical｜MA、RSI、MACD、布林带｜研究价格、趋势和动能特征"
          },
          {
            "type": "heading",
            "text": "7.3 因子不是策略"
          },
          {
            "type": "paragraph",
            "text": "这是初学者非常容易混淆的地方。"
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "因子 描述某种特征，例如“过去 20 日收益率”。 它本身只是一个变量，不一定直接决定买卖。"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "策略 使用一个或多个因子，制定选股、排序、仓位和交易规则。 例如：每月买入动量排名前 20% 的股票，并进行行业约束。"
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "可以理解为："
          },
          {
            "type": "formula",
            "text": "因子 = 特征 策略 = 使用特征做决策的规则"
          }
        ]
      },
      {
        "id": "index-8-第五步-如何计算技术因子-8",
        "title": "8. 第五步：如何计算技术因子？",
        "content": [
          {
            "type": "paragraph",
            "text": "技术因子通常从价格和成交量出发， 是最适合入门量化研究的一类因子。"
          },
          {
            "type": "heading",
            "text": "8.1 收益率因子"
          },
          {
            "type": "paragraph",
            "text": "最基本的收益率是："
          },
          {
            "type": "formula",
            "text": "Return(t) = Close(t) / Close(t-1) - 1"
          },
          {
            "type": "paragraph",
            "text": "N 日动量可以写为："
          },
          {
            "type": "formula",
            "text": "Momentum(N) = Close(t) / Close(t-N) - 1"
          },
          {
            "type": "paragraph",
            "text": "例如 Momentum20 表示过去 20 个交易日的价格变化。"
          },
          {
            "type": "heading",
            "text": "8.2 均线因子"
          },
          {
            "type": "paragraph",
            "text": "可以将均线直接转换为因子："
          },
          {
            "type": "formula",
            "text": "MA20 = Close.rolling(20).mean() MA60 = Close.rolling(60).mean() MA_Ratio = Close / MA60 - 1"
          },
          {
            "type": "paragraph",
            "text": "MA_Ratio 表示当前价格相对于 MA60 的偏离程度。"
          },
          {
            "type": "paragraph",
            "text": "也可以构造趋势状态："
          },
          {
            "type": "code",
            "title": "代码示例",
            "language": "text",
            "content": "trend_up = (\n    (close > ma20)\n    &\n    (ma20 > ma60)\n)\n        ",
            "runnable": false
          },
          {
            "type": "heading",
            "text": "8.3 波动率因子"
          },
          {
            "type": "paragraph",
            "text": "常见做法是计算历史收益率的滚动标准差。"
          },
          {
            "type": "formula",
            "text": "Volatility20 = Std(Return(t-19), ..., Return(t))"
          },
          {
            "type": "paragraph",
            "text": "波动率越高，代表近期价格变化越剧烈。 但高波动并不必然意味着高收益或低收益， 它更多描述的是风险和价格行为特征。"
          },
          {
            "type": "heading",
            "text": "8.4 成交量因子"
          },
          {
            "type": "paragraph",
            "text": "例如成交量相对于过去平均成交量的变化："
          },
          {
            "type": "formula",
            "text": "Volume_Ratio20 = Volume / Volume.rolling(20).mean()"
          },
          {
            "type": "paragraph",
            "text": "这个因子可以用于研究："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "放量突破",
              "缩量回调",
              "成交活跃度",
              "流动性变化"
            ]
          },
          {
            "type": "heading",
            "text": "8.5 Python 示例：计算技术因子"
          },
          {
            "type": "paragraph",
            "text": "下面是一个简单的 Pandas 因子计算示例。 假设数据已经按照交易日期升序排列。"
          },
          {
            "type": "code",
            "title": "代码示例",
            "language": "text",
            "content": "from __future__ import annotations\n\nimport pandas as pd\n\n\ndef calculate_technical_factors(\n    df: pd.DataFrame,\n) -> pd.DataFrame:\n\n    result = df.copy()\n\n    close = result[\"close\"]\n    volume = result[\"volume\"]\n\n    result[\"return_1d\"] = close.pct_change()\n\n    result[\"momentum_20\"] = (\n        close / close.shift(20) - 1\n    )\n\n    result[\"momentum_60\"] = (\n        close / close.shift(60) - 1\n    )\n\n    result[\"ma_20\"] = (\n        close.rolling(20).mean()\n    )\n\n    result[\"ma_60\"] = (\n        close.rolling(60).mean()\n    )\n\n    result[\"price_to_ma60\"] = (\n        close / result[\"ma_60\"] - 1\n    )\n\n    result[\"volatility_20\"] = (\n        result[\"return_1d\"]\n        .rolling(20)\n        .std()\n    )\n\n    result[\"volume_ratio_20\"] = (\n        volume\n        / volume.rolling(20).mean()\n    )\n\n    result[\"trend_up\"] = (\n        (close > result[\"ma_20\"])\n        & (result[\"ma_20\"] > result[\"ma_60\"])\n    )\n\n    return result\n        ",
            "runnable": false
          },
          {
            "type": "callout",
            "title": "注意：",
            "content": "注意： 这段代码只是因子计算，不是完整交易策略。 它没有处理复权口径、停牌、交易成本、股票池、信号时间和订单执行。 真正回测前，还需要进一步处理这些问题。"
          }
        ]
      },
      {
        "id": "index-9-第六步-如何计算基本面因子-9",
        "title": "9. 第六步：如何计算基本面因子？",
        "content": [
          {
            "type": "paragraph",
            "text": "基本面因子主要来自财务报表、估值数据和公司经营信息。"
          },
          {
            "type": "heading",
            "text": "9.1 价值因子"
          },
          {
            "type": "paragraph",
            "text": "常见价值因子包括："
          },
          {
            "type": "paragraph",
            "text": "因子｜常见公式｜解释"
          },
          {
            "type": "paragraph",
            "text": "PE｜市值 ÷ 净利润｜价格相对于盈利的水平"
          },
          {
            "type": "paragraph",
            "text": "PB｜市值 ÷ 净资产｜价格相对于账面价值的水平"
          },
          {
            "type": "paragraph",
            "text": "PS｜市值 ÷ 营业收入｜价格相对于收入的水平"
          },
          {
            "type": "paragraph",
            "text": "Dividend Yield｜每股股息 ÷ 股价｜股息相对于价格的水平"
          },
          {
            "type": "paragraph",
            "text": "这些指标不能简单地直接横向比较所有行业。 例如银行、软件、周期、消费和制造业的资产结构、 盈利模式和估值区间可能差异很大。"
          },
          {
            "type": "heading",
            "text": "9.2 质量因子"
          },
          {
            "type": "paragraph",
            "text": "质量因子试图衡量企业盈利能力、经营效率和财务稳健程度。"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "ROE：净资产收益率",
              "ROA：总资产收益率",
              "毛利率",
              "净利率",
              "经营现金流质量",
              "资产负债率",
              "利润与现金流匹配程度"
            ]
          },
          {
            "type": "heading",
            "text": "9.3 成长因子"
          },
          {
            "type": "paragraph",
            "text": "成长因子通常研究企业经营指标在一段时间内的变化。"
          },
          {
            "type": "formula",
            "text": "Revenue_Growth = Revenue(t) / Revenue(t-1) - 1 Profit_Growth = NetProfit(t) / NetProfit(t-1) - 1"
          },
          {
            "type": "paragraph",
            "text": "需要注意： 单纯的高增长不一定意味着高质量。 如果增长来自高杠杆、一次性收益或低基数， 其可持续性可能较弱。"
          },
          {
            "type": "heading",
            "text": "9.4 财务因子必须使用可用数据"
          },
          {
            "type": "paragraph",
            "text": "这是基本面量化和普通财务分析之间非常重要的区别。"
          },
          {
            "type": "paragraph",
            "text": "普通财务分析可能会直接使用“最新修订后的财务数据”。 但历史回测必须模拟当时市场能够看到的信息。"
          },
          {
            "type": "callout",
            "title": "研究某个历史交易日时，只能使用当时已经公开且可获得的数据。",
            "content": "研究某个历史交易日时，只能使用当时已经公开且可获得的数据。"
          }
        ]
      },
      {
        "id": "index-10-第七步-因子检验与有效性分析-10",
        "title": "10. 第七步：因子检验与有效性分析",
        "content": [
          {
            "type": "paragraph",
            "text": "计算出一个因子，并不代表它有效。 因子研究的核心是判断： 这个特征是否与未来收益存在稳定、可重复、具有经济意义的关系？"
          },
          {
            "type": "heading",
            "text": "10.1 因子研究的基本流程"
          },
          {
            "type": "paragraph",
            "text": "01"
          },
          {
            "type": "paragraph",
            "text": "对每个股票、每个交易日计算因子值。"
          },
          {
            "type": "paragraph",
            "text": "02"
          },
          {
            "type": "paragraph",
            "text": "例如未来 5 日、20 日或 60 日收益。"
          },
          {
            "type": "paragraph",
            "text": "03"
          },
          {
            "type": "paragraph",
            "text": "在同一个交易日，将股票按照因子值排序。"
          },
          {
            "type": "paragraph",
            "text": "04"
          },
          {
            "type": "paragraph",
            "text": "将股票分成多个组，观察不同组的未来收益。"
          },
          {
            "type": "paragraph",
            "text": "05"
          },
          {
            "type": "paragraph",
            "text": "检查不同年份、行业、市场环境和样本外时期的表现。"
          },
          {
            "type": "heading",
            "text": "10.2 什么是分组回测？"
          },
          {
            "type": "paragraph",
            "text": "假设某一天有 1000 只股票， 根据动量因子从低到高排序， 分成 5 组："
          },
          {
            "type": "paragraph",
            "text": "组别｜因子水平｜研究意义"
          },
          {
            "type": "paragraph",
            "text": "Q1｜因子最低的 20%｜低因子组"
          },
          {
            "type": "paragraph",
            "text": "Q2｜20% - 40%｜较低因子组"
          },
          {
            "type": "paragraph",
            "text": "Q3｜40% - 60%｜中间组"
          },
          {
            "type": "paragraph",
            "text": "Q4｜60% - 80%｜较高因子组"
          },
          {
            "type": "paragraph",
            "text": "Q5｜因子最高的 20%｜高因子组"
          },
          {
            "type": "paragraph",
            "text": "然后比较每组未来收益。"
          },
          {
            "type": "paragraph",
            "text": "如果 Q5 长期明显优于 Q1， 说明这个因子可能具有一定的排序能力。"
          },
          {
            "type": "paragraph",
            "text": "但还需要进一步检查："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "是否只是某一个年份贡献了全部收益？",
              "是否被某一个行业主导？",
              "是否存在极端值影响？",
              "是否忽略了交易成本？",
              "是否存在未来数据泄漏？",
              "是否在样本外仍然有效？"
            ]
          },
          {
            "type": "heading",
            "text": "10.3 IC：因子与未来收益的相关性"
          },
          {
            "type": "paragraph",
            "text": "IC（Information Coefficient）常用于衡量因子值与未来收益之间的横截面相关性。"
          },
          {
            "type": "formula",
            "text": "IC(t) = Corr(Factor(t), FutureReturn(t))"
          },
          {
            "type": "paragraph",
            "text": "在实际因子研究中， 常见的是使用 Spearman Rank Correlation， 因为它关注排序关系，而不是严格的线性关系。"
          },
          {
            "type": "paragraph",
            "text": "因子研究不应该只看 IC 的均值， 还应该关注："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "IC 均值",
              "IC 标准差",
              "ICIR",
              "IC 正值比例",
              "IC 随时间的稳定性"
            ]
          },
          {
            "type": "formula",
            "text": "ICIR = Mean(IC) / Std(IC)"
          },
          {
            "type": "paragraph",
            "text": "ICIR 可以帮助研究者了解因子信号相对于自身波动的稳定程度， 但它不是收益保证，也不能脱离样本和统计显著性单独判断。"
          },
          {
            "type": "heading",
            "text": "10.4 因子中性化"
          },
          {
            "type": "paragraph",
            "text": "一个因子看起来有效， 可能只是因为它与规模、行业或其他已知特征相关。"
          },
          {
            "type": "paragraph",
            "text": "例如，一个“低 PE”策略可能大量买入银行股。 最终收益到底来自低估值，还是来自银行行业特征？"
          },
          {
            "type": "paragraph",
            "text": "为了回答这个问题，可以进行："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "行业中性化",
              "市值中性化",
              "Beta 中性化",
              "风格因子中性化"
            ]
          },
          {
            "type": "paragraph",
            "text": "中性化不是所有策略都必须做， 但它是理解因子真实来源的重要研究工具。 11. 第八步：从因子到选股策略 因子研究的下一步，是将因子转换为实际的选股规则。 11.1 最简单的单因子选股 例如，使用过去 60 日收益率作为动量因子： 每月调仓： 1. 计算所有股票的 Momentum60 2. 按 Momentum60 从高到低排序 3. 选择排名前 50 的股票 4. 等权持有 这已经是一个完整的量化策略雏形。 11.2 多因子选股 多因子策略会将多个因子组合起来。 例如： 综合评分 = 0.4 × 动量评分 + 0.3 × 质量评分 + 0.2 × 价值评分 + 0.1 × 低波动评分 这里的权重只是示例， 不代表真实有效的最优配置。 实际研究中，权重可以通过： 等权 研究者设定 历史统计 回归模型 优化算法 机器学习模型 但越复杂的权重优化，越容易产生过拟合， 因此复杂度必须与样本量和研究目标匹配。 11.3 因子标准化 不同因子的量纲可能不同。 例如 PE 是倍数，动量是百分比，ROE 也是百分比。 如果直接相加，可能导致某些因子主导结果。 常见处理方式包括： 排名标准化 Z-Score 标准化 分位数转换 去极值 Z-Score = (Factor - Mean) ÷ StandardDeviation 但标准化参数也必须使用当时可用的数据计算， 不能用全样本未来数据计算历史时点的均值和标准差。 12. 第九步：策略信号如何生成？ 策略层的任务是将研究逻辑转换为明确的信号。 一个好的策略定义必须能够回答“何时、买什么、买多少、何时卖”。 12.1 策略的四个核心部分 部分 需要回答的问题 股票池 哪些股票允许进入研究和交易？ 入场规则 什么条件下建立仓位？ 出场规则 什么条件下减仓或卖出？ 仓位规则 每只股票买多少，组合持有多少？ 12.2 示例：均线趋势策略 假设我们设计一个非常简单的日线策略： 当 MA20 高于 MA60，且收盘价高于 MA20 时， 认为趋势偏强； 当 MA20 低于 MA60 时，退出仓位。 entry = ( (close > ma20) & (ma20 > ma60) ) exit = ( ma20 ma60 ) 这个规则看起来简单， 但真正回测时还必须明确： 信号是在收盘时生成，还是盘中生成？ 是当天收盘成交，还是下一个交易日开盘成交？ 如果当天涨停，是否能够买入？ 如果当天停牌，是否能够卖出？ 如果已经持仓，是否每天重复下单？ 交易手续费如何计算？ 这些细节决定了回测结果是否可信。 12.3 信号与订单不是一回事 这是搭建量化系统时必须明确的概念。 Signal：信号 策略认为应该做什么。 例如：目标持仓为 10%。 Order：订单 系统实际准备发送给交易接口的指令。 例如：以某种价格买入 1000 股。 Fill：成交 交易所或券商实际返回的成交结果。 例如：成交 600 股，成交均价为某个价格。 实盘中，信号不一定会立即变成成交。 订单可能被拒绝、部分成交、撤单或延迟成交。 13. 第十步：如何搭建回测系统？ 回测（Backtesting）是将策略规则应用到历史数据， 模拟过去如果按照这套规则交易，可能产生什么结果。 回测的本质不是“证明策略赚钱”， 而是检查策略在历史样本中的行为和风险特征。 13.1 回测系统需要模拟什么？ 模块 模拟内容 时间引擎 按交易日或交易事件推进 数据引擎 在每个时点提供当时可用的数据 策略引擎 计算因子、生成信号 组合引擎 计算目标权重、资金和仓位 订单引擎 模拟下单、成交、撤单和部分成交 费用模型 模拟佣金、印花税、过户费、滑点等 账户引擎 更新现金、持仓、市值和净值 分析引擎 计算收益、回撤、风险和交易统计 13.2 回测的基本时间循环 一个最基本的事件驱动回测逻辑可以理解为： 读取当前交易日 t 获取当前时点允许使用的数据。 ↓ 更新指标和因子 只能使用 t 时点之前已经可用的信息。 ↓ 策略生成目标持仓 例如目标持仓从 0% 变为 10%。 ↓ 订单撮合与成本计算 根据成交规则、价格、滑点和手续费模拟成交。 ↓ 更新账户 更新现金、持仓、净值和交易记录。 ↓ 进入下一个交易日 重复执行整个流程。 13.3 向量化回测与事件驱动回测 Python 量化系统中常见两种回测方式。 向量化回测 Vectorized Backtest 使用 Pandas / NumPy 一次性计算大量时间序列， 然后根据信号计算收益。 优点：开发快、适合研究、适合大量参数实验。 缺点：复杂成交逻辑、部分成交、资金约束和多资产事件处理较难表达。 事件驱动回测 Event-driven Backtest 按时间顺序逐步处理数据事件、信号事件、订单事件和成交事件。 优点：更接近真实交易系统，适合复杂组合和实盘扩展。 缺点：开发成本更高，调试和性能优化更复杂。 对你的项目，我建议： 早期研究使用向量化回测快速验证想法， 当策略和交易模型逐渐稳定后，再建设事件驱动回测核心。 13.4 一个教学版向量化回测示例 下面示例展示一个非常简化的均线策略回测。 它用于理解基本思想，不代表完整的生产级回测引擎。 from __future__ import annotations import pandas as pd def backtest_ma_strategy( df: pd.DataFrame, initial_capital: float = 100_000.0, ) -> pd.DataFrame: data = df.copy() data = data.sort_index() data[\"ma20\"] = ( data[\"close\"].rolling(20).mean() ) data[\"ma60\"] = ( data[\"close\"].rolling(60).mean() ) data[\"signal\"] = ( ( (data[\"close\"] > data[\"ma20\"]) & (data[\"ma20\"] > data[\"ma60\"]) ) .astype(int) ) # 使用下一交易日的信号， # 避免直接使用当前收盘价产生不现实的成交。 data[\"position\"] = ( data[\"signal\"].shift(1).fillna(0) ) data[\"return\"] = ( data[\"close\"].pct_change().fillna(0) ) data[\"strategy_return\"] = ( data[\"position\"] * data[\"return\"] ) data[\"equity\"] = ( initial_capital * (1 + data[\"strategy_return\"]).cumprod() ) return data 这段代码表达了一个核心思想： 当前持仓收益 = 当前资产收益 × 上一个时点确定的持仓 但它仍然非常简化，实际使用时还需要加入： 交易成本 滑点 停牌与涨跌停 资金约束 真实成交价格 仓位变化与换手率 多股票组合 14. 第十一步：回测中的收益与风险指标 判断策略不能只看“赚了多少钱”。 一个年化收益很高但最大回撤极大的策略， 可能并不适合实际投资。 14.1 累计收益率 CumulativeReturn = FinalEquity / InitialEquity - 1 它描述从开始到结束的总收益。 14.2 年化收益率 CAGR CAGR = (FinalEquity / InitialEquity) ^ (1 / Years) - 1 年化收益率用于将不同时间长度的策略进行一定程度的比较。 14.3 最大回撤 Maximum Drawdown 最大回撤表示净值从历史高点到之后低点的最大跌幅。 Drawdown(t) = Equity(t) / RunningMax(Equity) - 1 最大回撤是投资者实际体验风险的重要指标。 14.4 夏普比率 Sharpe Ratio 夏普比率用于衡量单位风险下的超额收益。 Sharpe Ratio = (Annualized Return - RiskFreeRate) ÷ Annualized Volatility 实际计算时需要明确收益频率、无风险利率和年化方式。 不同实现方式可能导致数值差异。 14.5 其他重要指标 指标 关注什么 Calmar Ratio 年化收益与最大回撤的关系 Sortino Ratio 重点关注下行波动的风险调整收益 Volatility 收益波动程度 Win Rate 盈利交易占比 Profit Factor 总盈利与总亏损绝对值之比 Turnover 组合换手程度 Exposure 资金处于市场风险中的比例 Benchmark 与沪深 300、中证 500或其他基准比较 不要只看收益曲线。 一条平滑的回测曲线可能来自未来函数、幸存者偏差、 过低的成本假设、过度优化或不现实的成交模型。 15. 第十二步：组合构建与仓位管理 选出股票只是量化系统的一半。 真正决定组合风险的，还有买多少、持有多少以及如何控制集中度。 15.1 等权组合 假设选出 20 只股票，等权配置： 每只股票权重 = 1 / 20 = 5% 等权组合简单、透明、容易实现， 是量化选股的常见起点。 15.2 市值加权 按股票市值决定权重。 这是很多市场指数常见的构建方式。 优点是交易相对自然， 缺点是可能对大市值股票产生较高集中度。 15.3 因子加权 可以根据综合评分或风险调整后的评分配置权重。 但需要警惕： 如果权重过度集中在少数股票， 组合可能失去分散化效果。 15.4 常见风险约束 单只股票最大权重。 单个行业最大权重。 单个市场或资产类别最大权重。 最低流动性要求。 最大组合波动率。 最大杠杆比例。 最大换手率。 组合与基准的偏离限制。 15.5 风险管理不是策略失败后的补救 风险管理应该在策略设计阶段就存在， 而不是等到回撤发生后才考虑。 策略负责产生预期收益来源， 组合负责决定风险暴露， 风控负责限制不可接受的损失。 16. 第十三步：交易成本与滑点 很多看起来优秀的回测策略， 在加入交易成本后可能明显变差。 16.1 交易成本包括什么？ 佣金 印花税 过户费 买卖价差 滑点 市场冲击成本 融资融券或借券成本（适用时） 16.2 什么是滑点？ 滑点是预期成交价格与实际成交价格之间的差异。 例如： 预期买入价格：10.00 元 实际成交价格：10.03 元 滑点：0.03 元 对高换手策略而言， 即使单次滑点很小，长期累计影响也可能很大。 16.3 换手率为什么重要？ 假设两个策略年化毛收益相同： 策略 A：每月调仓一次，换手较低。 策略 B：每天频繁交易，换手很高。 策略 B 可能因为成本更高， 最终净收益反而更低。 因此回测报告应该同时展示： 毛收益 净收益 交易成本 换手率 成交金额 17. 第十四步：避免未来函数与回测偏差 回测中最危险的问题之一，是使用了当时不可能知道的信息。 这类问题会让策略看起来远比现实优秀。 17.1 什么是未来函数？ 未来函数（Look-ahead Bias）是指： 在历史某个时点做决策时，使用了该时点之后才会出现的数据。 例如： # 错误示意： # 使用未来一天的价格决定今天是否买入 future_return = close.shift(-1) / close - 1 signal = future_return > 0 这段代码可以用于研究标签， 但绝对不能直接作为历史交易时点的可用信号。 17.2 常见未来函数来源 来源 错误示例 正确思路 信号与成交混淆 用收盘后才知道的收盘价，在同一收盘价成交 使用下一交易日可实现的价格或明确的撮合规则 财务数据泄漏 在报告发布前使用年度报告数据 按公告日或可用日构建数据 全样本标准化 用整个历史区间均值标准化早期数据 只使用当时可获得的历史窗口 未来滚动统计 使用 centered rolling 等包含未来数据的计算 使用只向后看的滚动窗口 退市股票遗漏 只使用今天仍然存在的股票回测过去 尽量使用包含历史股票状态的股票池 后见之明筛选 只选择后来表现优秀的股票作为历史股票池 在每个时点根据当时规则生成股票池 17.3 幸存者偏差 幸存者偏差（Survivorship Bias）是指研究数据只包含今天仍然存在的资产， 而忽略了已经退市、破产或消失的资产。 例如，如果今天只选择仍然上市的股票， 再回测十年前的策略， 结果可能会比当时真实可投资的股票池更乐观。 17.4 过拟合 过拟合（Overfitting）是量化研究中最常见的风险之一。 例如，一个研究者不断尝试： MA = 17 RSI = 63 MACD = 某个参数 持有天数 = 13 止损 = 7.4% 最后在历史数据上找到一组表现极好的参数。 但这组参数可能只是适应了历史噪声， 并不代表未来仍然有效。 常见的应对方法包括： 减少不必要的参数。 使用训练集、验证集和测试集。 进行样本外测试。 进行滚动回测和 Walk-forward 分析。 检查参数敏感性。 避免为了追求历史收益反复修改规则。 17.5 Walk-forward 分析 Walk-forward 的基本思想是： 使用过去一段时间研究或训练模型， 再在之后一段没有参与研究的数据上测试。 训练区间 → 测试区间 向前滚动 → 重新训练 → 再测试 这样可以更接近真实的策略开发过程， 减少一次性使用全部历史数据优化参数造成的偏差。 18. 第十五步：从回测到模拟盘 回测表现良好，并不意味着策略已经可以直接投入真实资金。 在回测之后，通常还需要进行模拟盘或纸面交易。 18.1 为什么需要模拟盘？ 因为有些问题无法通过普通历史回测完全发现： 实时数据延迟。 数据字段变化。 交易接口异常。 订单拒绝。 部分成交。 撤单失败。 交易时间判断错误。 实际滑点与历史假设不一致。 程序重启后持仓状态不同步。 18.2 模拟盘应该验证什么？ 数据是否按预期更新？ 策略是否在正确时间生成信号？ 订单数量和价格是否正确？ 订单状态是否能够正确跟踪？ 账户持仓与系统记录是否一致？ 交易成本是否与预期接近？ 程序异常后能否恢复？ 日志和告警是否完整？ 18.3 回测、模拟盘和实盘的关系 回测 验证研究假设和历史表现。 ↓ 模拟盘 验证实时数据、信号和交易流程。 ↓ 小资金实盘 验证真实成本、执行和系统稳定性。 ↓ 逐步扩大规模 只有在策略和系统经过持续验证后，才考虑扩大资金。 19. 第十六步：如何搭建实盘交易系统？ 实盘系统和回测系统的最大区别在于： 回测可以重新运行，实盘则需要面对真实资金、真实订单和真实故障。 19.1 实盘系统的核心模块 模块 主要职责 Market Data 接收实时行情和交易状态 Strategy Engine 根据数据生成信号 Portfolio Engine 计算目标持仓和资金分配 Risk Engine 检查单笔、单股、组合和账户风险 Order Manager 创建、提交、撤销和跟踪订单 Broker Gateway 对接券商或交易 API Position Manager 维护持仓、现金和成交状态 Reconciliation 对比系统记录与券商实际账户 Monitoring 日志、指标、告警和故障监控 19.2 为什么需要订单管理器？ 不能简单地在策略中写： if signal: broker.buy(symbol, quantity) 因为真实交易中，订单存在多个状态： CREATED → SUBMITTED → ACCEPTED → PARTIALLY_FILLED → FILLED 或： REJECTED / CANCELLED / FAILED 订单管理器需要记录： 客户端订单 ID 券商订单 ID 股票代码 买卖方向 委托数量 成交数量 委托价格 成交均价 订单状态 创建时间和更新时间 19.3 风控必须在订单发送之前 一个合理的实盘链路应该是： 策略信号 → 目标持仓 → 风控检查 → 生成订单 → 订单检查 → 券商接口 → 成交回报 风控可以检查： 是否超过单只股票最大仓位？ 是否超过账户最大使用资金？ 是否处于禁止交易时间？ 股票是否停牌或不可交易？ 是否超过每日最大交易金额？ 是否出现异常订单数量？ 是否存在重复下单？ 是否与当前实际持仓冲突？ 重要： 自动交易系统必须具备停止交易、撤单和人工接管机制。 任何策略都不应该拥有不受限制的下单权限。 20. 第十七步：推荐的 Python 项目结构 如果以你现在的 STOCK LAB 为基础继续扩展， 我建议把量化研究作为独立的业务模块， 不要把因子、回测和实盘逻辑全部塞进现有行情接口中。 一个适合逐步演进的结构可以是： stock-analysis/ │ ├── gateways/ # 数据源与交易网关 │ ├── base.py │ ├── manager.py │ ├── registry.py │ ├── yinhe/ │ ├── akshare/ │ ├── tdx/ │ └── tencent/ │ ├── models/ # 领域模型 │ ├── market.py │ ├── financial.py │ ├── valuation.py │ ├── factor.py │ ├── signal.py │ ├── portfolio.py │ ├── order.py │ └── backtest.py │ ├── quant/ # 量化核心模块 │ │ │ ├── data/ # 量化数据接口与数据集 │ │ ├── loader.py │ │ ├── universe.py │ │ ├── dataset.py │ │ └── calendar.py │ │ │ ├── factors/ # 因子计算 │ │ ├── base.py │ │ ├── technical.py │ │ ├── value.py │ │ ├── quality.py │ │ ├── growth.py │ │ ├── momentum.py │ │ └── risk.py │ │ │ ├── strategies/ # 策略 │ │ ├── base.py │ │ ├── trend.py │ │ ├── momentum.py │ │ ├── mean_reversion.py │ │ └── multi_factor.py │ │ │ ├── portfolio/ # 组合构建 │ │ ├── allocator.py │ │ ├── optimizer.py │ │ ├── constraints.py │ │ └── rebalancer.py │ │ │ ├── backtest/ # 回测引擎 │ │ ├── engine.py │ │ ├── broker.py │ │ ├── execution.py │ │ ├── costs.py │ │ ├── account.py │ │ └── analyzers.py │ │ │ ├── execution/ # 实盘执行 │ │ ├── broker.py │ │ ├── order_manager.py │ │ ├── position_manager.py │ │ └── reconciliation.py │ │ │ ├── risk/ # 风控 │ │ ├── rules.py │ │ ├── limits.py │ │ └── monitor.py │ │ │ └── research/ # 研究分析 │ ├── factor_test.py │ ├── performance.py │ ├── walk_forward.py │ └── reports.py │ ├── tasks/ # 数据获取、计算、报告任务 │ ├── fetch_market.py │ ├── fetch_financial.py │ ├── calculate_factors.py │ └── run_backtest.py │ ├── notebooks/ # 研究实验 │ ├── factor_research/ │ ├── strategy_research/ │ └── reports/ │ ├── data/ # 本地缓存或数据存储 │ ├── raw/ │ ├── processed/ │ └── backtest/ │ ├── tests/ │ ├── gateways/ │ ├── quant/ │ │ ├── factors/ │ │ ├── strategies/ │ │ ├── backtest/ │ │ └── portfolio/ │ └── execution/ │ └── service/ └── api.py 20.1 为什么这样分层？ 核心原因是： 不同模块的变化速度不同。 模块 变化特点 数据网关 数据供应商可能变化，需要统一接口 因子 研究者会持续增加和修改 策略 研究假设变化频繁 回测引擎 应保持稳定，避免每个策略重复实现资金逻辑 实盘执行 需要高稳定性和严格测试 前端 展示研究结果、回测报告和交易状态 20.2 因子接口可以怎么设计？ 因子最好具有统一的输入和输出形式。 例如： from abc import ABC, abstractmethod import pandas as pd class Factor(ABC): name: str @abstractmethod def calculate( self, data: pd.DataFrame, ) -> pd.Series: \"\"\"Calculate factor values.\"\"\" raise NotImplementedError 然后具体因子实现： class Momentum20Factor(Factor): name = \"momentum_20\" def calculate( self, data: pd.DataFrame, ) -> pd.Series: close = data[\"close\"] return close / close.shift(20) - 1 这样策略只需要知道： momentum = momentum_factor.calculate(data) 而不需要知道因子的具体计算细节。 20.3 策略接口可以怎么设计？ from abc import ABC, abstractmethod import pandas as pd class Strategy(ABC): name: str @abstractmethod def generate_signals( self, data: pd.DataFrame, ) -> pd.DataFrame: \"\"\"Generate strategy signals.\"\"\" raise NotImplementedError 这里的重点不是具体代码，而是接口职责： 因子负责计算特征。 策略负责生成信号。 组合负责计算目标权重。 回测引擎负责模拟交易。 21. 第十八步：一个最小量化系统的开发路线 不建议一开始就开发一个包含机器学习、自动交易、组合优化和复杂回测的庞大系统。 更合理的方法是先做出一个能够验证完整闭环的 MVP。 阶段一：数据与指标 01 获取历史日线 先支持一批股票的 OHLCV 数据。 02 统一数据格式 统一 symbol、trade_date、open、high、low、close、volume、amount。 03 计算基础指标 实现 MA、收益率、波动率、成交量比率等。 阶段二：单策略回测 04 实现一个简单策略 例如 MA20 / MA60 趋势策略。 05 实现单股票回测 模拟持仓、收益、净值和交易记录。 06 加入交易成本 让回测结果从毛收益转向更接近净收益。 阶段三：多股票量化选股 07 建立股票池 支持指定市场、行业、上市时间和交易状态筛选。 08 实现横截面因子排序 例如按动量、PE、ROE 对股票排序。 09 实现组合构建 支持等权、最大持仓数和单只股票权重限制。 阶段四：研究质量 10 加入样本外测试 将研究区间与测试区间分开。 11 加入 Walk-forward 检查策略在滚动时间窗口中的稳定性。 12 加入因子分析报告 展示 IC、分组收益、换手率、回撤和行业暴露。 阶段五：模拟盘与实盘 13 统一信号和目标持仓接口 让回测和模拟盘尽量使用相同策略逻辑。 14 增加订单管理和风控 处理订单状态、资金限制、重复下单和异常情况。 15 模拟盘验证 在不承担真实资金风险的情况下检查整个交易链路。 16 小规模实盘 仅在策略、系统和风险控制经过充分验证后考虑。 22. 第十九步：机器学习与 AI 如何接入？ 机器学习可以成为量化系统的一部分， 但它不是量化系统的起点，也不是策略有效的保证。 22.1 传统量化与机器学习量化的区别 方式 规则来源 典型示例 规则型量化 研究者明确编写规则 MA 金叉、低 PE、高 ROE 统计型量化 根据统计关系构建模型 回归、协整、因子模型 机器学习量化 从历史特征中学习预测关系 预测未来收益、分类涨跌、排序股票 深度学习量化 使用神经网络学习复杂非线性关系 时序模型、Transformer、多模态模型 22.2 机器学习量化的基本流程 历史数据 → 特征工程 → 标签构建 → 训练集 → 模型训练 → 验证集 → 样本外预测 → 组合构建 → 回测 22.3 特征与标签 例如，使用过去 20 日动量、波动率、成交量和估值作为特征， 预测未来 20 日收益。 features = [ \"momentum_20\", \"volatility_20\", \"volume_ratio_20\", \"pe_ttm\", \"roe\", ] target = \"future_return_20\" 这里最重要的原则是： 特征只能使用预测时点已经知道的信息，标签可以来自未来，但不能泄漏回特征。 22.4 为什么 AI 不应该直接决定买卖？ 在实际量化系统中， AI 更适合先作为研究和辅助分析模块，例如： 财报文本结构化。 新闻事件分类。 管理层表述变化分析。 研究假设生成。 因子解释与研究报告生成。 异常数据检测。 策略代码辅助开发。 如果让 AI 直接生成真实订单， 则必须经过严格的信号约束、风控和人工授权机制。 AI 可以帮助理解数据和生成研究假设， 但交易决策仍然需要可验证的规则、风险限制和执行控制。 23. 量化系统中最重要的工程原则 原则一：先保证数据正确，再追求策略复杂 数据错误会污染整个研究链路。 先解决数据时间、复权、重复、缺失和可用性问题， 通常比增加一个新指标更重要。 原则二：研究逻辑与交易执行分离 策略只负责产生信号或目标持仓， 不应该直接管理所有券商接口细节。 原则三：回测和实盘尽量共享核心逻辑 如果回测使用一套策略代码，实盘又重新手写一套， 两者很容易出现行为不一致。 原则四：每个结果都应该可以追溯 一份回测报告应该能够回答： 使用了什么数据？ 数据截至什么日期？ 使用了哪些参数？ 使用了什么股票池？ 使用了什么交易成本？ 使用了什么成交规则？ 使用了哪个版本的策略代码？ 原则五：不要把历史收益当作未来承诺 回测只能说明： 在给定数据、规则和假设下，历史上发生了什么。 它不能保证未来收益， 也不能消除市场结构变化、交易成本变化和模型失效风险。 24. 量化分析总结 一个完整的量化系统，本质上是一个将投资研究流程工程化的系统。 数据层： 获取、清洗、标准化和存储历史与实时数据。 因子层： 将价格、财务和其他信息转换成可研究的特征。 策略层： 根据因子或规则生成选股、买卖和目标持仓信号。 组合层： 决定股票权重、仓位、资金分配和风险暴露。 回测层： 模拟历史交易、成交、费用、账户和净值变化。 评估层： 分析收益、回撤、波动率、换手率和策略稳定性。 执行层： 将目标持仓转化为订单，并处理真实成交与异常。 风控层： 限制仓位、资金、订单和系统风险。 如果把整个过程压缩成一句话： 数据 → 因子 → 策略 → 组合 → 回测 → 风险评估 → 模拟盘 → 实盘 真正值得长期建设的量化平台， 不是“拥有多少个指标”， 而是能否让研究过程具备： 可重复 可验证 可回测 可解释 可维护 可扩展 可安全执行 对 STOCK LAB 而言， 未来可以逐步从“股票数据与研究展示平台”， 演进为一个包含 数据研究、因子实验、策略回测、组合分析和交易管理 的完整投资研究工作台。 STOCK LAB · 量化分析学习文档 本文用于量化研究与系统设计学习。 历史回测结果不代表未来收益， 量化策略仍然面临模型风险、数据风险、执行风险和市场环境变化风险。"
          }
        ]
      }
    ]
  },
  {
    "group": "stock-foundation",
    "file": "investment_framework.html",
    "title": "建立自己的投资框架",
    "sections": [
      {
        "id": "investment_framework-1-什么是投资框架-1",
        "title": "1. 什么是投资框架？",
        "content": [
          {
            "type": "paragraph",
            "text": "前面的课程解决了一个个具体问题， 这一篇开始把它们连接起来。 从发现一家公司开始， 经过公司分析、成长分析、估值和风险判断， 最终形成自己的投资决策。"
          },
          {
            "type": "paragraph",
            "text": "投资框架，可以理解为一套固定的思考流程。"
          },
          {
            "type": "paragraph",
            "text": "当你面对一家公司时， 不需要每一次都从零开始思考， 而是按照相对稳定的步骤， 逐层回答关键问题。"
          },
          {
            "type": "paragraph",
            "text": "一个基本的投资框架可以从下面几个问题开始："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "这是一家什么公司？",
              "公司靠什么赚钱？",
              "所在行业怎么样？",
              "公司为什么能够增长？",
              "公司有什么竞争优势？",
              "公司未来值多少钱？",
              "当前价格是否合理？",
              "最大的风险是什么？",
              "如果判断错误，会发生什么？"
            ]
          },
          {
            "type": "callout",
            "title": "投资框架的目的不是让你预测得更准， 而是让你的思考更加完整。",
            "content": "投资框架的目的不是让你预测得更准， 而是让你的思考更加完整。"
          }
        ]
      },
      {
        "id": "investment_framework-2-一套完整的投资流程-2",
        "title": "2. 一套完整的投资流程",
        "content": [
          {
            "type": "paragraph",
            "text": "可以把整个投资过程简化为八个阶段："
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "01 · 发现 找到值得研究的公司"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "02 · 筛选 排除明显不符合条件的公司"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "03 · 理解 搞清楚公司到底怎么赚钱"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "04 · 分析 研究行业、成长和竞争优势"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "05 · 估值 判断企业大致值多少钱"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "06 · 风险 寻找可能导致判断错误的因素"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "07 · 决策 判断是否值得买入以及买多少"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "08 · 跟踪 持续验证原来的投资逻辑"
              }
            ]
          }
        ]
      },
      {
        "id": "investment_framework-3-第一步-发现值得研究的公司-3",
        "title": "3. 第一步：发现值得研究的公司",
        "content": [
          {
            "type": "paragraph",
            "text": "投资研究不应该从“我要买哪只股票”开始， 而应该从“哪些公司值得研究”开始。"
          },
          {
            "type": "paragraph",
            "text": "公司来源可以很多："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "自己熟悉的行业",
              "财经新闻",
              "行业研究",
              "上市公司公告",
              "财务数据筛选",
              "龙头公司和产业链研究",
              "ETF 成分股"
            ]
          },
          {
            "type": "paragraph",
            "text": "这个阶段的目标不是马上买入， 而是建立一个 股票研究池 。"
          }
        ]
      },
      {
        "id": "investment_framework-4-第二步-进行初步筛选-4",
        "title": "4. 第二步：进行初步筛选",
        "content": [
          {
            "type": "paragraph",
            "text": "如果研究池中有几百家公司， 不可能对每家公司都进行同样深度的研究。"
          },
          {
            "type": "paragraph",
            "text": "因此需要先进行初步筛选。"
          },
          {
            "type": "paragraph",
            "text": "可以从几个简单维度开始："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "行业是否值得长期关注？",
              "公司主营业务是否清晰？",
              "收入和利润是否具有一定质量？",
              "资产负债表是否健康？",
              "现金流是否合理？",
              "公司是否存在明显的重大风险？",
              "当前估值是否完全脱离基本面？"
            ]
          },
          {
            "type": "paragraph",
            "text": "初筛的目的不是找到最终答案， 而是减少无效研究。"
          }
        ]
      },
      {
        "id": "investment_framework-5-第三步-理解公司到底怎么赚钱-5",
        "title": "5. 第三步：理解公司到底怎么赚钱",
        "content": [
          {
            "type": "paragraph",
            "text": "进入深入研究之后， 第一件事情不是看 PE， 而是先理解企业。"
          },
          {
            "type": "paragraph",
            "text": "最基本的问题包括："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "公司卖什么？",
              "谁是客户？",
              "客户为什么购买？",
              "公司如何获得收入？",
              "成本主要来自哪里？",
              "公司利润为什么能够产生？",
              "未来增长来自哪里？"
            ]
          },
          {
            "type": "paragraph",
            "text": "如果连公司如何赚钱都解释不清楚， 后面的估值和预测往往没有太大意义。"
          }
        ]
      },
      {
        "id": "investment_framework-6-第四步-研究行业-6",
        "title": "6. 第四步：研究行业",
        "content": [
          {
            "type": "paragraph",
            "text": "企业的表现不能脱离行业环境。"
          },
          {
            "type": "paragraph",
            "text": "研究行业时，可以重点观察："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "市场空间有多大？",
              "行业处于什么阶段？",
              "行业增长速度如何？",
              "竞争者有哪些？",
              "行业集中度如何？",
              "行业进入壁垒高不高？",
              "是否存在明显的周期性？",
              "技术和政策是否可能改变行业？"
            ]
          },
          {
            "type": "paragraph",
            "text": "一个优秀企业如果处于长期衰退行业， 未来成长空间也可能受到限制。"
          }
        ]
      },
      {
        "id": "investment_framework-7-第五步-分析企业成长-7",
        "title": "7. 第五步：分析企业成长",
        "content": [
          {
            "type": "paragraph",
            "text": "公司过去增长并不意味着未来一定增长。"
          },
          {
            "type": "paragraph",
            "text": "因此需要进一步研究："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "收入为什么增长？",
              "利润为什么增长？",
              "是行业增长还是公司抢占份额？",
              "增长是否依赖价格上涨？",
              "增长是否需要大量资本投入？",
              "这种增长可以持续多久？"
            ]
          },
          {
            "type": "paragraph",
            "text": "真正值得关注的不是 “过去增长了多少”， 而是： “未来增长还能从哪里来？”"
          }
        ]
      },
      {
        "id": "investment_framework-8-第六步-分析竞争优势-8",
        "title": "8. 第六步：分析竞争优势",
        "content": [
          {
            "type": "paragraph",
            "text": "企业为什么能够持续赚钱？"
          },
          {
            "type": "paragraph",
            "text": "如果没有合理答案， 那么高利润率可能只是暂时现象。"
          },
          {
            "type": "paragraph",
            "text": "可以从下面几个方面寻找竞争优势："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "品牌",
              "技术",
              "成本",
              "规模",
              "网络效应",
              "客户粘性",
              "渠道",
              "数据和生态"
            ]
          },
          {
            "type": "paragraph",
            "text": "更重要的问题是： 竞争对手能不能复制这种优势？"
          }
        ]
      },
      {
        "id": "investment_framework-9-第七步-检查财务质量-9",
        "title": "9. 第七步：检查财务质量",
        "content": [
          {
            "type": "paragraph",
            "text": "财务数据不是投资研究的全部， 但它可以帮助我们验证商业逻辑。"
          },
          {
            "type": "paragraph",
            "text": "可以重点观察："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "收入增长",
              "毛利率",
              "营业利润率",
              "净利润",
              "ROE",
              "经营现金流",
              "自由现金流",
              "有息负债",
              "应收账款和存货"
            ]
          },
          {
            "type": "paragraph",
            "text": "最重要的是把财务数字和商业模式联系起来。"
          },
          {
            "type": "paragraph",
            "text": "如果公司说自己拥有强大的竞争优势， 但长期利润率和现金流完全无法体现， 就需要进一步研究原因。"
          }
        ]
      },
      {
        "id": "investment_framework-10-第八步-进行估值-10",
        "title": "10. 第八步：进行估值",
        "content": [
          {
            "type": "paragraph",
            "text": "当你理解了公司以后， 才开始回答： “这家公司值多少钱？”"
          },
          {
            "type": "paragraph",
            "text": "常见估值方法包括："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "PE",
              "PB",
              "PS",
              "EV / EBITDA",
              "股息率",
              "DCF",
              "历史估值区间",
              "同行业相对估值"
            ]
          },
          {
            "type": "paragraph",
            "text": "不同企业适合不同方法。 估值并不是为了得到一个绝对精确的数字， 而是建立一个合理的价值范围。"
          }
        ]
      },
      {
        "id": "investment_framework-11-第九步-研究市场预期-11",
        "title": "11. 第九步：研究市场预期",
        "content": [
          {
            "type": "paragraph",
            "text": "股票价格反映的是市场对未来的预期， 而不仅仅是企业当前的经营情况。"
          },
          {
            "type": "paragraph",
            "text": "因此估值之后， 还应该继续问："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "市场现在期待公司增长多少？",
              "当前 PE 是否隐含很高的增长率？",
              "公司能否达到这种预期？",
              "如果低于预期，估值会发生什么变化？"
            ]
          },
          {
            "type": "paragraph",
            "text": "很多股票并不是因为公司变差而下跌， 而是因为未来没有达到市场原来的期待。"
          }
        ]
      },
      {
        "id": "investment_framework-12-第十步-主动寻找风险-12",
        "title": "12. 第十步：主动寻找风险",
        "content": [
          {
            "type": "paragraph",
            "text": "到这里不要急着得出结论。"
          },
          {
            "type": "paragraph",
            "text": "应该反过来问： “如果我错了，最可能错在哪里？”"
          },
          {
            "type": "paragraph",
            "text": "可以重点检查："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "行业是否可能衰退？",
              "竞争优势是否可能消失？",
              "利润是否可能下降？",
              "现金流是否可能恶化？",
              "公司是否存在高杠杆？",
              "当前估值是否过高？",
              "市场预期是否过于乐观？",
              "是否存在无法承受的极端风险？"
            ]
          }
        ]
      },
      {
        "id": "investment_framework-13-建立自己的投资逻辑-13",
        "title": "13. 建立自己的投资逻辑",
        "content": [
          {
            "type": "paragraph",
            "text": "当研究完成之后， 应该能够用比较简单的话说明： 为什么我要关注这家公司？"
          },
          {
            "type": "paragraph",
            "text": "一份投资逻辑至少应该包含："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "公司是什么？",
              "核心业务是什么？",
              "增长来自哪里？",
              "竞争优势是什么？",
              "企业价值为什么可能继续增长？",
              "当前价格为什么具有吸引力？",
              "最大风险是什么？"
            ]
          },
          {
            "type": "callout",
            "title": "如果不能用几句话解释自己的投资逻辑， 通常说明研究还不够深入。",
            "content": "如果不能用几句话解释自己的投资逻辑， 通常说明研究还不够深入。"
          }
        ]
      },
      {
        "id": "investment_framework-14-不要只给公司一个目标价-14",
        "title": "14. 不要只给公司一个目标价",
        "content": [
          {
            "type": "paragraph",
            "text": "投资研究中很容易出现一个问题： 给公司设定一个非常精确的目标价。"
          },
          {
            "type": "paragraph",
            "text": "例如： “这家公司值 87.35 元。”"
          },
          {
            "type": "paragraph",
            "text": "这种精确往往是一种错觉。"
          },
          {
            "type": "paragraph",
            "text": "企业未来的收入、利润率、 增长速度和估值倍数都存在不确定性。"
          },
          {
            "type": "paragraph",
            "text": "因此更合理的方法是建立价值区间。"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "悲观价值",
              "中性价值",
              "乐观价值"
            ]
          },
          {
            "type": "paragraph",
            "text": "然后比较当前价格处于什么位置。"
          }
        ]
      },
      {
        "id": "investment_framework-15-从研究走向投资决策-15",
        "title": "15. 从研究走向投资决策",
        "content": [
          {
            "type": "paragraph",
            "text": "研究最终必须形成决策。"
          },
          {
            "type": "paragraph",
            "text": "一个简单的决策框架可以分成四种状态："
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "值得买入 公司质量较高，估值合理，风险可接受"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "值得关注 公司不错，但当前价格缺乏足够安全边际"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "等待 逻辑不错，但需要等待估值或基本面改善"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "放弃 基本面、估值或风险无法满足要求"
              }
            ]
          }
        ]
      },
      {
        "id": "investment_framework-16-买多少同样是一种投资决策-16",
        "title": "16. 买多少同样是一种投资决策",
        "content": [
          {
            "type": "paragraph",
            "text": "判断一家公司值得投资， 并不等于应该把全部资金投入这家公司。"
          },
          {
            "type": "paragraph",
            "text": "仓位应该考虑："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "对企业的理解程度",
              "估值水平",
              "风险大小",
              "投资逻辑的确定性",
              "投资组合中的其他资产",
              "自己对波动的承受能力"
            ]
          },
          {
            "type": "paragraph",
            "text": "一个重要原则是： 越不确定的投资，越不能仅仅因为看好就无限提高仓位。"
          }
        ]
      },
      {
        "id": "investment_framework-17-建立买入计划-17",
        "title": "17. 建立买入计划",
        "content": [
          {
            "type": "paragraph",
            "text": "真正执行投资时， 可以提前制定计划。"
          },
          {
            "type": "paragraph",
            "text": "例如明确："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "什么价格区间开始关注？",
              "什么价格区间适合建立仓位？",
              "什么情况下继续增加仓位？",
              "什么情况下停止买入？",
              "什么情况下重新评估投资逻辑？"
            ]
          },
          {
            "type": "paragraph",
            "text": "这样可以减少市场波动对临场决策的干扰。"
          }
        ]
      },
      {
        "id": "investment_framework-18-买入之后如何跟踪-18",
        "title": "18. 买入之后如何跟踪？",
        "content": [
          {
            "type": "paragraph",
            "text": "买入并不是研究的结束。"
          },
          {
            "type": "paragraph",
            "text": "真正重要的是观察现实情况 是否符合原来的投资假设。"
          },
          {
            "type": "paragraph",
            "text": "可以持续跟踪："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "收入增长",
              "利润增长",
              "毛利率",
              "现金流",
              "市场份额",
              "新产品",
              "竞争格局",
              "管理层变化",
              "估值变化"
            ]
          }
        ]
      },
      {
        "id": "investment_framework-19-什么情况下应该重新判断-19",
        "title": "19. 什么情况下应该重新判断？",
        "content": [
          {
            "type": "paragraph",
            "text": "股票下跌本身并不一定意味着投资逻辑失效。"
          },
          {
            "type": "paragraph",
            "text": "真正应该重新研究的是： 企业基本面是否发生了重要变化。"
          },
          {
            "type": "paragraph",
            "text": "例如："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "核心产品竞争力下降",
              "行业长期空间发生变化",
              "市场份额持续下降",
              "盈利模式发生变化",
              "现金流长期恶化",
              "管理层发生重大变化",
              "原来的增长假设不再成立"
            ]
          },
          {
            "type": "paragraph",
            "text": "如果核心逻辑已经改变， 就不能仅仅因为“已经亏了很多” 而继续持有。"
          }
        ]
      },
      {
        "id": "investment_framework-20-什么情况下应该卖出-20",
        "title": "20. 什么情况下应该卖出？",
        "content": [
          {
            "type": "paragraph",
            "text": "卖出同样需要投资逻辑。"
          },
          {
            "type": "paragraph",
            "text": "常见原因包括："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "企业基本面明显恶化",
              "核心投资逻辑失效",
              "竞争优势明显下降",
              "估值严重脱离合理范围",
              "出现更好的资金配置机会",
              "当初的投资判断被证明错误"
            ]
          },
          {
            "type": "callout",
            "title": "卖出的核心不是“股价跌了还是涨了”， 而是“继续持有这笔投资是否仍然合理”。",
            "content": "卖出的核心不是“股价跌了还是涨了”， 而是“继续持有这笔投资是否仍然合理”。"
          }
        ]
      },
      {
        "id": "investment_framework-21-为什么应该记录自己的研究-21",
        "title": "21. 为什么应该记录自己的研究？",
        "content": [
          {
            "type": "paragraph",
            "text": "投资研究最好留下记录。"
          },
          {
            "type": "paragraph",
            "text": "一份简单的研究记录可以包括："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "买入理由",
              "企业核心逻辑",
              "增长假设",
              "估值方法",
              "悲观、中性和乐观情景",
              "最大风险",
              "买入价格",
              "当时的预期"
            ]
          },
          {
            "type": "paragraph",
            "text": "过一段时间之后， 再回头看自己的研究， 才能知道自己到底错在哪里。"
          },
          {
            "type": "paragraph",
            "text": "这也是建立投资能力的重要方法。"
          }
        ]
      },
      {
        "id": "investment_framework-22-建立自己的投资记录系统-22",
        "title": "22. 建立自己的投资记录系统",
        "content": [
          {
            "type": "paragraph",
            "text": "随着研究股票越来越多， 单纯依靠记忆会变得越来越困难。"
          },
          {
            "type": "paragraph",
            "text": "可以为每家公司建立一份简单档案："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "公司基本信息",
              "行业信息",
              "财务数据",
              "估值数据",
              "新闻和公告",
              "投资逻辑",
              "风险清单",
              "历史研究记录"
            ]
          },
          {
            "type": "paragraph",
            "text": "这样每次更新财报之后， 就可以快速判断企业是否发生了变化。"
          }
        ]
      },
      {
        "id": "investment_framework-23-从选股到投资决策的完整流程-23",
        "title": "23. 从选股到投资决策的完整流程",
        "content": [
          {
            "type": "paragraph",
            "text": "到这里，可以把整个投资研究过程压缩成一条完整路径："
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "发现公司 从行业、新闻、数据和产业链寻找研究对象"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "初步筛选 排除商业模式和财务质量明显较差的公司"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "深入研究 理解行业、公司、成长和竞争优势"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "估值 判断合理价值范围和当前价格"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "风险 寻找投资逻辑可能失效的地方"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "决策 决定是否买入、等待或放弃"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "跟踪 持续验证企业基本面和投资逻辑"
              }
            ]
          }
        ]
      },
      {
        "id": "investment_framework-24-一页纸投资框架-24",
        "title": "24. 一页纸投资框架",
        "content": [
          {
            "type": "paragraph",
            "text": "如果把整个课程压缩成一张纸， 可以形成下面这套框架。"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "公司： 它是谁？靠什么赚钱？",
              "行业： 行业空间和竞争格局怎么样？",
              "成长： 收入和利润未来为什么还能增长？",
              "优势： 公司为什么能够长期赚钱？",
              "财务： 利润、现金流和资产负债表健康吗？",
              "估值： 企业大约值多少钱？",
              "价格： 当前市场价格贵不贵？",
              "风险： 什么情况会让我的判断错误？",
              "决策： 现在应该买入、等待还是放弃？",
              "跟踪： 未来哪些数据能够验证我的判断？"
            ]
          }
        ]
      },
      {
        "id": "investment_framework-25-什么才是一个好的投资机会-25",
        "title": "25. 什么才是一个好的投资机会？",
        "content": [
          {
            "type": "paragraph",
            "text": "一个好的投资机会， 通常不是单纯满足某一个条件。"
          },
          {
            "type": "paragraph",
            "text": "更理想的情况是："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "公司质量较高",
              "行业空间足够",
              "成长具有一定持续性",
              "竞争优势比较可靠",
              "财务状况健康",
              "当前估值不过分",
              "市场预期没有过度乐观",
              "风险处于可以接受的范围",
              "价格能够提供一定安全边际"
            ]
          },
          {
            "type": "paragraph",
            "text": "这些条件不一定全部完美， 但至少应该理解哪些条件优秀， 哪些条件存在明显不足。"
          }
        ]
      },
      {
        "id": "investment_framework-26-投资框架不是一套固定公式-26",
        "title": "26. 投资框架不是一套固定公式",
        "content": [
          {
            "type": "paragraph",
            "text": "不同行业、不同企业， 需要使用不同的分析方法。"
          },
          {
            "type": "paragraph",
            "text": "银行不能完全按照互联网公司的方法估值， 周期股不能简单按照稳定消费公司的方法估值， 高成长公司也不能只看当前 PE。"
          },
          {
            "type": "paragraph",
            "text": "因此投资框架应该是： 固定思考顺序，灵活使用工具。"
          },
          {
            "type": "paragraph",
            "text": "框架帮助你避免遗漏重要问题， 而不是强迫所有公司使用同一套公式。"
          }
        ]
      },
      {
        "id": "investment_framework-27-如何不断改进自己的投资框架-27",
        "title": "27. 如何不断改进自己的投资框架？",
        "content": [
          {
            "type": "paragraph",
            "text": "一个好的投资框架不是一次建立完成的。"
          },
          {
            "type": "paragraph",
            "text": "每完成一次投资， 都可以复盘几个问题："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "当初的判断正确吗？",
              "哪个假设出现了错误？",
              "有没有忽略重要风险？",
              "估值是否过于乐观？",
              "是否受到市场情绪影响？",
              "有没有可以加入研究流程的新指标？"
            ]
          },
          {
            "type": "paragraph",
            "text": "长期来看， 投资能力的提高， 很大程度来自这种不断重复的研究和复盘。"
          }
        ]
      },
      {
        "id": "investment_framework-28-用一家公司走完整个流程-28",
        "title": "28. 用一家公司走完整个流程",
        "content": [
          {
            "type": "paragraph",
            "text": "真正掌握投资框架的最好方法， 不是继续学习更多理论， 而是找一家真实公司完整研究一次。"
          },
          {
            "type": "paragraph",
            "text": "可以按照下面的顺序："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "第一步：了解公司主营业务。",
              "第二步：了解所在行业。",
              "第三步：分析过去几年的收入和利润。",
              "第四步：分析竞争优势。",
              "第五步：分析资产负债表和现金流。",
              "第六步：判断未来增长来源。",
              "第七步：建立估值区间。",
              "第八步：分析市场预期。",
              "第九步：列出主要风险。",
              "第十步：形成投资结论。"
            ]
          },
          {
            "type": "paragraph",
            "text": "当你能够独立完成这个过程， 才算真正开始把知识转化成投资能力。"
          }
        ]
      },
      {
        "id": "investment_framework-29-最终的投资决策应该回答什么-29",
        "title": "29. 最终的投资决策应该回答什么？",
        "content": [
          {
            "type": "paragraph",
            "text": "最终并不需要写出一份复杂的研究报告。"
          },
          {
            "type": "paragraph",
            "text": "一份真正有用的投资结论， 应该能够回答几个核心问题："
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "我为什么关注这家公司？",
              "公司未来最大的增长来源是什么？",
              "公司最大的竞争优势是什么？",
              "公司大致值多少钱？",
              "当前价格是否提供足够安全边际？",
              "最大的风险是什么？",
              "什么情况发生时，我应该承认判断错误？"
            ]
          }
        ]
      },
      {
        "id": "investment_framework-30-投资前最终检查清单-30",
        "title": "30. 投资前最终检查清单",
        "content": [
          {
            "type": "paragraph",
            "text": "在真正做出投资决定之前， 可以快速检查下面这份清单。"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "我是否真正理解这家公司？",
              "我是否理解它所在的行业？",
              "我是否知道公司的增长来自哪里？",
              "我是否知道公司的竞争优势？",
              "我是否检查过财务质量？",
              "我是否有合理的估值方法？",
              "我是否考虑了市场预期？",
              "我是否列出了主要风险？",
              "我是否考虑了悲观情景？",
              "当前价格是否具有安全边际？",
              "我是否知道什么情况下应该重新判断？",
              "这个仓位是否在自己可以承受的范围内？"
            ]
          }
        ]
      },
      {
        "id": "investment_framework-31-从学习股票到真正研究股票-31",
        "title": "31. 从学习股票到真正研究股票",
        "content": [
          {
            "type": "paragraph",
            "text": "到这里， 前面的股票基础知识实际上已经连接成了一条完整路径。"
          },
          {
            "type": "paragraph",
            "text": "你不再只是知道什么是 PE、PB、ROE、 市值、现金流和护城河。"
          },
          {
            "type": "paragraph",
            "text": "更重要的是， 你开始知道这些指标应该在什么时候使用， 它们分别解决什么问题， 以及它们之间如何相互验证。"
          },
          {
            "type": "paragraph",
            "text": "这也是从 “学习股票” 走向 “研究股票” 的关键一步。"
          }
        ]
      },
      {
        "id": "investment_framework-32-完整投资框架-32",
        "title": "32. 完整投资框架",
        "content": [
          {
            "type": "paragraph",
            "text": "最后，可以把整个框架浓缩成下面这条主线："
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "发现 找到值得研究的公司"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "理解 搞清楚公司和商业模式"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "分析 行业、成长、竞争优势和财务"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "估值 判断企业价值和价格"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "风险 寻找可能失败的地方"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "决策 买入、等待或放弃"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "跟踪 持续验证投资逻辑"
              }
            ]
          },
          {
            "type": "concepts",
            "items": [
              {
                "title": "",
                "text": "复盘 从结果中不断改进框架"
              }
            ]
          }
        ]
      },
      {
        "id": "investment_framework-33-最重要的几个投资原则-33",
        "title": "33. 最重要的几个投资原则",
        "content": [
          {
            "type": "paragraph",
            "text": "如果整个系列只能记住几个原则， 可以记住下面这些。"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "不懂的公司不要轻易投资。",
              "好公司不一定是好股票。",
              "低估值不一定代表低风险。",
              "增长必须解释来源和持续性。",
              "利润必须和现金流结合起来看。",
              "估值应该看区间，而不是迷信一个精确数字。",
              "投资之前先思考可能亏在哪里。",
              "买入之后持续验证投资逻辑。",
              "控制仓位就是控制错误判断的影响。",
              "长期投资能力来自持续研究、实践和复盘。"
            ]
          }
        ]
      },
      {
        "id": "investment_framework-34-本篇总结-34",
        "title": "34. 本篇总结",
        "content": [
          {
            "type": "paragraph",
            "text": "建立投资框架， 并不是找到一个可以预测股价的公式。"
          },
          {
            "type": "paragraph",
            "text": "它真正解决的问题是： 当你面对一家公司的时候， 知道应该研究什么， 知道应该问什么问题， 也知道什么时候应该停下来重新检查自己的判断。"
          },
          {
            "type": "paragraph",
            "text": "从发现公司开始， 到理解商业模式， 再到分析行业、成长、竞争优势和财务质量， 然后进行估值， 分析风险， 最终形成投资决策。"
          },
          {
            "type": "paragraph",
            "text": "买入之后， 还需要继续跟踪企业， 验证最初的投资逻辑， 并在事实发生变化时重新判断。"
          },
          {
            "type": "callout",
            "title": "投资框架的最终目的：",
            "content": "不是让你永远做出正确的判断， 而是让你在做判断、犯错误和复盘的过程中， 不断提高自己的投资能力。"
          },
          {
            "type": "paragraph",
            "text": "至此， “股票基础”这一阶段的学习就完成了。"
          },
          {
            "type": "paragraph",
            "text": "下一步真正重要的事情， 就不是继续记忆更多概念， 而是选择一家真实公司， 按照这套框架， 从头到尾完成一次完整的投资研究。"
          }
        ]
      }
    ]
  }
];
