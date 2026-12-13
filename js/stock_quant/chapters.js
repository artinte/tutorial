import introduction from "./introduction.js";
import { COURSE as courseMeta } from "./course.js";
import { curriculum } from "./curriculum.js";
import { migratedArticles } from "./migrated_articles.js";
import { chapter01 as authoredChapter01 } from "./chapter01.js";

export const COURSE_ID = "stock_quant";
export const COURSE = { ...courseMeta, introduction };

const articleGroups = {
    "1.1": [
        "stock_origin",
        "stock_company"
    ],
    "1.2": [
        "stock_market"
    ],
    "1.3": [
        "stock_types"
    ],
    "5.1": [
        "stock_index"
    ],
    "6.1": [
        "stock_quote"
    ],
    "6.2": [
        "market_data_basics",
        "quote_fields",
        "price_change"
    ],
    "6.3": [
        "realtime_quote",
        "historical_data"
    ],
    "4.3": [
        "price_limits",
        "trading_status"
    ],
    "9.5": [
        "market_cycle"
    ],
    "7.1": [
        "kline_basics"
    ],
    "7.2": [
        "kline_periods"
    ],
    "7.3": [
        "price_volume"
    ],
    "7.4": [
        "tick_order_book"
    ],
    "7.5": [
        "support_resistance"
    ],
    "8.2": [
        "moving_average"
    ],
    "8.1": [
        "backtest"
    ],
    "11.1": [
        "company_analysis"
    ],
    "11.4": [
        "company_growth"
    ],
    "12.1": [
        "financial_statements"
    ],
    "13.1": [
        "financial_metrics"
    ],
    "15.3": [
        "stock_valuation"
    ],
    "19.1": [
        "investment_risk"
    ],
    "18.1": [
        "investment_framework"
    ],
    "26.4": [
        "index"
    ]
};
const published = new Map();
for (const article of migratedArticles) {
    const target = Object.entries(articleGroups).find(([, files]) => files.includes(article.file));
    if (!target) continue;
    const key = target[0];
    const entries = published.get(key) || [];
    entries.push({ ...article, sourceFile: article.file });
    published.set(key, entries);
}

function buildSection(plan) {
    if (plan.number === "1.1") return authoredChapter01.sections[0];
    const matches = published.get(plan.number) || [];
    const topicNames = plan.topics.slice(0, 3).map(topic => topic.title).join("、");
    const outcomes = [
        `能够准确解释${plan.title}涉及的核心概念，并说明其适用边界。`,
        `能够围绕${topicNames}开展基础分析，并说明判断所依据的信息。`,
        `能够将本节知识应用到股票研究或量化研究库的相关模块。`
    ];

    if (!matches.length) {
        return {
            id: `planned-${plan.number.replaceAll(".", "-")}`,
            title: plan.title,
            status: "planned",
            topics: plan.topics,
            outcomes,
            content: []
        };
    }
    const content = [];
    for (const article of matches) {
        if (matches.length > 1) content.push({ type: "heading", text: article.title, numbering: false });
        content.push(...(article.content || []));
    }
    return {
        id: matches.length === 1 ? matches[0].id : `merged-${plan.number.replaceAll(".", "-")}`,
        title: plan.title,
        description: matches.map(article => article.description).filter(Boolean).join("；"),
        status: "published",
        topics: plan.topics,
        outcomes,
        sourceArticles: matches.map(article => article.sourceFile),
        objectives: [...new Set(matches.flatMap(article => article.objectives || []))].slice(0, 6),
        content
    };
}

export const chapters = curriculum.map(plan => ({
    id: `chapter-${String(plan.number).padStart(2, "0")}`,
    number: String(plan.number).padStart(2, "0"),
    title: plan.title,
    englishTitle: "",
    book: plan.book,
    description: `${plan.title}：系统掌握本章 ${plan.sections.length} 个专题。`,
    objectives: [`理解${plan.title}的核心概念、方法与适用边界`, "能够结合真实市场数据完成分析与验证", "为后续研究和量化库模块建立可复用的知识基础"],
    sections: plan.sections.map(buildSection)
}));

export const curriculumStats = {
    chapterCount: chapters.length,
    sectionCount: chapters.reduce((n, chapter) => n + chapter.sections.length, 0),
    topicCount: chapters.reduce((n, chapter) => n + chapter.sections.reduce((m, section) => m + (section.topics || []).length, 0), 0),
    publishedCount: chapters.reduce((n, chapter) => n + chapter.sections.filter(section => section.status === "published").length, 0),
    plannedCount: chapters.reduce((n, chapter) => n + chapter.sections.filter(section => section.status === "planned").length, 0)
};

export default chapters;
