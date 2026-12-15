# A股财务指标计算规范（Financial Metrics Specification）

- 规范编号：`FIN-METRICS`
- 版本：`1.0.0`
- 状态：基础规范，可执行实现基线
- 适用范围：沪深北交易所 A 股非金融类上市公司；金融行业另设专用指标规范
- 对应课程：第13章《财务指标与盈利质量分析》
- 机器可读定义：[`js/stock_quant/specs/financial_metrics_v1.json`](../../js/stock_quant/specs/financial_metrics_v1.json)

本文件是第13章面向量化研究库的计算契约。教材解释指标含义，本规范定义数据如何进入系统、如何计算、何时可用、如何处理异常，以及怎样验证结果。任何实现若与本规范不同，必须提升公式版本并记录差异，不能静默改变历史口径。

---

## 1. 设计原则与处理流水线

财务指标不得直接从供应商返回的宽表中临时计算。统一经过以下流程：

`供应商原始报表 → 原始数据留存 → 科目标准化 → 期间标准化 → 指标计算 → 质量校验 → PIT研究数据集`

### 1.1 不可破坏的原则

1. **原始数据不可覆盖**：保留供应商原始字段、原始值、原始单位、来源、抓取时间和原始报表版本。
2. **标准化不丢来源**：每个标准科目都能追溯到原始报表、原始行项目、供应商字段和映射版本。
3. **报告期与可用时间分离**：`report_period` 代表财务归属期间；`announcement_at` 代表公开披露时间；`available_at` 代表研究系统允许使用该数据的时间。
4. **流量与时点分离**：利润表、现金流量表是期间流量；资产负债表是时点余额。禁止把两者按同一种季度差分逻辑处理。
5. **口径显式化**：合并/母公司、归母/合并净利润、累计/单季、期末/平均余额等必须成为字段或公式参数。
6. **异常不伪装成数值**：缺失、零分母、负分母、口径不兼容和校验失败必须有状态码；不得统一填零。
7. **公式可版本化**：公式、字段映射、行业适用范围和阈值策略分别版本化。
8. **点时可复现**：历史回测只能使用当时已公开的数据版本，不能用后来更正的财报覆盖当时可见信息。

### 1.2 分层对象

| 层 | 对象 | 关键职责 |
|---|---|---|
| Raw | `RawFinancialRecord` | 原始供应商数据、原始文件、抓取时间、来源定位 |
| Standard | `FinancialFact` | 统一科目、单位、币种、合并范围、报告期和披露时间 |
| Period | `FinancialPeriodValue` | 单季度、累计、年度、TTM、期初/期末/平均余额 |
| Metric | `FinancialMetricValue` | 指标值、公式版本、输入快照、状态和计算时间 |
| Quality | `FinancialQualityIssue` | 校验规则、差异、严重程度、处理结果 |
| Research | `FundamentalSnapshot` | 某一决策时点可用的全市场横截面指标 |

---

## 2. 原始报表科目与标准字段

### 2.1 报表来源约定

优先采用上市公司正式披露的**合并财务报表**。母公司单体报表用于分析母公司自身偿债、分红和资金调拨能力，不与合并口径混算。

