// 旧专题正文的标准化存档。正式课程章节归属由 curriculum.js 与 chapters.js 统一管理。
import { migratedArticlesPart1 } from "./migrated_articles_part1.js";
import { migratedArticlesPart2 } from "./migrated_articles_part2.js";
import { migratedArticlesPart3 } from "./migrated_articles_part3.js";
import { migratedArticlesPart4 } from "./migrated_articles_part4.js";

const sourceArticles = [
    ...migratedArticlesPart1,
    ...migratedArticlesPart2,
    ...migratedArticlesPart3,
    ...migratedArticlesPart4
];

const titleOverrides = {
    "backtest": "技术分析入门与常用指标",
    "index": "量化研究的基本流程"
};

function cleanSubsectionTitle(title) {
    return String(title || "").replace(/^\s*\d+(?:\.\d+)*[、.．]?\s*/, "").trim();
}

// 这里只保留专题正文数据，不再定义旧的 7 章课程目录。
// 正式章节归属统一由 chapters.js 根据 curriculum.js 处理。
export const migratedArticles = sourceArticles.map(article => {
    const file = article.file.replace(".html", "");
    const title = titleOverrides[file] || article.title;
    const content = article.sections.flatMap(lesson => [
        { type: "heading", text: cleanSubsectionTitle(lesson.title) },
        ...(lesson.content || []).map(block =>
            block.type === "heading"
                ? { ...block, numbering: false }
                : block
        )
    ]);

    return {
        id: `migrated-article-${file}`,
        file,
        title,
        description: article.description || "",
        objectives: [...new Set(article.sections.flatMap(lesson => lesson.outcomes || []))].slice(0, 4),
        content
    };
});

export const migratedArticleStats = {
    articleCount: migratedArticles.length,
    sectionCount: sourceArticles.reduce((n, article) => n + article.sections.length, 0),
    blockCount: migratedArticles.reduce((n, article) => n + article.content.length, 0),
    nativeTypes: [...new Set(migratedArticles.flatMap(article => article.content.map(block => block.type)))].sort()
};
