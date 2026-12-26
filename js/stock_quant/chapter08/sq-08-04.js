/* STOCK QUANT · CHAPTER 08 · SECTION 08.04 */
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
        },
        {
            "type": "heading",
            "text": "五、布林带公式与带宽"
        },
        {
            "type": "formula",
            "latex": "Middle_t=SMA_n(P_t),\\\\quad Upper_t=Middle_t+k\\\\sigma_n,\\\\quad Lower_t=Middle_t-k\\\\sigma_n",
            "explanation": "常见设置为n=20、k=2，但参数不是固定真理。标准差计算使用样本或总体口径、价格是否复权和窗口定义，都会影响上下轨。"
        },
        {
            "type": "formula",
            "latex": "Bandwidth=\\\\frac{Upper-Lower}{Middle},\\\\qquad PercentB=\\\\frac{P-Lower}{Upper-Lower}",
            "explanation": "带宽描述通道宽度，PercentB描述价格在上下轨之间的位置。若上下轨重合，PercentB需定义异常处理。"
        },
        {
            "type": "paragraph",
            "text": "带宽收窄表示近期波动区间压缩，可能进入波动扩张阶段，但不能据此判断突破方向。价格沿上轨运行可能是强趋势，而不是立即卖出信号。"
        },
        {
            "type": "heading",
            "text": "六、真实波幅与ATR演算"
        },
        {
            "type": "formula",
            "latex": "TR_t=\\\\max(H_t-L_t,|H_t-C_{t-1}|,|L_t-C_{t-1}|)",
            "explanation": "真实波幅TR同时考虑当日区间和相对前收盘价的跳空。ATR通常使用Wilder平滑或滚动平均，必须说明实现口径。"
        },
        {
            "type": "paragraph",
            "text": "例如当日最高价10.8、最低价10.0、前收盘价10.5，则三个候选值分别为0.8、0.3和0.5，TR为0.8。若此前ATR为0.6，按14期Wilder平滑，新的ATR约为(13×0.6+0.8)/14≈0.614。"
        },
        {
            "type": "heading",
            "text": "七、历史波动率与标准化波动"
        },
        {
            "type": "formula",
            "latex": "HV_n=SD(r_t,r_{t-1},...,r_{t-n+1})\\\\times\\\\sqrt{252}",
            "explanation": "以日收益标准差估计的年化历史波动率示例。若使用周收益、月收益或不同市场交易日历，年化因子应相应调整。"
        },
        {
            "type": "paragraph",
            "text": "ATR以价格单位表示，不能直接比较10元股票和100元股票的波动风险。可使用NATR=ATR/收盘价进行标准化，也可比较收益率波动率。历史波动率描述过去波动，不等于未来隐含波动率。"
        },
        {
            "type": "heading",
            "text": "八、波动率指标如何用于风险管理"
        },
        {
            "type": "paragraph",
            "text": "ATR可作为止损距离或仓位尺度的参考，例如把风险退出距离设为2倍ATR，再按账户风险预算反推股数。但这只是规则设计示例，不能保证在跳空、跌停或停牌时按止损价成交。波动率突然上升时，固定股数会使组合风险同步上升，因此应同时检查仓位和流动性。"
        },
        {
            "type": "practice",
            "title": "本节实践：用ATR和历史波动率比较两只股票",
            "content": "计算两只价格水平不同股票的20期ATR、NATR和年化历史波动率。比较绝对波动与相对波动差异，并模拟将止损距离设为2倍ATR时的仓位数量和最大计划损失。"
        }
    ]
};
export default sq_08_04;