| 标准字段 | 首选报表与原始科目 | 说明 |
|---|---|---|
| `revenue` | 利润表：营业收入 | 期间流量；不以营业总收入或主营业务收入替代，除非单独定义映射 |
| `operating_cost` | 利润表：营业成本 | 与营业收入采用同一报表范围 |
| `selling_expense` | 利润表：销售费用 | 期间流量 |
| `admin_expense` | 利润表：管理费用 | 期间流量 |
| `rd_expense` | 利润表：研发费用 | 需区分费用化研发与资本化开发支出 |
| `finance_expense` | 利润表：财务费用 | 不等同于现金支付利息 |
| `operating_profit` | 利润表：营业利润 | 不直接等同于 EBIT |
| `total_profit` | 利润表：利润总额 | 所得税前利润 |
| `income_tax_expense` | 利润表：所得税费用 | 期间流量 |
| `net_profit` | 利润表：净利润 | 合并口径，含少数股东损益 |
| `net_profit_parent` | 利润表：归属于母公司股东的净利润 | 归母口径 |
| `net_profit_parent_adj` | 非经常性损益明细/监管披露：扣除非经常性损益后的归母净利润 | 必须保留披露原值及非经常性损益明细 |
| `total_assets` | 资产负债表：资产总计 | 时点余额 |
| `total_liabilities` | 资产负债表：负债合计 | 时点余额 |
| `equity_parent` | 资产负债表：归属于母公司所有者权益合计 | 时点余额 |
| `equity_total` | 资产负债表：所有者权益（或股东权益）合计 | 含少数股东权益 |
| `current_assets` | 资产负债表：流动资产合计 | 时点余额 |
| `inventory` | 资产负债表：存货 | 时点余额，注意合同履约成本等列报差异 |
| `accounts_receivable` | 资产负债表：应收账款 | 与应收票据、应收款项融资分开存储 |
| `notes_receivable` | 资产负债表：应收票据 | 银行/商业承兑等细分项尽量保留 |
| `contract_assets` | 资产负债表：合同资产 | 不直接并入应收账款 |
| `current_liabilities` | 资产负债表：流动负债合计 | 时点余额 |
| `accounts_payable` | 资产负债表：应付账款 | 可补充应付票据，但不得静默合并 |
| `cash_equivalents` | 资产负债表：货币资金/现金及现金等价物相关披露 | 必须另存受限资金，不能默认全部可自由支配 |
| `short_term_borrowings` | 资产负债表：短期借款 | 有息债务 |
| `current_maturity_debt` | 资产负债表：一年内到期的非流动负债 | 需从附注拆分有息债务部分 |
| `long_term_borrowings` | 资产负债表：长期借款 | 有息债务 |
| `bonds_payable` | 资产负债表：应付债券 | 有息债务 |
| `lease_liabilities` | 资产负债表：租赁负债及一年内到期部分 | 单独保留，按研究定义决定是否纳入债务 |
| `cfo` | 现金流量表：经营活动产生的现金流量净额 | 期间流量 |
| `cash_capex` | 现金流量表：购建固定资产、无形资产和其他长期资产支付的现金 | 简化现金资本开支，不等同全部经济性再投资 |
| `cash_interest_paid` | 现金流量表附注：分配股利、利润或偿付利息支付的现金等相关明细 | 必须尽可能拆分利息与股利 |
| `depreciation_amortization` | 现金流量表补充资料：固定资产折旧、油气资产折耗、生产性生物资产折旧、无形资产摊销等 | 需统一范围 |
| `interest_expense` | 利润表/附注：利息费用 | 不可直接用财务费用替代 |
| `ebit` | 标准化计算项：利润总额 + 利息费用（需按口径调整） | 不是所有公司都能从主表直接得到；必须保留推导方法 |

### 2.2 字段元数据（每个财务事实都必须具备）

| 字段 | 类型 | 约束 |
|---|---|---|
| `security_id` | string | 内部证券主键，不以股票代码单独作为永久主键 |
| `symbol` | string | 带交易所/市场命名空间的证券代码 |
| `report_period` | date | 报告期截止日，例如 2026-09-30 |
| `statement_type` | enum | `income` / `balance` / `cash_flow` / `notes` |
| `consolidation` | enum | `consolidated` / `parent` |
| `account_code` | string | 内部标准科目编码 |
| `account_name` | string | 标准科目名称 |
| `value` | decimal/null | 原始或标准数值，不以浮点近似替代原始精度 |
| `unit` | enum | `CNY`、`CNY_1`、`CNY_1e4`、`CNY_1e8`、`shares`、`ratio` 等 |
| `period_type` | enum | `instant` / `ytd` / `quarter` / `annual` |
| `announcement_at` | datetime | 公司正式披露时间；未知时不得伪造精确时刻 |
| `available_at` | datetime | 系统中可用于研究的最早时间 |
| `source_id` | string | 数据供应商或官方文件来源 |
| `source_document` | string | 公告/报告名称或文件标识 |
| `source_locator` | string/null | 表名、附注号、页码或原始字段定位 |
| `source_version` | string | 原始数据版本/公告版本 |
| `mapping_version` | string | 科目映射版本 |
| `ingested_at` | datetime | 系统采集时间 |
| `is_restatement` | bool | 是否为更正/追溯重述数据 |

