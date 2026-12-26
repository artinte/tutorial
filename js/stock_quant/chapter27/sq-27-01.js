/* STOCK QUANT · sq.27.01 */
export const sq_27_01 = {
    "id": "planned-27-1",
    "title": "因子基础",
    "status": "published",
    "topics": [
        {
            "number": "27.1.1",
            "title": "因子、特征、信号与标签"
        },
        {
            "number": "27.1.2",
            "title": "因子暴露与因子收益"
        },
        {
            "number": "27.1.3",
            "title": "因子方向、标准化与中性化"
        },
        {
            "number": "27.1.4",
            "title": "因子有效性与经济解释"
        },
        {
            "number": "27.1.5",
            "title": "因子接口、元数据与版本管理"
        }
    ],
    "outcomes": [
        "区分原始特征、因子暴露、预测信号和未来收益标签。",
        "建立截面因子矩阵和未来收益标签的数据结构，确保时间对齐无未来函数。",
        "理解因子收益、因子暴露和因子有效性之间的关系。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、从原始数据到可检验因子"
        },
        {
            "type": "paragraph",
            "text": "原始数据是采集到的事实，例如收盘价、成交额、营业收入和净利润；特征是由原始数据按规则计算的变量，例如过去12个月收益率或ROE；因子通常指具有明确经济含义、可在股票横截面比较的特征暴露；信号是研究规则对因子进行方向处理、标准化或合成后形成的决策输入；标签则是未来某个持有期的收益或风险结果，用于评价预测能力。不能把未来收益标签混进特征计算。"
        },
        {
            "type": "table",
            "headers": [
                "对象",
                "典型字段",
                "时间属性",
                "用途"
            ],
            "rows": [
                [
                    "原始数据",
                    "close、revenue、net_profit",
                    "观察/报告/公告时间",
                    "事实输入"
                ],
                [
                    "特征",
                    "return_12m、roe_ttm",
                    "按历史可得数据计算",
                    "描述证券状态"
                ],
                [
                    "因子暴露",
                    "value_z、quality_z",
                    "决策时点t可得",
                    "横截面排序或回归"
                ],
                [
                    "信号",
                    "composite_score、buy_flag",
                    "决策时点t生成",
                    "选股与组合输入"
                ],
                [
                    "标签",
                    "forward_return_20d",
                    "从t之后区间计算",
                    "训练或评价目标"
                ]
            ]
        },
        {
            "type": "heading",
            "text": "二、因子矩阵的观察单位"
        },
        {
            "type": "paragraph",
            "text": "标准截面因子表通常以(decision_date, security_id)为一行，每列是因子暴露、可交易状态和必要的分组变量。未来收益标签单独存放或在研究样本层关联，避免被误用为模型输入。security_id必须稳定，不能只依赖可能变更的股票代码。"
        },
        {
            "type": "formula",
            "latex": "X_{i,t}^{(k)}=f_k(Data_{i,\\\\le t}^{PIT})",
            "explanation": "证券i在决策时点t的第k个因子，只能由t时点已可得的数据计算。对于财务字段，使用公告可得时间和版本过滤；对于收盘价信号，若收盘后计算，则最早只能用于下一可交易时点。"
        },
        {
            "type": "formula",
            "latex": "Y_{i,t,h}=\\\\frac{TRI_{i,t+h}}{TRI_{i,t}}-1",
            "explanation": "未来h期总回报标签。TRI应考虑分红等公司行为，且标签区间必须严格位于决策时点之后。若使用开盘成交策略，标签起点应与真实可成交价格定义一致。"
        },
        {
            "type": "heading",
            "text": "三、因子暴露与因子收益"
        },
        {
            "type": "paragraph",
            "text": "因子暴露描述每只股票在某种特征上的相对位置；因子收益描述在某一期间，持有高暴露相对低暴露组合所获得的收益。因子暴露本身不是收益保证。一个高ROE股票不意味着下一期一定上涨；只有在足够长、跨市场状态的样本中检验其风险调整后收益、稳定性和交易可实现性，才有证据评价因子。"
        },
        {
            "type": "formula",
            "latex": "R_{factor,t+1}=R_{High,t+1}-R_{Low,t+1}",
            "explanation": "多空因子收益的简化定义。实际A股策略可能受融券可得性限制，不能假定低分组可以无成本做空；也可采用高分组相对基准的多头收益。"
        },
        {
            "type": "heading",
            "text": "四、方向、量纲和经济解释"
        },
        {
            "type": "paragraph",
            "text": "因子方向必须统一为“数值越大，预期表现越好”或在元数据中明确direction。价值因子常将低估值映射为高分，质量因子通常高ROE/高现金转化率映射为高分；波动率因子若研究低波策略，需反向。不同单位的因子不能直接相加，应先进行稳健标准化。中性化用于剔除行业或规模等已知暴露，但可能同时移除真实经济信号，必须记录中性化模型。"
        },
        {
            "type": "table",
            "headers": [
                "字段",
                "示例",
                "约束"
            ],
            "rows": [
                [
                    "factor_id",
                    "quality_roe_ttm",
                    "稳定且版本化"
                ],
                [
                    "direction",
                    "+1 / -1",
                    "明确高分含义"
                ],
                [
                    "lookback",
                    "252 trading days",
                    "交易日/自然日口径"
                ],
                [
                    "available_at",
                    "公告/行情可得时间",
                    "不得晚于decision_time"
                ],
                [
                    "universe_id",
                    "全A非ST可交易股票",
                    "股票池规则版本化"
                ],
                [
                    "transform_version",
                    "winsor_zscore_v2",
                    "可复现计算链"
                ]
            ]
        },
        {
            "type": "heading",
            "text": "五、Python参考实现：构造时间安全的收益标签"
        },
        {
            "type": "code",
            "language": "python",
            "title": "因子输入与未来收益标签严格分离",
            "content": "import pandas as pd\n\n\ndef make_forward_return(prices: pd.DataFrame, horizon: int) -> pd.Series:\n    \"\"\"prices: rows sorted by date, columns are security_id; close/total-return index.\"\"\"\n    if horizon <= 0:\n        raise ValueError(\"horizon must be positive\")\n    return prices.shift(-horizon).div(prices).sub(1.0)\n\n\ndef validate_factor_frame(factors: pd.DataFrame, decision_time: str) -> None:\n    required = {\"decision_time\", \"security_id\", \"factor_value\", \"available_at\"}\n    missing = required - set(factors.columns)\n    if missing:\n        raise ValueError(f\"missing columns: {sorted(missing)}\")\n    if (factors[\"available_at\"] > decision_time).any():\n        raise ValueError(\"factor contains information unavailable at decision time\")\n    if factors.duplicated([\"decision_time\", \"security_id\"]).any():\n        raise ValueError(\"duplicate security cross-section rows\")\n\nprices = pd.DataFrame({\"S1\": [10.0, 11.0, 12.0, 13.0], \"S2\": [20.0, 19.0, 21.0, 22.0]})\nlabels = make_forward_return(prices, 2)\nassert round(labels.loc[0, \"S1\"], 6) == 0.2\nassert pd.isna(labels.loc[2, \"S1\"])"
        },
        {
            "type": "heading",
            "text": "六、有效因子必须同时通过统计和经济检验"
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "统计关系：IC、Rank IC、分层收益和稳定性是否持续存在。",
                "经济解释：风险溢价、行为偏差、制度约束或基本面机制是否合理。",
                "可交易性：换手、流动性、冲击成本、停牌和涨跌停是否允许实现。",
                "数据可信度：是否使用PIT数据，是否有幸存者偏差、行业分类回填或未来函数。",
                "稳健性：是否在不同时段、行业、市值和市场状态下保持合理表现。"
            ]
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "为一个价值因子和一个质量因子建立元数据定义，写明原始字段、计算窗口、方向、决策时间、可得时间、股票池和未来收益标签。画出从原始数据到因子暴露再到未来标签的时间线。"
        },
        {
            "type": "heading",
            "text": "七、因子接口、元数据与版本管理"
        },
        {
            "type": "paragraph",
            "text": "量化研究平台需要统一因子的输入和输出契约。因子实现应声明名称、版本、方向、回看窗口和依赖字段；计算结果应明确决策时点、证券标识和因子值。这样策略可以使用不同因子，而不需要知道每个因子的内部实现。接口统一不代表所有因子使用相同的数据口径，具体字段和可得时间仍必须在因子元数据中声明。"
        },
        {
            "type": "code",
            "language": "python",
            "title": "一个最小的因子接口契约",
            "content": "from dataclasses import dataclass\nfrom typing import Protocol\n\nimport pandas as pd\n\n\n@dataclass(frozen=True)\nclass FactorSpec:\n    name: str\n    version: str\n    direction: int\n    lookback: int\n    input_fields: tuple[str, ...]\n\n\nclass Factor(Protocol):\n    spec: FactorSpec\n\n    def calculate(self, panel: pd.DataFrame) -> pd.Series:\n        \"\"\"Return one factor value per security and decision date.\"\"\"\n        ...\n\n\nclass Momentum20:\n    spec = FactorSpec(\n        name=\"momentum_20\",\n        version=\"1.0.0\",\n        direction=1,\n        lookback=20,\n        input_fields=(\"security_id\", \"trade_date\", \"close\"),\n    )\n\n    def calculate(self, panel: pd.DataFrame) -> pd.Series:\n        data = panel.sort_values([\"security_id\", \"trade_date\"])\n        return data.groupby(\"security_id\")[\"close\"].pct_change(20)\n"
        },
        {
            "type": "practice",
            "title": "本节实践：为一个因子编写元数据",
            "content": "为ROE、PE或20日动量因子定义名称、版本、方向、回看窗口、输入字段、决策时点、可得时间和缺失值规则。实现统一calculate接口，并验证每个证券在每个决策日最多只有一条因子记录。"
        }
    ]
};
export default sq_27_01;
