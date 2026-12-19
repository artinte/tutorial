/* STOCK QUANT · CHAPTER 8 · SECTION 8.4 */
export const sq_08_04 = {
    "id": "planned-8-4",
    "title": "波动率与通道指标",
    "status": "published",
    "topics": [
        {
            "number": "8.4.1",
            "title": "布林带与价格通道"
        },
        {
            "number": "8.4.2",
            "title": "ATR 与真实波幅"
        },
        {
            "number": "8.4.3",
            "title": "历史波动率与波动状态的直观观察"
        },
        {
            "number": "8.4.4",
            "title": "波动率指标的使用边界与局限"
        }
    ],
    "outcomes": [
        "能够解释波动率与通道指标的核心概念、计算方法和适用边界。",
        "能够结合真实行情和市场案例分析指标信号及其局限。",
        "能够识别数据口径、参数选择和交易执行对分析结论的影响。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、布林带与价格通道"
        },
        {
            "type": "paragraph",
            "text": "布林带通常由移动平均线和上下若干倍标准差构成，用于观察价格相对近期波动区间的位置。价格触及上轨不意味着必然卖出，强趋势中价格可能沿上轨运行。通道宽度变化可辅助观察波动扩张和收缩。"
        },
        {
            "type": "formula",
            "latex": "Upper=MA_n+k×SD_n,  Lower=MA_n−k×SD_n",
            "explanation": "布林带基本形式。需明确移动平均类型、窗口n、标准差算法和倍数k。"
        },
        {
            "type": "heading",
            "text": "二、ATR真实波幅"
        },
        {
            "type": "paragraph",
            "text": "真实波幅考虑当日最高最低价以及与前收盘价之间的跳空，ATR对真实波幅进行平滑，用于衡量近期价格波动幅度。ATR是价格单位，不直接表示涨跌方向。"
        },
        {
            "type": "formula",
            "latex": "TR=max(H−L, |H−C_prev|, |L−C_prev|)",
            "explanation": "真实波幅定义。ATR通常是TR的N期移动平均或平滑值。"
        },
        {
            "type": "heading",
            "text": "三、历史波动率与波动状态"
        },
        {
            "type": "paragraph",
            "text": "历史波动率通常由收益率标准差估计，并按约定年化。波动率上升代表价格变化幅度扩大，不代表方向一定向下。波动状态可分为低波动、正常和高波动，但分界阈值需基于样本和应用场景设定。"
        },
        {
            "type": "formula",
            "latex": "AnnualizedVol=Std(daily_returns)×√252",
            "explanation": "按252个交易日年化的常见近似，需说明收益率口径和样本窗口。"
        },
        {
            "type": "heading",
            "text": "四、指标局限"
        },
        {
            "type": "paragraph",
            "text": "波动率指标依赖历史窗口，遇到结构变化和跳跃行情时可能滞后。不同证券价格单位不同，比较波动风险应使用收益率波动或标准化指标，而不是直接比较ATR绝对数值。"
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "计算某股票布林带、ATR和20日年化历史波动率，观察波动收缩后扩张的阶段，并说明这些指标不能单独提供方向判断。"
        }
    ]
};
export default sq_08_04;