金额统一换算为人民币元存储，原始单位与换算倍率必须保留。跨币种公司需保存原币金额、币种、折算汇率、汇率日期和折算规则；不得只保存折算后的单一数值。

---

## 3. 期间标准化：累计值还原为单季度

### 3.1 利润表与现金流量表

A 股季报中的利润表和现金流量表项目通常以年初至报告期末累计口径披露。系统同时保存原始累计值和推导单季度值。

| 目标单季度 | 计算规则 |
|---|---|
| Q1 | `Q1_single = Q1_YTD` |
| Q2 | `Q2_single = H1_YTD - Q1_YTD` |
| Q3 | `Q3_single = Q3_YTD - H1_YTD` |
| Q4 | `Q4_single = FY_annual - Q3_YTD` |

对任一期间流量科目都适用上述差分规则，包括收入、成本、利润、所得税、经营现金流和现金资本开支。若数据源已经提供单季度值，仍需与累计差分值交叉核验，并明确选择哪一种作为标准值。

### 3.2 差分前置条件

仅在以下条件全部满足时允许差分：
- 同一证券、同一标准科目、同一合并范围、同一币种和同一单位；
- 同一会计年度、同一会计准则口径；
- 累计期间严格嵌套（例如 H1 减 Q1）；
- 两个输入值来自兼容的报告版本；若上期数据被重述，应使用同一可比版本重算；
- 不存在无法解释的会计政策变更、合并范围重大变化或科目重分类。

任一条件不满足，输出 `PERIOD_INCOMPATIBLE` 或 `RESTATEMENT_MISMATCH`，不输出看似正常的单季数值。

### 3.3 资产负债表时点值与平均余额

资产、负债、应收、存货、应付和权益是时点余额，不能做累计差分。

默认平均余额：
`average_balance = (opening_balance + closing_balance) / 2`

其中：
- 年度指标：年初余额与年末余额平均；
- 单季度指标：季度初余额与季度末余额平均；
- 季节性明显、并购/回购/增发导致期内余额剧烈变化时：优先使用月度或季度内可获得的多个时点余额算术平均，并记录 `average_method`；
- 仅有期初、期末两点时，记录 `average_method=begin_end_mean`，不要伪称月均值。

### 3.4 TTM 与同比

- TTM 流量 = 最近四个连续单季度流量之和。
- TTM 不能简单将最近一个季度乘以 4，除非仅作为明确标记的年化估算值。
- 单季度同比 = 本年单季度 / 上年同季度 - 1。
- 累计同比 = 本年累计 / 上年同期累计 - 1。
- 滚动增长率必须使用同一期间定义和同一报告版本。
- 若发生会计差错更正、追溯重述或并表范围变化，保留原始口径序列与重述后可比序列，不得静默拼接。

---

## 4. 指标计算契约

下列是 V1 必须实现的核心指标。所有比例以小数存储（例如 15% 存为 0.15），展示层再格式化为百分比。

### 4.1 盈利能力

