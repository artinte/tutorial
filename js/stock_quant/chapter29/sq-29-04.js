/* STOCK QUANT · CHAPTER 29 · SECTION 4 */
export const sq_29_04 = {
    "id": "planned-29-4",
    "title": "绩效归因与基准比较",
    "status": "published",
    "topics": [
        {
            "number": "29.4.1",
            "title": "基准选择与超额收益"
        },
        {
            "number": "29.4.2",
            "title": "行业、风格与因子暴露"
        },
        {
            "number": "29.4.3",
            "title": "选股、择时与配置归因"
        },
        {
            "number": "29.4.4",
            "title": "交易成本与净收益拆解"
        }
    ],
    "outcomes": [
        "能够选择与策略目标相匹配的基准并计算超额收益。",
        "能够区分行业配置、行业内选股和风格因子暴露。",
        "能够把毛收益拆解为交易成本、滑点和其他执行损耗。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、基准必须与策略目标匹配"
        },
        {
            "type": "paragraph",
            "text": "全市场选股可用宽基指数作为基准，行业策略应考虑行业基准，指数增强应使用跟踪指数。基准要在研究前确定，并说明是否使用价格指数或全收益指数、权重口径和成分版本。用事后表现最差的指数作基准会夸大超额收益。"
        },
        {
            "type": "formula",
            "latex": "ActiveReturn_t=R_{portfolio,t}-R_{benchmark,t}",
            "explanation": "简单算术主动收益。长期主动收益应同时展示几何相对收益或净值比值，不能把每日差值直接复利解释为严格相对财富增长。"
        },
        {
            "type": "heading",
            "text": "二、行业和风格暴露"
        },
        {
            "type": "paragraph",
            "text": "组合收益可能来自行业配置、行业内选股、规模、价值、动量、低波等风格暴露。应使用决策时点有效的行业分类和因子暴露；历史行业分类回填可能造成归因前视。行业配置与选股归因方法（如Brinson模型）需固定权重和收益口径。"
        },
        {
            "type": "formula",
            "latex": "R_p=\\sum_j w_{p,j}R_{p,j}",
            "explanation": "组合收益按行业权重和行业内收益加权。归因进一步拆解配置效应、选股效应和交互效应，需使用一致的基准行业权重。"
        },
        {
            "type": "paragraph",
            "text": "行业和风格暴露用于解释策略相对基准承担了哪些系统性风险。若策略长期超配某行业或偏向小市值、价值、动量等风格，超额收益可能部分来自这些暴露，而不是独立的选股能力。行业分类、风格因子和基准成分都应使用决策时点可得版本。Brinson配置/选股归因和更完整的组合归因方法在第20.4节主讲；本节只要求回测报告能识别并披露主要暴露。"
        },
        {
            "type": "heading",
            "text": "三、毛收益到净收益"
        },
        {
            "type": "paragraph",
            "text": "知识边界：本节将策略收益与基准比较，并把毛收益转成净收益；第20.4节负责组合的行业配置、选股和因子归因。本节强调策略级基准匹配和成本后结果，不重复Brinson归因公式。"
        },
        {
            "type": "formula",
            "latex": "NetReturn=GrossReturn-Commission-StampDuty-TransferFee-Slippage-Impact",
            "explanation": "这是便于分析的近似拆分。费用和滑点应按成交逐笔计量，再汇总到组合收益；复利账户中不能简单将全年成本金额直接减到年收益率上，需按资金和时点折算。"
        },
        {
            "type": "paragraph",
            "text": "成本项必须统一为同一回测期间、同一资产净值分母下的收益率或金额，不能把基点、百分比和金额直接相加。毛收益12%的策略，若佣金0.10%、印花税0.20%、过户费0.01%、滑点0.40%、市场冲击0.20%，总成本为0.91个百分点，近似净收益为11.09%。实际报告还应说明税费适用规则、成交金额口径和成本模型是否随规模变化。"
        },
        {
            "type": "table",
            "headers": [
                "归因层",
                "要回答的问题",
                "建议输出"
            ],
            "rows": [
                [
                    "基准效应",
                    "相对哪个市场/风格取得超额？",
                    "基准收益、主动收益"
                ],
                [
                    "配置效应",
                    "行业/资产配置贡献多少？",
                    "行业配置贡献"
                ],
                [
                    "选股效应",
                    "行业内部个股选择贡献多少？",
                    "行业内选股贡献"
                ],
                [
                    "风格效应",
                    "是否主要来自规模/价值/动量？",
                    "因子暴露和收益贡献"
                ],
                [
                    "执行效应",
                    "成本和未成交损失多少？",
                    "佣金、税费、滑点、冲击、现金拖累"
                ]
            ]
        },
        {
            "type": "code",
            "language": "python",
            "title": "主动收益和成本归因汇总",
            "content": "def return_attribution(gross_return, costs):\n    required = {\"commission\", \"tax\", \"transfer_fee\", \"slippage\", \"impact\"}\n    if required - set(costs):\n        raise ValueError(\"missing cost components\")\n    if any(value < 0 for value in costs.values()):\n        raise ValueError(\"costs must be non-negative\")\n    total_cost = sum(costs.values())\n    return {\"gross_return\": gross_return, \"total_cost\": total_cost,\n            \"net_return_approx\": gross_return - total_cost}\n\nresult = return_attribution(0.12, {\"commission\": 0.001, \"tax\": 0.002,\n                                   \"transfer_fee\": 0.0001, \"slippage\": 0.004,\n                                   \"impact\": 0.002})\nassert abs(result[\"net_return_approx\"] - 0.1109) < 1e-12"
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "选定一个明确基准，将策略收益拆分为行业配置、行业内选股、风格暴露和交易执行成本。对比毛收益和净收益，并判断超额收益是否来自预期策略信号。"
        }
    ]
};
export default sq_29_04;
