/* STOCK QUANT · CHAPTER 27 · SECTION 02 */
export const sq_27_02 = {
    "id": "planned-27-2",
    "title": "价值与质量因子",
    "status": "published",
    "topics": [
        {
            "number": "27.2.1",
            "title": "PE、PB、PS 与估值因子"
        },
        {
            "number": "27.2.2",
            "title": "ROE、ROIC 与盈利质量因子"
        },
        {
            "number": "27.2.3",
            "title": "现金流、负债与财务稳健因子"
        },
        {
            "number": "27.2.4",
            "title": "复合价值与质量因子"
        }
    ],
    "outcomes": [
        "能够按统一财务口径计算常见估值和质量因子。",
        "能够识别负利润、负净资产、周期高点和行业结构导致的估值失真。",
        "能够构造可审计的复合价值/质量因子并进行行业适用性处理。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、估值因子：价格必须与同口径基本面匹配"
        },
        {
            "type": "formula",
            "latex": "PE_{TTM}=MarketCap_t/NetProfit_{TTM}^{PIT}",
            "explanation": "分子为决策时点市值，分母为当时可得的TTM归母净利润。利润小于或等于0时PE不应计算为正常正数；应标记为NA/非正利润，不可简单取绝对值或强制填零。"
        },
        {
            "type": "formula",
            "latex": "PB_t=MarketCap_t/Equity_t^{PIT}",
            "explanation": "净资产应明确归母权益或总权益口径，并与市值口径一致。归母净资产小于或等于0时PB无经济解释，应标记为无效。"
        },
        {
            "type": "formula",
            "latex": "PS_{TTM}=MarketCap_t/Revenue_{TTM}^{PIT}",
            "explanation": "收入必须采用一致合并口径；若收入为0或负值（异常或特殊行业数据），需标记并排查。PS不反映利润率，不能替代盈利能力分析。"
        },
        {
            "type": "table",
            "headers": [
                "指标",
                "正向/反向处理",
                "主要失效场景"
            ],
            "rows": [
                [
                    "E/P（盈利收益率）",
                    "高值通常为价值高分",
                    "负利润、周期利润峰值、一次性收益"
                ],
                [
                    "B/P（账面市值比）",
                    "高值通常为价值高分",
                    "负净资产、轻资产商业模式、资产减值"
                ],
                [
                    "S/P（收入市值比）",
                    "高值可能为便宜",
                    "低毛利、收入质量差、应收激增"
                ],
                [
                    "EV/EBITDA",
                    "低值通常为价值高分",
                    "金融企业、资本开支差异大、租赁口径不一致"
                ]
            ]
        },
        {
            "type": "heading",
            "text": "二、质量因子：盈利能力、资本效率和持续性"
        },
        {
            "type": "formula",
            "latex": "ROE_{avg}=NetProfit_{parent}/Avg(Equity_{parent})",
            "explanation": "建议采用期初期末平均归母权益；若发生增发、回购、并购或权益剧烈变化，简单平均可能失真，应考虑月均/季度均值或标记异常。"
        },
        {
            "type": "formula",
            "latex": "ROIC=NOPAT/Avg(InvestedCapital)",
            "explanation": "NOPAT通常由经营利润按适用税率调整；投入资本定义应明确是否包括有息负债、租赁负债、少数股东权益及非经营资产。不同实现必须固定同一口径。"
        },
        {
            "type": "paragraph",
            "text": "盈利质量不能只看净利润增长。应结合经营现金流/净利润、应计项目、应收和存货周转、资本开支、债务负担及非经常性损益。单一年度异常高ROE可能来自高杠杆、低权益基数或一次性收益，不能直接视为持续竞争优势。"
        },
        {
            "type": "heading",
            "text": "三、现金流和财务稳健因子"
        },
        {
            "type": "formula",
            "latex": "CashConversion=CFO/NetProfit_{parent}",
            "explanation": "仅在归母净利润为正且口径可比时计算；净利润为负或接近零时，比例不稳定，应另设现金流覆盖状态字段，而非输出误导性极端值。"
        },
        {
            "type": "formula",
            "latex": "NetDebt=InterestBearingDebt-CashAndCashEquivalents_{unrestricted}",
            "explanation": "现金应扣除受限资金及无法自由支配部分。净债务为负代表净现金，不应截断为零。"
        },
        {
            "type": "formula",
            "latex": "Accruals=(NetIncome-CFO)/Avg(TotalAssets)",
            "explanation": "这是常见简化应计指标；需要固定净利润口径和资产平均口径。高应计可能意味着利润现金含量偏低，但需结合行业和营运资本变化解释。"
        },
        {
            "type": "table",
            "headers": [
                "因子字段",
                "建议输入",
                "边界处理"
            ],
            "rows": [
                [
                    "roe_ttm",
                    "TTM归母净利润、平均归母权益",
                    "权益≤0标记invalid"
                ],
                [
                    "roic_ttm",
                    "NOPAT、平均投入资本",
                    "投入资本≤0标记invalid"
                ],
                [
                    "cfo_to_profit",
                    "经营现金流、归母净利润",
                    "分母≤0不计算比率"
                ],
                [
                    "net_debt_to_ebitda",
                    "净债务、EBITDA",
                    "EBITDA≤0不计算杠杆倍数"
                ],
                [
                    "accruals",
                    "净利润、CFO、平均总资产",
                    "总资产≤0视为数据错误"
                ]
            ]
        },
        {
            "type": "heading",
            "text": "四、复合价值与质量因子"
        },
        {
            "type": "paragraph",
            "text": "知识边界：第13章定义财务指标及报表口径，第27.2节把这些指标转换为PIT价值与质量因子；本节负责因子方向、截面标准化、组合分数和有效覆盖率，不重新推导财务报表指标。"
        },
        {
            "type": "paragraph",
            "text": "复合因子应先统一方向，再对各子因子做截面处理，最后按事先确定的权重合成。若采用等权平均，必须明确缺失值策略：可要求达到最低有效子因子数量，或对可用因子权重重新归一化；不可让缺失越多的公司因剩余单项高分而意外占优。行业中性化和全市场标准化的结果含义不同，应分别保存。"
        },
        {
            "type": "formula",
            "latex": "Composite_i=\\frac{\\sum_k w_k I_{ik} z_{ik}}{\\sum_k w_k I_{ik}}",
            "explanation": "I_ik表示股票i的第k项因子是否有效。需设置最低有效因子数/权重覆盖率，且权重w在研究前固定或通过训练样本确定，不能用测试期收益调权。"
        },
        {
            "type": "heading",
            "text": "五、Python参考实现：安全计算比率与复合分数"
        },
        {
            "type": "code",
            "language": "python",
            "title": "财务因子边界处理",
            "content": "import math\n\n\ndef safe_ratio(numerator, denominator):\n    if numerator is None or denominator is None:\n        return None\n    if not math.isfinite(numerator) or not math.isfinite(denominator):\n        return None\n    if denominator <= 0:\n        return None\n    return numerator / denominator\n\n\ndef composite_score(values, weights, min_coverage=0.75):\n    if set(values) != set(weights):\n        raise ValueError(\"values and weights must have identical factor keys\")\n    total_weight = sum(weights.values())\n    if total_weight <= 0 or any(w < 0 for w in weights.values()):\n        raise ValueError(\"weights must be non-negative with positive sum\")\n    available = [(values[k], weights[k]) for k in values if values[k] is not None]\n    coverage = sum(w for _, w in available) / total_weight\n    if coverage < min_coverage:\n        return None\n    return sum(v * w for v, w in available) / sum(w for _, w in available)\n\nassert safe_ratio(120.0, 600.0) == 0.2\nassert safe_ratio(120.0, -20.0) is None\nassert composite_score({\"value\": 1.0, \"quality\": 0.5}, {\"value\": 1.0, \"quality\": 1.0}) == 0.75"
        },
        {
            "type": "heading",
            "text": "六、完整计算：从原始财务数据到标准化因子"
        },
        {
            "type": "paragraph",
            "text": "假设同一行业三家公司当期数据如下：A公司归母净利润10亿元、总市值100亿元、归母净资产50亿元；B公司净利润8亿元、市值80亿元、净资产40亿元；C公司净利润为负2亿元、市值30亿元、净资产20亿元。A、B的E/P分别为10%和10%，B/P分别为50%和50%；C公司E/P为负值，不应把负盈利收益率误判成“更便宜”。"
        },
        {
            "type": "paragraph",
            "text": "再假设质量因子采用ROE：A公司ROE=10÷50=20%，B公司ROE=8÷40=20%，C公司ROE为负10%。若先按行业截面做方向统一和标准化，A、B在价值和质量维度相近，C在盈利质量维度较弱。只有三家公司时标准分数不稳定，真实研究必须使用足够大的同一时点股票截面，并明确异常值处理、行业中性化和缺失值规则。"
        },
        {
            "type": "heading",
            "text": "七、IC与Rank IC的计算含义"
        },
        {
            "type": "paragraph",
            "text": "假设某期五只股票因子排名从高到低为A、B、C、D、E，下一期收益排名也完全相同，则Rank IC为+1；若收益排名完全相反，则为−1。若排序关系弱，Rank IC接近0。实际IC通常计算因子值与未来收益的截面相关系数，Rank IC计算两者秩相关；应逐期计算并观察均值、标准差、正IC占比和不同市场状态下的稳定性，不能只展示累计收益曲线。"
        },
        {
            "type": "callout",
            "title": "因子检验失败的常见原因",
            "content": "因子可能只是行业或市值暴露；财务字段可能混入未来公告；极端值可能支配相关系数；样本过小导致结果偶然；因子有效但换手和冲击成本过高。统计相关性不是可交易超额收益的充分条件。"
        },
        {
            "type": "heading",
            "text": "跨章案例第一步：四只样本股的价值与质量因子"
        },
        {
            "type": "paragraph",
            "text": "沿用第23章的虚构样本，A、B、C、D在统一决策时点可用的E/P分别为9%、12%、6%、−4%，ROE分别为20%、14%、18%、−8%。这里E/P为盈利收益率，越高通常代表价格相对当期盈利越低；ROE越高通常代表账面权益盈利能力越强，但仍需检查杠杆、利润质量和行业差异。"
        },
        {
            "type": "table",
            "headers": [
                "证券",
                "E/P",
                "价值排名/得分",
                "ROE",
                "质量排名/得分"
            ],
            "rows": [
                [
                    "A",
                    "9%",
                    "第2名 / 0.667",
                    "20%",
                    "第1名 / 1.000"
                ],
                [
                    "B",
                    "12%",
                    "第1名 / 1.000",
                    "14%",
                    "第3名 / 0.333"
                ],
                [
                    "C",
                    "6%",
                    "第3名 / 0.333",
                    "18%",
                    "第2名 / 0.667"
                ],
                [
                    "D",
                    "−4%",
                    "第4名 / 0.000",
                    "−8%",
                    "第4名 / 0.000"
                ]
            ]
        },
        {
            "type": "paragraph",
            "text": "为便于手算，采用秩得分=(样本数−排名)÷(样本数−1)，共4只股票，第一名得1分、第四名得0分。价值与质量因子等权合成：A=(0.667+1.000)÷2≈0.833；B=(1.000+0.333)÷2≈0.667；C=(0.333+0.667)÷2=0.500；D=0。排序为A、B、C、D。"
        },
        {
            "type": "callout",
            "title": "样本教学与真实研究的差异",
            "content": "四只股票只能展示计算逻辑，不能用于推断因子有效性。真实研究要有足够大的截面，进行行业和规模暴露检查，处理负利润、负净资产、异常值、缺失字段及财报披露时点，并在不同市场阶段重复检验。"
        },
        {
            "type": "paragraph",
            "text": "时间口径补充：D公司的E/P和ROE使用4月30日15:00之前已公开数据构造的TTM/滚动口径，不使用当日18:00才披露的年报新值。真实研究应将报告期、公告时间和数据版本随因子值一并保存；若无法用同一规则重建可比的TTM口径，应将该证券标记为不可比或暂时剔除，而不是为了凑齐截面而混用不同期间。"
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "对一组假设上市公司财务数据计算E/P、B/P、ROE、现金转化率和净债务/EBITDA。至少包含负利润、负净资产、零分母和净现金公司，确认无效指标不会被误判为极端便宜或极端高质量。"
        }
    ]
};
export default sq_27_02;