| 指标 ID | 公式 | 分子/分母与数据口径 | 适用与异常 |
|---|---|---|---|
| `gross_margin` | `(revenue - operating_cost) / revenue` | 同期合并营业收入、营业成本 | 收入为零或缺失不可计算；成本/收入需核查异常负毛利 |
| `operating_margin` | `operating_profit / revenue` | 同期合并营业利润/营业收入 | 营业利润可能为负，负值是有效经营结果 |
| `net_margin_parent` | `net_profit_parent / revenue` | 归母净利润/合并营业收入 | 明确归母口径；亏损率可保留负值 |
| `net_margin_consolidated` | `net_profit / revenue` | 合并净利润/合并营业收入 | 不与归母净利率混为同一序列 |
| `roe_parent_avg` | `net_profit_parent / average(equity_parent)` | 归母净利润/平均归母权益 | 研究计算口径；与年报加权平均 ROE 不要求完全相等 |
| `roa_consolidated` | `net_profit / average(total_assets)` | 合并净利润/平均总资产 | 本规范选定的基础口径；其他含利息调整版本使用不同 ID |
| `roic_basic` | `NOPAT / average(invested_capital)` | NOPAT 通常以 EBIT×(1−标准化税率)估算；投入资本口径必须记录构成 | V1 标记为研究估算；缺少有息债务、非经营资产或税率数据时不计算 |

### 4.2 成长与经营效率

| 指标 ID | 公式 | 分子/分母与数据口径 | 适用与异常 |
|---|---|---|---|
| `revenue_yoy` | `revenue_current / revenue_prior_same_period - 1` | 单季对单季，或累计对累计 | 上期为零/缺失时不可计算；负值基数单独标记 |
| `net_profit_parent_yoy` | `net_profit_parent_current / prior_same_period - 1` | 归母净利润同期间比较 | 亏转盈、盈转亏、负基数不输出普通增速，改用金额变化与状态 |
| `net_profit_parent_adj_yoy` | 同上 | 扣非归母净利润同期间比较 | 非经常性损益口径需跟随披露版本 |
| `asset_turnover` | `revenue / average(total_assets)` | 对应期间营业收入/平均总资产 | 单季可计算期间周转；年化需单独标记，不默认乘4 |
| `receivable_turnover` | `revenue / average(trade_receivables)` | 应收账款为主；是否含应收票据必须通过公式版本显式指定 | 工程建设等行业合同资产重要，不能仅靠应收账款判断回款 |
| `inventory_turnover` | `operating_cost / average(inventory)` | 营业成本/平均存货 | 存货为零或缺失时不计算；负存货通常是数据错误 |
| `dso_days` | `period_days / receivable_turnover` | 期间实际日历天数/期间周转率 | 周转率小于等于零时不计算 |
| `dio_days` | `period_days / inventory_turnover` | 期间实际日历天数/期间周转率 | 周转率小于等于零时不计算 |
| `dpo_days` | `period_days / payable_turnover` | V1 基础口径可用营业成本/平均应付账款作为代理，必须标记 proxy | 更严谨口径应采用赊购额；无法获得时不能声称是真实采购周转 |
| `cash_conversion_cycle` | `dio_days + dso_days - dpo_days` | 三个周转天数必须同一期间、兼容口径 | 缺一项则整体缺失；负 CCC 在部分商业模式下可能合理 |

### 4.3 偿债与资本结构

