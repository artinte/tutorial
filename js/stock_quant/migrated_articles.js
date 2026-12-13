// 股票量化专题文章：一篇专题对应一节（1.1），专题内部标题对应小节（1.1.1、1.1.2……）。
// 原始专题数据仍保存在 migrated_articles_part*.js 中，保留正文、公式、代码和案例。
import { migratedArticlesPart1 } from "./migrated_articles_part1.js";
import { migratedArticlesPart2 } from "./migrated_articles_part2.js";
import { migratedArticlesPart3 } from "./migrated_articles_part3.js";
import { migratedArticlesPart4 } from "./migrated_articles_part4.js";

const sourceArticles = [...migratedArticlesPart1, ...migratedArticlesPart2, ...migratedArticlesPart3, ...migratedArticlesPart4];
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
  "backtest": "技术分析入门与常用指标",
  "index": "量化研究的基本流程"
};
const articleByFile = new Map(sourceArticles.map(article => [article.file.replace(".html", ""), article]));

function cleanSubsectionTitle(title) {
  return String(title || "").replace(/^\s*\d+(?:\.\d+)*[、.．]?\s*/, "").trim();
}

function createArticleSection(file) {
  const article = articleByFile.get(file);
  if (!article) throw new Error(`Missing migrated article: ${file}.html`);
  const content = article.sections.flatMap(lesson => [
    { type: "heading", text: cleanSubsectionTitle(lesson.title) },
    ...(lesson.content || []).map(block => block.type === "heading" ? { ...block, numbering: false } : block)
  ]);
  return {
    id: `migrated-article-${file}`,
    title: titleOverrides[file] || article.title,
    description: article.description || "",
    objectives: [...new Set(article.sections.flatMap(lesson => lesson.outcomes || []))].slice(0, 4),
    outcomes: [
      `能够用自己的话解释“${titleOverrides[file] || article.title}”的核心概念，并准确区分相关术语。`,
      "能够结合本节的公式、数据字段或案例，完成一次基本分析并说明判断依据。"
    ],
    content
  };
}

export const migratedChapters = chapterPlan.map((plan, chapterIndex) => ({
  id: plan.id,
  number: String(chapterIndex + 1).padStart(2, "0"),
  title: plan.title,
  englishTitle: plan.englishTitle,
  description: plan.description,
  objectives: [`理解${plan.title}的核心概念与知识边界`, "能够把本章知识用于分析真实股票市场或上市公司问题", "能够结合数据、案例和练习独立复核关键结论"],
  sections: plan.files.map(createArticleSection)
}));

export const migratedArticleStats = {
  articleCount: sourceArticles.length,
  chapterCount: migratedChapters.length,
  sectionCount: migratedChapters.reduce((n, chapter) => n + chapter.sections.length, 0),
  lessonCount: sourceArticles.reduce((n, article) => n + article.sections.length, 0),
  blockCount: migratedChapters.reduce((n, chapter) => n + chapter.sections.reduce((m, article) => m + article.content.length, 0), 0),
  nativeTypes: [...new Set(migratedChapters.flatMap(chapter => chapter.sections.flatMap(article => article.content.map(block => block.type))))].sort()
};
