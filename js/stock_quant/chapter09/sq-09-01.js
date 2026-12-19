/* STOCK QUANT · CHAPTER 9 · SECTION 9.1 */
export const sq_09_01 = {
    "id": "planned-9-1",
    "title": "宏观经济指标",
    "status": "published",
    "topics": [
        {
            "number": "9.1.1",
            "title": "GDP、实际 GDP 与经济增长结构"
        },
        {
            "number": "9.1.2",
            "title": "CPI、PPI 与通货膨胀结构"
        },
        {
            "number": "9.1.3",
            "title": "就业、消费、投资、出口与需求结构"
        },
        {
            "number": "9.1.4",
            "title": "PMI、工业景气与库存周期指标"
        }
    ],
    "outcomes": [
        "能够理解宏观经济指标的主要指标、经济含义和适用范围。",
        "能够结合宏观或产业数据解释变量变化及其对行业和企业的传导。",
        "能够区分已披露事实、研究推断和情景假设，并提出后续验证指标。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、GDP与经济增长"
        },
        {
            "type": "paragraph",
            "text": "GDP衡量一定时期内一国或地区生产的最终产品和服务价值。名义GDP按当期价格计量，实际GDP剔除价格变化影响，更适合观察真实产出增长。分析时还应区分总量、人均水平和产业结构，不能仅凭GDP增速推断所有行业景气同步改善。"
        },
        {
            "type": "formula",
            "latex": "RealGDPGrowth≈NominalGDPGrowth−Inflation",
            "explanation": "这是近似关系，精确计算需使用GDP平减指数及统计部门公布的实际增速。"
        },
        {
            "type": "heading",
            "text": "二、CPI、PPI与通胀"
        },
        {
            "type": "paragraph",
            "text": "CPI反映居民消费价格变化，PPI反映工业生产者出厂价格变化。PPI上升可能改善上游资源企业收入，也可能推高下游制造企业成本；能否向终端售价传导，取决于供需、竞争和议价能力。"
        },
        {
            "type": "heading",
            "text": "三、需求结构与就业"
        },
        {
            "type": "paragraph",
            "text": "消费、投资和净出口构成宏观需求观察的重要维度。就业、居民收入、社会消费品零售、固定资产投资、进出口等指标可帮助判断需求来源。总量增长可能掩盖结构分化，应进一步分析行业和地区差异。"
        },
        {
            "type": "heading",
            "text": "四、PMI与库存周期"
        },
        {
            "type": "paragraph",
            "text": "PMI是基于企业调查形成的扩散指数，通常以50作为扩张与收缩的分界参考，并非产出增速本身。新订单、生产、采购、库存和供应商配送时间等分项可以帮助识别景气变化。库存上升既可能来自主动备货，也可能来自需求疲弱导致被动积压。"
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "选择一个制造业行业，结合GDP、CPI、PPI、PMI、新订单和库存数据，判断需求、价格和库存处于什么状态。"
        }
    ]
};
export default sq_09_01;
