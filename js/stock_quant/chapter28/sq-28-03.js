/* STOCK QUANT · sq.28.03 */
export const sq_28_03 = {
    "id": "planned-28-3",
    "title": "交易信号与规则",
    "status": "published",
    "topics": [
        {
            "number": "28.3.1",
            "title": "信号生成与阈值设定"
        },
        {
            "number": "28.3.2",
            "title": "调仓周期与持有期"
        },
        {
            "number": "28.3.3",
            "title": "买入、卖出与换仓规则"
        },
        {
            "number": "28.3.4",
            "title": "信号冲突与状态过滤"
        },
        {
            "number": "28.3.5",
            "title": "策略接口、信号输出与执行边界"
        }
    ],
    "outcomes": [
        "能够把连续因子分数转成稳定的入选、持有和退出规则。",
        "能够定义调仓频率、缓冲区、冷却期和信号冲突处理。",
        "能够将信号生成时点与下单、成交时点严格分离。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、信号不等于订单"
        },
        {
            "type": "paragraph",
            "text": "信号描述某只股票在决策时点的目标状态，例如目标排名、目标权重或买入/持有/卖出状态；订单是账户为实现目标持仓而提交的交易指令。信号生成后还要经过组合约束、现金预算、交易规则和成交模拟，才能成为订单。策略不得默认信号出现就能按信号日收盘价成交。"
        },
        {
            "type": "formula",
            "latex": "Signal_{i,t}=I(Score_{i,t}\\ge \\theta_{buy})",
            "explanation": "简单阈值信号。若使用双阈值，买入阈值应高于卖出/持有阈值，以形成滞回区间，减少排名轻微变化导致的反复交易。"
        },
        {
            "type": "heading",
            "text": "二、缓冲区与滞回规则"
        },
        {
            "type": "paragraph",
            "text": "固定每期买入排名前N名容易在边界附近频繁换仓。缓冲区策略可规定新买入需进入前N名，而已有持仓只要仍在前M名（M大于N）就继续持有。也可采用目标权重偏离阈值、最短持有期或冷却期。缓冲规则降低换手，但可能牺牲部分信号响应速度，应通过净收益和风险比较。"
        },
        {
            "type": "table",
            "headers": [
                "规则",
                "示例",
                "目的"
            ],
            "rows": [
                [
                    "买入阈值",
                    "排名≤50",
                    "控制新入选门槛"
                ],
                [
                    "持有阈值",
                    "已有持仓排名≤80",
                    "避免边界频繁换仓"
                ],
                [
                    "最短持有期",
                    "至少持有5个交易日",
                    "抑制短期噪声"
                ],
                [
                    "权重偏离阈值",
                    "目标权重偏离超过20%才调仓",
                    "减少小额交易"
                ],
                [
                    "冷却期",
                    "卖出后10日不重新买入",
                    "避免短期反复进出"
                ]
            ]
        },
        {
            "type": "heading",
            "text": "三、冲突和状态过滤"
        },
        {
            "type": "paragraph",
            "text": "多个信号冲突时应有确定的优先级。例如退市风险、停牌、数据异常等风险状态可以覆盖买入信号；组合超限时降低目标权重；因子信号相反时按预设综合评分或风险预算处理。不能在看到历史结果后临时增加过滤条件而不计入策略试验次数。"
        },
        {
            "type": "heading",
            "text": "四、调仓日和执行时间"
        },
        {
            "type": "paragraph",
            "text": "月末收盘数据生成的信号通常只能在下一可交易时点执行。若策略在收盘后计算，下一交易日开盘下单；若盘中使用实时数据，需考虑数据延迟、撮合时间和订单有效期。交易日历、节假日和停牌必须进入调度逻辑。"
        },
        {
            "type": "code",
            "language": "python",
            "title": "含持有缓冲区的目标持仓集合",
            "content": "def rebalance_members(scores, current_holdings, buy_n, keep_n):\n    if buy_n <= 0 or keep_n < buy_n:\n        raise ValueError(\"require keep_n >= buy_n > 0\")\n    ranked = scores.dropna().sort_values(ascending=False, kind=\"mergesort\")\n    buy_set = set(ranked.head(buy_n).index)\n    keep_set = set(ranked.head(keep_n).index)\n    retained = set(current_holdings) & keep_set\n    return retained | buy_set\n\nimport pandas as pd\nscore = pd.Series({\"A\": 0.9, \"B\": 0.8, \"C\": 0.7, \"D\": 0.6})\nassert rebalance_members(score, {\"C\", \"D\"}, buy_n=2, keep_n=3) == {\"A\", \"B\", \"C\"}"
        },
        {
            "type": "heading",
            "text": "五、策略接口与信号输出契约"
        },
        {
            "type": "paragraph",
            "text": "知识边界：本节把因子或策略评分转换为买入、持有、卖出等可复现信号，并规定时间戳与输出字段；第28.4节负责将信号转为目标权重，第29章负责订单、成交、成本和回测。信号本身不代表已成交或可执行收益。"
        },
        {
            "type": "paragraph",
            "text": "策略模块负责把特征或因子转换成可解释的信号，不应在策略内部直接调用券商API，也不应把信号数量误当成下单数量。统一输出至少应包含决策时点、证券标识、信号方向或评分、规则版本和原因说明；组合模块再根据资金、风险和约束生成目标权重。"
        },
        {
            "type": "code",
            "language": "python",
            "title": "策略接口只生成信号，不直接下单",
            "content": "from typing import Protocol\n\nimport pandas as pd\n\n\nclass Strategy(Protocol):\n    name: str\n    version: str\n\n    def generate_signals(self, features: pd.DataFrame) -> pd.DataFrame:\n        \"\"\"Return decision_time, security_id, score and signal columns.\"\"\"\n        ...\n\n\ndef validate_signals(signals: pd.DataFrame) -> None:\n    required = {\"decision_time\", \"security_id\", \"score\", \"signal\"}\n    missing = required - set(signals.columns)\n    if missing:\n        raise ValueError(f\"missing signal columns: {sorted(missing)}\")\n    if signals.duplicated([\"decision_time\", \"security_id\"]).any():\n        raise ValueError(\"duplicate signal for a security at one decision time\")\n"
        },
        {
            "type": "paragraph",
            "text": "策略输出与后续模块的边界是：第28.4节根据评分和约束计算目标权重；第29章将目标权重转换为回测订单并模拟成交；第33章负责真实交易中的风控、券商接口、订单状态和账户对账。"
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "定义一个月度选股策略的买入阈值、持有缓冲区、卖出条件、最短持有期和停牌/退市风险优先级。画出从信号生成到下一交易日订单的时间线。"
        }
    ]
};
export default sq_28_03;
