import introduction from "./introduction.js";
import { COURSE as courseMeta } from "./course.js";
import { curriculum } from "./curriculum.js";
import { chapter01 } from "./chapter01.js";
import { chapter02 } from "./chapter02.js";
import { chapter03 } from "./chapter03.js";
import { chapter04 } from "./chapter04.js";
import { chapter05 } from "./chapter05.js";
import { chapter06 } from "./chapter06.js";
import { chapter07 } from "./chapter07.js";
import { chapter08 } from "./chapter08.js";
import { chapter09 } from "./chapter09.js";
import { chapter10 } from "./chapter10.js";
import { chapter11 } from "./chapter11.js";
import { chapter12 } from "./chapter12.js";
import { chapter13 } from "./chapter13.js";
import { chapter14 } from "./chapter14.js";
import { chapter15 } from "./chapter15.js";
import { chapter16 } from "./chapter16.js";
import { chapter17 } from "./chapter17.js";
import { chapter18 } from "./chapter18.js";
import { chapter19 } from "./chapter19.js";
import { chapter20 } from "./chapter20.js";
import { chapter21 } from "./chapter21.js";
import { chapter22 } from "./chapter22.js";
import { chapter23 } from "./chapter23.js";
import { chapter24 } from "./chapter24.js";
import { chapter25 } from "./chapter25.js";
import { chapter26 } from "./chapter26.js";
import { chapter27 } from "./chapter27.js";
import { chapter28 } from "./chapter28.js";
import { chapter29 } from "./chapter29.js";
import { chapter30 } from "./chapter30.js";
import { chapter31 } from "./chapter31.js";
import { chapter32 } from "./chapter32.js";
import { chapter33 } from "./chapter33.js";
import { chapter34 } from "./chapter34.js";
import { chapter35 } from "./chapter35.js";

export const COURSE_ID = "stock_quant";
export const COURSE = { ...courseMeta, introduction };

const chapterModules = [
    chapter01,
    chapter02,
    chapter03,
    chapter04,
    chapter05,
    chapter06,
    chapter07,
    chapter08,
    chapter09,
    chapter10,
    chapter11,
    chapter12,
    chapter13,
    chapter14,
    chapter15,
    chapter16,
    chapter17,
    chapter18,
    chapter19,
    chapter20,
    chapter21,
    chapter22,
    chapter23,
    chapter24,
    chapter25,
    chapter26,
    chapter27,
    chapter28,
    chapter29,
    chapter30,
    chapter31,
    chapter32,
    chapter33,
    chapter34,
    chapter35
];

// curriculum.js 是章节标题、节标题和知识点的统一元数据来源；
// chapterXX.js 负责正文内容、发布状态、文章 ID 和学习成果。
// 按章节及节次顺序合并，避免目录文案在两处长期漂移。
export const chapters = chapterModules.map((chapter, chapterIndex) => {
    const chapterDefinition = curriculum[chapterIndex];
    if (!chapterDefinition) return chapter;

    return {
        ...chapter,
        number: String(chapterDefinition.number).padStart(2, "0"),
        title: chapterDefinition.title,
        book: chapterDefinition.book || chapter.book,
        sections: chapter.sections.map((section, sectionIndex) => {
            const sectionDefinition = chapterDefinition.sections[sectionIndex];
            if (!sectionDefinition) return section;

            return {
                ...section,
                number: sectionDefinition.number,
                title: sectionDefinition.title,
                topics: sectionDefinition.topics || section.topics || []
            };
        })
    };
});

export const curriculumStats = {
    chapterCount: chapters.length,
    sectionCount: chapters.reduce((n, chapter) => n + chapter.sections.length, 0),
    topicCount: chapters.reduce((n, chapter) => n + chapter.sections.reduce((m, section) => m + (section.topics || []).length, 0), 0),
    publishedCount: chapters.reduce((n, chapter) => n + chapter.sections.filter(section => section.status === "published").length, 0),
    plannedCount: chapters.reduce((n, chapter) => n + chapter.sections.filter(section => section.status === "planned").length, 0)
};
export default chapters;
