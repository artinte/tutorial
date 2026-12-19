/* STOCK QUANT · CHAPTER 28 · SECTION 1 */
export const sq_28_01 = {
    "id": "planned-28-1",
    "title": "选股策略类型",
    "status": "published",
    "topics": [
        {
            "number": "28.1.1",
            "title": "单因子选股"
        },
        {
            "number": "28.1.2",
            "title": "多因子综合评分"
        },
        {
            "number": "28.1.3",
            "title": "行业轮动与风格轮动"
        },
        {
            "number": "28.1.4",
            "title": "指数增强与 Smart Beta"
        }
    ],
    "outcomes": [
        "能够区分单因子、多因子、行业轮动和指数增强策略。",
        "能够把因子研究结果转化为可执行的股票池、排序和持仓规则。",
        "能够明确策略基准、持有期、可交易约束和失效条件。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、选股策略的输入、决策和输出"
        },
        {
            "type": "paragraph",
            "text": "选股策略不是一句“买入低PE、高ROE股票”，而是一条可复现的决策流水线：确定决策时点与股票池，读取当时可得因子，执行硬性过滤，对候选证券排序或评分，施加行业/规模/流动性约束，生成目标持仓，再交给组合和交易模块。选股模块输出的是候选集合及目标权重建议，不应直接假定所有目标都能成交。"
        },
        {
            "type": "table",
            "headers": [
                "策略类型",
                "核心决策",
                "主要优点",
                "主要风险"
            ],
            "rows": [
                [
                    "单因子",
                    "按一个因子排序选前N名",
                    "解释清晰、易诊断",
                    "暴露集中、单因子失效"
                ],
                [
                    "多因子评分",
                    "多个因子方向统一后合成",
                    "分散单一信号风险",
                    "权重、相关性和缺失处理复杂"
                ],
                [
                    "行业/风格轮动",
                    "先选行业/风格，再选股",
                    "利用宏观/景气差异",
                    "行业分类和轮动时点偏差"
                ],
                [
                    "指数增强/Smart Beta",
                    "跟踪基准并优化因子暴露",
                    "风险预算可定义",
                    "跟踪误差、容量和成本"
                ]
            ]
        },
        {
            "type": "heading",
            "text": "二、硬过滤与排序必须分层"
        },
        {
            "type": "paragraph",
            "text": "硬过滤定义可投资范围，例如上市时间足够、非退市整理、非风险警示、当日非停牌、成交额达到门槛；排序则在合格股票中比较预期收益或综合质量。硬过滤条件通常是布尔规则，排序信号是连续变量，两者应分别存储，便于解释某只股票为何被排除或入选。"
        },
        {
            "type": "formula",
            "latex": "Eligible_{i,t}=\\prod_j I(C_{j,i,t}=True)",
            "explanation": "所有硬约束同时满足才进入候选池。过滤条件必须使用t时点可得的证券状态和数据；不能用今天的ST状态、上市名单或指数成分重建历史股票池。"
        },
        {
            "type": "heading",
            "text": "三、策略定义卡"
        },
        {
            "type": "table",
            "headers": [
                "项目",
                "必须固定的定义"
            ],
            "rows": [
                [
                    "股票池",
                    "市场、证券类别、上市时间、风险警示、退市样本规则"
                ],
                [
                    "信号时点",
                    "收盘后/盘中；使用何时可得的数据"
                ],
                [
                    "排序规则",
                    "单因子方向、复合分数、并列排名处理"
                ],
                [
                    "选股数量",
                    "固定N、分位数或动态数量"
                ],
                [
                    "持有/调仓",
                    "每日、每周、每月；是否设置缓冲区"
                ],
                [
                    "权重规则",
                    "等权、市值权重、风险权重或优化权重"
                ],
                [
                    "基准",
                    "宽基指数、行业指数或自定义基准"
                ],
                [
                    "交易约束",
                    "停牌、涨跌停、T+1、成交额参与率和成本"
                ]
            ]
        },
        {
            "type": "heading",
            "text": "四、Python参考实现：过滤后按分数选股"
        },
        {
            "type": "code",
            "language": "python",
            "title": "可解释的选股流水线",
            "content": "import pandas as pd\n\n\ndef select_top_n(frame: pd.DataFrame, n: int) -> pd.DataFrame:\n    required = {\"security_id\", \"eligible\", \"score\"}\n    if required - set(frame.columns):\n        raise ValueError(\"missing required selection fields\")\n    if n <= 0:\n        raise ValueError(\"n must be positive\")\n    candidates = frame.loc[frame[\"eligible\"] & frame[\"score\"].notna()].copy()\n    # security_id作为稳定的并列排序键，确保相同输入可重复得到相同结果。\n    candidates = candidates.sort_values([\"score\", \"security_id\"], ascending=[False, True])\n    return candidates.head(n).reset_index(drop=True)\n\nsample = pd.DataFrame({\"security_id\": [\"S3\", \"S1\", \"S2\"],\n                       \"eligible\": [True, True, False], \"score\": [0.8, 0.8, 1.0]})\nselected = select_top_n(sample, 1)\nassert selected.iloc[0][\"security_id\"] == \"S1\""
        },        {
            "type": "heading",
            "text": "五、从因子分数到组合权重：一个可复算示例"
        },
        {
            "type": "paragraph",
            "text": "假设策略选出A、B、C三只股票，综合分数分别为0.9、0.7、0.4。若采用等权，初始目标权重分别为33.33%；若采用分数归一化，权重为0.9/2.0=45%、35%和20%。分数加权会进一步集中于高分股票，但因子分数不是预期收益率，不能未经风险约束就直接当作最优权重。"
        },
        {
            "type": "paragraph",
            "text": "若设定单股上限40%，分数归一化后的A权重45%超过上限，需要将5个百分点重新分配给B和C；若按剩余权重比例分配，B增加约3.18个百分点，C增加约1.82个百分点，最终权重约为40%、38.18%和21.82%。还应加入行业偏离、流动性、成交额参与率、单日涨跌停和组合换手约束。"
        },
        {
            "type": "heading",
            "text": "六、调仓缓冲区与换手控制"
        },
        {
            "type": "paragraph",
            "text": "若每期机械地买入排名前N名、卖出跌出前N名的股票，排名在边界附近轻微波动就可能导致频繁交易。可以设置买入排名阈值和更宽松的持有阈值，例如新股票需进入前20名才买入，已有持仓跌出前30名才卖出。缓冲区降低换手，但可能延迟卖出基本面恶化的股票；阈值应在训练期确定，并在样本外保持固定。"
        },
        {
            "type": "callout",
            "title": "选股策略的边界",
            "content": "选股分数只负责表达信号排序；组合权重还要处理风险、行业集中、流动性和交易约束。不能把回测中理想化的目标权重当成实际能够成交的持仓。"
        },

        {
            "type": "practice",
            "title": "本节实践",
            "content": "为一个A股月度选股策略写出策略定义卡，区分硬过滤和排序条件，说明信号生成时点、股票池、基准、选股数量、调仓规则和成交限制。"
        }
    ]
};
export default sq_28_01;
