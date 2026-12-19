/* STOCK QUANT · 13.3 · 偿债能力与资本结构 */
export const sq_13_03 = {
    "id": "stock-quant-13-3",
    "title": "偿债能力与资本结构",
    "description": "从经营性负债、有息负债、短期流动性、利息覆盖和债务期限结构评估企业偿债能力，并建立行业适配的量化监测指标。",
    "status": "published",
    "topics": [
        {
            "number": "13.3.1",
            "title": "资产负债率、产权比率与杠杆水平"
        },
        {
            "number": "13.3.2",
            "title": "流动比率、速动比率与短期偿债能力"
        },
        {
            "number": "13.3.3",
            "title": "有息负债、利息保障倍数与偿债覆盖"
        },
        {
            "number": "13.3.4",
            "title": "债务期限结构、再融资风险与或有负债"
        }
    ],
    "outcomes": [
        "能够区分经营性负债与融资性债务，统一有息负债口径。",
        "能够计算流动、速动、现金比率、利息保障和净债务等指标。",
        "能够结合期限、币种、受限资金、现金流和再融资条件判断偿债风险。",
        "能够构建债务到期表、预警规则和行业专用口径。"
    ],
    "sourceArticles": [
        "financial_metrics.html"
    ],
    "objectives": [
        "能够区分经营性负债与融资性债务，统一有息负债口径。",
        "能够计算流动、速动、现金比率、利息保障和净债务等指标。",
        "能够结合期限、币种、受限资金、现金流和再融资条件判断偿债风险。",
        "能够构建债务到期表、预警规则和行业专用口径。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "偿债能力分析：不只看负债率"
        },
        {
            "type": "paragraph",
            "text": "偿债分析要回答企业能否在债务到期时按时支付本金和利息，以及融资环境变化时是否仍有足够的流动性。资产负债率描述总体杠杆，但不能直接代表近期现金偿付压力；需要把短期流动性、利息负担、债务期限和可用融资渠道结合起来看。"
        },
        {
            "type": "heading",
            "text": "什么是资产负债率？"
        },
        {
            "type": "paragraph",
            "text": "资产负债率是非常常见的财务结构指标。"
        },
        {
            "type": "callout",
            "title": "资产负债率 = 总负债 ÷ 总资产",
            "content": "它可以帮助我们观察公司的资产中有多少比例来自负债。"
        },
        {
            "type": "paragraph",
            "text": "例如公司总资产 100 亿元， 总负债 40 亿元， 那么资产负债率就是 40%。"
        },
        {
            "type": "paragraph",
            "text": "资产负债率高低没有一个适用于所有行业的绝对标准。"
        },
        {
            "type": "paragraph",
            "text": "金融、房地产、制造业、互联网、 消费品等行业的资本结构差异很大。"
        },
        {
            "type": "paragraph",
            "text": "因此更合理的做法是： 和同行比较，同时观察公司自身历史变化。"
        },
        {
            "type": "heading",
            "text": "什么是流动比率？"
        },
        {
            "type": "paragraph",
            "text": "流动比率主要用来观察企业短期偿债能力。"
        },
        {
            "type": "callout",
            "title": "流动比率 = 流动资产 ÷ 流动负债",
            "content": "流动比率 = 流动资产 ÷ 流动负债"
        },
        {
            "type": "paragraph",
            "text": "流动资产包括现金、应收账款、存货等 相对较容易在短期内变现的资产。"
        },
        {
            "type": "paragraph",
            "text": "流动负债则包括短期内需要偿还的债务和经营性负债。"
        },
        {
            "type": "paragraph",
            "text": "流动比率可以帮助投资者初步判断： 公司短期资产是否能够覆盖短期负债。"
        },
        {
            "type": "paragraph",
            "text": "但同样不能机械地认为 “越高越好”。 过多的闲置资产也可能意味着资金使用效率不高。"
        },
        {
            "type": "heading",
            "text": "产权比率与权益乘数"
        },
        {
            "type": "paragraph",
            "text": "产权比率通常为总负债 ÷ 所有者权益，用于描述债权资本相对股东资本的规模。权益乘数通常为总资产 ÷ 所有者权益。若股东权益很小或为负数，这些比率会剧烈放大或失去常规解释意义，应直接分析资产、负债和净资产的绝对金额及其成因。"
        },
        {
            "type": "heading",
            "text": "速动比率与现金比率"
        },
        {
            "type": "paragraph",
            "text": "速动比率常见口径为（流动资产 − 存货）÷ 流动负债；也有数据源对预付款项等项目作进一步扣除。现金比率通常以货币资金及现金等价物 ÷ 流动负债计算。存货变现能力、应收账款回收质量和受限资金规模都会影响短期偿债能力，因此不能只依据流动比率高低下结论。"
        },
        {
            "type": "callout",
            "title": "流动资产不等于随时可用的现金",
            "content": "应区分库存商品、应收款项、合同资产、受限货币资金和可自由支配现金。流动比率看账面覆盖，现金比率更接近即时支付能力，但也需要考虑经营所需最低现金储备。"
        },
        {
            "type": "heading",
            "text": "有息负债与利息保障"
        },
        {
            "type": "paragraph",
            "text": "有息负债通常包括短期借款、长期借款、应付债券、租赁负债及其他承担明确利息或融资成本的项目。分析时应区分有息负债和应付账款等经营性负债，并关注票据、保理、供应链融资和租赁安排是否形成实质融资义务。"
        },
        {
            "type": "paragraph",
            "text": "利息保障倍数常见口径为息税前利润（EBIT）÷ 利息费用；也可观察 EBITDA 对利息费用的覆盖，但 EBITDA 不等于可用于还债的现金。应结合经营现金流、资本开支和债务本金偿还计划，避免只看利润覆盖。"
        },
        {
            "type": "heading",
            "text": "债务期限结构、再融资与或有负债"
        },
        {
            "type": "paragraph",
            "text": "把短期借款、一年内到期的非流动负债、长期借款和债券到期分布按年度列示，可以识别集中到期压力。还要检查固定利率与浮动利率、担保与抵押、债务契约、授信额度、融资成本变化，以及企业能否通过经营现金流覆盖到期债务。"
        },
        {
            "type": "paragraph",
            "text": "或有负债可能来自对外担保、未决诉讼、仲裁、票据责任和其他承诺事项。它们未必已经完整体现在资产负债表的负债余额中，但可能在特定条件下转化为现金支出。"
        },
        {
            "type": "heading",
            "text": "行业差异与风险判断"
        },
        {
            "type": "paragraph",
            "text": "银行、保险、房地产、建筑、制造和互联网企业的负债结构并不相同。金融企业的负债往往是经营模式的一部分，需要使用行业监管指标；制造业则要重点区分经营性应付和融资性债务。对所有企业都适用的单一负债率警戒线并不存在。"
        },
        {
            "type": "callout",
            "title": "偿债风险的核心判断",
            "content": "重点不是“负债多不多”这一项，而是债务成本、到期节奏、现金来源、资产可变现性和再融资能力能否匹配。"
        },
        {
            "type": "heading",
            "text": "一、先区分经营性负债与融资性负债"
        },
        {
            "type": "paragraph",
            "text": "资产负债表中的总负债包含应付账款、合同负债、应付职工薪酬等经营性负债，也包含短期借款、长期借款、债券和租赁负债等融资性义务。经营性负债可能随着业务规模自然增长，并不等于企业向金融机构借入同等金额的资金；评估偿债压力时，应把总负债、有息负债和经营性负债分别列示。"
        },
        {
            "type": "paragraph",
            "text": "有息负债口径需要明确是否包含租赁负债、应付票据、长期应付款、带息往来款和供应链融资。不同数据库可能采用不同范围，研究库应保存项目清单及公式版本，而不是只保留一个无法解释的“有息负债率”。"
        },
        {
            "type": "heading",
            "text": "二、短期偿债指标及其局限"
        },
        {
            "type": "paragraph",
            "text": "流动比率 = 流动资产 ÷ 流动负债；速动比率常见口径 =（流动资产 − 存货）÷ 流动负债；现金比率 =（货币资金及现金等价物）÷ 流动负债。部分口径会进一步扣除预付款项、待摊费用或受限资金。必须明确口径，特别是货币资金中受限保证金、冻结资金和境外资金是否可自由调度。"
        },
        {
            "type": "paragraph",
            "text": "流动比率高可能是现金充足，也可能是应收账款和存货积压；速动比率高也不代表应收款一定能按期回收。应结合账龄、逾期、坏账准备、库存库龄、受限资金和短期债务到期表分析。对现金流高度稳定的零售、平台或公用事业企业，合理流动性结构也可能与重资产制造企业不同。"
        },
        {
            "type": "heading",
            "text": "三、杠杆指标与权益为负的特殊情况"
        },
        {
            "type": "paragraph",
            "text": "资产负债率 = 总负债 ÷ 总资产；产权比率 = 总负债 ÷ 所有者权益；权益乘数 = 总资产 ÷ 所有者权益。后两项在权益接近零或为负时会出现极端数值或符号反转，不能机械排序。资产负债率也可能因资产减值、并购商誉、汇率折算和租赁准则变化而变动，并不一定来自新增借款。"
        },
        {
            "type": "heading",
            "text": "四、有息负债、利息保障与现金偿债"
        },
        {
            "type": "paragraph",
            "text": "利息保障倍数常用 EBIT ÷ 利息费用；EBITDA利息保障倍数 = EBITDA ÷ 利息费用。EBITDA忽略折旧摊销、资本开支和营运资本占用，不等于可用于偿债的现金。现金利息保障可用经营活动现金流量净额 ÷ 实际支付利息近似，但需确认现金流量表附注中的利息支付口径。"
        },
        {
            "type": "paragraph",
            "text": "更完整的债务覆盖分析还应计算净债务 = 有息负债 − 可自由支配现金；债务/EBITDA、经营现金流/有息负债、自由现金流/有息负债，以及未来12个月到期债务覆盖率。现金必须扣除受限部分，并保留维持经营所需最低现金。"
        },
        {
            "type": "heading",
            "text": "五、债务期限结构与再融资风险"
        },
        {
            "type": "paragraph",
            "text": "把短期借款、一年内到期的长期借款、应付债券、租赁负债和长期借款按到期年份拆分，形成债务到期梯度。对每一年度，比较到期本金、预计利息、经营现金流、可动用现金、已承诺授信和资产处置能力。还需识别浮动利率债务、外币债务、抵押担保、债务契约和交叉违约条款。"
        },
        {
            "type": "paragraph",
            "text": "账面现金大于短期借款不代表绝对安全：现金可能分布在不同子公司或国家，受到外汇管制、监管限制或资金归集约束；短期债务也可能集中到期。偿债能力是时间、币种和主体匹配问题。"
        },
        {
            "type": "heading",
            "text": "六、真实案例：宁德时代 2024 年债务指标的阅读"
        },
        {
            "type": "paragraph",
            "text": "宁德时代2024年债券年度报告披露的财务指标中，期末资产负债率为65.24%，流动比率1.61，速动比率1.42，有息负债率17.44%；报告期利息保障倍数为16.16。这里的指标来自债券年度报告披露口径，不能不加核对地与其他公司的数据库口径直接比较。"
        },
        {
            "type": "paragraph",
            "text": "从这些数字可以提出进一步问题：总负债中经营性负债占多少？现金中有多少受限？债务期限是否集中？利息保障倍数的分子采用EBIT还是其他利润口径？经营现金流能否覆盖资本开支和到期本金？只有把附注和现金流放进来，才能从比率转向真实偿债能力判断。"
        },
        {
            "type": "heading",
            "text": "七、量化研究库的数据字段与预警规则"
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "资产负债表字段：total_assets、total_liabilities、current_assets、current_liabilities、equity、cash_and_equivalents、restricted_cash。",
                "债务字段：short_term_borrowings、current_portion_long_term_debt、long_term_borrowings、bonds_payable、lease_liabilities、interest_expense、interest_paid。",
                "期限字段：maturity_year、principal_due、interest_rate_type、currency、secured_flag、guarantee_flag、credit_facility_available。",
                "指标字段：debt_to_assets、current_ratio、quick_ratio、cash_ratio、interest_coverage、net_debt、debt_to_ebitda、operating_cashflow_to_debt。"
            ]
        },
        {
            "type": "paragraph",
            "text": "预警应使用多条件而非单一阈值。例如：短期债务集中到期 + 可用现金下降 + 经营现金流转弱 + 利息保障倍数下降，比单独资产负债率超过某个比例更有解释力。阈值应按行业、企业规模和历史分布设定，并保留预警原因。"
        },
        {
            "type": "callout",
            "title": "特别提醒",
            "content": "银行、保险、券商、融资租赁和房地产等行业需要专门的监管或行业指标体系。本节一般工商企业指标只能作为基础框架，不能替代行业专用偿债分析。"
        }
        {
            "type": "heading",
            "text": "八、指标计算契约：分母、合并范围与现金可用性"
        },
        {
            "type": "table",
            "headers": [
                "指标字段",
                "推荐公式",
                "口径与异常处理"
            ],
            "rows": [
                [
                    "debt_to_assets",
                    "total_liabilities / total_assets",
                    "合并资产负债表；总资产≤0时返回NULL并标记异常"
                ],
                [
                    "equity_multiplier",
                    "total_assets / total_equity",
                    "权益≤0或接近0时不参与常规横向排序"
                ],
                [
                    "current_ratio",
                    "current_assets / current_liabilities",
                    "流动负债≤0时不输出无穷值；结合负债结构解释"
                ],
                [
                    "quick_ratio",
                    "(current_assets - inventory - prepayments) / current_liabilities",
                    "这是较严格的研究口径；须保留供应商原始口径作对照"
                ],
                [
                    "cash_ratio",
                    "available_cash / current_liabilities",
                    "available_cash应扣除受限资金及不可自由调拨资金"
                ],
                [
                    "gross_interest_debt",
                    "short_borrowings + current_debt_due + long_borrowings + bonds + lease_liabilities",
                    "按研究定义逐项映射；票据、保理、供应链融资单独标记"
                ],
                [
                    "net_debt",
                    "gross_interest_debt - available_cash",
                    "净现金公司可为负数；不应截断为0"
                ],
                [
                    "interest_coverage",
                    "EBIT / interest_expense",
                    "利息费用≤0或EBIT为负时输出状态码并展示原始值"
                ]
            ]
        },
        {
            "type": "formula",
            "latex": "NetDebt=InterestBearingDebt-\\max(0,\\ CashAndEquivalents-RestrictedCash-MinimumOperatingCash)",
            "explanation": "这是研究型净债务口径。最低经营现金是估算参数，必须单独存储其来源、估算方法和版本；若缺乏可靠数据，应同时提供不扣最低现金的基础口径。"
        },
        {
            "type": "formula",
            "latex": "InterestCoverage=\\frac{EBIT}{InterestExpense},\\qquad CashInterestCoverage=\\frac{CFO}{CashInterestPaid}",
            "explanation": "EBIT、利息费用、经营现金流和实际支付利息必须采用同一报告期间、同一合并范围。现金流量表中利息支付可能归类在不同现金流项目，需按附注映射并记录来源。"
        },
        {
            "type": "paragraph",
            "text": "示例：总有息负债120亿元、货币资金50亿元、受限资金10亿元、研究估算最低经营现金15亿元，则可自由用于偿债的超额现金为25亿元，研究型净债务为95亿元。若不扣最低经营现金，基础净债务为80亿元。两个结果都可用，但不能混称为同一个字段。"
        },
        {
            "type": "heading",
            "text": "九、Python计算与测试：保留状态码而非制造极端比率"
        },
        {
            "type": "code",
            "language": "python",
            "title": "偿债指标计算函数",
            "content": "from math import isclose\\n\\n\\ndef safe_ratio(numerator, denominator):\\n    if numerator is None or denominator is None:\\n        return None, \\\"MISSING_SOURCE\\\"\\n    if denominator == 0:\\n        return None, \\\"ZERO_DENOMINATOR\\\"\\n    return numerator / denominator, \\\"OK\\\"\\n\\n\\ndef interest_bearing_debt(items):\\n    required = (\\\"short_borrowings\\\", \\\"current_portion_long_debt\\\",\\n                \\\"long_borrowings\\\", \\\"bonds_payable\\\", \\\"lease_liabilities\\\")\\n    missing = [key for key in required if key not in items or items[key] is None]\\n    if missing:\\n        return None, \\\"MISSING_COMPONENTS:\\\" + \\\",\\\".join(missing)\\n    return sum(float(items[key]) for key in required), \\\"OK\\\"\\n\\n\\ndef net_debt(gross_debt, cash, restricted_cash=0.0, minimum_cash=0.0):\\n    if any(x is None for x in (gross_debt, cash, restricted_cash, minimum_cash)):\\n        return None, \\\"MISSING_SOURCE\\\"\\n    available_cash = max(0.0, float(cash) - float(restricted_cash) - float(minimum_cash))\\n    return float(gross_debt) - available_cash, \\\"OK\\\"\\n\\n\\ndef quick_ratio(current_assets, inventory, prepayments, current_liabilities):\\n    if any(x is None for x in (current_assets, inventory, prepayments, current_liabilities)):\\n        return None, \\\"MISSING_SOURCE\\\"\\n    if current_liabilities == 0:\\n        return None, \\\"ZERO_DENOMINATOR\\\"\\n    return (current_assets - inventory - prepayments) / current_liabilities, \\\"OK\\\"\\n\\n\\nassert safe_ratio(40, 100) == (0.4, \\\"OK\\\")\\nassert safe_ratio(1, 0) == (None, \\\"ZERO_DENOMINATOR\\\")\\nassert net_debt(120, 50, 10, 15) == (95.0, \\\"OK\\\")\\nassert net_debt(80, 100, 0, 0) == (-20.0, \\\"OK\\\")\\nassert quick_ratio(100, 30, 10, 40) == (1.5, \\\"OK\\\")\\nassert quick_ratio(100, 30, 10, 0)[1] == \\\"ZERO_DENOMINATOR\\\"\\n"
        },
        {
            "type": "practice",
            "title": "练习：拆分有息负债与可用现金",
            "description": "某制造企业短期借款20亿元、一年内到期长期借款10亿元、长期借款50亿元、债券20亿元、租赁负债5亿元；货币资金40亿元，其中受限资金8亿元，最低经营现金估计12亿元。计算有息负债、基础净债务和研究型净债务，并解释两种净债务为何不同。"
        },
    ]
};
export default sq_13_03;
