/* STOCK QUANT · CHAPTER 16 · SECTION 16.2 */
export const sq_16_02 = {
        "id": "planned-16-2",
        "title": "市净率 PB 与股息率",
        "status": "published",
        "topics": [
            {
                "number": "16.2.1",
                "title": "PB 的定义与适用行业"
            },
            {
                "number": "16.2.2",
                "title": "ROE、PB 与长期估值关系"
            },
            {
                "number": "16.2.3",
                "title": "股息率与分红可持续性"
            },
            {
                "number": "16.2.4",
                "title": "银行、公用事业与高分红公司估值"
            }
        ],
        "outcomes": [
            "能够准确解释市净率 PB 与股息率涉及的核心概念，并说明其适用边界。",
            "能够围绕PB 的定义与适用行业、ROE、PB 与长期估值关系、股息率与分红可持续性开展基础分析，并说明判断所依据的信息。",
            "能够将本节知识应用到股票研究或量化研究库的相关模块。"
        ],
        "content": [
                {
                        "type": "heading",
                        "text": "一、PB的定义与适用行业"
                },
                {
                        "type": "paragraph",
                        "text": "市净率PB等于股权市值除以归属于母公司股东的净资产。PB适用于资产负债表对经营价值具有较强解释力的行业，如银行、保险和部分资产密集型企业。品牌、软件、研发和人力资本占比较高的轻资产公司，账面净资产可能低估经济资源，PB解释力较弱。"
                },
                {
                        "type": "formula",
                        "latex": "PB=MarketCapitalization/BookEquity",
                        "explanation": "PB基本形式。BookEquity通常使用归母权益；商誉、无形资产和资产重估需单独分析。"
                },
                {
                        "type": "heading",
                        "text": "二、ROE、PB与长期估值"
                },
                {
                        "type": "paragraph",
                        "text": "在简化稳定增长模型中，PB与ROE、股权成本和长期增长率相关。若长期ROE高于股权成本且增长可持续，PB可能高于1；若ROE长期低于股权成本，PB可能低于1。但实际估值还受到风险、资本结构、资产质量和监管约束影响。"
                },
                {
                        "type": "formula",
                        "latex": "PB\\approx\\frac{ROE-g}{K_e-g}",
                        "explanation": "稳定增长条件下的简化关系。ROE、g和Ke需采用一致的长期口径。"
                },
                {
                        "type": "heading",
                        "text": "三、股息率与分红可持续性"
                },
                {
                        "type": "paragraph",
                        "text": "股息率通常等于年度每股现金股息除以当前股价。历史股息率高不代表未来分红必然持续，应检查利润和经营现金流覆盖、资本开支、债务偿还、分红政策和行业周期。要区分已宣告、已实施和预测分红。"
                },
                {
                        "type": "formula",
                        "latex": "DividendYield=CashDividendPerShare/SharePrice",
                        "explanation": "股息率基本公式。需说明采用过去12个月、最近年度还是预期股息。"
                },
                {
                        "type": "heading",
                        "text": "四、行业应用"
                },
                {
                        "type": "paragraph",
                        "text": "银行PB需结合ROE、资产质量、不良贷款、拨备覆盖、资本充足率和净息差；公用事业需关注资本开支、监管定价、负债成本和现金流；高分红公司则要判断分红是否由可持续自由现金流支持。低PB或高股息率本身都不是买入理由。"
                },
                {
                        "type": "practice",
                        "title": "本节实践",
                        "content": "比较两家银行的PB、ROE、不良率、拨备覆盖和资本充足率，再分析一家公用事业公司的股息率、自由现金流和资本开支。"
                }
        ]
    };
export default sq_16_02;
