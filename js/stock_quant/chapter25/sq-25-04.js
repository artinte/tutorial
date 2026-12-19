/* STOCK QUANT · CHAPTER 25 · SECTION 25.4 */
export const sq_25_04 = {
        "id": "planned-25-4",
        "title": "时间序列分析",
        "status": "published",
        "topics": [
            {
                "number": "25.4.1",
                "title": "时间序列平稳性、自相关与白噪声"
            },
            {
                "number": "25.4.2",
                "title": "趋势、季节性、结构变化与差分"
            },
            {
                "number": "25.4.3",
                "title": "AR、MA、ARIMA 等经典时间序列模型"
            },
            {
                "number": "25.4.4",
                "title": "波动聚集、ARCH/GARCH 与金融波动建模"
            }
        ],
        "outcomes": [
            "能够准确解释时间序列分析涉及的核心概念，并说明其适用边界。",
            "能够围绕时间序列平稳性、自相关与白噪声、趋势、季节性、结构变化与差分、AR、MA、ARIMA 等经典时间序列模型开展基础分析，并说明判断所依据的信息。",
            "能够将本节知识应用到股票研究或量化研究库的相关模块。"
        ],
        "content": [
                {
                        "type": "heading",
                        "text": "一、平稳性、自相关与白噪声"
                },
                {
                        "type": "paragraph",
                        "text": "弱平稳序列的均值、方差和自协方差不随时间变化。价格水平常具有趋势或单位根，收益率相对更接近平稳，但仍可能存在波动聚集和结构变化。自相关衡量序列与自身滞后值的关系；白噪声则要求序列没有系统性线性相关结构。"
                },
                {
                        "type": "heading",
                        "text": "二、趋势、季节性与差分"
                },
                {
                        "type": "paragraph",
                        "text": "趋势是长期水平变化，季节性是按固定周期重复的模式，结构变化则可能来自制度、产业或市场参与者改变。差分用于削弱趋势或单位根，但过度差分可能损失长期信息。金融交易日序列还要处理节假日、停牌和不同市场交易日错位。"
                },
                {
                        "type": "formula",
                        "latex": "\\Delta y_t=y_t-y_{t-1}",
                        "explanation": "一阶差分。对价格水平差分与对数价格差分含义不同，后者近似收益率。"
                },
                {
                        "type": "heading",
                        "text": "三、AR、MA与ARIMA"
                },
                {
                        "type": "paragraph",
                        "text": "AR模型用自身滞后值解释当前值；MA模型用过去随机冲击解释当前值；ARIMA组合自回归、差分和移动平均结构。模型阶数应结合序列特征和样本外表现选择，不能只凭训练拟合优度确定。股票收益的可预测信号通常较弱，复杂模型容易过拟合。"
                },
                {
                        "type": "formula",
                        "latex": "AR(p):\\quad y_t=c+\\sum_{i=1}^{p}\\phi_i y_{t-i}+\\epsilon_t",
                        "explanation": "p阶自回归模型。误差项假设和参数稳定性需要检查。"
                },
                {
                        "type": "heading",
                        "text": "四、波动聚集与ARCH/GARCH"
                },
                {
                        "type": "paragraph",
                        "text": "金融收益常表现为大波动后仍容易出现大波动、小波动后仍容易出现小波动，即波动聚集。ARCH/GARCH模型通过条件方差随历史冲击和过去方差变化来描述这种现象，可用于波动率预测和风险估计，但不保证能预测收益方向。"
                },
                {
                        "type": "formula",
                        "latex": "\\sigma_t^2=\\omega+\\alpha\\epsilon_{t-1}^2+\\beta\\sigma_{t-1}^2",
                        "explanation": "GARCH(1,1)条件方差表达。参数需满足适当约束，且模型假设应通过残差诊断和样本外预测检验。"
                },
                {
                        "type": "practice",
                        "title": "本节实践",
                        "content": "对一只股票的日收益序列绘制收益、滚动波动率和自相关图，判断是否存在波动聚集，并说明ARIMA与GARCH分别解决什么问题。"
                }
        ]
    };
export default sq_25_04;
