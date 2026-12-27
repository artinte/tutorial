/* STOCK QUANT · CHAPTER 28 · SECTION 4 */
export const sq_28_04 = {
    "id": "planned-28-4",
    "title": "组合构建",
    "status": "published",
    "topics": [
        {
            "number": "28.4.1",
            "title": "目标权重与仓位分配"
        },
        {
            "number": "28.4.2",
            "title": "行业、市值与个股约束"
        },
        {
            "number": "28.4.3",
            "title": "风险预算与优化方法"
        },
        {
            "number": "28.4.4",
            "title": "换手率与交易成本约束"
        }
    ],
    "outcomes": [
        "能够将选股结果转换为满足现金、个股和行业约束的目标权重。",
        "能够比较等权、市值权重、风险预算和优化组合。",
        "能够把换手与成本纳入组合目标并处理不可交易持仓。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、从候选股票到目标权重"
        },
        {
            "type": "paragraph",
            "text": "选股名单只回答持有哪些证券，不回答每只持有多少。等权组合简单透明；市值权重偏向大市值；波动率倒数或风险预算权重可控制风险贡献；均值方差优化可同时考虑预期收益、协方差和约束，但对输入误差高度敏感。权重方法应与策略目标和可用数据匹配。"
        },
        {
            "type": "formula",
            "latex": "w_i=1/N,\\quad \\sum_iw_i=1",
            "explanation": "等权基准。若某些证券不可交易或受限，应先处理可投资集合，再归一化权重；不能把不可成交目标直接视为已实现持仓。"
        },
        {
            "type": "formula",
            "latex": "w_i\\propto 1/\\sigma_i",
            "explanation": "波动率倒数权重示意。需设置波动率下限、单股上限和行业约束，避免低波动估计错误导致权重异常集中。"
        },
        {
            "type": "heading",
            "text": "二、组合约束的层次"
        },
        {
            "type": "table",
            "headers": [
                "约束类型",
                "示例",
                "检查方式"
            ],
            "rows": [
                [
                    "预算约束",
                    "总权重≤1，现金权重≥0",
                    "权重和、现金余额"
                ],
                [
                    "个股约束",
                    "0≤w_i≤5%",
                    "单证券上限"
                ],
                [
                    "行业约束",
                    "行业权重不偏离基准±5%",
                    "行业映射版本与汇总权重"
                ],
                [
                    "风格约束",
                    "规模/价值/动量暴露范围",
                    "因子暴露矩阵"
                ],
                [
                    "流动性约束",
                    "日均成交额参与率≤5%",
                    "成交额窗口与目标订单额"
                ],
                [
                    "风险约束",
                    "组合波动率或跟踪误差上限",
                    "协方差矩阵估计窗口"
                ]
            ]
        },
        {
            "type": "heading",
            "text": "三、优化目标与交易成本"
        },
        {
            "type": "formula",
            "latex": "\\max_w\\;\\mu^Tw-\\lambda w^T\\Sigma w-\\eta\\sum_i|w_i-w_i^{old}|",
            "explanation": "示意目标函数：最大化预期收益，惩罚组合风险和调仓幅度。mu、Sigma估计必须使用训练期数据；eta可代表换手惩罚。实际成本可按买卖方向、流动性和订单规模非线性建模。"
        },
        {
            "type": "paragraph",
            "text": "组合约束可能导致优化不可行，例如行业约束、个股上限和最低持仓数量互相冲突。求解器失败时应记录原因并采用事前定义的降级规则（如回退等权、放宽某类软约束），不能静默输出未经验证的权重。"
        },
        {
            "type": "heading",
            "text": "四、不可交易证券和目标权重落地"
        },
        {
            "type": "paragraph",
            "text": "知识边界：本节从策略信号和候选集合出发，构建目标组合、权重约束和优化目标；第29章负责把目标权重转成订单、模拟成交、费用和滑点，第30章负责回测结果评估。组合目标权重不能直接当作实际持仓或实现收益。"
        },
        {
            "type": "paragraph",
            "text": "停牌、涨跌停封板、临时风险控制和现金不足会使目标权重无法立即实现。组合层应区分目标权重、可执行订单和实际成交后权重；未成交部分保留为待处理差额或重新分配现金，不能在账本中提前计入。"
        },
        {
            "type": "code",
            "language": "python",
            "title": "目标权重约束与归一化",
            "content": "import pandas as pd\n\n\ndef capped_equal_weights(securities, max_weight=0.05):\n    names = list(dict.fromkeys(securities))\n    if not names or max_weight <= 0 or max_weight * len(names) < 1:\n        raise ValueError(\"infeasible equal-weight cap for requested universe\")\n    weights = pd.Series(1.0 / len(names), index=names)\n    # 等权方案若单股上限低于初始权重，需要迭代分配剩余预算。\n    weights[:] = min(1.0 / len(names), max_weight)\n    remaining = 1.0 - weights.sum()\n    while remaining > 1e-12:\n        room = (max_weight - weights).clip(lower=0)\n        if room.sum() <= 1e-12:\n            raise ValueError(\"cannot satisfy weight cap\")\n        add = min(remaining, room.sum()) * room / room.sum()\n        weights += add\n        remaining = 1.0 - weights.sum()\n    return weights\n\nw = capped_equal_weights([\"A\", \"B\", \"C\"], max_weight=0.5)\nassert abs(w.sum() - 1.0) < 1e-10 and w.max() <= 0.5 + 1e-10"
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "对10只股票构建等权组合，加入单股5%、行业偏离±5%、成交额参与率5%和现金约束。模拟一只股票停牌无法买入，区分目标权重、订单权重和实际成交后权重。"
        }
    ]
};
export default sq_28_04;
