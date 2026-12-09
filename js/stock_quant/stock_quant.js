const COURSE_NAVIGATION = [
  {
    "id": "stock_basic",
    "title": "股票基础",
    "english": "BEGINNER",
    "icon": "📈",
    "href": "./source/stock_basic/index.html",
    "lessons": [
      {
        "title": "股票的本质",
        "href": "./source/stock_basic/stock_origin.html"
      },
      {
        "title": "股票、股东与公司",
        "href": "./source/stock_basic/stock_company.html"
      },
      {
        "title": "A 股、港股、美股与不同类型股票",
        "href": "./source/stock_basic/stock_types.html"
      },
      {
        "title": "股票代码、价格与成交量",
        "href": "./source/stock_basic/stock_quote.html"
      },
      {
        "title": "买卖双方与价格形成",
        "href": "./source/stock_basic/stock_market.html"
      },
      {
        "title": "市场周期",
        "href": "./source/stock_basic/market_cycle.html"
      },
      {
        "title": "上证指数、深证成指与行业指数",
        "href": "./source/stock_basic/stock_index.html"
      },
      {
        "title": "商业模式、行业与竞争力",
        "href": "./source/stock_basic/company_analysis.html"
      },
      {
        "title": "利润表、资产负债表与现金流量表",
        "href": "./source/stock_basic/financial_statements.html"
      },
      {
        "title": "ROE、毛利率、净利率与现金流",
        "href": "./source/stock_basic/financial_metrics.html"
      },
      {
        "title": "企业成长性与护城河",
        "href": "./source/stock_basic/company_growth.html"
      },
      {
        "title": "PE、PB、PS 与企业价值",
        "href": "./source/stock_basic/stock_valuation.html"
      },
      {
        "title": "市场风险、公司风险与估值风险",
        "href": "./source/stock_basic/investment_risk.html"
      },
      {
        "title": "从选股到投资决策",
        "href": "./source/stock_basic/investment_framework.html"
      }
    ]
  },
  {
    "id": "market_data",
    "title": "行情数据",
    "english": "DATA",
    "icon": "📊",
    "href": "./source/market_data/index.html",
    "lessons": [
      {
        "title": "股票行情数据是什么？",
        "href": "./source/market_data/market_data_basics.html"
      },
      {
        "title": "最新价、开盘价与收盘价",
        "href": "./source/market_data/realtime_quote.html"
      },
      {
        "title": "价格、涨跌、成交量与市值",
        "href": "./source/market_data/quote_fields.html"
      },
      {
        "title": "开市、停牌、复牌与交易状态",
        "href": "./source/market_data/trading_status.html"
      },
      {
        "title": "历史价格与历史成交",
        "href": "./source/market_data/historical_data.html"
      },
      {
        "title": "Open、High、Low、Close",
        "href": "./source/market_data/kline_basics.html"
      },
      {
        "title": "分钟线、日线、周线与月线",
        "href": "./source/market_data/kline_periods.html"
      },
      {
        "title": "Tick、逐笔成交、买卖盘与 L1/L2",
        "href": "./source/market_data/tick_order_book.html"
      },
      {
        "title": "昨收、最新价、涨跌与涨跌幅",
        "href": "./source/market_data/price_change.html"
      },
      {
        "title": "涨停价、跌停价与交易限制",
        "href": "./source/market_data/price_limits.html"
      },
      {
        "title": "Volume、Amount、Turnover 与量比",
        "href": "./source/market_data/volume_amount_turnover.html"
      },
      {
        "title": "开盘、收盘与连续交易",
        "href": "./source/market_data/12_auction_trading.html"
      },
      {
        "title": "现金分红、送股、转增与配股",
        "href": "./source/market_data/13_dividend_corporate_actions.html"
      },
      {
        "title": "除权、除息与除权除息日",
        "href": "./source/market_data/14_ex_rights_ex_dividend.html"
      },
      {
        "title": "不复权、前复权与后复权",
        "href": "./source/market_data/15_adjustment.html"
      },
      {
        "title": "交易所、券商与第三方数据源",
        "href": "./source/market_data/16_data_sources.html"
      },
      {
        "title": "Symbol、Quote、Kline 与数据标准化",
        "href": "./source/market_data/17_unified_data_model.html"
      },
      {
        "title": "Gateway、Manager、API 与行情服务",
        "href": "./source/market_data/18_market_data_infrastructure.html"
      }
    ]
  },
  {
    "id": "technical_analysis",
    "title": "技术分析",
    "english": "TECHNICAL",
    "icon": "📐",
    "href": "./source/technical_analysis/index.html",
    "lessons": [
      {
        "title": "技术分析研究什么？",
        "href": "./source/technical_analysis/what_is_technical_analysis.html"
      },
      {
        "title": "开盘价、最高价、最低价与收盘价",
        "href": "./source/technical_analysis/kline.html"
      },
      {
        "title": "1m、5m、15m、30m、60m、日、周、月",
        "href": "./source/technical_analysis/kline_period.html"
      },
      {
        "title": "Volume、成交量与成交额",
        "href": "./source/technical_analysis/volume.html"
      },
      {
        "title": "上升趋势、下降趋势与横盘",
        "href": "./source/technical_analysis/trend.html"
      },
      {
        "title": "支撑位、阻力位与突破",
        "href": "./source/technical_analysis/support_resistance.html"
      },
      {
        "title": "放量、缩量与量价关系",
        "href": "./source/technical_analysis/price_volume.html"
      },
      {
        "title": "MA5、MA10、MA20、MA60",
        "href": "./source/technical_analysis/moving_average.html"
      },
      {
        "title": "SMA、EMA 与均线组合",
        "href": "./source/technical_analysis/ema.html"
      },
      {
        "title": "DIF、DEA 与 MACD 柱",
        "href": "./source/technical_analysis/macd.html"
      },
      {
        "title": "K、D、J 与超买超卖",
        "href": "./source/technical_analysis/kdj.html"
      },
      {
        "title": "RSI 与相对强弱",
        "href": "./source/technical_analysis/rsi.html"
      },
      {
        "title": "中轨、上轨、下轨与带宽",
        "href": "./source/technical_analysis/boll.html"
      },
      {
        "title": "常见 K 线与价格形态",
        "href": "./source/technical_analysis/kline_patterns.html"
      },
      {
        "title": "MACD、RSI 与价格背离",
        "href": "./source/technical_analysis/divergence.html"
      },
      {
        "title": "M5、M15、60m、日线与周线",
        "href": "./source/technical_analysis/multi_timeframe.html"
      },
      {
        "title": "趋势、量价与指标如何结合？",
        "href": "./source/technical_analysis/indicator_combination.html"
      },
      {
        "title": "从 K 线观察到策略验证",
        "href": "./source/technical_analysis/technical_analysis_practice.html"
      }
    ]
  },
  {
    "id": "fundamental_analysis",
    "title": "基本面分析",
    "english": "FUNDAMENTAL",
    "icon": "🏢",
    "href": "./source/fundamental_analysis/index.html",
    "lessons": [
      {
        "title": "财务报表结构：利润表、资产负债表与现金流量表",
        "href": "./source/fundamental_analysis/index.html#topic-01"
      },
      {
        "title": "盈利能力：ROE、ROA、毛利率与净利率",
        "href": "./source/fundamental_analysis/index.html#topic-02"
      },
      {
        "title": "成长质量：收入增长、利润增长与扣非净利润",
        "href": "./source/fundamental_analysis/index.html#topic-03"
      },
      {
        "title": "现金流与利润质量：经营现金流、应收账款与存货",
        "href": "./source/fundamental_analysis/index.html#topic-04"
      },
      {
        "title": "负债与偿债能力：资产负债率、流动比率与有息负债",
        "href": "./source/fundamental_analysis/index.html#topic-05"
      },
      {
        "title": "企业竞争力：商业模式、行业格局与竞争壁垒",
        "href": "./source/fundamental_analysis/index.html#topic-06"
      },
      {
        "title": "财务风险识别：异常科目、关联交易与商誉减值",
        "href": "./source/fundamental_analysis/index.html#topic-07"
      }
    ]
  },
  {
    "id": "stock_valuation",
    "title": "股票估值",
    "english": "VALUATION",
    "icon": "💰",
    "href": "./source/stock_valuation/index.html",
    "lessons": [
      {
        "title": "市盈率 PE：静态、动态与滚动市盈率",
        "href": "./source/stock_valuation/index.html#topic-01"
      },
      {
        "title": "市净率 PB：净资产质量与行业适用性",
        "href": "./source/stock_valuation/index.html#topic-02"
      },
      {
        "title": "PEG：增长预期与估值匹配",
        "href": "./source/stock_valuation/index.html#topic-03"
      },
      {
        "title": "股息率与股东回报：分红、回购和自由现金流",
        "href": "./source/stock_valuation/index.html#topic-04"
      },
      {
        "title": "企业价值 EV、EV/EBITDA 与资本结构",
        "href": "./source/stock_valuation/index.html#topic-05"
      },
      {
        "title": "DCF：自由现金流折现与关键假设",
        "href": "./source/stock_valuation/index.html#topic-06"
      },
      {
        "title": "估值区间、敏感性分析与安全边际",
        "href": "./source/stock_valuation/index.html#topic-07"
      }
    ]
  },
  {
    "id": "quant_analysis",
    "title": "量化分析",
    "english": "QUANT",
    "icon": "🧮",
    "href": "./source/quant_analysis/index.html",
    "lessons": [
      {
        "title": "量化不等于高频交易",
        "href": "./source/quant_analysis/index.html#topic-01"
      },
      {
        "title": "2.1 从人工判断到可执行规则",
        "href": "./source/quant_analysis/index.html#topic-02"
      },
      {
        "title": "2.2 量化系统的基本闭环",
        "href": "./source/quant_analysis/index.html#topic-03"
      },
      {
        "title": "3.1 研究系统与交易系统的区别",
        "href": "./source/quant_analysis/index.html#topic-04"
      },
      {
        "title": "4.1 先确定市场",
        "href": "./source/quant_analysis/index.html#topic-05"
      },
      {
        "title": "4.2 再确定投资周期",
        "href": "./source/quant_analysis/index.html#topic-06"
      },
      {
        "title": "4.3 写下研究假设",
        "href": "./source/quant_analysis/index.html#topic-07"
      },
      {
        "title": "5.1 量化系统需要哪些数据？",
        "href": "./source/quant_analysis/index.html#topic-08"
      },
      {
        "title": "5.2 原始数据与计算数据必须分开",
        "href": "./source/quant_analysis/index.html#topic-09"
      },
      {
        "title": "5.3 数据接口应该统一",
        "href": "./source/quant_analysis/index.html#topic-10"
      },
      {
        "title": "6.1 数据清洗",
        "href": "./source/quant_analysis/index.html#topic-11"
      },
      {
        "title": "6.2 复权是什么？",
        "href": "./source/quant_analysis/index.html#topic-12"
      },
      {
        "title": "6.3 财务数据更需要“时间意识”",
        "href": "./source/quant_analysis/index.html#topic-13"
      },
      {
        "title": "7.1 从原始数据到因子",
        "href": "./source/quant_analysis/index.html#topic-14"
      },
      {
        "title": "7.2 常见因子分类",
        "href": "./source/quant_analysis/index.html#topic-15"
      },
      {
        "title": "7.3 因子不是策略",
        "href": "./source/quant_analysis/index.html#topic-16"
      },
      {
        "title": "8.1 收益率因子",
        "href": "./source/quant_analysis/index.html#topic-17"
      },
      {
        "title": "8.2 均线因子",
        "href": "./source/quant_analysis/index.html#topic-18"
      },
      {
        "title": "8.3 波动率因子",
        "href": "./source/quant_analysis/index.html#topic-19"
      },
      {
        "title": "8.4 成交量因子",
        "href": "./source/quant_analysis/index.html#topic-20"
      },
      {
        "title": "8.5 Python 示例：计算技术因子",
        "href": "./source/quant_analysis/index.html#topic-21"
      },
      {
        "title": "9.1 价值因子",
        "href": "./source/quant_analysis/index.html#topic-22"
      },
      {
        "title": "9.2 质量因子",
        "href": "./source/quant_analysis/index.html#topic-23"
      },
      {
        "title": "9.3 成长因子",
        "href": "./source/quant_analysis/index.html#topic-24"
      },
      {
        "title": "9.4 财务因子必须使用可用数据",
        "href": "./source/quant_analysis/index.html#topic-25"
      },
      {
        "title": "10.1 因子研究的基本流程",
        "href": "./source/quant_analysis/index.html#topic-26"
      },
      {
        "title": "10.2 什么是分组回测？",
        "href": "./source/quant_analysis/index.html#topic-27"
      },
      {
        "title": "10.3 IC：因子与未来收益的相关性",
        "href": "./source/quant_analysis/index.html#topic-28"
      },
      {
        "title": "10.4 因子中性化",
        "href": "./source/quant_analysis/index.html#topic-29"
      },
      {
        "title": "11.1 最简单的单因子选股",
        "href": "./source/quant_analysis/index.html#topic-30"
      },
      {
        "title": "11.2 多因子选股",
        "href": "./source/quant_analysis/index.html#topic-31"
      },
      {
        "title": "11.3 因子标准化",
        "href": "./source/quant_analysis/index.html#topic-32"
      },
      {
        "title": "12.1 策略的四个核心部分",
        "href": "./source/quant_analysis/index.html#topic-33"
      },
      {
        "title": "12.2 示例：均线趋势策略",
        "href": "./source/quant_analysis/index.html#topic-34"
      },
      {
        "title": "12.3 信号与订单不是一回事",
        "href": "./source/quant_analysis/index.html#topic-35"
      },
      {
        "title": "13.1 回测系统需要模拟什么？",
        "href": "./source/quant_analysis/index.html#topic-36"
      },
      {
        "title": "13.2 回测的基本时间循环",
        "href": "./source/quant_analysis/index.html#topic-37"
      },
      {
        "title": "13.3 向量化回测与事件驱动回测",
        "href": "./source/quant_analysis/index.html#topic-38"
      },
      {
        "title": "13.4 一个教学版向量化回测示例",
        "href": "./source/quant_analysis/index.html#topic-39"
      },
      {
        "title": "14.1 累计收益率",
        "href": "./source/quant_analysis/index.html#topic-40"
      },
      {
        "title": "14.2 年化收益率 CAGR",
        "href": "./source/quant_analysis/index.html#topic-41"
      },
      {
        "title": "14.3 最大回撤 Maximum Drawdown",
        "href": "./source/quant_analysis/index.html#topic-42"
      },
      {
        "title": "14.4 夏普比率 Sharpe Ratio",
        "href": "./source/quant_analysis/index.html#topic-43"
      },
      {
        "title": "14.5 其他重要指标",
        "href": "./source/quant_analysis/index.html#topic-44"
      },
      {
        "title": "15.1 等权组合",
        "href": "./source/quant_analysis/index.html#topic-45"
      },
      {
        "title": "15.2 市值加权",
        "href": "./source/quant_analysis/index.html#topic-46"
      },
      {
        "title": "15.3 因子加权",
        "href": "./source/quant_analysis/index.html#topic-47"
      },
      {
        "title": "15.4 常见风险约束",
        "href": "./source/quant_analysis/index.html#topic-48"
      },
      {
        "title": "15.5 风险管理不是策略失败后的补救",
        "href": "./source/quant_analysis/index.html#topic-49"
      },
      {
        "title": "16.1 交易成本包括什么？",
        "href": "./source/quant_analysis/index.html#topic-50"
      },
      {
        "title": "16.2 什么是滑点？",
        "href": "./source/quant_analysis/index.html#topic-51"
      },
      {
        "title": "16.3 换手率为什么重要？",
        "href": "./source/quant_analysis/index.html#topic-52"
      },
      {
        "title": "17.1 什么是未来函数？",
        "href": "./source/quant_analysis/index.html#topic-53"
      },
      {
        "title": "17.2 常见未来函数来源",
        "href": "./source/quant_analysis/index.html#topic-54"
      },
      {
        "title": "17.3 幸存者偏差",
        "href": "./source/quant_analysis/index.html#topic-55"
      },
      {
        "title": "17.4 过拟合",
        "href": "./source/quant_analysis/index.html#topic-56"
      },
      {
        "title": "17.5 Walk-forward 分析",
        "href": "./source/quant_analysis/index.html#topic-57"
      },
      {
        "title": "18.1 为什么需要模拟盘？",
        "href": "./source/quant_analysis/index.html#topic-58"
      },
      {
        "title": "18.2 模拟盘应该验证什么？",
        "href": "./source/quant_analysis/index.html#topic-59"
      },
      {
        "title": "18.3 回测、模拟盘和实盘的关系",
        "href": "./source/quant_analysis/index.html#topic-60"
      },
      {
        "title": "19.1 实盘系统的核心模块",
        "href": "./source/quant_analysis/index.html#topic-61"
      },
      {
        "title": "19.2 为什么需要订单管理器？",
        "href": "./source/quant_analysis/index.html#topic-62"
      },
      {
        "title": "19.3 风控必须在订单发送之前",
        "href": "./source/quant_analysis/index.html#topic-63"
      },
      {
        "title": "20.1 为什么这样分层？",
        "href": "./source/quant_analysis/index.html#topic-64"
      },
      {
        "title": "20.2 因子接口可以怎么设计？",
        "href": "./source/quant_analysis/index.html#topic-65"
      },
      {
        "title": "20.3 策略接口可以怎么设计？",
        "href": "./source/quant_analysis/index.html#topic-66"
      },
      {
        "title": "阶段一：数据与指标",
        "href": "./source/quant_analysis/index.html#topic-67"
      },
      {
        "title": "阶段二：单策略回测",
        "href": "./source/quant_analysis/index.html#topic-68"
      },
      {
        "title": "阶段三：多股票量化选股",
        "href": "./source/quant_analysis/index.html#topic-69"
      },
      {
        "title": "阶段四：研究质量",
        "href": "./source/quant_analysis/index.html#topic-70"
      },
      {
        "title": "阶段五：模拟盘与实盘",
        "href": "./source/quant_analysis/index.html#topic-71"
      },
      {
        "title": "22.1 传统量化与机器学习量化的区别",
        "href": "./source/quant_analysis/index.html#topic-72"
      },
      {
        "title": "22.2 机器学习量化的基本流程",
        "href": "./source/quant_analysis/index.html#topic-73"
      },
      {
        "title": "22.3 特征与标签",
        "href": "./source/quant_analysis/index.html#topic-74"
      },
      {
        "title": "22.4 为什么 AI 不应该直接决定买卖？",
        "href": "./source/quant_analysis/index.html#topic-75"
      },
      {
        "title": "原则一：先保证数据正确，再追求策略复杂",
        "href": "./source/quant_analysis/index.html#topic-76"
      },
      {
        "title": "原则二：研究逻辑与交易执行分离",
        "href": "./source/quant_analysis/index.html#topic-77"
      },
      {
        "title": "原则三：回测和实盘尽量共享核心逻辑",
        "href": "./source/quant_analysis/index.html#topic-78"
      },
      {
        "title": "原则四：每个结果都应该可以追溯",
        "href": "./source/quant_analysis/index.html#topic-79"
      },
      {
        "title": "原则五：不要把历史收益当作未来承诺",
        "href": "./source/quant_analysis/index.html#topic-80"
      }
    ]
  },
  {
    "id": "data_api",
    "title": "数据接口",
    "english": "API",
    "icon": "🔌",
    "href": "./source/data_api/index.html",
    "lessons": [
      {
        "title": "A 股数据源与接口类型：行情、财务、指数和公告",
        "href": "./source/data_api/index.html#topic-01"
      },
      {
        "title": "常见数据服务：AkShare、Tushare 与交易所公开数据",
        "href": "./source/data_api/index.html#topic-02"
      },
      {
        "title": "接口鉴权、频率限制、分页与错误重试",
        "href": "./source/data_api/index.html#topic-03"
      },
      {
        "title": "统一字段规范：代码、交易日、价格和成交字段",
        "href": "./source/data_api/index.html#topic-04"
      },
      {
        "title": "复权口径、时区、交易日历与数据对齐",
        "href": "./source/data_api/index.html#topic-05"
      },
      {
        "title": "数据校验、缺失处理、去重和异常检测",
        "href": "./source/data_api/index.html#topic-06"
      },
      {
        "title": "本地缓存、增量更新与可追溯数据版本",
        "href": "./source/data_api/index.html#topic-07"
      }
    ]
  },
  {
    "id": "ai_research",
    "title": "AI 股票研究",
    "english": "AI",
    "icon": "🤖",
    "href": "./source/ai_research/index.html",
    "lessons": [
      {
        "title": "AI 在股票研究中的适用边界与工作流",
        "href": "./source/ai_research/index.html#topic-01"
      },
      {
        "title": "财报与公告：长文摘要、指标抽取和变化对比",
        "href": "./source/ai_research/index.html#topic-02"
      },
      {
        "title": "新闻事件分类、舆情主题与信息去重",
        "href": "./source/ai_research/index.html#topic-03"
      },
      {
        "title": "行业研究：产业链资料整理与竞争格局梳理",
        "href": "./source/ai_research/index.html#topic-04"
      },
      {
        "title": "大模型辅助因子假设与策略研究",
        "href": "./source/ai_research/index.html#topic-05"
      },
      {
        "title": "检索增强生成（RAG）与个人研究知识库",
        "href": "./source/ai_research/index.html#topic-06"
      },
      {
        "title": "事实核查、数据溯源、幻觉识别与合规边界",
        "href": "./source/ai_research/index.html#topic-07"
      }
    ]
  }
];

