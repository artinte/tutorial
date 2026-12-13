
# 股票量化研究库：软件架构与课程映射

## 1. 建设目标

开发一个面向 A 股研究、同时具备跨市场扩展能力的 Python 量化研究库。它首先服务于可复现的研究工作流，而不是先做自动下单。核心目标是把数据接入、数据治理、证券分析、因子研究、组合构建、回测评估和交易执行组织成稳定的模块体系。

设计约束：
- 核心领域模型不依赖任何单一行情供应商、券商或回测框架。
- 原始数据不可变；标准化数据可追溯来源、采集时间、修订版本和口径。
- 所有历史研究遵循 point-in-time，严格区分报告期、公告日、采集日和可用日。
- 交易规则、公司行为、复权和成本必须进入回测模型，而不是回测结束后再补。
- 研究过程可复现：数据版本、代码版本、参数、环境、时间范围和随机种子均可记录。
- 从单机离线研究开始，逐步发展到任务调度、模拟交易和实盘适配。

## 2. 分层架构

### 2.1 Domain：领域模型与规则
定义证券、市场、交易日历、行情、财务报表、公司行为、指数成分、订单、成交、持仓、账户、因子、信号、组合和回测结果。只定义语义与契约，不直接请求外部 API。

### 2.2 Providers：数据与交易适配器
采用适配器模式连接行情、财务、指数、基金、宏观、行业、公告和另类数据供应商；交易侧连接模拟账户与券商 API。Provider 输出统一领域对象，不能把供应商原始字段泄漏到策略层。

### 2.3 Data：采集、治理、存储与查询
包含原始数据落地、标准化、校验、去重、增量更新、历史回补、缓存、元数据、数据版本和查询接口。原始层、标准层、研究层分离。

### 2.4 Analytics：分析计算
包含行情指标、技术指标、财务指标、估值、行业比较、宏观指标、收益风险统计和指数分析。纯计算函数尽量无副作用，输入输出明确。

### 2.5 Research：研究实验与因子
包含股票池、研究假设、特征工程、因子定义、因子预处理、IC/Rank IC、分组收益、因子衰减、稳定性、标签与实验追踪。

### 2.6 Portfolio：组合构建与风险
包含目标权重、仓位约束、行业/风格暴露、风险预算、组合优化、再平衡、基准比较和绩效归因。

### 2.7 Backtest：回测与成交模拟
包含事件驱动和向量化回测、订单生命周期、成交模型、现金与持仓账本、交易日规则、T+1、涨跌停、停牌、最小交易单位、费用、滑点、冲击成本和公司行为处理。

### 2.8 Execution：模拟交易与实盘执行
包含交易接口、订单状态机、部分成交、撤单、幂等、防重复下单、账户同步、预交易风控、异常恢复、监控告警和紧急停止。与回测使用统一订单和组合契约，但运行环境、权限和资金账户严格隔离。

### 2.9 ML / AI：高级研究
包含时间序列切分、训练验证、模型注册、特征重要性、模型漂移、公告与财报文本解析、检索增强、证据追踪和人工复核。

### 2.10 Platform：工程基础设施
包含配置、日志、类型、异常、缓存、任务调度、CLI、报告、测试、文档、版本管理、性能分析和可观测性。

## 3. 建议的 Python 包目录

    stockquant/
      domain/
      providers/
        market/
        financial/
        index/
        macro/
        news/
        broker/
      data/
        ingestion/
        normalization/
        validation/
        adjustment/
        storage/
        cache/
        catalog/
      analytics/
        technical/
        fundamentals/
        valuation/
        macro/
        industry/
        risk/
      research/
        universe.py
        features.py
        factors/
        labels.py
        evaluation/
        experiments/
      portfolio/
        construction.py
        constraints.py
        optimization.py
        rebalancing.py
        attribution.py
      backtest/
        engine/
        broker_simulator.py
        fills.py
        costs.py
        accounting.py
        reports.py
      execution/
        interfaces.py
        order_manager.py
        risk_checks.py
        paper.py
        live/
      ml/
      ai/
      platform/
      tests/

目录是初始边界建议，实际实现时以依赖方向和稳定接口为准；不要为了目录齐全提前创建大量空模块。

## 4. 核心数据契约

