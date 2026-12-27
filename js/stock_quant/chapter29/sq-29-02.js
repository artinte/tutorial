/* STOCK QUANT · CHAPTER 29 · SECTION 2 */
export const sq_29_02 = {
    "id": "planned-29-2",
    "title": "交易规则与执行模拟",
    "status": "published",
    "topics": [
        {
            "number": "29.2.1",
            "title": "涨跌停与停牌成交约束"
        },
        {
            "number": "29.2.2",
            "title": "T+1、最小交易单位与资金约束"
        },
        {
            "number": "29.2.3",
            "title": "滑点、佣金与税费"
        },
        {
            "number": "29.2.4",
            "title": "市场冲击与成交量约束"
        },
        {
            "number": "29.2.5",
            "title": "部分成交、排队成交与限价单成交假设"
        },
        {
            "number": "29.2.6",
            "title": "分红、送转、配股、退市与其他公司行为模拟"
        }
    ],
    "outcomes": [
        "能够把A股交易制度转化为订单可执行性判断。",
        "能够计算佣金、印花税、过户费、滑点和成交量参与率。",
        "能够模拟部分成交、公司行为和不可成交订单。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、成交约束必须使用证券和日期对应的规则"
        },
        {
            "type": "paragraph",
            "text": "A股不同板块、证券类别和历史时期的涨跌幅限制、最小申报数量、交易时段及特殊处理规则可能不同。回测引擎应维护按生效日期版本化的交易规则表，而不是把当前规则应用到全部历史。停牌日不得生成普通成交；涨停/跌停价格触及不代表一定可成交，还要考虑买卖方向、盘口队列和成交量。"
        },
        {
            "type": "table",
            "headers": [
                "约束",
                "买入侧示例",
                "卖出侧示例"
            ],
            "rows": [
                [
                    "停牌",
                    "不可成交",
                    "不可成交"
                ],
                [
                    "涨停封板",
                    "通常难以买入，需排队模型",
                    "可能可卖出，仍受盘口影响"
                ],
                [
                    "跌停封板",
                    "可能可买入，仍受盘口影响",
                    "通常难以卖出，需排队模型"
                ],
                [
                    "T+1",
                    "当日买入股份通常不可当日卖出",
                    "可卖数量受可用持仓限制"
                ],
                [
                    "最小交易单位",
                    "按证券规则取整",
                    "零股卖出按规则处理"
                ]
            ]
        },
        {
            "type": "heading",
            "text": "二、交易成本分解"
        },
        {
            "type": "paragraph",
            "text": "知识边界：第29.1节负责回测引擎、订单状态、账户账本与收益核算；本节负责成交规则、费用参数、参与率和滑点/冲击模型。费用模型输出给回测账本使用，不重复定义净值或收益指标。"
        },
        {
            "type": "formula",
            "latex": "TotalCost=Commission+StampDuty+TransferFee+Slippage+Impact",
            "explanation": "费用项目应按市场、证券类别、买卖方向和费率生效日期计算。印花税、佣金最低收费、过户费等规则可能变化，历史回测应加载历史费率版本。"
        },
        {
            "type": "formula",
            "latex": "SlippageCost=|FillPrice-ReferencePrice|\\times FilledQty",
            "explanation": "ReferencePrice可为决策价、下单时中间价、开盘价或VWAP，需与策略执行假设一致。买卖方向应保留，以区分有利/不利滑点。"
        },
        {
            "type": "heading",
            "text": "三、成交量参与率和市场冲击"
        },
        {
            "type": "formula",
            "latex": "ParticipationRate=OrderQty/MarketVolume",
            "explanation": "参与率限制订单相对市场成交量的规模。日频回测可用当日成交量做事后约束，但若模拟盘中下单，应使用下单时点之前可见的成交量预测，不能直接使用全天成交量作为事前信息。"
        },
        {
            "type": "paragraph",
            "text": "大额订单的冲击成本通常非线性增长，不能对所有股票统一使用固定滑点。可用成交额参与率、波动率、买卖价差和盘口深度建立简化冲击模型，并对参数做保守情景测试。日线数据不足以精确模拟队列优先级，必须明确这只是近似模型。"
        },
        {
            "type": "heading",
            "text": "四、限价单、部分成交和排队假设"
        },
        {
            "type": "paragraph",
            "text": "仅凭日线最高/最低价无法知道限价单是否排在队列前端，也无法知道触价时可成交数量。保守模型可规定：价格必须穿越限价才允许成交，触价但未穿越不成交；或按预设成交量参与率分配部分成交。不得用“日内最高价达到买入限价”就假定全部买单成交。"
        },
        {
            "type": "heading",
            "text": "五、公司行为和退市"
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "现金分红：在除息/权益支付规则下形成应收股利和现金入账，避免价格复权与现金分红重复计算。",
                "送股/转增：按生效规则调整持股数量和成本基础。",
                "配股：记录认购权、缴款资金和未参与配股的处理。",
                "拆并股：调整持仓数量、价格和订单数量。",
                "吸收合并/换股：通过公司行为事件映射新证券，不把两只股票简单拼接成连续价格。",
                "退市：按真实退市流程和可实现退出价格处理，不能直接按最后收盘价无条件卖出。"
            ]
        },
        {
            "type": "heading",
            "text": "六、Python参考实现：成本与成交数量约束"
        },
        {
            "type": "code",
            "language": "python",
            "title": "交易成本和成交量参与率",
            "content": "def estimate_fee(notional, side, commission_rate, stamp_rate, transfer_rate=0.0, min_commission=5.0):\n    if notional < 0 or min(commission_rate, stamp_rate, transfer_rate) < 0:\n        raise ValueError(\"notional and rates must be non-negative\")\n    commission = max(notional * commission_rate, min_commission) if notional > 0 else 0.0\n    stamp = notional * stamp_rate if side == \"SELL\" else 0.0\n    transfer = notional * transfer_rate\n    return commission + stamp + transfer\n\n\ndef executable_quantity(order_qty, market_volume, max_participation):\n    if order_qty < 0 or market_volume < 0 or not 0 <= max_participation <= 1:\n        raise ValueError(\"invalid quantity or participation\")\n    cap = int(market_volume * max_participation)\n    return min(order_qty, cap)\n\nassert estimate_fee(10000, \"BUY\", 0.0003, 0.0005) == 5.0\nassert estimate_fee(10000, \"SELL\", 0.0003, 0.0005) == 10.0\nassert executable_quantity(1000, 5000, 0.05) == 250"
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "设定一组明确标注为假设的历史费率，计算买卖两侧交易成本；模拟停牌、涨停买入、跌停卖出、T+1和5%成交量参与率限制。说明日线数据无法识别的队列成交信息。"
        }
    ]
};
export default sq_29_02;
