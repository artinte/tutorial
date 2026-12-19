/* STOCK QUANT · CHAPTER 15 · SECTION 15.2 */
export const sq_15_02 = {
            "id": "planned-15-2",
            "title": "估值基础参数",
            "status": "published",
            "topics": [
                {
                    "number": "15.2.1",
                    "title": "股本、市值与企业价值"
                },
                {
                    "number": "15.2.2",
                    "title": "净利润、EBIT 与 EBITDA"
                },
                {
                    "number": "15.2.3",
                    "title": "股权成本与加权平均资本成本"
                },
                {
                    "number": "15.2.4",
                    "title": "永续增长率与资本回报率"
                }
            ],
            "outcomes": [
                "能够准确解释估值基础参数涉及的核心概念，并说明其适用边界。",
                "能够围绕股本、市值与企业价值、净利润、EBIT 与 EBITDA、股权成本与加权平均资本成本开展基础分析，并说明判断所依据的信息。",
                "能够将本节知识应用到股票研究或量化研究库的相关模块。"
            ],
            "content": [
                {
                        "type": "heading",
                        "text": "一、股本、市值与企业价值"
                },
                {
                        "type": "paragraph",
                        "text": "股权市值通常等于股价乘以对应股数。股数要区分总股本、流通股本、自由流通股本和稀释后股数。企业价值（EV）用于衡量经营资产对全部资本提供者的价值，常见口径为股权市值加有息债务、优先股和少数股东权益，再减去可扣除现金。"
                },
                {
                        "type": "formula",
                        "latex": "EV=EquityValue+Debt+PreferredStock+MinorityInterest-Cash",
                        "explanation": "企业价值常见近似公式。租赁负债是否计入债务、现金是否全部扣除，应按估值目的统一。"
                },
                {
                        "type": "heading",
                        "text": "二、净利润、EBIT与EBITDA"
                },
                {
                        "type": "paragraph",
                        "text": "净利润是扣除利息、税项及其他损益后的会计利润，需说明归母或合并口径。EBIT为息税前利润；EBITDA在EBIT基础上加回折旧和摊销，可用于观察资本结构前的经营盈利，但不是现金流，因为尚未扣除资本开支、营运资本投入和税款。"
                },
                {
                        "type": "formula",
                        "latex": "EBITDA=EBIT+Depreciation+Amortization",
                        "explanation": "常见EBITDA计算关系。若数据源披露调整后EBITDA，应核对其调整项目。"
                },
                {
                        "type": "heading",
                        "text": "三、股权成本与WACC"
                },
                {
                        "type": "paragraph",
                        "text": "股权成本是股东承担风险所要求的回报率；债务成本是企业融资成本，通常考虑利息税盾。WACC按股权和债务的市场价值权重计算，常用于折现企业自由现金流。无风险利率、风险溢价、贝塔、信用利差和资本结构都会影响折现率。"
                },
                {
                        "type": "formula",
                        "latex": "WACC=\\frac{E}{D+E}K_e+\\frac{D}{D+E}K_d(1-T)",
                        "explanation": "简化WACC公式。E、D为股权与债务价值，Ke为股权成本，Kd为税前债务成本，T为适用税率。"
                },
                {
                        "type": "heading",
                        "text": "四、永续增长率与资本回报"
                },
                {
                        "type": "paragraph",
                        "text": "DCF终值假设企业进入相对稳定的长期阶段。永续增长率应与长期经济增长和行业成熟度相容，不能长期高于企业所在经济体可持续增长能力。长期增长需要再投资，若资本回报率低，增长未必创造价值。"
                },
                {
                        "type": "formula",
                        "latex": "g=ReinvestmentRate\\times ROIC",
                        "explanation": "稳定状态下增长率、再投资率和投入资本回报率之间的简化关系。"
                },
                {
                        "type": "practice",
                        "title": "本节实践",
                        "content": "为一家上市公司建立估值参数表，列出股本、市值、债务、现金、少数股东权益、EBITDA、股权成本、债务成本、税率和长期增长率，并注明来源与口径。"
                }
        ]
        };
export default sq_15_02;
