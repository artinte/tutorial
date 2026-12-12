# 股票量化分析原始教材

- 来源仓库：`artinte/stock-lab`
- 来源分支：`develop`
- 来源目录：`docs/document/`
- 目标目录：`artinte/tutorial/html/stock_quant/source/`
- 迁移原则：保留原始 HTML 正文、专题结构、公式、代码示例与分类入口；不以课程摘要替代原始教材。
- 阅读入口：`html/stock_quant/index.html`。
- 阅读器：课程化的 8 章 / 24 节内容由 `js/shared/course_reader.js` 统一渲染；完整专题原文通过下方八个分类入口访问。
- 样式：原始专题页使用 `html/stock_quant/css/article.css`，课程阅读器复用 `css/shared/content_kit.css`、`reader.css` 和 `diagram.css`。

## 八大原始专题目录

| 分类 | 入口 | 内容范围 |
| --- | --- | --- |
| 股票基础 | `stock_basic/index.html` | 股票、公司、市场、指数、财务指标、投资框架与风险 |
| 行情数据 | `market_data/index.html` | 实时与历史行情、K 线、Tick、交易状态、成交和复权 |
| 技术分析 | `technical_analysis/index.html` | 趋势、均线、量价、支撑阻力与实践 |
| 基本面分析 | `fundamental_analysis/index.html` | 财报、盈利能力、成长质量、现金流、负债与竞争力 |
| 股票估值 | `stock_valuation/index.html` | PE、PB、PEG、股息率、企业价值、DCF 与安全边际 |
| 量化分析 | `quant_analysis/index.html` | 量化研究流程、数据、因子、策略、回测、风险与实盘 |
| 数据接口 | `data_api/index.html` | 数据源、接口鉴权、字段规范、数据质量和缓存 |
| AI 股票研究 | `ai_research/index.html` | 财报与公告、新闻舆情、产业链研究、RAG 与事实核查 |

## 独立专题文件

专题页面保留原始 HTML 结构，用户可从对应分类页继续进入独立主题。行情数据、股票基础和技术分析等分类包含多个单独页面；其他分类目前以完整专题总览页为主。空白或待补主题不应被误认为已完成正文。

## 后续维护约定

1. 新增专题应归入上述八类之一，避免再建立平行导航体系。
2. 新的系统化课程应拆分为独立章节与小节模块，复用共享阅读器。
3. 需要将原始专题正文转成课程小节时，应保留原文并逐节核对公式、代码、图片和链接。
4. 不得用短摘要、空状态页或仅有链接的占位页冒充正文迁移完成。