const navigation = document.querySelector("#stockCourseNavigation");

function escapeText(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function renderCourseNavigation() {
  if (!navigation) return;

  const currentPath = window.location.pathname;
  const currentHash = window.location.hash;

  navigation.innerHTML = `
    <nav class="ck-toc" aria-label="股票量化分析课程目录">
      ${COURSE_NAVIGATION.map((chapter, chapterIndex) => {
        const chapterPath = new URL(chapter.href, window.location.href).pathname;
        const isCurrentChapter = currentPath.endsWith(chapterPath);
        const expanded = isCurrentChapter || (!currentPath.includes("/source/") && chapterIndex === 0);

        const sections = chapter.lessons.map((lesson, sectionIndex) => {
          const lessonUrl = new URL(lesson.href, window.location.href);
          const active = isCurrentChapter && lessonUrl.hash === currentHash && Boolean(currentHash);
          const sectionNumber = `${chapterIndex + 1}.${sectionIndex + 1}`;

          return `
            <a class="ck-toc-section stock-toc-link${active ? " is-active" : ""}"
               href="${lesson.href}"${active ? ' aria-current="location"' : ""}>
              <span class="ck-toc-section-num">${sectionNumber}</span>
              <span class="ck-toc-section-label">${escapeText(lesson.title)}</span>
            </a>
          `;
        }).join("");

        return `
          <section class="ck-toc-chapter${expanded ? " is-open" : ""}${isCurrentChapter ? " is-current" : ""}"
                   data-stock-chapter="${chapter.id}">
            <div class="stock-toc-chapter-row">
              <button class="ck-toc-chapter-btn" type="button"
                      data-stock-toggle="${chapter.id}" aria-expanded="${expanded}">
                <span class="ck-toc-num">${chapterIndex + 1}</span>
                <span class="ck-toc-label">${escapeText(chapter.title)}</span>
                <span class="ck-toc-count">${chapter.lessons.length} 节</span>
              </button>
              <a class="stock-toc-overview" href="${chapter.href}" aria-label="进入${escapeText(chapter.title)}课程总览">↗</a>
            </div>
            <div class="ck-toc-sections">
              ${sections}
            </div>
          </section>
        `;
      }).join("")}
    </nav>
  `;

  navigation.querySelectorAll("[data-stock-toggle]").forEach(button => {
    button.addEventListener("click", () => {
      const chapter = button.closest(".ck-toc-chapter");
      const expanded = chapter.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(expanded));
    });
  });
}

renderCourseNavigation();
