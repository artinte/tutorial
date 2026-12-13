import introduction from "./introduction.js";
import { COURSE as courseMeta } from "./course.js";
import { curriculum } from "./curriculum.js";
import { chapter01 } from "./chapter01.js";
import { chapter04 } from "./chapter04.js";
import { chapter05 } from "./chapter05.js";
import { chapter06 } from "./chapter06.js";
import { chapter07 } from "./chapter07.js";
import { chapter08 } from "./chapter08.js";
import { chapter09 } from "./chapter09.js";
import { chapter11 } from "./chapter11.js";
import { chapter12 } from "./chapter12.js";
import { chapter13 } from "./chapter13.js";
import { chapter15 } from "./chapter15.js";
import { chapter18 } from "./chapter18.js";
import { chapter19 } from "./chapter19.js";
import { chapter26 } from "./chapter26.js";

export const COURSE_ID = "stock_quant";
export const COURSE = { ...courseMeta, introduction };

const authoredChapters = new Map([
    [1, chapter01],
    [4, chapter04],
    [5, chapter05],
    [6, chapter06],
    [7, chapter07],
    [8, chapter08],
    [9, chapter09],
    [11, chapter11],
    [12, chapter12],
    [13, chapter13],
    [15, chapter15],
    [18, chapter18],
    [19, chapter19],
    [26, chapter26]
]);

function buildPlannedChapter(plan) {
    const number = String(plan.number).padStart(2, "0");
    return {
        id: `chapter-${number}`,
        number,
        title: plan.title,
        englishTitle: "",
        book: plan.book,
        description: `${plan.title}：系统掌握本章 ${plan.sections.length} 个专题。`,
        objectives: [
            `理解${plan.title}的核心概念、方法与适用边界`,
            "能够结合真实市场数据完成分析与验证",
            "为后续研究和量化库模块建立可复用的知识基础"
        ],
        sections: plan.sections.map(section => ({
            id: `planned-${section.number.replaceAll(".", "-")}`,
            title: section.title,
            status: "planned",
            topics: section.topics,
            outcomes: [
                `能够准确解释${section.title}涉及的核心概念，并说明其适用边界。`,
                `能够围绕${section.topics.slice(0, 3).map(topic => topic.title).join("、")}开展基础分析，并说明判断所依据的信息。`,
                "能够将本节知识应用到股票研究或量化研究库的相关模块。"
            ],
            content: []
        }))
    };
}

export const chapters = curriculum.map(plan =>
    authoredChapters.get(plan.number) || buildPlannedChapter(plan)
);

export const curriculumStats = {
    chapterCount: chapters.length,
    sectionCount: chapters.reduce((n, chapter) => n + chapter.sections.length, 0),
    topicCount: chapters.reduce((n, chapter) => n + chapter.sections.reduce((m, section) => m + (section.topics || []).length, 0), 0),
    publishedCount: chapters.reduce((n, chapter) => n + chapter.sections.filter(section => section.status === "published").length, 0),
    plannedCount: chapters.reduce((n, chapter) => n + chapter.sections.filter(section => section.status === "planned").length, 0)
};

export default chapters;