| 对象 | 核心字段与约束 |
|---|---|
| Security | security_id、exchange、symbol、name、type、board、list_date、delist_date |
| TradingCalendar | market、timezone、session、trade_date、is_open、special_sessions |
| Bar | security_id、frequency、timestamp、open、high、low、close、volume、amount、adjustment |
| Quote | security_id、timestamp、last、bid/ask、bid_size/ask_size、source |
| CorporateAction | security_id、event_type、announce_time、effective_date、cash、ratio、adjustment_factor |
| FinancialStatement | security_id、report_period、announcement_time、available_at、statement_type、consolidation、items |
| IndexConstituent | index_id、security_id、weight、effective_from、effective_to、source_version |
| FactorValue | factor_id、security_id、as_of、available_at、value、universe_id、version |
| Signal | strategy_id、security_id、created_at、valid_at、direction、strength、reason |
| Order | order_id、account_id、security_id、side、quantity、price、order_type、status、client_order_id |
| Trade | trade_id、order_id、fill_time、quantity、price、fee、tax |
| Position | account_id、security_id、quantity、available_quantity、cost_basis、market_value |
| PortfolioSnapshot | timestamp、cash、equity、positions、weights、exposures |
| BacktestResult | run_id、period、benchmark、nav、returns、drawdown、costs、metrics、artifacts |

所有价格、数量、金额、比率、币种和时间戳都必须有明确单位与语义。证券代码不能作为跨市场唯一主键；使用内部 security_id 并维护代码有效期映射。

## 5. 关键研究与回测规则

### 5.1 Point-in-time 数据
财报的报告期不等于公开时间。策略只能使用决策时点已经公开且系统已经可用的数据。指数成分、行业分类、股本、公司行为和退市状态也要保留历史版本。

### 5.2 复权与公司行为
同时保留原始成交价格和复权研究价格。回测成交必须基于当时真实可交易价格；收益序列可以使用一致的公司行为处理。分红、送转、配股和拆并股应反映到账户现金或持股数量中，不能仅用复权收盘价替代真实账本。

### 5.3 交易可实现性
回测需考虑 T+1、停牌、涨跌停、价格笼子、最小交易单位、资金约束、成交量约束、交易时段、手续费、印花税、过户费、滑点和市场冲击。无法成交的订单必须有明确状态和原因。

### 5.4 研究偏差控制
防止未来函数、前视偏差、幸存者偏差、数据修订穿越、标签泄漏、样本选择偏差、多重检验和参数过拟合。样本内拟合不能代替样本外、滚动窗口和跨市场状态验证。

## 6. 开发里程碑

1. **M0 领域与数据契约**：Security、TradingCalendar、Bar、FinancialStatement、CorporateAction 等核心模型与 schema 测试。
2. **M1 数据底座**：Provider 接口、行情/财务适配器、原始数据存储、标准化、数据质量报告和增量更新。
3. **M2 分析工具箱**：复权、收益率、财务指标、技术指标、估值、指数与行业分析。
4. **M3 研究框架**：股票池、因子 API、预处理、IC、分组收益、实验追踪。
5. **M4 组合与回测**：组合约束、订单/成交模型、成本、A 股交易规则、绩效与归因。
6. **M5 验证与研究治理**：样本外、Walk-forward、容量、稳健性、多重检验与复现报告。
7. **M6 模拟交易**：账户、订单状态机、风控、行情订阅、异常恢复和审计。
8. **M7 实盘与高级研究**：券商适配器、模型服务、AI 研究、跨市场支持与运维。

每个里程碑必须包含可运行示例、单元测试、集成测试、用户文档和一个端到端复现案例。优先交付有用的最小闭环，不先堆空目录。

## 7. 课程章节到软件模块的追踪

- 第 1—5 章：市场制度、证券主数据、指数与交易规则。
- 第 6—8 章：行情数据、盘口、K 线与技术指标。
- 第 9—10 章：宏观、行业、产业链与周期数据。
- 第 11—14 章：公司画像、财务报表、盈利预测和研究报告。
- 第 15—18 章：估值模型、投资决策和研究记录。
- 第 19—22 章：风险、组合、基金 ETF 与衍生品。
- 第 23—25 章：数据工程、Python、数学、概率与统计工具。
- 第 26—30 章：研究设计、因子、策略、回测、绩效和稳健性。
- 第 31—32 章：机器学习与 AI 研究工作流。
- 第 33 章：交易系统、模拟实盘、执行风控与运维。
- 第 34—35 章：跨市场适配与端到端项目交付。
