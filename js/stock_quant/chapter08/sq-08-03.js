/* STOCK QUANT · CHAPTER 08 · SECTION 08.03 */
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
            "text": "一、RSI的计算过程与数值解释"
        },
        {
            "type": "formula",
            "latex": "RSI=100-\\\\frac{100}{1+RS},\\\\qquad RS=\\\\frac{AverageGain_n}{AverageLoss_n}",
            "explanation": "平均上涨幅度和平均下跌幅度通常按Wilder平滑方法递推。若平均上涨幅度为1.2、平均下跌幅度为0.8，则RS=1.5，RSI=60。若平均下跌幅度为0，需按实现规则处理极限值。"
        },
        {
            "type": "paragraph",
            "text": "RSI高于70或低于30是常见观察阈值，不是确定的反转条件。持续上涨行情中RSI可能长期高位运行；震荡行情中RSI在区间内来回变化。研究时应比较不同窗口、市场状态和交易成本下的信号表现。"
        },
        {
            "type": "heading",
            "text": "二、KDJ的计算与平滑"
        },
        {
            "type": "formula",
            "latex": "RSV=\\\\frac{C-L_n}{H_n-L_n}\\\\times100,\\\\quad K_t=\\\\frac{2}{3}K_{t-1}+\\\\frac{1}{3}RSV_t,\\\\quad D_t=\\\\frac{2}{3}D_{t-1}+\\\\frac{1}{3}K_t,\\\\quad J_t=3K_t-2D_t",
            "explanation": "C为当前收盘价，H_n和L_n为过去n期最高价和最低价。若最高价等于最低价，分母为零时必须按一致规则处理。不同软件可能采用不同初始值和参数。"
        },
        {
            "type": "paragraph",
            "text": "例如过去9期最高价12元、最低价8元、当前收盘价11元，则RSV为75。若上一期K和D均为50，按上述平滑方式计算K约58.33、D约52.78、J约69.44。不同平台可能因初值、平滑方式和参数不同而显示不同数值。"
        },
        {
            "type": "heading",
            "text": "三、ROC与动量窗口"
        },
        {
            "type": "formula",
            "latex": "ROC_n=\\\\left(\\\\frac{P_t}{P_{t-n}}-1\\\\right)\\\\times100\\\\%",
            "explanation": "ROC衡量当前价格相对n期前价格的百分比变化。价格差值动量与百分比ROC单位不同，跨证券比较时应明确使用哪一种。"
        },
        {
            "type": "paragraph",
            "text": "动量窗口需要与研究周期匹配。短窗口对事件和噪声敏感，长窗口更平滑但滞后；有些动量研究会跳过最近一段时间，以减少短期反转和微观结构噪声。复权口径、停牌处理和决策时点必须一致。"
        },
        {
            "type": "heading",
            "text": "四、超买超卖与背离识别必须定义摆动高低点"
        },
        {
            "type": "paragraph",
            "text": "超买超卖表示价格或动量指标在近期区间内处于相对极端位置，不代表价格必然反转。价格创新高而指标未创新高，常被称为顶背离；价格创新低而指标未创新低，常被称为底背离。但如果高低点由研究者事后目测确定，容易引入未来信息。量化检验应预先定义摆动点窗口、确认时点和信号有效期，并在确认后才允许生成信号。"
        },
        {
            "type": "practice",
            "title": "本节实践：复核RSI、KDJ和ROC",
            "content": "选取一只股票的复权收盘价和OHLC数据，分别按公式计算14期RSI、9期KDJ和20期ROC。与行情软件结果比较，记录参数、初始值、平滑方式和复权口径；再定义一个可回测的背离确认规则。"
        }
    ]
};
export default sq_08_03;
