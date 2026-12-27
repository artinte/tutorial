/* STOCK QUANT · CHAPTER 27 · SECTION 03 */
export const sq_27_03 = {
    "id": "planned-27-3",
    "title": "成长、动量与反转因子",
    "status": "published",
    "topics": [
        {
            "number": "27.3.1",
            "title": "营收、利润与预期成长因子"
        },
        {
            "number": "27.3.2",
            "title": "价格动量与相对强度"
        },
        {
            "number": "27.3.3",
            "title": "短期反转与长期反转"
        },
        {
            "number": "27.3.4",
            "title": "成交量、波动率与流动性因子"
        }
    ],
    "outcomes": [
        "能够计算财务成长、价格动量、反转、波动率和流动性因子。",
        "能够处理累计财务数据、基数效应、停牌和极端收益。",
        "能够解释不同因子的经济机制、适用周期和潜在拥挤风险。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、成长因子：先统一期间，再比较增速"
        },
        {
            "type": "formula",
            "latex": "Growth_{YoY}=X_{TTM,t}/X_{TTM,t-4Q}-1",
            "explanation": "财务成长率建议优先比较同口径TTM，减少季节性影响。若基期≤0、接近零或发生重大并表变化，普通同比可能没有稳定经济意义，应输出状态标签或采用分段分析。"
        },
        {
            "type": "paragraph",
            "text": "收入、扣非归母净利润、经营现金流和订单等成长变量含义不同。利润高增可能来自低基数、资产处置或补贴；收入增长而现金流恶化可能意味着应收扩张。预期成长因子若使用分析师一致预期，必须保留预测发布日期、预测机构数、预测版本和可得时间，不能用事后修订的一致预期回填历史。"
        },
        {
            "type": "heading",
            "text": "二、价格动量：窗口、跳过期和复权口径"
        },
        {
            "type": "formula",
            "latex": "Momentum_{12-1}=TRI_{t-21}/TRI_{t-252}-1",
            "explanation": "示例为过去约12个月收益，跳过最近约1个月，以降低短期反转影响。实际交易日窗口应按交易日历实现；TRI需处理现金分红等公司行为。参数是研究定义，不是唯一标准。"
        },
        {
            "type": "paragraph",
            "text": "动量因子必须说明回看窗口、跳过期、价格/总回报指数口径、上市不足样本长度处理，以及停牌和涨跌停数据的处理。若策略使用收盘后形成的动量信号，成交不能假设发生在同一收盘价。"
        },
        {
            "type": "heading",
            "text": "三、反转因子：短期微观结构与长期基本面反转"
        },
        {
            "type": "paragraph",
            "text": "知识边界：第8章讲技术指标的计算与图表解释；本节把动量、反转、成长和流动性变量定义为横截面可检验因子，强调形成时点、收益标签和成本约束，不把技术图形信号直接等同于因子收益。"
        },
        {
            "type": "formula",
            "latex": "ShortReversal_{1m}=-(TRI_t/TRI_{t-21}-1)",
            "explanation": "短期反转常用最近约一个月收益取反，但会受到买卖价差、涨跌停、停牌复牌和流动性冲击影响。应使用可成交价格并测试交易成本。"
        },
        {
            "type": "paragraph",
            "text": "短期反转可能反映流动性提供和过度反应，也可能只是微观结构噪声；长期反转可能与基本面长期变化和估值修复有关。两者的持有期、换手和成本结构不同，不应合并成一个含糊的反转字段。"
        },
        {
            "type": "heading",
            "text": "四、波动率与流动性因子"
        },
        {
            "type": "formula",
            "latex": "RealizedVol_{n}=\\sqrt{252}\\cdot Std(r_{t-n+1:t})",
            "explanation": "日收益率标准差年化示例。收益率应使用一致的总回报或价格收益定义；样本不足、停牌缺失和异常跳变需按规则处理。"
        },
        {
            "type": "formula",
            "latex": "Amihud_{n}=Mean(|r_d|/Amount_d)",
            "explanation": "Amihud非流动性指标常用绝对收益/成交金额的均值。成交金额为0或缺失的日期不能直接除；金额单位要固定，指标通常需要行业/规模背景解释。"
        },
        {
            "type": "table",
            "headers": [
                "因子",
                "常见定义",
                "主要风险"
            ],
            "rows": [
                [
                    "revenue_growth_ttm",
                    "TTM收入同比",
                    "并表变化、低基数、会计重分类"
                ],
                [
                    "profit_growth_ttm",
                    "TTM扣非利润同比",
                    "基期非正、一次性损益、周期波动"
                ],
                [
                    "momentum_12_1",
                    "跳过最近1个月的12个月收益",
                    "反转、行业趋势、停牌复牌"
                ],
                [
                    "reversal_1m",
                    "最近1个月收益取反",
                    "价差噪声、交易成本、涨跌停"
                ],
                [
                    "realized_vol_60d",
                    "60日收益波动率年化",
                    "极端事件、样本不足"
                ],
                [
                    "amihud_20d",
                    "20日|收益|/成交额均值",
                    "成交额单位、零成交、规模效应"
                ]
            ]
        },
        {
            "type": "heading",
            "text": "五、Python参考实现：动量和流动性"
        },
        {
            "type": "code",
            "language": "python",
            "title": "按交易日序列计算动量、反转和Amihud",
            "content": "import numpy as np\nimport pandas as pd\n\n\ndef momentum_12_1(total_return_index: pd.Series, lookback=252, skip=21):\n    if lookback <= skip or skip < 0:\n        raise ValueError(\"require lookback > skip >= 0\")\n    start = total_return_index.shift(lookback)\n    end = total_return_index.shift(skip)\n    return end.div(start).sub(1.0)\n\n\ndef short_reversal(total_return_index: pd.Series, window=21):\n    return -total_return_index.pct_change(window)\n\n\ndef amihud_illiquidity(returns: pd.Series, amount: pd.Series, window=20):\n    if not returns.index.equals(amount.index):\n        raise ValueError(\"returns and amount indexes must align\")\n    valid = amount.where(amount > 0)\n    daily = returns.abs().div(valid)\n    return daily.rolling(window, min_periods=window).mean()\n\ntri = pd.Series([100, 102, 104, 103, 108, 110], dtype=float)\nassert np.isfinite(short_reversal(tri, 2).iloc[-1])\nassert pd.isna(amihud_illiquidity(pd.Series([0.01, 0.02]), pd.Series([0, 100]), 2).iloc[-1])"
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "使用复权总回报序列计算12-1动量、1个月反转和60日波动率；用成交金额计算Amihud指标。对停牌、上市不足窗口、零成交额、极端收益和低基数财务增长逐一制定处理规则。"
        }
    ]
};
export default sq_27_03;
