/* STOCK QUANT · CHAPTER 29 · SECTION 3 */
export const sq_29_03 = {
    "id": "planned-29-3",
    "title": "收益与风险指标",
    "status": "published",
    "topics": [
        {
            "number": "29.3.1",
            "title": "年化收益、累计收益与超额收益"
        },
        {
            "number": "29.3.2",
            "title": "波动率、最大回撤与回撤恢复"
        },
        {
            "number": "29.3.3",
            "title": "Sharpe、Sortino 与 Calmar"
        },
        {
            "number": "29.3.4",
            "title": "胜率、盈亏比、换手率与容量"
        }
    ],
    "outcomes": [
        "能够从净值序列计算累计收益、年化收益和超额收益。",
        "能够计算波动率、最大回撤、Sharpe、Sortino和Calmar。",
        "能够识别频率、无风险利率、基准和收益序列处理对指标的影响。"
    ],
    "content": [
        {
            "type": "heading",
            "text": "一、收益率序列和年化口径"
        },
        {
            "type": "formula",
            "latex": "R_{cum}=\\prod_{t=1}^{T}(1+r_t)-1",
            "explanation": "复利累计收益。若净值已包含现金流，应先区分外部申赎/入金与投资收益，不能把追加资金误认为策略收益。"
        },
        {
            "type": "formula",
            "latex": "R_{ann}=(1+R_{cum})^{A/T}-1",
            "explanation": "A为一年期数，日频常用约252个交易日，月频常用12；样本长度T与频率需一致。短样本年化数值不稳定，应同时展示区间累计收益。"
        },
        {
            "type": "paragraph",
            "text": "累计收益按各期收益连乘，不能简单把日收益相加；年化收益则把样本期复合收益换算到统一年度长度。A应与数据频率匹配（日频通常约252个交易日），T为实际观测期数。若样本不足一年，年化结果对短期波动非常敏感，应同时报告累计收益和样本长度。"
        },
        {
            "type": "paragraph",
            "text": "数值例：四期收益依次为1%、-2%、3%和1%，累计收益为1.01×0.98×1.03×1.01−1，约为2.97%。这个例子只说明复利计算；四个观测值不足以支持可靠的年化风险评价。"
        },
        {
            "type": "heading",
            "text": "二、波动率、回撤和风险调整收益"
        },
        {
            "type": "paragraph",
            "text": "知识边界：第19章建立风险概念、VaR/ES和风险控制方法；本节是回测评价层，统一从策略净值和收益序列计算年化收益、波动率、回撤、Sharpe、Sortino与Calmar，不重复一般风险分类或仓位管理。"
        },
        {
            "type": "formula",
            "latex": "Vol_{ann}=Std(r_t)\\sqrt{A}",
            "explanation": "收益频率为日时A常用252；月频A常用12。若收益序列自相关明显，简单平方根时间法可能低估或高估长期风险。"
        },
        {
            "type": "formula",
            "latex": "DD_t=\\frac{NAV_t}{\\max_{s\\le t}NAV_s}-1",
            "explanation": "回撤为当前净值相对历史峰值的跌幅；最大回撤是DD_t的最小值。需说明是否使用日内净值或日终净值。"
        },
        {
            "type": "formula",
            "latex": "Sharpe=\\frac{Mean(r_t-r_{f,t})}{Std(r_t-r_{f,t})}\\sqrt{A}",
            "explanation": "超额收益均值除以波动率并年化。无风险利率需与收益频率和币种匹配；零波动或样本过短时应返回不可计算状态。"
        },
        {
            "type": "formula",
            "latex": "Sortino=\\frac{Mean(r_t-r_{f,t})}{DownsideDeviation}\\sqrt{A}",
            "explanation": "下行偏差的目标阈值需明确，可使用0或无风险收益。不同定义下的Sortino不可直接横向比较。"
        },
        {
            "type": "formula",
            "latex": "Calmar=R_{ann}/|MaxDrawdown|",
            "explanation": "最大回撤为0时Calmar不可定义；负年化收益时仍可计算但解释应谨慎。"
        },
        {
            "type": "paragraph",
            "text": "波动率是收益序列的离散程度；最大回撤是净值相对此前峰值的最大跌幅。Sharpe使用超过无风险收益的平均回报除以其波动，Sortino只惩罚低于目标收益的下行波动，Calmar比较年化收益与最大回撤。比较策略时必须统一频率、无风险利率、目标收益、净值口径和年化因子。"
        },
        {
            "type": "paragraph",
            "text": "例如净值从100升至110后跌至99，回撤为99/110−1，即−10%；从99恢复到110需要上涨约11.11%。回撤是路径指标，不能仅凭期末累计收益推断。Sortino中的DownsideDeviation应明确目标收益（如无风险利率或最低可接受收益）及分母是否包含所有观察期。"
        },
        {
            "type": "heading",
            "text": "三、胜率、盈亏比、换手和容量"
        },
        {
            "type": "paragraph",
            "text": "胜率是盈利交易笔数占比，盈亏比是平均盈利交易金额与平均亏损交易金额绝对值之比。二者都忽略持仓时间、资金占用和未实现盈亏，不能单独判断策略优劣。换手率需区分单边/双边、按成交金额还是权重变化计算；容量要结合参与率、冲击成本和市场流动性评估。"
        },
        {
            "type": "formula",
            "latex": "Expectancy=p_w\\\\bar G-(1-p_w)\\\\bar L-C",
            "explanation": "p_w为盈利交易概率，G为平均盈利金额，L为平均亏损金额的绝对值，C为每笔交易的平均成本。该期望值应按同一交易单位和费用口径计算，且不替代对尾部损失和资金占用的分析。"
        },
        {
            "type": "paragraph",
            "text": "胜率高不代表策略一定赚钱：若少数亏损远大于多数盈利，期望值仍可能为负。换手率和容量也必须与收益指标一起报告；同一策略在小资金下可行，不代表扩大规模后仍能维持相同成交价格和冲击成本。"
        },
        {
            "type": "heading",
            "text": "四、Python参考实现：净值风险指标"
        },
        {
            "type": "code",
            "language": "python",
            "title": "累计收益、年化、波动和最大回撤",
            "content": "import numpy as np\nimport pandas as pd\n\n\ndef performance_metrics(returns: pd.Series, periods_per_year=252, risk_free=0.0):\n    r = returns.dropna().astype(float)\n    if len(r) < 2 or periods_per_year <= 0:\n        raise ValueError(\"insufficient observations or invalid annualization\")\n    nav = (1.0 + r).cumprod()\n    total = nav.iloc[-1] - 1.0\n    annual = nav.iloc[-1] ** (periods_per_year / len(r)) - 1.0 if nav.iloc[-1] > 0 else np.nan\n    vol = r.std(ddof=1) * np.sqrt(periods_per_year)\n    drawdown = nav / nav.cummax() - 1.0\n    excess = r - risk_free / periods_per_year\n    sharpe = excess.mean() / excess.std(ddof=1) * np.sqrt(periods_per_year) if excess.std(ddof=1) > 0 else np.nan\n    return {\"total_return\": total, \"annual_return\": annual, \"annual_volatility\": vol,\n            \"max_drawdown\": drawdown.min(), \"sharpe\": sharpe}\n\nsample = pd.Series([0.01, -0.02, 0.03, 0.01])\nmetrics = performance_metrics(sample)\nassert metrics[\"max_drawdown\"] < 0 and metrics[\"total_return\"] > 0"
        },
        {
            "type": "practice",
            "title": "本节实践",
            "content": "从一条日收益序列计算累计收益、年化收益、波动率、最大回撤和Sharpe。用不同年化因子、无风险利率和缺失值处理方式重复计算，解释指标差异。"
        }
    ]
};
export default sq_29_03;