| 指标 ID | 公式 | 分子/分母与数据口径 | 适用与异常 |
|---|---|---|---|
| `current_ratio` | `current_assets / current_liabilities` | 同一时点合并流动资产/流动负债 | 负债为零或缺失不可计算；需检查受限资产 |
| `quick_ratio_basic` | `(current_assets - inventory - prepayments) / current_liabilities` | 速动资产基础近似口径 | 预付款项缺失时不能静默当零；需标记口径降级 |
| `cash_ratio` | `cash_available / current_liabilities` | 可自由支配现金/流动负债 | 货币资金必须扣除受限资金；无法拆分时输出估算状态 |
| `debt_to_assets` | `total_liabilities / total_assets` | 同一时点合并负债合计/资产总计 | 资产为零或负值属于严重数据问题 |
| `interest_bearing_debt` | `short_term_borrowings + current_maturity_interest_debt + long_term_borrowings + bonds_payable + lease_debt_in_scope` | 债务附注优先，租赁负债纳入与否由公式版本决定 | 缺失分项不能默认零；保存 debt_scope |
| `net_debt` | `interest_bearing_debt - cash_available` | 有息负债减可用现金 | 负净债务表示净现金，不应截断为零 |
| `interest_coverage_basic` | `EBIT / interest_expense` | EBIT 与利息费用采用一致期间 | 利息费用为零、缺失或净额列报时需特殊处理；EBIT 推导过程必须可追溯 |

### 4.4 现金流与盈利质量

| 指标 ID | 公式 | 分子/分母与数据口径 | 适用与异常 |
|---|---|---|---|
| `cfo_to_net_profit_parent` | `cfo / net_profit_parent` | 经营现金流净额/归母净利润 | 分母接近零或为负时比率不可用于排序；保留原始两项 |
| `cfo_to_net_profit` | `cfo / net_profit` | 经营现金流净额/合并净利润 | 与归母口径分开保存 |
| `simple_fcf` | `cfo - cash_capex` | 经营现金流减现金资本开支 | 这是简化自由现金流，不等同严格 FCFF/FCFE |
| `accrual_gap` | `net_profit - cfo` | 合并净利润减经营现金流 | 绝对额需结合公司规模；可另计算滚动多年累计值 |
| `cash_capex_to_revenue` | `cash_capex / revenue` | 现金资本开支/营业收入 | 收入为零时不可计算；并购和租赁可能导致资本开支低估 |

---

## 5. 缺失值、负数、零分母与异常状态

### 5.1 不允许的处理方式

- 不得把缺失科目自动填成 0。
- 不得对负利润取绝对值后计算增长率。
- 不得对零分母加一个极小数以制造有限结果。
- 不得将供应商未覆盖的附注字段视为公司没有该项目。
- 不得把计算失败的指标从横截面中静默删除而不留下原因。
- 不得对极端值先 winsorize 再覆盖原始值；原始值与研究处理值必须并存。

### 5.2 标准状态码

| 状态码 | 含义 | 是否产生数值 |
|---|---|---|
| `OK` | 计算成功且通过基础校验 | 是 |
| `MISSING_INPUT` | 必需输入缺失 | 否 |
| `ZERO_DENOMINATOR` | 分母为零 | 否 |
| `NEAR_ZERO_DENOMINATOR` | 分母绝对值低于配置阈值 | 否/需复核 |
| `NEGATIVE_DENOMINATOR` | 分母为负且该公式不支持解释 | 否 |
| `NEGATIVE_VALUE_VALID` | 负值是经济上有效的结果（例如亏损率） | 是 |
| `PERIOD_INCOMPATIBLE` | 期间不匹配 | 否 |
| `SCOPE_MISMATCH` | 合并/母公司或利润归属口径不匹配 | 否 |
| `UNIT_MISMATCH` | 单位或币种不一致 | 否 |
| `RESTATEMENT_MISMATCH` | 输入报告版本不兼容 | 否 |
| `LOW_CONFIDENCE_PROXY` | 使用代理字段/估算口径 | 是，但必须标记 |
| `OUTLIER_REVIEW` | 数值通过公式但超出合理检查区间 | 是，进入复核 |
| `CROSSCHECK_FAILED` | 与披露值或会计勾稽关系差异超阈值 | 是/隔离，不能进入默认筛选 |
| `NOT_APPLICABLE` | 行业或业务模型不适用 | 否 |

### 5.3 负数规则

