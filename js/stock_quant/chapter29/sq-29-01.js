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
            "type": "paragraph",
            "text": "数值案例：初始现金100万元，买入股票30万元，卖出股票10万元，手续费和税费共0.2万元，期间收到现金分红0.3万元，则期末现金为79.1万元；若期末持仓市值为21万元，账户权益为100.1万元。账本必须分别记录现金流、持仓数量、成交价格、费用和公司行为，不能仅凭信号收益推算净值。"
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
            "type": "heading",
            "text": "七、A股成交约束案例：信号出现不代表订单能够成交"
        },
        {
            "type": "paragraph",
            "text": "假设策略在T日收盘后计算出买入信号，最早只能在T+1交易日提交订单。若T+1开盘即封涨停且全天没有可成交卖盘，回测不能按涨停价假设全部买入；若股票停牌，也不能虚构成交。对卖出方向同理，跌停且缺乏买盘时，策略可能无法及时退出。A股现货还应处理T+1可卖规则、不同板块和风险警示证券的价格限制差异，以及新股上市初期特殊交易规则。"
        },
        {
            "type": "heading",
            "text": "八、成本演算：佣金、税费和滑点"
        },
        {
            "type": "paragraph",
            "text": "假设买入金额100,000元，佣金费率0.03%且最低收费5元，买入佣金为max(100,000×0.03%,5)=30元。若之后卖出金额110,000元，佣金为33元；按卖出股票适用的印花税率0.05%举例，印花税为55元，另有过户费等费用按当期规则计入。若买卖两端各产生0.2%的滑点，买入和卖出执行价格还会额外偏离理想价格。费率必须按回测期间有效规则设定，不能把当前费率套用到所有历史年份。"
        },
        {
            "type": "callout",
            "title": "回测失败案例",
            "content": "用收盘价生成信号，又用同一个收盘价假设成交，会产生时间顺序错误；忽略涨跌停和停牌会高估成交率；忽略最低佣金、税费、滑点和冲击成本会高估净收益；忽略部分成交会高估策略容量。"
        },
        {
            "type": "heading",
            "text": "跨章案例第三步：从目标权重到可执行订单"
        },
        {
            "type": "paragraph",
            "text": "假设组合净资产100万元，下一交易日参考开盘价分别为A 20元、B 10元、C 40元。按目标权重计算，A目标金额40万元、买入20,000股；B目标金额约34.29万元，按100股整数手向下取整买入34,200股，金额34.20万元；C目标金额约25.71万元，向下取整买入6,400股，金额25.60万元。三只股票合计买入99.80万元，剩余约2,000元现金。"
        },
        {
            "type": "paragraph",
            "text": "上述只是价格和成交条件均满足时的目标订单演算。若A开盘封涨停、C停牌或成交量不足，订单可能部分成交或完全未成交；组合应按真实成交回报更新现金和持仓，不能仍按目标权重计算收益。买入当日也不能把新买入股份当作可卖库存，需遵守A股现货T+1规则。"
        },
        {
            "type": "callout",
            "title": "订单层与组合层的区别",
            "content": "目标权重是组合意图，订单数量是交易指令，成交数量才是实际持仓变化。回测必须记录未成交、部分成交、撤单、费用、滑点和现金残余，不能把目标组合直接当作成交组合。"
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "设计一个最小事件驱动回测：用昨日收盘信号在今日开盘生成订单，按成交记录更新现金和持仓，计算每日权益。加入部分成交、重复fill_id和卖出超过持仓三种情况，验证账本拒绝错误事件。"
        }
    ]
};
export default sq_29_01;
