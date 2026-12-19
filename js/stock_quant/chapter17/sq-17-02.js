/* STOCK QUANT · CHAPTER 17 · SECTION 17.2 */
export const sq_17_02 = {
        "id": "planned-17-2",
        "title": "自由现金流折现模型",
        "status": "published",
        "topics": [
            {
                "number": "17.2.1",
                "title": "FCFF 与 FCFE"
            },
            {
                "number": "17.2.2",
                "title": "预测期现金流构建"
            },
            {
                "number": "17.2.3",
                "title": "WACC、终值与折现"
            },
            {
                "number": "17.2.4",
                "title": "企业价值到股权价值的转换"
            }
        ],
        "outcomes": [
            "能够准确解释自由现金流折现模型涉及的核心概念，并说明其适用边界。",
            "能够围绕FCFF 与 FCFE、预测期现金流构建、WACC、终值与折现开展基础分析，并说明判断所依据的信息。",
            "能够将本节知识应用到股票研究或量化研究库的相关模块。"
        ],
        "content": [
                {
                        "type": "heading",
                        "text": "一、FCFF与FCFE"
                },
                {
                        "type": "paragraph",
                        "text": "FCFF是支付经营成本、税款和必要再投资后，可供债权人和股东共同分享的现金流；FCFE则进一步考虑净借款后归属于股东。FCFF用WACC折现得到企业价值，再扣除净债务等项目得到股权价值；FCFE用股权成本折现直接得到股权价值。"
                },
                {
                        "type": "formula",
                        "latex": "FCFF=EBIT(1-T)+D\\&A-CapEx-\\Delta NWC",
                        "explanation": "常见FCFF形式。ΔNWC为经营性营运资本增加额，增加通常占用现金。"
                },
                {
                        "type": "formula",
                        "latex": "FCFE=NetIncome+D\\&A-CapEx-\\Delta NWC+NetBorrowing",
                        "explanation": "常见FCFE形式。净借款为新增借款减偿还本金，利息已体现在净利润中。"
                },
                {
                        "type": "heading",
                        "text": "二、预测期现金流构建"
                },
                {
                        "type": "paragraph",
                        "text": "现金流预测从经营驱动因素出发：收入和利润率决定税后经营利润；折旧摊销要与固定资产和资本开支计划匹配；资本开支维持或扩张经营能力；营运资本变化反映应收、存货和应付对现金的占用。高增长企业若持续大量资本开支，利润增长不一定转化为自由现金流。"
                },
                {
                        "type": "heading",
                        "text": "三、WACC与折现"
                },
                {
                        "type": "paragraph",
                        "text": "FCFF使用WACC折现，FCFE使用股权成本折现。折现率要与现金流币种、名义/实际口径和风险匹配。若未来资本结构显著变化，可采用阶段性资本成本，而不是机械使用一个固定WACC。"
                },
                {
                        "type": "formula",
                        "latex": "EV=\\sum_{t=1}^{N}\\frac{FCFF_t}{(1+WACC)^t}+\\frac{TV_N}{(1+WACC)^N}",
                        "explanation": "FCFF折现得到企业价值。随后需调整净债务、少数股东权益和非经营性资产得到股权价值。"
                },
                {
                        "type": "heading",
                        "text": "四、终值与常见错误"
                },
                {
                        "type": "paragraph",
                        "text": "终值代表显性预测期之后的持续经营价值，通常占DCF估值较大比例。稳定期增长率、利润率、再投资率和资本回报应相互一致。常见错误包括把净利润直接当FCFF、FCFF用股权成本折现、终值增长率过高、折旧与资本开支不匹配，以及EV转股权价值时重复扣减债务。"
                },
                {
                        "type": "practice",
                        "title": "本节实践",
                        "content": "选择一家制造企业，基于未来五年收入、利润率、折旧、资本开支和营运资本假设计算FCFF，并说明WACC、终值和EV转股权价值的每一步口径。"
                }
        ]
    };
export default sq_17_02;