- 净利润、营业利润、经营现金流、自由现金流可为负，保留负值。
- 毛利率、营业利润率、净利率允许负值；负毛利率需触发异常复核。
- 增长率遇到负基数或跨越零点时，不计算普通百分比增速，输出 `NEGATIVE_BASE` 或方向分类（亏损收窄/亏转盈/盈转亏）。
- 资产、负债、存货、应收等正常资产负债表余额不应为负；若供应商字段出现负值，先检查抵销列报、重分类和映射错误。
- 权益为零或负值时，ROE、产权比率、权益乘数不用于常规横向排名。

### 5.4 极端值处理

先做规则校验，再做统计异常检测。建议按行业、报告期和规模分组计算分位数；异常值只增加标记，不自动删除。研究阶段如需缩尾，应另生成 `winsorized_value` 并记录分位点、样本范围和处理版本。

---

## 6. 年报披露指标交叉验证

交叉验证不是要求自算值与年报披露值全部完全相同，而是要识别**定义差异、舍入差异、数据映射错误和版本差异**。

### 6.1 必做核验

| 核验对象 | 自算/勾稽方式 | 年报对照 | 差异处理 |
|---|---|---|---|
| 营业收入 | 标准化利润表营业收入 | 年报主要会计数据/分季度数据 | 金额差异超容差则阻断 |
| 归母净利润 | 利润表归母净利润 | 年报主要会计数据 | 检查合并范围、重述和单位 |
| 扣非归母净利润 | 不建议仅由净利润减供应商非经常项目自行重建 | 年报非经常性损益表披露值 | 披露值优先，保留逐项明细 |
| ROE | 归母净利润/平均归母权益的研究口径 | 加权平均净资产收益率 | 解释加权平均净资产及监管公式差异，不强制相等 |
| 经营现金流 | 现金流量表经营活动现金流量净额 | 年报主要会计数据及现金流量表 | 金额必须勾稽 |
| 资产负债率 | 负债合计/资产总计 | 年报主要财务指标 | 检查时点、合并范围与舍入 |
| 流动/速动比率 | 按本规范字段重算 | 年报披露指标 | 逐项核对速动资产定义，不同公式不得混为同一版本 |
| 现金流补充资料 | 净利润到 CFO 的间接法调节 | 现金流量表补充资料 | 检查折旧、减值、财务费用、投资收益、营运资本变化 |

### 6.2 差异容忍度

- 金额类：先统一单位和币种，再按原始披露精度设置容差；默认不允许超出一个最小披露单位的差异。
- 比率类：先统一公式，再允许年报四舍五入造成的小差异；初始建议绝对差异不超过 0.02 个百分点，具体规则可按披露精度配置。
- 公式定义不同（例如加权平均 ROE 与期初期末平均权益 ROE）时，差异不是数据错误，应标记 `DEFINITION_DIFFERENCE`，禁止以放宽容差掩盖定义不一致。

### 6.3 校验记录

每次核验保存：
`security_id`、`report_period`、`metric_id`、`calculated_value`、`disclosed_value`、`formula_version`、`difference`、`tolerance`、`source_document`、`result`、`review_note`。

披露值作为独立观测值保存，不覆盖系统计算值。校验失败时，该公司该报告期进入隔离/复核队列，不默认进入全市场筛选结果。

---

## 7. 全 A 股财务指标横截面表

### 7.1 一行代表什么

基础事实表一行代表“某证券在某报告期、某报表范围、某公式版本下的一个指标”。用于全市场筛选的宽表则一行代表：

`security_id + as_of_date + universe_version + formula_set_version`

字段至少包括：

