/* STOCK QUANT · CHAPTER 28 · SECTION 5 */
export const sq_28_05 = {
    "id": "planned-28-5",
    "title": "常见策略专题",
    "status": "published",
    "topics": [
        {
            "number": "28.5.1",
            "title": "低估值与高质量策略"
        },
        {
            "number": "28.5.2",
            "title": "成长与盈利加速度策略"
        },
        {
            "number": "28.5.3",
            "title": "动量、反转与趋势策略"
        },
        {
            "number": "28.5.4",
            "title": "红利、低波与多资产策略"
        }
    ],
    "outcomes": [
        "能够将常见因子组合转化为完整策略规则。",
        "能够识别不同策略的行业偏差、周期风险和市场环境依赖。",
        "能够在同一回测框架下比较毛收益、成本后收益和风险。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、低估值与高质量组合"
        },
        {
            "type": "paragraph",
            "text": "知识边界：本节比较常见策略专题的经济逻辑、失效条件和组合适配；第27章负责因子定义与有效性检验，第28.1—28.4节负责选股、合成、信号和组合构建，第29—30章负责交易成本与样本外验证。策略标签不能代替完整规则。"
        },
        {
            "type": "paragraph",
            "text": "低估值策略可使用E/P、B/P或EV/EBITDA等指标筛选相对便宜的公司，再用ROE、现金流、负债和盈利稳定性排除低质量价值陷阱。必须处理负利润、负净资产和周期高点利润；金融、地产、资源和轻资产行业的估值口径也不能机械统一。"
        },
        {
            "type": "heading",
            "text": "二、成长与盈利加速度"
        },
        {
            "type": "paragraph",
            "text": "成长策略可组合收入TTM同比、扣非利润TTM同比、利润率变化和经营现金流变化。加速度关注增长率本身是否改善，例如本期增长率减去上期增长率。对低基数、基期负值、并购并表、会计政策变更和一次性收益应设置异常标签；分析师预期数据必须按预测发布日期做PIT。"
        },
        {
            "type": "formula",
            "latex": "GrowthAcceleration_t=Growth_t-Growth_{t-4Q}",
            "explanation": "示意同比增长率的变化。两期增长率必须使用同口径TTM和可得版本；基期非正或接近零时不宜直接计算。"
        },
        {
            "type": "heading",
            "text": "三、动量、反转与趋势策略"
        },
        {
            "type": "paragraph",
            "text": "动量策略通常偏好过去一段时间表现较强的股票；反转策略寻找近期过度下跌后可能修复的股票；趋势策略可用价格相对均线、突破或多周期趋势判断。它们对持有期、交易成本和市场状态的敏感度不同。动量可能在快速风格反转时遭遇回撤，短期反转则可能被价差、涨跌停和流动性成本吞噬。"
        },
        {
            "type": "heading",
            "text": "四、红利、低波和多资产"
        },
        {
            "type": "paragraph",
            "text": "红利策略不能只按静态股息率排序，还要检查分红可持续性、自由现金流、派息率、负债和未来盈利能力；低波策略应检查行业和规模集中度；多资产策略需要统一收益频率、交易日历、币种、风险预算和再平衡规则。A股股票策略与跨资产配置的交易制度不同，需在组合层显式建模。"
        },
        {
            "type": "table",
            "headers": [
                "策略",
                "核心驱动",
                "常见失效条件"
            ],
            "rows": [
                [
                    "价值+质量",
                    "估值修复与盈利质量",
                    "价值陷阱、周期高点、行业结构变化"
                ],
                [
                    "成长加速度",
                    "盈利预期上修和经营改善",
                    "低基数、预测下修、估值过高"
                ],
                [
                    "动量/趋势",
                    "趋势延续和行为惯性",
                    "急剧风格反转、拥挤交易"
                ],
                [
                    "短期反转",
                    "流动性供给和过度反应",
                    "高成本、跌停无法成交"
                ],
                [
                    "红利",
                    "现金分配和防御属性",
                    "分红不可持续、利率环境变化"
                ],
                [
                    "低波",
                    "低风险偏好和稳定现金流",
                    "行业集中、低波估计失真"
                ]
            ]
        },
        {
            "type": "heading",
            "text": "五、策略比较的统一口径"
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "使用相同历史股票池和PIT数据，避免样本范围不同。",
                "统一决策时点、成交假设、持有期和再平衡日。",
                "同时报告毛收益、成本后收益、波动、最大回撤、换手和容量。",
                "比较基准和行业/风格暴露，判断收益是否只是隐含押注。",
                "保留所有策略版本和试验结果，不只保留表现最佳版本。"
            ]
        },
        {
            "type": "heading",
            "text": "六、Python参考实现：统一策略评分与风险过滤"
        },
        {
            "type": "code",
            "language": "python",
            "title": "策略专题的可配置评分模板",
            "content": "import pandas as pd\n\n\ndef build_strategy_score(frame, factor_weights, min_coverage=0.75):\n    cols = list(factor_weights)\n    if not cols or any(w < 0 for w in factor_weights.values()) or sum(factor_weights.values()) <= 0:\n        raise ValueError(\"invalid factor weights\")\n    data = frame[cols].apply(pd.to_numeric, errors=\"coerce\")\n    weights = pd.Series(factor_weights, dtype=float)\n    valid = data.notna()\n    coverage = valid.mul(weights, axis=1).sum(axis=1) / weights.sum()\n    score = data.fillna(0).mul(weights, axis=1).sum(axis=1) / valid.mul(weights, axis=1).sum(axis=1).replace(0, float(\"nan\"))\n    return score.where(coverage >= min_coverage)\n\n\ndef apply_risk_filters(score, eligible, min_score=None):\n    result = score.where(eligible.reindex(score.index).fillna(False))\n    if min_score is not None:\n        result = result.where(result >= min_score)\n    return result\n\n\nsample = pd.DataFrame({\"value\": [1.0, 0.2], \"quality\": [0.8, 0.9]})\nscore = build_strategy_score(sample, {\"value\": 0.5, \"quality\": 0.5})\nselected = apply_risk_filters(score, pd.Series([True, False]))\nassert round(score.iloc[0], 6) == 0.9\nassert pd.isna(selected.iloc[1])"
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "从价值质量、成长加速度、动量、红利和低波中选两类策略，制定完整策略卡并在相同股票池、调仓频率和交易成本下比较。解释它们在不同市场环境下可能失效的原因。"
        }
    ]
};
export default sq_28_05;
