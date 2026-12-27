/* STOCK QUANT · CHAPTER 30 · SECTION 3 */
export const sq_30_03 = {
    "id": "planned-30-3",
    "title": "策略容量与可交易性",
    "status": "published",
    "topics": [
        {
            "number": "30.3.1",
            "title": "流动性与资金容量"
        },
        {
            "number": "30.3.2",
            "title": "换手率与冲击成本"
        },
        {
            "number": "30.3.3",
            "title": "拥挤交易与因子衰减"
        },
        {
            "number": "30.3.4",
            "title": "回测收益到实盘收益的差异"
        }
    ],
    "outcomes": [
        "能够估算组合订单规模相对市场成交量的参与率。",
        "能够分析资金规模扩大对冲击成本和策略容量的影响。",
        "能够监控拥挤、换手、容量和实盘偏差。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、策略容量不是一个固定市值数字"
        },
        {
            "type": "paragraph",
            "text": "容量取决于股票池流动性、持仓集中度、调仓频率、订单参与率、市场冲击、交易限制和策略对成交价格的敏感度。小市值股票可能在小资金下表现良好，但资金扩大后无法按回测价格建仓或退出。容量应按资金规模做情景模拟，而不是只用组合总市值判断。"
        },
        {
            "type": "formula",
            "latex": "Participation_{i,t}=OrderNotional_{i,t}/ADV_{i,t}",
            "explanation": "ADV为过去N日平均成交金额。订单金额与ADV必须使用同一币种和单位；ADV窗口只能使用决策时点之前的数据。"
        },
        {
            "type": "heading",
            "text": "二、规模扩大与市场冲击"
        },
        {
            "type": "paragraph",
            "text": "可用简化冲击模型将成本表示为波动率、参与率和流动性函数，例如成本随参与率的平方根或幂函数增长。具体参数必须由真实成交数据校准；缺乏成交样本时应使用保守区间，不把假设模型包装成精确估计。"
        },
        {
            "type": "formula",
            "latex": "ImpactCost\\approx Y\\times Volatility\\times\\sqrt{ParticipationRate}",
            "explanation": "平方根冲击模型示意，Y是需要经验校准的系数。模型适用于估算，不替代盘口级执行模拟；需按证券、市场状态和订单方向校准。"
        },
        {
            "type": "heading",
            "text": "三、拥挤交易和因子衰减"
        },
        {
            "type": "paragraph",
            "text": "当大量资金持有相似因子或同一批股票时，可能出现估值溢价、成交拥挤、买卖价差扩大和流动性在压力期同步消失。监控指标包括因子暴露集中度、持仓重合度、成交额参与率、买卖价差、换手和冲击成本。因子历史IC稳定不代表策略容量稳定。"
        },
        {
            "type": "heading",
            "text": "四、回测与实盘差异来源"
        },
        {
            "type": "paragraph",
            "text": "知识边界：本节研究资金规模、市场冲击、拥挤度和容量对策略可交易性的影响；第29.2节提供具体费用与成交模拟，第30.1—30.2节负责回测偏差和样本外检验。容量分析不能替代成交模型或样本外验证。"
        },
        {
            "type": "table",
            "headers": [
                "差异来源",
                "回测常见简化",
                "实盘监控"
            ],
            "rows": [
                [
                    "数据延迟",
                    "假定数据即时完整",
                    "延迟分布、缺失和修订"
                ],
                [
                    "订单执行",
                    "按开盘/收盘价成交",
                    "成交率、滑点、排队时间"
                ],
                [
                    "费用",
                    "固定比例费用",
                    "实际佣金、税费和冲击"
                ],
                [
                    "可交易性",
                    "忽略停牌/涨跌停",
                    "未成交订单和可卖数量"
                ],
                [
                    "容量",
                    "无限资金成交",
                    "参与率、持仓集中和冲击"
                ],
                [
                    "系统风险",
                    "无网络/接口故障",
                    "订单拒绝、断线和人工接管"
                ]
            ]
        },
        {
            "type": "heading",
            "text": "五、Python参考实现：资金规模下的参与率情景"
        },
        {
            "type": "code",
            "language": "python",
            "title": "按目标资金估算订单参与率",
            "content": "import pandas as pd\n\n\ndef capacity_scenario(target_weights: pd.Series, capital: float,\n                      adv: pd.Series, max_participation=0.05):\n    if capital <= 0 or not 0 < max_participation <= 1:\n        raise ValueError(\"invalid capital or participation limit\")\n    data = pd.concat([target_weights.rename(\"weight\"), adv.rename(\"adv\")], axis=1).dropna()\n    if (data[\"weight\"] < 0).any() or (data[\"adv\"] <= 0).any():\n        raise ValueError(\"weights must be non-negative and ADV positive\")\n    data[\"order_notional\"] = data[\"weight\"] * capital\n    data[\"participation\"] = data[\"order_notional\"] / data[\"adv\"]\n    data[\"within_limit\"] = data[\"participation\"] <= max_participation\n    return data\n\nweights = pd.Series({\"A\": 0.5, \"B\": 0.5})\nadv = pd.Series({\"A\": 100_000_000, \"B\": 20_000_000})\nscenario = capacity_scenario(weights, 10_000_000, adv)\nassert scenario.loc[\"B\", \"participation\"] > scenario.loc[\"A\", \"participation\"]"
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "对100万、1000万和1亿元资金规模分别计算组合各股票订单金额、ADV参与率和预计冲击成本。识别最先成为容量瓶颈的股票，并给出降低换手、扩大股票池或限制资金规模的方案。"
        }
    ]
};
export default sq_30_03;
