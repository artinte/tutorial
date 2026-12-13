import introduction from "./introduction.js";
import { COURSE as courseMeta } from "./course.js";
import { chapter01 } from "./chapter01.js";
import { chapter02 } from "./chapter02.js";
import { chapter03 } from "./chapter03.js";
import { chapter04 } from "./chapter04.js";
import { chapter05 } from "./chapter05.js";
import { chapter06 } from "./chapter06.js";
import { chapter07 } from "./chapter07.js";
import { chapter08 } from "./chapter08.js";
import { migratedChapters } from "./migrated_articles.js";
export const COURSE_ID="stock_quant";
export const COURSE={...courseMeta,introduction};
// 量化研究主干章节也统一采用“章 → 节 → 小节”目录层级。
const coreChapters = [chapter01,chapter02,chapter03,chapter04,chapter05,chapter06,chapter07,chapter08].map(chapter => ({
    ...chapter,
    sectionGroups: [{
        id: `${chapter.id}-core-section`,
        title: "核心知识与研究实践",
        lessonIds: (chapter.sections || []).map(lesson => lesson.id)
    }]
}));

export const chapters=[...migratedChapters,...coreChapters];
export default chapters;
