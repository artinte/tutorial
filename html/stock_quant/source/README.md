# Stock Lab 原始教材迁移清单

- 来源仓库：`artinte/stock-lab`
- 来源分支：`develop`
- 来源目录：`docs/document/`
- 目标目录：`artinte/tutorial/html/stock_quant/source/`
- 迁移策略：保留原始 HTML 正文、章节结构、公式、代码示例和分类导航；课程首页新增四大分类入口。
- 样式：原文依赖的 `docs/css/article.css` 已复制为 `html/stock_quant/css/article.css`，原页面相对路径保持可用。

## 完整正文与目录页

### 根目录
- `index.html`

### 股票基础 `stock_basic/`
- `index.html`
- `stock_origin.html`
- `stock_company.html`
- `stock_types.html`
- `stock_quote.html`
- `stock_market.html`
- `stock_index.html`
- `company_analysis.html`
- `company_growth.html`
- `financial_statements.html`
- `financial_metrics.html`
- `stock_valuation.html`
- `investment_framework.html`
- `investment_risk.html`
- `market_cycle.html`

### 行情数据 `market_data/`
- `index.html`
- `market_data_basics.html`
- `realtime_quote.html`
- `quote_fields.html`
- `trading_status.html`
- `historical_data.html`
- `kline_basics.html`
- `kline_periods.html`
- `tick_order_book.html`
- `price_change.html`
- `price_limits.html`

### 技术分析 `technical_analysis/`
- `index.html`
- `backtest.html`
- `moving_average.html`
- `price_volume.html`
- `support_resistance.html`

### 量化分析 `quant_analysis/`
- `index.html`

## 源仓库中 0 字节的待补主题

以下 9 个文件在来源分支中存在，但内容为空。目标目录为它们建立了状态页，明确标记“源文件为空 / 待编写”，没有虚构原文：

- `market_data/adjustment.html` — 复权与除权除息
- `market_data/amount.html` — 成交额
- `market_data/change.html` — 涨跌额与涨跌幅
- `market_data/data_quality.html` — 行情数据质量
- `market_data/data_source.html` — 行情数据源
- `market_data/data_standardization.html` — 行情数据标准化
- `market_data/market_data_api.html` — 行情 API 与数据接口
- `market_data/market_data_system.html` — 行情数据系统
- `market_data/volume.html` — 成交量

## 后续教学化整理

原文档已完整进入教程仓库并可直接阅读。下一阶段可逐篇将正文拆成 Tutorial Reader 的课时数据，补充统一的学习目标、概念讲解、公式、Python 实践、错误分析与练习；应以本目录原文为依据，避免另起炉灶覆盖原稿。
