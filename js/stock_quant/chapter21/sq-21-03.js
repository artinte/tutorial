/* STOCK QUANT · CHAPTER 21 · SECTION 03
 * 21.3 指数基金与行业 ETF
 * 本节重点：把指数编制规则连接到 ETF 实际持仓与跟踪效果。
 */
export const sq_21_03 = {
    "id": "sq-21-03",
    "title": "指数基金与行业 ETF",
    "description": "从指数规则、ETF 实际持仓、净资产权重、风险敞口和披露时点出发，建立可复算的基金组合与跟踪分析框架。",
    "status": "published",
    "topics": [
        {
            "number": "21.3.1",
            "title": "宽基 ETF 与行业 ETF"
        },
        {
            "number": "21.3.2",
            "title": "主题 ETF 与策略 ETF"
        },
        {
            "number": "21.3.3",
            "title": "红利、低波、质量与成长 ETF"
        },
        {
            "number": "21.3.4",
            "title": "跨境 ETF 与商品 ETF"
        },
        {
            "number": "21.3.5",
            "title": "指数选样、加权方式与 ETF 成分股权重"
        }
    ],
    "outcomes": [
        "能够根据跟踪指数、投资范围和编制目标区分宽基、行业、主题、策略、跨境及商品 ETF。",
        "能够解释总市值、精确自由流通市值、分级自由流通市值、等权重和基本面加权的差异。",
        "能够区分指数理论权重、ETF 披露持仓权重和交易时点的实际组合权重。",
        "能够计算成份股权重、权重偏离、集中度和跟踪差异，并识别数据时点与口径问题。",
        "能够为 ETF 研究建立指数、成份、权重、基金持仓和历史版本等数据结构。",
        "能够按基金净资产、股票资产和衍生品风险敞口分别计算权重，并解释不同分母的适用场景。",
        "能够按披露日期执行 PIT 持仓筛选，计算主动权重偏离和主动份额，并编写边界测试。"
    ],
    "objectives": [
        "理解 ETF 是基金产品，指数是计算规则，两者不能混为一谈。",
        "从产品分类、指数规则和实际持仓三个层次分析 ETF。",
        "掌握指数加权方式如何影响 ETF 的行业暴露、个股集中度和风险来源。",
        "理解完全复制、抽样复制、现金管理和再平衡对 ETF 实际权重的影响。",
        "建立可复现的 ETF 成份股权重比较和跟踪分析流程。"
    ],
    "content": [
        {
            "type": "paragraph",
            "text": "指数基金与 ETF 的研究，不能只看基金名称、规模和前十大持仓。一个 ETF 通常以某个指数或策略作为投资基准，但指数如何选样、如何分配权重，以及基金如何实际复制和管理组合，会共同决定投资者最终持有的风险暴露。第 5 章已经解释指数编制原理；本节从基金产品角度继续回答：指数权重如何进入 ETF，为什么 ETF 的实际持仓权重可能与指数权重不同。"
        },
        {
            "type": "callout",
            "title": "先区分三个对象",
            "content": "指数成份股权重是指数编制规则计算出来的理论权重；ETF 持仓权重是基金在某个披露或估值时点实际持有资产的比例；投资者持有 ETF 的比例则是个人账户中的基金份额配置。三者的分母、时点和用途都不同，不能直接混用。"
        },
        {
            "type": "heading",
            "text": "一、宽基、行业、主题与策略 ETF：先弄清楚买的是什么"
        },
        {
            "type": "paragraph",
            "text": "知识边界：本节聚焦指数规则、成份股权重和ETF实际持仓的差异，强调持仓日期、披露日期和权重分母；第21.2节负责ETF交易机制与跟踪指标，第21.4节负责主动管理质量。"
        },
        {
            "type": "paragraph",
            "text": "宽基 ETF 通常跟踪覆盖较广的市场或规模层级指数，目标是获得某个市场范围的整体敞口；行业 ETF 聚焦某个行业分类；主题 ETF 围绕产业趋势或特定主题选样；策略 ETF 则依据红利、低波、质量、成长、价值等规则构建组合。名称相似的 ETF 可能跟踪不同指数，不能只凭产品简称判断其成份股范围。"
        },
        {
            "type": "table",
            "headers": [
                "产品类型",
                "主要选样依据",
                "研究时重点检查"
            ],
            "rows": [
                [
                    "宽基 ETF",
                    "市场范围、规模、流动性和代表性",
                    "市场覆盖、规模分层、前十大集中度"
                ],
                [
                    "行业 ETF",
                    "行业分类和行业内选样规则",
                    "分类标准、行业纯度、跨行业公司"
                ],
                [
                    "主题 ETF",
                    "主题定义、业务关联度和主题筛选",
                    "主题边界、成份股业务真实性、集中度"
                ],
                [
                    "策略 ETF",
                    "红利、质量、成长、低波等因子规则",
                    "因子定义、数据时点、调仓频率和风格漂移"
                ],
                [
                    "跨境 ETF",
                    "境外市场、地区或资产类别",
                    "交易时区、汇率、税费、额度和跟踪市场"
                ],
                [
                    "商品 ETF",
                    "商品现货、期货或相关资产规则",
                    "展期收益、合约结构、现货与期货基差"
                ]
            ]
        },
        {
            "type": "paragraph",
            "text": "红利、低波、质量和成长 ETF 不只是给股票贴上风格标签。它们通常需要定义因子指标、数据窗口、异常值处理、样本筛选和权重规则。例如红利策略要明确股息率使用过去已实现分红还是预测分红；质量策略要明确盈利、杠杆和现金流指标；成长策略要明确收入或利润增长的计算区间。指标口径和数据可得时点会直接影响历史回测是否存在前视偏差。"
        },
        {
            "type": "heading",
            "text": "二、指数权重如何计算：五类常见方法"
        },
        {
            "type": "paragraph",
            "text": "指数先根据编制方案确定样本，再为样本分配权重。权重不是股票的固有属性，而是由指数规则、股本口径、价格和约束共同计算的结果。对同一组样本，采用不同权重方法可能得到完全不同的行业暴露、个股集中度和收益来源。"
        },
        {
            "type": "heading",
            "text": "（一）总市值加权"
        },
        {
            "type": "formula",
            "latex": "w_i=\\frac{P_i Q_i^{total}}{\\sum_j P_j Q_j^{total}}",
            "explanation": "P_i 为样本证券价格，Q_i^{total} 为指数规则采用的总股本。总市值加权直观反映公司整体股权规模，但可能让非自由流通股份较多的公司获得较高权重。"
        },
        {
            "type": "heading",
            "text": "（二）精确自由流通市值加权"
        },
        {
            "type": "formula",
            "latex": "w_i=\\frac{P_i Q_i^{float}}{\\sum_j P_j Q_j^{float}}",
            "explanation": "Q_i^{float} 为按指数规则识别的自由流通股本。该方法更直接地按自由流通股份规模分配权重，但对股东分类、持股性质识别和数据更新质量要求较高。"
        },
        {
            "type": "heading",
            "text": "（三）分级自由流通市值加权"
        },
        {
            "type": "formula",
            "latex": "Q_i^{adj}=Q_i^{total}\\times F_i^{band},\\quad w_i=\\frac{P_i Q_i^{adj}}{\\sum_j P_j Q_j^{adj}}",
            "explanation": "F_i^{band} 是依据特定指数编制规则，将自由流通比例分档后得到的调整比例。档位边界、比例取值、股东剔除口径和生效日期必须引用对应指数当期规则，不存在可无条件套用到所有指数的统一档位表。"
        },
        {
            "type": "paragraph",
            "text": "分级处理的目标是在可投资性与权重稳定性之间折中。它减少了对细微比例变化的敏感度，规则也较易维护；代价是同一档位内的公司会使用相同调整比例，产生近似误差，档位边界附近还可能出现权重跳变。它并不意味着调整后的股份真的变成了自由流通股份。"
        },
        {
            "type": "heading",
            "text": "（四）等权重"
        },
        {
            "type": "formula",
            "latex": "w_i=\\frac{1}{N}",
            "explanation": "N 为样本数量。等权重让每只样本在再平衡时点拥有相同目标权重；两次再平衡之间，价格变化会使实际权重偏离等权状态。"
        },
        {
            "type": "heading",
            "text": "（五）基本面或因子加权"
        },
        {
            "type": "formula",
            "latex": "w_i=\\frac{B_i}{\\sum_j B_j}",
            "explanation": "B_i 是按规则处理后的基本面规模或因子得分。方案必须进一步定义指标口径、负值和缺失值处理、标准化、数据可得时点及权重约束。"
        },
        {
            "type": "table",
            "headers": [
                "加权方式",
                "主要优点",
                "主要局限"
            ],
            "rows": [
                [
                    "总市值加权",
                    "简单透明，反映公司整体股权规模",
                    "可能高估非自由流通股份较多公司的可投资规模"
                ],
                [
                    "精确自由流通市值加权",
                    "更贴近可投资股份规模",
                    "股东分类和数据治理成本较高"
                ],
                [
                    "分级自由流通市值加权",
                    "兼顾可投资性、稳定性和维护成本",
                    "存在分档误差与边界效应"
                ],
                [
                    "等权重",
                    "降低超大市值样本的主导作用",
                    "小市值暴露、换手率和再平衡成本可能上升"
                ],
                [
                    "基本面或因子加权",
                    "能够表达明确的投资风格",
                    "依赖指标设计，可能形成行业和风格偏差"
                ]
            ]
        },
        {
            "type": "callout",
            "title": "不要把“最优”理解成所有场景都最好",
            "content": "分级自由流通市值加权是兼顾可投资性、稳定性和维护成本的一种有竞争力的方案，但不是对所有指数目标都绝对最优。若目标是精确反映可交易股份规模，精确自由流通口径更直接；若目标是控制单一公司影响，则还需要权重上限；若目标是表达策略风格，则可能采用因子或基本面加权。"
        },
        {
            "type": "heading",
            "text": "三、指数权重不等于 ETF 实际持仓权重"
        },
        {
            "type": "paragraph",
            "text": "指数发布的成份股权重描述的是基准组合。ETF 是基金产品，需要在基金合同和投资策略约束下管理实际资产。完全复制型 ETF 会尽量按指数成份和权重持有证券；抽样复制型 ETF 可能只持有部分样本，或对部分证券采用替代安排。因此，ETF 实际持仓不一定与指数权重逐项完全一致。"
        },
        {
            "type": "formula",
            "latex": "w_{i,t}^{ETF}=\\frac{V_{i,t}}{\\sum_k V_{k,t}}",
            "explanation": "V_{i,t} 是时点 t 基金持有的第 i 项资产市值；分母是基金资产净值或研究方案明确采用的资产总额口径。计算时必须说明是否包含现金、应收款、衍生品和其他资产。"
        },
        {
            "type": "paragraph",
            "text": "指数权重与 ETF 持仓权重出现差异，常见原因包括：基金采用抽样复制；保留现金以应对申购赎回和费用；成份股停牌、涨跌停或流动性不足；指数调样与基金调仓存在执行时间差；公司行为和交易结算尚未完成；基金使用股指期货等工具管理敞口；披露持仓与指数权重的观察日期不同。分析差异前，必须先统一日期和资产口径。"
        },
        {
            "type": "heading",
            "text": "四、ETF 如何跟踪指数：复制方式、调仓与偏离"
        },
        {
            "type": "table",
            "headers": [
                "复制方式",
                "基本做法",
                "需要关注的风险"
            ],
            "rows": [
                [
                    "完全复制",
                    "按指数样本及权重持有全部或几乎全部成份证券",
                    "小权重证券交易成本、流动性和调仓冲击"
                ],
                [
                    "抽样复制",
                    "选择部分证券或构建近似组合来复制指数风险收益",
                    "抽样误差、行业或因子暴露偏离"
                ],
                [
                    "优化复制",
                    "通过组合优化，使组合特征尽量接近基准",
                    "模型约束、估计误差和极端行情下的偏离"
                ],
                [
                    "衍生品辅助",
                    "使用期货等工具管理部分市场敞口或现金头寸",
                    "基差、保证金、展期和衍生品流动性风险"
                ]
            ]
        },
        {
            "type": "paragraph",
            "text": "指数调样日不等于 ETF 必须在同一时刻完成全部交易。基金需要结合公告生效时间、市场流动性、交易成本和基金合同安排执行调仓。调仓过早可能承担不必要的价格风险，调仓过晚则可能产生跟踪偏离。研究历史表现时，应将指数样本调整日、权重生效日、基金交易日和持仓披露日分别记录。"
        },
        {
            "type": "formula",
            "latex": "TE=\\operatorname{Std}(R_{ETF,t}-R_{Index,t})\\times\\sqrt{K}",
            "explanation": "TE 表示跟踪误差，K 是与收益频率对应的年化因子。实际计算必须统一 ETF 复权或净值收益口径、指数价格/全收益口径、交易日历和样本期间。跟踪误差衡量主动偏离的波动，不等于平均跟踪差异。"
        },
        {
            "type": "paragraph",
            "text": "跟踪差异通常关注 ETF 在某一期间相对基准的累计收益差；跟踪误差关注日度或周度收益差的波动。基金费用、现金拖累、税费、交易成本、复制方式和分红处理都会影响结果。比较 ETF 时，不能只比较某一天的涨跌幅，也不能把跟踪误差低直接解释为未来收益更高。"
        },
        {
            "type": "heading",
            "text": "五、用一个简化案例计算指数权重与 ETF 持仓偏离"
        },
        {
            "type": "paragraph",
            "text": "假设某指数有三只成份股。为便于演示，三家公司股价与调整股本相乘后，得到指数规则下的调整市值分别为 500 亿元、300 亿元和 200 亿元。指数总调整市值为 1000 亿元，因此基准权重分别为 50%、30% 和 20%。"
        },
        {
            "type": "table",
            "headers": [
                "样本",
                "调整市值",
                "指数权重",
                "ETF 实际持仓市值",
                "ETF 持仓权重"
            ],
            "rows": [
                [
                    "A",
                    "500 亿元",
                    "50%",
                    "490 亿元",
                    "49%"
                ],
                [
                    "B",
                    "300 亿元",
                    "30%",
                    "300 亿元",
                    "30%"
                ],
                [
                    "C",
                    "200 亿元",
                    "20%",
                    "200 亿元",
                    "20%"
                ],
                [
                    "现金及其他",
                    "—",
                    "—",
                    "10 亿元",
                    "1%"
                ],
                [
                    "合计",
                    "1,000 亿元",
                    "100%",
                    "1,000 亿元",
                    "100%"
                ]
            ]
        },
        {
            "type": "paragraph",
            "text": "这个例子中，A 股票的 ETF 持仓权重为 49%，比指数权重低 1 个百分点；现金及其他资产占 1%。如果只把三只股票的持仓市值作为分母，A 的比例会变成 49/99，约为 49.49%。因此，研究时必须明确分母是基金净资产、股票资产合计，还是全部投资资产，不能将不同口径的数据直接比较。"
        },
        {
            "type": "heading",
            "text": "六、ETF 研究的量化数据规范"
        },
        {
            "type": "paragraph",
            "text": "要让 ETF 分析可复现，不能只保存当前前十大持仓。指数成份和权重会随定期调整、临时调整、公司行为和股价变化而改变；基金持仓又有披露频率和披露时滞。量化研究库应保留历史快照，并把规则版本、数据日期和来源一起保存。"
        },
        {
            "type": "table",
            "headers": [
                "数据对象",
                "建议字段",
                "用途"
            ],
            "rows": [
                [
                    "指数主表",
                    "index_code、index_name、provider、methodology_version、effective_from、effective_to",
                    "识别指数及编制规则版本"
                ],
                [
                    "指数成份",
                    "index_code、security_id、effective_date、in_date、out_date",
                    "重建任一历史时点样本"
                ],
                [
                    "指数权重",
                    "index_code、security_id、weight_date、weight、weight_method、float_factor",
                    "复现指数权重与集中度"
                ],
                [
                    "ETF 主表",
                    "fund_code、fund_name、benchmark_index、replication_method、fee_rate",
                    "识别基金产品与跟踪基准"
                ],
                [
                    "ETF 持仓",
                    "fund_code、security_id、report_date、disclosure_date、market_value、weight、asset_type",
                    "分析实际持仓和偏离"
                ],
                [
                    "跟踪分析",
                    "date、fund_return、index_return、tracking_difference、tracking_error",
                    "评价跟踪质量"
                ]
            ]
        },
        {
            "type": "paragraph",
            "text": "尤其要区分 report_date 与 disclosure_date：前者是持仓对应的资产时点，后者是市场能够获知该信息的日期。历史回测只能在 disclosure_date 之后使用已公开的持仓信息，不能把后来披露的季报持仓提前用于过去的投资决策。指数权重也应保存 effective_date 和规则版本，避免用今天的成份股名单回填历史。"
        },
        {
            "type": "heading",
            "text": "七、实际研究 ETF 时的检查顺序"
        },
        {
            "type": "list",
            "items": [
                "确认基金代码、基金类型、跟踪基准和基金合同约定的投资范围。",
                "读取指数编制方案，确认样本空间、选样标准、加权方法、权重上限和调整周期。",
                "检查指数前十大权重、行业权重、个股集中度及历史变化。",
                "读取基金定期报告和可获得的持仓数据，区分披露时点与实际资产时点。",
                "计算指数权重与 ETF 持仓权重差异，检查现金、衍生品、抽样复制和调仓时间差。",
                "统一收益口径和交易日历，计算跟踪差异、跟踪误差、费用与流动性成本。",
                "保留原始来源、规则版本、数据快照和计算参数，确保结论可复现。"
            ]
        },
        {
            "type": "heading",
            "text": "八、ETF 实际持仓权重：先统一分母和资产类别"
        },
        {
            "type": "paragraph",
            "text": "ETF 持仓权重至少有三种常见口径。第一种是净资产权重：单项资产市值除以基金净资产，适合描述该资产对基金净资产的占比；第二种是股票资产内部权重：股票市值除以股票资产合计，适合比较基金股票篮子与指数成份权重；第三种是风险敞口权重：在现货市值基础上，另行计入衍生品的方向性或 Delta 调整后名义敞口，适合分析经济风险暴露。三者不能混成一个字段。"
        },
        {
            "type": "formula",
            "latex": "w_{i,t}^{NAV}=\\frac{MV_{i,t}}{NAV_t}",
            "explanation": "MVᵢ,ₜ 为该项资产在时点 t 的估值市值，NAVₜ 为同一估值时点基金净资产。该指标可以包含股票、债券、现金等资产类别，但持仓披露不完整时不能假设各项已覆盖全部净资产。"
        },
        {
            "type": "formula",
            "latex": "w_{i,t}^{equity}=\\frac{MV_{i,t}}{\\sum_{j\\in Equity}MV_{j,t}}",
            "explanation": "分母只包含股票资产，适合比较股票篮子内部权重。若 ETF 还持有现金、债券或其他资产，该权重与净资产权重不会相同。"
        },
        {
            "type": "formula",
            "latex": "E_{i,t}=MV_{i,t}+N_{i,t}\\Delta_{i,t}",
            "explanation": "这是用于风险敞口分析的简化表达。Nᵢ,ₜ 是衍生品名义金额，Δᵢ,ₜ 是对应风险敏感度；期货、期权、互换的敞口计算需按合约乘数、方向、标的和风险参数分别处理。衍生品公允价值与名义金额不是同一个概念，不能把两者重复计入资产市值。"
        },
        {
            "type": "paragraph",
            "text": "现金、结算备付金、应收股利、应收申购款、其他资产和负债会影响净资产口径。用基金净资产作分母时，应先核对基金报告中的资产负债表和净资产数据；若只拿到股票持仓明细，股票权重合计低于 100% 并不自动代表数据错误，也可能是现金及其他项目未展示。反过来，若使用总资产作为分母，也不能把结果称为净资产权重。"
        },
        {
            "type": "paragraph",
            "text": "比较 ETF 与指数时，必须明确比较的是 NAV 权重、股票篮子归一化权重还是风险敞口权重。若基金持有 1% 现金而指数没有现金，按净资产口径比较时应将 CASH 作为 ETF 组合的一项、在基准组合中赋予 0 权重；若要比较纯股票复制质量，则先把 ETF 股票持仓重新归一化，再与指数股票权重比较，并单独报告现金比例。"
        },
        {
            "type": "heading",
            "text": "九、持仓披露与 PIT：报告日不等于可用日"
        },
        {
            "type": "paragraph",
            "text": "基金定期报告中的 report_date 表示持仓所对应的资产时点；disclosure_date 表示该信息对市场公开的日期。二者通常不同。回测在某个决策日只能使用当时已经公开的信息，即 disclosure_date 不晚于决策日的数据。把 9 月末持仓当成 9 月末当天就已知，会产生前视偏差。"
        },
        {
            "type": "table",
            "headers": [
                "字段",
                "定义",
                "时间与质量要求"
            ],
            "rows": [
                [
                    "report_date",
                    "持仓快照对应的资产日期",
                    "不能代替信息公开日期"
                ],
                [
                    "disclosure_date",
                    "公告或报告实际公开日期",
                    "PIT 筛选的核心时间字段"
                ],
                [
                    "valuation_date",
                    "市值和基金净资产采用的估值日期",
                    "应与价格、数量和 NAV 对齐"
                ],
                [
                    "security_id / asset_type",
                    "证券标识和资产类别",
                    "股票、现金、债券、期货等分类清楚"
                ],
                [
                    "quantity / price / market_value",
                    "持有数量、估值价格和市值",
                    "单位、币种、估值规则一致"
                ],
                [
                    "net_assets / total_assets / liabilities",
                    "基金净资产、总资产和负债",
                    "保留原始报表口径，核对勾稽关系"
                ],
                [
                    "source / source_version",
                    "公告来源、文件版本和抓取时间",
                    "支持追溯、修订和历史重算"
                ]
            ]
        },
        {
            "type": "paragraph",
            "text": "若基金报告后来更正，研究库不应简单覆盖旧值。应保留原始披露版本、修订披露时间和更正原因，使研究人员能够回答“当时市场实际能看到什么”。对每日估算持仓、盘中申赎清单和季度定期报告持仓，也要分别标记数据类型；估算值不能冒充正式披露的实际持仓。"
        },
        {
            "type": "heading",
            "text": "十、从持仓快照计算偏离：字段、公式和程序"
        },
        {
            "type": "paragraph",
            "text": "建议先以基金净资产为分母计算每项资产的 NAV 权重，再明确是否把现金、其他资产纳入组合；随后与同一时点有效的指数权重进行比较。主动偏离可写为 dᵢ = wᵢᴱᵀᶠ − wᵢᴵⁿᵈᵉˣ；若两个权重向量均覆盖完整组合且合计为 1，可用主动份额衡量组合与基准的整体差异。主动份额不是跟踪误差，不能替代收益序列分析。"
        },
        {
            "type": "formula",
            "latex": "d_{i,t}=w_{i,t}^{ETF}-w_{i,t}^{Index},\\qquad AS_t=\\frac{1}{2}\\sum_i|d_{i,t}|",
            "explanation": "dᵢ,ₜ 是单项资产主动权重偏离，ASₜ 是主动份额。计算时 ETF 和指数必须采用一致的证券范围、权重分母与日期；若 ETF 组合包含现金，应在基准权重向量中显式加入权重为 0 的现金项，或先归一化股票篮子并单独报告现金。"
        },
        {
            "type": "code",
            "language": "python",
            "title": "ETF 净资产权重、主动份额与 PIT 数据筛选",
            "content": "from math import isclose, sqrt\nfrom statistics import stdev\n\ndef nav_weights(rows, net_assets):\n    if net_assets <= 0:\n        raise ValueError(\"基金净资产必须大于零\")\n    result = {}\n    for row in rows:\n        asset_id = row[\"asset_id\"]\n        market_value = float(row[\"market_value\"])\n        if not asset_id or asset_id in result:\n            raise ValueError(\"资产标识缺失或重复\")\n        if market_value < 0:\n            raise ValueError(f\"{asset_id}: 资产市值不能为负\")\n        result[asset_id] = market_value / net_assets\n    if not isclose(sum(result.values()), 1.0, abs_tol=1e-8):\n        raise ValueError(\"示例要求完整资产项目与净资产口径勾稽\")\n    return result\n\ndef active_share(etf_weights, index_weights):\n    if not isclose(sum(etf_weights.values()), 1.0, abs_tol=1e-8):\n        raise ValueError(\"ETF 权重必须覆盖完整组合并合计为 1\")\n    if not isclose(sum(index_weights.values()), 1.0, abs_tol=1e-8):\n        raise ValueError(\"基准权重必须合计为 1\")\n    securities = set(etf_weights) | set(index_weights)\n    return 0.5 * sum(\n        abs(etf_weights.get(code, 0.0) - index_weights.get(code, 0.0))\n        for code in securities\n    )\n\ndef disclosed_asof(rows, decision_date):\n    # 日期统一为 YYYY-MM-DD；只返回决策时点已经公开的数据。\n    return [row for row in rows if row[\"disclosure_date\"] <= decision_date]\n\ndef annualized_tracking_error(etf_returns, index_returns, periods_per_year=252):\n    if len(etf_returns) != len(index_returns) or len(etf_returns) < 2:\n        raise ValueError(\"两组收益必须等长且至少包含两个观察值\")\n    active = [a - b for a, b in zip(etf_returns, index_returns)]\n    return stdev(active) * sqrt(periods_per_year)\n\nif __name__ == \"__main__\":\n    rows = [\n        {\"asset_id\": \"AAA\", \"market_value\": 490.0},\n        {\"asset_id\": \"BBB\", \"market_value\": 300.0},\n        {\"asset_id\": \"CCC\", \"market_value\": 200.0},\n        {\"asset_id\": \"CASH\", \"market_value\": 10.0},\n    ]\n    etf = nav_weights(rows, net_assets=1000.0)\n    benchmark = {\"AAA\": 0.50, \"BBB\": 0.30, \"CCC\": 0.20, \"CASH\": 0.0}\n    assert isclose(etf[\"AAA\"], 0.49, abs_tol=1e-10)\n    assert isclose(active_share(etf, benchmark), 0.01, abs_tol=1e-10)\n    published = [{\"report_date\": \"2026-09-30\", \"disclosure_date\": \"2026-10-25\"}]\n    assert disclosed_asof(published, \"2026-10-24\") == []\n    assert len(disclosed_asof(published, \"2026-10-25\")) == 1\n    te = annualized_tracking_error([0.01, -0.01, 0.02], [0.009, -0.012, 0.018])\n    assert te >= 0\n    print(etf, active_share(etf, benchmark), te)"
        },
        {
            "type": "paragraph",
            "text": "示例代码假设输入持仓覆盖了完整净资产项目，且资产市值合计与净资产勾稽；真实基金报告可能存在负债、应收项目和其他资产，需要先按原始报表重建 NAV，再决定哪些项目进入组合权重。对于股指期货等衍生品，应另建名义敞口表，不要把名义金额当成会计市值填入 market_value。"
        },
        {
            "type": "heading",
            "text": "十一、ETF 持仓与跟踪分析的测试规范"
        },
        {
            "type": "list",
            "items": [
                "分母测试：相同持仓数据分别按 NAV 和股票资产合计计算，结果应不同且字段名称必须明确。",
                "净资产勾稽：总资产减负债应与基金净资产在容差范围内一致；不一致时禁止发布权重结果。",
                "现金测试：加入现金项目后，NAV 权重应正确反映现金占比；股票篮子权重则应按股票资产合计重新归一化。",
                "重复证券测试：同一基金、估值日、资产类别下出现重复记录时，必须按明确规则聚合或报错，不能无声覆盖。",
                "PIT 测试：披露日之后才能使用该持仓；决策日早于披露日时，查询结果必须排除该快照。",
                "衍生品测试：公允价值和名义金额必须分开存储；风险敞口计算应记录方向、乘数和 Delta 等参数。",
                "主动份额测试：ETF 与基准权重均完整且合计为 1 时，主动份额应位于 0 至 1；完全相同组合的主动份额应为 0。",
                "跟踪误差测试：两组收益必须使用同一交易日历、同一频率和一致的分红/全收益口径；缺失交易日不能直接按 0 收益填充。",
                "版本测试：同一报告的原始版本和更正版本均应可追溯，历史决策只能使用当时已公开版本。"
            ]
        },
        {
            "type": "callout",
            "title": "本节最重要的结论",
            "content": "指数规则决定基准组合长什么样，ETF 的复制与交易管理决定基金实际持有什么，费用和执行摩擦决定投资者最终获得怎样的跟踪结果。分析 ETF 必须把这三层分开，再用同一时点、同一分母和同一收益口径进行比较。"
        },
        {
            "type": "callout",
            "title": "ETF研究中最容易混淆的三件事",
            "content": "净资产权重、股票篮子权重和风险敞口权重不是同一个指标；持仓报告日不等于市场可获得信息的披露日；主动份额衡量持仓结构差异，跟踪误差衡量收益偏离的波动。比较前必须统一分母、资产范围、日期和收益口径。"
        },
        {
            "type": "practice",
            "title": "练习：核对一只 ETF 的实际持仓",
            "description": "某 ETF 净资产为 1,000 亿元，持有三只股票市值分别为 490、300、200 亿元，现金为 10 亿元。基准权重为 50%、30%、20%。计算 NAV 权重、现金比例、主动偏离和主动份额；再假设持仓报告日为 9 月 30 日、披露日为 10 月 25 日，判断 10 月 24 日的回测是否可以使用这份持仓。",
            "starterCode": "from math import isclose, sqrt\nfrom statistics import stdev\n\ndef nav_weights(rows, net_assets):\n    if net_assets <= 0:\n        raise ValueError(\"基金净资产必须大于零\")\n    result = {}\n    for row in rows:\n        asset_id = row[\"asset_id\"]\n        market_value = float(row[\"market_value\"])\n        if not asset_id or asset_id in result:\n            raise ValueError(\"资产标识缺失或重复\")\n        if market_value < 0:\n            raise ValueError(f\"{asset_id}: 资产市值不能为负\")\n        result[asset_id] = market_value / net_assets\n    if not isclose(sum(result.values()), 1.0, abs_tol=1e-8):\n        raise ValueError(\"示例要求完整资产项目与净资产口径勾稽\")\n    return result\n\ndef active_share(etf_weights, index_weights):\n    if not isclose(sum(etf_weights.values()), 1.0, abs_tol=1e-8):\n        raise ValueError(\"ETF 权重必须覆盖完整组合并合计为 1\")\n    if not isclose(sum(index_weights.values()), 1.0, abs_tol=1e-8):\n        raise ValueError(\"基准权重必须合计为 1\")\n    securities = set(etf_weights) | set(index_weights)\n    return 0.5 * sum(\n        abs(etf_weights.get(code, 0.0) - index_weights.get(code, 0.0))\n        for code in securities\n    )\n\ndef disclosed_asof(rows, decision_date):\n    # 日期统一为 YYYY-MM-DD；只返回决策时点已经公开的数据。\n    return [row for row in rows if row[\"disclosure_date\"] <= decision_date]\n\ndef annualized_tracking_error(etf_returns, index_returns, periods_per_year=252):\n    if len(etf_returns) != len(index_returns) or len(etf_returns) < 2:\n        raise ValueError(\"两组收益必须等长且至少包含两个观察值\")\n    active = [a - b for a, b in zip(etf_returns, index_returns)]\n    return stdev(active) * sqrt(periods_per_year)\n\nif __name__ == \"__main__\":\n    rows = [\n        {\"asset_id\": \"AAA\", \"market_value\": 490.0},\n        {\"asset_id\": \"BBB\", \"market_value\": 300.0},\n        {\"asset_id\": \"CCC\", \"market_value\": 200.0},\n        {\"asset_id\": \"CASH\", \"market_value\": 10.0},\n    ]\n    etf = nav_weights(rows, net_assets=1000.0)\n    benchmark = {\"AAA\": 0.50, \"BBB\": 0.30, \"CCC\": 0.20, \"CASH\": 0.0}\n    assert isclose(etf[\"AAA\"], 0.49, abs_tol=1e-10)\n    assert isclose(active_share(etf, benchmark), 0.01, abs_tol=1e-10)\n    published = [{\"report_date\": \"2026-09-30\", \"disclosure_date\": \"2026-10-25\"}]\n    assert disclosed_asof(published, \"2026-10-24\") == []\n    assert len(disclosed_asof(published, \"2026-10-25\")) == 1\n    te = annualized_tracking_error([0.01, -0.01, 0.02], [0.009, -0.012, 0.018])\n    assert te >= 0\n    print(etf, active_share(etf, benchmark), te)"
        }
    ]
};
export default sq_21_03;
