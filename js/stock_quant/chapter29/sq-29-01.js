/* STOCK QUANT · CHAPTER 29 · SECTION 1 */
export const sq_29_01 = {
    "id": "planned-29-1",
    "title": "回测基础",
    "status": "published",
    "topics": [
        {
            "number": "29.1.1",
            "title": "回测引擎的事件驱动与向量化模式"
        },
        {
            "number": "29.1.2",
            "title": "信号生成、下单时点与成交时点对齐"
        },
        {
            "number": "29.1.3",
            "title": "订单、成交、持仓与现金状态机"
        },
        {
            "number": "29.1.4",
            "title": "组合净值、资金流水与权益曲线核算"
        },
        {
            "number": "29.1.5",
            "title": "账户账本：现金、持仓、冻结资金与权益核算"
        },
        {
            "number": "29.1.6",
            "title": "事件队列、事件顺序与可重复回放"
        }
    ],
    "outcomes": [
        "能够区分向量化回测和事件驱动回测的适用场景。",
        "能够设计订单、成交、持仓、现金和权益的状态变化。",
        "能够按时间顺序回放交易事件并核对账户账本。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、回测引擎的两种执行模式"
        },
        {
            "type": "paragraph",
            "text": "向量化回测适合规则明确、数据结构整齐的日频策略，运算快，但容易把信号、成交和持仓变化压缩成矩阵运算，掩盖订单状态和交易约束。事件驱动回测按行情、信号、订单、成交、结算和公司行为顺序推进，更适合模拟停牌、涨跌停、部分成交和资金冻结。两种模式必须共享一致的时间与账本定义。"
        },
        {
            "type": "heading",
            "text": "二、事件时间线与未来函数"
        },
        {
            "type": "formula",
            "latex": "t_{data}\\le t_{decision}<t_{order}\\le t_{fill}",
            "explanation": "数据可得时间不晚于决策时间；决策后才生成订单；成交时间不得早于订单到达撮合系统。收盘价计算信号后不能默认按同一收盘价成交，除非模型明确模拟了收盘集合竞价下单和可实现条件。"
        },
        {
            "type": "table",
            "headers": [
                "事件",
                "作用",
                "关键字段"
            ],
            "rows": [
                [
                    "MarketData",
                    "更新行情与可交易状态",
                    "event_time、security_id、price、volume"
                ],
                [
                    "Signal",
                    "生成目标信号",
                    "decision_time、signal_version"
                ],
                [
                    "Order",
                    "提交买卖指令",
                    "order_id、side、qty、limit_price、status"
                ],
                [
                    "Fill",
                    "确认实际成交",
                    "fill_id、order_id、qty、price、fee"
                ],
                [
                    "Settlement",
                    "资金/股份交收",
                    "settle_date、cash_delta、share_delta"
                ],
                [
                    "CorporateAction",
                    "分红送转等事件",
                    "ex_date、ratio、cash_amount"
                ]
            ]
        },
        {
            "type": "heading",
            "text": "三、订单状态机"
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "created：策略生成订单，尚未提交。",
                "submitted：订单已发送，等待撮合。",
                "partially_filled：部分成交，剩余数量仍有效。",
                "filled：全部成交。",
                "cancelled：剩余数量撤销。",
                "rejected：因价格、资金、数量或交易规则不合法被拒绝。",
                "expired：超过有效期或交易时段结束。"
            ]
        },
        {
            "type": "paragraph",
            "text": "订单数量、成交数量和剩余数量应满足qty=filled_qty+leaves_qty。撤单不等于成交；部分成交后只对已成交部分更新持仓和现金。每笔成交应有唯一fill_id，并关联order_id，避免重放时重复记账。"
        },
        {
            "type": "heading",
            "text": "四、账户权益和账本恒等式"
        },
        {
            "type": "formula",
            "latex": "Equity_t=Cash_t+\\sum_i PositionQty_{i,t}\\times MarkPrice_{i,t}",
            "explanation": "简化账户权益。生产回测还需处理冻结现金、应收股利、应付费用、融资负债、保证金和未结算资金；估值价格应注明停牌证券的估值规则。"
        },
        {
            "type": "formula",
            "latex": "Cash_{after}=Cash_{before}-BuyValue+SellValue-Fees+CashCorporateActions",
            "explanation": "现金变化由实际成交和现金公司行为驱动。订单提交本身通常只影响可用现金/冻结资金，不应直接改变总权益；成交才改变持仓和现金。"
        },
        {
            "type": "heading",
            "text": "五、Python参考实现：成交驱动账本"
        },
        {
            "type": "code",
            "language": "python",
            "title": "成交记账与权益核算",
            "content": "from dataclasses import dataclass, field\n\n@dataclass\nclass Ledger:\n    cash: float\n    positions: dict[str, int] = field(default_factory=dict)\n    seen_fills: set[str] = field(default_factory=set)\n\n    def apply_fill(self, fill_id, symbol, side, quantity, price, fee=0.0):\n        if fill_id in self.seen_fills:\n            raise ValueError(\"duplicate fill_id\")\n        if quantity <= 0 or price < 0 or fee < 0:\n            raise ValueError(\"invalid fill values\")\n        signed = quantity if side == \"BUY\" else -quantity if side == \"SELL\" else None\n        if signed is None:\n            raise ValueError(\"side must be BUY or SELL\")\n        new_qty = self.positions.get(symbol, 0) + signed\n        if new_qty < 0:\n            raise ValueError(\"cannot sell more shares than held in cash account\")\n        self.cash -= signed * price + fee\n        self.positions[symbol] = new_qty\n        self.seen_fills.add(fill_id)\n\n    def equity(self, marks):\n        return self.cash + sum(qty * marks[s] for s, qty in self.positions.items())\n\nledger = Ledger(cash=10000.0)\nledger.apply_fill(\"F1\", \"S1\", \"BUY\", 100, 10.0, fee=1.0)\nassert ledger.positions[\"S1\"] == 100\nassert ledger.cash == 8999.0\nassert ledger.equity({\"S1\": 10.0}) == 9999.0"
        },
        {
            "type": "heading",
            "text": "六、可重复回放与账本对账"
        },
        {
            "type": "paragraph",
            "text": "事件应按(event_time, event_priority, sequence_id)稳定排序。相同数据快照、策略版本、参数和事件序列应产生相同订单、成交、现金、持仓和权益结果。每日对账至少检查成交数量与订单数量、现金流水与成交/费用、持仓变化与成交/公司行为、总权益与净值之间的一致性。"
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "设计一个最小事件驱动回测：用昨日收盘信号在今日开盘生成订单，按成交记录更新现金和持仓，计算每日权益。加入部分成交、重复fill_id和卖出超过持仓三种情况，验证账本拒绝错误事件。"
        }
    ]
};
export default sq_29_01;
