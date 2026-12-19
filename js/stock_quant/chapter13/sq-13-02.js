/* STOCK QUANT · 13.2 · 成长能力与经营效率 */
export const sq_13_02 = {
    "id": "stock-quant-13-2",
    "title": "成长能力与经营效率",
    "description": "分析收入利润增长、资产周转、应收账款、存货和现金转换周期，结合真实公司案例识别增长来源、基数效应和经营效率变化。",
    "status": "published",
    "topics": [
        {
            "number": "13.2.1",
            "title": "营业收入、归母净利润与扣非净利润增速"
        },
        {
            "number": "13.2.2",
            "title": "总资产周转率、应收账款周转率与回款效率"
        },
        {
            "number": "13.2.3",
            "title": "存货周转率、存货周转天数与现金转换周期"
        },
        {
            "number": "13.2.4",
            "title": "增长质量、同比基数与季度波动"
        }
    ],
    "outcomes": [
        "能够计算同比、环比、复合增长率及收入、归母和扣非利润增速。",
        "能够正确计算周转率、周转天数和现金转换周期，并处理季节性与平均余额问题。",
        "能够结合宁德时代案例拆分销量、收入、价格、产品结构和利润变化。",
        "能够构建季度数据、增长质量指标和前视偏差控制字段。"
    ],
    "sourceArticles": [
        "financial_metrics.html"
    ],
    "objectives": [
        "能够计算同比、环比、复合增长率及收入、归母和扣非利润增速。",
        "能够正确计算周转率、周转天数和现金转换周期，并处理季节性与平均余额问题。",
        "能够结合宁德时代案例拆分销量、收入、价格、产品结构和利润变化。",
        "能够构建季度数据、增长质量指标和前视偏差控制字段。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "成长能力与经营效率：两个不同的问题"
        },
        {
            "type": "paragraph",
            "text": "成长能力关注企业规模和盈利结果是否扩大；经营效率关注企业为实现收入增长占用了多少资产、资金和营运资本。收入增长很快但应收账款、存货和资本占用增长更快，可能意味着增长需要大量资金支持，质量和可持续性需要进一步核实。"
        },
        {
            "type": "heading",
            "text": "什么是收入增长率？"
        },
        {
            "type": "paragraph",
            "text": "收入增长率主要用来判断公司的业务规模变化。"
        },
        {
            "type": "callout",
            "title": "收入增长率 = （本期收入 − 上期收入）÷ 上期收入",
            "content": "收入增长率 = （本期收入 − 上期收入）÷ 上期收入"
        },
        {
            "type": "paragraph",
            "text": "如果收入从 100 亿元增长到 120 亿元， 那么收入增长率就是 20%。"
        },
        {
            "type": "paragraph",
            "text": "对成长型企业来说， 收入增长是非常重要的观察指标。"
        },
        {
            "type": "paragraph",
            "text": "但需要注意： 收入增长不等于利润增长。"
        },
        {
            "type": "paragraph",
            "text": "如果公司为了扩大市场不断降价， 收入可能增长， 但利润率可能下降。"
        },
        {
            "type": "heading",
            "text": "什么是净利润增长率？"
        },
        {
            "type": "paragraph",
            "text": "净利润增长率用来观察公司最终盈利的变化速度。"
        },
        {
            "type": "paragraph",
            "text": "研究公司时， 可以把收入增长和净利润增长放在一起观察。"
        },
        {
            "type": "paragraph",
            "text": "因此，增长率最好不要只看一个数字， 而应该同时观察收入、利润和利润率。"
        },
        {
            "type": "heading",
            "text": "什么是应收账款周转率？"
        },
        {
            "type": "paragraph",
            "text": "应收账款周转率主要用于观察： 公司收回客户欠款的效率。"
        },
        {
            "type": "paragraph",
            "text": "如果公司的销售增长很快， 但客户迟迟不付款， 应收账款就可能不断增加。"
        },
        {
            "type": "paragraph",
            "text": "因此，应收账款相关指标可以帮助我们进一步判断： 销售收入背后的回款情况是否健康。"
        },
        {
            "type": "callout",
            "title": "收入增长 + 应收账款增长 + 经营现金流",
            "content": "三者应该放在一起观察。"
        },
        {
            "type": "paragraph",
            "text": "需要注意的是， 不同行业的信用政策不同， 周转率也会有很大差异。"
        },
        {
            "type": "heading",
            "text": "什么是存货周转率？"
        },
        {
            "type": "paragraph",
            "text": "存货周转率主要反映公司销售和消化库存的效率。"
        },
        {
            "type": "paragraph",
            "text": "对制造业、零售业和消费品行业来说， 这个指标尤其值得关注。"
        },
        {
            "type": "paragraph",
            "text": "如果存货不断增加， 但销售没有同步增长， 可能意味着产品销售压力增加。"
        },
        {
            "type": "paragraph",
            "text": "当然，企业在扩大产能、 为旺季备货或者应对供应链变化时， 存货增加也可能是正常经营行为。"
        },
        {
            "type": "callout",
            "title": "存货增加本身不是问题， 关键是存货为什么增加，以及最终能不能卖出去。",
            "content": "存货增加本身不是问题， 关键是存货为什么增加，以及最终能不能卖出去。"
        },
        {
            "type": "heading",
            "text": "什么是总资产周转率？"
        },
        {
            "type": "paragraph",
            "text": "总资产周转率主要观察： 公司利用资产创造收入的效率。"
        },
        {
            "type": "paragraph",
            "text": "简化理解："
        },
        {
            "type": "callout",
            "title": "总资产周转率 ≈ 营业收入 ÷ 平均总资产",
            "content": "总资产周转率 ≈ 营业收入 ÷ 平均总资产"
        },
        {
            "type": "paragraph",
            "text": "如果一家企业拥有大量资产， 但收入规模并不高， 资产使用效率可能相对较低。"
        },
        {
            "type": "paragraph",
            "text": "而轻资产企业通常可能拥有更高的资产周转效率。"
        },
        {
            "type": "paragraph",
            "text": "因此，资产周转率同样需要结合商业模式和行业特点判断。"
        },
        {
            "type": "heading",
            "text": "周转率与周转天数的计算口径"
        },
        {
            "type": "paragraph",
            "text": "应收账款周转率通常以营业收入 ÷ 平均应收账款计算；存货周转率通常以营业成本 ÷ 平均存货计算；总资产周转率通常以营业收入 ÷ 平均总资产计算。平均余额优先使用期初与期末平均值；若存在明显季节性，宜使用月度或季度平均余额。"
        },
        {
            "type": "callout",
            "title": "周转天数的常用换算",
            "content": "应收账款周转天数 ≈ 期间天数 ÷ 应收账款周转率；存货周转天数 ≈ 期间天数 ÷ 存货周转率。分子期间必须与周转率计算期间一致，例如年度数据通常使用 365 天，季度数据不能直接套用年度天数。"
        },
        {
            "type": "heading",
            "text": "现金转换周期：经营资金被占用多久"
        },
        {
            "type": "paragraph",
            "text": "现金转换周期（CCC）通常等于存货周转天数 + 应收账款周转天数 − 应付账款周转天数。它描述企业从采购、生产和销售到收回现金的经营资金占用时间。周期缩短通常有利于释放营运资金，但过度压缩库存可能造成缺货，过度延长供应商账期也可能损害供应链关系。"
        },
        {
            "type": "paragraph",
            "text": "例如存货周转 70 天、应收账款周转 45 天、应付账款周转 50 天，现金转换周期约为 65 天。该数值应与公司历史和同行比较，不能脱离行业结算模式作绝对判断。"
        },
        {
            "type": "heading",
            "text": "增长质量：收入、利润与资源占用是否匹配"
        },
        {
            "type": "paragraph",
            "text": "分析收入增长时，应同时观察归母净利润和扣非归母净利润。归母净利润包含归属于母公司股东的全部损益，扣非净利润剔除按规则认定的非经常性损益，更适合辅助判断经常性盈利变化，但扣非口径也不意味着所有剩余项目都具有完全可持续性。"
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "收入增长而利润不增长：检查降价、产品结构、原材料成本和期间费用。",
                "利润增长快于收入：检查毛利率改善、费用率下降、税率变化和一次性收益。",
                "收入增长但应收账款增速更快：检查信用政策、客户回款和合同结算。",
                "收入增长但存货和合同资产异常累积：检查需求真实性、交付验收和减值风险。",
                "增长依赖并购或新增产能：区分内生增长、并表增长与资本投入带来的增长。"
            ]
        },
        {
            "type": "heading",
            "text": "同比基数、季度波动与季节性"
        },
        {
            "type": "paragraph",
            "text": "同比增长率 =（本期数值 ÷ 上年同期数值 − 1）× 100%。当上年同期基数很低、亏损转盈、发生并表或会计口径变化时，增速容易被放大或失真。应同时查看绝对金额、环比变化、过去三至五年趋势和季度分布；对季节性行业优先进行同季度比较。"
        },
        {
            "type": "callout",
            "title": "研究结论不能只写“高增长”",
            "content": "应说明增长来自销量、价格、产品结构、市场份额、并购还是低基数，并判断增长是否伴随利润率、回款、库存和资本占用的同步改善。"
        },
        {
            "type": "heading",
            "text": "一、增长率公式：同比、环比、累计与复合增长"
        },
        {
            "type": "paragraph",
            "text": "同比增长率 =（本期数值 ÷ 上年同期数值 − 1）×100%；环比增长率 =（本期数值 ÷ 上期数值 − 1）×100%。季度报告中的“本报告期”与“年初至报告期末累计”是不同口径：例如三季报可能同时披露第三季度单季和前三季度累计，不能把累计值误当成单季值。"
        },
        {
            "type": "paragraph",
            "text": "多年复合增长率 CAGR =（期末值 ÷ 期初值）^(1/n) − 1，其中n为完整年度数。CAGR适合概括长期趋势，但会掩盖中间年份的波动；若期初或期末为零、负数或跨越亏损转盈，CAGR通常不适用，应改用绝对金额、分阶段增长或其他指标。"
        },
        {
            "type": "callout",
            "title": "同比数据的两个陷阱",
            "content": "上年基数异常低会产生很高增速；上年同期亏损、本期转盈时，常规百分比增速可能没有经济意义。此时同时展示本期金额、上年同期金额、绝对变化额和利润率变化。"
        },
        {
            "type": "heading",
            "text": "二、收入增长、利润增长和每股指标不能混为一谈"
        },
        {
            "type": "paragraph",
            "text": "收入增长反映业务规模变化；归母净利润增长反映归属于母公司股东的最终利润变化；扣非归母净利润增长用于观察剔除规则认定的非经常性损益后的利润变化。EPS还受到股本变化影响，利润增长而每股收益不增长，可能与增发、可转债转股或股权激励摊薄有关。"
        },
        {
            "type": "paragraph",
            "text": "扣非净利润并不等于“绝对经常性利润”。部分经济上可能重复发生的政府补助、投资收益或公允价值变动，在会计分类上仍可能属于非经常性损益；研究时要阅读扣非明细，判断业务性质和持续性。"
        },
        {
            "type": "heading",
            "text": "三、周转率的分子、分母与期间匹配"
        },
        {
            "type": "paragraph",
            "text": "总资产周转率 = 营业收入 ÷ 平均总资产；应收账款周转率常用营业收入 ÷ 平均应收账款；存货周转率 = 营业成本 ÷ 平均存货；应付账款周转率常用营业成本或采购额 ÷ 平均应付账款。应收账款周转率若使用营业收入，需注意收入可能包含现金销售、税额口径及合同结算差异；采购额通常不直接披露，使用营业成本是近似替代，应在指标定义中标记。"
        },
        {
            "type": "paragraph",
            "text": "平均余额简单口径 =（期初余额 + 期末余额）÷2。对于季节性强、年内并购或资产快速扩张的企业，建议使用月均或季度均余额；若只用年初和年末两个时点，可能无法代表全年实际占用水平。季度周转率必须明确年化方式，不能把单季收入直接除以期末资产后与年度周转率比较。"
        },
        {
            "type": "heading",
            "text": "四、现金转换周期：拆开库存、回款和供应商账期"
        },
        {
            "type": "paragraph",
            "text": "存货周转天数 DIO = 期间天数 ÷ 存货周转率；应收账款周转天数 DSO = 期间天数 ÷ 应收账款周转率；应付账款周转天数 DPO = 期间天数 ÷ 应付账款周转率。现金转换周期 CCC = DIO + DSO − DPO。期间天数、流量期间和平均余额必须匹配。"
        },
        {
            "type": "paragraph",
            "text": "CCC下降不必然代表经营改善。公司可能通过压低库存导致缺货，通过延长供应商账期把资金压力转移给供应链，或通过保理、票据等安排改变应收应付结构。要同时观察交付能力、缺货率、供应商关系、票据余额和现金支付。"
        },
        {
            "type": "heading",
            "text": "五、真实案例：宁德时代 2024 年收入下降但利润增长"
        },
        {
            "type": "paragraph",
            "text": "宁德时代2024年年度报告摘要披露：营业收入约3,620.13亿元，同比下降9.70%；归母净利润约507.45亿元，同比增长15.01%；扣非归母净利润约449.93亿元，同比增长12.23%。同一年度报告披露锂离子电池销量475GWh，同比增长21.79%。"
        },
        {
            "type": "paragraph",
            "text": "这个案例说明销量增长不等于收入增长：当产品售价、产品结构、区域结构或结算价格发生变化时，销量增加仍可能伴随收入下降。利润增长也不能简单归因于销量，需要继续检查单位成本、原材料价格、产品组合、费用、减值和投资收益。案例分析应把销量、收入、毛利率、利润和现金流放在同一张时间序列中。"
        },
        {
            "type": "heading",
            "text": "六、增长质量的联动诊断"
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "收入增长快于应收账款增长：可能表示回款改善，但仍要检查账龄、票据、合同资产和客户集中度。",
                "应收账款增长显著快于收入：检查信用期变化、逾期款、客户资信、期后回款及收入确认条件。",
                "存货增长快于收入和销量：检查原材料备货、在产品、产成品库龄、订单覆盖、跌价准备和产能扩张。",
                "利润增长快于收入：拆分毛利率、费用率、投资收益、减值、所得税和少数股东损益。",
                "资产周转率下降：区分新产能尚未爬坡、并购并表、闲置资产和需求走弱。"
            ]
        },
        {
            "type": "heading",
            "text": "七、数据采集和计算实现"
        },
        {
            "type": "paragraph",
            "text": "增长分析至少需要季度单季值、年初至今累计值、上年同期值、年度值和公告日期。对A股季度报告，应保存原始累计数，再通过相邻累计数差分得到单季数；第一季度通常直接使用一季度累计值。若公司追溯调整或更正报表，应同时保留原始版本与更正版本，避免覆盖历史数据。"
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "字段：revenue、net_profit_parent、net_profit_ex_nonrecurring_parent、cost_of_revenue、accounts_receivable、notes_receivable、contract_assets、inventory、accounts_payable、total_assets。",
                "衍生字段：revenue_yoy、profit_yoy、adjusted_profit_yoy、asset_turnover、ar_turnover、inventory_turnover、DIO、DSO、DPO、CCC。",
                "质量标记：single_quarter_or_ytd、restated_flag、low_base_flag、negative_denominator_flag、seasonality_flag、acquisition_flag。",
                "验证：单季值之和应与年度累计值接近；分部收入之和应与合并收入勾稽；周转率应能从原始科目重新计算。"
            ]
        },
        {
            "type": "callout",
            "title": "量化筛选的建议",
            "content": "不要仅以“营收同比大于30%”筛选成长股。至少同时观察扣非利润增速、毛利率/净利率变化、应收和存货增速、经营现金流及股本变化，并对低基数、并购和季度季节性打标。"
        }
        {
            "type": "heading",
            "text": "八、计算契约：先定义期间，再计算增长率"
        },
        {
            "type": "paragraph",
            "text": "本节所有流量指标（营业收入、营业成本、净利润、扣非归母净利润）必须标记期间类型。A股定期报告常见字段同时包含本报告期单季数和年初至报告期末累计数；数据层应分别保存 reported_period_value 与 reported_ytd_value，不要只保存一个含义不明的 profit 或 revenue。季度单季值由同一报告版本、同一合并范围的累计值差分得到：Q1=Q1累计，Q2=H1累计−Q1累计，Q3=前三季度累计−H1累计，Q4=全年累计−前三季度累计。"
        },
        {
            "type": "formula",
            "latex": "X_{Q2}=X_{H1,YTD}-X_{Q1,YTD},\\quad X_{Q3}=X_{9M,YTD}-X_{H1,YTD},\\quad X_{Q4}=X_{FY,YTD}-X_{9M,YTD}",
            "explanation": "X 可以是收入、成本、利润或现金流量。差分前必须确认币种、单位、合并范围、会计政策和修订版本一致。若中报或年报更正，应按版本重建整条季度序列，不能把新版本累计值减去旧版本累计值。"
        },
        {
            "type": "paragraph",
            "text": "例如某公司2025年收入累计值分别为：一季度100亿元、半年230亿元、前三季度390亿元、全年560亿元。还原后四个单季收入分别为100、130、160、170亿元，四季之和应等于年度累计560亿元。该例为教学假设数据，不代表任何上市公司。"
        },
        {
            "type": "heading",
            "text": "九、同比、环比与TTM的分母规则"
        },
        {
            "type": "formula",
            "latex": "Growth_{YoY}=\\frac{X_t}{X_{t-4}}-1,\\qquad Growth_{QoQ}=\\frac{X_t}{X_{t-1}}-1",
            "explanation": "季度同比应比较同一季度的单季值；累计同比则比较相同累计期间，二者必须使用不同字段标识。季度环比受季节性影响较大，应与历史同季度、季节性规律结合解读。"
        },
        {
            "type": "formula",
            "latex": "TTM_t=\\sum_{k=0}^{3}X_{t-k}",
            "explanation": "TTM 是最近四个已完成单季度流量值之和，不是最近四份报告的累计值之和。计算时要求四个季度连续、口径一致、无重复季度；若期间存在会计差错更正，应使用同一可追溯版本规则重算。资产负债表余额是时点数，不应简单求和得到 TTM。"
        },
        {
            "type": "paragraph",
            "text": "若同比基期为零或负数，常规百分比增速不具有稳定经济含义；亏损转盈、盈转亏、低基数和大额一次性损益应单独打标。此时至少同时输出本期值、基期值、绝对变化额和状态码，不要把无定义的增速填成0，也不要把亏损转盈统一显示为几百个百分点的“增长”。"
        },
        {
            "type": "heading",
            "text": "十、周转指标的字段口径与期间匹配"
        },
        {
            "type": "table",
            "headers": [
                "指标/字段",
                "推荐计算口径",
                "必须保留的口径说明"
            ],
            "rows": [
                [
                    "revenue",
                    "利润表：营业收入",
                    "合并报表；单季或累计；币种与单位"
                ],
                [
                    "cost_of_revenue",
                    "利润表：营业成本",
                    "与收入采用同一报告期间"
                ],
                [
                    "accounts_receivable",
                    "应收账款及研究定义纳入的应收票据/合同资产",
                    "明确采用账面余额还是账面价值；不得跨版本混用"
                ],
                [
                    "inventory",
                    "资产负债表：存货",
                    "明确是否使用账面价值及减值准备口径"
                ],
                [
                    "accounts_payable",
                    "应付账款及研究定义纳入的应付票据",
                    "若使用采购额替代营业成本，必须标记采购额估算方法"
                ],
                [
                    "average_balance",
                    "(期初余额+期末余额)/2",
                    "季节性、并购或快速扩张时优先月均/季均余额"
                ],
                [
                    "period_days",
                    "实际报告期间自然日数",
                    "分子流量期间与周转天数期间一致"
                ]
            ]
        },
        {
            "type": "formula",
            "latex": "Turnover=\\frac{Flow_{period}}{AverageBalance_{period}},\\qquad Days=\\frac{PeriodDays}{Turnover}",
            "explanation": "应收周转率常以营业收入除以平均应收项目；存货周转率常以营业成本除以平均存货；应付周转率常以营业成本或采购额除以平均应付项目。不同研究供应商可能采用不同应收/应付范围，字段名必须带有口径版本，不能只存 ar_turnover 这样的无定义字段。"
        },
        {
            "type": "paragraph",
            "text": "季度周转率若直接使用单季流量除以季度平均余额，得到的是该季度周转次数；若要年化，可按365/本季度自然日数进行年化，但必须另存 annualized 标记。计算 DIO、DSO、DPO 时，应使用同一期间天数和相同期间的周转率。现金转换周期 CCC=DIO+DSO−DPO。金融企业、平台型企业以及合同结算结构特殊的行业，需要调整指标定义或标记为不适用。"
        },
        {
            "type": "heading",
            "text": "十一、异常值与缺失值处理：不让数据清洗掩盖经营事实"
        },
        {
            "type": "list",
            "ordered": false,
            "items": [
                "分母为0：返回空值并标记 ZERO_DENOMINATOR；不能写成0倍或无穷大参与排序。",
                "分母为负：同比百分比或周转率通常标记 NEGATIVE_BASE / NOT_MEANINGFUL，保留原始金额和绝对变化额。",
                "分子缺失：标记 MISSING_SOURCE，不得用0代替未披露数据。",
                "期初/期末余额缺失：不能悄悄改用期末余额；如确需近似，另建 estimated_average_balance 并记录估算方法。",
                "累计值倒退或单季差分异常：先检查更正公告、合并范围变化、会计重分类和数据供应商映射，不要直接截断为0。",
                "跨期口径变化：保留 restatement_flag、accounting_policy_change_flag 和 source_version，必要时重述历史序列。"
            ]
        },
        {
            "type": "heading",
            "text": "十二、Python参考实现与单元测试"
        },
        {
            "type": "paragraph",
            "text": "下面的实现把累计还原、同比、TTM和周转率拆成独立函数。它刻意返回状态信息，而不是用0填补无效结果；生产量化库还应把证券代码、报告期、公告时间、数据版本、币种、单位和来源写入计算结果的血缘记录。"
        },
        {
            "type": "code",
            "language": "python",
            "title": "累计值还原、TTM、增长率与周转指标",
            "content": "from math import isclose\\n\\n\\ndef derive_single_quarters(ytd_values, annual_value=None):\\n    \\\"\\\"\\\"输入 Q1/H1/9M 累计值，可选输入 FY 全年累计值。\\\"\\\"\\\"\\n    if len(ytd_values) != 3:\\n        raise ValueError(\\\"必须按顺序提供 Q1、H1、9M 累计值\\\")\\n    values = [float(x) for x in ytd_values]\\n    if any(x is None for x in values):\\n        raise ValueError(\\\"累计值缺失，不能还原单季\\\")\\n    q1, h1, m9 = values\\n    quarters = [q1, h1 - q1, m9 - h1]\\n    if annual_value is not None:\\n        quarters.append(float(annual_value) - m9)\\n    return quarters\\n\\n\\ndef growth_rate(current, base):\\n    if current is None or base is None:\\n        return None, \\\"MISSING_SOURCE\\\"\\n    if base == 0:\\n        return None, \\\"ZERO_BASE\\\"\\n    if base < 0:\\n        return None, \\\"NEGATIVE_BASE\\\"\\n    return current / base - 1.0, \\\"OK\\\"\\n\\n\\ndef ttm(last_four_single_quarters):\\n    if len(last_four_single_quarters) != 4:\\n        raise ValueError(\\\"TTM 必须由连续四个单季值组成\\\")\\n    if any(x is None for x in last_four_single_quarters):\\n        raise ValueError(\\\"TTM 存在缺失季度\\\")\\n    return sum(float(x) for x in last_four_single_quarters)\\n\\n\\ndef turnover(flow, opening_balance, closing_balance):\\n    if flow is None or opening_balance is None or closing_balance is None:\\n        return None, \\\"MISSING_SOURCE\\\"\\n    average = (float(opening_balance) + float(closing_balance)) / 2.0\\n    if average <= 0:\\n        return None, \\\"NON_POSITIVE_AVERAGE_BALANCE\\\"\\n    return float(flow) / average, \\\"OK\\\"\\n\\n\\ndef turnover_days(period_days, turnover_value):\\n    if turnover_value is None or turnover_value <= 0:\\n        return None, \\\"NON_POSITIVE_TURNOVER\\\"\\n    return period_days / turnover_value, \\\"OK\\\"\\n\\n\\n# 教学示例：全年收入 560 亿元，按累计报告还原四个单季。\\nquarters = derive_single_quarters([100, 230, 390], annual_value=560)\\nassert quarters == [100.0, 130.0, 160.0, 170.0]\\nassert isclose(sum(quarters), 560.0)\\nassert ttm(quarters) == 560.0\\nassert growth_rate(120, 100) == (0.2, \\\"OK\\\")\\nassert growth_rate(10, 0) == (None, \\\"ZERO_BASE\\\")\\nassert growth_rate(10, -5) == (None, \\\"NEGATIVE_BASE\\\")\\nrate, status = turnover(120, 40, 60)\\nassert status == \\\"OK\\\" and isclose(rate, 2.4)\\nassert isclose(turnover_days(180, 2.0)[0], 90.0)\\n"
        },
        {
            "type": "practice",
            "title": "练习：还原单季并判断增长率是否有效",
            "description": "某公司2025年营业收入累计值为Q1 100亿元、H1 230亿元、9M 390亿元、FY 560亿元；2024年对应单季收入为90、110、140、150亿元。请还原2025年四个单季收入，计算各季度同比，并说明若某季度上年同期为0或负数时应如何输出。再用营业成本和平均存货计算存货周转率与周转天数。",
            "starterCode": "ytd_2025 = [100, 230, 390]\\nfy_2025 = 560\\nprior_year_quarters = [90, 110, 140, 150]\\n\\n# TODO: 还原单季值、逐季计算同比，并处理无效基期。\\n"
        },
    ]
};
export default sq_13_02;
