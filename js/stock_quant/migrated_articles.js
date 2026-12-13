// 股票量化分析：按“章 → 节 → 小节”组织的书籍目录。
// 原始专题正文仍保存在 migrated_articles_part*.js 中；这里只负责分类、编排与目录元数据。
import { migratedArticlesPart1 } from "./migrated_articles_part1.js";
import { migratedArticlesPart2 } from "./migrated_articles_part2.js";
import { migratedArticlesPart3 } from "./migrated_articles_part3.js";
import { migratedArticlesPart4 } from "./migrated_articles_part4.js";

const articles = [...migratedArticlesPart1, ...migratedArticlesPart2, ...migratedArticlesPart3, ...migratedArticlesPart4];
const chapterPlan = [
  {
    "id": "stock-foundation",
    "title": "股票基础认知",
    "englishTitle": "Stock Fundamentals",
    "description": "从股票本质、公司与股东关系出发，建立对股票类型和基本概念的完整认识。",
    "files": [
      "stock_origin",
      "stock_company",
      "stock_types"
    ]
  },
  {
    "id": "market-structure",
    "title": "A股市场结构与交易制度",
    "englishTitle": "A-share Market Structure & Trading Rules",
    "description": "理解股票市场运行方式、指数、代码、行情报价、价格变化、涨跌停、交易状态与市场周期。",
    "files": [
      "stock_market",
      "stock_index",
      "stock_quote",
      "price_change",
      "price_limits",
      "trading_status",
      "market_cycle"
    ]
  },
  {
    "id": "company-analysis",
    "title": "上市公司基本面研究",
    "englishTitle": "Company & Financial Analysis",
    "description": "从公司业务、竞争优势和成长性入手，进一步阅读三大报表与关键财务指标。",
    "files": [
      "company_analysis",
      "company_growth",
      "financial_statements",
      "financial_metrics"
    ]
  },
  {
    "id": "valuation-investment",
    "title": "估值、风险与投资框架",
    "englishTitle": "Valuation, Risk & Investment Framework",
    "description": "学习股票估值方法，识别投资风险，并将研究结论组织成可执行、可复核的投资框架。",
    "files": [
      "stock_valuation",
      "investment_risk",
      "investment_framework"
    ]
  },
  {
    "id": "market-data",
    "title": "行情数据与市场微观结构",
    "englishTitle": "Market Data & Microstructure",
    "description": "理解实时与历史行情、行情字段、逐笔成交和盘口数据，建立可靠的数据认知。",
    "files": [
      "market_data_basics",
      "realtime_quote",
      "historical_data",
      "quote_fields",
      "tick_order_book"
    ]
  },
  {
    "id": "price-analysis",
    "title": "K线、量价与技术分析",
    "englishTitle": "K-lines, Price-Volume & Technical Analysis",
    "description": "从 K 线周期和量价关系开始，学习趋势、支撑阻力、移动平均线及技术分析边界。",
    "files": [
      "kline_basics",
      "kline_periods",
      "price_volume",
      "support_resistance",
      "moving_average",
      "backtest"
    ]
  },
  {
    "id": "quant-research-intro",
    "title": "量化研究方法导论",
    "englishTitle": "Introduction to Quantitative Research",
    "description": "把股票研究问题转化为数据、假设、计算规则和可验证的研究流程。",
    "files": [
      "index"
    ]
  }
];
const titleOverrides = {
  "backtest": "技术分析综合应用",
  "index": "量化研究的基本流程"
};
const articleByFile = new Map(articles.map(article => [article.file.replace(/\\.html$/, ""), article]));

export const migratedChapters = chapterPlan.map((plan, chapterIndex) => {
  const sectionGroups = plan.files.map(file => {
    const article = articleByFile.get(file);
    if (!article) throw new Error(`Missing migrated article: ${file}.html`);
    return { id: `sq-section-${file.replace(/[^a-z0-9-]/gi, "-")}`, title: titleOverrides[file] || article.title, lessonIds: article.sections.map(lesson => lesson.id) };
  });
  const sections = plan.files.flatMap(file => {
    const article = articleByFile.get(file);
    return article.sections.map(lesson => ({ ...lesson, outcomes: lesson.outcomes || [`能够解释“${lesson.title}”的核心概念，并说明其在股票研究中的应用。`] }));
  });
  return {
    id: plan.id, number: String(chapterIndex + 1).padStart(2, "0"), title: plan.title,
    englishTitle: plan.englishTitle, description: plan.description,
    objectives: [`理解${plan.title}的核心概念与知识边界`, "能够把本章知识用于分析真实股票市场或上市公司问题", "能够结合数据、案例和练习独立复核关键结论"],
    sectionGroups, sections
  };
});

export const migratedArticleStats = {
  articleCount: articles.length,
  chapterCount: migratedChapters.length,
  sectionCount: migratedChapters.reduce((n, chapter) => n + chapter.sectionGroups.length, 0),
  lessonCount: migratedChapters.reduce((n, chapter) => n + chapter.sections.length, 0),
  blockCount: migratedChapters.reduce((n, chapter) => n + chapter.sections.reduce((m, lesson) => m + lesson.content.length, 0), 0),
  nativeTypes: [...new Set(migratedChapters.flatMap(chapter => chapter.sections.flatMap(lesson => lesson.content.map(block => block.type))))].sort()
};
