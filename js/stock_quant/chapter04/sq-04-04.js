/* STOCK QUANT · CHAPTER 4 · SECTION 4.4 */
export const sq_04_04 = {
    "id": "planned-4-4",
    "title": "交易成本与税费",
    "status": "published",
    "topics": [
        {
            "number": "4.4.1",
            "title": "佣金、经手费与监管费用"
        },
        {
            "number": "4.4.2",
            "title": "印花税与过户费"
        },
        {
            "number": "4.4.3",
            "title": "交易费用的计算与单笔成本示例"
        },
        {
            "number": "4.4.4",
            "title": "不同交易频率下的成本影响"
        }
    ],
    "outcomes": [
        "能够理解交易成本与税费的核心概念、规则和适用边界。",
        "能够结合A股交易流程与实际案例判断相关费用、权利和交易结果。",
        "能够识别常见操作误区，并将规则应用于投资和风险管理。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、交易成本的组成"
        },
        {
            "type": "paragraph",
            "text": "股票交易成本通常包括券商佣金、交易所经手费、监管费用、过户费和印花税等，具体项目、费率、计费方向和优惠安排可能随市场规则变化。投资者应以券商交割单和现行收费标准核实，不应长期沿用过期费率。"
        },
        {
            "type": "heading",
            "text": "二、按成交金额计算"
        },
        {
            "type": "formula",
            "latex": "TradingCost=Commission+TransferFee+StampDuty+OtherFees",
            "explanation": "单笔交易费用由适用费用项目相加。不同费用可能按成交金额、成交数量或固定标准计算，并可能存在最低收费。"
        },
        {
            "type": "paragraph",
            "text": "例如买入成交金额10万元，假设佣金费率为万分之三且不触发最低收费，佣金为3元；实际费用还需按交易方向和适用规则加入其他费用。此处费率仅为教学假设，不代表当前统一收费标准。"
        },
        {
            "type": "heading",
            "text": "三、买卖双边成本与盈亏平衡"
        },
        {
            "type": "paragraph",
            "text": "完整交易通常涉及买入和卖出两端费用。若股价仅上涨少量，交易成本可能吞噬大部分毛收益。计算策略盈亏平衡点时，应把买卖佣金、税费、价差、滑点和冲击成本纳入。"
        },
        {
            "type": "formula",
            "latex": "NetReturn\\approx GrossReturn-BuyCost-SellCost-Slippage",
            "explanation": "净收益的简化近似。严谨计算应按成交现金流逐笔核算，避免费用比例与收益比例口径不一致。"
        },
        {
            "type": "heading",
            "text": "四、交易频率的影响"
        },
        {
            "type": "paragraph",
            "text": "交易频率越高，累计费用、价差和冲击成本通常越高。高换手策略需要更强的毛收益优势，且容量可能受限。研究策略时应同时报告换手率、单边费率假设、滑点模型和成本后收益。"
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "按假设费率计算一笔10万元买入和卖出的总费用，分别估算股价上涨0.2%、0.5%和1%时扣费后的盈亏。"
        }
    ]
};
export default sq_04_04;
