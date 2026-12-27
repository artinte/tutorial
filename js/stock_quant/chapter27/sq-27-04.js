/* STOCK QUANT · CHAPTER 27 · SECTION 04 */
export const sq_27_04 = {
    "id": "planned-27-4",
    "title": "因子数据处理",
    "status": "published",
    "topics": [
        {
            "number": "27.4.1",
            "title": "因子截面缺失值与异常值处理"
        },
        {
            "number": "27.4.2",
            "title": "因子缩尾、标准化与行业市值中性化"
        },
        {
            "number": "27.4.3",
            "title": "财务因子的披露时点与可得性对齐"
        },
        {
            "number": "27.4.4",
            "title": "因子相关性、冗余与稳定性诊断"
        }
    ],
    "outcomes": [
        "能够在每个决策日独立完成截面缺失处理、缩尾和标准化。",
        "能够通过回归残差实现行业和规模中性化，并解释其信息损失。",
        "能够使用PIT可得性过滤并监控因子相关性和分布漂移。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、截面处理必须按决策日分组"
        },
        {
            "type": "paragraph",
            "text": "去极值、标准化和中性化应在每个决策日的股票横截面上独立执行。不能把未来日期的均值、标准差或分位数用于历史日期；也不能先对全历史样本统一缩尾后再回测。股票池应按当时可交易证券构建，停牌、退市和风险警示规则必须版本化。"
        },
        {
            "type": "heading",
            "text": "二、缺失值：先识别原因，再决定是否填补"
        },
        {
            "type": "table",
            "headers": [
                "缺失原因",
                "处理建议",
                "禁止做法"
            ],
            "rows": [
                [
                    "未披露/未到公告期",
                    "保持NA并记录可得状态",
                    "用未来报告值回填"
                ],
                [
                    "行业不适用",
                    "标记not_applicable，可在模型中单独处理",
                    "强制填全市场均值"
                ],
                [
                    "停牌/无成交",
                    "按因子定义保留缺失或沿用明确的可用价格规则",
                    "把停牌收益填0后当正常交易"
                ],
                [
                    "数据采集失败",
                    "隔离批次并修复数据",
                    "静默填0"
                ],
                [
                    "极端值/解析错误",
                    "核对原始来源，修复或标记异常",
                    "直接缩尾掩盖数据错误"
                ]
            ]
        },
        {
            "type": "heading",
            "text": "三、缩尾与稳健标准化"
        },
        {
            "type": "formula",
            "latex": "x_i^{clip}=min(max(x_i,Q_{\\\\alpha}),Q_{1-\\\\alpha})",
            "explanation": "分位数缩尾示例，例如alpha=1%。分位点只能由当日截面有效样本计算，并记录样本数、阈值和版本。对厚尾分布也可使用MAD规则；缩尾不能代替原始数据质量检查。"
        },
        {
            "type": "formula",
            "latex": "z_i=(x_i^{clip}-Median(x))/(1.4826\\\\times MAD(x))",
            "explanation": "MAD稳健标准化示例。若MAD为0或样本过少，应返回不可计算状态，不能除以零。标准化后可按研究需要再次限制极端z值。"
        },
        {
            "type": "heading",
            "text": "四、行业与规模中性化"
        },
        {
            "type": "paragraph",
            "text": "中性化常通过横截面回归剔除行业哑变量和对数市值等控制变量。回归残差代表在给定控制变量条件下的相对暴露。中性化不是无条件更好：若行业趋势本身是有效风险溢价，行业中性化会移除它；若规模因子是研究对象，就不能把规模暴露同时回归剔除。"
        },
        {
            "type": "formula",
            "latex": "x_i=\\\\alpha+\\\\sum_j\\\\beta_j Industry_{ij}+\\\\gamma\\\\ln(MCap_i)+\\\\epsilon_i",
            "explanation": "每个交易日单独估计，输出残差epsilon作为中性化因子。需说明行业分类版本、缺失行业处理、回归权重、截距和样本要求。"
        },
        {
            "type": "heading",
            "text": "五、PIT对齐和数据泄漏防护"
        },
        {
            "type": "paragraph",
            "text": "财务因子至少按(security_id, report_period, revision_id, available_at)管理。对决策时点t，只能选择available_at不晚于t的最新有效版本。若策略收盘后生成信号，盘后公告是否能用于下一交易日取决于订单生成规则；不可简单按报告期末日期向行情表前向填充。"
        },
        {
            "type": "heading",
            "text": "六、Python参考实现：MAD缩尾、z分数与中性化"
        },
        {
            "type": "code",
            "language": "python",
            "title": "单日截面处理",
            "content": "import numpy as np\nimport pandas as pd\n\n\ndef robust_winsor_zscore(x: pd.Series, min_count=10):\n    x = pd.to_numeric(x, errors=\"coerce\").replace([np.inf, -np.inf], np.nan)\n    valid = x.dropna()\n    if len(valid) < min_count:\n        return pd.Series(np.nan, index=x.index)\n    median = valid.median()\n    mad = (valid - median).abs().median()\n    if mad == 0 or not np.isfinite(mad):\n        return pd.Series(np.nan, index=x.index)\n    scale = 1.4826 * mad\n    lower, upper = median - 5 * scale, median + 5 * scale\n    clipped = x.clip(lower=lower, upper=upper)\n    return (clipped - median) / scale\n\n\ndef neutralize_ols(y: pd.Series, controls: pd.DataFrame, min_count=20):\n    data = pd.concat([y.rename(\"y\"), controls], axis=1).replace([np.inf, -np.inf], np.nan).dropna()\n    if len(data) < max(min_count, controls.shape[1] + 3):\n        return pd.Series(np.nan, index=y.index)\n    X = np.column_stack([np.ones(len(data)), data[controls.columns].to_numpy(dtype=float)])\n    beta, *_ = np.linalg.lstsq(X, data[\"y\"].to_numpy(dtype=float), rcond=None)\n    residual = data[\"y\"].to_numpy(dtype=float) - X @ beta\n    result = pd.Series(np.nan, index=y.index)\n    result.loc[data.index] = residual\n    return result\n\nsample = pd.Series([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 100], dtype=float)\nassert robust_winsor_zscore(sample, min_count=10).notna().sum() == 11\nassert robust_winsor_zscore(pd.Series([1.0] * 12)).isna().all()"
        },
        {
            "type": "heading",
            "text": "七、因子相关性与分布漂移"
        },
        {
            "type": "paragraph",
            "text": "知识边界：本节做因子数据的截面清洗、标准化、中性化和漂移监测；第28.2节负责因子合成与权重估计，第25.3节负责统计推断。这里的中性化和相关性诊断是数据处理，不等于因果识别或策略优化。"
        },
        {
            "type": "paragraph",
            "text": "相关性应按日计算截面相关，再观察时间序列均值、分位数和稳定性；单次全样本相关容易掩盖市场状态变化。还应监控因子覆盖率、均值、标准差、分位点、行业暴露、规模暴露和换手率。因子定义、行业分类或财务映射发生变化时，必须提升transform_version并重算受影响区间。"
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "选取一个财务因子，按日完成PIT过滤、缺失分类、MAD缩尾、稳健标准化和行业/规模中性化。比较处理前后分布、行业暴露、规模相关性和因子覆盖率，并解释被移除的信息。"
        }
    ]
};
export default sq_27_04;
