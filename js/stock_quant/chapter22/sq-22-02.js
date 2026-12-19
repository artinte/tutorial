/* STOCK QUANT · 22.2 · 股指期货与期权 */
export const sq_22_02 = {
        "id": "planned-22-2",
        "title": "股指期货与期权",
        "status": "published",
        "topics": [
            {
                "number": "22.2.1",
                "title": "股指期货合约与基差"
            },
            {
                "number": "22.2.2",
                "title": "看涨期权与看跌期权"
            },
            {
                "number": "22.2.3",
                "title": "Delta、Gamma、Theta 与 Vega"
            },
            {
                "number": "22.2.4",
                "title": "波动率与期权定价基础"
            }
        ],
        "outcomes": [
            "能够准确解释股指期货与期权涉及的核心概念，并说明其适用边界。",
            "能够围绕股指期货合约与基差、看涨期权与看跌期权、Delta、Gamma、Theta 与 Vega开展基础分析，并说明判断所依据的信息。",
            "能够将本节知识应用到股票研究或量化研究库的相关模块。"
        ],
        "content": [
                {
                        "type": "heading",
                        "text": "一、股指期货合约与基差"
                },
                {
                        "type": "paragraph",
                        "text": "股指期货以股票指数为标的，合约规定乘数、报价单位、到期月份、最后交易日和交割方式。期货价格与现货指数之间的差额称为基差，基差变化会影响套期保值效果。期货价格还受到利率、股息预期、资金成本和市场供求影响。"
                },
                {
                        "type": "formula",
                        "latex": "Basis_t=FuturesPrice_t-SpotIndex_t",
                        "explanation": "基差的一种常见定义。也有市场采用现货减期货的相反符号，使用时必须声明方向。"
                },
                {
                        "type": "heading",
                        "text": "二、看涨期权与看跌期权"
                },
                {
                        "type": "paragraph",
                        "text": "看涨期权赋予买方在约定期限内按执行价买入标的的权利；看跌期权赋予买方按执行价卖出标的的权利。期权买方支付权利金，最大损失通常为权利金；卖方收取权利金但承担相应履约义务，风险可能显著更大。"
                },
                {
                        "type": "formula",
                        "latex": "CallPayoff=\\max(S_T-K,0),\\quad PutPayoff=\\max(K-S_T,0)",
                        "explanation": "到期时看涨和看跌期权买方的内在价值，不包含已支付权利金和交易成本。"
                },
                {
                        "type": "heading",
                        "text": "三、Delta、Gamma、Theta与Vega"
                },
                {
                        "type": "paragraph",
                        "text": "Delta衡量期权价格对标的价格变化的敏感度；Gamma衡量Delta对标的价格的变化率；Theta近似表示时间流逝对期权价格的影响；Vega衡量期权价格对隐含波动率变化的敏感度。希腊字母是局部敏感度，不是固定不变的风险数值。"
                },
                {
                        "type": "heading",
                        "text": "四、波动率与期权定价"
                },
                {
                        "type": "paragraph",
                        "text": "期权价值由标的价格、执行价、剩余期限、利率、股息和波动率等因素共同决定。隐含波动率是将市场期权价格代入定价模型反推出的波动率，不等于未来真实波动率。流动性不足、买卖价差大和事件风险会影响隐含波动率解释。"
                },
                {
                        "type": "practice",
                        "title": "本节实践",
                        "content": "构造一个保护性看跌期权示例，计算不同到期指数水平下的组合损益，并说明权利金、执行价和到期时间如何影响保护成本。"
                }
        ]
    };
export default sq_22_02;
