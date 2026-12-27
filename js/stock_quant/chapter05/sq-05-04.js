/* STOCK QUANT · CHAPTER 05 · SECTION 5.4
 * 指数编制、分级自由流通市值权重与样本维护的计算规范。
 */
export const sq_05_04 = {
    "id": "planned-5-4",
    "title": "指数编制与样本调整——规则如何影响权重",
    "description": "从样本筛选、自由流通股本、分级调整因子和权重上限出发，建立可复算的指数权重计算流程，并理解定期调整、临时调整和指数连续性维护。",
    "status": "published",
    "topics": [
        {
            "number": "5.4.1",
            "title": "样本筛选、缓冲区与指数维护规则"
        },
        {
            "number": "5.4.2",
            "title": "自由流通股本、权重计算与权重上限"
        },
        {
            "number": "5.4.3",
            "title": "定期审核、定期调整与临时调整"
        },
        {
            "number": "5.4.4",
            "title": "样本调整对指数权重、行业结构与表现的影响"
        }
    ],
    "outcomes": [
        "能够从指数编制方案中提取样本空间、选样条件、缓冲区、自由流通股本和权重约束，并记录规则版本及生效日期。",
        "能够手工计算总市值、精确自由流通市值和分级自由流通市值权重，解释分级靠档的稳定性收益与近似误差。",
        "能够实现带权重上限的迭代再分配算法，并用单元测试验证权重合计、边界条件和异常输入。",
        "能够区分定期审核、定期调整、临时调整与除数修正，分析样本变动对权重、行业暴露和指数表现的影响。",
        "能够为历史指数复算保存成份、股本、调整因子、规则版本和数据可得时点，避免使用未来信息。"
    ],
    "objectives": [
        "把指数编制拆分为样本选择、股本口径、权重分配和指数点位计算四个独立步骤。",
        "理解分级自由流通市值加权为什么兼顾可投资性与权重稳定性，以及靠档误差从何而来。",
        "掌握权重上限触发后的迭代再分配逻辑，而不是简单截断后让权重和小于 100%。",
        "建立可以迁移到指数研究、ETF分析和量化库的字段、算法和测试契约。"
    ],
    "content": [
        {
            "type": "paragraph",
            "text": "指数不是把一组股票简单放在一起。指数编制机构先定义样本空间和选样规则，再确定每只样本证券使用什么股本口径、如何计算权重、是否设置单只或行业权重上限，最后按照指数计算规则形成点位。只要其中一个环节不同，同一批股票也可能得到不同的指数权重和收益表现。"
        },
        {
            "type": "callout",
            "title": "本节的核心框架",
            "content": "样本选择决定“谁进入指数”；股本口径决定“按多少股份代表公司”；权重算法决定“每家公司占多大比例”；除数和指数计算规则决定“指数点位如何连续计算”。这四个问题必须分开处理。"
        },
        {
            "type": "heading",
            "text": "一、指数编制不是单一的权重公式"
        },
        {
            "type": "paragraph",
            "text": "知识边界：本节研究指数样本筛选、自由流通股本调整、权重上限、除数修正和样本维护的完整规则；第5.1节讲指数概念与计算基础，第5.2节比较主要宽基指数，第5.3节比较行业、风格和主题指数。本节重点是可复算的编制方法，而不是市场广度分析。"
        },
        {
            "type": "paragraph",
            "text": "一套完整的指数编制方案通常至少包含样本空间、样本资格、选样指标、样本数量、缓冲区、加权方式、权重约束、定期审核和临时调整规则。权重计算只是其中一环。研究指数时，应先取得对应指数的正式编制方案和当期调整公告，不能仅凭指数名称或行情软件展示的前十大权重反推全部规则。"
        },
        {
            "type": "table",
            "headers": [
                "编制环节",
                "要回答的问题",
                "需要保留的结果"
            ],
            "rows": [
                [
                    "样本空间",
                    "哪些市场、证券类型和上市板块可参与？",
                    "eligible_universe、证券状态和排除原因"
                ],
                [
                    "样本筛选",
                    "按规模、流动性、行业或其他条件怎样选样？",
                    "候选排名、筛选阈值和最终成份"
                ],
                [
                    "股本口径",
                    "使用总股本、自由流通股本还是调整股本？",
                    "total_shares、free_float_ratio、adjustment_factor"
                ],
                [
                    "权重约束",
                    "是否有单只、行业或其他上限？",
                    "raw_weight、cap_rule、final_weight"
                ],
                [
                    "维护规则",
                    "何时审核、何时生效，临时事件如何处理？",
                    "announcement_date、effective_date、rule_version"
                ],
                [
                    "指数计算",
                    "价格、股本变化和公司行为如何进入点位？",
                    "adjusted_market_cap、divisor、index_level"
                ]
            ]
        },
        {
            "type": "paragraph",
            "text": "样本筛选与权重分配也不能混为一谈。某家公司可能满足入选条件，但由于自由流通比例较低，最终权重并不高；也可能因为单只权重上限而被压低。反过来，权重很高不代表指数编制机构对公司作出了投资价值判断，它首先是规则计算的结果。"
        },
        {
            "type": "heading",
            "text": "二、总市值、自由流通市值与调整市值"
        },
        {
            "type": "paragraph",
            "text": "对第 i 只成份股，设计算时点价格为 Pᵢ，总股本为 Qᵢ，按指数规则识别的自由流通股本为 Qᵢᶠ。总市值反映全部股份对应的市场价值；自由流通市值则试图衡量可供市场投资者交易的股份价值。实际指数方法还可能对自由流通比例进行分级处理，形成调整股本。"
        },
        {
            "type": "formula",
            "latex": "M_i^{total}=P_i Q_i^{total}",
            "explanation": "Pᵢ 为指数计算采用的证券价格，Qᵢᵗᵒᵗᵃˡ 为同一时点、同一股份单位下的总股本。价格和股本必须经过复权、拆并股及单位换算核对。"
        },
        {
            "type": "formula",
            "latex": "f_i=\\frac{Q_i^{float}}{Q_i^{total}},\\qquad M_i^{float}=P_i Q_i^{float}",
            "explanation": "fᵢ 是自由流通比例，Qᵢᶠ 是按指数规则认定的自由流通股本。它不是任意行情终端提供的“流通股本”字段的同义词，必须核对股东分类、限售安排和指数编制机构的剔除规则。"
        },
        {
            "type": "paragraph",
            "text": "自由流通股本的识别需要规则判断。控股股东、实际控制人、战略持股、长期锁定股份以及其他被编制方案排除的股份，可能不计入自由流通股本；但具体排除范围取决于指数机构的定义。不同机构、不同指数系列对股东类别和持股比例的处理未必相同。"
        },
        {
            "type": "heading",
            "text": "三、分级自由流通市值加权：稳定性与可投资性的折中"
        },
        {
            "type": "paragraph",
            "text": "精确自由流通市值法直接使用自由流通比例。它能更细致地反映可投资股份规模，但当股东持股比例、限售状态或数据披露发生小幅变化时，调整股本和指数权重也可能频繁变化。分级自由流通市值法则把自由流通比例映射到若干档位，再用档位对应的调整因子计算调整股本。"
        },
        {
            "type": "formula",
            "latex": "Q_i^{adj}=Q_i^{total}\\times F_i^{band}",
            "explanation": "Fᵢᵇᵃⁿᵈ 是指数规则根据自由流通比例 fᵢ 映射得到的分级调整因子。它是指数计算参数，不代表实际新增或减少了股份。"
        },
        {
            "type": "formula",
            "latex": "M_i^{adj}=P_i Q_i^{adj}=P_i Q_i^{total}F_i^{band}",
            "explanation": "调整市值等于指数价格乘以调整股本。只有在明确了指数规则、因子版本和生效日期后，才可以复算该数值。"
        },
        {
            "type": "formula",
            "latex": "w_i^{raw}=\\frac{M_i^{adj}}{\\sum_{j=1}^{N}M_j^{adj}}",
            "explanation": "未应用权重上限前的原始权重。N 为当期样本数量；分母只包含同一指数、同一计算时点和同一规则版本下的有效样本。"
        },
        {
            "type": "paragraph",
            "text": "分级靠档的优点是减少细小自由流通比例变化引起的频繁权重调整，使指数更稳定，也降低了指数机构持续维护极细颗粒股东分类数据的成本。它更适合需要兼顾可投资性、数据可维护性和权重稳定性的指数方案。"
        },
        {
            "type": "paragraph",
            "text": "分级靠档的代价是近似误差：同一档位内的公司可能具有不同的真实自由流通比例，却使用同一个调整因子；当自由流通比例跨越档位边界时，调整因子可能发生跳变。因此，分级方法不是“精确自由流通市值”的另一种写法，而是一种带有离散化误差的规则化估计。"
        },
        {
            "type": "callout",
            "title": "不要把档位表当成通用常数",
            "content": "分级边界和对应因子必须从目标指数的正式编制方案或数据文件读取。不同指数机构、指数系列和规则版本可能采用不同档位，教材中的示例只能用于解释计算过程，不能直接拿去复算任意指数。"
        },
        {
            "type": "heading",
            "text": "四、计算案例：三只股票的权重为什么会不同"
        },
        {
            "type": "paragraph",
            "text": "下面构造一个完全虚构的指数样本。假设指数规则将三家公司的自由流通比例映射为 30%、50% 和 10% 三个调整因子。价格、总股本和调整因子均假设已经按同一计算日和同一规则版本确认。"
        },
        {
            "type": "table",
            "headers": [
                "证券",
                "价格",
                "总股本",
                "精确自由流通比例",
                "示例分级因子",
                "调整股本",
                "调整市值"
            ],
            "rows": [
                [
                    "AAA",
                    "10 元",
                    "100 亿股",
                    "28.4%",
                    "30%",
                    "30 亿股",
                    "300 亿元"
                ],
                [
                    "BBB",
                    "20 元",
                    "40 亿股",
                    "45.2%",
                    "50%",
                    "20 亿股",
                    "400 亿元"
                ],
                [
                    "CCC",
                    "50 元",
                    "10 亿股",
                    "8.6%",
                    "10%",
                    "1 亿股",
                    "50 亿元"
                ]
            ]
        },
        {
            "type": "paragraph",
            "text": "调整市值合计为 300 + 400 + 50 = 750 亿元。因此 AAA 的原始权重为 300 ÷ 750 = 40%；BBB 为 400 ÷ 750 = 53.33%；CCC 为 50 ÷ 750 = 6.67%。权重合计为 100%。"
        },
        {
            "type": "formula",
            "latex": "w_{AAA}=\\frac{300}{750}=40\\%,\\quad w_{BBB}=\\frac{400}{750}=53.33\\%,\\quad w_{CCC}=\\frac{50}{750}=6.67\\%",
            "explanation": "这是未设置权重上限时的分级自由流通市值加权结果。"
        },
        {
            "type": "paragraph",
            "text": "如果改用精确自由流通市值，三家公司对应市值分别为 284、361.6 和 43 亿元，合计 688.6 亿元，权重约为 41.24%、52.51% 和 6.24%。分级因子使 AAA 权重下降约 1.24 个百分点，BBB 下降约 0.82 个百分点，CCC 上升约 0.42 个百分点。"
        },
        {
            "type": "paragraph",
            "text": "如果使用总市值加权，三家公司的市值分别为 1,000、800 和 500 亿元，权重约为 43.48%、34.78% 和 21.74%。可以看到，权重方法会显著改变成份股的相对影响力；尤其当公司总股本很大、但可投资股份比例较低时，总市值加权和自由流通市值加权的差异可能很明显。"
        },
        {
            "type": "note",
            "title": "案例边界",
            "content": "以上价格、股本、自由流通比例和分级因子均为教学假设，不对应任何真实指数或上市公司。真实复算必须替换为目标指数在对应生效日的正式样本、股本数据、因子表和规则版本。"
        },
        {
            "type": "heading",
            "text": "五、权重上限：不能简单截断后结束"
        },
        {
            "type": "paragraph",
            "text": "部分指数会限制单只成份股的最高权重，以降低个股集中度；也可能设置行业或其他层级的约束。若只把超过上限的权重直接改成上限，却不把释放出来的权重重新分配给其他成份股，最终权重合计就会小于 100%，不再是一个完整的权重组合。"
        },
        {
            "type": "formula",
            "latex": "w_i^{cap}=\\min(c,\\lambda M_i^{adj})",
            "explanation": "在统一单只权重上限 c 的简化场景下，λ 是再归一化系数，使所有成份股的最终权重之和为 1。达到上限的成份股固定为 c，其余成份股按原始调整市值比例分配剩余权重。"
        },
        {
            "type": "paragraph",
            "text": "实际计算可采用迭代再分配：先按调整市值计算原始权重；将超过上限的样本固定在上限；从剩余样本中按原始市值比例分配未分配权重；如果仍有样本超过上限，就再次固定并重新分配，直到没有超限样本。若样本数量乘以上限仍小于 100%，则约束本身不可行，程序必须报错。"
        },
        {
            "type": "table",
            "headers": [
                "证券",
                "原始权重",
                "上限",
                "最终权重"
            ],
            "rows": [
                [
                    "A",
                    "50%",
                    "40%",
                    "40%"
                ],
                [
                    "B",
                    "30%",
                    "40%",
                    "36%"
                ],
                [
                    "C",
                    "20%",
                    "40%",
                    "24%"
                ],
                [
                    "合计",
                    "100%",
                    "—",
                    "100%"
                ]
            ]
        },
        {
            "type": "paragraph",
            "text": "例子中 A 原始权重为 50%，先被限制到 40%，释放的 10 个百分点再按 B、C 原始权重 30:20 的比例分配，因此 B 增加 6 个百分点至 36%，C 增加 4 个百分点至 24%。如果指数还有行业上限、成份股关联约束或多层约束，就需要按照正式规则实现多约束求解，不能把单只上限算法冒充完整指数方法。"
        },
        {
            "type": "heading",
            "text": "六、从公式到程序：可复用的计算实现"
        },
        {
            "type": "paragraph",
            "text": "程序实现应把“档位映射”和“权重计算”拆开。档位映射函数只负责根据目标指数规则版本，把自由流通比例转换为调整因子；权重函数只负责校验输入、计算调整市值、归一化并应用约束。这样更换指数规则时，不需要重写核心计算流程。"
        },
        {
            "type": "code",
            "language": "python",
            "title": "分级自由流通市值权重与权重上限",
            "content": "from dataclasses import dataclass\nfrom math import isclose\n\n@dataclass(frozen=True)\nclass Constituent:\n    code: str\n    price: float\n    total_shares: float\n    band_factor: float\n\ndef apply_weight_cap(raw_weights: dict[str, float], cap: float) -> dict[str, float]:\n    if not 0 < cap <= 1 or cap * len(raw_weights) < 1 - 1e-12:\n        raise ValueError(\"权重上限不可行\")\n    result = {}\n    active = set(raw_weights)\n    remaining = 1.0\n    while active:\n        denominator = sum(raw_weights[key] for key in active)\n        proposed = {key: remaining * raw_weights[key] / denominator for key in active}\n        capped = [key for key, weight in proposed.items() if weight > cap + 1e-12]\n        if not capped:\n            result.update(proposed)\n            break\n        for key in capped:\n            result[key] = cap\n            active.remove(key)\n            remaining -= cap\n    return result\n\ndef calculate_banded_weights(rows: list[Constituent], cap: float | None = None) -> dict[str, float]:\n    if not rows:\n        raise ValueError(\"成份股列表不能为空\")\n    market_caps = {}\n    for row in rows:\n        if not row.code or row.code in market_caps:\n            raise ValueError(\"证券代码缺失或重复\")\n        if row.price <= 0 or row.total_shares <= 0:\n            raise ValueError(f\"{row.code}: 价格和总股本必须大于零\")\n        if not 0 < row.band_factor <= 1:\n            raise ValueError(f\"{row.code}: 分级调整因子必须在 (0, 1] 内\")\n        adjusted_shares = row.total_shares * row.band_factor\n        market_caps[row.code] = row.price * adjusted_shares\n    total = sum(market_caps.values())\n    if total <= 0:\n        raise ValueError(\"调整市值合计必须大于零\")\n    raw = {code: value / total for code, value in market_caps.items()}\n    weights = apply_weight_cap(raw, cap) if cap is not None else raw\n    if not isclose(sum(weights.values()), 1.0, rel_tol=0, abs_tol=1e-10):\n        raise ArithmeticError(\"权重归一化校验失败\")\n    return weights\n\nif __name__ == \"__main__\":\n    sample = [\n        Constituent(\"AAA\", 10, 100, 0.30),\n        Constituent(\"BBB\", 20, 40, 0.50),\n        Constituent(\"CCC\", 50, 10, 0.10),\n    ]\n    weights = calculate_banded_weights(sample)\n    assert isclose(weights[\"AAA\"], 0.40, abs_tol=1e-10)\n    assert isclose(weights[\"BBB\"], 400 / 750, abs_tol=1e-10)\n    assert isclose(weights[\"CCC\"], 50 / 750, abs_tol=1e-10)\n    capped = apply_weight_cap({\"A\": 0.50, \"B\": 0.30, \"C\": 0.20}, 0.40)\n    assert isclose(capped[\"A\"], 0.40, abs_tol=1e-10)\n    assert isclose(capped[\"B\"], 0.36, abs_tol=1e-10)\n    assert isclose(capped[\"C\"], 0.24, abs_tol=1e-10)\n    print(weights, capped)"
        },
        {
            "type": "paragraph",
            "text": "上面的实现刻意不内置任何指数的档位表。调用方必须先根据正式编制方案计算 band_factor，再传入价格、总股本和调整因子。这样可以防止把某个指数的规则误用到其他指数，也便于为每个规则版本编写独立测试。"
        },
        {
            "type": "heading",
            "text": "七、数据字段契约：每个权重都必须能追溯"
        },
        {
            "type": "table",
            "headers": [
                "字段",
                "含义与口径",
                "校验要求"
            ],
            "rows": [
                [
                    "index_id",
                    "指数唯一标识",
                    "不能为空；关联唯一规则版本"
                ],
                [
                    "trade_date",
                    "权重对应的计算日期",
                    "交易日历有效；不能与公告日混用"
                ],
                [
                    "security_id",
                    "成份证券唯一标识",
                    "同一指数、日期内不得重复"
                ],
                [
                    "price",
                    "指数计算采用的价格",
                    "说明收盘价或其他计算价；必须大于零"
                ],
                [
                    "total_shares",
                    "同一时点总股本",
                    "单位统一；必须大于零"
                ],
                [
                    "free_float_ratio",
                    "按指数规则计算的自由流通比例",
                    "范围为 0 至 1；保留来源和股东分类口径"
                ],
                [
                    "band_factor",
                    "分级映射得到的调整因子",
                    "记录档位表版本和生效区间"
                ],
                [
                    "adjusted_shares",
                    "调整股本",
                    "等于 total_shares × band_factor"
                ],
                [
                    "adjusted_market_cap",
                    "调整市值",
                    "等于 price × adjusted_shares"
                ],
                [
                    "raw_weight",
                    "应用上限前的原始权重",
                    "等于调整市值 ÷ 调整市值合计"
                ],
                [
                    "cap_limit",
                    "适用的权重上限",
                    "记录约束类型、数值和规则出处"
                ],
                [
                    "final_weight",
                    "应用所有规则后的最终权重",
                    "同一指数、日期、版本的权重合计应为 1"
                ],
                [
                    "rule_version / effective_from",
                    "指数规则版本和生效区间",
                    "历史回测必须使用当时有效的版本"
                ],
                [
                    "source / published_at",
                    "数据来源和公开可得时间",
                    "用于审计和防止前视偏差"
                ]
            ]
        },
        {
            "type": "paragraph",
            "text": "还应区分公告日、数据公开日、权重计算日和正式生效日。指数机构可能提前公告调整名单，但新样本和新权重只在未来某个生效时点起作用。历史回测如果在公告前就使用新成份和新权重，就会引入前视偏差。"
        },
        {
            "type": "heading",
            "text": "八、缺失值、异常值与计算失败处理"
        },
        {
            "type": "list",
            "items": [
                "价格或总股本缺失、非数值、零值或负值：该证券本期权重不得静默计算，应标记异常并按指数规则决定排除、回退或终止本期计算。",
                "自由流通比例缺失：不能默认按 100% 自由流通处理；必须回查权威数据或按正式规则处理。",
                "分级调整因子缺失或超出规则范围：视为规则映射失败，记录指数、证券、日期和规则版本。",
                "同一指数、日期、规则版本出现重复证券记录：先解决重复来源，不得直接累加市值。",
                "调整市值合计为零或负数：整期权重计算失败，不得返回全零权重。",
                "权重上限不可行：例如样本数 × 单只上限小于 100%，必须报错并核查规则配置。",
                "权重和偏离 100%：先检查遗漏样本、重复样本、单位、舍入和约束再分配，不要直接把错误结果二次归一化掩盖问题。"
            ]
        },
        {
            "type": "heading",
            "text": "九、样本审核、定期调整与临时调整"
        },
        {
            "type": "paragraph",
            "text": "定期审核是按照指数方案规定的频率，重新评估样本资格和排序；定期调整是审核结果在规定日期正式生效，可能包括调入、调出、样本替换和权重更新。两者在时间上并不必然是同一天。"
        },
        {
            "type": "paragraph",
            "text": "临时调整则由公司行为、上市状态变化、重大风险事件或指数规则列明的其他情况触发。临时调整的触发条件、执行时间和替代样本规则必须以对应指数方案为准，不能把所有停牌、退市风险或股本变化都用同一种方式处理。"
        },
        {
            "type": "table",
            "headers": [
                "事件",
                "可能影响的字段",
                "量化系统应记录"
            ],
            "rows": [
                [
                    "定期样本调整",
                    "成份名单、权重、行业分布",
                    "公告日、生效日、调入调出原因、调整前后版本"
                ],
                [
                    "增发或配股",
                    "总股本、调整股本、权重",
                    "股本变更日、价格处理、规则规定的纳入时点"
                ],
                [
                    "送股、转增、拆并股",
                    "股份数量、价格、除数",
                    "公司行为类型、比例、除权日和除数修正"
                ],
                [
                    "限售股解禁或股东结构变化",
                    "自由流通比例、分级因子",
                    "数据公开日、规则认定、生效日期"
                ],
                [
                    "停牌、退市或重大异常",
                    "样本资格、价格或替代安排",
                    "事件时间、指数机构处理公告和实际执行日期"
                ]
            ]
        },
        {
            "type": "heading",
            "text": "十、除数修正：不要把公司行为误判为市场涨跌"
        },
        {
            "type": "paragraph",
            "text": "常见市值加权指数可以抽象为当前样本调整市值合计除以指数除数，再乘以基准点位或按指数公式缩放。除数是维持指数连续性的关键参数。当成份调整、股本变化或公司行为导致样本总市值出现非市场价格原因的跳变时，指数机构可能按规则修正除数，避免指数点位仅因机械变化而产生不合理跳跃。"
        },
        {
            "type": "formula",
            "latex": "I_t=\\frac{\\sum_i M_{i,t}^{adj}}{D_t}\\times B",
            "explanation": "这是便于理解的简化表达。Dₜ 为指数除数，B 为基准缩放常数；不同指数的点位公式、基期和除数维护细节以正式方法文件为准。权重计算与指数点位计算相关，但不是同一个步骤。"
        },
        {
            "type": "paragraph",
            "text": "回测系统至少应保存每期样本权重和指数除数。只保存最终指数点位，无法解释收益变化究竟来自价格涨跌、样本替换、股本变化还是规则调整；只保存权重，也不足以完整复现指数点位。"
        },
        {
            "type": "heading",
            "text": "十一、样本与权重变化如何影响指数表现"
        },
        {
            "type": "paragraph",
            "text": "样本调整会改变指数的行业结构、规模暴露、风格暴露和个股集中度。调入高成长行业的公司，可能提高指数对该行业景气的敏感度；调出流动性下降或规模萎缩的公司，可能改变指数的风险特征。权重调整则决定单只股票的涨跌对指数收益贡献有多大。"
        },
        {
            "type": "formula",
            "latex": "R_{index,t}\\approx\\sum_i w_{i,t-1}R_{i,t}",
            "explanation": "在忽略费用、现金流和复杂指数维护因素的简化场景下，指数单期收益近似等于期初权重乘以成份股收益的加权和。应使用收益区间开始时生效的权重，而不是期末权重替代。"
        },
        {
            "type": "paragraph",
            "text": "因此，分析指数不能只比较成份股数量或前十大权重。还应观察行业权重、前十大集中度、单只权重上限触发情况、权重换手率，以及调整前后风格暴露的变化。对于指数投资者，这些指标有助于理解指数收益究竟来自市场整体上涨，还是少数高权重成份股贡献。"
        },
        {
            "type": "heading",
            "text": "十二、自动化测试：把计算规则变成可检查的契约"
        },
        {
            "type": "list",
            "items": [
                "基准案例：给定固定价格、总股本和分级因子，权重必须与手工计算结果一致。",
                "归一化：无权重上限和有权重上限两种情形下，权重和都应在设定容差内等于 1。",
                "因子边界：测试因子为 0、负数、大于 1、缺失值时是否按契约报错。",
                "股本与价格边界：测试零值、负值、缺失值和异常单位。",
                "重复证券：同一指数日期出现重复 security_id 时必须失败。",
                "权重上限：测试单只超限后的再分配、多只同时超限、上限不可行和无样本等情况。",
                "规则时点：测试公告日早于生效日时，生效日前不得使用新权重。",
                "可复现性：同一输入数据、规则版本和程序版本重复计算，输出必须一致。"
            ]
        },
        {
            "type": "callout",
            "title": "本节结论",
            "content": "分级自由流通市值加权不是简单地“按流通市值排序”。它是一套由自由流通识别、分级映射、调整股本、调整市值、权重归一化和上限再分配共同组成的规则系统。只有把每一步的口径、数据时点、规则版本和测试边界保存下来，指数权重才真正可复算、可审计，也才能可靠地用于 ETF 分析和量化研究。"
        },
        {
            "type": "practice",
            "title": "练习：复算一组指数权重",
            "description": "使用三只虚构股票 AAA、BBB、CCC，价格分别为 10、20、50 元，总股本分别为 100、40、10 亿股，分级调整因子分别为 30%、50%、10%。先手工计算调整股本、调整市值和原始权重，再将单只权重上限设为 40%，观察再分配结果。",
            "starterCode": "from dataclasses import dataclass\nfrom math import isclose\n\n@dataclass(frozen=True)\nclass Constituent:\n    code: str\n    price: float\n    total_shares: float\n    band_factor: float\n\ndef apply_weight_cap(raw_weights: dict[str, float], cap: float) -> dict[str, float]:\n    if not 0 < cap <= 1 or cap * len(raw_weights) < 1 - 1e-12:\n        raise ValueError(\"权重上限不可行\")\n    result = {}\n    active = set(raw_weights)\n    remaining = 1.0\n    while active:\n        denominator = sum(raw_weights[key] for key in active)\n        proposed = {key: remaining * raw_weights[key] / denominator for key in active}\n        capped = [key for key, weight in proposed.items() if weight > cap + 1e-12]\n        if not capped:\n            result.update(proposed)\n            break\n        for key in capped:\n            result[key] = cap\n            active.remove(key)\n            remaining -= cap\n    return result\n\ndef calculate_banded_weights(rows: list[Constituent], cap: float | None = None) -> dict[str, float]:\n    if not rows:\n        raise ValueError(\"成份股列表不能为空\")\n    market_caps = {}\n    for row in rows:\n        if not row.code or row.code in market_caps:\n            raise ValueError(\"证券代码缺失或重复\")\n        if row.price <= 0 or row.total_shares <= 0:\n            raise ValueError(f\"{row.code}: 价格和总股本必须大于零\")\n        if not 0 < row.band_factor <= 1:\n            raise ValueError(f\"{row.code}: 分级调整因子必须在 (0, 1] 内\")\n        adjusted_shares = row.total_shares * row.band_factor\n        market_caps[row.code] = row.price * adjusted_shares\n    total = sum(market_caps.values())\n    if total <= 0:\n        raise ValueError(\"调整市值合计必须大于零\")\n    raw = {code: value / total for code, value in market_caps.items()}\n    weights = apply_weight_cap(raw, cap) if cap is not None else raw\n    if not isclose(sum(weights.values()), 1.0, rel_tol=0, abs_tol=1e-10):\n        raise ArithmeticError(\"权重归一化校验失败\")\n    return weights\n\nif __name__ == \"__main__\":\n    sample = [\n        Constituent(\"AAA\", 10, 100, 0.30),\n        Constituent(\"BBB\", 20, 40, 0.50),\n        Constituent(\"CCC\", 50, 10, 0.10),\n    ]\n    weights = calculate_banded_weights(sample)\n    assert isclose(weights[\"AAA\"], 0.40, abs_tol=1e-10)\n    assert isclose(weights[\"BBB\"], 400 / 750, abs_tol=1e-10)\n    assert isclose(weights[\"CCC\"], 50 / 750, abs_tol=1e-10)\n    capped = apply_weight_cap({\"A\": 0.50, \"B\": 0.30, \"C\": 0.20}, 0.40)\n    assert isclose(capped[\"A\"], 0.40, abs_tol=1e-10)\n    assert isclose(capped[\"B\"], 0.36, abs_tol=1e-10)\n    assert isclose(capped[\"C\"], 0.24, abs_tol=1e-10)\n    print(weights, capped)"
        }
    ]
};
export default sq_05_04;
