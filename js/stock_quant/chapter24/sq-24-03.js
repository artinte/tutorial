/* STOCK QUANT · CHAPTER 24 · SECTION 24.03 */
export const sq_24_03 = {
    "id": "planned-24-3",
    "title": "金融数据分析与可视化",
    "status": "published",
    "topics": [
        {
            "number": "24.3.1",
            "title": "收益率、累计收益与复权"
        },
        {
            "number": "24.3.2",
            "title": "分组统计与滚动窗口"
        },
        {
            "number": "24.3.3",
            "title": "Matplotlib 图表与 K 线可视化"
        },
        {
            "number": "24.3.4",
            "title": "财务指标与行业比较图表"
        }
    ],
    "outcomes": [
        "能够准确解释金融数据分析与可视化涉及的核心概念，并说明其适用边界。",
        "能够围绕收益率、累计收益与复权、分组统计与滚动窗口、Matplotlib 图表与 K 线可视化开展基础分析，并说明判断所依据的信息。",
        "能够将本节知识应用到股票研究或量化研究库的相关模块。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、收益率与复权"
        },
        {
            "type": "paragraph",
            "text": "简单收益率以价格变化除以前一期价格计算；对数收益率使用价格比值的自然对数，便于多期相加。遇到分红、送转和配股等公司行为，应明确使用未复权价格、前复权、后复权还是含分红总回报序列。复权价格适合收益分析，不代表历史真实成交价。"
        },
        {
            "type": "formula",
            "latex": "r_t=P_t/P_{t-1}-1,\\qquad \\ell_t=\\ln(P_t/P_{t-1})",
            "explanation": "简单收益率和对数收益率。多期简单收益率需连乘，连续对数收益可在口径一致时相加。"
        },
        {
            "type": "heading",
            "text": "二、累计收益与滚动窗口"
        },
        {
            "type": "formula",
            "latex": "R_{0,T}=\\prod_{t=1}^{T}(1+r_t)-1",
            "explanation": "累计简单收益率。不能把每日简单收益率直接相加作为累计收益。"
        },
        {
            "type": "paragraph",
            "text": "滚动窗口用于计算过去N期收益、波动率、均值和相关性。窗口只应包含决策时点之前的数据；若窗口包含当日收盘数据，信号只能在收盘后使用，成交时点应相应后移。"
        },
        {
            "type": "heading",
            "text": "三、分组统计与横截面比较"
        },
        {
            "type": "paragraph",
            "text": "分组统计可按行业、市值、估值、成长和流动性分层，观察样本分布和收益差异。分组边界应在每个决策时点基于当时可得数据计算，不能使用全样本分位数回填历史。样本量、极端值和行业集中度都会影响分组结果。"
        },
        {
            "type": "heading",
            "text": "四、可视化与图表表达"
        },
        {
            "type": "paragraph",
            "text": "价格图、成交量图、收益分布、回撤曲线、行业比较和因子分组图应标注单位、频率、时间区间和数据口径。图表不应隐藏缺失区间或通过截断纵轴夸大变化。K线图使用真实交易价格，收益分析则需使用正确的复权或总回报数据。"
        },
        {
            "type": "heading",
            "text": "五、行业与公司比较"
        },
        {
            "type": "paragraph",
            "text": "横向比较前应统一行业分类、财报期间、币种、单位和利润口径。行业图表可展示收入增速、毛利率、ROE、现金流和估值分布，但要标出亏损公司、极端值和样本数量。图表用于发现问题，不能替代对差异原因的解释。"
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "制作一家公司的价格与成交量图、累计收益图、最大回撤图和同行业财务指标比较图，给每张图写出数据口径和观察结论。"
        },
        {
            "type": "heading",
            "text": "六、累计收益、波动率与回撤的Python实现"
        },
        {
            "type": "code",
            "language": "python",
            "title": "按证券计算累计收益和滚动风险",
            "content": "import pandas as pd\n\n\ndef add_performance_columns(frame: pd.DataFrame) -> pd.DataFrame:\n    data = frame.sort_values([\"security_id\", \"trade_date\"]).copy()\n    groups = data.groupby(\"security_id\", sort=False)[\"total_return\"]\n    data[\"cumulative_return\"] = (\n        (1.0 + data[\"total_return\"])\n        .groupby(data[\"security_id\"])\n        .cumprod() - 1.0\n    )\n    data[\"volatility_20d\"] = groups.transform(\n        lambda s: s.rolling(20, min_periods=20).std() * (252 ** 0.5)\n    )\n    data[\"running_peak\"] = data.groupby(\"security_id\")[\"equity\"].cummax()\n    data[\"drawdown\"] = data[\"equity\"] / data[\"running_peak\"] - 1.0\n    return data"
        },
        {
            "type": "paragraph",
            "text": "累计收益必须使用一致的总回报序列或正确处理分红再投资。波动率年化需要明确收益频率和年化因子；最大回撤应从净值历史高点计算。若样本中存在停牌、缺失值或不同证券交易日历，应先明确对齐规则。"
        },
        {
            "type": "heading",
            "text": "七、图表必须表达数据口径"
        },
        {
            "type": "table",
            "headers": [
                "图表",
                "推荐展示内容",
                "必须标注"
            ],
            "rows": [
                [
                    "价格与成交量",
                    "OHLC、成交量、均线",
                    "真实成交价/复权价、频率、单位"
                ],
                [
                    "累计收益",
                    "总回报净值和基准净值",
                    "分红处理、起止日期、基准"
                ],
                [
                    "回撤曲线",
                    "净值相对历史峰值的回撤",
                    "回撤定义、数据频率"
                ],
                [
                    "收益分布",
                    "直方图、分位数和尾部",
                    "样本数量、异常值处理"
                ],
                [
                    "行业比较",
                    "收入增速、ROE、毛利率和估值分布",
                    "行业分类、报告期、亏损样本处理"
                ]
            ]
        },
        {
            "type": "paragraph",
            "text": "图表应保留零值和缺失区间的语义，不要为了视觉平滑而静默填补停牌或未披露数据。纵轴截断、不同复权口径和样本选择都会改变读者对趋势的判断。"
        },
        {
            "type": "practice",
            "title": "本节实践：制作一份研究图表报告",
            "content": "选择一家公司及三家同行，制作价格与成交量、累计总回报、回撤、收益分布和财务指标比较图。每张图写明数据来源、频率、单位、复权/分红口径、样本范围和主要观察结论。"
        }
    ]
};
export default sq_24_03;
