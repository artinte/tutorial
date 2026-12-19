/* STOCK QUANT · CHAPTER 16 · SECTION 16.3 */
export const sq_16_03 = {
        "id": "planned-16-3",
        "title": "PS、EV/EBITDA 与其他指标",
        "status": "published",
        "topics": [
            {
                "number": "16.3.1",
                "title": "市销率 PS"
            },
            {
                "number": "16.3.2",
                "title": "EV/EBITDA 与 EV/Sales"
            },
            {
                "number": "16.3.3",
                "title": "PEG 与成长性匹配"
            },
            {
                "number": "16.3.4",
                "title": "不同指标的适用边界"
            }
        ],
        "outcomes": [
            "能够准确解释PS、EV/EBITDA 与其他指标涉及的核心概念，并说明其适用边界。",
            "能够围绕市销率 PS、EV/EBITDA 与 EV/Sales、PEG 与成长性匹配开展基础分析，并说明判断所依据的信息。",
            "能够将本节知识应用到股票研究或量化研究库的相关模块。"
        ],
        "content": [
                {
                        "type": "heading",
                        "text": "一、市销率PS"
                },
                {
                        "type": "paragraph",
                        "text": "PS等于股权市值除以营业收入，适用于利润暂时较低、利润率仍在爬坡或阶段性投入较大的企业。PS忽略毛利率、费用率、资本开支和营运资本需求。同样的收入倍数，低毛利且持续烧钱的公司未必比高毛利企业便宜。"
                },
                {
                        "type": "formula",
                        "latex": "PS=MarketCapitalization/Revenue_{TTM}",
                        "explanation": "常见TTM市销率。营业收入须使用一致合并范围，订单额和合同额不能替代收入。"
                },
                {
                        "type": "heading",
                        "text": "二、EV/EBITDA与EV/Sales"
                },
                {
                        "type": "paragraph",
                        "text": "EV/EBITDA把企业价值与息税折旧摊销前利润比较，适合观察资本结构不同企业的经营盈利倍数，但对资本开支差异大的企业需谨慎。EV/Sales用于利润暂低或扩张期企业，但必须结合未来利润率和现金流路径。"
                },
                {
                        "type": "formula",
                        "latex": "EV/EBITDA=EnterpriseValue/EBITDA",
                        "explanation": "EV与EBITDA必须在债务、租赁、少数股东权益和利润归属上保持一致。"
                },
                {
                        "type": "heading",
                        "text": "三、PEG与成长匹配"
                },
                {
                        "type": "paragraph",
                        "text": "PEG常用PE除以预期盈利增长率，把估值倍数与增长预期联系起来。它高度依赖增长预测，不同平台可能使用未来一年或多年复合增速。低基数、并购并表和周期反弹会使增长率失真；增长也不等于价值创造，还要考虑资本回报和再投资需求。"
                },
                {
                        "type": "formula",
                        "latex": "PEG=PE/ExpectedEarningsGrowthRate",
                        "explanation": "若PE为20倍、预期增长率20%，按百分数数值计算PEG为1.0；增长率单位必须统一。"
                },
                {
                        "type": "heading",
                        "text": "四、指标适用边界"
                },
                {
                        "type": "table",
                        "headers": [
                                "指标",
                                "适合观察",
                                "主要局限"
                        ],
                        "rows": [
                                [
                                        "PE",
                                        "稳定正利润企业",
                                        "周期峰值、亏损和一次性收益"
                                ],
                                [
                                        "PB",
                                        "资产与资本回报重要行业",
                                        "无形资产和账面资产质量"
                                ],
                                [
                                        "PS",
                                        "利润暂低但收入可观察企业",
                                        "忽略利润率和资本需求"
                                ],
                                [
                                        "EV/EBITDA",
                                        "资本结构不同的经营企业",
                                        "忽略资本开支和营运资本"
                                ],
                                [
                                        "PEG",
                                        "盈利增长相对可预测企业",
                                        "增长预测误差和低基数"
                                ]
                        ]
                },
                {
                        "type": "practice",
                        "title": "本节实践",
                        "content": "对一家扩张期制造企业计算PE、PS和EV/EBITDA，讨论利润率提升或资本开支增加时各指标的解释差异。"
                }
        ]
    };
export default sq_16_03;