| 字段组 | 字段 |
|---|---|
| 主键 | `security_id`、`symbol`、`as_of_date`、`report_period` |
| PIT | `announcement_at`、`available_at`、`source_version` |
| 股票状态 | `exchange`、`industry_code`、`industry_version`、`list_date`、`delist_date`、`is_st` |
| 盈利 | `gross_margin`、`operating_margin`、`net_margin_parent`、`roe_parent_avg`、`roa_consolidated`、`roic_basic` |
| 成长 | `revenue_yoy_q`、`revenue_yoy_ytd`、`net_profit_parent_yoy_q`、`net_profit_parent_adj_yoy_q` |
| 效率 | `asset_turnover_ttm`、`receivable_turnover_ttm`、`inventory_turnover_ttm`、`dso_days_ttm`、`dio_days_ttm`、`dpo_days_ttm`、`ccc_ttm` |
| 偿债 | `current_ratio`、`quick_ratio_basic`、`cash_ratio`、`debt_to_assets`、`interest_bearing_debt`、`net_debt`、`interest_coverage_basic` |
| 现金质量 | `cfo_to_net_profit_parent_ttm`、`simple_fcf_ttm`、`accrual_gap_ttm`、`cash_capex_to_revenue_ttm` |
| 质量状态 | `metric_statuses`、`quality_flags`、`crosscheck_status`、`data_completeness` |
| 版本追踪 | `formula_set_version`、`mapping_version`、`provider`、`computed_at` |

### 7.2 全 A 股筛选的正确步骤

1. **确定历史时点股票池**：按当时上市状态、交易所、板块、ST 状态和行业分类构建股票池；回测不能用今天仍上市的股票名单替代历史全体股票。
2. **确定可用财报**：仅选 `available_at <= as_of_date` 的最新有效报告版本。不能因为报告期已经结束，就提前使用尚未披露的财报。
3. **统一报告口径**：优先合并报表；所有候选股票使用相同公式版本、币种与期间规则。
4. **计算指标并保留状态**：缺失、负分母、代理值和校验失败都要显式暴露。
5. **行业内比较**：毛利率、周转率、杠杆和现金转换周期强烈依赖行业。先行业分组，再做分位数/标准分；金融行业走独立指标集。
6. **设置可解释的筛选条件**：例如盈利为正、扣非利润为正、经营现金流多年累计不持续背离、债务压力可控；具体阈值由研究假设确定，不在基础数据层写死。
7. **保存筛选快照**：保存股票池版本、决策日期、财报可用时间、公式版本、过滤条件、排除原因和最终结果。

### 7.3 默认排除与单独处理

