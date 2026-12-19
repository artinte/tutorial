/* STOCK QUANT · CHAPTER 21 · SECTION 21.2 */
export const sq_21_02 = {
        "id": "planned-21-2",
        "title": "ETF 运作机制",
        "status": "published",
        "topics": [
            {
                "number": "21.2.1",
                "title": "ETF 申购赎回与二级市场交易"
            },
            {
                "number": "21.2.2",
                "title": "净值、IOPV 与折溢价"
            },
            {
                "number": "21.2.3",
                "title": "跟踪误差与跟踪偏离"
            },
            {
                "number": "21.2.4",
                "title": "ETF 流动性与做市机制"
            }
        ],
        "outcomes": [
            "能够准确解释ETF 运作机制涉及的核心概念，并说明其适用边界。",
            "能够围绕ETF 申购赎回与二级市场交易、净值、IOPV 与折溢价、跟踪误差与跟踪偏离开展基础分析，并说明判断所依据的信息。",
            "能够将本节知识应用到股票研究或量化研究库的相关模块。"
        ],
        "content": [
                {
                        "type": "heading",
                        "text": "一、ETF申购赎回与二级市场交易"
                },
                {
                        "type": "paragraph",
                        "text": "ETF同时存在一级市场申购赎回和二级市场交易。一级市场通常按申购赎回清单，以一篮子证券、现金替代和其他规定对价交换基金份额；二级市场则由投资者在交易所按市场价格买卖。不同ETF的最小申赎单位、现金替代规则和申赎效率可能不同。"
                },
                {
                        "type": "heading",
                        "text": "二、净值、IOPV与折溢价"
                },
                {
                        "type": "paragraph",
                        "text": "基金份额净值（NAV）通常按基金资产净值除以基金份额计算；IOPV是交易时段内根据申赎清单和行情估算的参考净值，并非最终结算净值。二级市场价格高于NAV为溢价，低于NAV为折价。跨市场、停牌成分股、汇率变化和估值时差都可能使参考值与实际价值偏离。"
                },
                {
                        "type": "formula",
                        "latex": "PremiumDiscount=\\frac{MarketPrice-NAV}{NAV}",
                        "explanation": "折溢价率的基本公式。必须注明使用实时估值、盘中参考值还是正式公布的基金净值，以及对应时间。"
                },
                {
                        "type": "heading",
                        "text": "三、跟踪误差与跟踪偏离"
                },
                {
                        "type": "paragraph",
                        "text": "跟踪偏离是基金收益与基准收益在某段期间的差异；跟踪误差通常是这种主动收益差异的波动率。两者不同：基金可能长期略微落后指数但每日偏离稳定，也可能平均偏离较小但波动很大。管理费、交易成本、现金拖累、抽样复制和申赎冲击都会影响跟踪效果。"
                },
                {
                        "type": "formula",
                        "latex": "TE=Std(R_{ETF,t}-R_{Index,t})",
                        "explanation": "跟踪误差的常见定义。需统一收益频率、复权口径、分红处理和年化方法。"
                },
                {
                        "type": "heading",
                        "text": "四、流动性与做市机制"
                },
                {
                        "type": "paragraph",
                        "text": "ETF流动性不仅看成交额，还要看买卖价差、盘口深度、折溢价和一级市场申赎能力。做市商通过持续报价改善交易连续性，但不能保证任何时点都能以接近NAV的价格成交。跨境ETF、商品ETF和成分证券停牌较多的ETF尤其需要关注估值时差和流动性风险。"
                },
                {
                        "type": "practice",
                        "title": "本节实践",
                        "content": "选择一只ETF，记录其二级市场价格、基金净值、IOPV、买卖价差和成交额，计算折溢价并解释可能成因。"
                }
        ]
    };
export default sq_21_02;
