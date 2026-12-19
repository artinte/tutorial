/* STOCK QUANT · CHAPTER 16 · SECTION 16.1 */
export const sq_16_01 = {
        "id": "planned-16-1",
        "title": "市盈率 PE",
        "status": "published",
        "topics": [
            {
                "number": "16.1.1",
                "title": "静态 PE、动态 PE 与 PE-TTM"
            },
            {
                "number": "16.1.2",
                "title": "归母净利润与扣非净利润口径"
            },
            {
                "number": "16.1.3",
                "title": "周期股、亏损企业与 PE 失效情形"
            },
            {
                "number": "16.1.4",
                "title": "历史分位数与同行业比较"
            }
        ],
        "outcomes": [
            "能够准确解释市盈率 PE涉及的核心概念，并说明其适用边界。",
            "能够围绕静态 PE、动态 PE 与 PE-TTM、归母净利润与扣非净利润口径、周期股、亏损企业与 PE 失效情形开展基础分析，并说明判断所依据的信息。",
            "能够将本节知识应用到股票研究或量化研究库的相关模块。"
        ],
        "content": [
                {
                        "type": "heading",
                        "text": "一、静态PE、动态PE与PE-TTM"
                },
                {
                        "type": "paragraph",
                        "text": "市盈率PE是股权市值相对于归属于股东利润的倍数，也可写为股价除以每股收益。静态PE使用最近完整年度利润，动态PE使用预测利润，PE-TTM使用最近连续四个季度利润。不同平台对动态PE的预测口径可能不同，比较时要确认股价时点、利润期间和股数口径。"
                },
                {
                        "type": "formula",
                        "latex": "PE=MarketCapitalization/NetProfit_{attributable}",
                        "explanation": "整体PE基本形式。市值和利润应对应同一股权范围，通常使用归母净利润；稀释股数和一次性损益需另行检查。"
                },
                {
                        "type": "heading",
                        "text": "二、归母净利润与扣非净利润"
                },
                {
                        "type": "paragraph",
                        "text": "归母净利润反映归属于母公司股东的会计利润；扣非归母净利润按披露规则剔除非经常性损益，更接近持续经营盈利，但也不等于绝对纯粹的核心利润。两者差距较大时，应检查政府补助、资产处置、投资收益、公允价值变动和减值转回等项目。"
                },
                {
                        "type": "heading",
                        "text": "三、周期股、亏损企业与PE失效"
                },
                {
                        "type": "paragraph",
                        "text": "周期企业在景气高点利润高、PE可能很低，但高利润未必可持续；在景气低点利润很低甚至亏损，PE可能失去解释力。亏损企业不能用负PE简单排序，应转向收入、毛利率、现金消耗、资产负债和长期盈利路径分析。"
                },
                {
                        "type": "heading",
                        "text": "四、历史分位数与同行比较"
                },
                {
                        "type": "paragraph",
                        "text": "历史PE分位数观察当前估值相对自身历史的位置，但业务结构、盈利周期和利率环境变化可能使旧历史中枢失效。同行比较应选择商业模式、增长阶段、利润质量和资本结构相近的公司。"
                },
                {
                        "type": "formula",
                        "latex": "PEPercentile=\\frac{Count(PE_{history}<PE_{current})}{N}",
                        "explanation": "历史分位数简化定义。需说明窗口、频率、异常值和亏损样本处理。"
                },
                {
                        "type": "heading",
                        "text": "五、计算示例"
                },
                {
                        "type": "paragraph",
                        "text": "假设公司市值300亿元，TTM归母净利润20亿元，则PE-TTM为15倍。如果其中5亿元来自一次性资产处置，扣非归母净利润为15亿元，则按扣非利润计算的调整后PE约为20倍。两者差异说明必须检查利润可持续性。"
                },
                {
                        "type": "practice",
                        "title": "本节实践",
                        "content": "选择一家周期行业和一家稳定成长企业，计算静态PE、PE-TTM和扣非口径PE，解释不同口径对估值判断的影响。"
                }
        ]
    };
export default sq_16_01;
