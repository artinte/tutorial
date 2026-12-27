/* STOCK QUANT · CHAPTER 30 · SECTION 2 */
export const sq_30_02 = {
    "id": "planned-30-2",
    "title": "样本外与稳健性检验",
    "status": "published",
    "topics": [
        {
            "number": "30.2.1",
            "title": "训练集、验证集与测试集"
        },
        {
            "number": "30.2.2",
            "title": "Walk-forward 与滚动验证"
        },
        {
            "number": "30.2.3",
            "title": "参数敏感性与子样本分析"
        },
        {
            "number": "30.2.4",
            "title": "不同市场环境下的稳定性"
        },
        {
            "number": "30.2.5",
            "title": "多重检验校正、策略选择偏差与调整后绩效评价"
        }
    ],
    "outcomes": [
        "能够按时间划分训练、验证和最终测试区间。",
        "能够实施walk-forward和滚动窗口验证，并理解purge/embargo。",
        "能够用参数敏感性、子样本和市场状态检验策略稳健性。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、训练、验证和测试集的职责"
        },
        {
            "type": "paragraph",
            "text": "训练集用于估计模型参数和发现候选规则；验证集用于选择模型、超参数和策略版本；最终测试集用于评估已冻结策略的样本外表现。若反复根据测试集结果修改策略，测试集就逐渐变成验证集，必须另设新的未触碰区间或采用严格滚动评估。"
        },
        {
            "type": "table",
            "headers": [
                "数据区间",
                "允许的操作",
                "禁止的操作"
            ],
            "rows": [
                [
                    "训练集",
                    "拟合参数、估计标准化和模型",
                    "读取未来区间统计量"
                ],
                [
                    "验证集",
                    "选择模型、超参数和策略版本",
                    "把验证表现当最终无偏结果"
                ],
                [
                    "测试集",
                    "冻结方案后一次性评价",
                    "反复调参、挑选最好窗口"
                ],
                [
                    "前向实盘/模拟",
                    "监控部署后的真实表现",
                    "事后改写历史实验结论"
                ]
            ]
        },
        {
            "type": "heading",
            "text": "二、Walk-forward滚动验证"
        },
        {
            "type": "paragraph",
            "text": "Walk-forward按时间推进：使用过去窗口训练，在紧随其后的未来区间验证，然后向前滚动。可采用扩展窗口（训练样本不断增加）或固定长度滚动窗口（只保留最近历史）。窗口长度和更新频率应匹配策略持有期、财务数据频率和市场结构变化。"
        },
        {
            "type": "formula",
            "latex": "Train_k=[t_0,t_k],\\quad Test_k=(t_k,t_k+H]",
            "explanation": "扩展窗口示意。每个测试窗口必须严格晚于训练窗口；特征变换、模型拟合和参数选择均只在训练/验证窗口内完成。"
        },
        {
            "type": "heading",
            "text": "三、Purged CV与Embargo"
        },
        {
            "type": "paragraph",
            "text": "知识边界：本节处理时间重叠标签和训练测试泄漏的切分问题；第30.1节识别一般回测偏差，第30.2节负责验证方案与稳健性报告，第25.3节解释统计推断。Purged CV不是万能的样本外保证，仍需最终独立测试集和真实交易约束。"
        },
        {
            "type": "paragraph",
            "text": "当标签窗口重叠时，普通时间切分可能让训练标签覆盖测试期。Purged方法移除与测试标签区间重叠的训练样本；Embargo在测试窗口边界之后或相邻区间留出隔离期，降低相邻样本信息泄漏。隔离长度应依据标签持有期和数据发布/交易机制确定，不能机械套用固定天数。"
        },
        {
            "type": "heading",
            "text": "四、参数敏感性与子样本"
        },
        {
            "type": "paragraph",
            "text": "稳健策略不应只在某一个精确参数点表现优秀。应观察参数附近区域是否也合理、收益是否由少数月份/行业/股票贡献，以及不同市场状态下是否出现可解释变化。若只有一个参数组合极好、邻近参数显著恶化，通常提示过拟合或数据问题。"
        },
        {
            "type": "formula",
            "latex": "Sensitivity=\\{Metric(\\theta):\\theta\\in Neighborhood(\\theta_0)\\}",
            "explanation": "对基准参数theta0的邻域进行网格或随机扰动，比较收益、回撤、换手和成本后表现。参数范围应在研究前登记，避免只展示有利区域。"
        },
        {
            "type": "heading",
            "text": "五、Python参考实现：扩展窗口walk-forward"
        },
        {
            "type": "code",
            "language": "python",
            "title": "按时间生成滚动训练和测试窗口",
            "content": "import pandas as pd\n\n\ndef walk_forward_splits(dates, min_train_periods, test_periods, step=None):\n    dates = pd.Index(sorted(pd.unique(pd.to_datetime(dates))))\n    step = test_periods if step is None else step\n    if min_train_periods <= 0 or test_periods <= 0 or step <= 0:\n        raise ValueError(\"window lengths must be positive\")\n    splits = []\n    start = min_train_periods\n    while start < len(dates):\n        test_end = min(start + test_periods, len(dates))\n        train_dates = dates[:start]\n        test_dates = dates[start:test_end]\n        if len(test_dates) == 0:\n            break\n        splits.append((train_dates, test_dates))\n        start += step\n    return splits\n\nidx = pd.date_range(\"2020-01-31\", periods=10, freq=\"ME\")\nsplits = walk_forward_splits(idx, min_train_periods=4, test_periods=2)\nassert len(splits) == 3\nassert splits[0][0].max() < splits[0][1].min()"
        },
        {
            "type": "heading",
            "text": "六、稳健性报告的最低要求"
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "不同时间段和滚动窗口表现。",
                "不同市场状态、行业、市值和流动性分层表现。",
                "参数邻域表现和因子权重扰动结果。",
                "扣除成本后的收益、回撤、换手和容量。",
                "训练/验证/测试区间边界及所有调参记录。",
                "失败实验和策略失效条件。"
            ]
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "把历史数据划分为训练、验证和最终测试区间，实施至少三轮walk-forward。对关键参数做邻域扰动，并按牛熊、行业和市值分组，形成稳健性报告。"
        }
    ]
};
export default sq_30_02;
