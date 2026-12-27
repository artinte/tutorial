/* STOCK QUANT · CHAPTER 27 · SECTION 05 */
export const sq_27_05 = {
    "id": "planned-27-5",
    "title": "因子有效性检验",
    "status": "published",
    "topics": [
        {
            "number": "27.5.1",
            "title": "分位数组合与单调性"
        },
        {
            "number": "27.5.2",
            "title": "IC、Rank IC 与 IR"
        },
        {
            "number": "27.5.3",
            "title": "因子收益、衰减与稳定性"
        },
        {
            "number": "27.5.4",
            "title": "分市场、分行业与分时期检验"
        }
    ],
    "outcomes": [
        "能够计算分位数组合收益、IC、Rank IC和ICIR。",
        "能够分析因子预测能力的衰减、换手和成本后收益。",
        "能够按市场、行业、市值和时期检验稳健性并避免样本选择偏差。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、分位数组合与单调性"
        },
        {
            "type": "paragraph",
            "text": "知识边界：本节验证单个因子是否具有稳定的横截面预测能力，重点是分组单调性、IC、衰减、换手和稳健性；第27.1—27.4节负责因子定义、数据处理和构建，第28章负责将通过检验的因子用于策略和组合。因子显著不等于扣除成本后可交易。"
        },
        {
            "type": "paragraph",
            "text": "每个决策日按因子暴露将股票分成若干分位组，计算各组未来持有期收益，并观察从低分位到高分位是否呈现稳定的单调关系。分组边界、股票池、权重方式（等权/市值权重）、调仓频率和收益起止价格必须预先固定。不能只展示表现最好的分组或区间。"
        },
        {
            "type": "formula",
            "latex": "Spread_t=R_{Q_{top},t}-R_{Q_{bottom},t}",
            "explanation": "高低分组收益差。A股融券和做空约束下，这通常是研究性多空价差，不等于可直接实现的策略收益；需要单独评估多头组合和可交易性。"
        },
        {
            "type": "heading",
            "text": "二、IC、Rank IC与ICIR"
        },
        {
            "type": "formula",
            "latex": "IC_t=Corr(X_{i,t},Y_{i,t,h})",
            "explanation": "当期横截面因子暴露与未来h期收益的Pearson相关。每个t单独计算；样本数不足、标签缺失和极端收益需按预设规则处理。"
        },
        {
            "type": "formula",
            "latex": "RankIC_t=Corr(rank(X_{i,t}),rank(Y_{i,t,h}))",
            "explanation": "Spearman秩相关，对极端值更稳健。并列排名应采用一致的平均秩规则。"
        },
        {
            "type": "formula",
            "latex": "ICIR=Mean(IC_t)/Std(IC_t)",
            "explanation": "常见ICIR定义为IC时间序列均值除以标准差。年化方式需明确；若按月度IC序列可乘sqrt(12)作为描述性年化，但存在自相关时应使用稳健标准误，不能把该数值直接解释为显著性。"
        },
        {
            "type": "heading",
            "text": "三、收益衰减、持有期和换手"
        },
        {
            "type": "paragraph",
            "text": "对同一决策时点因子，分别计算未来1、5、10、20、60个交易日收益相关或分组收益，观察预测关系随持有期变化。若每天重新形成组合，标签重叠会导致收益序列自相关；统计检验需考虑重叠窗口。因子衰减也应与换手率、成本后收益一起看，不能只追求短期IC最高。"
        },
        {
            "type": "formula",
            "latex": "Turnover_t=\\frac{1}{2}\\sum_i|w_{i,t}-w_{i,t-1}^{drift}|",
            "explanation": "单边换手的常见定义，比较调仓后目标权重与持仓自然漂移后的权重。若采用买卖双边成交额口径，可能不除以2；报告时必须说明。"
        },
        {
            "type": "heading",
            "text": "四、统计显著性与多重检验"
        },
        {
            "type": "paragraph",
            "text": "大量尝试因子定义、窗口、分组数和样本区间，会产生数据挖掘偏差。应保存全部实验，包括失败结果；在开发集确定规则，在验证集选择方案，在最终样本外区间只做一次或按预先计划的滚动评估。对重叠收益、时间序列自相关和横截面相关，普通独立同分布t检验可能高估显著性。"
        },
        {
            "type": "heading",
            "text": "五、分层稳健性检验"
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "市场阶段：上涨、下跌、震荡和高波动区间。",
                "行业：一级/二级行业，检查收益是否完全由少数行业贡献。",
                "规模与流动性：大中小市值、成交额分组，识别容量限制。",
                "证券状态：新股、ST、停牌复牌、退市样本和涨跌停。",
                "时间：滚动窗口、不同起止区间和样本外区间。",
                "成本：佣金、印花税、过户费、滑点和冲击成本后的收益。"
            ]
        },
        {
            "type": "heading",
            "text": "六、Python参考实现：截面IC与分组收益"
        },
        {
            "type": "code",
            "language": "python",
            "title": "计算每日Rank IC和分位组未来收益",
            "content": "import numpy as np\nimport pandas as pd\n\n\ndef daily_rank_ic(frame: pd.DataFrame, factor_col=\"factor\", label_col=\"forward_return\", min_obs=20):\n    data = frame[[factor_col, label_col]].replace([np.inf, -np.inf], np.nan).dropna()\n    if len(data) < min_obs or data[factor_col].nunique() < 2 or data[label_col].nunique() < 2:\n        return np.nan\n    return data[factor_col].corr(data[label_col], method=\"spearman\")\n\n\ndef quantile_forward_returns(frame: pd.DataFrame, factor_col=\"factor\", label_col=\"forward_return\", q=5):\n    data = frame[[factor_col, label_col]].replace([np.inf, -np.inf], np.nan).dropna().copy()\n    if len(data) < q * 2 or data[factor_col].nunique() < q:\n        return pd.Series(dtype=float)\n    data[\"bucket\"] = pd.qcut(data[factor_col].rank(method=\"first\"), q=q, labels=False) + 1\n    return data.groupby(\"bucket\", observed=True)[label_col].mean()\n\nsample = pd.DataFrame({\"factor\": range(1, 11), \"forward_return\": [x / 100 for x in range(1, 11)]})\nassert daily_rank_ic(sample) > 0.99\nassert quantile_forward_returns(sample, q=5).iloc[-1] > quantile_forward_returns(sample, q=5).iloc[0]"
        },
        {
            "type": "heading",
            "text": "七、研究报告必须同时展示什么"
        },
        {
            "type": "table",
            "headers": [
                "维度",
                "建议输出",
                "防止的误判"
            ],
            "rows": [
                [
                    "覆盖率",
                    "有效股票数、缺失率、行业分布",
                    "只在少量股票上有效"
                ],
                [
                    "预测性",
                    "IC均值、中位数、Rank IC、ICIR",
                    "只看单期峰值"
                ],
                [
                    "组合表现",
                    "分组收益、价差、单调性、回撤",
                    "只报告top组收益"
                ],
                [
                    "交易性",
                    "换手、容量、成本后收益",
                    "忽略高频调仓成本"
                ],
                [
                    "稳定性",
                    "滚动窗口、行业/市值/市场状态",
                    "收益集中于单一阶段"
                ],
                [
                    "数据治理",
                    "PIT、版本、股票池和代码版本",
                    "未来函数与幸存者偏差"
                ]
            ]
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "选择一个因子，固定股票池和调仓日，计算每日Rank IC、五分位组合收益、top-bottom价差、20日/60日衰减和换手。再按行业、市值和市场阶段分层，并扣除合理交易成本，形成可复现研究报告。"
        }
    ]
};
export default sq_27_05;