- 银行、保险、证券等金融行业：不套用一般工商企业的流动比率、存货周转率、净债务等统一阈值；使用专门行业模型。
- ST/*ST、退市整理、暂停上市/终止上市状态：是否排除由策略股票池配置决定；历史回测必须保留历史状态。
- 新上市公司：历史期数不足时标记 `INSUFFICIENT_HISTORY`，不能将缺失增长率补零。
- 重大资产重组、借壳、合并范围大幅变化：标记结构断点，谨慎比较同比和 CAGR。
- 数据不完整公司：可保留在原始全市场数据集，但不得进入要求完整输入的指标筛选结果。

### 7.4 排名与筛选不是同一件事

原始指标值用于研究；行业分位数用于横向比较；筛选标签用于策略条件。三者分别存储。不能先对全市场数据做统一排名，再把行业结构差异解释成公司优劣。任何行业中性化、缩尾、标准化操作都必须保存样本范围和参数。

---

## 8. Point-in-time 与财报修订

- 财报报告期末不是数据可用日。使用公告正式公开时间；系统采集延迟时，`available_at` 不得早于实际可获取时间。
- 若公告在交易日收盘后发布，日频策略最早在下一个可交易时点使用；若只有日期没有时刻，采用保守规则（下一交易日开盘可用）。
- 更正公告、会计差错追溯重述、监管问询后的修订均产生新版本，不覆盖旧版本。
- 研究查询必须支持 `as_of_date`，返回当时可见版本；另提供 `latest_restated` 视图供当前基本面分析，但不能用于历史回测。
- 指数成分、行业分类、ST 状态和上市状态同样需要历史版本，避免幸存者偏差。

---

## 9. 实现验收与测试用例

### 9.1 必须具备的单元测试

| 测试 | 输入 | 预期 |
|---|---|---|
| Q1 还原 | Q1 YTD=100 | Q1=100 |
| Q2 还原 | H1 YTD=260，Q1 YTD=100 | Q2=160 |
| Q3 还原 | Q3 YTD=390，H1 YTD=260 | Q3=130 |
| Q4 还原 | FY=520，Q3 YTD=390 | Q4=130 |
| 单季累计混用 | Q2 YTD 与 Q1 single 不匹配 | 阻断或按定义转换，不可直接混算 |
| 零分母 | 收入=0 | 利润率状态为 ZERO_DENOMINATOR |
| 负利润 | 归母净利润=-20，收入=100 | 净利率=-0.20，状态 NEGATIVE_VALUE_VALID |
| 亏转盈 | 去年同期=-10，本期=10 | 普通同比不输出；状态标记亏转盈 |
| 余额平均 | 期初资产=100，期末资产=140 | 平均资产=120 |
| 单位不一致 | 收入单位元、成本单位万元 | 先标准化单位，否则 UNIT_MISMATCH |
| 合并范围不一致 | 分子合并、分母母公司 | SCOPE_MISMATCH |
| PIT | 报告期 12/31，公告次年 3/28 | 3/27 的 as-of 查询不可见 |
| 更正版本 | 原始年报与更正年报 | 历史 as-of 返回当时版本，latest 返回更正版本 |
| ROE 对照 | 自算平均权益 ROE 与年报加权 ROE | 记录定义差异，不误判为计算错误 |
| 交叉勾稽 | 净利润到 CFO 间接法调节 | 差异在容差内通过，否则生成质量问题 |

### 9.2 端到端验收

选取至少三类非金融 A 股公司（制造业、消费/零售、软件/轻资产），覆盖：
- 年报、半年报、三季报和一季报；
- 正利润、亏损、亏转盈；
- 发生过更正公告或并购重组的样本；
- 至少一个季节性明显的样本。

端到端流程必须能够从原始公告/供应商字段追溯到标准科目、单季度还原、指标计算、披露值交叉核验和 PIT 横截面记录。每个结果均可复现。

### 9.3 完成定义（Definition of Done）

- [ ] 原始科目映射表可版本化，且每个字段有来源定位。
- [ ] 单季度还原函数有 Q1–Q4 测试。
- [ ] 指标计算函数纯函数化，输入输出明确。
- [ ] 每个指标返回 value、status、formula_version、input_refs。
- [ ] 年报披露值交叉核验可生成质量记录。
- [ ] 全 A 股横截面支持 as-of 查询和历史股票池。
- [ ] 缺失值与异常状态不被静默填补。
- [ ] 行业专用指标与一般工商企业指标隔离。
- [ ] 有可重复运行的端到端样例和测试报告。

---

## 10. 与第13章五篇文章的映射

| 课程文章 | 对应规范内容 | 后续代码模块 |
|---|---|---|
| 13.1 盈利能力指标 | 第2、4.1、6节 | `analytics/fundamentals/profitability.py` |
| 13.2 成长能力与经营效率 | 第3、4.2节 | `analytics/fundamentals/growth.py`、`efficiency.py` |
| 13.3 偿债能力与资本结构 | 第2、4.3节 | `analytics/fundamentals/solvency.py` |
| 13.4 现金流与盈利质量 | 第2、4.4、6节 | `analytics/fundamentals/cashflow.py` |
| 13.5 财务风险识别 | 第5、6、8节 | `data/validation/financial.py`、`research/quality_flags.py` |

本规范先定义数据和计算契约，不提前创建空的 Python 模块。实现阶段应按依赖顺序交付：科目映射与标准化 → 单季度还原 → 基础指标函数 → 质量校验 → PIT 横截面 → 全市场筛选。
