/* STOCK QUANT · CHAPTER 8 · SECTION 8.3 */
export const sq_08_03 = {
    "id": "planned-8-3",
    "title": "摆动与动量指标",
    "status": "published",
    "topics": [
        {
            "number": "8.3.1",
            "title": "RSI 与相对强弱"
        },
        {
            "number": "8.3.2",
            "title": "KDJ 与随机指标"
        },
        {
            "number": "8.3.3",
            "title": "ROC、动量与变化率"
        },
        {
            "number": "8.3.4",
            "title": "超买超卖与背离识别"
        }
    ],
    "outcomes": [
        "能够解释摆动与动量指标的核心概念、计算方法和适用边界。",
        "能够结合真实行情和市场案例分析指标信号及其局限。",
        "能够识别数据口径、参数选择和交易执行对分析结论的影响。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、RSI相对强弱指标"
        },
        {
            "type": "paragraph",
            "text": "RSI根据一定窗口内上涨幅度与下跌幅度的相对强度计算，常用0至100刻度观察价格动量。常见阈值如70和30只是经验参考，不能机械理解为超过70必然下跌或低于30必然上涨。"
        },
        {
            "type": "formula",
            "latex": "RSI=100−100/(1+RS),  RS=平均上涨幅度/平均下跌幅度",
            "explanation": "计算需明确窗口、平滑方式和初始值处理；若平均下跌幅度为0，应按约定处理。"
        },
        {
            "type": "heading",
            "text": "二、KDJ随机指标"
        },
        {
            "type": "paragraph",
            "text": "KDJ根据收盘价在一定周期最高价和最低价区间中的相对位置计算，通常包括K、D和J三条线。它对短期价格变化较敏感，在趋势行情中可能长期处于高位或低位，信号需要结合趋势和成交结构判断。"
        },
        {
            "type": "heading",
            "text": "三、ROC与动量"
        },
        {
            "type": "formula",
            "latex": "ROC_n=(P_t/P_{t-n}−1)×100%",
            "explanation": "n期价格变化率。价格应使用适当复权序列，预测时点和成交时点需区分。"
        },
        {
            "type": "paragraph",
            "text": "动量指标衡量过去一段时间价格变化的方向和幅度。窗口越长，信号越平滑但滞后越明显；窗口越短，反应更快但噪声更多。"
        },
        {
            "type": "heading",
            "text": "四、超买超卖与背离"
        },
        {
            "type": "paragraph",
            "text": "超买超卖表示价格在近期区间内处于相对极端位置，不代表价格必然反转。顶背离或底背离描述价格与指标走势不一致，可能提示动量减弱，但需要后续价格确认。"
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "对同一只股票计算RSI、KDJ和ROC，比较不同窗口下信号出现的时间差，并标记趋势行情中指标持续超买的案例。"
        }
    ]
};
export default sq_08_03;
